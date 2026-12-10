#!/bin/bash
# uso: encode.sh D01  -> render/D01.mp4 (titulo A), render/D01-ganchoB.mp4 (titulo B) e render/D01-capa.png
S="$(cd "$(dirname "$0")" && pwd)"; c=$1
SCR=${SCR:-$S/../../trabalho}; R=$S/../../render; mkdir -p $R
D=$(python3 -c "import json;print(json.load(open('$S/data/$c.json'))['dur'])")
VOPT="-c:v libx264 -preset slow -crf 19 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart"
AOPT="-c:a aac -b:a 160k -ar 48000 -ac 2"
ffmpeg -v error -y -framerate 30 -i $SCR/out/$c/%04d.jpg -i $SCR/audio/$c.wav -vf format=yuv420p $VOPT $AOPT -t $D $R/$c.mp4
[ -d $SCR/out/${c}_B ] || { ls -la $R/$c.mp4 | awk '{print $5, $9}'; exit 0; }   # corte de stories: so o mp4
T=$SCR/out/${c}_Bfull; rm -rf $T; mkdir -p $T; ln -s $SCR/out/$c/*.jpg $T/; for f in $SCR/out/${c}_B/*.jpg; do ln -sf $f $T/; done
ffmpeg -v error -y -framerate 30 -i $T/%04d.jpg -i $SCR/audio/$c.wav -vf format=yuv420p $VOPT $AOPT -t $D $R/$c-ganchoB.mp4
if [ -d $SCR/out/${c}_C ]; then T=$SCR/out/${c}_Cfull; rm -rf $T; mkdir -p $T; ln -s $SCR/out/$c/*.jpg $T/; for f in $SCR/out/${c}_C/*.jpg; do ln -sf $f $T/; done
  ffmpeg -v error -y -framerate 30 -i $T/%04d.jpg -i $SCR/audio/$c.wav -vf format=yuv420p $VOPT $AOPT -t $D $R/$c-ganchoC.mp4; fi
ffmpeg -v error -y -i $SCR/out/${c}_capa/0048.jpg $R/$c-capa.png   # capa sem a camada de legenda
ls -la $R/$c.mp4 $R/$c-gancho*.mp4 $R/$c-capa.png | awk '{print $5, $9}'
