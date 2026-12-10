#!/bin/bash
# Refaz o Reels do zero: fazer.sh P46   -> ../../render/P46.mp4 (gancho A), P46-ganchoB.mp4, P46-ganchoC.mp4, P46-capa.png
# Precisa do acervo em captacao/acervo-2026-12-09/brutos (fora do git) e das fotos tratadas (python3 ../prep.py).
# Quadros e audio temporarios vao para $SCR (padrao: ../../trabalho, fora do git).
S="$(cd "$(dirname "$0")" && pwd)"; c=${1:-P46}
export SCR=${SCR:-$S/../../trabalho}; export CLIPS=$SCR/clips; R=$S/../../render; mkdir -p $R
python3 $S/build.py $c
NF=$(python3 -c "import json;print(int(round(json.load(open('$S/data/$c.json'))['dur']*30)))")
D=$(python3 -c "import json;print(json.load(open('$S/data/$c.json'))['dur'])")
NB=$(python3 -c "import json;print(int(json.load(open('$S/data/$c.json'))['titleOut']*30)+2)")
O=$SCR/out/$c; rm -rf $O; mkdir -p $O; q=$(( (NF+3)/4 ))
for k in 0 1 2 3; do s=$((k*q)); e=$((s+q)); [ $e -gt $NF ] && e=$NF; node $S/render.js $c $s $e $O > $SCR/r_${c}_$k.log 2>&1 & done; wait
for v in 1 2; do L=$([ $v = 1 ] && echo B || echo C); node $S/render.js $c 0 $NB $SCR/out/${c}_$L $v > $SCR/r_${c}_$L.log 2>&1 & done
CAPA=1 node $S/render.js $c 48 49 $SCR/out/${c}_capa > $SCR/r_${c}_capa.log 2>&1 & wait
grep -h "ERR" $SCR/r_${c}_*.log | sort | uniq -c | head; echo "$c quadros: $(ls $O | wc -l) / $NF"
VOPT="-c:v libx264 -preset slow -crf 18 -maxrate 8M -bufsize 16M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart"
AOPT="-c:a aac -b:a 160k -ar 48000 -ac 2"
ffmpeg -v error -y -framerate 30 -i $O/%04d.jpg -i $SCR/audio/$c.wav $VOPT $AOPT -t $D $R/$c.mp4
for L in B C; do T=$SCR/out/${c}_${L}full; rm -rf $T; mkdir -p $T; ln -s $O/*.jpg $T/; for f in $SCR/out/${c}_$L/*.jpg; do ln -sf $f $T/; done
  ffmpeg -v error -y -framerate 30 -i $T/%04d.jpg -i $SCR/audio/$c.wav $VOPT $AOPT -t $D $R/$c-gancho$L.mp4; done
ffmpeg -v error -y -i $SCR/out/${c}_capa/0048.jpg $R/$c-capa.png
ls -la $R/$c*.mp4 $R/$c-capa.png | awk '{print $5, $9}'
