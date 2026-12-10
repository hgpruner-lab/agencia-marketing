// uso: node render-carrossel.js P03 [altura] [pasta-saida]  -> render/P03-01.png ... (1080 x 1350; com 1920 grava P06-st-01.png ...)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const S = __dirname; const c = process.argv[2]; const h = +(process.argv[3] || 1350);
  const out = process.argv[4] || path.join(S, '..', 'render'); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: h }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('requestfailed', r => console.log('FALHOU', r.url()));
  await pg.goto('file://' + path.join(S, 'carrossel.html') + '?c=' + c + '&h=' + h);
  await pg.evaluate(async () => {
    for (const f of ['700 80px "Noto Serif Display"', 'italic 600 80px "Noto Serif Display"', '400 30px Inter', '500 30px Inter', '600 30px Inter', '700 30px Inter'])
      await document.fonts.load(f, 'ÁÃÇÕÉÊ“”áãçõ'); await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
  });
  const els = await pg.$$('section.s');
  for (let i = 0; i < els.length; i++) {
    const f = path.join(out, `${c}${h > 1500 ? '-st' : ''}-${String(i + 1).padStart(2, '0')}.png`);
    await els[i].screenshot({ path: f }); console.log(f);
  }
  await b.close();
})();
