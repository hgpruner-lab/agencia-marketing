#!/bin/bash
# uso: encode.sh <versao A|B|C> <nome do arquivo de saida, ex.: flair>
S="$(cd "$(dirname "$0")" && pwd)"; v=$1; n=${2:-$1}; R=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-anuncio-motion/render
B=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4
D=18.6; mkdir -p $R
VOPT="-c:v libx264 -preset slow -crf 20 -maxrate 4.4M -bufsize 8.8M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -movflags +faststart"
ffmpeg -v error -y -framerate 30 -i $S/out/$v/%04d.jpg -ss 1.4 -t 12 -i $B -ss 1.4 -t 8 -i $B -filter_complex "[0:v]noise=alls=7:allf=t,format=yuv420p[v];[1:a][2:a]acrossfade=d=1.2[am];[am]highpass=f=90,lowpass=f=7000,volume=-15dB,afade=t=in:d=0.5,afade=t=out:st=16.6:d=2.0,apad=whole_dur=$D,atrim=0:$D[a]" -map "[v]" -map "[a]" $VOPT -c:a aac -b:a 128k -ar 48000 -t $D $R/anuncio-$n.mp4
ffmpeg -v error -y -framerate 30 -i $S/out/$v/%04d.jpg -vf "noise=alls=7:allf=t,format=yuv420p" $VOPT -an -t $D $R/anuncio-$n-sem-audio.mp4
