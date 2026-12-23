#!/usr/bin/env bash
# Comprobaciones no destructivas (solo GET/HEAD) del sitio servido.
#
#   verify.sh http://127.0.0.1:8080     -> Nginx local (Host: andol.dev)
#   verify.sh https://andol.dev         -> producción a través de Cloudflare
#
# Sale con código 1 si alguna comprobación falla.
set -uo pipefail
BASE="${1:-http://127.0.0.1:8080}"
HOST_HDR=()
case "$BASE" in http://127.0.0.1*|http://localhost*) HOST_HDR=(-H "Host: andol.dev" -H "X-Forwarded-Proto: https");; esac
fail=0

code() { curl -s -o /dev/null -m 15 "${HOST_HDR[@]}" -w '%{http_code}' "$BASE$1"; }
expect() { # expect <ruta> <códigos aceptados separados por |>
  local c; c="$(code "$1")"
  if [[ "$c" =~ ^($2)$ ]]; then printf 'ok    %s  %s\n' "$c" "$1"; else printf 'FALLA %s  %s (esperado %s)\n' "$c" "$1" "$2"; fail=1; fi
}

echo "== contenido público"
for p in / /index.html /css/styles.css /js/i18n.js /js/main.js /img/og-image.png /img/profile.webp \
         /fonts/IBMPlexSans-Regular-Latin1.woff2 /fonts/OFL.txt /cv-es.pdf /cv-en.pdf /cv-it.pdf /robots.txt /sitemap.xml; do
  expect "$p" 200
done

echo "== no debe ser accesible"
for p in /.git/ /.git/HEAD /.git/config /.git/index /.gitignore /.gitattributes /.claude/ /.claude/launch.json \
         /.env /README.md /DEPLOY.md /tests/ /tests/check.mjs /deploy/ /deploy/deploy.sh /docs/ \
         "/Certificados/SQL%20-%20Coder%20House.png" /img/profile.jpg /img/ /css/ /Certificados/ /fonts/; do
  expect "$p" '403|404'
done

echo "== cabeceras"
H="$(curl -sI -m 15 "${HOST_HDR[@]}" "$BASE/")"
for h in strict-transport-security content-security-policy x-content-type-options x-frame-options referrer-policy permissions-policy; do
  if grep -qi "^$h:" <<<"$H"; then echo "ok    $h"; else echo "FALLA falta $h"; fail=1; fi
done
if grep -qiE '^server: .*nginx/[0-9]' <<<"$H"; then echo "FALLA la cabecera Server muestra la versión"; fail=1; fi

echo "== métodos"
m="$(curl -s -o /dev/null -m 15 -X POST "${HOST_HDR[@]}" -w '%{http_code}' "$BASE/")"
[[ "$m" =~ ^(403|405)$ ]] && echo "ok    POST -> $m" || { echo "FALLA POST -> $m"; fail=1; }

case "$BASE" in https://*)
  echo "== HTTP a HTTPS"
  r="$(curl -s -o /dev/null -m 15 -w '%{http_code} %{redirect_url}' "${BASE/https:/http:}/")"
  [[ "$r" =~ ^30[18]\ https:// ]] && echo "ok    $r" || { echo "FALLA http:// -> $r"; fail=1; }
;; esac

[ "$fail" -eq 0 ] && echo "VERIFICACIÓN OK" || echo "VERIFICACIÓN CON FALLAS"
exit "$fail"
