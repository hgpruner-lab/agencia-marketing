// Renderiza os 8 stories (1080x1920) nas versões postar/ e guia/ e monta a prancha (versão postar).
// Uso (de dentro de stories-A/): node render-stories.js
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const dir = __dirname;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });

  for (const mode of ['postar', 'guia']) {
    const page = await ctx.newPage();
    page.on('pageerror', e => console.log('[pageerror]', e.message));
    page.on('console', m => { if (m.type() === 'error') console.log('[console]', m.text()); });
    await page.goto('file://' + path.join(dir, 'index.html') + '?mode=' + mode, { waitUntil: 'networkidle' });
    // Confere se as fontes de verdade carregaram (nada de fallback silencioso)
    const report = await page.evaluate(async () => {
      const specs = window.FONT_CHECKS || [];
      for (const s of specs) { try { await document.fonts.load(s); } catch (e) {} }
      await document.fonts.ready;
      const loaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family.replace(/['"]/g, ''));
      return specs.map(s => {
        const fam = s.replace(/^.*?\d+px\s+/, '').replace(/['"]/g, '').trim();
        return { spec: s, ok: document.fonts.check(s) && loaded.includes(fam) };
      });
    });
    let ok = report.length > 0;
    for (const r of report) { if (!r.ok) ok = false; if (mode === 'postar') console.log((r.ok ? 'OK   ' : 'FALHA') + ' ' + r.spec); }
    if (!ok) { console.error('Fonte nao carregou. Abortando.'); await browser.close(); process.exit(1); }

    // Checagem de texto cortado / fora da área segura (250 px no topo, 300 px embaixo)
    const issues = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll('.story').forEach((s, i) => {
        const sr = s.getBoundingClientRect();
        s.querySelectorAll('h1,.sub,.kicker,.top,.foot,.abs,.panel').forEach(el => {
          if (el.closest('.g')) return;
          const r = el.getBoundingClientRect();
          if (!r.height || !(el.textContent || '').trim()) return;
          const t = r.top - sr.top, b = r.bottom - sr.top;
          if (t < 250 || b > 1620 || r.left < sr.left || r.right > sr.right) out.push(`S${i + 1}: "${el.textContent.trim().slice(0, 40)}" fora da área (${Math.round(t)}–${Math.round(b)})`);
          if (el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).whiteSpace === 'nowrap') out.push(`S${i + 1}: texto estourando a largura`);
        });
      });
      return out;
    });
    issues.forEach(m => console.log('[area]', mode, m));

    const stories = await page.$$('.story');
    fs.mkdirSync(path.join(dir, mode), { recursive: true });
    for (let i = 0; i < stories.length; i++) {
      await stories[i].screenshot({ path: path.join(dir, mode, `story-${String(i + 1).padStart(2, '0')}.png`) });
    }
    console.log(`${stories.length} stories salvos em ${mode}/`);
    await page.close();
  }

  // S8 alternativa sem figurinha de link (versão postar)
  {
    const page = await ctx.newPage();
    await page.goto('file://' + path.join(dir, 'index.html') + '?mode=postar&nolink=1', { waitUntil: 'networkidle' });
    await page.evaluate(async () => { for (const s of window.FONT_CHECKS) await document.fonts.load(s); await document.fonts.ready; });
    const st = await page.$$('.story');
    await st[7].screenshot({ path: path.join(dir, 'postar', 'story-08-sem-link.png') });
    console.log('story-08-sem-link.png salvo em postar/');
    await page.close();
  }

  // Prancha: 8 lado a lado (versão postar)
  const W = 360, H = 640, gap = 20, pad = 40;
  const imgs = Array.from({ length: 8 }, (_, i) => path.join(dir, 'postar', `story-${String(i + 1).padStart(2, '0')}.png`));
  const labels = ['S1 · 08h30 · bastidor', 'S2 · 09h30 · enquete', 'S3 · 10h30 · quiz', 'S4 · 11h15 · carrossel', 'S5 · 14h00 · Reels', 'S6 · 16h00 · depoimento', 'S7 · 18h00 · perguntas', 'S8 · 20h00 · degustação'];
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    body{margin:0;background:#111;padding:${pad}px;font:600 20px/1 sans-serif;color:#999}
    h1{margin:0 0 24px;font-size:26px;color:#ddd;letter-spacing:.04em}
    .g{display:grid;grid-template-columns:repeat(8,${W}px);gap:${gap}px}
    img{width:${W}px;height:${H}px;display:block;border-radius:10px}
    p{margin:12px 0 0}
  </style></head><body><h1>WH DRINKS · STORIES 02.12 · ESTILO A (versão postar)</h1><div class="g">${imgs.map((s, i) => `<div><img src="file://${s}"><p>${labels[i]}</p></div>`).join('')}</div></body></html>`;
  const tmp = path.join(dir, '.prancha.html');
  fs.writeFileSync(tmp, html);
  const p2 = await ctx.newPage();
  await p2.setViewportSize({ width: pad * 2 + W * 8 + gap * 7, height: 780 });
  await p2.goto('file://' + tmp, { waitUntil: 'load' });
  await p2.screenshot({ path: path.join(dir, 'prancha-stories-A.jpg'), type: 'jpeg', quality: 88, fullPage: true });
  fs.unlinkSync(tmp);
  console.log('prancha ok');
  await browser.close();
})();
