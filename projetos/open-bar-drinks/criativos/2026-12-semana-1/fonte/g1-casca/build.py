#!/usr/bin/env python3
"""Monta um depoimento: build.py D01 [dados|quadros|audio]
 dados   -> fonte-motion/data/D01.json (linha do tempo, legendas, cortes)
 quadros -> $SCR/clips/D01_sN/%04d.jpg (bruto com tone mapping HDR->SDR e cor)
 audio   -> $SCR/audio/D01.wav (voz limpa e nivelada em -14 LUFS + efeitos sintetizados)
"""
import sys, os, json, subprocess, re, wave
import numpy as np
S = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, S)
from specs import V, END
P = os.path.dirname(S)
SCR = os.environ.get('SCR', os.path.join(P, '..', 'trabalho'))
BRUTOS = os.environ.get('BRUTOS', os.path.join(P, '..', 'brutos-g1'))  # .MOV da G1, fora do git
FPS = 30
TM = ("fps=30,scale=1620:2880:flags=bicubic,zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,"
      "zscale=t=bt709:m=bt709:r=tv,format=yuv420p,eq=contrast=1.07:saturation=1.10:gamma=0.98,"
      "colorbalance=rm=0.025:bm=-0.03:rh=0.015:bh=-0.03,format=yuvj420p")


def parse_words(txt, a, b, t0):
    out = []
    toks = txt.split()
    for i, tk in enumerate(toks):
        m = re.match(r'^(\*?)(.+)@([\d.]+)(?:\|([\d.]+))?$', tk)
        hl, w, s, e = m.group(1) == '*', m.group(2), float(m.group(3)), m.group(4)
        if e is None:
            e = float(re.search(r'@([\d.]+)', toks[i + 1]).group(1)) if i + 1 < len(toks) else b
        e = min(float(e), b)
        out.append(dict(w=w, s=round(t0 + s - a, 3), e=round(t0 + e - a, 3), hl=hl))
    return out


def timeline(vid):
    v = V[vid]
    t = 0.0
    segs, shots, words, whips = [], [], [], []
    src = []
    for i, (f, a, b, fr, tr, txt, punches) in enumerate(v['segs']):
        n = int(round((b - a) * FPS))
        dur = n / FPS
        segs.append(dict(dir=f'{vid}_s{i+1}', n=n, t0=round(t, 4), dur=dur))
        src.append((f, a, a + dur, t))
        shots.append(dict(t=round(t, 4), z=fr[0], cx=fr[1], cy=fr[2], trans=tr))
        if tr == 'whip':
            whips.append(round(t, 3))
        for (pt, pf) in punches:
            shots.append(dict(t=round(t + pt - a, 4), z=pf[0], cx=pf[1], cy=pf[2], trans='punch'))
        words += parse_words(txt, a, a + dur, t)
        t += dur
    t = round(t, 4)

    def tl(f, st=None):
        if st is None and isinstance(f, (int, float)):
            return round(float(f), 3)   # tempo ja no video final
        for (ff, a, b, t0) in src:
            if ff == f and a <= st <= b:
                return round(t0 + st - a, 3)
        raise SystemExit(f'icone fora dos trechos: {f} {st}')
    icons = [dict(t=tl(*x[:-1]), icon=x[-1]) for x in v.get('icons', [])]
    end = 0.0 if v.get('story') else v.get('end', END)
    notes = [dict(s=tl(f, a), e=tl(f, b), text=tx) for (f, a, b, tx) in v.get('notes', [])]
    if not v['segs']:
        raise SystemExit(vid + ': casca sem trechos. Preencher segs em specs.py com os tempos do bruto da G1.')
    def card_ph(ph):
        q = dict(ph); q['win'] = [[tl(a), tl(b)] for a, b in ph['win']]
        q['items'] = [dict(it, t=tl(*it['t']) if isinstance(it['t'], tuple) else tl(it['t'])) for it in ph.get('items', [])]
        if 'strike' in ph: q['strike'] = tl(ph['strike']) if not isinstance(ph['strike'], tuple) else tl(*ph['strike'])
        return q
    card = [card_ph(ph) for ph in v.get('card', [])]
    plates = [dict(s=tl(f, a), e=tl(f2, b), lines=ln) for (f, a, f2, b, ln) in v.get('plates', [])]
    scenes = v.get('scenes', [])
    d = dict(id=vid, notes=notes, card=card, plates=plates, scenes=scenes, ugc=bool(v.get('ugc')), endDelay=v.get('end_delay', 0), brolls=[dict(s=a, e=b, id=i) for (a, b, i) in v.get('brolls', [])], layout=v.get('layout', {}), seal=v.get('seal', True), iconDur=v.get('icon_dur', 1.35), titleOut=v.get('title_out', 0), fps=FPS, tEnd=t, dur=round(t + end, 4), story=bool(v.get('story')), wa=v.get('wa', ''), pill=v.get('pill', ''), segs=segs, shots=shots, words=words, whips=whips,
             icons=icons, titles=v['titles'], cta=v['cta'])
    return d, src


def brute(f):
    for ext in ('.MOV', '.mov', '.MP4', '.mp4'):
        p = os.path.join(BRUTOS, f'IMG_{f}{ext}')
        if os.path.exists(p): return p
    raise SystemExit('bruto nao encontrado: IMG_' + f)


def frames(vid):
    if V[vid].get('clips_from'):   # versao derivada (ex.: P01c): usa os mesmos quadros compostos do original
        for new, old in V[vid]['clips_from'].items():
            p = os.path.join(SCR, 'clips', new)
            if os.path.islink(p) or os.path.exists(p): os.remove(p) if os.path.islink(p) else None
            if not os.path.exists(p): os.symlink(old, p)
        return
    if V[vid].get('comp'):   # G1 com fundo de bar: recorte + composicao (../g1-recorte/compose.py)
        subprocess.run([sys.executable, os.path.join(P, 'g1-recorte', 'compose.py'), vid], check=True)
        return
    d, src = timeline(vid)
    procs = []
    for sg, (f, a, b, t0) in zip(d['segs'], src):
        o = os.path.join(SCR, 'clips', sg['dir'])
        os.makedirs(o, exist_ok=True)
        cmd = ['ffmpeg', '-v', 'error', '-y', '-ss', f'{a:.3f}', '-i', brute(f), '-vf', TM,
               '-frames:v', str(sg['n']), '-q:v', '3', os.path.join(o, '%04d.jpg')]
        procs.append(subprocess.Popen(cmd))
        if len(procs) >= 2:
            procs.pop(0).wait()
    for p in procs:
        p.wait()
    for sg in d['segs']:
        k = len(os.listdir(os.path.join(SCR, 'clips', sg['dir'])))
        print(sg['dir'], k, '/', sg['n'])


# ---------- audio ----------
SR = 48000


def whoosh(dur=0.34, seed=1):
    r = np.random.RandomState(seed)
    n = int(dur * SR)
    x = r.randn(n)
    y = np.zeros(n)
    lp = 0.0
    bp = 0.0
    for i in range(n):
        p = i / n
        fc = 500 + 5200 * np.sin(np.pi * p) ** 1.5
        k = 1 - np.exp(-2 * np.pi * fc / SR)
        lp += k * (x[i] - lp)
        bp += 0.02 * (lp - bp)
        y[i] = lp - bp
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    y *= env
    return y / (np.abs(y).max() + 1e-9)


def pop(f0=520, f1=900, dur=0.07):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = np.linspace(f0, f1, n)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45)
    return y


def bell(dur=1.8):
    n = int(dur * SR)
    t = np.arange(n) / SR
    y = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * dcy) for f, a, dcy in
            [(659.25, 1.0, 2.6), (987.77, 0.6, 3.2), (1318.5, 0.35, 4.0), (1975.5, 0.15, 5.5)])
    y *= np.minimum(1, t / 0.008)
    return y / np.abs(y).max()


def trilha(dur, bpm=92, seed=5):
    """trilha leve gerada em codigo (uso livre): pad quente Am7-Fmaj7-Cmaj7-G6, baixo macio, kick suave e shaker"""
    n = int(dur * SR); t = np.arange(n) / SR; y = np.zeros(n); beat = 60 / bpm; bar = 4 * beat
    ch = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 64]]
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    for i in range(int(dur / bar) + 1):
        a = i * bar; c = ch[i % 4]; i0, i1 = int(a * SR), min(n, int((a + bar + 0.6) * SR))
        if i0 >= n: break
        tt = t[i0:i1] - a; env = np.minimum(1, tt / 0.5) * np.exp(-np.maximum(0, tt - bar) * 4)
        pad = sum(np.sin(2 * np.pi * hz(m) * tt + 0.3 * np.sin(2 * np.pi * 0.2 * tt)) + 0.25 * np.sin(4 * np.pi * hz(m) * tt) for m in c)
        y[i0:i1] += 0.05 * pad * env
        bs = hz(c[0] - 12); y[i0:i1] += 0.10 * np.sin(2 * np.pi * bs * tt) * np.exp(-tt * 1.2) * np.minimum(1, tt / 0.02)
    r = np.random.RandomState(seed); nz = r.randn(n)
    for k in range(int(dur / beat * 2) + 1):
        a = k * beat / 2; i0 = int(a * SR)
        if i0 >= n: break
        L = min(n - i0, int(0.25 * SR)); tt = np.arange(L) / SR
        if k % 4 == 0:  # kick suave
            y[i0:i0 + L] += 0.22 * np.sin(2 * np.pi * (48 + 60 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 14)
        sh = nz[i0:i0 + L] * np.exp(-tt * (55 if k % 2 else 38)) * (0.025 if k % 2 else 0.04)
        y[i0:i0 + L] += np.diff(np.concatenate([[0], sh]))
    y = np.convolve(y, np.ones(6) / 6, 'same')
    return y / (np.abs(y).max() + 1e-9)


def put(buf, y, t, gain_db):
    i = int(t * SR)
    if i < 0:
        y = y[-i:]
        i = 0
    y = y[:max(0, len(buf) - i)]
    buf[i:i + len(y)] += y * 10 ** (gain_db / 20)


def audio(vid):
    d, src = timeline(vid)
    os.makedirs(os.path.join(SCR, 'audio'), exist_ok=True)
    inp, fc = [], []
    for i, (f, a, b, t0) in enumerate(src):
        inp += ['-ss', f'{a:.3f}', '-t', f'{b-a:.4f}', '-i', brute(f)]
        dur = b - a
        fc.append(f"[{i}:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:{dur:.4f},asetpts=N/SR/TB,"
                  f"afade=t=in:d=0.012,afade=t=out:st={dur-0.03:.4f}:d=0.03[a{i}]")
    chain = ("highpass=f=85,afftdn=nr=9:nf=-38:tn=0,equalizer=f=220:t=q:w=1.2:g=-2,equalizer=f=3500:t=q:w=1.4:g=2.5,"
             "acompressor=threshold=-21dB:ratio=3:attack=8:release=140:makeup=3,alimiter=limit=0.9")
    fc.append(''.join(f'[a{i}]' for i in range(len(src))) + f"concat=n={len(src)}:v=0:a=1,{chain}[v]")
    raw = os.path.join(SCR, 'audio', vid + '_voz_raw.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y'] + inp + ['-filter_complex', ';'.join(fc), '-map', '[v]', '-c:a', 'pcm_s16le', raw], check=True)
    # loudnorm em duas passadas (linear)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    m = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
    voz = os.path.join(SCR, 'audio', vid + '_voz.wav')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af',
                    f"loudnorm=I=-14:TP=-1.5:LRA=9:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:"
                    f"measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,aresample=48000",
                    '-c:a', 'pcm_s16le', voz], check=True)
    w = wave.open(voz)
    x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768
    n = int(round(d['dur'] * SR))
    buf = np.zeros(n)
    buf[:min(n, len(x))] = x[:n]
    wh = whoosh()
    put(buf, pop(), 0.12, -27)
    for t in d['whips']:
        put(buf, wh, t - 0.17, -25)
    for i, sc in enumerate(d.get('scenes', [])):   # troca de modo (pip/tela cheia/foto): whoosh suave
        pv = d['scenes'][i - 1] if i else None
        if sc['m'] in ('pip', 'full', 'photo') and not (pv and pv['m'] == sc['m'] and abs(pv['e'] - sc['s']) < 0.05):
            put(buf, whoosh(0.42, 3 + i), sc['s'] - 0.2, -30)
    for ic in d['icons']:
        put(buf, pop(700, 1150, 0.06), ic['t'], -29)
    te0 = d['tEnd'] + d.get('endDelay', 0)
    if d.get('ugc'):   # UGC: trilha leve por baixo da voz e whoosh nas entradas/saidas do B-roll
        tr = trilha(len(buf) / SR + 0.1)[:len(buf)]
        fade = np.ones(len(buf)); k = int(1.2 * SR); fade[-k:] = np.linspace(1, 0.3, k)
        buf += tr * fade * 10 ** (-27 / 20)
        for j, br in enumerate(d.get('brolls', [])):
            put(buf, whoosh(0.34, 20 + j), br['s'] - 0.12, -28)
            if br['e'] < te0 - 0.05: put(buf, whoosh(0.3, 40 + j), br['e'] - 0.16, -31)
        put(buf, bell(), te0 + 0.2, -26)
    elif not d['story']:
        put(buf, whoosh(0.5, 7), d['tEnd'] - 0.2, -22)
        put(buf, bell(), d['tEnd'] + 0.22, -24)
        put(buf, pop(600, 1000), d['tEnd'] + 1.2, -28)
    else:
        k = int(0.08 * SR)
        buf[-k:] *= np.linspace(1, 0, k)
    buf = np.clip(buf, -0.89, 0.89)
    out = os.path.join(SCR, 'audio', vid + '.wav')
    ww = wave.open(out, 'w')
    ww.setnchannels(1); ww.setsampwidth(2); ww.setframerate(SR)
    ww.writeframes((buf * 32767).astype(np.int16).tobytes())
    ww.close()
    print(vid, 'audio ok', 'entrada I=%s LUFS' % m['input_i'], 'dur %.2f' % d['dur'])


if __name__ == '__main__':
    vid = sys.argv[1]
    what = sys.argv[2] if len(sys.argv) > 2 else 'tudo'
    if what in ('dados', 'tudo'):
        d, _ = timeline(vid)
        os.makedirs(os.path.join(S, 'data'), exist_ok=True)
        json.dump(d, open(os.path.join(S, 'data', vid + '.json'), 'w'), ensure_ascii=False, indent=1)
        open(os.path.join(S, 'data', vid + '.js'), 'w').write('window.DATA=' + json.dumps(d, ensure_ascii=False) + ';')
        print(vid, 'dur', d['dur'], 'fala', d['tEnd'])
    if what in ('quadros', 'tudo'):
        frames(vid)
    if what in ('audio', 'tudo'):
        audio(vid)
