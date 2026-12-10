#!/bin/bash
# uso: fazer.sh <v> <g> [ad <quadro-inicial-da-tela-final>]
#   fazer.sh 1 A          -> ../render/ANIM-1.mp4 (+ ANIM-1-capa.png)
#   fazer.sh 1 B          -> ../render/ANIM-1-ganchoB.mp4
#   fazer.sh 1 A ad 1044  -> ../render/ANIM-1-anuncio.mp4 (só a tela final muda: "toque em Enviar mensagem")
# Quadros temporários em $SCR (fora do git). Precisa de node + playwright + ffmpeg + python3/numpy.
S="$(cd "$(dirname "$0")" && pwd)"; v=$1; g=$2; ad=$3; FROM=${4:-${FROM:-0}}
SCR=${SCR:-/tmp/anim-wh}; Q=$SCR/q$v$g$ad; mkdir -p $Q; R=$S/../render; mkdir -p $R; N=${N:-4}
node $S/render.js $v $g 0 1 $Q $ad   # quadro 0 + lista de efeitos (cues)
TOT=$(python3 -c "import json;print(round(json.load(open('$SCR/cues-$v$g.json'))['dur']*30))")
if [ "$ad" = "ad" ]; then for f in $SCR/q$v$g/*.jpg; do b=$(basename $f .jpg); [ $((10#$b)) -lt $FROM ] && ln -sf $f $Q/; done; fi
STEP=$(( (TOT - FROM + N - 1) / N ))
for i in $(seq 0 $((N-1))); do node $S/render.js $v $g $((FROM + i*STEP)) $((FROM + (i+1)*STEP)) $Q $ad & done; wait
[ -f $SCR/a$v$g.wav ] && [ "$ad" = "ad" ] || python3 -I $S/audio.py $SCR/cues-$v$g.json $SCR/a$v$g.wav
NAME=ANIM-$v; [ "$g" = "B" ] && NAME=$NAME-ganchoB; [ "$ad" = "ad" ] && NAME=$NAME-anuncio
ffmpeg -v error -y -framerate 30 -i $Q/%04d.jpg -i $SCR/a$v$g.wav -c:v libx264 -preset slow -crf 18 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest $R/$NAME.mp4
ls -la $R/$NAME.mp4 | awk '{print $5, $9}'
