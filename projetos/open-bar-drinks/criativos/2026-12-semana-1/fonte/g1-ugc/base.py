#!/usr/bin/env python3
"""Quadros-base do P01 UGC.
 V1 (P01U1): o Henrique no ambiente REAL dele, direto do bruto (HDR->SDR), so com o logo da camisa desfocado.
 V2 (P01U2): recorte + fundo do bar da WH mais natural (pouco desfoque, grao de celular), via g1-recorte/compose.py.
uso: base.py P01U1|P01U2  -> $SCR/clips/<id>_sN/%04d.jpg"""
import os, sys, json, subprocess, cv2, numpy as np
from multiprocessing import Pool
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S)
SCR = os.environ.get('SCR', os.path.join(P, '..', 'trabalho'))
sys.path.insert(0, os.path.join(P, 'g1-casca')); sys.path.insert(0, os.path.join(P, 'g1-recorte'))
from build import timeline, brute
TM = ("zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,"
      "zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=contrast=1.05:saturation=1.06,format=rgb24")

def v1_seg(job):
    f, a, n, o = job
    os.makedirs(o, exist_ok=True)
    src = 'IMG_' + f
    pos = json.load(open(os.path.join(SCR, 'matte', src, 'logo.json')))['pos']
    k0 = int(round(a * 30))
    p = subprocess.run(['ffmpeg', '-v', 'error', '-ss', f'{a:.3f}', '-i', brute(f), '-vf', TM, '-frames:v', str(n),
                        '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-'], capture_output=True, check=True).stdout
    fr = np.frombuffer(p, np.uint8).reshape(-1, 1920, 1080, 3)
    for i in range(n):
        g = fr[min(i, len(fr) - 1)].astype(np.float32)
        x, y = pos[min(k0 + i + 1, len(pos)) - 1]
        m = np.zeros(g.shape[:2], np.float32); cv2.ellipse(m, (int(x), int(y)), (70, 48), 0, 0, 360, 1, -1)
        m = cv2.GaussianBlur(m, (0, 0), 12)[..., None]
        x0, x1, y0, y1 = int(max(0, x - 150)), int(min(1080, x + 150)), int(max(0, y - 120)), int(min(1920, y + 120))
        roi = g[y0:y1, x0:x1]; g[y0:y1, x0:x1] = roi * (1 - m[y0:y1, x0:x1]) + cv2.GaussianBlur(roi, (0, 0), 22) * m[y0:y1, x0:x1]
        cv2.imwrite(f'{o}/{i + 1:04d}.jpg', g.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 93])
    return o

if __name__ == '__main__':
    vid = sys.argv[1]
    d, src = timeline(vid)
    if vid.endswith('U1'):
        J = [(f, a, sg['n'], os.path.join(SCR, 'clips', sg['dir'])) for sg, (f, a, b, t0) in zip(d['segs'], src)]
        with Pool(4) as p: print(p.map(v1_seg, J))
    else:
        os.environ['COMP_STYLE'] = 'natural'
        subprocess.run([sys.executable, os.path.join(P, 'g1-recorte', 'compose.py'), vid], check=True)
