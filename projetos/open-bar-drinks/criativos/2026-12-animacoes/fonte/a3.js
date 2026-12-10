// ANIM-3 · "O celular de quem organiza" (gancho A: celular vibrando 99+ · gancho B: notificação do grupo)
// Roteiro: copy/2026-12-10-animacao-roteiros-v3.md (Roteiro 3)
'use strict';
const GB = VAR.g === 'B';
const TEND = 34.0;
const PX = 540, PY = 1070, PS = .92; // posição do celular na tela
const SW = 600, SH = 1160;           // tela do celular (coordenadas locais)

function notif(y, sender, text, opt = {}) { // cartão de notificação (genérico, sem marca de app)
  const lines = text.split('\n'), h = 70 + lines.length * 38;
  let g = rr(-270, y, 540, h, 28, opt.bg || 'rgba(255,255,255,.94)', 4);
  g += circ(-222, y + 46, 26, opt.col || '#8fa6bd', 3) + txt(-222, y + 56, opt.ic || '•', 28, { w: 900, fill: '#fff' });
  g += txt(-182, y + 44, sender, 27, { w: 800, anchor: 'start', fill: '#1d1a17' }) + txt(250, y + 44, opt.time || 'agora', 22, { w: 500, anchor: 'end', fill: '#7d766c' });
  lines.forEach((l, i) => g += txt(-182, y + 84 + i * 36, l, 28, { w: 500, anchor: 'start', fill: '#2b2722' }));
  return { g, h };
}
function statusBar(t, bat, warm = 0) {
  const col = warm ? INK : '#fff';
  let g = txt(-238, -SH / 2 + 52, '02:14', 26, { w: 800, anchor: 'start', fill: col });
  const lvl = clamp(bat / 100), bc = bat <= 10 ? '#e2452f' : warm ? '#2e8b57' : '#fff';
  g += rr(170, -SH / 2 + 30, 58, 28, 7, 'none', 3, `stroke="${col}"`) + `<rect x="173" y="${-SH / 2 + 33}" width="${f1(52 * Math.max(.04, lvl))}" height="22" rx="4" fill="${bc}"/>` + txt(160, -SH / 2 + 53, bat + '%', 24, { w: 800, anchor: 'end', fill: bat <= 10 ? '#ff8a73' : col });
  return g;
}
function wallpaper(warm) { // convite do evento como papel de parede
  let g = `<rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="${SH}" fill="${warm ? '#e9cf98' : '#4a5566'}"/>`;
  for (let i = 0; i < 30; i++) g += rr(-SW / 2 + rnd(i) * SW, -SH / 2 + rnd(i + 40) * SH, 14, 6, 3, ['#c9a25e', '#e98f7d', '#8fb8c9', '#f4eee3'][i % 4], 0, `transform="rotate(${rnd(i + 7) * 180} ${-SW / 2 + rnd(i) * SW} ${-SH / 2 + rnd(i + 40) * SH})" opacity=".6"`);
  g += rr(-200, -150, 400, 300, 20, warm ? '#fff8e6' : '#5d6878', 0, 'opacity=".5"') + txt(0, -40, 'EVENTO', 56, { serif: 1, w: 700, fill: warm ? '#9c7633' : '#c9d2dc' }) + txt(0, 40, '2026', 70, { serif: 1, w: 700, fill: warm ? '#9c7633' : '#c9d2dc' });
  return g;
}
function widget(y, big, small, col = '#e2452f') {
  return rr(-250, y, 500, 160, 34, 'rgba(255,255,255,.95)', 4) + txt(-210, y + 52, small, 26, { w: 800, anchor: 'start', fill: '#7d766c', ls: 2 }) + txt(-210, y + 128, big, 56, { w: 900, anchor: 'start', fill: col });
}
function groupScreen(t, msgs, scroll, opt = {}) {
  let g = `<rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="${SH}" fill="${opt.warm ? '#f3e6cb' : '#e6e1d8'}"/>`;
  let y = -SH / 2 + 220 - scroll;
  const names = ['Tia Rose', 'Marcos', 'Ju', 'Pedro', 'Carla', 'Lu', 'Beto'], cols = ['#c0392b', '#2471a3', '#7d3c98', '#1e8449', '#b9770e', '#a93226', '#117864'];
  msgs.forEach((m, i) => {
    const w = Math.min(470, [...m].length * 17 + 90), h = 104;
    if (y > -SH / 2 + 120 && y < SH / 2) g += rr(-SW / 2 + 24, y, w, h, 24, '#fff', 3) + txt(-SW / 2 + 48, y + 38, names[i % 7], 24, { w: 800, anchor: 'start', fill: cols[i % 7] }) + txt(-SW / 2 + 48, y + 80, m, 32, { w: 600, anchor: 'start', fill: '#1d1a17' });
    y += h + 16;
  });
  g += `<rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="170" fill="#24312b"/>` + txt(-SW / 2 + 40, -SH / 2 + 112, '‹', 60, { w: 500, fill: '#fff', anchor: 'start' });
  g += circ(-SW / 2 + 120, -SH / 2 + 100, 42, '#f4d58d', 3) + txt(-SW / 2 + 120, -SH / 2 + 114, '🎉', 40, {});
  g += txt(-SW / 2 + 182, -SH / 2 + 96, 'Evento 2026 🎉', 36, { w: 800, fill: '#fff', anchor: 'start' }) + txt(-SW / 2 + 182, -SH / 2 + 134, opt.sub || '112 novas mensagens', 24, { w: 500, fill: '#b7d8c3', anchor: 'start' });
  return g;
}
function photoCard(x, y, kind, k, t) { // "fotos" ilustradas na conversa da WH
  let g = rr(-120, -110, 240, 220, 18, '#2a2119', 5);
  if (kind === 0) g += G(tr(0, 80, .3), mirrorBar({ t, w: 620 }));
  if (kind === 1) for (let i = 0; i < 3; i++) g += coupe(-70 + i * 70, 70, .7, { drink: ['#e8b04b', '#f19a8a', '#9fd6a8'][i] });
  if (kind === 2) g += coupe(0, 90, 1.25, { drink: '#e8b04b' }) + ell(0, -66, 54, 14, '#fff8e6', 4) + txt(0, -58, 'EVENTO 2026', 13, { w: 900, fill: GOLD_D });
  if (kind === 3) for (let i = 0; i < 3; i++) g += G(tr(-70 + i * 70, 110, .45), guest(0, 0, 1, i + 1, { face: 'feliz' }) + P('M-24 -186 L0 -176 L24 -186 L24 -164 L0 -174 L-24 -164 Z', INK, 3));
  g += G(tr(84, -74, .55 * pop(t, k + .25, .3)), checkBadge(0, 0, 1, GOLD));
  return G(tr(x, y, ez('outBack')(clamp((t - k) / .3))), g);
}

function screenAt(t) { // conteúdo da tela do celular em cada momento
  let s = '', bat = 9;
  if (t < 15.6) { // metade da dor
    bat = t < 13 ? 9 : 2;
    s += wallpaper(0);
    if (t < 10.5) {
      // relógio grande da tela de bloqueio
      s += txt(0, -SH / 2 + 210, '21:47', 120, { w: 300, fill: '#fff' }) + txt(0, -SH / 2 + 258, 'sábado, 7 dias antes', 28, { w: 600, fill: '#dfe6ee' });
      let y = -SH / 2 + 300;
      if (t >= 3 && t < 8) { s += G(`scale(${pop(t, 3.0, .35)})`, widget(y, 'FALTAM 7 DIAS', 'CONTAGEM')); y += 180; }
      if (t >= 8) { s += G(`scale(${pop(t, 8.0, .35)})`, widget(y, 'FALTAM 3 DIAS', 'CONTAGEM')); y += 180; }
      const list = [];
      if (t >= 8.2) list.push(['Loja de copos', 'os de vidro acabaram,\npode ser de plástico?', '#8e7cc3', 'C', 8.6]);
      if (t >= 8.2) list.push(['Bartender', 'só consigo ir sozinho,\ntudo bem?', '#5d7389', 'B', 8.2]);
      if (t >= 5.5) list.push(['Fornecedor de gelo', 'sábado a gente\nnão entrega 😕', '#3e8fb0', 'G', 5.6]);
      if (t >= 3.2) list.push(['Locadora de balcão', 'só consigo entregar no dia,\nàs 18h, ok?', '#a0522d', 'L', 3.3]);
      // gancho: pilha de notificações genéricas
      const base = [['Grupo Evento 2026', 'e o bar???', '#2e8b57', '💬'], ['Mãe', 'filha, e as bebidas?', '#c0392b', 'M'], ['Grupo Evento 2026', 'alguém viu o orçamento?', '#2e8b57', '💬'], ['Lembrete', 'ligar pro bar!!!', '#b9770e', '!'], ['Grupo Evento 2026', 'quem leva o gelo?', '#2e8b57', '💬']];
      const nb = t < 3 ? Math.min(5, 2 + Math.floor(t / .45)) : 2;
      for (const n of list) { const k = ez('outBack')(seg(t, n[4], n[4] + .3)); const c = notif(y, n[0], n[1], { col: n[2], ic: n[3] }); if (k > 0) s += G(`translate(0 ${f1((1 - k) * -60)})`, `<g opacity="${clamp(k)}">${c.g}</g>`); y += c.h + 14; }
      for (let i = 0; i < nb; i++) { const n = base[(i + (t < 3 ? 0 : 1)) % 5]; const c = notif(y, n[0], n[1], { col: n[2], ic: n[3], time: i ? i * 2 + ' min' : 'agora' }); s += c.g; y += c.h + 14; }
      if (t >= 5.5 && t < 8.2) s += rr(-268, -SH / 2 + 300 + 180 + 0 + (t >= 5.5 ? 0 : 0) + 0, 0, 0, 0, 'none', 0);
      // contador 99+
      s += G(tr(222, -SH / 2 + 110, 1 + .15 * Math.max(0, Math.sin(t * 18))), rr(-62, -30, 124, 60, 30, '#e2452f', 4) + txt(0, 12, '99+', 34, { w: 900, fill: '#fff' }));
    } else if (t < 13) { // grupo com 112 mensagens rolando
      const msgs = ['e o bar?', 'e o bar??', 'quem leva o gelo?', 'vai ter drink sem álcool?', 'e se a bebida acabar?', 'e o bar???', 'tem bartender?', 'copo é de vidro?', 'e o bar?????', 'quem monta o balcão?', 'e a fila??', 'e o bar?'];
      s += groupScreen(t, msgs.concat(msgs), (t - 10.5) * 520);
    } else { // falta 1 dia, 2h da manhã, calculadora
      s += `<rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="${SH}" fill="#1d1a17"/>`;
      s += widget(-SH / 2 + 110, 'FALTA 1 DIA', 'CONTAGEM');
      s += rr(-250, -SH / 2 + 300, 500, 600, 30, '#2c2925', 4);
      const ops = ['frete', 'aluguel', 'gelo', 'copos'];
      ops.forEach((o, i) => { const k = pop(t, 13.3 + i * .35, .3); if (k > 0) s += G(tr(0, -SH / 2 + 380 + i * 80, k), txt(200, 14, '+ ' + o, 52, { w: 600, anchor: 'end', fill: '#fff' })); });
      s += line(-200, -SH / 2 + 700, 200, -SH / 2 + 700, 4, '#7d766c') + txt(200, -SH / 2 + 790, '= ???', 72, { w: 800, anchor: 'end', fill: '#ff8a73' });
      for (let i = 0; i < 12; i++) s += rr(-230 + (i % 4) * 118, -SH / 2 + 930 + Math.floor(i / 4) * 0, 0, 0, 0, 'none', 0);
    }
    if (t >= 15.5) bat = 1;
  } else if (t < 17.5) { // tela apaga
    bat = 1;
    const off = seg(t, 15.75, 16.0);
    s += `<rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="${SH}" fill="#1d1a17"/>`;
    if (off < 1) s += `<g opacity="${1 - off}">${widget(-SH / 2 + 110, 'FALTA 1 DIA', 'CONTAGEM')}${G(tr(0, 0, 1.6), rr(-60, -30, 110, 60, 10, 'none', 6, 'stroke="#e2452f"') + rr(50, -12, 10, 24, 4, '#e2452f', 0) + rr(-54, -24, 8, 48, 3, '#e2452f', 0))}${txt(0, 120, 'bateria 1%', 40, { w: 800, fill: '#ff8a73' })}</g>`;
    if (off >= 1) s += `<rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="${SH}" fill="#0b0a09"/><g opacity="${.22 * seg(t, 16.0, 16.6)}">${org({ x: 0, y: 760, s: 1.5, t, lid: .45, mouth: 'onda', brow: 1, seed: 5 })}</g>`;
    return { s, bat, off: off >= 1 };
  } else if (t < 31.0) { // o outro celular (WH)
    bat = 100;
    if (t < 19.5) {
      s += wallpaper(1) + txt(0, -SH / 2 + 210, '21:47', 120, { w: 300, fill: INK });
      const k = ez('outBack')(seg(t, 17.8, 18.15)); const c = notif(-SH / 2 + 300, 'WH Drinks', 'O bar do seu evento já está\ntodo resolvido ✓', { col: INK, ic: '✦' });
      s += G(`translate(0 ${f1((1 - k) * -80)})`, `<g opacity="${clamp(k)}">${c.g}</g>`);
      s += `<rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="${SH}" fill="#fff" opacity="${f1((1 - seg(t, 17.5, 17.8)) * 100) / 100}"/>`;
    } else if (t < 25.5) {
      const ks = [19.6, 20.3, 21.0, 21.7], up = t > 23 ? ez('io')(seg(t, 23, 23.4)) * 330 : 0;
      let ph = '';
      ks.forEach((k, i) => ph += G(tr(-138 + (i % 2) * 276, -SH / 2 + 345 + Math.floor(i / 2) * 270 - up, 1.12), photoCard(0, 0, i, k, t)));
      const b = [];
      if (t > 23.1) b.push({ from: 'wh', text: 'Bebida calculada pro seu\nevento ✓ Melhor sobrar\ndo que faltar.', k: seg(t, 23.1, 23.35) });
      if (t > 23.9) b.push({ from: 'wh', text: '✓ Montagem e\ndesmontagem inclusas.', k: seg(t, 23.9, 24.15) });
      s += chatScreen({ t, msgs: b });
      s += `<clipPath id="fotos"><rect x="${-SW / 2}" y="${-SH / 2 + 172}" width="${SW}" height="${SH - 172 - 125}"/></clipPath><g clip-path="url(#fotos)">${ph}</g>`;
    } else if (t < 27.5) { // central de controle: não perturbe
      s += chatScreen({ t, msgs: [{ from: 'wh', text: '✓ Montagem e\ndesmontagem inclusas.' }] });
      const k = ez('outC')(seg(t, 25.5, 25.9));
      s += `<rect x="${-SW / 2}" y="${-SH / 2}" width="${SW}" height="${SH}" fill="#14120f" opacity="${.72 * k}"/>`;
      const on_ = t > 26.4;
      let cc = rr(-250, -330, 500, 520, 40, 'rgba(60,56,50,.9)', 0);
      cc += rr(-210, -280, 190, 190, 40, '#5a5650', 0) + rr(20, -280, 190, 190, 40, '#5a5650', 0) + rr(-210, -60, 420, 200, 40, on_ ? '#7b61d1' : '#5a5650', 0);
      cc += G(tr(-120, 40, on_ ? 1.15 : 1), P('M10 -50 A52 52 0 1 0 50 20 A40 40 0 1 1 10 -50Z', on_ ? '#fff' : '#cfcac0', 0));
      cc += txt(-40, 30, 'Não perturbe', 36, { w: 800, anchor: 'start', fill: '#fff' }) + txt(-40, 72, on_ ? 'ativado' : 'desativado', 28, { w: 500, anchor: 'start', fill: '#e6e1ff' });
      cc += txt(-115, -170, '✈', 60, { fill: '#fff' }) + txt(115, -170, '☀', 60, { fill: '#fff' });
      s += G(`translate(0 ${f1((1 - k) * -900)})`, cc);
    } else { // o mesmo grupo, outra conversa
      const msgs = ['QUE BAR É ESSE 😍', 'quem fez esse bar??', 'o drink tem o nome da festa!!', 'melhor bar que já vi', 'gente, que taça linda'];
      s += groupScreen(t, msgs.slice(0, 1 + Math.floor((t - 27.5) / .45)), 0, { warm: 1, sub: 'agora' });
      s += `<g opacity=".18">${org({ x: 0, y: 560, s: 1.2, t, rot: Math.sin(t * 6.4) * 6, handL: [-110 + Math.sin(t * 6.4) * 30, -580], handR: [120, -560], armsUnder: true, mouth: 'grande', eyes: 'happy', seed: 3 })}</g>`;
    }
  } else { // CTA: conversa vazia com a WH
    bat = 100;
    const MSG = 'Oi! Quero um orçamento 🎉\nMeu evento é dia __,\nem __, para __ pessoas.';
    const n = [...MSG].length, typed = Math.floor(n * seg(t, 31.3, 31.9));
    const sent = t > 32.15, tick = t > 32.4 ? 2 : sent ? 1 : 0, msgs = [];
    if (sent) msgs.push({ from: 'me', text: MSG, ticks: tick, k: seg(t, 32.15, 32.35) });
    if (t > 32.6 && t < 33.1) msgs.push({ from: 'wh', text: '• • •', k: seg(t, 32.6, 32.75) });
    if (t > 33.1) msgs.push({ from: 'wh', text: 'Oi! Já vou montar o\nseu orçamento 🙂', k: seg(t, 33.1, 33.3) });
    s += chatScreen({ t, msgs, typing: sent ? '' : [...MSG].slice(0, typed).join('') + (Math.floor(t * 3) % 2 ? '|' : ''), sendPress: on(t, 32.05, 32.2) ? 1 : 0, status: t > 32.6 && t < 33.1 ? 'digitando…' : 'online' });
  }
  return { s, bat };
}

const ANIM = {
  dur: 37.0,
  frame(t) {
    let svg = '', html = '';
    const warm = t < 17.5 ? 0 : tw(t, 17.5, 18.3, 0, 1);
    svg += background(warm, { t, cream: .2, cy: PY });
    if (t > 15.5 && t < 17.5) svg += `<rect width="1080" height="1920" fill="#2a2d33" opacity="${f1(seg(t, 15.6, 16.0) * .55 * 100) / 100}"/>`;
    // vibração
    const vib = (t < 13 && !(t > 10.5 && t < 13)) ? (Math.sin(t * 90) * 7 * (t < 3 ? 1 : Math.max(0, Math.sin(t * 2.2)))) : 0;
    const r = screenAt(t);
    let inner = r.s + (r.off ? '' : statusBar(t, r.bat, warm > .5 ? 1 : 0));
    if (GB && t < 3) { // gancho B: notificação gigante do grupo
      inner = wallpaper(0) + txt(0, -SH / 2 + 210, '21:47', 120, { w: 300, fill: '#fff' }) + statusBar(t, 9);
      const k = ez('outBack')(seg(t, .0, .3));
      inner += G(tr(0, -60, 1.0 + .03 * Math.sin(t * 8)), rr(-280, -170, 560, 340, 40, 'rgba(255,255,255,.97)', 5) + circ(-200, -90, 42, '#2e8b57', 4) + txt(-200, -76, '💬', 40, {}) + txt(-140, -100, 'Grupo Evento 2026', 34, { w: 800, anchor: 'start' }) + txt(-140, -60, 'agora', 26, { w: 500, anchor: 'start', fill: '#7d766c' }) + txt(0, 40, 'e o bar???', 76, { w: 900 }) + rr(-90, 80, 180, 64, 32, '#e2452f', 0) + txt(0, 124, '(' + Math.min(112, 99 + Math.floor(t * 8)) + ')', 38, { w: 900, fill: '#fff' }));
      const mini = ['e o bar??', 'quem leva o gelo?', 'e o bar?', 'e se a bebida acabar?', 'e o bar????'];
      for (let i = 0; i < 5; i++) { const k = ez('outBack')(seg(t, .3 + i * .5, .6 + i * .5)); if (k > 0) inner += G(`translate(0 ${f1(150 + i * 118 + (1 - k) * -40)})`, `<g opacity="${clamp(k)}">${notif(0, 'Grupo Evento 2026', mini[i], { col: '#2e8b57', ic: '💬' }).g}</g>`); }
    }
    const k34 = seg(t, TEND - .35, TEND);
    let ph = phone(PX + vib, PY - k34 * 200, PS * (1 - k34 * .3), inner, { id: 3, bg: '#1d1a17', rot: vib * .15 });
    // linhas de vibração
    if (Math.abs(vib) > 1 || (t < 3)) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) svg += `<path d="M${PX + sd * (SW * PS / 2 + 50 + i * 26)} ${PY - 70 + i * 50} q${sd * 14} 20 0 40" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" opacity="${.5 + .5 * Math.sin(t * 30 + i)}"/>`;
    svg += ph;
    if (t >= 17.5 && t < 19.6) svg += sparkles(t, PX, PY - 300, 380, 7, 3);
    // polegar em cima da notificação (treme) e nos toques
    let hx = null, hy = null, press = 0;
    if (t > 6.0 && t < 8.0) { hx = 660 + Math.sin(t * 40) * 6; hy = key(t, [[6.0, 2150], [6.4, 1215, 'outC'], [7.6, 1215], [8.0, 2150, 'inC']]); }
    if (t > 25.9 && t < 27.4) { hx = 500; hy = key(t, [[25.9, 2150], [26.25, 1250, 'outC'], [26.6, 1250], [27.0, 2150, 'inC']]); press = on(t, 26.3, 26.5) ? 1 : 0; }
    if (t > 31.6 && t < 32.6) { hx = 716; hy = key(t, [[31.6, 2150], [31.95, 1682, 'outC'], [32.2, 1682], [32.6, 2150, 'inC']]); press = on(t, 32.03, 32.2) ? 1 : 0; }
    if (hx !== null) svg += handPoint(hx, hy, 1, -18, press);
    if (t >= TEND) { const ec = endCard(t, TEND, { ad: VAR.ad }); const k = ez('io')(seg(t, TEND, TEND + .4)); svg += `<g opacity="${k}">${ec.svg}</g>`; }
    // títulos
    if (GB) html += title(t, 0, 2.95, 'Se você tem um grupo assim, *esse vídeo é pra você', { size: 66 });
    else html += title(t, 0, 2.95, 'O celular de quem está *organizando um evento', { size: 70 });
    html += title(t, 3.05, 5.45, 'Faltam *7 dias', { size: 96 });
    html += title(t, 5.55, 7.95, '…e o *gelo?', { size: 100 });
    html += title(t, 8.05, 10.45, 'Faltam *3 dias', { size: 96 });
    html += title(t, 10.55, 12.95, '112 mensagens. *Todas sobre o bar.', { size: 76 });
    html += title(t, 13.05, 15.45, 'Falta 1 dia. *2h da manhã.', { size: 82 });
    html += title(t, 15.55, 17.45, '…', { size: 110, style: 'cold' });
    html += title(t, 17.55, 19.5, 'Agora olha esse *outro celular.', { size: 80, style: 'gold' });
    html += title(t, 19.55, 22.95, '1 conversa. *O bar inteiro.', { size: 84, style: 'dark' });
    html += title(t, 23.05, 25.45, 'E a bebida? *Calculada. Com sobra.', { size: 74, style: 'dark' });
    html += title(t, 25.55, 27.45, 'Modo não perturbe: *ativado 🌙', { size: 74, style: 'dark' });
    html += title(t, 27.55, 30.95, 'O mesmo grupo. *Outra conversa.', { size: 80, style: 'gold' });
    html += title(t, 31.05, TEND - .1, 'Sua vez: *manda um oi.', { size: 84, style: 'dark' });
    return { svg, html, grain: .10 };
  },
  cues() {
    const c = []; const A = (t, n, g = 1, p = 1) => c.push([t, n, g, p]);
    if (GB) { A(0, 'vibrate', .8, 1.4); A(.05, 'plim', .5, .9); A(1.0, 'vibrate', .7); A(2.0, 'vibrate', .7); }
    else for (let i = 0; i < 6; i++) { A(i * .48, 'vibrate', .7); A(i * .48 + .02, 'pop', .25, 1 + i * .1); }
    A(3.0, 'pop', .5); A(3.3, 'vibrate', .7); A(5.6, 'vibrate', .7); A(5.65, 'drip', .5); A(8.0, 'pop', .5); A(8.2, 'vibrate', .7); A(8.6, 'vibrate', .7);
    for (let i = 0; i < 14; i++) A(10.5 + i * .17, 'plim', .35, 1 + (i % 4) * .07);
    A(13.3, 'click', .5); A(13.65, 'click', .5); A(14.0, 'click', .5); A(14.35, 'click', .5);
    A(15.6, 'buzz', .3, .6); A(15.75, 'thud', .4);
    A(17.5, 'plim', 1); A(17.55, 'magic', .6);
    for (let i = 0; i < 4; i++) A(19.6 + i * .7 + .25, 'ding', .6, 1 + i * .06);
    A(23.1, 'plim', .7); A(23.9, 'plim', .7, 1.12); A(25.5, 'whoosh', .4); A(26.35, 'click', .8); A(26.4, 'shimmer', .5);
    for (let i = 0; i < 5; i++) A(27.5 + i * .45, 'plim', .45, 1.1 + (i % 2) * .1);
    A(31.3, 'typing', .55); A(32.1, 'click', .7); A(32.2, 'plim', .9); A(33.1, 'plim', .9, 1.12);
    A(TEND, 'whoosh', .5); A(TEND + 1.12, 'click', .9); A(TEND + 1.15, 'final', 1);
    return c;
  },
  music: [['tense', .0, 15.6], ['drone', 17.0, 17.6], ['jazz', 17.6, 37.0], ['party', 27.5, 31.0]],
};
