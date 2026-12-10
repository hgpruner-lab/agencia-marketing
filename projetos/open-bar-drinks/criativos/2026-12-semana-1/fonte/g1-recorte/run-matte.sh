#!/bin/bash
# recorta os 7 brutos (2 processos x 2 threads)
S="$(cd "$(dirname "$0")" && pwd)"
export THREADS=2
(for b in IMG_8040 IMG_8032 IMG_8034 IMG_8039; do python3 $S/matte.py $b; done) &
(for b in IMG_8038 IMG_8041 IMG_8036; do python3 $S/matte.py $b; done) &
wait
