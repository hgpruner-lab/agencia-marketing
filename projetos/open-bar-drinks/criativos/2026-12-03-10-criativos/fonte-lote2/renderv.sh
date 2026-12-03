#!/bin/bash
# uso: renderv.sh C04 [de ate]  -> quadros em $OUT/C04 (4 processos em paralelo)
S="$(cd "$(dirname "$0")" && pwd)"; c=$1
SCR=${SCR:-/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/lote2}
export CLIPS=${CLIPS:-$SCR/clips}
N=$(grep -o 'DUR:[0-9.]*' $S/$c.html | head -1 | cut -d: -f2); NF=$(python3 -c "print(int(round($N*30)))")
A=${2:-0}; Z=${3:-$NF}; O=$SCR/out/$c; mkdir -p $O
q=$(( (Z-A+3)/4 ))
for k in 0 1 2 3; do s=$((A+k*q)); e=$((s+q)); [ $e -gt $Z ] && e=$Z; [ $s -lt $e ] && node $S/render.js $c $s $e $O > $SCR/r_${c}_$k.log 2>&1 & done
wait; grep -h "ERR" $SCR/r_${c}_*.log | sort | uniq -c | head; ls $O | wc -l
