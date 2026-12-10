// KIT VISUAL COMUM das animações WH Drinks (série "a Org").
// Tudo é desenhado em SVG próprio, como função pura do tempo t (segundos):
// cada quadro é reconstruído do zero, então o render é determinístico.
'use strict';
const W = 1080, H = 1920, FPS = 30;
const INK = '#12100d', CREAM = '#f4eee3', PAPER = '#fbf7ef', GOLD = '#c9a25e', GOLD_L = '#e4c78d', GOLD_D = '#9c7633';
const RED = '#c23b2a', COLD = '#8fa6bd', COLD_D = '#5d7389', GREEN = '#2fae63', GREEN_L = '#d6f4c6';
const SKIN = '#e9bf98', HAIR = '#3a2a24', BLAZER = '#5f7f8c', PANTS = '#33384a', SHIRT = '#fbf7ef';

// ---------- utilidades de tempo ----------
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, u) => a + (b - a) * u;
const E = {
  lin: u => u, inQ: u => u * u, outQ: u => 1 - (1 - u) * (1 - u), inC: u => u * u * u, outC: u => 1 - Math.pow(1 - u, 3),
  io: u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2,
  outBack: u => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(u - 1, 3) + c1 * Math.pow(u - 1, 2); },
  outElastic: u => u <= 0 ? 0 : u >= 1 ? 1 : Math.pow(2, -10 * u) * Math.sin((u * 10 - .75) * (2 * Math.PI / 3)) + 1,
  outBounce: u => { const n = 7.5625, d = 2.75; if (u < 1 / d) return n * u * u; if (u < 2 / d) return n * (u -= 1.5 / d) * u + .75; if (u < 2.5 / d) return n * (u -= 2.25 / d) * u + .9375; return n * (u -= 2.625 / d) * u + .984375; },
};
const ez = e => typeof e === 'function' ? e : (E[e] || E.io);
const seg = (t, a, b) => clamp((t - a) / (b - a));
const tw = (t, a, b, v0, v1, e = 'io') => lerp(v0, v1, ez(e)(seg(t, a, b)));
// keyframes: [[t, valor, easing-para-chegar], ...]
function key(t, ks) {
  if (t <= ks[0][0]) return ks[0][1];
  for (let i = 0; i < ks.length - 1; i++) if (t < ks[i + 1][0]) return lerp(ks[i][1], ks[i + 1][1], ez(ks[i + 1][2] || 'io')(seg(t, ks[i][0], ks[i + 1][0])));
  return ks[ks.length - 1][1];
}
const on = (t, a, b) => t >= a && t < b;
// pseudo-aleatório estável
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// tremida de tela: soma de impactos amortecidos
function shake(t, hits, amp = 22) {
  let x = 0, y = 0;
  for (const h of hits) {
    const [ti, a] = Array.isArray(h) ? h : [h, amp];
    const d = t - ti; if (d < 0 || d > .5) continue;
    const k = a * Math.exp(-d * 11);
    x += k * Math.sin(d * 75 + ti * 3); y += k * Math.cos(d * 63 + ti * 5);
  }
  return [x, y];
}
// piscar: devolve abertura do olho 0..1
function blink(t, seed = 0) {
  const per = 2.7 + rnd(seed) * .8; const ph = ((t + seed * 1.3) % per) / per * per;
  const d = Math.abs(ph - per + .14); return d < .09 ? clamp(d / .09) * .9 + .1 * (d / .09) : 1;
}
// queda com squash & stretch: retorna {y, sx, sy}
function drop(t, t0, y0, y1, dur = .32) {
  if (t < t0 - dur) return { y: y0, sx: 1, sy: 1, vis: false };
  if (t < t0) { const u = seg(t, t0 - dur, t0); return { y: lerp(y0, y1, u * u), sx: .9, sy: 1.12, vis: true }; }
  const d = t - t0; const k = Math.exp(-d * 9) * Math.cos(d * 32);
  return { y: y1, sx: 1 + .22 * k, sy: 1 - .26 * k, vis: true };
}
// pop de entrada (escala com overshoot)
const pop = (t, t0, d = .35) => t < t0 ? 0 : ez('outBack')(seg(t, t0, t0 + d));
// carimbo: escala grande -> 1 com batida
function stampK(t, t0) {
  if (t < t0 - .14) return { s: 0, o: 0 };
  if (t < t0) { const u = seg(t, t0 - .14, t0); return { s: lerp(2.4, 1, u * u), o: u }; }
  const d = t - t0; return { s: 1 - .08 * Math.exp(-d * 10) * Math.cos(d * 40), o: 1 };
}

// ---------- primitivas SVG ----------
const f1 = n => (Math.round(n * 10) / 10);
const P = (d, fill, sw = 6, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const G = (tr, inner, op = 1) => `<g transform="${tr}"${op < 1 ? ` opacity="${f1(op * 100) / 100}"` : ''}>${inner}</g>`;
const tr = (x, y, s = 1, r = 0, sx = 1, sy = 1) => `translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${(s * sx).toFixed(4)} ${(s * sy).toFixed(4)})`;
const rr = (x, y, w, h, r, fill, sw = 6, extra = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${fill}" stroke="${sw ? INK : 'none'}" stroke-width="${sw}" ${extra}/>`;
const circ = (x, y, r, fill, sw = 6, extra = '') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}" stroke="${sw ? INK : 'none'}" stroke-width="${sw}" ${extra}/>`;
const ell = (x, y, rx, ry, fill, sw = 6, extra = '') => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(Math.max(.1, ry))}" fill="${fill}" stroke="${sw ? INK : 'none'}" stroke-width="${sw}" ${extra}/>`;
const line = (x1, y1, x2, y2, sw = 6, col = INK, extra = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" ${extra}/>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const txt = (x, y, s, size, opt = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="${opt.serif ? 'Noto Serif Display' : 'Inter'}" font-weight="${opt.w || 800}" font-size="${size}" fill="${opt.fill || INK}" text-anchor="${opt.anchor || 'middle'}" ${opt.ls ? `letter-spacing="${opt.ls}"` : ''} ${opt.extra || ''}>${esc(s)}</text>`;
function limb(pts, w, color) {
  const d = 'M' + pts.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L');
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 12}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function ik(sx, sy, tx, ty, L1, L2, bend) {
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); const m = L1 + L2 - .5;
  if (d > m) { tx = sx + dx / d * m; ty = sy + dy / d * m; d = m; }
  d = Math.max(d, 1);
  const a = Math.atan2(dy, dx), b = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const g = a + bend * b; return [[sx, sy], [sx + L1 * Math.cos(g), sy + L1 * Math.sin(g)], [tx, ty]];
}
const star4 = (x, y, r, fill = GOLD_L, sw = 4) => P(`M${x} ${y - r} Q${x + r * .18} ${y - r * .18} ${x + r} ${y} Q${x + r * .18} ${y + r * .18} ${x} ${y + r} Q${x - r * .18} ${y + r * .18} ${x - r} ${y} Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z`, fill, sw);
function sparkles(t, x, y, R, n = 5, seed = 1, col = GOLD_L) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const ph = (t * 1.3 + rnd(seed + i)) % 1, a = rnd(seed + i * 7) * 6.283, rr_ = R * (.55 + .5 * rnd(seed + i * 3));
    const k = Math.sin(ph * Math.PI); if (k < .05) continue;
    s += star4(x + Math.cos(a) * rr_, y + Math.sin(a) * rr_, 10 + 16 * k, col, 3);
  }
  return s;
}

// ---------- personagem "a Org" ----------
// p: x,y (pés), s, rot, sx, sy, legLen, handL/handR [x,y] em coordenadas locais, mouth, brow (+preocupada / -brava),
// browUp, lid (0..1), look [x,y], headTilt, blush, sweat, hold ('phone'|'phoneDown'|'envelope'), liftL/liftR, eyes ('normal'|'happy'|'closed'), seed
function org(p) {
  const L = p.legLen ?? 200, hip = -L, sh = hip - 165, cy = hip - 290;
  const t = p.t ?? 0, op = (p.lid ?? 1) * blink(t, p.seed ?? 1);
  let s = '';
  // pernas
  const lf = p.liftL || 0, rf = p.liftR || 0, spread = p.spread ?? 0;
  for (const [side, lift] of [[-1, lf], [1, rf]]) {
    const fx = side * (40 + spread), fy = -lift;
    const kx = side * (34 + spread * .6 + (L < 160 ? 26 : 0)), ky = (hip + fy) / 2;
    s += limb([[side * 30, hip], [kx, ky], [fx, fy - 8]], 38, PANTS);
    s += p.barefoot ? ell(fx + side * 10, fy - 6, 30, 13, SKIN, 5) : ell(fx + side * 8, fy - 6, 36, 16, '#2a2420', 5);
  }
  // corpo
  s += P(`M-80 ${hip + 14} Q-82 ${hip - 60} -64 ${sh - 18} Q-60 ${sh - 26} -40 ${sh - 26} L40 ${sh - 26} Q60 ${sh - 26} 64 ${sh - 18} Q82 ${hip - 60} 80 ${hip + 14} Z`, BLAZER);
  s += P(`M-30 ${sh - 26} L0 ${sh + 52} L30 ${sh - 26} Z`, SHIRT, 5);
  s += line(-30, sh - 24, -14, sh + 60, 5) + line(30, sh - 24, 14, sh + 60, 5);
  s += circ(0, hip - 52, 5, INK, 0) + circ(0, hip - 26, 5, INK, 0);
  // braços
  const hl = p.handL || [-92, hip + 8], hr = p.handR || [92, hip + 8];
  const al = ik(-66, sh, hl[0], hl[1], 92, 88, p.bendL ?? 1), ar = ik(66, sh, hr[0], hr[1], 92, 88, p.bendR ?? -1);
  let armL = limb(al, 34, BLAZER) + circ(al[2][0], al[2][1], 21, SKIN, 5);
  let armR = limb(ar, 34, BLAZER);
  const hx = ar[2][0], hy = ar[2][1];
  let prop = '';
  if (p.hold === 'phone') prop = G(tr(hx + 4, hy - 30, 1, p.phoneRot ?? 8), rr(-24, -46, 48, 92, 10, '#25211d', 5) + rr(-17, -37, 34, 70, 5, p.screen || '#9fd8b8', 0));
  if (p.hold === 'phoneDown') prop = G(tr(hx + 4, hy - 20, 1, 80), rr(-24, -46, 48, 92, 10, '#25211d', 5));
  if (p.hold === 'envelope') prop = G(tr(hx + 10, hy - 30, .32, -10), envelope({ gold: true, label: '3' }));
  armR += prop + circ(hx, hy, 21, SKIN, 5);
  // cabeça
  let hd = '';
  hd += rr(-20, cy + 70, 40, 40, 8, SKIN, 5);
  hd += P(`M-108 ${cy + 58} L-110 ${cy - 6} A110 110 0 0 1 110 ${cy - 6} L108 ${cy + 58} Q108 ${cy + 74} 90 ${cy + 74} L-90 ${cy + 74} Q-108 ${cy + 74} -108 ${cy + 58} Z`, HAIR);
  hd += circ(0, cy, 92, SKIN, 6);
  hd += P(`M-99 ${cy - 4} Q-104 ${cy - 102} 0 ${cy - 106} Q102 ${cy - 104} 99 ${cy - 4} Q86 ${cy - 46} 44 ${cy - 58} Q-8 ${cy - 66} -40 ${cy - 46} Q-70 ${cy - 30} -99 ${cy - 4} Z`, HAIR);
  if (p.blush ?? .35) hd += ell(-56, cy + 32, 17, 10, '#e98f7d', 0, `opacity="${p.blush ?? .35}"`) + ell(56, cy + 32, 17, 10, '#e98f7d', 0, `opacity="${p.blush ?? .35}"`);
  const [lx, ly] = p.look || [0, 0];
  for (const side of [-1, 1]) {
    const ex = side * 35, ey = cy + 6;
    if (p.eyes === 'happy') hd += `<path d="M${ex - 18} ${ey + 6} Q${ex} ${ey - 18} ${ex + 18} ${ey + 6}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
    else if (op < .18 || p.eyes === 'closed') hd += `<path d="M${ex - 18} ${ey} Q${ex} ${ey + 10} ${ex + 18} ${ey}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
    else {
      const ry = 25 * op;
      hd += ell(ex, ey, 21, ry, '#fff', 5);
      hd += ell(ex + lx * 8, ey + ly * 8 * op, 11, Math.min(11, ry - 4), INK, 0);
      hd += circ(ex + lx * 8 + 4, ey + ly * 8 * op - 4, 3.2, '#fff', 0);
      if (op < .9) hd += `<path d="M${ex - 23} ${ey - ry} L${ex + 23} ${ey - ry}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
    }
    const bu = (p.browUp || 0) * 14 + (side === 1 ? (p.browR || 0) * 16 : 0), br = p.brow || 0;
    hd += line(side * 14, cy - 36 - bu - br * 12, side * 56, cy - 36 - bu + br * 6, 9);
  }
  const m = p.mouth || 'reta', my = cy + 50, mo = p.mo ?? 1;
  if (m === 'reta') hd += line(-16, my, 16, my, 7);
  if (m === 'o') hd += ell(0, my + 2, 11 * mo + 3, 15 * mo + 3, '#6b2a2a', 5);
  if (m === 'sorriso') hd += P(`M-26 ${my - 6} Q0 ${my + 26} 26 ${my - 6} Q0 ${my + 4} -26 ${my - 6}Z`, '#6b2a2a', 5);
  if (m === 'grande') hd += P(`M-32 ${my - 10} Q0 ${my + 40} 32 ${my - 10} Z`, '#6b2a2a', 5) + P(`M-14 ${my + 12} Q0 ${my + 4} 14 ${my + 12} Q0 ${my + 22} -14 ${my + 12}Z`, '#e07a6e', 0);
  if (m === 'triste') hd += `<path d="M-20 ${my + 8} Q0 ${my - 10} 20 ${my + 8}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  if (m === 'onda') hd += `<path d="M-24 ${my} Q-12 ${my - 9} 0 ${my} Q12 ${my + 9} 24 ${my}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  if (m === 'ue') hd += `<path d="M-18 ${my + 4} Q-4 ${my - 6} 18 ${my - 2}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`;
  if (p.sweat) hd += P(`M${92} ${cy - 40} Q${104} ${cy - 18} ${92} ${cy - 8} Q${80} ${cy - 18} ${92} ${cy - 40}Z`, '#bfe3f2', 4);
  const head = `<g transform="rotate(${f1(p.headTilt || 0)} 0 ${cy + 80})">${hd}</g>`;
  s = (p.armsBack ? armL + armR : '') + s + (p.armsUnder ? armL + armR : '') + head + (p.armsBack || p.armsUnder ? '' : armL + armR);
  return G(tr(p.x, p.y, p.s ?? 1, p.rot || 0, p.sx ?? 1, p.sy ?? 1), s);
}

// ---------- objetos ----------
function envelope({ w = 300, h = 200, label = '', gold = false, open = 0, glow = 0 } = {}) {
  const fill = gold ? '#dcb66b' : '#ece7dd', dark = gold ? GOLD_D : '#b9b2a6';
  let s = '';
  if (glow > 0) s += `<ellipse cx="0" cy="0" rx="${w * .85}" ry="${h * .95}" fill="url(#glowG)" opacity="${glow}"/>`;
  const k = lerp(1, -1, open);
  const flap = P(`M${-w / 2} ${-h / 2} L0 ${-h / 2 + h * .55 * k} L${w / 2} ${-h / 2} Z`, gold ? '#e8c67f' : '#f4f0e8', 6);
  if (open > .5) s += flap;
  s += rr(-w / 2, -h / 2, w, h, 14, fill, 6);
  s += `<path d="M${-w / 2 + 8} ${h / 2 - 8} L${-w * .12} ${0} M${w / 2 - 8} ${h / 2 - 8} L${w * .12} 0" stroke="${dark}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  if (open <= .5) s += flap;
  if (gold && open < .3) s += circ(0, -h / 2 + h * .5, 30, '#7a1f1a', 5) + txt(0, -h / 2 + h * .5 + 11, 'WH', 28, { serif: 1, w: 700, fill: GOLD_L });
  if (label) s += txt(0, h / 2 - 22, label, Math.min(32, w * .1), { w: 800, fill: gold ? INK : '#6c655b', ls: 2 });
  return s;
}
function sheet({ w = 520, h = 600, title = 'ORÇAMENTO', items = [], hi = -1 } = {}) {
  let s = rr(-w / 2, -h / 2, w, h, 18, PAPER, 6);
  s += txt(0, -h / 2 + 70, title, 40, { serif: 1, w: 700, ls: 3 }) + line(-w / 2 + 40, -h / 2 + 100, w / 2 - 40, -h / 2 + 100, 4, '#cfc6b6');
  items.forEach((it, i) => {
    const y = -h / 2 + 170 + i * 92;
    if (i === hi) s += rr(-w / 2 + 24, y - 52, w - 48, 76, 12, '#fff1c9', 0);
    s += rr(-w / 2 + 44, y - 32, 36, 36, 8, '#fff', 4) + txt(-w / 2 + 104, y - 2, it, 36, { anchor: 'start', w: 700, fill: '#3b352d' });
  });
  return s;
}
function stamp(text, color = RED, opt = {}) {
  const fs = opt.size || 56, wch = text.length * fs * .64 + 60, h = fs * 1.55;
  return G(`rotate(${opt.rot ?? -9})`, `<g opacity="${opt.op ?? .93}">${rr(-wch / 2, -h / 2, wch, h, 14, opt.bg || 'rgba(255,255,255,.0)', 0)}<rect x="${-wch / 2}" y="${-h / 2}" width="${wch}" height="${h}" rx="14" fill="${opt.bg || 'none'}" stroke="${color}" stroke-width="9"/><rect x="${-wch / 2 + 11}" y="${-h / 2 + 11}" width="${wch - 22}" height="${h - 22}" rx="8" fill="none" stroke="${color}" stroke-width="3.5"/>${txt(0, fs * .36, text, fs, { w: 900, fill: color, ls: 3 })}</g>`);
}
function counter({ w = 460, h = 300 } = {}) { // balcão genérico de madeira (origem: base no chão, centro)
  let s = rr(-w / 2, -h, w, h, 10, '#9a6a45', 6);
  for (let i = 1; i < 4; i++) s += line(-w / 2 + i * w / 4, -h + 46, -w / 2 + i * w / 4, -12, 5, '#6e4a2f');
  s += rr(-w / 2 - 22, -h - 34, w + 44, 44, 10, '#7a5235', 6);
  return s;
}
function mirrorBar({ w = 620, h = 330, lit = 1, t = 0, shelf = true, bottlesFull = 1 } = {}) { // bar espelhado WH aceso
  let s = '';
  if (shelf) { // prateleira de garrafas iluminadas (sem rótulo)
    const sy = -h - 210;
    s += rr(-w / 2 + 30, sy - 150, w - 60, 230, 14, '#2a221c', 6);
    s += `<rect x="${-w / 2 + 42}" y="${sy + 58}" width="${w - 84}" height="10" rx="5" fill="${GOLD_L}" opacity="${.3 + .7 * lit}"/>`;
    const cols = ['#d9a441', '#7fb07a', '#e8e2cf', '#c46b3d', '#9fc6d6', '#d9a441', '#b5d18a', '#e8e2cf'];
    for (let i = 0; i < 8; i++) {
      const bx = -w / 2 + 75 + i * (w - 150) / 7, bh = 110 + (i % 3) * 14;
      if (lit > 0) s += `<ellipse cx="${bx}" cy="${sy + 30}" rx="34" ry="70" fill="url(#glowG)" opacity="${lit * (.55 + .2 * Math.sin(t * 3 + i))}"/>`;
      s += bottle(bx, sy + 58, bh, cols[i], 0, bottlesFull);
    }
  }
  // frente espelhada
  s += `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="12" fill="url(#mirrorG)" stroke="${INK}" stroke-width="6"/>`;
  for (let i = 1; i < 4; i++) s += line(-w / 2 + i * w / 4, -h + 16, -w / 2 + i * w / 4, -16, 4, 'rgba(18,16,13,.45)');
  const sh = (t * .35) % 1.6 - .3; // brilho que passa no espelho
  s += `<path d="M${-w / 2 + w * sh} ${-h + 8} l60 0 l-90 ${h - 16} l-60 0 z" fill="#fff" opacity="${.35 * lit}"/>`;
  s += `<rect x="${-w / 2 + 10}" y="-14" width="${w - 20}" height="8" rx="4" fill="${GOLD_L}" opacity="${lit}"/>`;
  s += rr(-w / 2 - 24, -h - 36, w + 48, 44, 10, '#1d1915', 6);
  s += `<rect x="${-w / 2 - 10}" y="${-h - 4}" width="${w + 20}" height="6" rx="3" fill="${GOLD}"/>`;
  return s;
}
function bottle(x, y, hgt = 120, col = '#d9a441', rot = 0, fill = 1) { // base em (x,y)
  const w = hgt * .36, nk = hgt * .38;
  const d = `M${-w / 2} 0 L${-w / 2} ${-hgt + nk + 10} Q${-w / 2} ${-hgt + nk - 12} ${-w * .18} ${-hgt + nk - 20} L${-w * .18} ${-hgt} L${w * .18} ${-hgt} L${w * .18} ${-hgt + nk - 20} Q${w / 2} ${-hgt + nk - 12} ${w / 2} ${-hgt + nk + 10} L${w / 2} 0 Z`;
  let s = `<path d="${d}" fill="rgba(240,240,235,.35)" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  if (fill > 0) s += `<clipPath id="bc${Math.round(x)}_${Math.round(y)}"><path d="${d}"/></clipPath><rect clip-path="url(#bc${Math.round(x)}_${Math.round(y)})" x="${-w}" y="${-(hgt - nk) * fill - 2}" width="${w * 2}" height="${hgt}" fill="${col}" opacity=".9"/>`;
  s += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` + line(-w * .28, -hgt * .5, -w * .28, -10, 4, 'rgba(255,255,255,.7)');
  return G(tr(x, y, 1, rot), s);
}
function coupe(x, y, s = 1, opt = {}) { // taça de vidro (base no chão)
  let g = '';
  g += P('M-34 0 Q0 -12 34 0 Z', 'rgba(225,238,245,.7)', 5) + P('M-5 -6 L-5 -70 L5 -70 L5 -6 Z', 'rgba(225,238,245,.7)', 5);
  if (opt.drink) g += P('M-58 -120 Q-50 -74 0 -70 Q50 -74 58 -120 Z', opt.drink, 0);
  g += P('M-64 -130 Q-58 -72 0 -68 Q58 -72 64 -130 Z', 'rgba(225,238,245,.45)', 5);
  g += `<path d="M-46 -122 Q-40 -86 -14 -80" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/>`;
  if (opt.paper) g += ell(12, -124, 26, 7, '#fff8e6', 3) + line(0, -125, 24, -125, 2, GOLD);
  return G(tr(x, y, s), g);
}
function plasticCup(x, y, s = 1, sweat = 0, t = 0) {
  let g = P('M-48 -150 L48 -150 L36 0 L-36 0 Z', '#f3f1ec', 6);
  for (let i = 1; i < 4; i++) g += line(-48 + i * 2.5, -150 + i * 30, 48 - i * 2.5, -150 + i * 30, 3, '#cfcac0');
  g += P('M-52 -158 L52 -158 L50 -146 L-50 -146 Z', '#fff', 5);
  if (sweat > 0) for (let i = 0; i < 4; i++) {
    const yy = -120 + ((t * 60 + i * 40) % 110); g += P(`M${-30 + i * 20} ${yy - 12} Q${-24 + i * 20} ${yy} ${-30 + i * 20} ${yy + 4} Q${-36 + i * 20} ${yy} ${-30 + i * 20} ${yy - 12}Z`, '#bfe3f2', 3, `opacity="${sweat}"`);
  }
  return G(tr(x, y, s), g);
}
function heatLines(x, y, t, op = 1, n = 3) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const ph = (t * 1.2 + i / n) % 1, yy = y - ph * 120, xx = x + (i - 1) * 38;
    s += `<path d="M${xx} ${yy} q12 -14 0 -28 q-12 -14 0 -28" stroke="${RED}" stroke-width="6" fill="none" stroke-linecap="round" opacity="${op * Math.sin(ph * Math.PI)}"/>`;
  }
  return s;
}
function iceBag(x, y, s = 1) {
  let g = P('M-130 -40 Q-150 120 -110 170 Q0 200 110 170 Q150 120 130 -40 Q60 -70 0 -66 Q-60 -70 -130 -40 Z', '#e2f1f8', 6);
  for (let i = 0; i < 6; i++) g += rr(-90 + (i % 3) * 62, 30 + Math.floor(i / 3) * 58, 46, 44, 10, 'rgba(190,225,240,.8)', 3);
  g += P('M-40 -66 Q0 -100 40 -66 L24 -56 Q0 -70 -24 -56 Z', '#c9e2ee', 5);
  g += rr(-92, -24, 184, 50, 10, '#fff', 4) + txt(0, 14, 'GELO', 36, { w: 900, fill: '#2f78a6', ls: 4 });
  return G(tr(x, y, s), g);
}
function drop_(x, y, s = 1, col = '#9fd3ea') { return P(`M${x} ${y - 22 * s} Q${x + 16 * s} ${y} ${x} ${y + 10 * s} Q${x - 16 * s} ${y} ${x} ${y - 22 * s}Z`, col, 4); }
function iceCube(x, y, s = 1, r = 0, t = 0) {
  return G(tr(x, y, s, r), rr(-40, -40, 80, 80, 16, '#dff3fb', 5) + P('M-26 -22 L-6 -28', 'none', 6, 'stroke="#fff"') + `<path d="M-24 -24 L0 -30" stroke="#fff" stroke-width="7" stroke-linecap="round"/>` + rr(-24, -10, 48, 34, 10, 'rgba(170,215,235,.6)', 0));
}
function freezer(x, y, s = 1, x_ = 1) { // freezer aberto, vazio
  let g = rr(-140, -420, 280, 420, 18, '#eef1f2', 6) + rr(-118, -396, 236, 372, 10, '#c9d6de', 5);
  for (let i = 1; i < 3; i++) g += line(-110, -396 + i * 124, 110, -396 + i * 124, 5, '#9fb0bb');
  g += P('M140 -420 L250 -380 L250 -30 L140 0 Z', '#e4e9eb', 6) + line(160, -230, 160, -170, 8);
  if (x_ > 0) g += G(`scale(${x_})`, `<path d="M-80 -300 L80 -110 M80 -300 L-80 -110" stroke="${RED}" stroke-width="26" stroke-linecap="round"/>`);
  return G(tr(x, y, s), g);
}
function thermo(x, y, s = 1, lvl = .3) {
  let g = rr(-22, -260, 44, 240, 22, '#fff', 6) + circ(0, 0, 40, RED, 6);
  const hh = 210 * lvl; g += rr(-10, -20 - hh, 20, hh + 20, 10, RED, 0);
  for (let i = 0; i < 6; i++) g += line(24, -60 - i * 34, 40, -60 - i * 34, 4);
  return G(tr(x, y, s), g);
}
function clock(x, y, r = 120, hour = 11, min = 0, opt = {}) {
  let g = circ(0, 0, r + 14, opt.rim || '#3b352d', 6) + circ(0, 0, r, PAPER, 5);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g += line(Math.sin(a) * r * .8, -Math.cos(a) * r * .8, Math.sin(a) * r * .92, -Math.cos(a) * r * .92, i % 3 ? 4 : 8); }
  const ha = (hour % 12 + min / 60) / 12 * 6.283, ma = min / 60 * 6.283;
  g += line(0, 0, Math.sin(ha) * r * .5, -Math.cos(ha) * r * .5, 12) + line(0, 0, Math.sin(ma) * r * .78, -Math.cos(ma) * r * .78, 7) + circ(0, 0, 10, INK, 0);
  return G(tr(x, y, opt.s || 1, opt.rot || 0), g);
}
function mapPins(x, y, prog, t = 0) {
  const w = 560, h = 380;
  let g = rr(-w / 2, -h / 2, w, h, 20, '#ebe5d5', 6);
  g += `<path d="M${-w / 2 + 6} 60 Q-80 20 0 70 T${w / 2 - 6} 40" stroke="#b9d3e2" stroke-width="26" fill="none"/>`;
  g += `<path d="M-120 ${-h / 2 + 6} L-90 ${h / 2 - 6} M140 ${-h / 2 + 6} L110 ${h / 2 - 6} M${-w / 2 + 6} -60 L${w / 2 - 6} -40" stroke="#fff" stroke-width="16" fill="none"/>`;
  const pts = [[-200, 110], [-110, -90], [20, 10], [100, -120], [210, 90], [170, -20], [-20, 140]];
  const n = pts.length - 1, upto = prog * n;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i <= n; i++) { const u = clamp(upto - (i - 1)); if (u <= 0) break; d += ` L${lerp(pts[i - 1][0], pts[i][0], u)} ${lerp(pts[i - 1][1], pts[i][1], u)}`; }
  g += `<path d="${d}" stroke="${RED}" stroke-width="7" stroke-dasharray="16 14" fill="none" stroke-linecap="round"/>`;
  pts.forEach((p, i) => { const k = i <= upto + .01 ? pop(t, 0) : 0; const sc = i <= upto ? 1 : .0; if (sc) g += G(tr(p[0], p[1], 1), P('M0 0 Q-26 -34 -22 -52 Q-14 -74 0 -74 Q14 -74 22 -52 Q26 -34 0 0Z', i % 2 ? '#e0634f' : '#d84a3a', 5) + circ(0, -50, 9, '#fff', 0)); });
  return G(tr(x, y, 1), g);
}
function cloud(x, y, s = 1, col = '#8e9399', t = 0, rain = 0) {
  let g = '';
  if (rain) for (let i = 0; i < 6; i++) { const ph = (t * 1.6 + rnd(i)) % 1; g += line(-110 + i * 44, 40 + ph * 120, -116 + i * 44, 64 + ph * 120, 6, '#7d97ad', `opacity="${rain * (1 - ph)}"`); }
  g += P('M-150 30 Q-190 30 -180 -10 Q-176 -50 -130 -46 Q-120 -100 -60 -92 Q-30 -136 30 -110 Q80 -130 110 -80 Q170 -86 170 -30 Q200 0 160 30 Z', col, 6);
  return G(tr(x, y, s), g);
}
function guest(x, y, s = 1, i = 0, opt = {}) { // convidado simples (adulto)
  const cols = ['#d98a6a', '#7a9cc6', '#c9a25e', '#8bb38a', '#b27fb0', '#e0b04f'], hairs = ['#2b211c', '#6a4a2f', '#1d1a17', '#a0522d', '#3b2a24', '#d8c08a'];
  const skins = ['#e9bf98', '#c68e64', '#8d5a3c', '#f1cfae', '#b07a52', '#e3b38c'];
  let g = P('M-62 0 Q-70 -150 -40 -190 L40 -190 Q70 -150 62 0 Z', cols[i % 6]);
  g += circ(0, -250, 62, skins[i % 6]) + P(`M-64 -252 Q-66 -322 0 -320 Q66 -322 64 -252 Q40 -286 0 -290 Q-40 -286 -64 -252Z`, hairs[i % 6], 5);
  const e = opt.face || 'neutro';
  if (e === 'feliz') g += `<path d="M-30 -254 q8 -10 16 0 M14 -254 q8 -10 16 0" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>` + P('M-18 -228 Q0 -210 18 -228 Z', '#6b2a2a', 4);
  else g += circ(-22, -254, 7, INK, 0) + circ(22, -254, 7, INK, 0) + (e === 'duvida' ? line(-12, -222, 12, -226, 6) : `<path d="M-14 -226 Q0 -216 14 -226" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>`);
  return G(tr(x, y, s, opt.rot || 0), g);
}
function bubble(x, y, text, opt = {}) { // balão de fala
  const fs = opt.size || 38, w = Math.max(...String(text).split('\n').map(l => l.length)) * fs * .6 + 56, lines = String(text).split('\n'), h = lines.length * fs * 1.2 + 36;
  let g = rr(-w / 2, -h, w, h, 26, opt.fill || '#fff', 5) + P(`M${-20 + (opt.tail || 0)} -3 L${(opt.tail || 0) - 4} 30 L${16 + (opt.tail || 0)} -3 Z`, opt.fill || '#fff', 5) + rr(-w / 2 + 3, -h + 3, w - 6, h - 6, 24, opt.fill || '#fff', 0);
  g += `<rect x="${-24 + (opt.tail || 0)}" y="-9" width="44" height="7" fill="${opt.fill || '#fff'}"/>`;
  lines.forEach((l, i) => g += txt(0, -h + 18 + fs * (i + 1) * 1.1 - 4, l, fs, { w: 800, fill: opt.col || INK }));
  return G(tr(x, y, opt.s ?? 1, opt.rot || 0), g);
}
function qmark(x, y, s = 1) { return G(tr(x, y, s), circ(0, 0, 34, '#fff', 5) + txt(0, 15, '?', 46, { w: 900 })); }
function chair(x, y, s = 1) {
  return G(tr(x, y, s), rr(-110, -360, 220, 230, 30, '#7c8a96', 6) + rr(-130, -160, 260, 50, 16, '#8d9ba7', 6) + line(-100, -110, -110, 0, 14) + line(100, -110, 110, 0, 14));
}
function checkBadge(x, y, s = 1, col = GOLD) { return G(tr(x, y, s), circ(0, 0, 46, col, 6) + `<path d="M-20 0 L-6 16 L22 -16" stroke="${INK}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); }
function xBadge(x, y, s = 1) { return G(tr(x, y, s), circ(0, 0, 46, RED, 6) + `<path d="M-17 -17 L17 17 M17 -17 L-17 17" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`); }
function seal(x, y, s = 1, rot = 0, l1 = 'MELHOR SOBRAR', l2 = 'DO QUE FALTAR') {
  let pts = ''; const n = 28;
  for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * 6.283, r = i % 2 ? 210 : 232; pts += `${f1(Math.cos(a) * r)},${f1(Math.sin(a) * r)} `; }
  let g = `<polygon points="${pts}" fill="${GOLD}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + circ(0, 0, 182, GOLD_L, 5) + `<circle r="160" fill="none" stroke="${GOLD_D}" stroke-width="4" stroke-dasharray="6 9"/>`;
  g += bottle(-56, 40, 120, '#d9a441', -6, 1) + bottle(0, 34, 132, '#e8e2cf', 0, 1) + bottle(56, 40, 120, '#7fb07a', 6, 1);
  g += txt(0, -88, l1, 30, { w: 900, ls: 2 }) + txt(0, 100, l2, 30, { w: 900, ls: 2 });
  return G(tr(x, y, s, rot), g);
}
function handPoint(x, y, s = 1, rot = 0, press = 0) { // mão com indicador (vem de baixo)
  let g = P('M-34 40 L-34 -10 Q-34 -30 -16 -30 L-16 -120 Q-16 -140 0 -140 Q16 -140 16 -120 L16 -40 Q50 -46 56 -20 L56 40 Q56 120 10 140 L-20 140 Q-60 110 -34 40Z', SKIN, 6);
  g += line(16, -36, 16, -6, 4) + line(36, -34, 36, -4, 4) + rr(-40, 130, 110, 200, 20, BLAZER, 6);
  return G(tr(x, y + press * 10, s * (1 - press * .05), rot), g);
}
function chatIcon(x, y, s = 1) { // ícone genérico: balão verde com três pontos (não é logo de app)
  return G(tr(x, y, s), P('M-46 -36 Q-46 -52 -30 -52 L30 -52 Q46 -52 46 -36 L46 14 Q46 30 30 30 L-6 30 L-26 50 L-24 30 L-30 30 Q-46 30 -46 14 Z', GREEN, 5) + circ(-18, -11, 6, '#fff', 0) + circ(0, -11, 6, '#fff', 0) + circ(18, -11, 6, '#fff', 0));
}
function calendar(x, y, s, top, big) {
  return G(tr(x, y, s), rr(-170, -200, 340, 380, 24, PAPER, 6) + `<path d="M-167 -120 L167 -120 L167 -176 Q167 -197 146 -197 L-146 -197 Q-167 -197 -167 -176Z" fill="${RED}"/>` + line(-167, -120, 167, -120, 6) + txt(0, -146, top, 34, { w: 900, fill: '#fff', ls: 2 }) + txt(0, 70, big, Math.min(150, 520 / Math.max(1, big.length) ), { serif: 1, w: 700 }) + circ(-90, -200, 14, '#555', 4) + circ(90, -200, 14, '#555', 4));
}

// ---------- celular com conversa estilizada (genérica, sem logo de app) ----------
// msgs: [{from:'me'|'wh', text, ticks:0|1|2, k(0..1 entrada)}], typing: texto na caixa, typingDots
function phone(x, y, s, inner, opt = {}) {
  const w = 600, h = 1160;
  let g = rr(-w / 2 - 22, -h / 2 - 22, w + 44, h + 44, 70, '#1d1a17', 7);
  g += `<clipPath id="scr${opt.id || 0}"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="52"/></clipPath>`;
  g += `<g clip-path="url(#scr${opt.id || 0})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="${opt.bg || '#efe6d8'}"/>${inner}</g>`;
  g += rr(-70, -h / 2 - 4, 140, 30, 15, '#1d1a17', 0);
  return G(tr(x, y, s, opt.rot || 0), g);
}
function chatScreen({ t = 0, msgs = [], typing = '', dots = 0, sendPress = 0, header = true, status = 'online' } = {}) {
  const w = 600, h = 1160, top = -h / 2; let g = `<rect x="${-w / 2}" y="${top}" width="${w}" height="${h}" fill="#efe6d8"/>`;
  if (header) {
    g += `<rect x="${-w / 2}" y="${top}" width="${w}" height="170" fill="#24312b"/>`;
    g += txt(-w / 2 + 40, top + 112, '‹', 60, { w: 500, fill: '#fff', anchor: 'start' });
    g += circ(-w / 2 + 120, top + 100, 42, '#12100d', 4, `stroke="${GOLD}"`) + `<image href="${LOGO}" x="${-w / 2 + 88}" y="${top + 70}" width="64" height="56" preserveAspectRatio="xMidYMid meet"/>`;
    g += txt(-w / 2 + 182, top + 96, 'WH Drinks', 38, { w: 700, fill: '#fff', anchor: 'start' }) + txt(-w / 2 + 182, top + 134, status, 26, { w: 500, fill: '#b7d8c3', anchor: 'start' });
  }
  // mensagens empilhadas de baixo para cima
  let yb = h / 2 - 150;
  const list = msgs.slice().reverse();
  for (const m of list) {
    if ((m.k ?? 1) <= 0) continue;
    const lines = m.text.split('\n'), fs = m.fs || 40, lh = fs * 1.28;
    const bw = Math.min(552, Math.max(...lines.map(l => [...l].length)) * fs * .53 + 54), bh = lines.length * lh + 58;
    const me = m.from === 'me', bx = me ? w / 2 - 24 - bw : -w / 2 + 24;
    const k = ez('outBack')(clamp(m.k ?? 1));
    let b = rr(bx, yb - bh, bw, bh, 26, me ? GREEN_L : '#fff', 4);
    lines.forEach((l, i) => b += txt(bx + 26, yb - bh + 22 + lh * (i + 1) - lh * .2, l, fs, { w: 500, fill: '#1d1a17', anchor: 'start' }));
    if (me) {
      const tc = m.ticks === 2 ? '#2b9fd8' : '#8a948f';
      if (m.ticks >= 1) b += `<path d="M${bx + bw - 66} ${yb - 22} l8 8 l14 -16" stroke="${m.ticks === 2 ? GREEN : tc}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      if (m.ticks >= 2) b += `<path d="M${bx + bw - 52} ${yb - 22} l8 8 l14 -16" stroke="${GREEN}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
      b += txt(bx + bw - 96, yb - 16, '21:04', 20, { w: 500, fill: '#6f7a73', anchor: 'end' });
    }
    const ox = me ? bx + bw : bx, oy = yb;
    g += G(`translate(${ox} ${oy}) scale(${k}) translate(${-ox} ${-oy})`, b);
    yb -= bh + 22;
  }
  if (dots) { const bx = -w / 2 + 24; let b = rr(bx, h / 2 - 150 - 74 - (msgs.filter(m => (m.k ?? 1) > 0).length ? 0 : 0), 120, 74, 26, '#fff', 4); }
  // barra de digitação (cresce para 3 linhas quando há rascunho)
  const tl = typing ? typing.split('\n') : [], ih = tl.length > 1 ? 150 : 78;
  g += `<rect x="${-w / 2}" y="${h / 2 - 42 - ih}" width="${w}" height="${ih + 42}" fill="#e6ddd0"/>`;
  g += rr(-w / 2 + 20, h / 2 - 22 - ih, w - 140, ih, 39, '#fff', 4);
  if (typing) tl.forEach((l, i) => g += txt(-w / 2 + 46, h / 2 - 22 - ih + 46 + i * 42 + (tl.length > 1 ? 0 : 6), l, 34, { w: 500, fill: '#1d1a17', anchor: 'start' }));
  else g += txt(-w / 2 + 46, h / 2 - 50, 'Mensagem', 30, { w: 500, fill: '#9a948a', anchor: 'start' });
  const sp = 1 - sendPress * .15;
  g += G(`translate(${w / 2 - 62} ${h / 2 - 61}) scale(${sp})`, circ(0, 0, 40, GREEN, 4) + `<path d="M-14 -16 L18 0 L-14 16 L-8 0 Z" fill="#fff"/>`);
  return g;
}
function typingBubble(t, x, y) {
  let b = rr(x, y - 74, 130, 74, 30, '#fff', 4);
  for (let i = 0; i < 3; i++) b += circ(x + 36 + i * 29, y - 37 - Math.max(0, Math.sin(t * 10 - i * .9)) * 8, 9, '#9a948a', 0);
  return b;
}

// ---------- títulos (HTML por cima do SVG) ----------
// opt: y, size, style ('light'|'dark'|'gold'|'red'), w (largura), sub (linha menor)
function title(t, t0, t1, text, opt = {}) {
  if (t < t0 - .01 || t > t1 + .3) return '';
  const inD = opt.instant || t0 <= 0 ? 0 : .3;
  const kin = inD ? ez('outBack')(seg(t, t0, t0 + inD)) : 1, kout = seg(t, t1, t1 + .25);
  const st = opt.style || 'light';
  const bg = { light: PAPER, dark: INK, gold: GOLD_L, red: RED, cold: '#e9eef2' }[st], fg = { light: INK, dark: GOLD_L, gold: INK, red: '#fff', cold: INK }[st];
  const words = text.split(' ');
  let ws = '', acc = 0;
  words.forEach((w, i) => {
    const wt = t0 + .05 + i * .045; const k = inD ? ez('outBack')(seg(t, wt, wt + .22)) : 1;
    let col = fg; let ww = w;
    if (w.startsWith('*')) { ww = w.replace(/\*/g, ''); col = opt.hi || (st === 'dark' ? '#fff' : st === 'light' ? RED : INK); }
    ws += `<span style="display:inline-block;transform:scale(${k.toFixed(3)}) translateY(${f1((1 - k) * 30)}px);opacity:${clamp(k * 1.5).toFixed(2)};color:${col};margin:0 .13em">${esc(ww)}</span>`;
  });
  const sub = opt.sub ? `<div style="font-family:Inter;font-weight:700;font-size:${opt.subSize || 40}px;letter-spacing:.01em;text-transform:none;margin-top:12px;opacity:${clamp(seg(t, t0 + .35, t0 + .6) * (inD ? 1 : 1) + (inD ? 0 : 1)).toFixed(2)};color:${st === 'dark' ? GOLD_L : '#3b352d'}">${esc(opt.sub)}</div>` : '';
  const y = (opt.y ?? 190) - kout * 30, op = 1 - kout;
  return `<div style="position:absolute;left:50%;top:${f1(y)}px;transform:translateX(-50%) scale(${(.86 + .14 * kin).toFixed(3)}) rotate(${opt.rot || 0}deg);transform-origin:50% 0;opacity:${op.toFixed(2)};width:${opt.w || 920}px;text-align:center">
  <div style="display:inline-block;background:${bg};border:6px solid ${INK};border-radius:30px;padding:${opt.pad || '22px 30px 26px'};box-shadow:0 12px 0 ${INK};font-family:'Noto Serif Display';font-weight:700;font-size:${opt.size || 80}px;line-height:1.08;letter-spacing:.01em;color:${fg};text-transform:uppercase">${ws}${sub}</div></div>`;
}
// etiqueta pequena (ex.: "3 DIAS DEPOIS")
function chip(t, t0, t1, text, x, y, opt = {}) {
  if (t < t0 || t > t1 + .25) return '';
  const k = ez('outBack')(seg(t, t0, t0 + .3)), o = 1 - seg(t, t1, t1 + .25);
  return `<div style="position:absolute;left:${x}px;top:${y}px;transform:scale(${k.toFixed(3)}) rotate(${opt.rot || -3}deg);transform-origin:0 50%;opacity:${o};background:${opt.bg || INK};color:${opt.fg || '#fff'};font-family:Inter;font-weight:800;font-size:${opt.size || 42}px;letter-spacing:.06em;padding:12px 26px;border-radius:16px;border:5px solid ${INK}">${esc(text)}</div>`;
}

// ---------- fundo ----------
function mixHex(a, b, u) {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) => Math.round(lerp(v, pb[i], clamp(u))).toString(16).padStart(2, '0')).join('');
}
// warm: 0 = creme frio/acinzentado (dor), 1 = creme quente dourado (alívio)
function background(warm, opt = {}) {
  const top = mixHex(mixHex('#e7e6e1', CREAM, opt.cream ?? 0), '#f1dfb7', warm), bot = mixHex(mixHex('#d9dde0', '#ebe2d2', opt.cream ?? 0), '#d9b675', warm);
  let s = `<defs><linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient>
  <radialGradient id="glowG"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".5" stop-color="#f3cf7a" stop-opacity=".45"/><stop offset="1" stop-color="#f3cf7a" stop-opacity="0"/></radialGradient>
  <linearGradient id="mirrorG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfd3d6"/><stop offset=".35" stop-color="#f6f2e7"/><stop offset=".55" stop-color="#b9b39f"/><stop offset=".8" stop-color="#e9d9a8"/><stop offset="1" stop-color="#a48a55"/></linearGradient>
  <radialGradient id="sunG"><stop offset="0" stop-color="#fff3cf" stop-opacity=".9"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient></defs>`;
  s += `<rect width="${W}" height="${H}" fill="url(#bgG)"/>`;
  if (warm > .02) { // raios de sol girando no alívio
    let r = ''; const n = 16, a0 = (opt.t || 0) * 6;
    for (let i = 0; i < n; i++) { const a = (i / n) * 360 + a0; r += `<path d="M0 0 L${f1(Math.cos(a * Math.PI / 180) * 1600)} ${f1(Math.sin(a * Math.PI / 180) * 1600)} L${f1(Math.cos((a + 9) * Math.PI / 180) * 1600)} ${f1(Math.sin((a + 9) * Math.PI / 180) * 1600)}Z" fill="#fff6dc"/>`; }
    s += `<g transform="translate(${opt.cx ?? 540} ${opt.cy ?? 900})" opacity="${f1(warm * .35 * 100) / 100}">${r}</g>`;
  }
  return s;
}
// noite de festa
function nightBg(t, k = 1) {
  let s = `<rect width="${W}" height="${H}" fill="#241a14"/><rect width="${W}" height="${H}" fill="url(#nightG)"/>`;
  s += `<defs><radialGradient id="nightG" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#7a5528" stop-opacity=".9"/><stop offset="1" stop-color="#241a14" stop-opacity="0"/></radialGradient></defs>`;
  // varal de luzes
  for (let row = 0; row < 2; row++) {
    const y0 = 560 + row * 120; s += `<path d="M-20 ${y0} Q540 ${y0 + 110} 1100 ${y0}" stroke="#4a3a2a" stroke-width="4" fill="none"/>`;
    for (let i = 0; i < 12; i++) { const u = i / 11, x = lerp(-20, 1100, u), y = y0 + 110 * 4 * u * (1 - u) * .5 + 8; const b = .6 + .4 * Math.sin(t * 4 + i * 1.7 + row); s += `<circle cx="${x}" cy="${y}" r="26" fill="url(#glowG)" opacity="${b}"/><circle cx="${x}" cy="${y}" r="9" fill="#ffe7a3"/>`; }
  }
  return s;
}

// ---------- tela final (comum aos 3) ----------
// opt.ad: troca "link na bio" por seta "TOQUE EM ENVIAR MENSAGEM"
function endCard(t, t0, opt = {}) {
  const d = t - t0; if (d < 0) return { svg: '', html: '' };
  let svg = background(1, { t, cy: 820, cream: 1 });
  const k = ez('outBack')(seg(d, 0, .45));
  // cartão escuro com o logo
  svg += G(`translate(0 ${f1(lerp(-500, 0, ez('outC')(seg(d, 0, .4))))})`, rr(140, 250, 800, 500, 40, INK, 7) + `<rect x="160" y="270" width="760" height="460" rx="28" fill="none" stroke="${GOLD}" stroke-width="3"/>`);
  svg += `<image href="${LOGO}" x="${f1(540 - 220)}" y="${f1(290 + lerp(-500, 0, ez('outC')(seg(d, 0, .4))))}" width="440" height="382" preserveAspectRatio="xMidYMid meet"/>`;
  // botão
  const press = d > 1.05 && d < 1.45 ? Math.sin(seg(d, 1.05, 1.45) * Math.PI) : 0;
  const bk = ez('outBack')(seg(d, .3, .7));
  let btn = rr(-400, -14 + 18, 800, 150, 75, GOLD_D, 7) + G(`translate(0 ${f1(press * 16)})`, rr(-400, -14, 800, 150, 75, GOLD, 7) + txt(0, 78, 'SOLICITE SEU ORÇAMENTO', 50, { serif: 1, w: 700, ls: 1.5 }));
  if (d > 1.15) { const rk = seg(d, 1.15, 1.8); btn += `<circle cx="${opt.tapX || 358}" cy="60" r="${f1(40 + rk * 260)}" fill="none" stroke="#fff" stroke-width="${f1(10 * (1 - rk))}" opacity="${f1(1 - rk)}"/>`; }
  svg += G(`translate(540 ${f1(900)}) scale(${bk.toFixed(3)})`, btn);
  // linha do WhatsApp
  const wk = ez('outBack')(seg(d, .55, .9));
  svg += G(`translate(540 1170) scale(${wk.toFixed(3)})`, chatIcon(-370, -16, 1.1) + txt(50, 8, '(48) 99960-2898', 74, { w: 800 }) + txt(50, 58, 'WhatsApp', 32, { w: 600, fill: '#5b4a30' }));
  const pk = ez('outBack')(seg(d, .75, 1.1));
  svg += G(`translate(540 1300) scale(${pk.toFixed(3)})`, rr(-370, -42, 740, 84, 42, '#fff8e6', 5) + txt(0, 14, '+500 eventos em SC · 5,0 no Google ★', 36, { w: 800 }));
  const lk = seg(d, .95, 1.25);
  if (opt.ad) {
    const bob = Math.sin(d * 7) * 10;
    svg += `<g opacity="${lk}">${txt(540, 1410, 'TOQUE EM ENVIAR MENSAGEM', 42, { w: 900, ls: 2 })}<path d="M540 ${1440 + bob} l0 46 m-26 -22 l26 26 l26 -26" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  } else svg += `<g opacity="${lk}">${txt(540, 1410, '@whdrinks · link na bio', 44, { w: 800 })}</g>`;
  svg += `<g opacity="${seg(d, 1, 1.3)}">${txt(540, opt.ad ? 1540 : 1480, 'Beba com moderação.', 30, { w: 600, fill: '#4a3d2a' })}</g>`;
  // dedo da Org tocando o botão
  if (d < 2.4) {
    const hx = key(d, [[.5, 1500], [1.0, 1052, 'outC'], [1.6, 1052], [2.2, 1600, 'inC']]);
    svg += handPoint(hx, 960, 1.1, -90, 0) ;
  }
  return { svg: `<svg x="0" y="0" width="${W}" height="${H}" overflow="hidden">${svg}</svg>`, html: '' };
}

// ---------- utilitário de cena com deslize ----------
// devolve deslocamento X da cena: entra da direita em [a-d, a], sai para a esquerda em [b, b+d]
function slide(t, a, b, d = .4) {
  if (t < a - d || t > b + d) return null;
  if (t < a) return lerp(W, 0, ez('io')(seg(t, a - d, a)));
  if (t > b) return lerp(0, -W, ez('io')(seg(t, b, b + d)));
  return 0;
}
let LOGO = 'logo.png';
