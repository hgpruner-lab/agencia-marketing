#!/bin/bash
# Refaz tudo: extrai cenas do bruto (slow motion + cor), renderiza A/B/C e exporta MP4.
S="$(cd "$(dirname "$0")" && pwd)"; cd "$S"
./extract.sh foam 6.0 0.9 1200 2133 360 900 none 0
./extract.sh pour 3.62 1.1 1200 2133 400 200 pour 0
./extract.sh team 4.82 1.13 1069 1900 120 0 team 0
./extract.sh lantern 6.9 1.25 2160 3840 0 0 none 1
./extract.sh serve 8.6 0.8 1080 1920 480 0 serve 0
./extract.sh flair 10.42 2.6 1400 2489 400 0 flair 0
./renderv.sh B; ./encode.sh B flair
for v in A C; do ./renderv.sh $v; ./encode.sh $v $v; done
