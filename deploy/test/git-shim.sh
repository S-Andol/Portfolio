#!/bin/bash
# Doble de prueba de git (la imagen de Nginx no trae git).
# Imita los 3 subcomandos que usa deploy.sh. Los .tar de archives/ son salidas
# reales de `git archive` generadas en la PC; las variantes contaminadas se
# derivan de ellas dentro del contenedor.
REPO=.
[ "$1" = "-C" ] && { REPO="$2"; shift 2; }
case "$1" in
  fetch)
    if [ -e "$REPO/.git/FAIL_FETCH" ]; then
      echo "fatal: unable to access 'https://github.com/S-Andol/Portfolio.git/': Could not resolve host: github.com" >&2
      exit 128
    fi
    exit 0 ;;
  rev-parse)
    ref="${3%^\{commit\}}"
    if [ -f "$REPO/.git/refs-test/$ref" ]; then cat "$REPO/.git/refs-test/$ref"; else
      echo "fatal: Needed a single revision" >&2; exit 128; fi ;;
  archive)
    commit="${@: -1}"
    cat "$REPO/.git/archives/$commit.tar" ;;
  *) echo "git-shim: subcomando no soportado: $*" >&2; exit 2 ;;
esac
