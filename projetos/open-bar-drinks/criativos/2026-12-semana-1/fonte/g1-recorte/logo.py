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
    c = [(st[i, 4], cen[i]) for i in range(1, n) if 1500 < st[i, 4] < 4500 and 50 < st[i, 2] < 105 and 28 < st[i, 3] < 70]
    return (g, max(c, key=lambda x: x[0])[1]) if c else (g, None)
# semente: primeiro quadro com a mancha
seed = None
for k in range(1, N + 1):
    g, c = blob(k)
    if c is not None: seed = (k, c); break
if seed is None: raise SystemExit(b + ': logo nao encontrado')
g0 = cv2.cvtColor(cv2.imread(f'{d}/fg/{seed[0]:04d}.jpg'), cv2.COLOR_BGR2GRAY)
cx, cy = seed[1]; T = g0[int(cy) - 30:int(cy) + 30, int(cx) - 48:int(cx) + 48]
pos = {}; sc = {}
def track(rng, start):
    x, y = start
    for k in rng:
        g, c = blob(k)
        a = cv2.imread(f'{d}/a/{k:04d}.png', 0)
        if c is not None and np.hypot(c[0] - x, c[1] - y) < 320:
            x, y = c; sc[k] = 1.0                      # mancha escura do logo achada de novo
        else:
            gm = g.copy(); gm[a < 230] = 255           # so procura em cima da pessoa (nunca no fundo)
            R = 110; x0, y0 = int(max(0, x - 48 - R)), int(max(0, y - 30 - R))
            win = gm[y0:int(min(1920, y + 30 + R)), x0:int(min(1080, x + 48 + R))]
            mv = 0
            if win.shape[0] > T.shape[0] and win.shape[1] > T.shape[1]:
                r = cv2.matchTemplate(win, T, cv2.TM_CCOEFF_NORMED); _, mv, _, ml = cv2.minMaxLoc(r)
                nx, ny = x0 + ml[0] + 48, y0 + ml[1] + 30
                if mv > 0.6 and a[int(ny), int(nx)] > 240: x, y = nx, ny
                else: mv = 0
            sc[k] = float(mv)
        pos[k] = (float(x), float(y))
track(range(seed[0], N + 1), seed[1])
track(range(seed[0] - 1, 0, -1), seed[1])
xs = np.array([pos[k][0] for k in range(1, N + 1)]); ys = np.array([pos[k][1] for k in range(1, N + 1)])
ker = np.ones(5) / 5
xs = np.convolve(np.pad(xs, 2, mode='edge'), ker, 'valid'); ys = np.convolve(np.pad(ys, 2, mode='edge'), ker, 'valid')
json.dump({'pos': [[round(x, 1), round(y, 1)] for x, y in zip(xs, ys)], 'score': [round(sc.get(k, 0), 2) for k in range(1, N + 1)]}, open(d + '/logo.json', 'w'))
low = sum(1 for k in range(1, N + 1) if sc.get(k, 0) <= 0.45)
print(b, 'logo ok', N, 'quadros; semente', seed[0], 'pos', [int(v) for v in seed[1]], '; quadros sem match (mao/oclusao):', low)
