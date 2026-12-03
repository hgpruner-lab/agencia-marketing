#!/bin/bash
# uso: encode.sh C04  -> render/C04.mp4 (com audio), render/C04-sem-audio.mp4 e render/C04-capa.png
S="$(cd "$(dirname "$0")" && pwd)"; c=$1
SCR=${SCR:-/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/lote2}
R=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-10-criativos/render; mkdir -p $R
B=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4
D=$(grep -o 'DUR:[0-9.]*' $S/$c.html | head -1 | cut -d: -f2); CAPA=$(grep -o 'CAPA:[0-9]*' $S/$c.html | head -1 | cut -d: -f2)
VOPT="-c:v libx264 -preset slow -crf 20 -maxrate 4.2M -bufsize 8.4M -pix_fmt yuv420p -profile:v high -level 4.1 -r 30 -movflags +faststart"
VF="noise=alls=7:allf=t,format=yuv420p"
if [ "$c" = "C06" ]; then
  python3 -I $S/sfx_c06.py $SCR/audio/c06.wav
  ffmpeg -v error -y -framerate 30 -i $SCR/out/$c/%04d.jpg -i $SCR/audio/c06.wav -filter_complex "[0:v]$VF[v];[1:a]loudnorm=I=-16:TP=-1.5:LRA=11,atrim=0:$D[a]" -map "[v]" -map "[a]" $VOPT -c:a aac -b:a 128k -ar 48000 -t $D $R/$c.mp4
else
  ffmpeg -v error -y -framerate 30 -i $SCR/out/$c/%04d.jpg -ss 1.4 -t 12 -i $B -ss 1.4 -t 12 -i $B -filter_complex "[0:v]$VF[v];[1:a][2:a]acrossfade=d=1.2[am];[am]highpass=f=90,lowpass=f=7000,volume=-15dB,afade=t=in:d=0.5,afade=t=out:st=$(python3 -c "print($D-2)"):d=2.0,apad=whole_dur=$D,atrim=0:$D[a]" -map "[v]" -map "[a]" $VOPT -c:a aac -b:a 128k -ar 48000 -t $D $R/$c.mp4
fi
ffmpeg -v error -y -framerate 30 -i $SCR/out/$c/%04d.jpg -vf "$VF" $VOPT -an -t $D $R/$c-sem-audio.mp4
ffmpeg -v error -y -i $SCR/out/$c/$(printf %04d $CAPA).jpg $R/$c-capa.png
ls -la $R/$c.mp4 $R/$c-sem-audio.mp4 $R/$c-capa.png | awk '{print $5, $9}'
