const ANIM = { dur: 4, frame(t) {
  let s = background(0, { cream: 1 });
  s += org({ x: 270, y: 900, s: 1.1, t, mouth: 'sorriso' });
  s += org({ x: 800, y: 900, s: 1.1, t, hold: 'phone', handR: [70, -470], mouth: 'o', brow: 1, look:[1,0] });
  s += org({ x: 270, y: 1800, s: 1.1, t, legLen: 120, sy: .85, sx: 1.12, headTilt: 12, lid: .45, mouth: 'onda', brow: 1, handL: [-150, -60], handR: [150, -60] });
  s += org({ x: 800, y: 1800, s: 1.1, t, handL: [-120, -560], handR: [130, -580], mouth: 'grande', eyes: 'happy', liftL: 30 });
  return { svg: s, html: '' };
} };
