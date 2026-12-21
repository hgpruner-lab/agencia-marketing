#!/bin/bash
# Versao de ANUNCIO (Meta Ads): anuncio.sh D01 [D02 ...] -> render/D01-anuncio.mp4
# Mesmo corte, legenda e gancho A aprovados; zona segura de Reels; tela final "Solicite seu orcamento" + WhatsApp (48) 99960-2898.
S="$(cd "$(dirname "$0")" && pwd)"; export SCR=${SCR:-$S/../trabalho}; export CLIPS=$SCR/clips; export AD=1; R=$S/../render
VOPT="-c:v libx264 -preset slow -crf 19 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart"
AOPT="-c:a aac -b:a 160k -ar 48000 -ac 2"
for c in "$@"; do
  [ -d $CLIPS/${c}_s1 ] || python3 $S/build.py $c quadros
  [ -f $SCR/audio/$c.wav ] || python3 $S/build.py $c audio
  NF=$(python3 -c "import json;print(int(round(json.load(open('$S/data/$c.json'))['dur']*30)))")
  D=$(python3 -c "import json;print(json.load(open('$S/data/$c.json'))['dur'])")
  O=$SCR/out/${c}-ad; rm -rf $O; mkdir -p $O; q=$(( (NF+3)/4 ))
  for k in 0 1 2 3; do s=$((k*q)); e=$((s+q)); [ $e -gt $NF ] && e=$NF; [ $s -lt $e ] && node $S/render.js $c $s $e $O > $SCR/ra_${c}_$k.log 2>&1 & done; wait
  echo "$c quadros $(ls $O | wc -l)/$NF erros: $(cat $SCR/ra_${c}_*.log | grep -c ERR)"
  ffmpeg -v error -y -framerate 30 -i $O/%04d.jpg -i $SCR/audio/$c.wav -vf format=yuv420p $VOPT $AOPT -t $D $R/$c-anuncio.mp4
  ls -la $R/$c-anuncio.mp4 | awk '{print $5, $9}'
done
