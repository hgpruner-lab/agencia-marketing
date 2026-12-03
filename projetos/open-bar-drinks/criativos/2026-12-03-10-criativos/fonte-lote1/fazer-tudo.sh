#!/bin/bash
# Refaz o lote 1 (C01, C02, C03, C09, C10-modelo): extrai as cenas do bruto, renderiza os quadros e exporta MP4 + capa.
# Precisa de ffmpeg, Node e Playwright (Chromium). Temporários em $WORK (padrão: scratchpad/lote1).
S="$(cd "$(dirname "$0")" && pwd)"; cd "$S"; export WORK=${WORK:-/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/lote1}
R=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-10-criativos/render
./extract.sh foam 6.0 0.9 1200 2133 360 900 none 0
./extract.sh pour 3.62 1.1 1200 2133 400 200 pour 0
./extract.sh team 4.82 1.13 1069 1900 120 0 team 0
./extract.sh lantern 6.9 1.25 2160 3840 0 0 none 1
./extract.sh flair 10.42 2.6 1400 2489 400 0 flair 0
./extract.sh serve 8.6 0.8 1080 1920 480 0 serve 0
# planos abertos (quadro inteiro, sem recorte): brinde, equipe/bar, flair
./extract.sh toast 1.30 1.25 2160 3840 0 0 none 0
./extract.sh teamw 4.78 1.15 2160 3840 0 0 none 0
./extract.sh flairw 10.45 1.2 2160 3840 0 0 none 0
# conceito duração nome-de-saída quadro-da-capa
for x in "C01 7 C01 45" "C02 18 C02 45" "C03 15 C03 84" "C09 12 C09 50" "C10 18 C10-modelo 45"; do set -- $x
  ./renderv.sh $1 $2 && ./folhas.sh $1 && ./encode.sh $1 $2 $3
  ffmpeg -v error -y -i $WORK/out/$1/$(printf %04d $4).jpg $R/$3-capa.png
done
