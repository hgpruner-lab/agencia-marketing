#!/bin/bash
# uso: renderv.sh D01 [de ate]  -> quadros em $SCR/out/D01 (4 processos) + variante B do titulo em $SCR/out/D01_B
S="$(cd "$(dirname "$0")" && pwd)"; c=$1
SCR=${SCR:-$S/../trabalho}; export CLIPS=${CLIPS:-$SCR/clips}
NF=$(python3 -c "import json;print(int(round(json.load(open('$S/data/$c.json'))['dur']*30)))")
NB=$(python3 -c "import json;d=json.load(open('$S/data/$c.json'));s=d['shots'];print(int((max(3.3,min(4.2,s[1]['t'] if len(s)>1 else 3.3))+0.1)*30))")
A=${2:-0}; Z=${3:-$NF}; O=$SCR/out/$c; mkdir -p $O
q=$(( (Z-A+3)/4 ))
for k in 0 1 2 3; do s=$((A+k*q)); e=$((s+q)); [ $e -gt $Z ] && e=$Z; [ $s -lt $e ] && node $S/render.js $c $s $e $O > $SCR/r_${c}_$k.log 2>&1 & done
wait
[ -z "$2" ] && node $S/render.js $c 0 $NB $SCR/out/${c}_B 1 > $SCR/r_${c}_B.log 2>&1
grep -h "ERR" $SCR/r_${c}_*.log | sort | uniq -c | head; echo "$c quadros: $(ls $O | wc -l) / $NF ; B: $(ls $SCR/out/${c}_B 2>/dev/null | wc -l)"
