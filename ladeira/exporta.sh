#!/bin/sh
# exporta todos os pilotos (completo + leve) para public/modelos: sh exporta.sh [id...]
cd "$(dirname "$0")"; mkdir -p public/modelos
L="$*"; [ -z "$L" ] && L="turbo volt byte vigor aurora crox pipo orbit blob solei calavo bruzz nix gear drako zee doc rust mia bravo"
for n in $L; do echo "$n.bin 1 $n"; echo "$n-leve.bin .3 $n"; done | xargs -P 4 -L 1 sh -c 'python3 src/escultura/$2.py public/modelos/$0 $1 | grep "ERRO\|KB"'
rm -rf src/escultura/__pycache__
