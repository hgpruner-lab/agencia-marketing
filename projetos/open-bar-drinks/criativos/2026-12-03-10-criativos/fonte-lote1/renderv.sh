#!/bin/bash
# uso: renderv.sh <C01|C02|C03|C09|C10> <duração em s>  -> quadros em $WORK/out/<V>
S="$(cd "$(dirname "$0")" && pwd)"; export WORK=${WORK:-/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/lote1}
v=$1; N=$(python3 -c "print(int(round($2*30)))"); O=$WORK/out/$v; rm -rf $O; mkdir -p $O
mkdir -p $WORK/site; cp -r $S/comp.html $S/fonts $S/assets $WORK/site/; ln -sfn $WORK/clips $WORK/site/clips
q=$(( (N+3)/4 ))
for k in 0 1 2 3; do a=$((k*q)); b=$(( (k+1)*q )); [ $b -gt $N ] && b=$N; node $S/render.js $v $a $b $O > $WORK/r_$v.$k.log 2>&1 & done
wait; echo "$v: $(ls $O | wc -l)/$N quadros"; cat $WORK/r_$v.*.log
