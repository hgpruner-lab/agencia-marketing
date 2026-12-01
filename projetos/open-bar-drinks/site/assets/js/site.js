/* WH Drinks · site de teste */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  /* ---------- WhatsApp: número e textos num lugar só ---------- */
  // [PREENCHER] número real do WhatsApp comercial (só dígitos, com 55 + DDD). Este é FICTÍCIO.
  var WA_NUMERO = '5548999999999';
  var WA_TEXTOS = {
    deg: 'Oi! Vim pelo site e quero agendar minha degustação cortesia 🍸 (site)',
    orc: 'Oi! Vim pelo site e quero um orçamento de open bar para o meu evento 🥂 (site)'
  };
  window.dataLayer = window.dataLayer || [];
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    var tipo = a.getAttribute('data-wa');
    a.href = 'https://wa.me/' + WA_NUMERO + '?text=' + encodeURIComponent(WA_TEXTOS[tipo] || WA_TEXTOS.deg);
    a.target = '_blank';
    a.rel = 'noopener';
    a.addEventListener('click', function () {
      // Evento para GTM / Meta Pixel (o Dev conecta; nenhum ID aqui).
      window.dataLayer.push({ event: 'clique_whatsapp', tipo: tipo, origem: a.getAttribute('data-origem') || '' });
      if (typeof window.fbq === 'function') window.fbq('track', 'Contact', { content_name: tipo });
    });
  });

  /* ---------- Imagens ----------
     FOTOS = 'locais'  -> usa os arquivos de assets/img/ (hero.jpg, shaker.jpg, sem-alcool.jpg)
     FOTOS = 'remotas' -> usa as URLs geradas na ElevenLabs (só para o teste; expiram em 01/12/2026 ~21h UTC)
     FOTOS = 'nenhuma' -> só a arte em CSS (fallback)
     Na URL, ?fotos=locais|remotas|nenhuma sobrepõe a escolha. */
  var FOTOS = 'locais';
  var EXPIRA_REMOTAS = 1796158800000;
  var qs = (location.search.match(/[?&]fotos=(\w+)/) || [])[1];
  if (qs) FOTOS = qs;
  if (FOTOS === 'remotas' && Date.now() > EXPIRA_REMOTAS) FOTOS = 'nenhuma';
  document.querySelectorAll('img[data-src]').forEach(function (img) {
    var box = img.parentElement;
    var nome = img.getAttribute('data-src').split('/').pop().replace(/\.\w+$/, '');
    var art = nome === 'hero' ? 'art-hero' : nome === 'shaker' ? 'art-shaker' : 'art-sem';
    function semFoto() { box.classList.add('no-img', art); }
    if (FOTOS === 'nenhuma') { semFoto(); return; }
    img.addEventListener('error', semFoto, { once: true });
    img.src = FOTOS === 'remotas' ? img.getAttribute('data-remote') : img.getAttribute('data-src');
  });

  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Entrada do hero ---------- */
  requestAnimationFrame(function () { setTimeout(function () { doc.classList.add('is-loaded'); }, 80); });

  /* ---------- Revelações na rolagem ---------- */
  var alvos = document.querySelectorAll('.reveal, .steps li');
  if ('IntersectionObserver' in window && !reduz) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    alvos.forEach(function (el, i) {
      var irmaos = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(irmaos, 6) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    alvos.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Nav sólida, botão flutuante e paralaxe ---------- */
  var nav = document.querySelector('.nav');
  var flutuante = document.querySelector('.wa-float');
  var hero = document.querySelector('.hero');
  var para = reduz ? [] : Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('is-solid', y > 40);
    flutuante.classList.toggle('is-on', y > hero.offsetHeight * 0.6);
    var vh = window.innerHeight;
    para.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var f = parseFloat(el.getAttribute('data-parallax')) || 0.1;
      var alvo = el.querySelector('img') || el;
      var d = (r.top + r.height / 2 - vh / 2) * -f;
      alvo.style.translate = '0 ' + d.toFixed(1) + 'px';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- Fumaça de alecrim no hero (canvas leve) ---------- */
  var cv = document.querySelector('.hero-smoke');
  if (cv && !reduz && cv.getContext) {
    var ctx = cv.getContext('2d');
    var W, H, DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    var parts = [];
    var sprite = document.createElement('canvas');
    sprite.width = sprite.height = 128;
    var sc = sprite.getContext('2d');
    var g = sc.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, 'rgba(255,226,180,0.20)');
    g.addColorStop(0.5, 'rgba(232,176,75,0.07)');
    g.addColorStop(1, 'rgba(232,176,75,0)');
    sc.fillStyle = g; sc.fillRect(0, 0, 128, 128);

    function size() {
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * DPR; cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    function nova(inicio) {
      var mobile = W < 640;
      return {
        x: W * (mobile ? 0.72 : 0.68) + (Math.random() - 0.5) * W * 0.08,
        y: H * (mobile ? 0.42 : 0.62) + (Math.random() - 0.5) * 30,
        r: 40 + Math.random() * 60,
        vx: (Math.random() - 0.3) * 0.25,
        vy: -(0.25 + Math.random() * 0.45),
        a: 0, vida: inicio ? Math.random() * 600 : 0, max: 520 + Math.random() * 300,
        fase: Math.random() * Math.PI * 2
      };
    }
    size();
    for (var i = 0; i < 34; i++) parts.push(nova(true));
    window.addEventListener('resize', size);
    var visivel = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visivel = es[0].isIntersecting; }).observe(cv);
    }
    (function loop() {
      if (visivel && !document.hidden) {
        ctx.clearRect(0, 0, W, H);
        for (var k = 0; k < parts.length; k++) {
          var p = parts[k];
          p.vida++;
          p.fase += 0.012;
          p.x += p.vx + Math.sin(p.fase) * 0.35;
          p.y += p.vy;
          p.r += 0.32;
          var t = p.vida / p.max;
          p.a = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
          if (p.vida > p.max) { parts[k] = nova(false); continue; }
          ctx.globalAlpha = Math.max(0, p.a) * 0.9;
          ctx.drawImage(sprite, p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(loop);
    })();
  }

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
