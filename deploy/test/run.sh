#!/usr/bin/env bash
# Prueba Nginx y el kit de despliegue en un contenedor Linux aislado (sin red).
#
#   deploy/test/run.sh [commit-A] [commit-B]     (por defecto: HEAD y HEAD~1)
#
# Necesita Docker y git. No abre puertos ni usa la red: todo corre dentro del
# contenedor contra 127.0.0.1:8080. La imagen va fijada por digest.
set -euo pipefail
IMAGE="nginx:1.30.9-trixie@sha256:3365b0811db5367912f2591c660ec6b4ec3795f3a9e02f675104d1bd25bbb652"
ROOT="$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
A="$(git -C "$ROOT" rev-parse "${1:-HEAD}")"
B="$(git -C "$ROOT" rev-parse "${2:-HEAD~1}")"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

mkdir -p "$WORK/archives"
for c in "$A" "$B"; do git -C "$ROOT" archive --format=tar "$c" > "$WORK/archives/$c.tar"; done
echo "$A" > "$WORK/A.sha"; echo "$B" > "$WORK/B.sha"
cp "$ROOT/deploy/test/run-tests.sh" "$ROOT/deploy/test/git-shim.sh" "$WORK/"

# En Git Bash (Windows): rutas C:/... para Docker y sin reescritura automática.
WORK_HOST="$(cygpath -m "$WORK" 2>/dev/null || echo "$WORK")"
MSYS_NO_PATHCONV=1 docker run --rm --network none \
  -v "$ROOT:/src:ro" -v "$WORK_HOST:/work" "$IMAGE" bash /work/run-tests.sh 2>/dev/null \
  | grep -v '\[notice\]' > "$WORK/result.txt" || true
cat "$WORK/result.txt"
grep -q '^RESULTADO: [0-9]* PASS, 0 FAIL$' "$WORK/result.txt"
