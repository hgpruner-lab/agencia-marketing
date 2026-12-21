#!/usr/bin/env python3
"""Trilha e efeitos 100% sintetizados em código (sem samples, sem música de terceiros).
uso: python3 audio.py cues.json saida.wav
cues.json vem do render (lista de [tempo, efeito, ganho, pitch] + seções de trilha)."""
import json, sys, subprocess, numpy as np

SR = 48000
R = np.random.default_rng(7)

def T(d): return np.arange(int(d * SR)) / SR
def noise(d): return R.uniform(-1, 1, int(d * SR))
def env(d, a=.005, dec=8.0):
    t = T(d); e = np.exp(-t * dec); n = max(1, int(a * SR)); e[:n] *= np.linspace(0, 1, n); return e
def fade(x, a=.01, b=.05):
    x = x.copy(); na, nb = int(a * SR), int(b * SR)
    if na: x[:na] *= np.linspace(0, 1, na)
    if nb: x[-nb:] *= np.linspace(1, 0, nb)
    return x
def sine(f, d):
    f = np.broadcast_to(np.asarray(f, float), (int(d * SR),)); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def specfilt(x, lo=0, hi=SR / 2):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR)
    m = np.ones_like(fr)
    if lo > 0: m *= 1 / (1 + (lo / np.maximum(fr, 1)) ** 4)
    if hi < SR / 2: m *= 1 / (1 + (fr / hi) ** 4)
    return np.fft.irfft(X * m, len(x))
def sweep(x, lo0, lo1, hi0, hi1):  # filtro passa-faixa variável no tempo (STFT)
    N, H = 2048, 512; w = np.hanning(N); out = np.zeros(len(x) + N); nf = (len(x)) // H + 1
    xp = np.concatenate([x, np.zeros(N)]); fr = np.fft.rfftfreq(N, 1 / SR)
    for i in range(nf):
        u = i / max(1, nf - 1); lo = lo0 + (lo1 - lo0) * u; hi = hi0 + (hi1 - hi0) * u
        s = xp[i * H:i * H + N] * w; X = np.fft.rfft(s)
        m = 1 / (1 + (lo / np.maximum(fr, 1)) ** 4) / (1 + (fr / hi) ** 4)
        out[i * H:i * H + N] += np.fft.irfft(X * m, N) * w
    return out[:len(x)] / 1.5
def ks(f, d, damp=.996, bright=.5):  # Karplus-Strong (corda pinçada), vetorizado por blocos
    n = int(d * SR); N = max(2, int(SR / f)); y = np.zeros(n + N)
    y[:N] = specfilt(R.uniform(-1, 1, N * 4), 0, 2000 + 6000 * bright)[:N]
    for k in range(N, n + N, N):
        prev = y[k - N:k]; sh = np.concatenate([[y[k - N - 1] if k - N - 1 >= 0 else 0], prev[:-1]])
        blk = damp * .5 * (prev + sh); m = min(N, n + N - k); y[k:k + m] = blk[:m]
    return y[N:N + n]
def bell(f, d, partials=((1, 1), (2.76, .4), (5.4, .2), (8.9, .1)), dec=3.0):
    t = T(d); s = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * dec * (1 + r * .4)) for r, a in partials); return s * env(d, .002, 0)
def norm(x, p=1.0): m = np.max(np.abs(x)) or 1; return x / m * p

# ---------------- efeitos ----------------
def fx_tum(p=1):
    d = .45; t = T(d); f = 48 * p + 70 * p * np.exp(-t * 28)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    slap = specfilt(noise(d), 500, 3500) * np.exp(-t * 60) * .6
    return norm(body + slap)
def fx_goldtum(p=1):
    t = T(1.2); x = np.concatenate([fx_tum(.85 * p), np.zeros(int(.75 * SR))])
    x = x[:len(t)] * .9 + bell(660 * p, 1.2, dec=4) * .35 + bell(990 * p, 1.2, dec=5) * .2
    return norm(x)
def fx_plic(p=1): t = T(.12); return np.sin(2 * np.pi * 1700 * p * t) * np.exp(-t * 45)
def fx_boing(p=1):
    d = .5; t = T(d); f = 300 * p * (1 + .35 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 4)) * np.exp(-t * .8)
    return sine(f, d) * env(d, .005, 5)
def fx_paper(p=1): d = .35; return specfilt(noise(d), 1500, 7000) * (np.sin(np.pi * T(d) / d) ** 2) * (.6 + .4 * np.sin(2 * np.pi * 23 * T(d)))
def fx_paperpile(p=1): d = 2.4; return specfilt(noise(d), 1200, 6000) * .5 * (.5 + .5 * np.abs(np.sin(2 * np.pi * 3 * T(d)))) * fade(np.ones(int(d * SR)), .2, .4)
def fx_whoosh(p=1): d = .55; return norm(sweep(noise(d), 200, 1800, 600, 5000) * np.sin(np.pi * T(d) / d) ** 2)
def fx_ring(p=1):
    d = .22; t = T(d); s = (np.sin(2 * np.pi * 440 * p * t) + np.sin(2 * np.pi * 480 * p * t)) * (np.sign(np.sin(2 * np.pi * 20 * t)) * .5 + .5)
    return fade(s * .5, .005, .03)
def fx_voicemail(p=1):
    out = []
    for f in (950, 1400, 1800): out.append(fade(np.sin(2 * np.pi * f * T(.16)) * .5, .005, .02)); out.append(np.zeros(int(.03 * SR)))
    return np.concatenate(out)
def fx_roll(p=1): d = .6; t = T(d); return specfilt(noise(d), 40, 300) * 1.5 * (.6 + .4 * np.sin(2 * np.pi * 11 * t)) * fade(np.ones(len(t)), .05, .2)
def fx_thud(p=1): d = .4; t = T(d); return norm(np.sin(2 * np.pi * np.cumsum(55 * p + 40 * np.exp(-t * 30)) / SR) * np.exp(-t * 10) + specfilt(noise(d), 60, 600) * np.exp(-t * 25))
def fx_plof(p=1): d = .3; t = T(d); return norm(np.sin(2 * np.pi * np.cumsum(90 * p + 160 * np.exp(-t * 25)) / SR) * np.exp(-t * 14) + specfilt(noise(d), 200, 1500) * np.exp(-t * 30) * .7)
def fx_pop(p=1): d = .12; t = T(d); return np.sin(2 * np.pi * np.cumsum(400 * p + 900 * p * t / d) / SR) * np.exp(-t * 35)
def fx_sadtrombone(p=1):
    out = []
    for i, (f, d) in enumerate([(311, .3), (294, .3), (277, .3), (262, .9)]):
        t = T(d); ff = f * p * (1 + (.012 * np.sin(2 * np.pi * 6 * t) if i == 3 else 0))
        saw = 2 * ((np.cumsum(np.broadcast_to(ff, t.shape)) / SR) % 1) - 1
        out.append(fade(specfilt(saw, 0, 1400) * .6, .02, .08))
    return np.concatenate(out)
def fx_drip(p=1): d = .18; t = T(d); f = 700 * p + 1300 * p * np.minimum(t / .04, 1); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 28)
def fx_click(p=1): d = .05; t = T(d); return (np.sin(2 * np.pi * 3000 * p * t) * .5 + specfilt(noise(d), 2000, 9000)) * np.exp(-t * 120)
def fx_buzz(p=1):
    d = .45; t = T(d); sq = np.sign(np.sin(2 * np.pi * 140 * p * t)) + .5 * np.sign(np.sin(2 * np.pi * 147 * p * t))
    return fade(specfilt(sq, 0, 2200) * .4, .01, .06)
def fx_error(p=1): return np.concatenate([fx_buzz(1.0 * p)[:int(.16 * SR)], np.zeros(int(.04 * SR)), fx_buzz(.8 * p)[:int(.3 * SR)]])
def fx_hum(p=1): d = 2.3; t = T(d); return fade((np.sin(2 * np.pi * 50 * t) + .5 * np.sin(2 * np.pi * 100 * t) + .25 * np.sin(2 * np.pi * 150 * t)) * .35 + specfilt(noise(d), 100, 800) * .05, .3, .4)
def fx_bell(p=1): return bell(196 * p, 2.6, ((1, 1), (2, .5), (2.4, .4), (3, .3), (4.2, .2), (5.4, .12)), dec=1.6)
def fx_sigh(p=1): d = 1.1; t = T(d); return norm(sweep(noise(d), 500, 200, 1400, 700) * np.sin(np.pi * t / d) ** 1.5) * .8
def fx_magic(p=1):
    out = np.zeros(int(1.6 * SR))
    for i, f in enumerate([523, 659, 784, 988, 1175, 1568]):
        s = ks(f * p, 1.0, .997, .8) * .6 + bell(f * 2 * p, 1.0, dec=4) * .15; o = int(i * .07 * SR); out[o:o + len(s)] += s
    return norm(out)
def fx_shimmer(p=1):
    d = 1.0; out = np.zeros(int(d * SR))
    for i in range(14):
        f = R.uniform(2200, 5200) * p; s = bell(f, .35, ((1, 1),), dec=9) * .3; o = int(R.uniform(0, .6) * SR); out[o:o + len(s)] += s
    return out * fade(np.ones(len(out)), .05, .3)
def fx_ding(p=1): return bell(1568 * p, 1.2, ((1, 1), (2.0, .3), (3.0, .1)), dec=3.5)
def fx_plim(p=1): a = bell(1319 * p, .5, ((1, 1), (2, .2)), dec=6); b = bell(1760 * p, .8, ((1, 1), (2, .2)), dec=5); out = np.zeros(int(.9 * SR)); out[:len(a)] += a; o = int(.09 * SR); out[o:o + len(b)] += b; return out
def fx_typing(p=1):
    d = .62; out = np.zeros(int(d * SR)); tt = 0
    while tt < d - .05: s = fx_click(R.uniform(.7, 1.3)) * R.uniform(.3, .6); o = int(tt * SR); out[o:o + len(s)] += s[:len(out) - o]; tt += R.uniform(.045, .085)
    return out
def fx_final(p=1):
    d = 2.6; out = sum(rhodes(f, d) for f in (130.8, 196, 246.9, 329.6, 392, 493.9)) * .5  # Cmaj9 aberto
    sh = fx_shimmer(1); out[:len(sh)] += sh * .3; return norm(out)
def fx_hmm(p=1): d = .5; t = T(d); f = np.where(t < .2, 440, 554) * p * (1 + .01 * np.sin(2 * np.pi * 5 * t)); return fade(sine(f, d) * .5 + sine(f * 2, d) * .15, .02, .1)
def fx_rewind(p=1):
    d = 2.2; t = T(d); f = 600 + 2400 * (t / d) ** 1.4 + 300 * np.sin(2 * np.pi * 9 * t)
    saw = 2 * ((np.cumsum(f) / SR) % 1) - 1
    return fade(specfilt(saw, 300, 5000) * .25 + specfilt(noise(d), 1000, 8000) * .35 * (.6 + .4 * np.sin(2 * np.pi * 30 * t)), .05, .2)
def fx_scratch(p=1):
    d = .5; t = T(d); f = 900 * (1 + np.sin(2 * np.pi * 4 * t)); return fade(sweep(noise(d), 300, 1200, 2000, 600) * 1.4 + specfilt(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)), 0, 2000) * .2, .005, .1)
def fx_crickets(p=1):
    d = 1.6; t = T(d); ch = (np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 30 * t) > .3) * ((t * 2.5) % 1 < .35)); return fade(ch * .25, .1, .3)
def fx_door(p=1): d = .5; t = T(d); return norm(np.sin(2 * np.pi * np.cumsum(70 + 60 * np.exp(-t * 20)) / SR) * np.exp(-t * 9) + specfilt(noise(d), 100, 900) * np.exp(-t * 18) * .5 + fx_click(.5)[:int(.05 * SR)].sum() * 0)
def fx_clink(p=1): return bell(2637 * p, .6, ((1, 1), (2.3, .5), (3.7, .3)), dec=7) + np.concatenate([np.zeros(int(.07 * SR)), bell(3136 * p, .53, ((1, 1), (2.3, .5)), dec=8)])
def fx_vibrate(p=1):
    d = .45 * p; t = T(d); return fade(specfilt(np.sign(np.sin(2 * np.pi * 160 * t)) * (.6 + .4 * np.sin(2 * np.pi * 25 * t)), 60, 900) * .5, .01, .05)
def fx_play(p=1): return fx_click(.6) * .8
def fx_silence(p=1): return np.zeros(10)

def rhodes(f, d):
    t = T(d); e = np.exp(-t * 1.6); trem = 1 + .12 * np.sin(2 * np.pi * 4.5 * t)
    return (np.sin(2 * np.pi * f * t) + .25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4) + .08 * np.sin(2 * np.pi * 7 * f * t) * np.exp(-t * 30)) * e * trem * env(d, .004, 0)

# ---------------- trilhas ----------------
NOTE = lambda n: 440 * 2 ** ((n - 69) / 12)
def music_tense(d):
    bpm = 112; b = 60 / bpm; out = np.zeros(int(d * SR) + SR)
    bassline = [45, 45, 48, 47]  # A2 C3 B2
    upper = [69, 72, 76, 72, 71, 74, 76, 74, 69, 72, 77, 76, 75, 74, 72, 71]
    nb = int(d / b * 2) + 1
    for i in range(nb):
        tt = i * b / 2; o = int(tt * SR)
        if o >= len(out) - SR: break
        if i % 2 == 0:
            s = ks(NOTE(bassline[(i // 8) % 4]), .5, .993, .3) * .9; out[o:o + len(s)] += s
        s = ks(NOTE(upper[i % 16]), .25, .985, .7) * .45 * (1 if i % 4 else 1.25); out[o:o + len(s)] += s
        if i % 4 == 2: s = specfilt(noise(.04), 1500, 6000) * np.exp(-T(.04) * 90) * .25; out[o:o + len(s)] += s
    return out[:int(d * SR)]
def music_drone(d):
    t = T(d); x = (np.sin(2 * np.pi * 110 * t) + .6 * np.sin(2 * np.pi * 164.8 * t * (1 + .002 * np.sin(t))) + .3 * np.sin(2 * np.pi * 220.5 * t)) * .3
    return fade(x * np.minimum(1, t / max(d * .6, .1)), .2, .3)
def music_jazz(d, start_chord=True):
    bpm = 96; b = 60 / bpm; out = np.zeros(int(d * SR) + 3 * SR)
    prog = [[53, 57, 60, 64, 67], [52, 55, 59, 62], [50, 53, 57, 60, 64], [43, 53, 57, 59, 64]]  # Fmaj9 Em7 Dm9 G13
    walk = [[41, 45, 48, 50], [40, 43, 47, 45], [38, 41, 45, 47], [43, 47, 50, 49]]
    nbars = int(d / (4 * b)) + 2
    for bar in range(nbars):
        t0 = bar * 4 * b; ch = prog[bar % 4]
        for (bt, dur, g) in [(0, 1.6, .5), (1.66, .5, .35), (2.66, 1.2, .4)]:
            o = int((t0 + bt * b) * SR)
            if o >= len(out) - 3 * SR: continue
            s = sum(rhodes(NOTE(n), dur * b + .4) for n in ch) * g * .32; out[o:o + len(s)] += s
        for q in range(4):
            o = int((t0 + q * b) * SR)
            if o >= len(out) - 3 * SR: continue
            f = NOTE(walk[bar % 4][q]); dd = b * .95; tt = T(dd)
            s = (np.sin(2 * np.pi * f * tt) + .35 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt * 3.5) * env(dd, .006, 0) * .75; out[o:o + len(s)] += s
            # vassourinha + ride com swing
            s = specfilt(noise(.18), 2000, 9000) * np.exp(-T(.18) * 18) * .12; out[o:o + len(s)] += s
            o2 = int((t0 + q * b + b * .66) * SR); s = specfilt(noise(.08), 5000, 12000) * np.exp(-T(.08) * 50) * .08
            if o2 < len(out) - len(s): out[o2:o2 + len(s)] += s
    return out[:int(d * SR)]
def music_party(d):
    t = T(d); crowd = specfilt(noise(d), 250, 1600) * (.5 + .5 * specfilt(R.uniform(-1, 1, len(t)), 0, 6) * 40).clip(0, 1.5) * .35
    out = crowd.copy(); b = .5
    for i in range(int(d / b) + 1):
        o = int(i * b * SR); s = fx_thud(1.1)[:int(.3 * SR)] * .5
        if o + len(s) < len(out): out[o:o + len(s)] += specfilt(s, 0, 300)
    return fade(out, .3, .4)
def music_tick(d):  # tic-tac
    out = np.zeros(int(d * SR)); i = 0
    while i * .5 < d - .1:
        s = bell(1800 if i % 2 else 1400, .06, ((1, 1),), dec=60) * .5; o = int(i * .5 * SR); out[o:o + len(s)] += s; i += 1
    return out

def music_festa(d):  # 124 bpm, four-on-the-floor: bumbo, palma, chimbal no contratempo, baixo e acordes de casa/festa
    bpm = 124; b = 60 / bpm; out = np.zeros(int(d * SR) + 2 * SR)
    prog = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 60], [55, 59, 62, 67]]  # Am7 Fmaj7 C G
    bass = [45, 41, 48, 43]
    def kick():
        dd = .32; t = T(dd); f = 50 + 110 * np.exp(-t * 32)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11) + specfilt(noise(dd), 1500, 6000) * np.exp(-t * 200) * .25
    def clap():
        dd = .22; t = T(dd); n = specfilt(noise(dd), 900, 5000)
        e = np.exp(-t * 26) + .6 * np.exp(-np.maximum(t - .012, 0) * 60) * (t > .012) + .5 * np.exp(-np.maximum(t - .024, 0) * 60) * (t > .024)
        return n * e * .8
    def hat(op=False):
        dd = .14 if op else .05; t = T(dd); return specfilt(noise(dd), 7000, 16000) * np.exp(-t * (22 if op else 90))
    def stab(ns, dd):
        t = T(dd); x = sum(np.sign(np.sin(2 * np.pi * NOTE(n) * t)) * .3 + np.sin(2 * np.pi * NOTE(n) * t) for n in ns)
        return specfilt(x, 0, 2600) * np.exp(-t * 7) * env(dd, .004, 0)
    def add(x, tt, g):
        o = int(tt * SR)
        if o < len(out) - len(x): out[o:o + len(x)] += x * g
    K, C = kick(), clap()
    nbeats = int(d / b) + 1
    for i in range(nbeats):
        tt = i * b; bar = (i // 4) % 4
        add(K, tt, 1.0)
        if i % 2 == 1: add(C, tt, .55)
        add(hat(True), tt + b / 2, .32); add(hat(), tt + b / 4, .16); add(hat(), tt + 3 * b / 4, .16)
        f = NOTE(bass[bar]); dd = b * .45; t = T(dd)
        add((np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 6) * env(dd, .004, 0), tt + b / 2, .75)
        if i % 4 in (0, 2): add(stab(prog[bar], b * .9), tt + (b * .75 if i % 4 == 2 else 0), .16)
        if i % 4 == 3: add(stab(prog[bar], b * .4), tt + b / 2, .12)
    return out[:int(d * SR)]

MUS = {'tense': (music_tense, .30), 'drone': (music_drone, .35), 'jazz': (music_jazz, .34), 'party': (music_party, .30), 'tick': (music_tick, .2), 'festa': (music_festa, .42)}

def main(cf, outwav):
    info = json.load(open(cf)); D = info['dur']; n = int(D * SR) + SR
    mix = np.zeros(n)
    for name, a, b in info['music']:
        fn, g = MUS[name]; x = fn(b - a) * g; x = fade(x, .05 if name != 'jazz' else .02, .35)
        o = int(a * SR); mix[o:o + len(x)] += x[:n - o]
    for t, name, g, p in info['cues']:
        x = globals()['fx_' + name](p); x = norm(x, .9) * g * .75; o = int(t * SR)
        if o < n: mix[o:o + len(x)] += x[:n - o]
    mix = mix[:int(D * SR)]
    mix = fade(mix, .005, .25)
    st = np.stack([mix, np.concatenate([np.zeros(int(.0007 * SR)), mix[:-int(.0007 * SR)]])], 1)
    st = st / max(1e-9, np.max(np.abs(st))) * .9
    raw = outwav + '.raw.wav'; import wave
    with wave.open(raw, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype('<i2').tobytes())
    # loudness -14 LUFS (2 passadas)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
    j = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
    af = f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}:measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', raw, '-af', af, '-ar', '48000', outwav], check=True)
    import os; os.remove(raw)

if __name__ == '__main__': main(sys.argv[1], sys.argv[2])
