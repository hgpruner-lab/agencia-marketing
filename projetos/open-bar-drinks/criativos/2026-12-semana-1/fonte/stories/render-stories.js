// uso: node render-stories.js [ST01-3 ...]  -> render/stories/<id>.png (1080 x 1920) + render/stories/prancha-stories.png
// Confere: fontes carregadas, texto da arte x `texto_na_arte` do JSON, texto dentro da area segura (250 a 1650 px).
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const path = require('path'), fs = require('fs');
const S = __dirname;
const OUT = path.join(S, '..', '..', 'render', 'stories');
const JSONF = path.join(S, '..', '..', '..', '..', 'calendario', '2026-12-mes-conteudo', 'legendas-semana-1.json');
const norm = t => t.replace(/[\s:·.,“”"()]+/g, ' ').trim().toLowerCase();
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const only = process.argv.slice(2);
  const leg = Object.fromEntries(JSON.parse(fs.readFileSync(JSONF, 'utf8')).map(x => [x.id, x]));
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('requestfailed', r => console.log('FALHOU', r.url()));
  await pg.goto('file://' + path.join(S, 'stories.html'));
  const fontes = await pg.evaluate(async () => {
    const F = ['700 80px "Noto Serif Display"', 'italic 500 80px "Noto Serif Display"', '400 30px Inter', '500 30px Inter', '600 30px Inter', '700 30px Inter'];
    for (const f of F) await document.fonts.load(f, 'ÁÃÇÕÉÊ“”áãçõ'); await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
    return F.map(f => f + ': ' + document.fonts.check(f));
  });
  console.log(fontes.join('\n'));
  const meta = await pg.evaluate(() => STORIES.map(s => ({ id: s.id, sticker: !!s.sticker, fixo: s.textoFixo || null })));
  const els = await pg.$$('section.s');
  const files = [];
  for (let i = 0; i < els.length; i++) {
    const m = meta[i];
    if (only.length && !only.includes(m.id)) continue;
    // texto x JSON
    const arte = await els[i].evaluate(e => e.innerText);
    const ref = m.fixo || (leg[m.id] ? leg[m.id].texto_na_arte : null);
    if (!ref) console.log(`!! ${m.id}: nao esta no JSON`);
    else {
      const falta = ref.split('\n').map(l => l.trim()).filter(Boolean).filter(l => !norm(arte).includes(norm(l)));
      console.log(falta.length ? `!! ${m.id}: texto da arte nao bate com o JSON -> ${falta.join(' | ')}` : `ok ${m.id}: texto = ${m.fixo ? 'versao corrigida (Revisora item 5)' : 'JSON'}`);
      if (m.fixo && leg[m.id] && norm(leg[m.id].texto_na_arte) !== norm(m.fixo)) console.log(`   aviso ${m.id}: o JSON ainda diz "${leg[m.id].texto_na_arte}"`);
    }
    // area segura
    const fora = await els[i].evaluate(e => {
      const top = e.getBoundingClientRect().top, r = [];
      e.querySelectorAll('.sig,.txt,.mid > *,.hd,ul,.beba').forEach(n => {
        const b = n.getBoundingClientRect(); if (!b.height) return;
        const y0 = b.top - top, y1 = b.bottom - top;
        if (y0 < 250 || y1 > 1650) r.push(`${n.className || n.tagName} ${Math.round(y0)}-${Math.round(y1)}`);
      });
      return r;
    });
    if (fora.length) console.log(`!! ${m.id}: fora da area segura: ${fora.join('; ')}`);
    const f = path.join(OUT, `${m.id}${m.sticker ? '-sticker' : ''}.png`);
    await els[i].screenshot({ path: f }); files.push(f); console.log(f);
  }
  // prancha
  if (!only.length) {
    const all = meta.map(m => path.join(OUT, `${m.id}${m.sticker ? '-sticker' : ''}.png`));
    const cols = 6, w = 300, hh = 533, gap = 24, lab = 44;
    const rows = Math.ceil(all.length / cols);
    const html = `<html><body style="margin:0;background:#12100d;font:600 18px Inter,sans-serif;color:#c9a25e">
      <div style="padding:${gap}px;display:grid;grid-template-columns:repeat(${cols},${w}px);gap:${gap}px">
      ${all.map((f, i) => `<div><img src="file://${f}" style="width:${w}px;height:${hh}px;display:block"><div style="height:${lab}px;line-height:${lab}px;letter-spacing:.12em">${meta[i].id}${meta[i].sticker ? ' · sticker' : ''}</div></div>`).join('')}
      </div></body></html>`;
    const pf = path.join(OUT, '_prancha.html'); fs.writeFileSync(pf, html);
    const p2 = await b.newPage({ viewport: { width: cols * w + (cols + 1) * gap, height: rows * (hh + lab) + (rows + 1) * gap } });
    await p2.goto('file://' + pf); await p2.waitForTimeout(300);
    await p2.screenshot({ path: path.join(OUT, 'prancha-stories.png'), fullPage: true }); fs.unlinkSync(pf);
    console.log(path.join(OUT, 'prancha-stories.png'));
  }
  await b.close();
})();
