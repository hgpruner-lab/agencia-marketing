#!/bin/bash
S="$(cd "$(dirname "$0")" && pwd)"; v=$1; R=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-anuncio-motion/render
B=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4
mkdir -p $R
VOPT="-c:v libx264 -preset slow -crf 19 -maxrate 5M -bufsize 10M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -movflags +faststart"
ffmpeg -v error -y -framerate 30 -i $S/out/$v/%04d.jpg -ss 1.4 -t 12 -i $B -filter_complex "[0:v]noise=alls=7:allf=t,format=yuv420p[v];[1:a]highpass=f=90,lowpass=f=7000,volume=-15dB,afade=t=in:d=0.5,afade=t=out:st=10.2:d=1.8,apad=whole_dur=15,atrim=0:15[a]" -map "[v]" -map "[a]" $VOPT -c:a aac -b:a 128k -ar 48000 -t 15 $R/anuncio-$v.mp4
ffmpeg -v error -y -framerate 30 -i $S/out/$v/%04d.jpg -vf "noise=alls=7:allf=t,format=yuv420p" $VOPT -an -t 15 $R/anuncio-$v-sem-audio.mp4
ls -la $R/anuncio-$v*.mp4
