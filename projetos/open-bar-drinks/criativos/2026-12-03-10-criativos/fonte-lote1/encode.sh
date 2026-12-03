#!/bin/bash
# uso: encode.sh <C01|...> <duração> <nome de saída, ex.: C01 ou C10-modelo>
export WORK=${WORK:-/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/lote1}
v=$1; D=$2; n=$3; R=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-10-criativos/render
B=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4
mkdir -p $R
VOPT="-c:v libx264 -preset slow -crf 20 -maxrate 4.4M -bufsize 8.8M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -movflags +faststart"
FO=$(python3 -c "print(max(0,$D-2.0))")
# áudio: só o som ambiente do bruto, baixo (sem música com direitos); a música entra na Meta usando a versão -sem-audio
ffmpeg -v error -y -framerate 30 -i $WORK/out/$v/%04d.jpg -ss 1.4 -t 12 -i $B -ss 1.4 -t 12 -i $B -filter_complex "[0:v]noise=alls=7:allf=t,format=yuv420p[v];[1:a][2:a]acrossfade=d=1.2[am];[am]highpass=f=90,lowpass=f=7000,volume=-15dB,afade=t=in:d=0.5,afade=t=out:st=$FO:d=2.0,apad=whole_dur=$D,atrim=0:$D[a]" -map "[v]" -map "[a]" $VOPT -c:a aac -b:a 128k -ar 48000 -t $D $R/$n.mp4
ffmpeg -v error -y -framerate 30 -i $WORK/out/$v/%04d.jpg -vf "noise=alls=7:allf=t,format=yuv420p" $VOPT -an -t $D $R/$n-sem-audio.mp4
ls -la $R/$n.mp4 $R/$n-sem-audio.mp4
