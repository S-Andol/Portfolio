#!/bin/bash
# Pruebas de Nginx + kit de despliegue en Linux (contenedor nginx oficial, sin red).
# Se lanza con deploy/test/run.sh.  /src = repositorio (solo lectura)   /work = archivos de prueba
set -u
export LC_ALL=C.UTF-8
B=http://127.0.0.1:8080
H=(-H "Host: andol.dev" -H "X-Forwarded-Proto: https")
WEB=/var/www/portfolio
REPO=/srv/apps/portfolio
LIB=/usr/local/lib/portfolio
OUT=/work/out; mkdir -p "$OUT"
pass=0; fail=0
ok() { echo "PASS  $*"; pass=$((pass + 1)); }
ko() { echo "FAIL  $*"; fail=$((fail + 1)); }
t() { local n="$1"; shift; if "$@"; then ok "$n"; else ko "$n"; fi; }
code() { curl -s -o /dev/null -m 10 -w '%{http_code}' "${H[@]}" "$@"; }
hdr() { curl -s -m 10 -D - -o /dev/null "${H[@]}" "$@" | tr -d '\r'; }
hval() { hdr "${@:2}" | grep -i "^$1:" | head -1 | cut -d' ' -f2-; }
asp() { runuser -u portfolio -- "$@"; }
dep() { asp "$LIB/deploy.sh" "$@"; }
cur() { basename "$(readlink -f $WEB/current)"; }
nrel() { find $WEB/releases -mindepth 1 -maxdepth 1 -type d ! -name '.*' | wc -l; }
ntmp() { find $WEB/releases -mindepth 1 -maxdepth 1 -name '.tmp-*' | wc -l; }
sec() { echo; echo "=== $*"; }

sec "0. Entorno"
nginx -v 2>&1; grep PRETTY /etc/os-release; command -v flock >/dev/null && echo "flock disponible"

sec "1. Instalación (igual que la Fase B del plan, adaptada al layout conf.d de la imagen)"
rm -f /etc/nginx/conf.d/default.conf
install -d -m 755 /etc/nginx/snippets
install -m 644 /src/deploy/nginx/portfolio-headers.conf /etc/nginx/snippets/portfolio-headers.conf
install -m 644 /src/deploy/nginx/portfolio.conf /etc/nginx/conf.d/portfolio.conf
install -m 755 /work/git-shim.sh /usr/local/bin/git
useradd --system --user-group --home-dir $REPO --shell /usr/sbin/nologin portfolio
install -d -o portfolio -g portfolio -m 750 $REPO $REPO/.git $REPO/.git/archives $REPO/.git/refs-test/origin
printf '[core]\n\tbare = false\n[user]\n\temail = SECRETO-DE-PRUEBA@example.invalid\n' > $REPO/.git/config
install -d -o portfolio -g portfolio -m 755 $WEB $WEB/releases
install -d -o root -g root -m 755 $LIB
install -o root -g root -m 755 /src/deploy/deploy.sh /src/deploy/rollback.sh /src/deploy/verify.sh $LIB/
A=$(cat /work/A.sha); BB=$(cat /work/B.sha)
cp /work/archives/*.tar $REPO/.git/archives/

# Variantes derivadas de la release A (archivo real de git archive)
mk() { # mk <id> <comando que modifica el árbol en $d>
  local id="$1" d; d=$(mktemp -d); tar -xf /work/archives/$A.tar -C "$d"; (cd "$d" && eval "$2"); tar -cf $REPO/.git/archives/$id.tar -C "$d" .; rm -rf "$d"; }
R2=bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb
mk $R2 'printf "\n# release-B\n" >> robots.txt'
mk 5111111111111111111111111111111111111111 'ln -s /srv/apps/portfolio/.git/config img/x.png'
mk 5222222222222222222222222222222222222222 'ln -s /srv/apps/portfolio img/r'
mk 5333333333333333333333333333333333333333 'mkfifo js/pipe.js'
mk 5444444444444444444444444444444444444444 'echo s > img/.secret.png'
mk 5555555555555555555555555555555555555555 'echo s > README.md'
mk 5666666666666666666666666666666666666666 'echo s > js/x.py'
mk 5777777777777777777777777777777777777777 'rm index.html'
mk 5888888888888888888888888888888888888888 'mkdir .git && echo s > .git/config'
mk 9999999999999999999999999999999999999999 'rm img/og-image.png'          # pasa los controles, falla verify.sh
head -c 100000 /work/archives/$A.tar > $REPO/.git/archives/cccccccccccccccccccccccccccccccccccccccc.tar  # tar truncado
for r in A:$A R2:$R2 REAL-B:$BB sym:5111111111111111111111111111111111111111 dirsym:5222222222222222222222222222222222222222 \
         fifo:5333333333333333333333333333333333333333 hidden:5444444444444444444444444444444444444444 top:5555555555555555555555555555555555555555 \
         ext:5666666666666666666666666666666666666666 noindex:5777777777777777777777777777777777777777 dotgit:5888888888888888888888888888888888888888 \
         badverify:9999999999999999999999999999999999999999 corrupt:cccccccccccccccccccccccccccccccccccccccc; do
  echo "${r#*:}" > "$REPO/.git/refs-test/${r%%:*}"
done
echo "$A" > $REPO/.git/refs-test/origin/main
chown -R portfolio:portfolio $REPO

sec "2. nginx -t y configuración completa"
if nginx -t 2> "$OUT/nginx-t.txt"; then ok "nginx -t"; else ko "nginx -t"; fi; cat "$OUT/nginx-t.txt"
nginx -T > "$OUT/nginx-T.txt" 2>&1
t "nginx -T incluye portfolio.conf y el snippet" grep -q "portfolio-headers.conf" "$OUT/nginx-T.txt"
nginx
sleep 0.5
t "escucha solo en 127.0.0.1:8080" bash -c "grep -q ':1F90' /proc/net/tcp && ! grep -qE '00000000:1F90' /proc/net/tcp"
t "workers corren como usuario nginx (no root)" bash -c "[ \"\$(for p in /proc/[0-9]*; do tr '\\0' ' ' < \$p/cmdline 2>/dev/null | grep -q '^nginx: worker' && stat -c %U \$p; done | sort -u)\" = nginx ]"
t "antes del primer despliegue: 404, sin listado" bash -c "[ \"\$(curl -s -o /dev/null -w %{http_code} -H 'Host: andol.dev' $B/)\" = 404 ]"

sec "3. Primer despliegue (release A, commit real a9e5517)"
t "deploy.sh como root se rechaza" bash -c "! $LIB/deploy.sh A >/dev/null 2>&1"
dep A > "$OUT/deploy-A.txt" 2>&1; rc=$?
t "deploy A termina OK (verify.sh incluido)" [ $rc -eq 0 ]
tail -3 "$OUT/deploy-A.txt"
RA=$(cur); echo "release activa: $RA"
t "current es un symlink a releases/<id>" bash -c "[ -L $WEB/current ] && [[ \$(readlink $WEB/current) == $WEB/releases/* ]]"

sec "4. Exportación pública: contenido exacto, permisos y dueño"
(cd $WEB/current && find . -type f | sed 's|^\./||' | sort) > "$OUT/release-files.txt"
tar -tf /work/archives/$A.tar | grep -v '/$' | sed 's|^\./||' | sort > "$OUT/archive-files.txt"
t "release == git archive ($(wc -l < "$OUT/archive-files.txt") archivos)" diff -q "$OUT/release-files.txt" "$OUT/archive-files.txt"
t "45 archivos" [ "$(wc -l < "$OUT/release-files.txt")" -eq 45 ]
t "0 ocultos, 0 symlinks, 0 especiales" [ -z "$(find $WEB/current/ -mindepth 1 \( -name '.*' -o ! -type f ! -type d \))" ]
t "sin README, tests, deploy, docs, SQL, profile.jpg" bash -c "! grep -qE '^(README|tests/|deploy/|docs/|Certificados/SQL|img/profile\.jpg)' $OUT/release-files.txt"
t "archivos 644, carpetas 755, dueño portfolio" bash -c "[ -z \"\$(find $WEB/current/ \( -type f ! -perm 644 \) -o \( -type d ! -perm 755 \) -o ! -user portfolio)\" ]"
t "releases.log registra id, commit y ref" grep -q "$A A" $WEB/releases.log

sec "5. Permisos (mínimo privilegio)"
t "nginx no puede leer el repositorio" bash -c "! runuser -u nginx -- cat $REPO/.git/config >/dev/null 2>&1"
t "nginx no puede escribir en la release" bash -c "! runuser -u nginx -- touch $WEB/current/x 2>/dev/null"
t "nginx no puede cambiar current" bash -c "! runuser -u nginx -- ln -sfn /tmp $WEB/current 2>/dev/null"
t "portfolio no puede modificar los scripts" bash -c "! runuser -u portfolio -- sh -c 'echo x >> $LIB/deploy.sh' 2>/dev/null"
t "portfolio no puede modificar la config de Nginx" bash -c "! runuser -u portfolio -- sh -c 'echo x >> /etc/nginx/conf.d/portfolio.conf' 2>/dev/null"
t "portfolio no tiene shell interactiva" bash -c "[ \"\$(getent passwd portfolio | cut -d: -f7)\" = /usr/sbin/nologin ]"

sec "6. Contenido, tipos MIME, fuentes y PDF"
mime() { local p="$1" want="$2" got; got=$(hval content-type "$B$p"); [[ "$got" == $want* ]] && ok "MIME $p -> $got" || ko "MIME $p -> '$got' (esperado $want)"; }
mime / "text/html; charset=utf-8"; mime /index.html "text/html"; mime /css/styles.css "text/css"
mime /js/main.js "application/javascript"; mime /js/i18n.js "application/javascript"
mime /img/profile.webp "image/webp"; mime /img/og-image.png "image/png"; mime /img/favicon.svg "image/svg+xml"
mime /robots.txt "text/plain"; mime /sitemap.xml "text/xml"; mime /fonts/OFL.txt "text/plain"; mime /cv-es.pdf "application/pdf"
for f in $(cd $WEB/current/fonts && ls *.woff2); do
  c=$(code "$B/fonts/$f"); ty=$(hval content-type "$B/fonts/$f")
  [ "$c" = 200 ] && [ "$ty" = font/woff2 ] && ok "fuente $f 200 font/woff2" || ko "fuente $f $c $ty"
done
for f in cv-es.pdf cv-en.pdf cv-it.pdf "Certificados/Certificado-Introducción-a-la-Ciberseguridad-EducaciónIT.pdf"; do
  u="$B/$(python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$f" 2>/dev/null || printf %s "$f" | sed 's/ /%20/g;s/ó/%C3%B3/g')"
  curl -s -m 10 "${H[@]}" -o /tmp/dl.bin "$u"
  [ "$(sha256sum < /tmp/dl.bin)" = "$(sha256sum < "$WEB/current/$f")" ] && ok "descarga íntegra (sha256) $f" || ko "descarga $f"
done
t "PDF: Range devuelve 206" [ "$(code -r 0-99 "$B/cv-en.pdf")" = 206 ]
t "PDF: Content-Length correcto" [ "$(hval content-length "$B/cv-en.pdf")" = "$(stat -c %s $WEB/current/cv-en.pdf)" ]
t "HEAD / 200 sin cuerpo" [ "$(curl -s -I -m 10 "${H[@]}" -w '%{size_download}' -o /dev/null "$B/")" = 0 ]

sec "7. Compresión (gzip_min_length 1024: favicon.svg y sitemap.xml son más chicos)"
gz() { local p="$1" want="$2" e; e=$(hdr -H 'Accept-Encoding: gzip' "$B$p" | grep -i '^content-encoding:' | cut -d' ' -f2); [ "${e:-none}" = "$want" ] && ok "gzip $p -> ${e:-none}" || ko "gzip $p -> ${e:-none} (esperado $want)"; }
gz / gzip; gz /css/styles.css gzip; gz /js/i18n.js gzip; gz /js/main.js gzip; gz /img/favicon.svg none; gz /sitemap.xml none; gz /fonts/OFL.txt gzip
gz /fonts/IBMPlexSans-Regular-Latin1.woff2 none; gz /cv-es.pdf none; gz /img/profile.webp none
t "Vary: Accept-Encoding en contenido comprimible" bash -c "curl -s -D - -o /dev/null -H 'Host: andol.dev' -H 'X-Forwarded-Proto: https' -H 'Accept-Encoding: gzip' $B/css/styles.css | grep -qi '^vary: accept-encoding'"
t "el gzip se descomprime idéntico al original" bash -c "[ \"\$(curl -s -H 'Host: andol.dev' -H 'X-Forwarded-Proto: https' -H 'Accept-Encoding: gzip' $B/css/styles.css | gzip -dc | sha256sum)\" = \"\$(sha256sum < $WEB/current/css/styles.css)\" ]"

sec "8. Cabeceras de seguridad y CSP"
META=$(grep -o 'http-equiv="Content-Security-Policy" content="[^"]*"' $WEB/current/index.html | sed 's/.*content="//;s/"$//')
for p in / /css/styles.css /fonts/OFL.txt /cv-es.pdf /no-existe /.git/HEAD; do
  hd=$(hdr "$B$p"); miss=""
  for h in strict-transport-security content-security-policy x-content-type-options x-frame-options referrer-policy permissions-policy cross-origin-opener-policy cross-origin-resource-policy; do
    grep -qi "^$h:" <<<"$hd" || miss="$miss $h"; done
  [ -z "$miss" ] && ok "8 cabeceras en $p ($(head -1 <<<"$hd" | cut -d' ' -f2))" || ko "faltan en $p:$miss"
done
CSP=$(hval content-security-policy "$B/")
t "CSP de Nginx = CSP del <meta> + frame-ancestors 'none'" [ "$CSP" = "$(sed "s/; upgrade-insecure-requests/; frame-ancestors 'none'; upgrade-insecure-requests/" <<<"$META")" ]
echo "      CSP: $CSP"
t "CSP sin unsafe-eval ni script inline" bash -c "! grep -qE \"unsafe-eval|script-src[^;]*unsafe-inline\" <<<\"$CSP\""
t "HSTS sin includeSubDomains (no afecta a otros subdominios)" bash -c "[ \"$(hval strict-transport-security "$B/")\" = 'max-age=86400' ]"
t "Server: nginx sin versión" [ "$(hval server "$B/")" = nginx ]
t "Cache-Control /: no-cache" [ "$(hval cache-control "$B/")" = no-cache ]
t "Cache-Control css: 1 año immutable" [ "$(hval cache-control "$B/css/styles.css?v=22")" = "public, max-age=31536000, immutable" ]
t "Cache-Control fuentes/PDF: 7 días" [ "$(hval cache-control "$B/fonts/IBMPlexMono-Medium-Latin1.woff2")" = "public, max-age=604800" ]
t "Cache-Control txt/xml: 1 hora" [ "$(hval cache-control "$B/fonts/OFL.txt")" = "public, max-age=3600" ]
t "una sola cabecera CSP (sin duplicados)" [ "$(hdr "$B/" | grep -ci '^content-security-policy:')" = 1 ]

sec "9. Archivos ocultos, listados, 403/404, rutas codificadas"
# Plantar contenido prohibido directamente en la release activa (saltando los controles de deploy.sh)
asp mkdir -p $WEB/current/.git; asp sh -c "echo SECRETO > $WEB/current/.git/config; echo SECRETO > $WEB/current/.env; echo SECRETO > $WEB/current/img/.hidden.png; echo SECRETO > $WEB/current/img/notas.md; echo SECRETO > $WEB/current/js/x.sh"
nf() { local p="$1" c body; c=$(curl -s -m 10 --path-as-is "${H[@]}" -o /tmp/b -w '%{http_code}' "$B$p"); body=$(cat /tmp/b)
  if [[ "$c" =~ ^(400|403|404)$ ]] && ! grep -q SECRETO /tmp/b && ! grep -qi 'Index of' /tmp/b; then ok "$c $p"; else ko "$c $p (cuerpo: ${body:0:60})"; fi; }
for p in /.git/ /.git/config /.env /img/.hidden.png /img/notas.md /js/x.sh /%2egit/config /.git%2fconfig /img/..%2f.git/config \
         /x%2f..%2f.git%2fconfig /%2e%67it/config "//.git/config" /./.git/config /img/../.git/config /.GIT/config /img/ /css/ /fonts/ /Certificados/ /img /js \
         /README.md /tests/check.mjs /deploy/deploy.sh /docs/ "/Certificados/SQL%20-%20Coder%20House.png" /img/profile.jpg \
         /../../etc/passwd /img/..%2f..%2f..%2f..%2fetc/passwd /%00 /index.html%00.png /404.html; do nf "$p"; done
asp rm -rf $WEB/current/.git $WEB/current/.env $WEB/current/img/.hidden.png $WEB/current/img/notas.md $WEB/current/js/x.sh
c=$(curl -s -m 10 "${H[@]}" -o /tmp/b -w '%{http_code}' "$B/no-existe")
t "404 personalizada (404.html) en /no-existe" bash -c "[ $c = 404 ] && grep -q 'Página no encontrada' /tmp/b"
t "404 de un oculto usa la misma página (no confirma que existe)" bash -c "curl -s -H 'Host: andol.dev' -H 'X-Forwarded-Proto: https' $B/.git/config | cmp -s - /tmp/b"

sec "10. Métodos, redirecciones, Host, IP real"
for m in POST PUT DELETE PATCH OPTIONS; do t "$m -> 405" [ "$(curl -s -o /dev/null -X $m "${H[@]}" -w '%{http_code}' $B/)" = 405 ]; done
r=$(curl -s -o /dev/null -H 'Host: andol.dev' -H 'X-Forwarded-Proto: http' -w '%{http_code} %{redirect_url}' "$B/css/styles.css?v=22")
t "X-Forwarded-Proto http -> 301 https (conserva ruta y query): $r" [ "$r" = "301 https://andol.dev/css/styles.css?v=22" ]
r=$(curl -s -o /dev/null -H 'Host: www.andol.dev' -H 'X-Forwarded-Proto: https' -w '%{http_code} %{redirect_url}' "$B/?lang=en")
t "www -> 301 andol.dev: $r" [ "$r" = "301 https://andol.dev/?lang=en" ]
t "Host desconocido: único server del puerto, sirve el sitio (cloudflared solo manda andol.dev)" [ "$(curl -s -o /dev/null -H 'Host: otro.example' -w '%{http_code}' $B/)" = 200 ]
curl -s -o /dev/null "${H[@]}" -H 'CF-Connecting-IP: 203.0.113.7' "$B/?ip-test"
t "log con la IP real de CF-Connecting-IP" grep -q '^203.0.113.7 .*ip-test' /var/log/nginx/portfolio.access.log

sec "11. Symlinks y archivos especiales (Linux)"
echo "SECRETO-FUERA" > /tmp/fuera.txt; chmod 644 /tmp/fuera.txt
chmod 755 $REPO $REPO/.git; chmod 644 $REPO/.git/config      # aflojar a propósito: que solo frene disable_symlinks
asp ln -s /tmp/fuera.txt $WEB/current/img/l1.png
asp ln -s $REPO/.git/config $WEB/current/img/l2.png
asp ln -s $WEB/current/img/og-image.png $WEB/current/img/l3.png      # destino dentro de la release, mismo dueño
asp ln -s $REPO $WEB/current/img/ld                                   # carpeta
for p in /img/l1.png /img/l2.png /img/l3.png /img/ld/.git/config /img/ld/; do nf "$p"; done
t "el root current (symlink) sí se sirve" [ "$(code $B/img/og-image.png)" = 200 ]
# Control: misma prueba con disable_symlinks off, para demostrar que lo que bloquea es esa directiva
sed -i 's/disable_symlinks on from=\$document_root;/disable_symlinks off;/' /etc/nginx/conf.d/portfolio.conf; nginx -s reload; sleep 0.5
c1=$(code $B/img/l1.png); c2=$(curl -s "${H[@]}" $B/img/l2.png | grep -c SECRETO)
t "control (disable_symlinks off): el symlink SÍ filtraría ($c1, secreto=$c2)" [ "$c1" = 200 ]
install -m 644 /src/deploy/nginx/portfolio.conf /etc/nginx/conf.d/portfolio.conf; nginx -s reload; sleep 0.5
t "config restaurada: el symlink vuelve a bloquearse" [ "$(code $B/img/l1.png)" != 200 ]
asp rm -f $WEB/current/img/l1.png $WEB/current/img/l2.png $WEB/current/img/l3.png $WEB/current/img/ld
chmod 750 $REPO $REPO/.git; chmod 600 $REPO/.git/config; chown portfolio:portfolio $REPO/.git/config

sec "12. deploy.sh rechaza releases contaminadas (current no cambia, sin restos)"
before=$(cur); n0=$(nrel)
rej() { local ref="$1" want="$2" o rc; o=$(dep "$ref" 2>&1); rc=$?
  if [ $rc -ne 0 ] && grep -q "$want" <<<"$o" && [ "$(cur)" = "$before" ] && [ "$(nrel)" = "$n0" ] && [ "$(ntmp)" = 0 ]; then
    ok "rechaza $ref: $(grep ERROR <<<"$o" | head -1 | cut -c1-110)"; else ko "$ref rc=$rc: $o"; fi; }
rej sym "symlinks o archivos especiales"
rej dirsym "symlinks o archivos especiales"
rej fifo "symlinks o archivos especiales"
rej hidden "archivos ocultos"
rej top "no autorizados en la raíz"
rej ext "tipos de archivo no esperados"
rej noindex "falta index.html"
rej dotgit "no autorizados en la raíz"
rej corrupt ""
rej inexistente "Needed a single revision"
touch $REPO/.git/FAIL_FETCH; rej A "Could not resolve host"; rm -f $REPO/.git/FAIL_FETCH
t "el sitio siguió respondiendo 200 durante los rechazos" [ "$(code $B/)" = 200 ]

sec "13. Cambio atómico de versión bajo carga"
( end=$((SECONDS + 1000)); while [ -e /tmp/load ]; do
    for p in / /css/styles.css /robots.txt /fonts/IBMPlexSans-Regular-Latin1.woff2; do curl -s -o /dev/null -w '%{http_code}\n' "${H[@]}" "$B$p"; done
  done > "$OUT/load-codes.txt" ) &
touch /tmp/load; LP=$!
sleep 0.5
seen_b=0
for i in 1 2 3 4; do
  sleep 1.1; dep R2 > /dev/null 2>&1 || ko "deploy R2 #$i"
  curl -s "${H[@]}" $B/robots.txt | grep -q release-B && seen_b=$((seen_b + 1))
  sleep 1.1; dep A > /dev/null 2>&1 || ko "deploy A #$i"
done
rm -f /tmp/load; wait $LP 2>/dev/null
total=$(wc -l < "$OUT/load-codes.txt"); bad=$(grep -vc '^200$' "$OUT/load-codes.txt")
t "8 cambios de versión con $total peticiones concurrentes: $bad respuestas distintas de 200" [ "$bad" = 0 ]
t "la release nueva se sirve en cuanto se activa (4/4)" [ "$seen_b" = 4 ]
t "limpieza: quedan 5 releases (KEEP=5)" [ "$(nrel)" = 5 ]
t "la release activa nunca se borra" [ -d "$(readlink -f $WEB/current)" ]

sec "14. Despliegues concurrentes"
runuser -u portfolio -- flock $WEB/.deploy.lock sleep 3 &
sleep 0.3
o=$(dep R2 2>&1); rc=$?
t "un segundo despliegue simultáneo se rechaza: $(grep ERROR <<<"$o")" bash -c "[ $rc -ne 0 ] && grep -q 'otro despliegue' <<<\"$o\""
o=$(asp $LIB/rollback.sh 2>&1); rc=$?
t "un rollback simultáneo también se rechaza" bash -c "[ $rc -ne 0 ] && grep -q 'otro despliegue' <<<\"$o\""
wait

sec "15. Rollback"
sleep 1.1; dep R2 >/dev/null 2>&1; RB=$(cur)
t "estado: activa la release B ($RB)" bash -c "curl -s -H 'Host: andol.dev' -H 'X-Forwarded-Proto: https' $B/robots.txt | grep -q release-B"
o=$(asp $LIB/rollback.sh 2>&1); rc=$?
t "rollback.sh (anterior) OK y verificado" bash -c "[ $rc -eq 0 ] && grep -q 'VERIFICACIÓN OK' <<<\"$o\""
t "tras el rollback se sirve la release anterior" bash -c "! curl -s -H 'Host: andol.dev' -H 'X-Forwarded-Proto: https' $B/robots.txt | grep -q release-B"
asp $LIB/rollback.sh --list > "$OUT/rollback-list.txt" 2>&1; cat "$OUT/rollback-list.txt"
t "--list marca la activa" grep -q "^\* $(cur) (activa)" "$OUT/rollback-list.txt"
o=$(asp $LIB/rollback.sh "$RB" 2>&1); rc=$?
t "rollback.sh <id> vuelve a una release concreta" bash -c "[ $rc -eq 0 ] && [ \"\$(basename \$(readlink -f $WEB/current))\" = \"$RB\" ]"
t "rollback a la release ya activa: error claro" bash -c "runuser -u portfolio -- $LIB/rollback.sh $RB 2>&1 | grep -q 'ya está activa'"
t "rollback a un id inexistente: error, sin cambios" bash -c "runuser -u portfolio -- $LIB/rollback.sh 20990101T000000Z-zzzzzzz 2>&1 | grep -q 'no existe' && [ \"\$(basename \$(readlink -f $WEB/current))\" = \"$RB\" ]"
t "rollback como root se rechaza" bash -c "! $LIB/rollback.sh >/dev/null 2>&1"

sec "16. Recuperación ante fallos"
before=$(cur)
sleep 1.1; o=$(dep badverify 2>&1); rc=$?
echo "$o" | grep -E 'FALLA|ERROR|activa'
t "verify falla tras activar -> rollback automático a $before" bash -c "[ $rc -ne 0 ] && [ \"\$(basename \$(readlink -f $WEB/current))\" = \"$before\" ]"
t "el sitio queda sano tras el rollback automático" bash -c "$LIB/verify.sh $B >/dev/null"
nginx -s stop; sleep 0.5
sleep 1.1; o=$(dep A 2>&1); rc=$?
t "Nginx caído durante un deploy -> falla y deja la release anterior" bash -c "[ $rc -ne 0 ] && [ \"\$(basename \$(readlink -f $WEB/current))\" = \"$before\" ]"
nginx; sleep 0.5
t "Nginx vuelve y sirve la release anterior intacta" bash -c "$LIB/verify.sh $B >/dev/null"
t "sin directorios temporales huérfanos" [ "$(ntmp)" = 0 ]
sleep 1.1; dep REAL-B > "$OUT/deploy-realB.txt" 2>&1
t "deploy de otro commit real (bb7f1b4) OK" bash -c "tail -1 $OUT/deploy-realB.txt | grep -q listo"

sec "17. verify.sh final"
$LIB/verify.sh $B | tee "$OUT/verify-final.txt" | tail -4

cp /var/log/nginx/portfolio.error.log "$OUT/" 2>/dev/null
echo; echo "RESULTADO: $pass PASS, $fail FAIL"
