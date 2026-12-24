#!/usr/bin/env bash
# Despliegue reproducible del portfolio.
#
#   deploy.sh [ref]      ref = rama, tag o commit (por defecto: origin/main)
#
# 1. Actualiza el repositorio local (/srv/apps/portfolio) desde GitHub.
# 2. Exporta el commit con `git archive`: respeta export-ignore de
#    .gitattributes, así que .git, tests, deploy, docs y README no salen.
# 3. Verifica la release contra una lista de lo permitido.
# 4. Cambia el enlace `current` de forma atómica. Nginx sirve la release nueva
#    en la siguiente petición; no hace falta recargarlo.
# 5. Comprueba el sitio y, si algo falla, vuelve a la release anterior.
#
# Lo ejecuta el usuario de despliegue (no root, no www-data).
set -euo pipefail
umask 022

REPO="${PORTFOLIO_REPO:-/srv/apps/portfolio}"
WEB="${PORTFOLIO_WEB:-/var/www/portfolio}"
REF="${1:-origin/main}"
KEEP="${PORTFOLIO_KEEP:-5}"
LOCAL_URL="${PORTFOLIO_LOCAL_URL:-http://127.0.0.1:8080}"

log() { printf '[deploy] %s\n' "$*"; }
die() { printf '[deploy] ERROR: %s\n' "$*" >&2; exit 1; }

[ "$(id -u)" -ne 0 ] || die "no ejecutar como root"
[ -d "$REPO/.git" ] || die "no existe el repositorio $REPO"
[ -d "$WEB/releases" ] || die "no existe $WEB/releases"

# Un solo despliegue o rollback a la vez.
exec 9>"$WEB/.deploy.lock"
flock -n 9 || die "hay otro despliegue o rollback en curso"

log "actualizando $REPO"
git -C "$REPO" fetch --prune --tags origin
COMMIT="$(git -C "$REPO" rev-parse --verify "${REF}^{commit}")"
SHORT="${COMMIT:0:7}"
ID="$(date -u +%Y%m%dT%H%M%SZ)-$SHORT"
REL="$WEB/releases/$ID"
TMP="$WEB/releases/.tmp-$ID"

log "exportando $REF ($SHORT) a $REL"
mkdir "$TMP"
trap 'rm -rf "$TMP"' EXIT
git -C "$REPO" archive --format=tar "$COMMIT" | tar -x -C "$TMP"

# ---- verificación: solo lo que el sitio publica -------------------------
ALLOWED_TOP='^(index\.html|404\.html|robots\.txt|sitemap\.xml|cv-(es|en|it)\.pdf|css|js|img|fonts|Certificados)$'
bad_top="$(find "$TMP" -mindepth 1 -maxdepth 1 -printf '%f\n' | grep -Ev "$ALLOWED_TOP" || true)"
[ -z "$bad_top" ] || die "elementos no autorizados en la raíz: $(echo "$bad_top" | tr '\n' ' ')"

# Solo archivos y carpetas comunes: un symlink commiteado en el repositorio
# podría apuntar a archivos del servidor (p. ej. el .git de $REPO).
special="$(find "$TMP" -mindepth 1 ! -type f ! -type d -print || true)"
[ -z "$special" ] || die "symlinks o archivos especiales en la release: $special"

hidden="$(find "$TMP" -mindepth 1 -name '.*' -print || true)"
[ -z "$hidden" ] || die "archivos ocultos en la release: $hidden"

bad_ext="$(find "$TMP" -type f -regextype posix-extended \
  ! -iregex '.*\.(html|css|js|txt|xml|pdf|webp|png|jpe?g|svg|ico|woff2)$' -print || true)"
[ -z "$bad_ext" ] || die "tipos de archivo no esperados: $bad_ext"

[ -f "$TMP/index.html" ] || die "falta index.html"
[ -f "$TMP/fonts/OFL.txt" ] || die "falta la licencia de las fuentes"

find "$TMP" -type d -exec chmod 755 {} +
find "$TMP" -type f -exec chmod 644 {} +
mv "$TMP" "$REL"
trap - EXIT
printf '%s %s %s\n' "$ID" "$COMMIT" "$REF" >> "$WEB/releases.log"

# ---- activación atómica --------------------------------------------------
PREV="$(readlink -f "$WEB/current" 2>/dev/null || true)"
ln -sfn "$REL" "$WEB/current.next"
mv -Tf "$WEB/current.next" "$WEB/current"
log "activa: $ID (anterior: ${PREV:+$(basename "$PREV")})"

# ---- comprobación; si falla, rollback automático -------------------------
if ! "$(dirname "$0")/verify.sh" "$LOCAL_URL"; then
  if [ -n "$PREV" ] && [ -d "$PREV" ]; then
    ln -sfn "$PREV" "$WEB/current.next" && mv -Tf "$WEB/current.next" "$WEB/current"
    die "la verificación falló; se restauró $(basename "$PREV")"
  fi
  die "la verificación falló y no hay release anterior"
fi

# ---- limpieza: conservar las últimas $KEEP --------------------------------
ls -1dt "$WEB"/releases/*/ 2>/dev/null | tail -n +"$((KEEP + 1))" | while read -r old; do
  [ "$(readlink -f "$old")" = "$(readlink -f "$WEB/current")" ] && continue
  rm -rf -- "$old"
done
log "listo"
