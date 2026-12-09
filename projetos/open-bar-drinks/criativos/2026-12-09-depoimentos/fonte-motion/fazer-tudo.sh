#!/bin/bash
# Refaz tudo do zero: fazer-tudo.sh [D01 D02 ...]   (padrao: os 5)
# Precisa dos brutos em ../brutos/IMG_2429.MOV, IMG_2430.MOV, IMG_2431.MOV (fora do git).
# Temporarios pesados (quadros, audio) vao para $SCR (padrao: ../trabalho, ignorado pelo git).
S="$(cd "$(dirname "$0")" && pwd)"; export SCR=${SCR:-$S/../trabalho}; export CLIPS=$SCR/clips
for v in ${@:-D01 D02 D03 D04 D05}; do
  python3 $S/build.py $v      # dados + audio + quadros do bruto
  $S/renderv.sh $v            # motion (HTML/Playwright) -> quadros finais
  $S/encode.sh $v             # H.264 + AAC, capa e variante B do titulo
done
