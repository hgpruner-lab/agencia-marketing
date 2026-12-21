#!/bin/bash
# Extrai os planos de B-roll (acervo proprio da WH) em quadros 1080x1920 a 30 fps -> ../trabalho/clips/<nome>/%04d.jpg
# uso: prep.sh   (precisa do bruto ../../2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4 e das fotos de captacao/acervo-2026-12-09)
S="$(cd "$(dirname "$0")" && pwd)"; W=$S/../trabalho; mkdir -p $W/clips $W/fotos
SRC=$S/../../2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4
FOT=$S/../../../captacao/acervo-2026-12-09/trabalho/jpg
COR="eq=contrast=1.05:saturation=1.08:gamma=0.99"
clip(){ # nome inicio dur velocidade crop
  n=$1; a=$2; d=$3; v=$4; c=$5; o=$W/clips/$n; rm -rf $o; mkdir -p $o
  if [ "$v" = "1" ]; then F="crop=$c,scale=1080:1920:flags=lanczos,$COR,fps=30"
  else F="crop=$c,scale=1080:1920:flags=lanczos,$COR,setpts=PTS/$v,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:vsbmc=1"; fi
  ffmpeg -v error -y -ss $a -t $d -i $SRC -vf "$F" -q:v 3 $o/%04d.jpg; echo "$n $(ls $o | wc -l) quadros"
}
clip flair   10.50 2.45 0.85 2160:3840:0:0 &
clip pour    3.65  0.95 0.5  2160:3840:0:0 &
clip team    4.65  1.30 0.75 2160:3840:0:0 &
clip shaker  8.25  1.00 0.6  2160:3840:0:0 &
wait
clip barline 6.70  1.40 0.5  1188:2112:972:1536
for f in 7833 7788 7850; do ffmpeg -v error -y -i $FOT/IMG_$f.jpg -vf "scale=1350:-1,$COR" -q:v 2 $W/fotos/$f.jpg; done; ls $W/fotos
