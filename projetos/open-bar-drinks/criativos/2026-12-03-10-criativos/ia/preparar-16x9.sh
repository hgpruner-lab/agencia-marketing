#!/usr/bin/env bash
# Gera versões 1:1, 4:5 e 9:16 a partir de uma imagem 16:9 (1280x720).
# Uso: preparar-16x9.sh entrada.jpg nome x_centro_assunto
# 1:1 e 4:5: recorte direto no assunto + lanczos + unsharp leve.
# 9:16: fundo desfocado/escurecido + recorte 4:5 nítido no centro com bordas em degradê.
set -euo pipefail
IN="$1"; NAME="$2"; CX="$3"; MODO="${4:-desfoque}"  # desfoque | bordas
OUT="$(dirname "$0")/prontas"
W=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$IN")
H=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$IN")
clampx() { local w=$1; local x=$((CX - w/2)); ((x<0)) && x=0; ((x+w>W)) && x=$((W-w)); echo $x; }
S1=$H; X1=$(clampx $S1)
W45=$((H*4/5)); X45=$(clampx $W45)
W916=$((H*9/16)); X916=$(clampx $W916)
SH="unsharp=5:5:0.6:5:5:0"
ffmpeg -y -v error -i "$IN" -vf "crop=$S1:$H:$X1:0,scale=1080:1080:flags=lanczos,$SH" "$OUT/${NAME}_1x1.png"
ffmpeg -y -v error -i "$IN" -vf "crop=$W45:$H:$X45:0,scale=1080:1350:flags=lanczos,$SH" "$OUT/${NAME}_4x5.png"
FEATHER="format=rgba,geq=r='r(X,Y)':g='g(X,Y)':b='b(X,Y)':a='255*pow(clip(min(Y/260\\,(H-1-Y)/260)\\,0\\,1)\\,1.4)'"
if [ "$MODO" = "bordas" ]; then
  # extensão de bordas: estica a primeira/última linha da imagem, desfoca e escurece nas pontas (sem "fantasma" do assunto)
  BG="[0]crop=$W45:$H:$X45:0,scale=1080:1350:flags=lanczos,pad=1080:1920:0:285,fillborders=top=285:bottom=285:mode=smear,gblur=sigma=45,eq=brightness=-0.06:saturation=0.85,format=rgb24,geq=r='r(X,Y)*(0.45+0.55*clip(min(Y,H-Y)/500,0,1))':g='g(X,Y)*(0.45+0.55*clip(min(Y,H-Y)/500,0,1))':b='b(X,Y)*(0.45+0.55*clip(min(Y,H-Y)/500,0,1))'[bg]"
else
  BG="[0]crop=$W916:$H:$X916:0,scale=1080:1920:flags=lanczos,gblur=sigma=38,eq=brightness=-0.10:saturation=0.85[bg]"
fi
ffmpeg -y -v error -i "$IN" -filter_complex "$BG;[0]crop=$W45:$H:$X45:0,scale=1080:1350:flags=lanczos,$SH,$FEATHER[fg];[bg][fg]overlay=0:285,format=rgb24" "$OUT/${NAME}_9x16.png"
echo "ok $NAME (x1=$X1 x45=$X45 x916=$X916)"
