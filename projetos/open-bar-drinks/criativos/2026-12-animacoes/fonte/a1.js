// ANIM-1 · "Os 3 orçamentos" (gancho A: envelopes caindo · gancho B: pilha de papéis)
// Roteiro: copy/2026-12-10-animacao-roteiros-v3.md (Roteiro 1)
'use strict';
const GB = VAR.g === 'B';
const TEND = 34.8; // começa a tela final
const DROPS = [.12, .42, .72];

function mesa(t) { // mesa vista de frente
  return rr(-30, 1250, 1140, 60, 10, '#a8764f', 7) + rr(10, 1300, 1060, 330, 0, '#8a5d3d', 7) + line(10, 1340, 1070, 1340, 4, '#6e4a2f');
}
// envelope 3 no canto (loop aberto), visível de 3.6 s até a virada
function cornerEnv(t) {
  if (t < 3.55 || t > 21.1) return '';
  const strong = t > 19 ? 1 : 0;
  const pul = 1 + (strong ? .16 : .06) * Math.sin(t * (strong ? 11 : 5));
  const g = .55 + .35 * Math.sin(t * 4) + strong * .4;
  return G(tr(962, 560, .42 * pul * (1 + strong * .25), 6 + Math.sin(t * 3) * 4), envelope({ gold: true, label: 'ORÇAMENTO 3', glow: g })) + sparkles(t, 962, 560, 110, strong ? 6 : 3, 4);
}

function sceneMesa(t, ox) { // 0 a 5.6 s
  let s = '';
  // Org atrás da mesa
  let look = [0, -1], mouth = 'o', brow = 0, browR = 0, handR = null, hop = 0;
  for (const d of DROPS) { if (!GB && t > d) hop += 18 * Math.exp(-(t - d) * 12) * Math.sin((t - d) * 30); }
  if (GB && t < 2.4) { look = [.6, -.4]; mouth = 'onda'; brow = 1; }
  if (t > 1.2) { look = [1, .4]; mouth = 'reta'; }
  if (t > 1.7) { mouth = 'sorriso'; browR = .3; }
  const reach = key(t, [[1.75, 0], [2.3, 1, 'io'], [2.38, 1], [2.6, 0, 'outC']]);
  handR = [lerp(92, 290, reach), lerp(-165, -230, reach)];
  if (t > 2.38) { mouth = 'ue'; browR = 1.2; brow = -.3; look = [1, .2]; }
  if (t > 3.2) { look = [.2, -.3]; mouth = 'o'; browR = 0; brow = 0; }
  s += org({ x: 540, y: 1470 - hop, s: 1, t, look, mouth, brow, browR, handR, bendR: 1, seed: 2 });
  s += mesa(t);
  // envelopes
  const xs = [260, 540, 820];
  for (let i = 0; i < 3; i++) {
    let x = xs[i], y = 1300, sc = 1, rot = [-6, 2, 5][i], open = 0;
    let d = drop(t, GB ? 2.45 + i * .12 : DROPS[i], -300, 1300, GB ? .2 : .32);
    if (!d.vis) continue;
    y = d.y; let sx = d.sx, sy = d.sy;
    if (i === 2) {
      if (t > 1.4 && t < 3) rot += Math.sin(t * 55) * 5 * seg(t, 1.4, 1.6);
      if (t > 2.3 && t < 2.6) { const u = seg(t, 2.3, 2.6); y -= Math.sin(u * Math.PI) * 60; rot -= Math.sin(u * Math.PI) * 18; open = Math.sin(u * Math.PI) * .8; }
      if (t >= 3.0) { const u = ez('io')(seg(t, 3.0, 3.6)); x = lerp(820, 540 + (962 - ox - 540) / 1.2, u); y = lerp(1300, 1300 - (1300 - 560) / 1.2, u) - Math.sin(u * Math.PI) * 220; sc = lerp(1, .42 / 1.2, u); rot = lerp(rot, 6, u); }
      if (t >= 3.6) continue;
      const glow = .4 + .4 * Math.sin(t * 6);
      s += G(tr(x, y, sc, rot, sx, sy), envelope({ gold: true, w: 270, h: 180, label: 'ORÇAMENTO 3', glow: t > 1.3 ? glow : 0 }));
      if (t > 1.3 && t < 3) s += sparkles(t, x, y, 150, 4, 9);
      continue;
    }
    if (i === 0 && t > 3.3) { const u = ez('io')(seg(t, 3.3, 3.85)); x = lerp(250, 540, u); y = lerp(1300, 1020, u); sc = lerp(1, 1.5, u); rot = lerp(rot, 0, u); open = seg(t, 3.9, 4.15); }
    if (i === 1 && t > 3.3) { const u = ez('inC')(seg(t, 3.3, 3.7)); y = lerp(1300, 2300, u); rot += u * 40; }
    if (i === 0 && t > 4.15) { // papel sai do envelope
      const u = ez('outBack')(seg(t, 4.15, 4.6));
      s += G(tr(540, lerp(1050, 900, u), lerp(.4, 1.0, u)), sheet({ title: 'ORÇAMENTO 1', items: ['BALCÃO', 'TAÇAS DE VIDRO', 'GELO', 'BEBIDA'], hi: t > 5 ? 0 : -1 }));
      if (t > 4.6) { y = lerp(1020, 1900, ez('inC')(seg(t, 4.6, 4.9))); }
    }
    if (y < 1850) s += G(tr(x, y, sc, rot, sx, sy), envelope({ w: 270, h: 180, label: 'ORÇAMENTO ' + (i + 1), open }));
  }
  if (t > 4.15 && t < 5.7) { // re-desenha o papel por cima do envelope
    const u = ez('outBack')(seg(t, 4.15, 4.6));
    s += G(tr(540, lerp(1050, 900, u), lerp(.4, 1.0, u)), sheet({ title: 'ORÇAMENTO 1', items: ['BALCÃO', 'TAÇAS DE VIDRO', 'GELO', 'BEBIDA'], hi: t > 5 ? 0 : -1 }));
    const k = stampK(t, 5.2); if (k.o) s += G(tr(480, 762, k.s * .9, 0), stamp('NÃO INCLUSO', RED, { op: .93 * k.o }));
  }
  // gancho B: pilha gigante de papéis; só a cabeça e as pernas da Org aparecem
  if (GB && t < 2.45) {
    const col = ez('inC')(seg(t, 2.25, 2.45));
    const paper = (i, yy) => { const wob = Math.sin(t * 3.2 + i * .7) * (3 + Math.abs(yy - 1100) * .02); return G(tr(540 + wob + (rnd(i) - .5) * 50 + col * (rnd(i + 9) - .5) * 900, yy + col * (200 + rnd(i) * 500), 1, (rnd(i + 3) - .5) * 10 + col * (rnd(i) - .5) * 120), rr(-230, -24, 460, 48, 8, i % 3 ? PAPER : '#ece7dd', 5) + line(-170, 0, 60 - rnd(i) * 90, 0, 4, '#cfc6b6')); };
    let p = '';
    for (let k = 0; k < 3; k++) p += paper(k, 1150 - k * 44);
    for (let k = 0; k < 6; k++) p += paper(10 + k, 872 - k * 44);
    s = mesa(t) + org({ x: 540, y: 1300, s: .7, t, look: [Math.sin(t * 2) * .8, -.2], mouth: 'onda', brow: 1, sweat: 1, seed: 3, liftL: Math.max(0, Math.sin(t * 9)) * 14, liftR: Math.max(0, -Math.sin(t * 9)) * 14 }) + p;
  }
  return G(`translate(${f1(ox)} 0) translate(540 1300) scale(1.2) translate(-540 -1300)`, s);
}

function sceneChao(t, ox) { // 5.5 a 12.0 s: chão, balcão fantasma, telefone, chegada do balcão
  let s = rr(-40, 1500, 1160, 500, 0, '#d6d3cc', 0) + line(-40, 1500, 1120, 1500, 7);
  // fase 1: balcão que falta (contorno tracejado gigante)
  if (t < 7.1) {
    const d = drop(t, 6.25, -400, 1500, .3);
    if (d.vis) {
      const o = 1 - seg(t, 6.85, 7.1);
      s += G(tr(690, d.y, 1.5, 0, d.sx, d.sy), `<g opacity="${o}"><rect x="-230" y="-300" width="460" height="300" rx="10" fill="rgba(255,255,255,.35)" stroke="${INK}" stroke-width="6" stroke-dasharray="22 16"/><rect x="-252" y="-334" width="504" height="44" rx="10" fill="none" stroke="${INK}" stroke-width="6" stroke-dasharray="22 16"/>${txt(0, -110, '?', 160, { w: 900, fill: '#9a948a' })}</g>`);
    }
    s += org({ x: 270, y: 1500, s: .58, t, look: t > 6.25 ? [1, -1] : [0, 0], mouth: t > 6.25 ? 'o' : 'reta', brow: t > 6.25 ? 1 : 0, sweat: t > 6.5, seed: 4 });
  } else if (t < 9.5) { // fase 2: ligações + mapa
    const k = ez('outBack')(seg(t, 7.0, 7.4));
    s += G(tr(640, 960, k), mapPins(0, 0, seg(t, 7.3, 9.2), t));
    const calls = clamp(Math.floor((t - 7.15) / .27) + 1, 1, 7);
    const tap = Math.max(0, Math.sin(t * 16)) * 26;
    s += org({ x: 300, y: 1500, s: .82, t, hold: 'phone', handR: [102, -472], bendR: 1, phoneRot: 10, look: [-.5, -.3], mouth: t > 9.15 ? 'triste' : 'reta', brow: 1, liftR: tap, seed: 5, sweat: calls > 4 });
    const bk = pop(t, 7.15, .25), bump = 1 + .2 * Math.exp(-((t - 7.15) % .27) * 14);
    s += G(tr(470, 860, bk * bump), circ(0, 0, 70, RED, 6) + txt(0, 26, String(calls), 76, { w: 900, fill: '#fff' }) + G(tr(-70, -54, .7), circ(0, 0, 40, '#fff', 5) + `<path d="M-16 -18 q-8 6 -4 18 q6 14 22 20 q10 2 14 -6 l-10 -8 q-6 6 -10 2 q-6 -6 -8 -12 q-4 -6 4 -10z" fill="${INK}"/>`));
    if (t > 9.15) s += G(tr(470, 700, pop(t, 9.15, .25)), bubble(0, 0, 'caixa postal…', { size: 34 }));
  } else { // fase 3: 3 dias depois, chega o balcão + copos de plástico
    const cx = lerp(1500, 720, ez('outBack')(seg(t, 10.0, 10.5)));
    const rollRot = (cx - 720) * .6;
    let c = counter({ w: 420, h: 280 });
    c += circ(-150, 14, 18, '#555', 5, `transform="rotate(${rollRot} -150 14)"`) + circ(150, 14, 18, '#555', 5);
    s += G(tr(cx, 1486, 1, Math.sin(Math.max(0, t - 10.6) * 18) * 2 * Math.exp(-(t - 10.6) * 5)), c);
    // caixa de copos de plástico cai em cima
    const bx = drop(t, 10.75, 200, 1160, .28);
    if (bx.vis) s += G(tr(cx - 40, bx.y, 1, -4, bx.sx, bx.sy), rr(-120, -150, 240, 150, 10, '#c9a87c', 6) + line(-120, -110, 120, -110, 4, '#8a6c45') + txt(0, -40, 'COPOS', 34, { w: 900, fill: '#6e5230' }));
    for (let i = 0; i < 3; i++) { const k = pop(t, 10.95 + i * .1, .3); if (k > 0) s += plasticCup(cx - 120 + i * 80 + 60, 1160 - 150 * k - 10, .9 * k, 0, t); }
    const sad = t > 11.25;
    s += org({ x: 260, y: 1500, s: .82, t, look: [1, 0], mouth: sad ? 'triste' : 'reta', brow: sad ? 1.1 : 0, lid: sad ? .7 : 1, handL: [-80, -200], seed: 6 });
    // etiqueta TAÇAS DE VIDRO + carimbo
    const lk = pop(t, 10.9, .3);
    if (lk > 0) s += G(tr(720, 760, lk), rr(-250, -50, 500, 100, 20, PAPER, 6) + coupe(-190, 40, .45) + txt(30, 18, 'TAÇAS DE VIDRO', 44, { w: 800 }));
    const k = stampK(t, 11.25); if (k.o) s += G(tr(720, 770, k.s * .9), stamp('NÃO INCLUSO', RED, { op: .93 * k.o, rot: -8 }));
  }
  return G(`translate(${f1(ox)} 0) translate(540 1560) scale(1.2) translate(-540 -1560)`, s);
}

function sceneGelo(t, ox) { // 12.0 a 19.0 s (mesmo chão; a dor cresce)
  let s = rr(-40, 1500, 1160, 500, 0, '#d6d3cc', 0) + line(-40, 1500, 1120, 1500, 7);
  const orgX = t < 14 ? 300 : t < 16.5 ? 250 : 260;
  // ORÇAMENTO 2: papel entra, carimbo em GELO, papel sai
  if (t < 13.3) {
    const u = ez('outBack')(seg(t, 12.0, 12.4)), uo = ez('inC')(seg(t, 13.0, 13.3));
    s += G(tr(lerp(1400, 600, u) - uo * 1200, 900, .95), sheet({ title: 'ORÇAMENTO 2', items: ['BALCÃO', 'TAÇAS DE VIDRO', 'GELO', 'BEBIDA'], hi: 2 }));
    const k = stampK(t, 12.5); if (k.o) s += G(tr(lerp(1400, 600, u) - uo * 1200 - 50, 945, k.s * .85), stamp('NÃO INCLUSO', RED, { op: .93 * k.o }));
  }
  let orgP = { x: orgX, y: 1500, s: .82, t, seed: 7, look: [0, -1], mouth: 'reta', brow: .5 };
  if (t >= 13.0 && t < 14.3) { // saco de gelo gigante pingando na cabeça
    const d = drop(t, 13.25, -300, 560, .28);
    if (d.vis) s += G(tr(orgX + 40, d.y, 1.25, Math.sin(t * 3) * 3, d.sx, d.sy), iceBag(0, 0, 1));
    for (let i = 0; i < 5; i++) { const ph = ((t - 13.4) * 1.6 + i * .2) % 1; if (t > 13.4) s += drop_(orgX + 10 + (i % 3 - 1) * 50, 790 + ph * 300, 1.4, '#9fd3ea'); }
    orgP = { ...orgP, look: [0, -1], mouth: 'o', brow: 1, sweat: 1, sy: 1 - .04 * Math.max(0, Math.sin(t * 9)) };
  }
  if (t >= 14.0 && t < 16.6) { // freezer vazio, termômetro, copo suando
    const fk = ez('outBack')(seg(t, 14.0, 14.35));
    s += G(tr(770, 1500, fk), freezer(0, 0, 1, pop(t, 14.45, .3)));
    s += thermo(560, 1440, .9 * pop(t, 14.6, .3), tw(t, 14.7, 16.4, .25, .95, 'io'));
    s += rr(380, 1250, 240, 30, 8, '#a8764f', 5) + plasticCup(500, 1250, .9, seg(t, 14.8, 15.2), t) + heatLines(500, 1080, t, seg(t, 15, 15.3));
    orgP = { ...orgP, look: [1, 0], mouth: 'onda', brow: 1, sweat: 1, handR: [96, -300 + Math.sin(t * 22) * 20], bendR: 1 };
  }
  if (t >= 16.5) { // 23h: relógio, garrafa vazia, convidados com "?"
    const ck = ez('outBack')(seg(t, 16.5, 16.8)), ring = t > 16.85 ? Math.exp(-(t - 16.85) * 3) * Math.sin((t - 16.85) * 40) * 7 : 0;
    s += clock(540, 720, 120, lerp(9, 23, ez('io')(seg(t, 16.55, 16.85))), 0, { s: ck, rot: ring });
    s += rr(300, 1250, 480, 30, 8, '#a8764f', 5);
    const bt = tw(t, 17.0, 17.3, 0, 120, 'outBack');
    s += bottle(540, 1250, 170, '#d9a441', -0, 0);
    s += G(tr(540, 1000, 1), '') + bottle(470, 1250, 170, '#7fb07a', 0, 0);
    s += G(tr(640, 1100, 1, bt), bottle(0, 80, 170, '#e8e2cf', 0, 0));
    if (t > 17.35) { const ph = seg(t, 17.35, 17.9); s += drop_(640 + 160 * Math.sin(bt * Math.PI / 180) * 0 + 85, 1100 + ph * 140, 1.6, '#e8b04b'); }
    // etiqueta "bebida: estimativa padrão"
    const lk = pop(t, 17.0, .3);
    if (lk > 0) s += G(tr(540, 960, lk, -3), rr(-300, -46, 600, 92, 16, PAPER, 5) + txt(0, 14, 'bebida: estimativa padrão', 40, { w: 700, fill: '#3b352d' }) + `<rect x="-290" y="-36" width="${580 * seg(t, 17.3, 17.7)}" height="72" rx="10" fill="#ffe27a" opacity=".55"/>`);
    for (let i = 0; i < 3; i++) { const gk = pop(t, 17.6 + i * .12, .3); if (gk > 0) s += guest(840 + (i - 1) * 85, 1500, .7 * gk, i + 1, { face: 'duvida' }) + qmark(840 + (i - 1) * 85, 1240 - Math.sin(t * 5 + i) * 8, gk); }
    orgP = { ...orgP, x: 200, look: [1, -.6], mouth: 'o', brow: 1.2, sweat: 1, mo: 1.2 };
  }
  s += org(orgP);
  return G(`translate(${f1(ox)} 0) translate(540 1560) scale(1.2) translate(-540 -1560)`, s);
}

function sceneDerrete(t, ox) { // 19.0 a 23.0: derretida na cadeira, virada
  let s = rr(-40, 1500, 1160, 500, 0, '#d6d3cc', 0) + line(-40, 1500, 1120, 1500, 7);
  const turn = seg(t, 21.0, 21.6); // a virada
  s += chair(540, 1500, 1.05);
  const stand = ez('outBack')(seg(t, 21.3, 21.8));
  const melt = 1 - stand;
  s += org({ x: 540, y: 1500 - 30 * melt, s: .92, t, legLen: lerp(200, 120, melt), sy: lerp(1, .84, melt), sx: lerp(1, 1.12, melt), headTilt: 12 * melt, lid: lerp(1, .45, melt), mouth: stand > .5 ? 'grande' : 'onda', brow: melt, eyes: stand > .5 ? 'happy' : 'normal', handL: [lerp(-92, -150, melt), lerp(-192, -60, melt) - 300 * stand], handR: [lerp(92, 150, melt), lerp(-192, -60, melt) - 300 * stand], armsUnder: stand > .5, seed: 8 });
  if (t < 21.6) s += cloud(540 - turn * 900, 640 - Math.sin(t * 2) * 10, 1.1, '#8e9399', t, 1);
  // envelope 3 voa do canto ao centro e abre sozinho
  if (t >= 21.0) {
    const u = ez('io')(seg(t, 21.0, 21.5));
    const x = lerp(962, 540, u), y = lerp(640, 900, u) - Math.sin(u * Math.PI) * 120, sc = lerp(.36, 1.35, u);
    const open = seg(t, 21.55, 21.9);
    const fly = ez('inC')(seg(t, 22.6, 23.0));
    s += G(tr(x, y + fly * 1400, sc, lerp(6, 0, u)), envelope({ gold: true, label: 'ORÇAMENTO 3', open, glow: .9 }));
    if (t > 21.55) { const k = ez('outBack')(seg(t, 21.6, 22.1)); s += G(tr(540, 900 - 140 * k + fly * 1400, k * 1.05), rr(-220, -130, 440, 260, 22, INK, 6) + `<image href="${LOGO}" x="-130" y="-120" width="260" height="226"/>`); }
    s += sparkles(t, 540, 860, 330, 8, 11);
  }
  return G(`translate(${f1(ox)} 0)`, s);
}

const ICONS = [
  ['TAÇAS DE', 'VIDRO', (x, y) => coupe(x - 36, y + 70, .75, { drink: '#e8b04b' }) + coupe(x + 40, y + 70, .75, { drink: '#f19a8a' })],
  ['GELO', 'PREMIUM', (x, y) => iceCube(x - 34, y + 20, .8, -8) + iceCube(x + 36, y + 6, .8, 10) + iceCube(x, y - 46, .7, 3)],
  ['BAR ESPELHADO', 'ACESO', (x, y) => G(tr(x, y + 90, .26), mirrorBar({ t: 0, w: 620 }))],
  ['BARTENDERS', '+10 ANOS', (x, y) => G(tr(x, y + 100, .3), org({ x: 0, y: 0, s: 1, mouth: 'sorriso' })) + G(tr(x + 58, y - 62, .9), circ(0, 0, 34, GOLD, 5) + txt(0, 11, '+10', 28, { w: 900 }))],
  ['BARBACKS', '', (x, y) => guest(x - 40, y + 95, .45, 3, { face: 'feliz' }) + guest(x + 40, y + 95, .45, 1, { face: 'feliz' }) + rr(x - 70, y - 40, 140, 26, 8, '#c9a87c', 4)],
  ['MONTA E', 'DESMONTA', (x, y) => rr(x - 60, y - 30, 120, 100, 10, '#c9a87c', 5) + line(x - 60, y + 2, x + 60, y + 2, 4, '#8a6c45') + G(tr(x + 50, y - 50, 1, 35), rr(-10, -50, 20, 100, 8, '#9aa3ab', 4) + circ(0, -56, 20, '#9aa3ab', 4) + rr(-8, -80, 16, 26, 3, '#ece7dd', 0))],
];
function sceneIncluso(t, ox) { // 23.0 a 28.5
  let s = '';
  for (let i = 0; i < 6; i++) {
    const c = i % 3, r = Math.floor(i / 3), x = 200 + c * 340, y = 760 + r * 380, ti = 23.2 + i * .42;
    const k = pop(t, ti - .18, .3), out = ez('inC')(seg(t, 26.0 + i * .04, 26.35 + i * .04));
    if (k <= 0) continue;
    let card = rr(-150, -170, 300, 330, 28, PAPER, 6) + ICONS[i][2](0, -40) + txt(0, 100, ICONS[i][0], 30, { w: 900 }) + (ICONS[i][1] ? txt(0, 136, ICONS[i][1], 30, { w: 900 }) : '');
    const st = stampK(t, ti); if (st.o) card += G(tr(70, -130, st.s * .55, 14), stamp('INCLUSO', GOLD_D, { op: .95, bg: 'rgba(255,248,230,.85)' }));
    s += G(tr(x, y - out * 1400, k, (rnd(i) - .5) * 6), card);
  }
  // selo: bebida calculada
  if (t > 26.0) {
    const u = ez('outBack')(seg(t, 26.05, 26.8));
    s += seal(540, 1000, 1.25 * u, lerp(-200, 0, ez('outC')(seg(t, 26.05, 26.8))), 'CALCULADA PRO', 'SEU EVENTO') + sparkles(t, 540, 1000, 330, 6, 21);
  }
  const straight = seg(t, 23.2, 25.6);
  s += org({ x: 540, y: 1760, s: .62, t, legLen: 200, sy: lerp(.9, 1, straight), headTilt: lerp(8, 0, straight), mouth: t > 25 ? 'grande' : 'sorriso', eyes: t > 26.8 ? 'happy' : 'normal', look: [0, -1], seed: 9, handR: t > 26.8 ? [120, -560] : null, handL: t > 26.8 ? [-120, -560] : null, armsUnder: t > 26.8 });
  return G(`translate(${f1(ox)} 0)`, s);
}

function sceneFesta(t, ox) { // 28.5 a 31.2
  let s = nightBg(t);
  s += rr(-40, 1500, 1160, 500, 0, '#3a2a1e', 0);
  s += G(tr(600, 1560, 1), mirrorBar({ w: 600, h: 300, t, lit: 1 }));
  for (let i = 0; i < 5; i++) s += coupe(380 + i * 110, 1224, .8, { drink: ['#e8b04b', '#f19a8a', '#9fd6a8', '#e8b04b', '#f3d28a'][i], paper: 1 });
  // convidados com balões
  s += guest(900, 1700, .95, 2, { face: 'feliz', rot: Math.sin(t * 6) * 3 }) + guest(1020, 1720, .9, 4, { face: 'feliz', rot: Math.sin(t * 6 + 1) * 3 });
  if (t > 29.0) s += G(tr(330, 760, pop(t, 29.0, .35)), bubble(0, 0, 'QUE BAR É ESSE?', { size: 44, tail: 60 }));
  if (t > 29.5) s += G(tr(700, 890, pop(t, 29.5, .35)), bubble(0, 0, 'QUEM FEZ ESSE BAR?', { size: 44, tail: 150 }));
  const b = Math.abs(Math.sin(t * 6.4)) * 22;
  s += org({ x: 220, y: 1700 - b, s: .78, t, rot: Math.sin(t * 6.4) * 6, handL: [-110 + Math.sin(t * 6.4) * 30, -580], handR: [120, -560 + Math.cos(t * 6.4) * 40], armsUnder: true, mouth: 'grande', eyes: 'happy', liftL: Math.max(0, Math.sin(t * 6.4)) * 40, liftR: Math.max(0, -Math.sin(t * 6.4)) * 40, seed: 10 });
  s += sparkles(t, 540, 800, 500, 7, 31);
  return G(`translate(${f1(ox)} 0)`, s);
}

const MSG = 'Oi! Quero um orçamento 🎉\nMeu evento é dia __,\nem __, para __ pessoas.';
function sceneCTA(t, ox) { // 31.0 a 34.8
  let s = '';
  const ph = ez('io')(seg(t, 31.45, 31.95)); // celular cresce
  // Org segura o envelope, que vira celular
  const spin = seg(t, 31.1, 31.4);
  if (ph < 1) {
    s += org({ x: 360, y: 1640, s: 1.05 * (1 - ph * .2), t, hold: spin < .5 ? 'envelope' : 'phone', handR: [130, -360], bendR: -1, mouth: 'sorriso', look: [1, -.3], seed: 11, phoneRot: -6 });
    if (spin > 0 && spin < 1) s += star4(500, 1120, 80 * Math.sin(spin * Math.PI), '#fff8dc', 4);
  }
  if (ph > 0) {
    const n = [...MSG].length, typed = Math.floor(n * seg(t, 31.95, 32.55));
    const sent = t > 32.85, tick = t > 33.1 ? 2 : sent ? 1 : 0;
    const msgs = [];
    if (sent) msgs.push({ from: 'me', text: MSG, ticks: tick, k: seg(t, 32.85, 33.05) });
    if (t > 33.2 && t < 33.75) msgs.push({ from: 'wh', text: '• • •', k: seg(t, 33.2, 33.35) });
    if (t > 33.75) msgs.push({ from: 'wh', text: 'Oi! Já vou montar o\nseu orçamento 🙂', k: seg(t, 33.75, 33.95) });
    let inner = chatScreen({ t, msgs, typing: sent ? '' : [...MSG].slice(0, typed).join(''), sendPress: on(t, 32.75, 32.9) ? 1 : 0, status: t > 33.2 && t < 33.75 ? 'digitando…' : 'online' });
    s += phone(540, lerp(1300, 1010, ph), lerp(.3, .96, ph), inner, { id: 1 });
    // polegar
    const hx = key(t, [[32.3, 1100], [32.7, 722, 'outC'], [32.95, 722], [33.3, 1150, 'inC']]), hy = key(t, [[32.3, 2100], [32.7, 1645, 'outC'], [32.95, 1645], [33.3, 2150, 'inC']]);
    if (t > 32.3 && t < 33.3) s += handPoint(hx, hy, 1, -20, on(t, 32.72, 32.92) ? 1 : 0);
  }
  return G(`translate(${f1(ox)} 0)`, s);
}

const ANIM = {
  dur: 38.0,
  frame(t) {
    let svg = '', html = '';
    // fundo: frio na dor, aquece na virada (21 s)
    const warm = t < 21 ? 0 : tw(t, 21.2, 22.2, 0, 1);
    const gray = t > 19 && t < 21.4 ? 1 : 0;
    svg += background(warm, { t, cream: t < 3.5 ? .8 : t < 19 ? .45 : 0, cx: 540, cy: 900 });
    if (gray && t < 21.4) svg += `<rect width="1080" height="1920" fill="#5d6670" opacity="${f1(.22 * seg(t, 19, 19.5) * (1 - seg(t, 21, 21.4)) * 100) / 100}"/>`;
    const hits = [...(GB ? [2.45, 2.57, 2.69] : DROPS), 5.2, [6.25, 34], 10.6, 10.75, 11.25, 12.5, 13.25, 16.85, 21.55, ...[0, 1, 2, 3, 4, 5].map(i => [23.2 + i * .42, 12])];
    const [sx, sy] = shake(t, hits, 20);
    let st = '';
    let o;
    if ((o = slide(t, 0, 5.55, .45)) !== null) st += sceneMesa(t, o);
    if ((o = slide(t, 6.0, 11.6, .45)) !== null) st += sceneChao(t, o);
    if ((o = slide(t, 12.05, 18.75, .45)) !== null) st += sceneGelo(t, o);
    if ((o = slide(t, 19.2, 22.65, .45)) !== null) st += sceneDerrete(t, o);
    if ((o = slide(t, 23.1, 28.5, .45)) !== null) st += sceneIncluso(t, o);
    if ((o = slide(t, 28.95, 30.55, .45)) !== null) st += sceneFesta(t, o);
    if (t >= 30.6 && t < TEND + .01) st += G(`translate(0 0)`, (t < 31 ? '' : '') + sceneCTA(t, t < 31.0 ? lerp(W, 0, ez('io')(seg(t, 30.6, 31.0))) : 0));
    // cartela preta "3 DIAS DEPOIS"
    svg += G(`translate(${f1(sx)} ${f1(sy)})`, st + cornerEnv(t));
    if (t > 9.35 && t < 10.35) {
      const a = ez('io')(seg(t, 9.35, 9.6)), b = ez('io')(seg(t, 9.85, 10.1));
      svg += `<rect x="${f1(lerp(-1100, 0, a) + b * 1100)}" y="0" width="1080" height="1920" fill="${INK}"/>`;
      svg += G(`translate(${f1(lerp(-1100, 0, a) + b * 1100)} 0)`, txt(540, 1000, '3 DIAS DEPOIS', 104, { serif: 1, w: 700, fill: '#fff' }));
    }
    if (t >= TEND) { const ec = endCard(t, TEND, { ad: VAR.ad, tapX: 0 }); const k = ez('io')(seg(t, TEND, TEND + .4)); svg += G(`translate(${f1((1 - k) * W)} 0)`, ec.svg); }
    // títulos
    if (GB) html += title(t, 0, 2.95, 'Se você tá com *3 orçamentos abertos agora…', { size: 82 });
    else html += title(t, 0, 2.95, '3 orçamentos que *quem organiza evento já recebeu', { size: 80 });
    html += title(t, 3.05, 5.15, 'O 3º é *diferente 👀', { size: 92 });
    html += title(t, 5.2, 7.1, 'Orçamento 1: *sem balcão', { size: 84 });
    html += title(t, 7.15, 9.35, '7 ligações *depois…', { size: 88 });
    html += chip(t, 10.05, 11.55, '3 DIAS DEPOIS', 70, 540);
    html += title(t, 10.05, 12.0, '…e o copo é *de plástico.', { size: 84 });
    html += title(t, 12.1, 14.05, 'Orçamento 2: *sem gelo', { size: 84 });
    html += title(t, 14.1, 16.45, 'Drink *quente? 😬', { size: 96 });
    html += title(t, 16.5, 18.95, '23h. A bebida *acabou.', { size: 88 });
    html += title(t, 19.0, 21.0, 'Agora sim: *o\u00a03º.', { size: 96, style: 'cold' });
    html += title(t, 21.1, 23.0, 'Orçamento 3: *WH Drinks', { size: 84, style: 'dark' });
    html += title(t, 23.05, 26.0, 'Tudo que o bar precisa. *Já vem dentro.', { size: 74, style: 'dark' });
    html += title(t, 26.05, 28.5, 'Bebida calculada *pro seu evento.', { size: 78, style: 'dark', sub: 'Melhor sobrar do que faltar.', subSize: 46 });
    html += title(t, 28.55, 30.95, 'E você? *Só curte a festa.', { size: 84, style: 'gold' });
    html += title(t, 31.05, TEND - .1, 'Seu 3º orçamento está *a 1 mensagem.', { size: 62, y: 120, style: 'dark' });
    return { svg, html, grain: .10 };
  },
  cues() {
    const c = [];
    const A = (t, n, g = 1, p = 1) => c.push([t, n, g, p]);
    if (GB) { A(.0, 'paperpile', .7); A(2.45, 'tum', .8, 1.2); A(2.57, 'tum', .8, 1.1); A(2.69, 'tum', 1, 1); }
    else { A(.25, 'tum', 1, 1.15); A(.55, 'tum', 1, 1.05); A(.85, 'tum', 1.1, .95); }
    A(1.45, 'shimmer', .5); A(2.36, 'plic', .9); A(2.45, 'boing', .6); A(3.05, 'whoosh', .45); A(3.9, 'paper', .7); A(4.2, 'paper', .6);
    A(5.2, 'tum', 1.1, .9); A(5.55, 'whoosh', .4); A(6.25, 'tum', 1.2, .7);
    for (let i = 0; i < 7; i++) A(7.15 + i * .27, 'ring', .55, 1 + i * .02);
    A(9.15, 'voicemail', .35); A(9.35, 'whoosh', .6); A(10.05, 'whoosh', .4); A(10.0, 'roll', .7); A(10.6, 'thud', .8); A(10.75, 'plof', .9);
    for (let i = 0; i < 3; i++) A(10.95 + i * .1, 'pop', .6, 1 + i * .15);
    A(11.25, 'tum', 1.1, .9); A(11.6, 'sadtrombone', .5);
    A(12.0, 'paper', .6); A(12.5, 'tum', 1.1, .9); A(13.0, 'whoosh', .5); A(13.25, 'thud', .9);
    for (let i = 0; i < 4; i++) A(13.45 + i * .23, 'drip', .5, 1 + (i % 2) * .2);
    A(14.0, 'click', .5); A(14.45, 'buzz', .55); A(14.3, 'hum', .22);
    A(16.85, 'bell', .9); A(17.35, 'drip', .9, .7); A(17.6, 'pop', .4); A(17.75, 'hmm', .5);
    A(19.05, 'sigh', .9);
    A(21.0, 'whoosh', .8); A(21.55, 'magic', .8); A(21.6, 'shimmer', .7);
    for (let i = 0; i < 6; i++) A(23.2 + i * .42, 'goldtum', .9, 1 + [0, .12, .25, .12, 0, .33][i]);
    A(26.05, 'whoosh', .5); A(26.8, 'ding', .8);
    A(28.5, 'whoosh', .5); A(29.0, 'pop', .5); A(29.5, 'pop', .5, 1.2);
    A(31.15, 'shimmer', .6); A(31.45, 'whoosh', .4); A(31.95, 'typing', .6); A(32.8, 'click', .7); A(32.9, 'plim', .9); A(33.75, 'plim', .9, 1.12);
    A(TEND, 'whoosh', .5); A(TEND + 1.12, 'click', .9); A(TEND + 1.15, 'final', 1);
    return c;
  },
  music: [['tense', 0, 19.15], ['drone', 19.4, 21.05], ['jazz', 21.05, 38.0], ['party', 28.5, 31.0]],
};
