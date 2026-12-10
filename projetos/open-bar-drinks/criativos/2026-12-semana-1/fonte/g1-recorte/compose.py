#!/usr/bin/env python3
"""Compoe os quadros de um video da G1: Henrique recortado (matte.py) + logo da camisa desfocado (logo.py)
+ cor/luz casadas com o fundo + fundo de bar (fundo.py) com zoom/deriva lentos (parallax).
uso: compose.py P01 [k/n]   -> $SCR/clips/P01_sN/%04d.jpg (1620x2880, o motor de motion le daqui)"""
import sys, os, json, cv2, numpy as np
from multiprocessing import Pool
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S)
SCR = os.environ.get('SCR', os.path.join(P, '..', 'trabalho'))
sys.path.insert(0, os.path.join(P, 'g1-casca'))
from build import timeline
from specs import V
OW, OH = 1620, 2880
NAT = os.environ.get('COMP_STYLE') == 'natural'   # P01 UGC V2
BG = None; LOGO = {}

def bgframe(t, T):
    """fundo com zoom lento (1.03 -> 1.11) e deriva lateral suave: camera viva atras dele"""
    global BG
    if BG is None: BG = cv2.imread(os.path.join(SCR, 'fundo', 'bar-natural.png' if NAT else 'bar.png')).astype(np.float32)
    h, w = BG.shape[:2]
    p = t / max(T, 1e-3)
    z = 1.03 + 0.08 * p                                   # 1.0 = recorte de 1620x2880 dentro de 1782x3168
    cx = w / 2 + 40 * np.sin(t * 0.21) - 30 * p
    cy = h / 2 - 50 * p + 12 * np.sin(t * 0.17)
    s = z * (OW / (w / 1.1))                              # escala da foto para a saida
    M = np.float32([[s, 0, OW / 2 - s * cx], [0, s, OH / 2 - s * cy]])
    return cv2.warpAffine(BG, M, (OW, OH), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)

def logo_blur(fg, a, src, k):
    if src not in LOGO:
        LOGO[src] = json.load(open(os.path.join(SCR, 'matte', src, 'logo.json')))['pos']
    pos = LOGO[src]; x, y = pos[min(k, len(pos)) - 1]
    m = np.zeros(fg.shape[:2], np.float32)
    cv2.ellipse(m, (int(x), int(y)), (70, 48), 0, 0, 360, 1, -1)
    m = cv2.GaussianBlur(m, (0, 0), 12)[..., None]
    x0, x1, y0, y1 = int(max(0, x - 140)), int(min(1080, x + 140)), int(max(0, y - 110)), int(min(1920, y + 110))
    roi = fg[y0:y1, x0:x1]
    bl = cv2.GaussianBlur(roi, (0, 0), 22)
    mm = m[y0:y1, x0:x1]
    fg[y0:y1, x0:x1] = roi * (1 - mm) + bl * mm
    return fg

def grade(fg):
    """casa a pele/camisa (luz branca de dia) com o bar a noite: um pouco mais escuro, quente, contraste suave"""
    f = fg / 255.0
    f = f * (0.94 if NAT else 0.9)
    f = f[..., [0, 1, 2]] * np.float32([0.86, 0.97, 1.05])           # BGR: tira azul, poe ambar
    l = 0.114 * f[..., 0] + 0.587 * f[..., 1] + 0.299 * f[..., 2]
    f = l[..., None] + (f - l[..., None]) * 1.06
    f = np.clip(f, 0, 1)
    f = f + 0.10 * (f - f * f) * (f - 0.5) * 4                      # leve S
    return np.clip(f, 0, 1) * 255

def one(job):
    out, src, k, t, T, dy = job
    d = os.path.join(SCR, 'matte', src)
    fg = cv2.imread(f'{d}/fg/{k:04d}.jpg').astype(np.float32)
    a = cv2.imread(f'{d}/a/{k:04d}.png', 0).astype(np.float32) / 255
    fg = logo_blur(fg, a, src, k)
    fg = grade(fg)
    fg = cv2.resize(fg, (OW, OH), interpolation=cv2.INTER_CUBIC)
    a = cv2.resize(a, (OW, OH), interpolation=cv2.INTER_LINEAR)
    if dy:
        M = np.float32([[1, 0, 0], [0, 1, dy]])
        fg = cv2.warpAffine(fg, M, (OW, OH), borderMode=cv2.BORDER_REPLICATE)
        a = cv2.warpAffine(a, M, (OW, OH), borderMode=cv2.BORDER_REPLICATE)
    bg = bgframe(t, T)
    # light wrap: a luz do bar "abraca" a borda dele
    small = cv2.resize(bg, (OW // 8, OH // 8), interpolation=cv2.INTER_AREA)
    glow = cv2.resize(cv2.GaussianBlur(small, (0, 0), 6), (OW, OH), interpolation=cv2.INTER_LINEAR)
    ab = cv2.resize(cv2.GaussianBlur(cv2.resize(a, (OW // 4, OH // 4)), (0, 0), 5), (OW, OH))
    rim = np.clip(a * (1 - ab) * 2.2, 0, 1)[..., None]
    lw = 0.35 if NAT else 0.55
    fg = fg * (1 - lw * rim) + glow * lw * rim + glow * 0.06 * a[..., None]
    A = a[..., None]
    o = fg * A + bg * (1 - A)
    if NAT:   # grao de celular por cima de tudo (une pessoa e fundo)
        rng = np.random.RandomState(int(t * 30) + 7)
        g = cv2.resize(cv2.GaussianBlur(rng.randn(OH // 3, OW // 3).astype(np.float32), (0, 0), 0.6), (OW, OH))
        o = o + g[..., None] * 5.5
    cv2.imwrite(out, np.clip(o, 0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 92])
    return out

def jobs(vid):
    d, src = timeline(vid)
    T = d['tEnd']; dys = V[vid].get('dy', {})
    J = []
    for sg, (f, a, b, t0) in zip(d['segs'], src):
        o = os.path.join(SCR, 'clips', sg['dir']); os.makedirs(o, exist_ok=True)
        k0 = int(round(a * 30))
        for i in range(1, sg['n'] + 1):
            J.append((os.path.join(o, f'{i:04d}.jpg'), 'IMG_' + f, k0 + i, t0 + (i - 1) / 30, T, dys.get(f, 0)))
    return J

if __name__ == '__main__':
    vid = sys.argv[1]
    J = jobs(vid)
    if len(sys.argv) > 2:   # so alguns quadros (teste): compose.py P01 0,45,200
        J = [J[int(i)] for i in sys.argv[2].split(',')]
    with Pool(int(os.environ.get('PROCS', '4'))) as p:
        for i, _ in enumerate(p.imap_unordered(one, J, chunksize=4)):
            if i % 200 == 0: print(vid, i, '/', len(J), flush=True)
    print(vid, 'composicao ok', len(J), 'quadros')
