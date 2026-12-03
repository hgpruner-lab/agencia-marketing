#!/bin/bash
# Extrai uma cena do bruto em camera lenta (120 quadros por segundo de origem), com a cor da rodada 4
# e mascara de conformidade (desfoque de rotulos).
# uso: extract.sh <nome> <inicio> <duracao> <cropW> <cropH> <cropX> <cropY> <mascara> <blurall 0|1>
# Saida: $OUTD/<nome>/%04d.jpg (OUTD padrao: ./clips). Use uma pasta nova/vazia.
S="$(cd "$(dirname "$0")" && pwd)"
B=/home/user/projetos/open-bar-drinks/criativos/2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4
n=$1; st=$2; du=$3; cw=$4; ch=$5; cx=$6; cy=$7; mk=$8; ba=$9
O="${OUTD:-$S/clips}"; mkdir -p "$O/$n"
GRADE="colorbalance=rm=0.03:gm=0.0:bm=-0.04:rh=0.02:bh=-0.05:rs=0.01:bs=-0.01,eq=contrast=1.05:saturation=0.92:gamma=0.96,curves=all='0/0.025 0.5/0.49 0.85/0.80 1/0.91'"
if [ "$ba" = "1" ]; then EXTRA=",gblur=sigma=22,eq=brightness=-0.06"; else EXTRA=""; fi
ffmpeg -v error -y -ss $st -t $du -i $B -loop 1 -i $S/masks/$mk.png -filter_complex "\
[0:v]crop=$cw:$ch:$cx:$cy,scale=1242:2208:flags=lanczos,fps=30,minterpolate=fps=120:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,$GRADE$EXTRA,format=gbrp,split[a][b];\
[b]gblur=sigma=40,eq=brightness=-0.22:saturation=0.6,format=gbrp[bb];[1:v]format=gbrp[m];\
[a][bb][m]maskedmerge,format=yuvj444p" -frames:v $(python3 -c "print(int(round($du*120)))") -q:v 3 "$O/$n/%04d.jpg"
echo "$n done $(ls "$O/$n" | wc -l)"
