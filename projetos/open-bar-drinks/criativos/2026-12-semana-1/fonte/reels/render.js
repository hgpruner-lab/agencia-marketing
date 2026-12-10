// uso: node render.js <P46> <de> <ate> <pasta-saida> [variante-do-titulo]   (quadros a 30 fps, JPG). CAPA=1 tira a legenda de apoio.
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const S = __dirname; const [c, a, z, out, hv] = process.argv.slice(2);
  const clips = process.env.CLIPS; fs.mkdirSync(out, { recursive: true });
  const d = JSON.parse(fs.readFileSync(path.join(S, 'data', c + '.json'))); fs.writeFileSync(path.join(S, 'data', c + '.js'), 'window.DATA=' + JSON.stringify(d) + ';\n');
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('console', x => console.log('console:', x.text())); pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('file://' + path.join(S, 'comp.html') + '?v=' + c + '&hv=' + (hv || 0) + (process.env.CAPA ? '&capa=1' : '') + '&clips=' + encodeURIComponent('file://' + clips));
  await pg.evaluate(async () => {
    for (const f of ['700 80px "Noto Serif Display"', 'italic 700 80px "Noto Serif Display"', 'italic 600 80px "Noto Serif Display"', '600 40px Inter', '700 40px Inter'])
      await document.fonts.load(f, 'ÁãçõéíWH✦'); await document.fonts.ready;
    await Promise.all([...document.images].filter(i => i.src && !i.complete).map(i => new Promise(r => { i.onload = i.onerror = r; })));
  });
  for (let f = +a; f < +z; f++) {
    await pg.evaluate(f => window.renderFrame(f), f);
    await pg.screenshot({ path: path.join(out, String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 93 });
  }
  await b.close();
})();
