#!/usr/bin/env python3
"""Rastreia o logo (crocodilo) do bolso da camisa para desfocar: logo.py IMG_8032 -> $SCR/matte/IMG_8032/logo.json
Acha o logo como mancha escura pequena sobre a camisa branca (lado direito da imagem, abaixo do queixo) e segue
por template matching; quando a mao cobre, mantem a ultima posicao. Trajetoria suavizada."""
import sys, os, json, glob, cv2, numpy as np
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S)
SCR = os.environ.get('SCR', os.path.join(P, '..', 'trabalho'))
b = sys.argv[1]; d = os.path.join(SCR, 'matte', b)
N = len(glob.glob(d + '/fg/*.jpg'))
def blob(k):
    f = cv2.imread(f'{d}/fg/{k:04d}.jpg'); a = cv2.imread(f'{d}/a/{k:04d}.png', 0)
    g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
    m = ((g < 115) & (cv2.erode(a, np.ones((25, 25))) > 250)).astype(np.uint8)
    m[:1250] = 0; m[:, :600] = 0
    m = cv2.dilate(m, np.ones((9, 9)))
    n, lab, st, cen = cv2.connectedComponentsWithStats(m)
    c = [(st[i, 4], cen[i]) for i in range(1, n) if 900 < st[i, 4] < 6000 and 38 < st[i, 2] < 130 and 22 < st[i, 3] < 80 and 1.1 < st[i, 2] / st[i, 3] < 3.2]
    return g, [x[1] for x in c]
# semente: primeiro quadro com a mancha
seed = None
for k in range(1, N + 1):
    g, c = blob(k)
    c = [x for x in c if x[0] > 700 and 1450 < x[1] < 1750]
    if c: seed = (k, c[0]); break
if seed is None: raise SystemExit(b + ': logo nao encontrado')
g0 = cv2.cvtColor(cv2.imread(f'{d}/fg/{seed[0]:04d}.jpg'), cv2.COLOR_BGR2GRAY)
cx, cy = seed[1]; T = g0[int(cy) - 30:int(cy) + 30, int(cx) - 48:int(cx) + 48]
pos = {}; sc = {}
# 1) deteccao por quadro: mancha do logo na faixa do bolso, a mais proxima da ultima boa
good = {}; last = seed[1]
for k in range(1, N + 1):
    g, cs = blob(k)
    cs = [q for q in cs if 650 < q[0] < 1010 and 1400 < q[1] < 1800 and np.hypot(q[0] - last[0], q[1] - last[1]) < 260]
    if cs:
        c = min(cs, key=lambda q: np.hypot(q[0] - last[0], q[1] - last[1])); good[k] = c; last = c
# 2) quadros sem deteccao (mao na frente): interpola entre as boas
ks = sorted(good)
for k in range(1, N + 1):
    if k in good: pos[k] = tuple(map(float, good[k])); sc[k] = 1.0; continue
    pv = max([q for q in ks if q < k], default=None); nx = min([q for q in ks if q > k], default=None)
    if pv and nx: w = (k - pv) / (nx - pv); p = (1 - w) * np.array(good[pv]) + w * np.array(good[nx])
    else: p = np.array(good[pv or nx])
    pos[k] = (float(p[0]), float(p[1])); sc[k] = 0.0
xs = np.array([pos[k][0] for k in range(1, N + 1)]); ys = np.array([pos[k][1] for k in range(1, N + 1)])
ker = np.ones(3) / 3
xs = np.convolve(np.pad(xs, 1, mode='edge'), ker, 'valid'); ys = np.convolve(np.pad(ys, 1, mode='edge'), ker, 'valid')
json.dump({'pos': [[round(x, 1), round(y, 1)] for x, y in zip(xs, ys)], 'score': [round(sc.get(k, 0), 2) for k in range(1, N + 1)]}, open(d + '/logo.json', 'w'))
low = sum(1 for k in range(1, N + 1) if sc.get(k, 0) <= 0.45)
print(b, 'logo ok', N, 'quadros; semente', seed[0], 'pos', [int(v) for v in seed[1]], '; quadros sem match (mao/oclusao):', low)
