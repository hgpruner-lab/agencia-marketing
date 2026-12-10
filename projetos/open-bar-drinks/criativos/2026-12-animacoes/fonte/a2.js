// ANIM-2 · "Rebobina" (gancho A: festa congelada com placar · gancho B: 3h no estacionamento)
// Roteiro: copy/2026-12-10-animacao-roteiros-v3.md (Roteiro 2)
'use strict';
const GB = VAR.g === 'B';
const TEND = 36.0;
const ZOOM = s => G('translate(540 1560) scale(1.15) translate(-540 -1560)', s);
const FLOOR = 1560;
// horas de cada erro (metade ruim) e de cada acerto (metade boa)
const BAD = [[3.0, 19], [5.5, 21], [8.0, 23], [10.5, 24.5], [13.0, 27]];
const GOOD = [[23.5, 19], [25.5, 21], [27.5, 23], [29.5, 24.5], [31.5, 27]];
function hourAt(t, list) { let h = list[0][1]; for (const [a, hh] of list) if (t >= a) h = hh; return h; }
function hourSmooth(t, list) { // ponteiro gira até a nova hora
  let h = list[0][1];
  for (let i = 1; i < list.length; i++) { const [a, hh] = list[i]; if (t >= a) h = lerp(list[i - 1][1], hh, ez('io')(seg(t, a, a + .5))); }
  return h;
}

function scoreboard(t, good, n, x = 790, y = 600, shakeK = 0) {
  const lab = good ? 'ACERTOS' : 'ERROS', slots = good ? 5 : 4;
  let g = rr(-250, -58, 500, 116, 30, good ? INK : PAPER, 6);
  g += txt(-226, 14, lab, 38, { w: 900, anchor: 'start', fill: good ? GOLD_L : INK, ls: 2 });
  for (let i = 0; i < slots; i++) {
    const cx = (good ? 12 : 30) + i * (good ? 48 : 56), filled = i < n;
    if (good) g += filled ? G(tr(cx, 0, .52), checkBadge(0, 0, 1, GOLD)) : circ(cx, 0, 20, 'none', 4, `stroke="${GOLD_D}"`);
    else g += filled ? G(tr(cx, 0, .55), xBadge(0, 0, 1)) : circ(cx, 0, 22, 'none', 4, 'stroke-dasharray="6 6"');
  }
  if (!good) g += txt(214, 14, `${n}/4`, 34, { w: 900, fill: n >= 4 ? RED : INK });
  const sh = shakeK ? Math.sin(t * 70) * 8 * shakeK : 0;
  return G(tr(x + sh, y, 1, sh * .3), g);
}
function osd(t, text) { // texto de vídeo caseiro no canto (estilo fita)
  return `<g opacity="${.85 + .15 * Math.sin(t * 20)}">${txt(64, 620, text, 40, { w: 900, anchor: 'start', fill: '#fff', ls: 3, extra: `stroke="${INK}" stroke-width="10" paint-order="stroke"` })}</g>`;
}
function bartender(x, y, s, i, t, arms = 2) { // bartender (adulto) com gravata borboleta
  let g = '';
  for (let k = 0; k < arms; k++) { // braços extras (o "polvo" de um bartender sozinho)
    const a = -115 + k * (230 / Math.max(1, arms - 1)) + Math.sin(t * 14 + k) * 22, r = Math.PI * a / 180;
    if (arms > 2) g += limb([[0, -150], [Math.sin(r) * 80, -150 - Math.cos(r) * 80], [Math.sin(r) * 140, -150 - Math.cos(r) * 150]], 22, '#f4f1ea') + circ(Math.sin(r) * 140, -150 - Math.cos(r) * 150, 16, ['#e9bf98', '#c68e64'][i % 2], 4);
  }
  g += guest(0, 0, 1, i, { face: arms > 2 ? 'duvida' : 'feliz' }).replace(/^<g transform="[^"]*">/, '<g>');
  g += P('M-24 -186 L0 -176 L24 -186 L24 -164 L0 -174 L-24 -164 Z', INK, 3);
  return G(tr(x, y, s), g);
}

// ---------- a festa (cenário fixo); good = versão WH ----------
function party(t, good, hour, opt = {}) {
  let s = '';
  // parede e chão
  s += rr(-40, FLOOR, 1160, 500, 0, good ? '#c9a676' : '#cfcdc7', 0) + line(-40, FLOOR, 1120, FLOOR, 7);
  const bx = 620;
  if (!good) {
    s += G(tr(bx, FLOOR, 1), counter({ w: 470, h: 290 }));
    const top = FLOOR - 290 - 34;
    if (hour < 20) { for (let i = 0; i < 4; i++) s += plasticCup(bx - 160 + 0, top - i * 22, .8, 0, t); for (let i = 0; i < 3; i++) s += plasticCup(bx - 30 + i * 80, top, .8, 0, t); }
    if (hour >= 20.5 && hour < 22) { // gelo virou água
      for (let i = 0; i < 3; i++) s += plasticCup(bx - 120 + i * 90, top, .8, 1, t);
      s += rr(bx + 120, top - 120, 120, 120, 14, '#b8c2c8', 6) + `<rect x="${bx + 126}" y="${top - 70}" width="108" height="64" fill="#9fd3ea" opacity=".8"/>` + txt(bx + 180, top - 130, 'GELO', 26, { w: 900, fill: '#2f78a6' });
      s += ell(bx + 60, FLOOR + 30, 150 * clamp(opt.pud ?? 1), 22 * clamp(opt.pud ?? 1), '#9fd3ea', 4);
      for (let i = 0; i < 2; i++) { const ph = (t * 1.5 + i * .5) % 1; s += drop_(bx + 180 + i * 40, top + ph * 300, 1.2); }
      s += thermo(bx - 270, FLOOR - 40, .7, opt.therm ?? .9) + heatLines(bx - 30, top - 200, t, 1);
    }
    if (hour >= 22.5 && hour < 24) { // 1 bartender sozinho, fila até a pista
      s = s.replace(G(tr(bx, FLOOR, 1), counter({ w: 470, h: 290 })), '');
      s += bartender(bx, FLOOR - 235, 1.0, 2, t, 6);
      s += G(tr(bx, FLOOR, 1), counter({ w: 470, h: 290 }));
      for (let i = 5; i >= 0; i--) { // fila: 3 na frente, 3 atrás (perspectiva), batendo o pé
        const back = i >= 3, k = i % 3, tap = Math.max(0, Math.sin(t * 12 + i)) * 10;
        s += guest(back ? 900 + k * 75 : 860 + k * 95, (back ? FLOOR - 30 : FLOOR + 50) - tap, back ? .5 : .68, i, { face: 'duvida' });
      }
    }
    if (hour >= 24 && hour < 26) { // a bebida acabou
      s += bottle(bx - 140, top, 150, '#d9a441', 0, 0) + bottle(bx - 60, top, 150, '#7fb07a', 0, 0);
      const tip = opt.tip ?? 1; s += G(tr(bx + 80, top - 20, 1, 100 * tip), bottle(0, 70, 150, '#e8e2cf', 0, 0));
      const ph = (t * 1.2) % 1; s += drop_(bx + 150, top + ph * 220, 1.4, '#e8b04b');
      for (let i = 0; i < 2; i++) s += guest(880 + i * 110, FLOOR + 40, .75, i + 1, { face: 'duvida' }) + qmark(900 + i * 120, FLOOR - 260 - Math.sin(t * 5 + i) * 8, 1);
    }
    if (hour < 22.5 || hour >= 26) for (let i = 0; i < (hour < 22.5 ? 2 : 0); i++) s += guest(880 + i * 110, FLOOR + 40, .75, i + 3, { face: hour < 20 ? 'neutro' : 'duvida' });
  } else {
    const lit = opt.lit ?? 1;
    s += G(tr(bx, FLOOR, 1), mirrorBar({ w: 560, h: 290, t, lit, bottlesFull: 1 }));
    const top = FLOOR - 290 - 36;
    if (hour < 20) for (let i = 0; i < 5; i++) s += coupe(bx - 200 + i * 100, top, .75 * pop(t, (opt.t0 || 0) + .25 + i * .08, .3), { drink: ['#e8b04b', '#f19a8a', '#9fd6a8', '#e8b04b', '#f3d28a'][i], paper: 1 });
    if (hour >= 20.5 && hour < 22) { s += rr(bx - 110, top - 110, 220, 110, 18, '#d9dde0', 6) + rr(bx - 110, top - 120, 220, 26, 10, '#eef1f2', 5); for (let i = 0; i < 5; i++) s += iceCube(bx - 80 + i * 40, top - 120 - (i % 2) * 30, .55, i * 9); s += sparkles(t, bx, top - 140, 150, 6, 5, '#fff'); }
    if (hour >= 22.5 && hour < 24) { for (let i = 0; i < 3; i++) { const bob = Math.sin(t * 9 + i * 2) * 10; s += bartender(bx - 170 + i * 170, top + 10 + bob, .55, i + 1, t, 2); } s += G(tr(900, FLOOR + 60 + Math.sin(t * 8) * 6, .6), guest(0, 0, 1, 4, { face: 'feliz' }) + rr(-90, -260, 180, 26, 8, '#c9a87c', 4)); }
    if (hour >= 24 && hour < 26) s += sparkles(t, bx, FLOOR - 640, 260, 7, 8);
    if (hour < 22.5 || (hour >= 24 && hour < 26)) for (let i = 0; i < 2; i++) { const b = Math.abs(Math.sin(t * 6.4 + i)) * 14; s += guest(880 + i * 110, FLOOR + 40 - b, .75, i + 3, { face: 'feliz', rot: Math.sin(t * 6.4 + i) * 4 }); }
    if (hour >= 26) { // a equipe desmonta; a Org vai embora pela porta
      s = s.replace(G(tr(bx, FLOOR, 1), mirrorBar({ w: 560, h: 290, t, lit, bottlesFull: 1 })), '');
      const k = seg(t, (opt.t0 || 0), (opt.t0 || 0) + 1.6);
      s += G(tr(bx + k * 120, FLOOR, 1 - k * .15), mirrorBar({ w: 560, h: 290, t, lit: .6, shelf: false }));
      for (let i = 0; i < 2; i++) s += G(tr(bx - 60 + i * 200 + k * 260, FLOOR - 0, .55), guest(0, 0, 1, i + 1, { face: 'feliz' }) + rr(-80, -230, 160, 120, 10, '#c9a87c', 5));
    }
  }
  return s;
}
function orgParty(t, good, hour, opt = {}) {
  if (!good) {
    if (hour < 20) return org({ x: 220, y: FLOOR, s: .78, t, look: [1, 0], mouth: 'reta', brow: .4, seed: 2 });
    if (hour < 22) return org({ x: 220, y: FLOOR, s: .78, t, look: [1, .3], mouth: 'onda', brow: 1, sweat: 1, handR: [96, -300 + Math.sin(t * 22) * 20], bendR: 1, seed: 2 });
    if (hour < 24) return org({ x: 200, y: FLOOR, s: .78, t, look: [1, 0], mouth: 'o', brow: 1.1, sweat: 1, handL: [-130, -470], handR: [130, -470], seed: 2 });
    return org({ x: 220, y: FLOOR, s: .78, t, look: [.6, -.4], mouth: 'triste', brow: 1.2, lid: .8, seed: 2 });
  }
  const b = Math.abs(Math.sin(t * 6.4)) * 18;
  if (hour < 20) return org({ x: 220, y: FLOOR, s: .78, t, look: [1, -.2], mouth: 'sorriso', seed: 2, handR: [120, -300], bendR: 1 });
  if (hour < 26) return org({ x: 220, y: FLOOR - b, s: .78, t, rot: Math.sin(t * 6.4) * 5, handL: [-110 + Math.sin(t * 6.4) * 30, -580], handR: [120, -560 + Math.cos(t * 6.4) * 40], armsUnder: true, mouth: 'grande', eyes: 'happy', liftL: Math.max(0, Math.sin(t * 6.4)) * 36, liftR: Math.max(0, -Math.sin(t * 6.4)) * 36, seed: 2 });
  return '';
}
function parkingLot(t, t0) { // 3h: estacionamento escuro, Org descalça carregando caixa
  let s = `<rect width="1080" height="1920" fill="#1c2430"/>` + rr(-40, FLOOR, 1160, 500, 0, '#2b3442', 0) + line(-40, FLOOR, 1120, FLOOR, 7, '#0e1218');
  for (let i = 0; i < 4; i++) s += line(80 + i * 280, FLOOR + 40, 40 + i * 280, FLOOR + 300, 10, '#e9e4d6', 'opacity=".5"');
  s += `<rect x="830" y="560" width="16" height="1000" fill="#3b4656"/><path d="M838 560 q60 -10 90 30" stroke="#3b4656" stroke-width="16" fill="none"/>` + `<ellipse cx="930" cy="610" rx="220" ry="520" fill="#ffe9a8" opacity=".12"/>` + circ(930, 600, 24, '#ffe9a8', 0);
  for (let i = 0; i < 12; i++) s += circ(rnd(i) * 1080, 520 + rnd(i + 5) * 300, 3, '#fff', 0, 'opacity=".6"');
  const walk = (t - t0) * 120, step = Math.sin((t - t0) * 9);
  const x = 300 + walk;
  s += org({ x, y: FLOOR, s: .9, t, look: [.4, .2], mouth: 'onda', brow: 1, lid: .6, sweat: 1, handL: [-80, -330], handR: [80, -330], bendL: -1, bendR: 1, liftL: Math.max(0, step) * 26, liftR: Math.max(0, -step) * 26, seed: 6, barefoot: 1 });
  s += G(tr(x, FLOOR - 250, .9, step * 2), rr(-120, -110, 240, 170, 10, '#c9a87c', 6) + line(-120, -70, 120, -70, 4, '#8a6c45') + bottle(-60, -110, 70, '#d9a441', 0, 0) + bottle(0, -110, 80, '#7fb07a', 0, 0) + plasticCup(60, -112, .4, 0, t));
  return s;
}
function vhs(t, k = 1) { // linhas de tracking e chiado
  let s = '';
  for (let i = 0; i < 5; i++) { const y = ((t * 900 + i * 397) % 2100) - 100; s += `<rect x="0" y="${f1(y)}" width="1080" height="${8 + (i % 3) * 10}" fill="#fff" opacity="${.18 * k}"/>`; }
  for (let i = 0; i < 40; i++) s += `<rect x="${f1(rnd(i + Math.floor(t * 30)) * 1080)}" y="${f1(rnd(i * 3 + Math.floor(t * 30)) * 1920)}" width="${f1(20 + rnd(i) * 60)}" height="3" fill="#fff" opacity="${.35 * k}"/>`;
  return s;
}

function sceneChat(t, t0, t1, opt = {}) { // Org na mesa mandando a mensagem
  let s = rr(-40, 1400, 1160, 600, 0, '#b98a5e', 0) + line(-40, 1400, 1120, 1400, 7);
  const ph = ez('io')(seg(t, t0 + .3, t0 + .7));
  s += calendar(190, 660, .55 * (1 - ph * .0), '30 DIAS', 'ANTES');
  const MSG = 'Oi! Quero um orçamento 🎉\nMeu evento é dia __,\nem __, para __ pessoas.';
  const n = [...MSG].length, typed = Math.floor(n * seg(t, t0 + .75, t0 + 1.35));
  const sent = t > t0 + 1.6, tick = t > t0 + 1.85 ? 2 : sent ? 1 : 0;
  const msgs = [];
  if (sent) msgs.push({ from: 'me', text: MSG, ticks: tick, k: seg(t, t0 + 1.6, t0 + 1.8) });
  if (t > t0 + 2.05 && t < t0 + 2.6) msgs.push({ from: 'wh', text: '• • •', k: seg(t, t0 + 2.05, t0 + 2.2) });
  if (t > t0 + 2.6) msgs.push({ from: 'wh', text: 'Oi! Já vou montar o\nseu orçamento 🙂', k: seg(t, t0 + 2.6, t0 + 2.8) });
  const inner = chatScreen({ t, msgs, typing: sent ? '' : [...MSG].slice(0, typed).join(''), sendPress: on(t, t0 + 1.5, t0 + 1.65) ? 1 : 0, status: t > t0 + 2.05 && t < t0 + 2.6 ? 'digitando…' : 'online' });
  s += org({ x: 250, y: 1700, s: .85, t, look: [1, .3], mouth: sent ? 'sorriso' : 'reta', seed: 4, handR: [170, -330], bendR: -1 });
  s += phone(lerp(700, 640, ph), lerp(1500, 1040, ph), lerp(.25, .88, ph), inner, { id: 2, rot: lerp(-12, 0, ph) });
  const hx = key(t, [[t0 + 1.1, 1100], [t0 + 1.45, 780, 'outC'], [t0 + 1.7, 780], [t0 + 2.0, 1150, 'inC']]), hy = key(t, [[t0 + 1.1, 2100], [t0 + 1.45, 1660, 'outC'], [t0 + 1.7, 1660], [t0 + 2.0, 2150, 'inC']]);
  if (t > t0 + 1.1 && t < t0 + 2.0) s += handPoint(hx, hy, 1, -20, on(t, t0 + 1.5, t0 + 1.65) ? 1 : 0);
  return s;
}

const ANIM = {
  dur: 39.0,
  frame(t) {
    let svg = '', html = '';
    const warm = t < 15.5 ? 0 : t < 21.5 ? tw(t, 16.5, 18.5, 0, .55) : tw(t, 21.5, 22.2, .55, 1);
    let st = '', over = '';
    let shakeHits = [];
    if (t < 15.5) { // metade ruim
      const frozen = !GB && t < 2.7;
      const tv = frozen ? 3.3 : t;
      const hour = t < 13 ? (t < 3 ? 19 : hourSmooth(tv, BAD.slice(0, 4))) : 27;
      if (GB && t < 3) { st += parkingLot(t, -.6); over += clock(150, 800, 80, 3, 0); }
      else if (t >= 13.0) { st += parkingLot(t, 13.0); over += clock(150, 800, 80, 3, 0); }
      else {
        st += background(0, { cream: .3 });
        st += ZOOM(party(tv, false, hour, { pud: seg(tv, 5.6, 6.6), therm: tw(tv, 5.7, 7.5, .3, .95), tip: ez('outBack')(seg(tv, 10.6, 11.0)) }) + orgParty(tv, false, hour));
        over += clock(150, 800, 80, hour % 12, (hour % 1) * 60);
      }
      // placar
      const n = t < 3 ? 0 : t < 5.5 ? 1 : t < 8 ? 2 : t < 10.5 ? 3 : 4;
      const tn = [3.2, 5.7, 8.2, 10.7][n - 1] || 0;
      if (!(GB && t < 3)) {
        const sb = t >= 13 ? 1 : 0;
        if (t < 13) over += scoreboard(t, false, n, 790, 600, t > 10.7 ? 1 : 0);
        else { // placar explode para 5/4?!
          const k = ez('outElastic')(seg(t, 13.3, 14.2));
          over += G(tr(790, 600, lerp(1, 1.15, k), Math.sin(t * 30) * 3), `<g transform="translate(-790 -600)">${scoreboard(t, false, 4, 790, 600)}</g>`) + G(tr(820, 760, k, -8), rr(-170, -56, 340, 112, 24, RED, 6) + txt(0, 22, '5/4?!', 66, { w: 900, fill: '#fff' }));
        }
      }
      if (frozen) { // pausa
        over += `<rect width="1080" height="1920" fill="#3d4652" opacity=".35"/>`;
        const pk = t < 2.3 ? 1 : 0;
        over += G(tr(540, 1060, 1), circ(0, 0, 130, 'rgba(255,255,255,.92)', 7) + (t < 2.35 ? rr(-46, -60, 32, 120, 8, INK, 0) + rr(14, -60, 32, 120, 8, INK, 0) : `<path d="M-36 -62 L62 0 L-36 62 Z" fill="${INK}"/>`));
        over += osd(t, t < 2.35 ? '❚❚ PAUSE' : '▶ PLAY');
        const hx = key(t, [[1.4, 1250], [2.1, 640, 'outC'], [2.45, 640], [2.75, 1300, 'inC']]), hy = key(t, [[1.4, 2000], [2.1, 1215, 'outC'], [2.45, 1215], [2.75, 2100, 'inC']]);
        if (t > 1.4) over += handPoint(hx, hy, 1.1, -20, on(t, 2.3, 2.45) ? 1 : 0);
      } else if (!(GB && t < 3) && t < 13) over += osd(t, '▶ PLAY');
      shakeHits = [3.2, 5.7, 8.2, 10.7, 13.3];
    } else if (t < 18.0) { // REBOBINA: a noite volta para trás
      const tv = clamp(13.0 - (t - 15.5) * 4.4, 3.0, 13.0);
      st += background(0, { cream: .3 });
      if (tv >= 12.9) { st += parkingLot(t, 13); over += clock(150, 800, 80, 3, 0); }
      else { const hour = hourSmooth(tv, BAD.slice(0, 4)); st += ZOOM(party(tv, false, hour, { pud: seg(tv, 5.6, 6.6), therm: tw(tv, 5.7, 7.5, .3, .95), tip: ez('outBack')(seg(tv, 10.6, 11.0)) }) + orgParty(tv, false, hour)); over += clock(150, 800, 80, hour % 12, (hour % 1) * 60); }
      st += `<rect width="1080" height="1920" fill="#c9a25e" opacity="${f1(seg(t, 16.3, 17.9) * .35 * 100) / 100}"/>`;
      over += vhs(t, 1) + osd(t, '◀◀ REW');
      if (t > 17.3) { const k = ez('outBack')(seg(t, 17.3, 17.8)); over += `<rect width="1080" height="1920" fill="${CREAM}" opacity="${f1(seg(t, 17.3, 17.6) * 100) / 100}"/>` + G(tr(540, 1060, k * 1.6, (1 - k) * 30), calendar(0, 0, 1, '30 DIAS', 'ANTES')); }
    } else if (t < 21.5) { // CTA 1: a mensagem 30 dias antes
      st += background(warm, { t, cream: 1 }) + sceneChat(t, 18.0, 21.5);
    } else if (t < TEND + .45) { // metade boa (continua por baixo enquanto a tela final entra) (mesma festa, dourada)
      st += nightBg(t, 1);
      const play = t < 22.2;
      const hour = t < 23.5 ? 19 : hourSmooth(t, GOOD);
      if (t < 33.5) {
        over += clock(150, 800, 80, hour % 12, (hour % 1) * 60, { rim: GOLD_D });
        let pz = party(t, true, hour, { lit: t < 23.5 ? .15 : ez('outC')(seg(t, 23.5, 24.0)), t0: [23.5, 25.5, 27.5, 29.5, 31.5][GOOD.filter(g => t >= g[0]).length - 1] || 21.5 });
        if (hour < 26.5) pz += orgParty(t, true, hour);
        else { // Org dá tchau e sai pela porta
          const k = seg(t, 31.7, 33.4);
          pz += rr(30, FLOOR - 400, 200, 400, 10, '#5b3a26', 6) + `<rect x="${42}" y="${FLOOR - 388}" width="${176}" height="${388}" fill="#ffe7a3" opacity="${.9}"/>` + rr(30, FLOOR - 400, 200 * (1 - k * .0), 400, 10, 'none', 6);
          pz += org({ x: lerp(330, 130, ez('io')(k)), y: FLOOR, s: lerp(.78, .7, k), t, mouth: 'grande', eyes: 'happy', handR: [140, -560 + Math.sin(t * 14) * 30], handL: [-90, -200], seed: 2, liftL: Math.max(0, Math.sin(t * 9)) * 20 * (k < 1), liftR: Math.max(0, -Math.sin(t * 9)) * 20 * (k < 1) });
        }
        st += ZOOM(pz);
        const n = GOOD.filter(g => t >= g[0] + .3).length;
        over += scoreboard(t, true, n, 790, 600);
        if (play) { const k = 1 - seg(t, 21.8, 22.2); over += `<g opacity="${k}">${G(tr(540, 1060, 1 + (1 - k) * .4), circ(0, 0, 130, 'rgba(255,255,255,.92)', 7) + `<path d="M-36 -62 L62 0 L-36 62 Z" fill="${INK}"/>`)}</g>`; }
        // check dourado em cada hora
        const gi = GOOD.findIndex((g, i) => t >= g[0] && (i === GOOD.length - 1 || t < GOOD[i + 1][0]));
        if (gi >= 0 && t > GOOD[gi][0] + .3) over += checkBadge(860, 1120, 1.4 * pop(t, GOOD[gi][0] + .3, .35)) + sparkles(t, 860, 1120, 110, 4, gi);
        if (t < 22.3) over += osd(t, '▶ PLAY');
      } else { // desejo: elogios + táxi
        if (t < 34.6) {
          st += ZOOM(party(t, true, 23.6, { lit: 1 }) + orgParty(t, true, 24));
          over += G(tr(330, 820, pop(t, 33.55, .35)), bubble(0, 0, 'QUE BAR É ESSE?', { size: 44, tail: 60 })) + G(tr(720, 960, pop(t, 33.85, .35)), bubble(0, 0, 'QUEM FEZ ESSE BAR?', { size: 44, tail: 150 }));
        } else { // táxi
          const k = ez('outC')(seg(t, 34.6, 35.1));
          st += `<rect width="1080" height="1920" fill="#1f2a3a"/>`;
          for (let i = 0; i < 9; i++) { const x = ((i * 160 - (t - 34.6) * 900) % 1440 + 1440) % 1440 - 180; st += circ(x, 760 + (i % 3) * 60, 34, '#ffe9a8', 0, 'opacity=".25"') + circ(x, 760 + (i % 3) * 60, 8, '#ffe9a8', 0); }
          st += rr(-40, 1480, 1160, 500, 0, '#2b3442', 0);
          const bob = Math.sin(t * 20) * 3;
          let car = P('M-420 0 L-420 -170 Q-400 -230 -320 -240 L-200 -360 Q-170 -390 -120 -390 L220 -390 Q270 -390 300 -350 L400 -240 Q450 -230 450 -170 L450 0 Z', '#e0b04f', 7);
          car += `<clipPath id="win"><path d="M-170 -230 L-120 -350 L120 -350 L120 -230 Z"/></clipPath><path d="M-170 -230 L-120 -350 L120 -350 L120 -230 Z" fill="#cfe3ee" stroke="${INK}" stroke-width="6"/>`;
          car += `<g clip-path="url(#win)">${org({ x: -10, y: 40, s: .62, t, look: [.6, .6], mouth: 'sorriso', hold: 'phone', handR: [60, -330], bendR: 1, phoneRot: -20, seed: 9, screen: '#d6f4c6' })}</g>`;
          car += P('M140 -230 L140 -350 L250 -350 L330 -230 Z', '#cfe3ee', 6) + rr(-100, -440, 200, 50, 10, INK, 5) + txt(0, -404, 'TÁXI', 32, { w: 900, fill: '#e0b04f' });
          car += circ(-260, 0, 70, '#2a2420', 7) + circ(-260, 0, 28, '#9aa3ab', 5) + circ(290, 0, 70, '#2a2420', 7) + circ(290, 0, 28, '#9aa3ab', 5);
          st += G(tr(lerp(-600, 520, k), 1500 + bob, 1.05), car);
          if (t > 35.1) st += G(tr(760, 900, pop(t, 35.1, .3)), bubble(0, 0, 'WH Drinks ✓✓', { size: 40, tail: -120 }));
        }
      }
    }
    const [sx, sy] = shake(t, shakeHits, 16);
    svg += G(`translate(${f1(sx)} ${f1(sy)})`, st) + over;
    if (t >= TEND) { const ec = endCard(t, TEND, { ad: VAR.ad }); const k = ez('io')(seg(t, TEND, TEND + .4)); svg += G(`translate(${f1((1 - k) * W)} 0)`, ec.svg); }
    // títulos
    if (GB) html += title(t, 0, 2.95, '3 da manhã. A festa acabou. *O bar, não.', { size: 80 });
    else html += title(t, 0, 2.95, 'Essa festa vai dar errado *4 vezes.', { size: 86 });
    html += title(t, 3.05, 5.45, '19h · copo *de plástico', { size: 82 });
    html += title(t, 5.55, 7.95, '21h · o gelo *virou água', { size: 82 });
    html += title(t, 8.05, 10.45, '23h · fila *até a pista', { size: 82 });
    html += title(t, 10.55, 12.95, '0h30 · a bebida *acabou', { size: 82 });
    html += title(t, 13.05, 15.45, 'Bônus: 3h, *você desmontando o bar', { size: 74 });
    html += title(t, 15.55, 17.95, 'E se desse *pra voltar?', { size: 88, style: 'cold' });
    html += title(t, 18.05, 21.4, '30 dias antes: *1 mensagem.', { size: 78, style: 'dark' });
    html += title(t, 21.5, 23.45, 'Mesma festa. *Outra noite.', { size: 84, style: 'gold' });
    html += title(t, 23.55, 25.45, '19h · taça de vidro *e bar aceso ✓', { size: 70, style: 'dark' });
    html += title(t, 25.55, 27.45, '21h · *gelo premium ✓', { size: 78, style: 'dark' });
    html += title(t, 27.55, 29.45, '23h · equipe +10 anos, *sem fila ✓', { size: 70, style: 'dark' });
    html += title(t, 29.55, 31.45, '0h30 · bebida calculada, *com sobra ✓', { size: 66, style: 'dark' });
    html += title(t, 31.55, 33.45, '3h · a gente desmonta. *Você vai pra casa ✓', { size: 62, style: 'dark' });
    html += title(t, 33.55, TEND - .1, 'O final que você escolhe *30 dias antes.', { size: 70, style: 'gold' });
    return { svg, html, grain: .10 };
  },
  cues() {
    const c = []; const A = (t, n, g = 1, p = 1) => c.push([t, n, g, p]);
    if (GB) { A(0, 'crickets', .5); A(.4, 'sigh', .5); A(1.6, 'crickets', .45); }
    else { A(.0, 'buzz', .15, 2.5); A(2.35, 'click', .9); A(2.4, 'play', .6); }
    A(3.0, 'whoosh', .3); A(3.2, 'error', .7); A(5.7, 'drip', .7); A(5.75, 'error', .7); A(6.3, 'drip', .5, 1.2);
    A(8.2, 'error', .7); A(10.7, 'scratch', .9); A(10.85, 'error', .7); A(13.0, 'whoosh', .4); A(13.3, 'boing', .6); A(13.4, 'crickets', .5); A(14.6, 'sigh', .8);
    A(15.5, 'rewind', .9); A(17.3, 'paper', .6); A(17.5, 'magic', .6);
    A(18.75, 'typing', .55); A(19.55, 'click', .7); A(19.65, 'plim', .9); A(20.6, 'plim', .9, 1.12);
    A(21.5, 'click', .7); A(21.55, 'final', .5);
    A(23.55, 'shimmer', .6); A(23.8, 'ding', .7); A(25.6, 'clink', .7); A(25.8, 'ding', .7); A(27.8, 'ding', .7); A(29.8, 'ding', .7); A(29.6, 'shimmer', .4); A(31.6, 'door', .6); A(31.8, 'ding', .7);
    A(33.55, 'pop', .5); A(33.85, 'pop', .5, 1.2); A(34.6, 'whoosh', .6); A(35.1, 'plim', .6);
    A(TEND, 'whoosh', .5); A(TEND + 1.12, 'click', .9); A(TEND + 1.15, 'final', 1);
    return c;
  },
  music: (VAR.g === 'B' ? [['drone', 0, 3.0], ['tense', 3.0, 15.5]] : [['tense', 2.4, 15.5]]).concat([['tick', 3.0, 13.0], ['drone', 18.0, 21.5], ['jazz', 21.5, 39.0], ['party', 21.6, 33.5]]),
};
