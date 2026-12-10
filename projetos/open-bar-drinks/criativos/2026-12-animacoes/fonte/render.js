// uso: node render.js <v> <g:A|B> <de> <ate> <pasta> [ad]   -> quadros JPG 1080x1920 a 30 fps
// também grava <pasta>/../cues-<v><g>.json (efeitos e trilha, lidos do próprio roteiro animado)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const [v, g, a, z, out, ad] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => { if (m.type() === 'error') console.log('console:', m.text()); });
  await pg.goto('file://' + path.join(__dirname, 'index.html') + `?v=${v}&g=${g}&ad=${ad === 'ad' ? 1 : 0}`);
  const info = await pg.evaluate(() => window.ready());
  fs.writeFileSync(path.join(out, '..', `cues-${v}${g}.json`), JSON.stringify(info));
  const A = +a, Z = Math.min(+z, Math.round(info.dur * 30));
  const el = await pg.$('#st');
  for (let f = A; f < Z; f++) {
    await pg.evaluate(f => window.renderFrame(f), f);
    await el.screenshot({ path: path.join(out, String(f).padStart(4, '0') + '.jpg'), type: 'jpeg', quality: 92 });
  }
  await b.close();
})();
