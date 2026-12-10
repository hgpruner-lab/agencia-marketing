#!/usr/bin/env python3
"""P46 (Reels de fotos): quadros do clipe IMG_7870 + trilha sintetizada.
uso: python3 build.py P46
 clipe -> $SCR/clips/P46_d/%04d.jpg (HDR->SDR, recorte sem a convidada ao fundo, balanco de branco sem o lilas)
 audio -> $SCR/audio/P46.wav (pad suave + gelo + whoosh nas trocas + sino no final; tudo gerado em codigo, sem musica de terceiros)
"""
import sys, os, json, subprocess, glob, wave
import numpy as np
from PIL import Image
S = os.path.dirname(os.path.abspath(__file__))
SCR = os.environ.get('SCR', os.path.join(S, '..', '..', 'trabalho'))
ACERVO = os.path.join(S, '..', '..', '..', '..', 'captacao', 'acervo-2026-12-09', 'brutos')
vid = sys.argv[1] if len(sys.argv) > 1 else 'P46'
D = json.load(open(os.path.join(S, 'data', vid + '.json')))
TM = ("fps=30,zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,"
      "zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=contrast=1.06:saturation=1.05:gamma=0.97,format=yuvj420p")


def clip(sg):
    o = os.path.join(SCR, 'clips', vid + '_' + sg['id'])
    raw = o + '_raw'
    os.makedirs(o, exist_ok=True); os.makedirs(raw, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(sg.get('ss', 0)), '-i', os.path.join(ACERVO, sg['src']), '-vf', TM,
                    '-frames:v', str(sg['n']), '-q:v', '2', os.path.join(raw, '%04d.jpg')], check=True)
    fs = sorted(glob.glob(raw + '/*.jpg'))
    x0, y0, x1, y1 = sg['crop']          # recorte em pixels do quadro 1080 x 1920 (ja girado)
    nb = sg['neutral']                    # area neutra (mesa branca) para o balanco de branco
    ref = np.asarray(Image.open(fs[len(fs) // 2]), float)
    m = ref[nb[1]:nb[3], nb[0]:nb[2]].reshape(-1, 3).mean(0)
    g = np.array([236, 230, 219], float) / m
    g = g / (g @ np.array([.299, .587, .114]))
    g = 1 + (g - 1) * sg.get('wb', 1.0)
    W = 1188; H = 2112                    # 10% de folga para o movimento
    for i, f in enumerate(fs):
        a = np.asarray(Image.open(f), float)
        a = np.clip(a * g, 0, 255).astype(np.uint8)
        im = Image.fromarray(a).crop((x0, y0, x1, y1)).resize((W, H), Image.LANCZOS)
        im.save(os.path.join(o, '%04d.jpg' % (i + 1)), quality=92)
    print(sg['id'], len(fs), 'quadros, ganhos', np.round(g, 3))


SR = 48000


def whoosh(dur=0.5, seed=1):
    r = np.random.RandomState(seed); n = int(dur * SR); x = r.randn(n); y = np.zeros(n); lp = bp = 0.0
    for i in range(n):
        p = i / n; fc = 400 + 3800 * np.sin(np.pi * p) ** 1.5; k = 1 - np.exp(-2 * np.pi * fc / SR)
        lp += k * (x[i] - lp); bp += 0.02 * (lp - bp); y[i] = lp - bp
    y *= np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return y / (np.abs(y).max() + 1e-9)


def clink(seed=3, dur=1.4):
    """gelo batendo no vidro: parciais inarmonicas agudas com decaimento rapido"""
    r = np.random.RandomState(seed); n = int(dur * SR); t = np.arange(n) / SR; y = np.zeros(n)
    for f, a, d in [(2637, 1, 9), (3951, .6, 12), (5274, .35, 16), (3322, .4, 10), (6645, .2, 22)]:
        y += a * np.sin(2 * np.pi * f * (1 + r.uniform(-.01, .01)) * t + r.uniform(0, 6)) * np.exp(-t * d)
    y *= np.minimum(1, t / 0.002)
    return y / np.abs(y).max()


def bell(dur=2.4):
    n = int(dur * SR); t = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * dc) for f, a, dc in [(659.25, 1, 2.2), (987.77, .55, 2.8), (1318.5, .3, 3.6), (1975.5, .12, 5)])
    y *= np.minimum(1, t / 0.006)
    return y / np.abs(y).max()


def pad(dur, chords):
    """acordes longos e suaves (seno + 2a harmonica, ataque e saida lentos), com leve vibrato"""
    n = int(dur * SR); t = np.arange(n) / SR; y = np.zeros(n)
    seg = dur / len(chords)
    for ci, ch in enumerate(chords):
        a0 = int(ci * seg * SR); a1 = min(n, int((ci + 1) * seg * SR + 0.8 * SR))
        tt = t[a0:a1] - t[a0]; L = len(tt)
        env = np.minimum(1, tt / 0.9) * np.minimum(1, (L / SR - tt) / 0.9)
        for f in ch:
            vib = 1 + 0.0025 * np.sin(2 * np.pi * 4.6 * tt)
            y[a0:a1] += env * (np.sin(2 * np.pi * f * vib * tt) + 0.18 * np.sin(4 * np.pi * f * tt)) / len(ch)
    # filtro passa-baixa simples para deixar macio
    out = np.zeros_like(y); lp = 0.0; k = 1 - np.exp(-2 * np.pi * 1800 / SR)
    for i in range(n):
        lp += k * (y[i] - lp); out[i] = lp
    return out / np.abs(out).max()


def put(buf, y, t, db):
    i = int(t * SR); y = y[:max(0, len(buf) - i)]; buf[i:i + len(y)] += y * 10 ** (db / 20)


def audio():
    dur = D['dur']; n = int(dur * SR); buf = np.zeros(n)
    A = [220.0, 277.18, 329.63, 440.0]; F = [174.61, 220.0, 261.63, 349.23]; C = [261.63, 329.63, 392.0, 523.25]; E = [164.81, 207.65, 246.94, 329.63]
    p = pad(dur, [A, F, C, E, A])
    p *= np.minimum(1, np.arange(n) / SR / 0.25) * np.minimum(1, (dur - np.arange(n) / SR) / 1.2)
    put(buf, p, 0, -21)
    put(buf, clink(3), 0.05, -17); put(buf, clink(5), 0.32, -22); put(buf, clink(9), 1.45, -24)
    for k, t in enumerate(D['cuts']):
        put(buf, whoosh(0.55, 7 + k), t - 0.3, -27)
    put(buf, whoosh(0.7, 21), D['tEnd'] - 0.35, -24)
    put(buf, bell(), D['tEnd'] + 0.15, -20)
    put(buf, clink(11), D['tEnd'] + 1.25, -26)
    buf = np.tanh(buf * 1.2) / 1.2
    os.makedirs(os.path.join(SCR, 'audio'), exist_ok=True)
    raw = os.path.join(SCR, 'audio', vid + '_raw.wav'); out = os.path.join(SCR, 'audio', vid + '.wav')
    st = np.stack([buf, np.roll(buf, 240) * 0.96], 1)  # leve largura estereo
    w = wave.open(raw, 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(st, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '48000', out], check=True)
    print('audio', out)


if __name__ == '__main__':
    what = sys.argv[2:] or ['clipe', 'audio']
    if 'clipe' in what:
        for sg in D['segs']:
            if sg.get('src'):
                clip(sg)
    if 'audio' in what:
        audio()
