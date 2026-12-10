// uso: node quadros.js <v> <g> <saida.jpg> t1 t2 ...  -> mosaico de conferência (quadros em 1/4)
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs'), { execSync } = require('child_process');
(async () => {
  const [v, g, out, ...ts] = process.argv.slice(2);
  const tmp = out + '_d'; fs.rmSync(tmp, { recursive: true, force: true }); fs.mkdirSync(tmp, { recursive: true });
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('pageerror', e => console.log('ERR', e.message));
  await pg.goto('file://' + path.join(__dirname, 'index.html') + `?v=${v}&g=${g}&ad=${process.env.AD ? 1 : 0}`);
  await pg.evaluate(() => window.ready());
  const el = await pg.$('#st');
  let i = 0;
  for (const t of ts) { await pg.evaluate(f => window.renderFrame(f), Math.round(+t * 30)); await el.screenshot({ path: `${tmp}/${String(i++).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 85 }); }
  await b.close();
  const cols = Math.min(6, ts.length), rows = Math.ceil(ts.length / cols);
  execSync(`ffmpeg -v error -y -pattern_type glob -i '${tmp}/*.jpg' -vf "scale=270:480,drawtext=fontfile=/usr/share/fonts/opentype/inter/Inter-Bold.otf:text='%{n}':x=6:y=6:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6,tile=${cols}x${rows}" -frames:v 1 ${out}`);
})();
