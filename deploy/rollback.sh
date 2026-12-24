#!/usr/bin/env bash
# Vuelve a una release anterior del portfolio.
#
#   rollback.sh            -> la release inmediatamente anterior a la activa
#   rollback.sh <id>       -> una release concreta (ver: rollback.sh --list)
#   rollback.sh --list     -> lista releases disponibles
#
# Solo cambia el enlace `current`; no toca Nginx ni Cloudflare.
set -euo pipefail
WEB="${PORTFOLIO_WEB:-/var/www/portfolio}"
LOCAL_URL="${PORTFOLIO_LOCAL_URL:-http://127.0.0.1:8080}"

die() { printf '[rollback] ERROR: %s\n' "$*" >&2; exit 1; }
[ "$(id -u)" -ne 0 ] || die "no ejecutar como root"

# Un solo despliegue o rollback a la vez.
exec 9>"$WEB/.deploy.lock"
flock -n 9 || die "hay otro despliegue o rollback en curso"
CUR="$(basename "$(readlink -f "$WEB/current")")"
mapfile -t RELS < <(ls -1 "$WEB/releases" | grep -v '^\.' | sort)

if [ "${1:-}" = "--list" ]; then
  for r in "${RELS[@]}"; do [ "$r" = "$CUR" ] && echo "* $r (activa)" || echo "  $r"; done
  exit 0
fi

if [ -n "${1:-}" ]; then
  TARGET="$1"
else
  TARGET=""
  for i in "${!RELS[@]}"; do
    if [ "${RELS[$i]}" = "$CUR" ] && [ "$i" -gt 0 ]; then TARGET="${RELS[$((i - 1))]}"; fi
  done
fi
[ -n "$TARGET" ] || die "no hay release anterior a $CUR"
[ -d "$WEB/releases/$TARGET" ] || die "no existe la release $TARGET"
[ "$TARGET" != "$CUR" ] || die "$TARGET ya está activa"

ln -sfn "$WEB/releases/$TARGET" "$WEB/current.next"
mv -Tf "$WEB/current.next" "$WEB/current"
echo "[rollback] activa: $TARGET (antes: $CUR)"
"$(dirname "$0")/verify.sh" "$LOCAL_URL"
