#!/bin/bash
# Refaz os anuncios com preco: fazer.sh [P01 P02 P03] -> ../render/PRECO-P0x.mp4
S="$(cd "$(dirname "$0")" && pwd)"; W=$S/../trabalho; R=$S/../render; mkdir -p $R
[ -d $W/clips/flair ] || $S/prep.sh
python3 $S/cues.py
VOPT="-c:v libx264 -preset slow -crf 19 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart"
for c in ${@:-P01 P02 P03}; do
  D=$(python3 -c "import json;print(json.load(open('$W/$c-cues.json'))['dur'])"); NF=$(python3 -c "print(int(round($D*30)))")
  O=$W/out/$c; rm -rf $O; mkdir -p $O; q=$(( (NF+3)/4 ))
  for k in 0 1 2 3; do s=$((k*q)); e=$((s+q)); [ $e -gt $NF ] && e=$NF; node $S/render.js $c $s $e $O > $W/r_${c}_$k.log 2>&1 & done; wait
  echo "$c quadros $(ls $O | wc -l)/$NF erros: $(cat $W/r_${c}_*.log | grep -c ERR)"
  python3 $S/audio.py $W/$c-cues.json $W/$c.wav
  ffmpeg -v error -y -framerate 30 -i $O/%04d.jpg -i $W/$c.wav -vf format=yuv420p $VOPT -c:a aac -b:a 160k -ar 48000 -ac 2 -t $D $R/PRECO-$c.mp4
  ls -la $R/PRECO-$c.mp4 | awk '{print $5, $9}'
done
