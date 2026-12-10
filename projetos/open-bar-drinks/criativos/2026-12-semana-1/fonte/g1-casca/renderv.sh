#!/bin/bash
# uso: renderv.sh D01 [de ate]  -> quadros em $SCR/out/D01 (4 processos) + variante B do titulo em $SCR/out/D01_B
S="$(cd "$(dirname "$0")" && pwd)"; c=$1
SCR=${SCR:-$S/../../trabalho}; export CLIPS=${CLIPS:-$SCR/clips}
NF=$(python3 -c "import json;print(int(round(json.load(open('$S/data/$c.json'))['dur']*30)))")
NB=$(python3 -c "import json,math;d=json.load(open('$S/data/$c.json'));print(max(132,math.ceil(((d.get('titleOut') or 0)+0.15)*30)))")
A=${2:-0}; Z=${3:-$NF}; O=$SCR/out/$c; mkdir -p $O
q=$(( (Z-A+3)/4 ))
for k in 0 1 2 3; do s=$((A+k*q)); e=$((s+q)); [ $e -gt $Z ] && e=$Z; [ $s -lt $e ] && node $S/render.js $c $s $e $O > $SCR/r_${c}_$k.log 2>&1 & done
wait
ST=$(python3 -c "import json;print(int(json.load(open('$S/data/$c.json'))['story']))")
[ -z "$2" ] && [ "$ST" = "0" ] && { node $S/render.js $c 0 $NB $SCR/out/${c}_B 1 > $SCR/r_${c}_B.log 2>&1 & node $S/render.js $c 0 $NB $SCR/out/${c}_C 2 > $SCR/r_${c}_C.log 2>&1 & wait; CAPA=1 node $S/render.js $c 48 49 $SCR/out/${c}_capa > $SCR/r_${c}_capa.log 2>&1; }
grep -h "ERR" $SCR/r_${c}_*.log | sort | uniq -c | head; echo "$c quadros: $(ls $O | wc -l) / $NF ; B: $(ls $SCR/out/${c}_B 2>/dev/null | wc -l)"
