#!/bin/bash
# Refaz tudo do zero: fazer-tudo.sh [D01 D02 ...]   (padrao: P01 P04 P08 P10)
# Precisa dos brutos da G1 em ../../brutos-g1/ (fora do git) e de segs preenchidos em specs.py.
# Temporarios pesados (quadros, audio) vao para $SCR (padrao: ../trabalho, ignorado pelo git).
S="$(cd "$(dirname "$0")" && pwd)"; export SCR=${SCR:-$S/../../trabalho}; export CLIPS=$SCR/clips
for v in ${@:-P01 P04 P08 P10}; do
  python3 $S/build.py $v      # dados + audio + quadros do bruto
  $S/renderv.sh $v            # motion (HTML/Playwright) -> quadros finais
  $S/encode.sh $v             # H.264 + AAC, capa e variante B do titulo
done
