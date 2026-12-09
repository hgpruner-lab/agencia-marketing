// Gera PDFs (para enviar + trabalho), JPG de cada página e pranchas.
// Uso: node build.js [formaturas|parceiros|uma-pagina ...]   (sem argumento = tudo)
// Precisa de: playwright (npm) e Chromium. WhatsApp: preencher em config.js.
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const SRC = __dirname, OUT = path.resolve(SRC, '..');
const DOCS = {
  formaturas: { html: 'formaturas.html', pdf: 'WH-Drinks-Formaturas', w: 1920, h: 1080 },
  parceiros: { html: 'parceiros.html', pdf: 'WH-Drinks-Parceiros', w: 1920, h: 1080 },
  'uma-pagina': { html: 'uma-pagina.html', pdf: 'WH-Drinks-Formaturas-1-pagina', w: 1080, h: 1350, png: true },
};
(async () => {
  const want = process.argv.slice(2).filter(a => DOCS[a]); const keys = want.length ? want : Object.keys(DOCS);
  const browser = await chromium.launch();
  for (const k of keys) for (const modo of ['enviar', 'trabalho']) {
    const d = DOCS[k];
    const ctx = await browser.newContext({ viewport: { width: d.w, height: d.h }, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on('pageerror', e => console.log('[pageerror]', e.message));
    page.on('requestfailed', r => console.log('[falhou]', r.url()));
    await page.goto('file://' + path.join(SRC, d.html) + '?modo=' + modo, { waitUntil: 'networkidle' });
    const rep = await page.evaluate(async () => {
      for (const s of window.FONT_CHECKS) { try { await document.fonts.load(s, 'Açúcar é'); } catch (e) {} }
      await document.fonts.ready;
      const over = [...document.querySelectorAll('.page')].filter(p => getComputedStyle(p).display !== 'none').map((p, i) => {
        const r = p.getBoundingClientRect(); const bad = [];
        p.querySelectorAll('h1,h2,h3,p,li,.fact,.btn,.pend,.slot,.contato').forEach(el => { const b = el.getBoundingClientRect(); if (b.width && (b.right > r.right + 1 || b.bottom > r.bottom + 1 || b.left < r.left - 1)) bad.push(el.tagName + ':' + el.textContent.slice(0, 30)); });
        return bad.length ? (i + 1) + ' -> ' + bad.join(' | ') : null; }).filter(Boolean);
      return { fonts: window.FONT_CHECKS.map(s => [s, document.fonts.check(s, 'Açúcar é')]), imgs: [...document.images].filter(i => !i.naturalWidth).map(i => i.src), over };
    });
    for (const [s, ok] of rep.fonts) if (!ok) { console.error('FONTE NAO CARREGOU: ' + s); process.exit(1); }
    if (rep.imgs.length) { console.error('IMAGEM QUEBRADA', rep.imgs); process.exit(1); }
    if (rep.over.length) console.log('[vazando]', k, modo, rep.over);
    const dirPng = path.join(OUT, 'paginas', modo === 'enviar' ? '' : 'trabalho'); fs.mkdirSync(dirPng, { recursive: true });
    const pages = await page.$$('.page'); let n = 0; const shots = [];
    for (const p of pages) { if (!(await p.isVisible())) continue; n++;
      const f = path.join(dirPng, `${k}-${String(n).padStart(2, '0')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 90 }); shots.push(f);
      if (d.png && modo === 'enviar') await p.screenshot({ path: path.join(OUT, d.pdf + '.png') }); }
    const pdf = modo === 'enviar' ? path.join(OUT, d.pdf + '.pdf') : path.join(OUT, 'trabalho', d.pdf + '-TRABALHO.pdf');
    fs.mkdirSync(path.dirname(pdf), { recursive: true });
    await page.pdf({ path: pdf, width: d.w + 'px', height: d.h + 'px', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 }, preferCSSPageSize: true });
    // prancha
    if (!d.png) {
      const tw = 640, th = Math.round(tw * d.h / d.w);
      const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#111;padding:36px;font:600 20px/1 sans-serif;color:#ddd}h1{font-size:22px;margin:0 0 22px;letter-spacing:.06em}.g{display:grid;grid-template-columns:repeat(3,${tw}px);gap:18px}img{width:${tw}px;height:${th}px;display:block}</style><h1>WH DRINKS · ${k.toUpperCase()} · ${modo === 'enviar' ? 'PARA ENVIAR' : 'VERSÃO DE TRABALHO'} · ${n} páginas</h1><div class="g">${shots.map(s => `<img src="file://${s}">`).join('')}</div>`;
      const tmp = path.join(SRC, '.prancha.html'); fs.writeFileSync(tmp, html);
      const p2 = await ctx.newPage(); await p2.setViewportSize({ width: tw * 3 + 36 + 72, height: 900 }); await p2.goto('file://' + tmp);
      await p2.screenshot({ path: path.join(OUT, 'paginas', `prancha-${k}${modo === 'enviar' ? '' : '-trabalho'}.jpg`), type: 'jpeg', quality: 86, fullPage: true }); fs.unlinkSync(tmp);
    }
    console.log(`${k} [${modo}]: ${n} pág. -> ${path.relative(OUT, pdf)} (${(fs.statSync(pdf).size / 1048576).toFixed(2)} MB)`);
    await ctx.close();
  }
  await browser.close();
})();
