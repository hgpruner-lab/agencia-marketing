#!/usr/bin/env python3
"""B-roll REAL e cinematografico para o P01 UGC: cortes de 1,2 a 2,5 s com camera lenta (video) ou
Ken Burns com parallax sutil (foto), grade quente de filme, grao e vinheta leves. Rotulos NAO sao desfocados
(decisao do Henrique 10/12). Fontes so leitura. Saida: $SCR/broll/<id>/%04d.jpg (1080x1920).
uso: broll.py [id ...]"""
import os, sys, subprocess, cv2, numpy as np
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S)
SCR = os.environ.get('SCR', os.path.join(P, '..', 'trabalho'))
OB = os.path.join(P, '..', '..', '..')                      # projetos/open-bar-drinks
PREF = os.path.join(OB, 'criativos', '2026-12-03-anuncio-motion', 'brutos', 'preformatura-medicina.mp4')
PDF = os.path.join(OB, 'criativos', '2026-12-09-pdfs-apresentacao', 'fonte', 'img')
ORC = os.path.join(OB, 'referencias', 'orcamento-modelo', 'imagens')
ACV = os.path.join(OB, 'captacao', 'acervo-2026-12-09', 'trabalho', 'jpg')
W, H = 1080, 1920
# id: (tipo, fonte, inicio, velocidade | movimento, duracao_s)
B = {
    'balcao':   ('foto', os.path.join(ACV, 'IMG_7830.jpg'), dict(z=(1.04, 1.16), c0=(.52, .40), c1=(.50, .44)), 2.0),
    'cardapio': ('foto', os.path.join(PDF, 'cardapio-evento.jpg'), dict(z=(1.00, 1.14), c0=(.50, .52), c1=(.56, .44)), 2.1),
    'cheio':    ('video', PREF, (6.95, 0.62), 2.0),
    'gelo':     ('foto', os.path.join(PDF, 'gelo.jpg'), dict(z=(1.05, 1.22), c0=(.42, .55), c1=(.47, .48)), 1.5),
    'whbar':    ('foto', os.path.join(ORC, 'img-029.jpg'), dict(z=(1.02, 1.14), c0=(.62, .50), c1=(.55, .50)), 1.6),
    'equipe':   ('foto', os.path.join(PDF, 'equipe.jpg'), dict(z=(1.00, 1.10), c0=(.40, .45), c1=(.47, .45)), 1.9),
    'barback':  ('video', PREF, (4.55, 0.62), 2.4),
    'flair':    ('video', PREF, (11.05, 0.85), 2.1),
    'preparo':  ('video', PREF, (8.55, 0.65), 1.4),
    'final':    ('video', PREF, (3.55, 0.55), 2.4),
}

def grade(f, k, n):
    """grade de filme: quente, preto levantado, contraste suave, vinheta e grao (varia por quadro)"""
    x = f.astype(np.float32) / 255
    x = x * np.float32([0.93, 0.99, 1.06])                       # BGR: quente
    x = 0.025 + x * 0.965
    x = x + 0.12 * (x - x * x) * (x - 0.5) * 4
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    v = 1 - 0.32 * (((xx - W / 2) / (W * .75)) ** 2 + ((yy - H / 2) / (H * .75)) ** 2)
    x = x * v[..., None]
    rng = np.random.RandomState(1000 + k)
    g = cv2.GaussianBlur(rng.randn(H // 2, W // 2).astype(np.float32), (0, 0), 0.7)
    x = x + cv2.resize(g, (W, H))[..., None] * 0.022
    return (np.clip(x, 0, 1) * 255).astype(np.uint8)

def cover(im, z, cx, cy):
    h, w = im.shape[:2]; s = max(W / w, H / h) * z
    M = np.float32([[s, 0, W / 2 - s * cx * w], [0, s, H / 2 - s * cy * h]])
    # nao deixa borda vazia
    M[0, 2] = min(0, max(W - s * w, M[0, 2])); M[1, 2] = min(0, max(H - s * h, M[1, 2]))
    return cv2.warpAffine(im, M, (W, H), flags=cv2.INTER_CUBIC)

def foto(src, mv, dur, out):
    im = cv2.imread(src); n = int(round(dur * 30))
    # parallax 2.5D sutil: o centro (assunto) anda um pouco mais que as bordas
    sm = cv2.GaussianBlur(im, (0, 0), 3)
    for k in range(n):
        p = k / max(1, n - 1); e = p * p * (3 - 2 * p) * 0.6 + p * 0.4
        z = mv['z'][0] + (mv['z'][1] - mv['z'][0]) * e
        cx = mv['c0'][0] + (mv['c1'][0] - mv['c0'][0]) * e; cy = mv['c0'][1] + (mv['c1'][1] - mv['c0'][1]) * e
        a = cover(im, z, cx, cy); b = cover(sm, z * 0.985, cx - 0.004 * (e - .5), cy)
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        m = np.clip(1 - (((xx - W / 2) / (W * .55)) ** 2 + ((yy - H / 2) / (H * .6)) ** 2), 0, 1)[..., None]
        f = a * m + b * (1 - m)                                   # bordas com leve defasagem e mais macias
        cv2.imwrite(f'{out}/{k + 1:04d}.jpg', grade(f, k, n), [cv2.IMWRITE_JPEG_QUALITY, 92])

def video(src, a, speed, dur, out):
    n = int(round(dur * 30)); L = dur * speed + 0.1
    vf = (f"scale={W}:{H}:flags=lanczos,setpts=PTS/{speed},minterpolate=fps=30:mi_mode=blend,"
          f"scale=iw*1.06:ih*1.06,crop={W}:{H}")
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{a}', '-t', f'{L}', '-i', src, '-vf', vf, '-frames:v', str(n),
                        '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True, check=True).stdout
    fr = np.frombuffer(p, np.uint8).reshape(-1, H, W, 3)
    for k in range(n):
        f = fr[min(k, len(fr) - 1)]
        z = 1 + 0.05 * k / max(1, n - 1)                          # leve push-in
        f = cv2.warpAffine(f, np.float32([[z, 0, W / 2 * (1 - z)], [0, z, H / 2 * (1 - z)]]), (W, H), flags=cv2.INTER_LINEAR)
        cv2.imwrite(f'{out}/{k + 1:04d}.jpg', grade(f, k, n), [cv2.IMWRITE_JPEG_QUALITY, 92])

if __name__ == '__main__':
    ids = sys.argv[1:] or list(B)
    for i in ids:
        t, src, prm, dur = B[i]
        out = os.path.join(SCR, 'broll', i); os.makedirs(out, exist_ok=True)
        for f in os.listdir(out): os.remove(os.path.join(out, f))
        foto(src, prm, dur, out) if t == 'foto' else video(src, prm[0], prm[1], dur, out)
        print(i, len(os.listdir(out)), 'quadros')
