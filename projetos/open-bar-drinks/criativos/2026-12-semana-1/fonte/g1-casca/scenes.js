// Cenas de motion ilustradas (P01): cada frase da fala ganha um visual proprio.
// Modos: 'top' (painel acima da cabeca), 'pip' (Henrique num cartao a direita, ilustracao na tela),
// 'full' (tela cheia), 'photo' (foto real com zoom lento). Desenho em SVG proprio, traco unico:
// contorno #12100d, preenchimentos dourado #c9a25e, creme #f4eee3, dourado escuro #8a6730.
(function () {
  const K = '#12100d', G = '#c9a25e', C = '#f4eee3', GD = '#8a6730';
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const eo = k => 1 - Math.pow(1 - cl(k), 3), ei = k => Math.pow(cl(k), 3);
  const eio = k => { k = cl(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2 };
  const bk = (k, s = 1.9) => { k = cl(k); const c3 = s + 1; return 1 + c3 * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2) };
  const sg = (t, a, d) => cl((t - a) / d);
  const f = n => (+n).toFixed(1);
  // ---------- primitivas ----------
  const person = (x, y, s, fill = C, op = 1, extra = '') =>
    `<g transform="translate(${f(x)},${f(y)}) scale(${(+s).toFixed(3)})" opacity="${(+op).toFixed(3)}">
      <path d="M-26 34c0-26 11-40 26-40s26 14 26 40z" fill="${fill}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="0" cy="-22" r="15" fill="${fill}" stroke="${K}" stroke-width="6"/>${extra}</g>`;
  // bartender: mesma figura, com gravata borboleta dourada
  const tie = `<path d="M-9 4l9 5 9-5v10l-9-5-9 5z" fill="${G}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>`;
  const bartender = (x, y, s, op = 1) => person(x, y, s, C, op, tie);
  const counter = (x, y, w, h = 70) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${h}" fill="${G}" stroke="${K}" stroke-width="7"/>
     <path d="M${f(x + 14)} ${f(y + h / 2 + 8)}${Array.from({ length: Math.floor((w - 28) / 26) }, (_, i) => ` l13 -12 l13 12`).join('')}" fill="none" stroke="${K}" stroke-width="4" stroke-linejoin="round" opacity=".55"/>`;
  const clock = (x, y, r, a) => `<g transform="translate(${f(x)},${f(y)})"><circle r="${r}" fill="${C}" stroke="${K}" stroke-width="7"/>
     <circle r="${r * .78}" fill="none" stroke="${G}" stroke-width="4"/>
     ${Array.from({ length: 12 }, (_, i) => { const q = i * Math.PI / 6; return `<path d="M${f(Math.sin(q) * r * .62)} ${f(-Math.cos(q) * r * .62)}L${f(Math.sin(q) * r * .7)} ${f(-Math.cos(q) * r * .7)}" stroke="${K}" stroke-width="4"/>` }).join('')}
     <path d="M0 0L${f(Math.sin(a / 8) * r * .4)} ${f(-Math.cos(a / 8) * r * .4)}" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
     <path d="M0 0L${f(Math.sin(a) * r * .6)} ${f(-Math.cos(a) * r * .6)}" stroke="${GD}" stroke-width="6" stroke-linecap="round"/>
     <circle r="6" fill="${K}"/><path d="M${-r * .3} ${-r - 10}h${r * .6}" stroke="${K}" stroke-width="10" stroke-linecap="round"/></g>`;
  const glass = (x, y, s, lvl = 1, op = 1) => { const y0 = 37 - 74 * lvl, xl = -21 + 6 * (y0 + 40) / 80;
    return `<g transform="translate(${f(x)},${f(y)}) scale(${(+s).toFixed(3)})" opacity="${(+op).toFixed(3)}">
     <path d="M-24 -40h48l-6 80h-36z" fill="${C}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>
     ${lvl > 0 ? `<path d="M${f(xl)} ${f(y0)}H${f(-xl)}L15 37H-15z" fill="${G}"/>` : ''}
     <path d="M-24 -40h48l-6 80h-36z" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round"/></g>` };
  const cube = (x, y, s, r = 0, op = 1) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(r)}) scale(${(+s).toFixed(3)})" opacity="${(+op).toFixed(3)}">
     <rect x="-20" y="-20" width="40" height="40" rx="6" fill="${C}" stroke="${K}" stroke-width="5"/><path d="M-11 -9l8 0" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`;
  const txt = (x, y, s, size, o = {}) => `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.a || 'middle'}" font-family="${o.serif ? 'Noto Serif Display' : 'Inter'}" font-weight="${o.w || 700}" ${o.it ? 'font-style="italic"' : ''} font-size="${size}" fill="${o.c || C}" letter-spacing="${o.ls || 0}" ${o.stroke ? `stroke="${K}" stroke-width="${o.stroke}" paint-order="stroke"` : ''} opacity="${o.op == null ? 1 : (+o.op).toFixed(3)}">${s}</text>`;
  const panel = (w, h) => `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" fill="rgba(18,16,13,.9)" stroke="rgba(201,162,94,.6)" stroke-width="2"/>`;
  // ---------- cenas ----------
  const S = {};
  // fila se formando diante do balcao + relogio + FILA batendo grande  (painel do alto 920x360)
  S.fila = (t, m) => {
    let o = panel(920, 360);
    const ca = t * 360 * (0.35 + 0.9 * t);
    o += clock(800, 74, 50, ca * Math.PI / 180);
    o += bartender(800, 222, 1.65);
    o += counter(680, 236, 230, 96);
    const shake = t > m.stamp ? 5 * Math.sin(t * 60) * (1 - sg(t, m.stamp, .5)) : 0;
    for (let i = 0; i < 6; i++) {
      const ti = 0.1 + 0.3 * i, k = sg(t, ti, 0.6);
      if (k <= 0) continue;
      const tx = 590 - i * 100, x = -70 + (tx + 70) * eo(k);
      const bob = k < 1 ? -Math.abs(Math.sin(k * 9)) * 14 : 0;
      o += person(x + shake * (i % 2 ? 1 : -1), 278 + bob, 1.7, i % 3 === 1 ? G : (i % 3 === 2 ? GD : C));
    }
    o += `<path d="M30 340h860" stroke="${G}" stroke-width="3" stroke-dasharray="10 10" opacity=".6"/>`;
    const sk = sg(t, m.stamp, .35);
    if (sk > 0) o += `<g transform="translate(330,190) scale(${(2.2 - 1.2 * bk(sk, 2.4)).toFixed(3)}) rotate(${f(-6 + 3 * (1 - eo(sk)))})" opacity="${Math.min(1, sk * 3).toFixed(2)}">${txt(0, 52, 'FILA', 170, { serif: 1, it: 1, c: G, stroke: 14 })}</g>`;
    return o;
  };
  // "tres causas": 3 grande girando + CAUSAS
  S.tres = (t, m) => {
    let o = panel(920, 360);
    const k = sg(t, m.tres, .45);
    o += `<g transform="translate(330,190) scale(${(k > 0 ? bk(k, 2.6) : 0).toFixed(3)}) rotate(${f(-120 * (1 - eo(k)))})">${txt(0, 92, '3', 300, { serif: 1, c: G, stroke: 12 })}</g>`;
    const c2 = sg(t, m.causas, .35);
    o += `<g transform="translate(${f(560 + 40 * (1 - eo(c2)))},0)" opacity="${c2.toFixed(2)}">${txt(0, 215, 'CAUSAS', 76, { a: 'start', c: C, ls: 6 })}</g>`;
    return o;
  };
  // balanca: 1 bartender x multidao crescendo  (tela cheia; area livre: y 200-730 e coluna esquerda)
  S.balanca = (t, m) => {
    let o = '';
    const n = Math.min(12, 1 + Math.floor(t * 6.5));
    const ang = Math.min(17, (n - 1) * 1.9) * eo(sg(t, 0.15, 0.4)) + Math.sin(t * 8) * 0.6;
    o += txt(540, 280, 'BALCÃO  ×  PÚBLICO', 46, { c: G, ls: 4 });
    o += `<path d="M540 380l-70 330h140z" fill="${GD}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
    o += `<g transform="translate(540,380) rotate(${f(ang)})">`;
    o += `<rect x="-380" y="-12" width="760" height="24" rx="12" fill="${G}" stroke="${K}" stroke-width="7"/>`;
    // prato esquerdo
    const pan = (x, inner) => `<g transform="translate(${x},0) rotate(${f(-ang)})"><path d="M0 0v110" stroke="${K}" stroke-width="5"/><path d="M-140 110h280c-12 40-70 56-140 56s-128-16-140-56z" fill="${C}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>${inner}</g>`;
    o += pan(-330, bartender(0, 52, 1.75));
    let crowd = '';
    for (let i = 0; i < n; i++) {
      const ti = (i) / 6.5, k = sg(t, ti, .25);
      const col = i % 4, row = Math.floor(i / 4);
      crowd += person(-84 + col * 56, 80 - row * 50 - 120 * (1 - eo(k)), 0.85, [C, G, GD][i % 3], Math.min(1, k * 3));
    }
    o += pan(330, crowd) + `</g><circle cx="540" cy="380" r="16" fill="${K}"/>`;
    return o;
  };
  // cardapio desenrolando + relogio "PICO"
  S.cardapio = (t, m) => {
    let o = '';
    const k = eio(sg(t, 0.05, 1.3)), h = 120 + 980 * k;
    o += `<rect x="90" y="220" width="430" height="${f(h)}" rx="10" fill="${C}" stroke="${K}" stroke-width="8"/>`;
    o += txt(305, 300, 'CARDÁPIO', 46, { c: K, ls: 5, serif: 1 });
    o += `<path d="M150 326h310" stroke="${G}" stroke-width="7" stroke-linecap="round"/>`;
    const L = Math.floor((h - 150) / 52);
    for (let i = 0; i < L; i++) { const w = 200 + ((i * 53) % 110); o += `<path d="M150 ${376 + i * 52}h${w}" stroke="${K}" stroke-width="9" stroke-linecap="round" opacity=".8"/><circle cx="${150 + w + 30}" cy="${376 + i * 52}" r="6" fill="${GD}"/>`; }
    o += `<path d="M84 ${f(220 + h)}h442" stroke="${K}" stroke-width="16" stroke-linecap="round"/><path d="M84 ${f(220 + h)}h442" stroke="${G}" stroke-width="8" stroke-linecap="round"/>`;
    const p = sg(t, m.pico, .3);
    o += clock(820, 420, 120, (t * (2 + 10 * p) * 360 + 40) * Math.PI / 180);
    if (p > 0) {
      o += `<g transform="translate(820,630) scale(${bk(p, 2.4).toFixed(3)})"><rect x="-110" y="-48" width="220" height="96" fill="${G}" stroke="${K}" stroke-width="7"/>${txt(0, 22, 'PICO', 60, { c: K, ls: 4 })}</g>`;
      const q = eio(sg(t, m.pico + 0.1, 0.5));
      o += `<path d="M640 300 l60 -10 l50 -40 l70 -40" stroke="${G}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="300" stroke-dashoffset="${f(300 * (1 - q))}"/>`;
    }
    return o;
  };
  // contador 10 -> 12 drinks, com tacas
  S.contador = (t, m) => {
    let o = '';
    const n = t >= m.n12 ? 12 : 10, kk = t >= m.n12 ? sg(t, m.n12, .35) : sg(t, m.n10, .35);
    o += `<g transform="translate(540,500) scale(${(0.6 + 0.4 * bk(kk, 2.6)).toFixed(3)})">${txt(0, 80, String(n), 330, { serif: 1, c: G, stroke: 14 })}</g>`;
    o += txt(540, 640, 'DRINKS NO CARDÁPIO', 44, { c: C, ls: 5 });
    for (let i = 0; i < n; i++) {
      const ti = i < 10 ? m.n10 + i * 0.06 : m.n12 + (i - 10) * 0.12, k = sg(t, ti, .3);
      const col = i % 4, row = Math.floor(i / 4);
      o += glass(130 + col * 115, 820 + row * 150 - 40 * (1 - eo(k)), 1.15, 0.7, Math.min(1, k * 3));
    }
    return o;
  };
  // pessoa em duvida + ampulheta  (painel do alto)
  S.duvida = (t, m) => {
    let o = panel(920, 360);
    o += person(230, 262, 2.7, C);
    const bp = sg(t, 0.2, .4);
    o += `<g transform="translate(420,95) scale(${bk(bp, 2.2).toFixed(3)})"><path d="M-110 -60h220a30 30 0 0 1 30 30v60a30 30 0 0 1-30 30h-150l-40 34 8-34h-38a30 30 0 0 1-30-30v-60a30 30 0 0 1 30-30z" fill="${C}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`;
    const dots = Math.floor(t * 3) % 4;
    for (let i = 0; i < 3; i++) o += `<circle cx="${-60 + i * 40}" cy="0" r="11" fill="${i < dots ? K : 'rgba(18,16,13,.2)'}"/>`;
    o += txt(80, 26, '?', 90, { serif: 1, c: GD }) + `</g>`;
    const cyc = (t % 1.4) / 1.4, rot = 180 * eio(sg(cyc, 0.75, 0.25));
    const sand = cl(cyc / 0.75);
    o += `<g transform="translate(770,190) rotate(${f(rot)})"><path d="M-70 -120h140M-70 120h140" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
      <path d="M-56 -112c0 60 46 80 46 112s-46 52-46 112h112c0-60-46-80-46-112s46-52 46-112z" fill="${C}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>
      <path d="M${f(-44 * (1 - sand) - 8)} ${f(-100 + 90 * sand)}h${f(88 * (1 - sand) + 16)}l${f(-44 * (1 - sand) - 8)} ${f(98 - 90 * sand)}z" fill="${G}"/>
      <path d="M-46 104h92l-${f(46 - 30 * sand)} -${f(70 * sand)}h-${f(32 * sand)}z" fill="${G}"/></g>`;
    return o;
  };
  // fila travando + semaforo vermelho
  S.trava = (t, m) => {
    let o = '';
    o += counter(30, 650, 300, 92) + bartender(180, 628, 1.6);
    const red = t >= m.cong;
    for (let i = 0; i < 9; i++) {
      const k = sg(t, i * 0.14, .5);
      const col = Math.floor(i / 3), row = i % 3;
      const tx = 400 + col * 78 + row * 22, x = -80 + (tx + 80) * eo(k);
      const y = 690 - row * 150;
      o += person(x, y - (k < 1 ? Math.abs(Math.sin(k * 8)) * 10 : 0), 1.45, [C, G, GD][i % 3], Math.min(1, k * 3));
    }
    const rk = sg(t, m.cong, .3);
    o += `<g transform="translate(830,260)"><rect x="-70" y="-30" width="140" height="330" rx="26" fill="#2a241c" stroke="${K}" stroke-width="7"/><path d="M0 300v150" stroke="${K}" stroke-width="14"/>
      <circle cx="0" cy="40" r="40" fill="${red ? '#d23b2a' : '#3a3229'}" stroke="${K}" stroke-width="5" ${red ? `opacity="${(0.55 + 0.45 * eo(rk)).toFixed(2)}"` : ''}/>
      <circle cx="0" cy="135" r="40" fill="#3a3229" stroke="${K}" stroke-width="5"/>
      <circle cx="0" cy="230" r="40" fill="${red ? '#3a3229' : G}" stroke="${K}" stroke-width="5"/></g>`;
    if (red) o += `<circle cx="830" cy="300" r="${f(50 + 60 * eo(sg(t, m.cong, .6)))}" fill="none" stroke="#d23b2a" stroke-width="6" opacity="${(1 - sg(t, m.cong, .6)).toFixed(2)}"/>`;
    return o;
  };
  // bartender sai do balcao com balde de gelo; drink pela metade; pausa
  S.gelo = (t, m) => {
    let o = counter(80, 560, 920, 80);
    const k = eio(sg(t, 0.35, 1.5)), x = 330 - 230 * k, y = 530 + 150 * k;
    o += glass(500, 512, 1.3, 0.45);
    const bob = Math.abs(Math.sin(t * 9)) * 8 * (k > 0 && k < 1 ? 1 : 0);
    o += bartender(x, y - bob, 1.7);
    o += `<g transform="translate(${f(x + 82)},${f(y + 18 - bob)}) scale(1.3)"><path d="M-30 -20h60l-8 56h-44z" fill="${G}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>${cube(-10, -28, .5)}${cube(12, -30, .5, 20)}</g>`;
    const p = sg(t, 0.9, .35), pul = 1 + 0.05 * Math.sin(t * 6);
    o += `<g transform="translate(800,290) scale(${((p > 0 ? bk(p, 2.4) : 0) * pul).toFixed(3)})"><circle r="110" fill="${G}" stroke="${K}" stroke-width="8"/><rect x="-42" y="-50" width="28" height="100" rx="6" fill="${K}"/><rect x="14" y="-50" width="28" height="100" rx="6" fill="${K}"/></g>`;
    o += txt(800, 465, 'DRINK PARADO', 40, { c: C, ls: 4, op: p });
    return o;
  };
  // virada: logo WH + check; a fila se desfaz em particulas
  S.virada = (t, m) => {
    let o = '';
    for (let i = 0; i < 9; i++) {
      const d = sg(t, 0.05 + i * 0.03, .7), x = 140 + i * 100;
      o += person(x, 1180 - 30 * d, 1.0, [C, G, GD][i % 3], 1 - eo(d));
      for (let j = 0; j < 5; j++) { const r = (i * 7 + j * 13) % 17; o += `<circle cx="${f(x + (r - 8) * 6 * d)}" cy="${f(1170 - (120 + r * 30) * eo(d))}" r="${f(6 - 4 * d)}" fill="${G}" opacity="${(d > 0 ? 1 - d : 0).toFixed(2)}"/>`; }
    }
    const lk = sg(t, 0.05, .5);
    o += `<g transform="translate(540,520) scale(${(lk > 0 ? 0.6 + 0.4 * bk(lk, 2.2) : 0).toFixed(3)}) rotate(${f(-5 * (1 - eo(lk)))})" opacity="${Math.min(1, lk * 2.5).toFixed(2)}"><circle r="330" fill="rgba(201,162,94,.10)"/><image href="assets/logo-wh.png" x="-250" y="-210" width="500" height="420" preserveAspectRatio="xMidYMid meet"/></g>`;
    const ck = sg(t, m.check, .5);
    o += `<g transform="translate(540,930) scale(${(ck > 0 ? bk(ck, 2.2) : 0).toFixed(3)})"><circle r="96" fill="${G}" stroke="${K}" stroke-width="8"/><path d="M-44 2l30 30 58-62" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="160" stroke-dashoffset="${f(160 * (1 - eio(sg(t, m.check + .1, .35))))}"/></g>`;
    o += txt(540, 1110, 'SEM ESSE PROBLEMA', 46, { c: C, ls: 6, op: sg(t, m.check + .2, .3) });
    return o;
  };
  // escala: publico e equipe crescem juntos
  S.escala = (t, m) => {
    let o = panel(920, 360);
    const k = eio(sg(t, 0.1, 1.2)), np = 3 + Math.round(9 * k), ne = 1 + Math.round(3 * k);
    o += txt(40, 92, 'PÚBLICO', 34, { a: 'start', c: C, ls: 4 }) + txt(40, 262, 'EQUIPE', 34, { a: 'start', c: G, ls: 4 });
    for (let i = 0; i < np; i++) o += person(270 + i * 54, 120, .78, [C, GD][i % 2], i < np - 1 ? 1 : .6 + .4 * ((k * 9) % 1));
    for (let i = 0; i < ne; i++) o += bartender(290 + i * 150, 292, 1.15);
    o += `<path d="M260 190h${f(620 * k)}" stroke="${G}" stroke-width="4" stroke-dasharray="10 10"/>`;
    return o;
  };
  // barback repondo gelo e copos
  S.repor = (t, m) => {
    let o = panel(920, 360);
    o += `<path d="M40 300h840" stroke="${G}" stroke-width="8" stroke-linecap="round"/>`;
    o += `<g transform="translate(200,240)"><path d="M-80 -50h160l-16 108h-128z" fill="${G}" stroke="${K}" stroke-width="7" stroke-linejoin="round"/></g>`;
    for (let i = 0; i < 9; i++) {
      const ti = m.gelo + i * 0.07, k = sg(t, ti, .4), cx = 160 + (i % 3) * 40, cy = 175 - Math.floor(i / 3) * 26;
      o += cube(cx, -40 + (cy + 40) * eo(k), .9, (1 - eo(k)) * 90 * (i % 2 ? 1 : -1), Math.min(1, k * 3));
    }
    o += txt(200, 345, 'GELO', 30, { c: G, ls: 4, op: sg(t, m.gelo, .3) });
    for (let i = 0; i < 6; i++) {
      const k = sg(t, m.copos + i * 0.09, .4);
      o += glass(440 + i * 80, -60 + 304 * eo(k), 1, 0, Math.min(1, k * 3));
    }
    o += txt(640, 345, 'COPOS', 30, { c: G, ls: 4, op: sg(t, m.copos, .3) });
    return o;
  };
  window.SCENES = S;
})();
