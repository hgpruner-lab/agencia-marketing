#!/bin/bash
S="$(cd "$(dirname "$0")" && pwd)"; v=$1
rm -rf $S/out/$v; mkdir -p $S/out/$v
node $S/render.js $v 0 150 > $S/r_$v.1.log 2>&1 &
node $S/render.js $v 150 300 > $S/r_$v.2.log 2>&1 &
node $S/render.js $v 300 450 > $S/r_$v.3.log 2>&1 &
wait; ls $S/out/$v | wc -l
