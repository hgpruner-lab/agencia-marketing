#!/usr/bin/env python3
"""Gera ../trabalho/<P0x>-cues.json para o audio.py (trilha e efeitos 100% sintetizados, sem musica de terceiros)."""
import json, sys, os
S = os.path.dirname(os.path.abspath(__file__))
V = {'P01': (16.6, 12.6, [2.87, 4.73, 6.40, 8.00, 10.67], [2.7], []),
     'P02': (20.0, 16.0, [1.86, 3.00, 5.87, 7.54, 9.14, 10.74, 12.34, 15.01], [2.7], [6.0, 7.54, 9.14, 10.74, 12.34]),
     'P03': (16.6, 12.6, [2.67, 4.34, 7.21, 8.81, 10.67], [2.7], [])}
for k, (dur, te, cuts, price, items) in V.items():
    cues = [[0.05, 'clink', .55, 1]] + [[c - .2, 'whoosh', .22, 1] for c in cuts] + [[p, 'ding', .5, 1] for p in price]
    cues += [[t, 'pop', .35, 1.2] for t in items] + [[te - .25, 'whoosh', .4, 1], [te + .3, 'shimmer', .4, 1], [te + .95, 'plim', .45, 1]]
    json.dump({'dur': dur, 'music': [['festa', 0, dur]], 'cues': cues}, open(os.path.join(S, '..', 'trabalho', k + '-cues.json'), 'w'))
