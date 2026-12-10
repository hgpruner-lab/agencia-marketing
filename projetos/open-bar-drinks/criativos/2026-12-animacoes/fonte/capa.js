// uso: node capa.js <v> <g> <t> <saida.png>  -> capa em PNG (quadro escolhido, sem compressão)
const { chromium } = require('/opt/node-tools/node_modules/playwright'); const path = require('path');
(async () => { const [v, g, t, out] = process.argv.slice(2);
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto('file://' + path.join(__dirname, 'index.html') + `?v=${v}&g=${g}&capa=1`); await pg.evaluate(() => window.ready());
  await pg.evaluate(f => window.renderFrame(f), Math.round(+t * 30)); await (await pg.$('#st')).screenshot({ path: out }); await b.close(); })();
