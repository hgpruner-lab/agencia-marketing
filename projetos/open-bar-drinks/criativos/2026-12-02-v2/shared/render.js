// Renderiza as 9 telas de uma direção (index.html) para PNG 1080x1350 e monta a prancha.
// Uso: node render.js <pasta-da-direcao> <letra>
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const dir = path.resolve(process.argv[2]);
  const letra = process.argv[3] || path.basename(dir);
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => console.log('[pageerror]', e.message));
  page.on('console', m => { if (m.type() === 'error') console.log('[console]', m.text()); });
  await page.goto('file://' + path.join(dir, 'index.html'), { waitUntil: 'networkidle' });

  await page.waitForFunction(() => window.READY !== false, null, { timeout: 30000 });
  // Garante que as fontes de verdade carregaram (nada de fallback silencioso)
  const report = await page.evaluate(async () => {
    const specs = window.FONT_CHECKS || [];
    for (const s of specs) { try { await document.fonts.load(s); } catch (e) {} }
    await document.fonts.ready;
    const loaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/['"]/g, ''));
    return specs.map(s => {
      const fam = s.replace(/^.*?\d+px\s+/, '').replace(/['"]/g, '').trim();
      return { spec: s, check: document.fonts.check(s), faceLoaded: loaded.includes(fam) };
    });
  });
  let ok = true;
  for (const r of report) { if (!r.check || !r.faceLoaded) ok = false; console.log((r.check && r.faceLoaded ? 'OK   ' : 'FALHA') + ' ' + r.spec); }
  if (!ok) { console.error('Fonte nao carregou. Abortando.'); await browser.close(); process.exit(1); }

  const slides = await page.$$('.slide');
  for (let i = 0; i < slides.length; i++) {
    const out = path.join(dir, `tela-${String(i + 1).padStart(2, '0')}.png`);
    await slides[i].screenshot({ path: out });
  }
  console.log(`${slides.length} telas salvas em ${dir}`);

  // Prancha 3x3
  const imgs = slides.map((_, i) => `tela-${String(i + 1).padStart(2, '0')}.png`);
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    body{margin:0;background:#111;padding:40px;font:600 22px/1 sans-serif;color:#999}
    .g{display:grid;grid-template-columns:repeat(3,432px);gap:24px}
    img{width:432px;height:540px;display:block}
    h1{margin:0 0 24px;font-size:26px;color:#ddd;letter-spacing:.04em}
  </style></head><body><h1>WH DRINKS · CARROSSEL 7 PERGUNTAS · DIREÇÃO ${letra}</h1><div class="g">${imgs.map(s => `<img src="file://${path.join(dir, s)}">`).join('')}</div></body></html>`;
  const tmp = path.join(dir, '.prancha.html');
  fs.writeFileSync(tmp, html);
  const p2 = await ctx.newPage();
  await p2.setViewportSize({ width: 1424, height: 1800 });
  await p2.goto('file://' + tmp, { waitUntil: 'load' });
  await p2.screenshot({ path: path.join(dir, `prancha-${letra}.jpg`), type: 'jpeg', quality: 88, fullPage: true });
  fs.unlinkSync(tmp);
  console.log('prancha ok');
  await browser.close();
})();
