// Gera os PDFs, o JPG de cada página e as pranchas. Antes: python3 gerar.py
// Uso: NODE_PATH=<node_modules com playwright> node build.js [formaturas|parceiros|uma-pagina]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const SRC = __dirname, OUT = path.resolve(SRC, '..');
const DOCS = {
  formaturas: { html: 'formaturas.html', pdf: 'WH-Drinks-Formaturas', w: 844, h: 1500 },
  parceiros: { html: 'parceiros.html', pdf: 'WH-Drinks-Parceiros', w: 844, h: 1500 },
  'uma-pagina': { html: 'uma-pagina.html', pdf: 'WH-Drinks-Formaturas-1-pagina', w: 1080, h: 1350, png: true },
};
(async () => {
  const want = process.argv.slice(2).filter(a => DOCS[a]); const keys = want.length ? want : Object.keys(DOCS);
  const browser = await chromium.launch();
  for (const k of keys) {
    const d = DOCS[k];
    const ctx = await browser.newContext({ viewport: { width: d.w, height: d.h }, deviceScaleFactor: d.png ? 1 : 1.5 });
    const page = await ctx.newPage();
    page.on('pageerror', e => console.log('[pageerror]', e.message));
    page.on('requestfailed', r => console.log('[falhou]', r.url()));
    await page.goto('file://' + path.join(SRC, d.html), { waitUntil: 'networkidle' });
    const rep = await page.evaluate(async () => {
      for (const s of window.FONT_CHECKS) { try { await document.fonts.load(s, 'Açúcar é'); } catch (e) {} }
      await document.fonts.ready;
      const over = [...document.querySelectorAll('.pg')].map((p, i) => {
        const r = p.getBoundingClientRect(); const bad = [];
        p.querySelectorAll('*').forEach(el => { const b = el.getBoundingClientRect(); if (b.width && b.height && !el.closest('.ph') && (b.right > r.right + 1 || b.bottom > r.bottom - 20 || b.left < r.left - 1)) bad.push(el.tagName + '.' + el.className + ':' + (el.textContent || '').trim().slice(0, 24)); });
        const small = [...p.querySelectorAll('.ph')].filter(e => e.getBoundingClientRect().height < 150).length;
        return (bad.length || small) ? (i + 1) + ' -> ' + bad.slice(0, 4).join(' | ') + (small ? ' [foto espremida]' : '') : null; }).filter(Boolean);
      return { fonts: window.FONT_CHECKS.map(s => [s, document.fonts.check(s, 'Açúcar é')]), imgs: [...document.images].filter(i => !i.naturalWidth).map(i => i.src), over };
    });
    for (const [s, ok] of rep.fonts) if (!ok) { console.error('FONTE NAO CARREGOU: ' + s); process.exit(1); }
    if (rep.imgs.length) { console.error('IMAGEM QUEBRADA', rep.imgs); process.exit(1); }
    if (rep.over.length) console.log('[conferir]', k, rep.over);
    const dir = path.join(OUT, 'paginas'); fs.mkdirSync(dir, { recursive: true });
    const pages = await page.$$('.pg'); const shots = [];
    for (let i = 0; i < pages.length; i++) { const f = path.join(dir, `${k}-${String(i + 1).padStart(2, '0')}.jpg`); await pages[i].screenshot({ path: f, type: 'jpeg', quality: 88 }); shots.push(f);
      if (d.png) await pages[i].screenshot({ path: path.join(OUT, d.pdf + '.png') }); }
    const pdf = path.join(OUT, d.pdf + '.pdf');
    await page.pdf({ path: pdf, width: d.w + 'px', height: d.h + 'px', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, preferCSSPageSize: true });
    if (!d.png) {
      const tw = 330, th = Math.round(tw * d.h / d.w), cols = 6;
      const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#2b2b2b;padding:30px;font:600 20px/1 sans-serif;color:#eee}h1{font-size:20px;margin:0 0 20px;letter-spacing:.06em}.g{display:grid;grid-template-columns:repeat(${cols},${tw}px);gap:14px}img{width:${tw}px;height:${th}px;display:block}</style><h1>WH DRINKS · ${k.toUpperCase()} · ${pages.length} páginas</h1><div class="g">${shots.map(s => `<img src="file://${s}">`).join('')}</div>`;
      const tmp = path.join(SRC, '.prancha.html'); fs.writeFileSync(tmp, html);
      const p2 = await browser.newPage(); await p2.setViewportSize({ width: cols * tw + (cols - 1) * 14 + 60, height: 900 }); await p2.goto('file://' + tmp);
      await p2.screenshot({ path: path.join(dir, `prancha-${k}.jpg`), type: 'jpeg', quality: 86, fullPage: true }); fs.unlinkSync(tmp); await p2.close();
    }
    console.log(`${k}: ${pages.length} pág. -> ${d.pdf}.pdf (${(fs.statSync(pdf).size / 1048576).toFixed(2)} MB)`);
    await ctx.close();
  }
  await browser.close();
})();
