// folha de teste do kit
const ANIM = { dur: 4, frame(t) {
  let s = background(0, { cream: 1 });
  s += org({ x: 180, y: 700, s: .9, t, mouth: 'sorriso' });
  s += org({ x: 450, y: 700, s: .9, t, hold: 'phone', handR: [70, -470], mouth: 'o', brow: 1 });
  s += org({ x: 740, y: 700, s: .9, t, legLen: 120, sy: .85, sx: 1.12, headTilt: 12, lid: .45, mouth: 'onda', brow: 1, handL: [-150, -60], handR: [150, -60] });
  s += org({ x: 960, y: 700, s: .7, t, handL: [-120, -560], handR: [130, -580], mouth: 'grande', eyes: 'happy', liftL: 30 });
  s += G(tr(150, 900), envelope({ label: 'ORÇAMENTO 1' })) + G(tr(480, 900), envelope({ gold: true, label: 'ORÇAMENTO 3', glow: .8 })) + G(tr(820, 900), envelope({ label: 'ORÇAMENTO 2', open: 1 }));
  s += G(tr(200, 1200, .6), sheet({ items: ['BALCÃO', 'TAÇAS DE VIDRO', 'GELO', 'BEBIDA'] }));
  s += G(tr(200, 1100), stamp('NÃO INCLUSO'));
  s += G(tr(560, 1400, .7), counter()) + G(tr(860, 1400, .55), mirrorBar({ t }));
  s += coupe(450, 1500, 1, { drink: '#e8b04b', paper: 1 }) + plasticCup(560, 1500, 1, 1, t) + iceBag(700, 1600, .6) + freezer(900, 1900, .6) + thermo(80, 1900, .8, .7) + clock(250, 1720, 90, 11) + cloud(420, 1700, .6);
  s += guest(560, 1900, .5, 1, { face: 'duvida' }) + qmark(560, 1700) + seal(780, 1250, .5) + chatIcon(1000, 1500) + checkBadge(1000, 1620) + xBadge(1000, 1730);
  s += mapPins(700, 330, .6, t);
  s += phone(200, 330, .45, chatScreen({ msgs: [{ from: 'me', text: 'Oi! Quero um orçamento 🎉\nMeu evento é dia __,\nem __, para __ pessoas.', ticks: 2 }, { from: 'wh', text: 'Oi! Já vou montar o\nseu orçamento 🙂' }] }));
  s += handPoint(330, 1560, .6);
  return { svg: s, html: title(t, 0, 3, '3 orçamentos que *quem organiza evento já recebeu', { y: 40, size: 60 }) };
} };
