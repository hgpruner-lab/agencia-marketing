#!/bin/bash
# uso: folhas.sh <V> -> $WORK/folha_<V>_3s.jpg (0-3 s a 10 qps) e $WORK/folha_<V>_todo.jpg (inteiro a 3 qps)
export WORK=${WORK:-/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/lote1}; v=$1; O=$WORK/out/$v
N=$(ls $O | wc -l); n3=$(( (N/10+9)/10 ))
ffmpeg -v error -y -framerate 30 -i $O/%04d.jpg -vf "select='lt(n\,90)*not(mod(n\,3))',scale=200:-1,tile=10x3" -frames:v 1 $WORK/folha_${v}_3s.jpg
ffmpeg -v error -y -framerate 30 -i $O/%04d.jpg -vf "select='not(mod(n\,10))',scale=160:-1,tile=12x$(( (N/10+11)/12 ))" -frames:v 1 $WORK/folha_${v}_todo.jpg
