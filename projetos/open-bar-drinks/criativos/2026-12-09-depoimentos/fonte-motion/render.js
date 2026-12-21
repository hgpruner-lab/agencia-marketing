// uso: node render.js <D01> <de> <ate> <pasta-saida> [variante-do-titulo]   (quadros a 30 fps, JPG)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const S = __dirname; const [c, a, z, out, hv] = process.argv.slice(2);
  const clips = process.env.CLIPS || path.join(S, 'clips');
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('console', x => console.log('console:', x.text())); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('file://' + path.join(S, 'comp.html') + '?v=' + c + '&hv=' + (hv || 0) + (process.env.CAPA ? '&capa=1' : '') + (process.env.PROP ? '&prop=1' : '') + (process.env.AD ? '&ad=1' : '') + '&clips=' + encodeURIComponent('file://' + clips));
  await pg.evaluate(async () => {
    const fams = ['700 80px "Playfair Display"', 'italic 700 80px "Playfair Display"', '900 80px "Playfair Display"', 'italic 900 80px "Playfair Display"',
      '500 40px "Inter Tight"', '600 40px "Inter Tight"', '700 40px "Inter Tight"'];
    for (const f of fams) await document.fonts.load(f, 'ÁãçõWH“”✦'); await document.fonts.ready;
    await Promise.all([...document.images].filter(i => i.src && !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; })));
  });
  for (let f = +a; f < +z; f++) {
    await pg.evaluate(f => window.renderFrame(f), f);
    await pg.screenshot({ path: path.join(out, String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 93 });
  }
  await b.close();
})();
