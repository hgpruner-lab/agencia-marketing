// Ícones desenhados para a WH Drinks: todos no mesmo grid (200x200), mesmo traço, pontas redondas.
// ICON(nome, {size, sw, color, fill, font}) devolve o SVG em texto.
(function () {
  const P = {
    // taça coupé com casca de limão
    coupe: f => `
      <path d="M34 62 H166"/>
      <path d="M34 62 C40 112 160 112 166 62"/>
      <path d="M50 76 C70 86 130 86 150 76" opacity=".55"/>
      <path d="M100 100 V164"/>
      <path d="M66 170 C82 162 118 162 134 170"/>
      <path d="M150 62 C156 40 176 34 186 44 C176 46 166 52 160 62"/>`,
    // copo baixo com gelo e rodela de limão
    rocks: f => `
      <path d="M52 74 L62 168 H138 L148 74"/>
      <path d="M66 150 H134"/>
      <path d="M76 98 l26 -6 l6 26 l-26 6 z"/>
      <path d="M104 116 l22 4 l-4 22 l-22 -4 z"/>
      <path d="M126 74 A30 30 0 0 1 186 74 Z" ${f ? `fill="${f}"` : ''}/>
      <path d="M156 74 L136 54 M156 74 L156 46 M156 74 L176 54"/>`,
    // prancheta com checklist
    clipboard: f => `
      <path d="M56 42 H144 V176 H56 Z" ${f ? `fill="${f}"` : ''}/>
      <path d="M82 42 V30 H118 V42"/>
      <path d="M72 76 l8 8 l14 -16"/><path d="M106 78 H130"/>
      <path d="M72 108 l8 8 l14 -16"/><path d="M106 110 H130"/>
      <path d="M72 140 l8 8 l14 -16"/><path d="M106 142 H130"/>`,
    // duas coqueteleiras atrás do balcão (equipe)
    shakers: f => `
      <path d="M50 34 H70 L68 46 H52 Z"/>
      <path d="M46 48 H74 L70 68 H50 Z"/>
      <path d="M44 70 H76 L70 140 H50 Z" ${f ? `fill="${f}"` : ''}/>
      <path d="M118 34 H138 L136 46 H120 Z"/>
      <path d="M114 48 H142 L138 68 H118 Z"/>
      <path d="M112 70 H144 L138 140 H118 Z" ${f ? `fill="${f}"` : ''}/>
      <path d="M26 148 H174"/>
      <path d="M36 148 V176 M164 148 V176"/>
      <path d="M86 92 C92 86 96 86 100 92 M84 108 C92 100 98 100 104 108" opacity=".55"/>`,
    // relógio com ponteiro "esticando"
    clock: f => `
      <circle cx="100" cy="106" r="66" ${f ? `fill="${f}"` : ''}/>
      <path d="M100 106 V64"/><path d="M100 106 L130 122"/>
      <path d="M100 46 V54 M160 106 H152 M100 166 V158 M40 106 H48"/>
      <path d="M78 30 H122"/><path d="M100 30 V40"/>
      <path d="M168 54 C182 70 186 92 182 112" stroke-dasharray="2 10"/>
      <path d="M176 104 l6 10 l8 -8"/>`,
    // copo alto com hortelã e canudo (sem álcool)
    mint: f => `
      <path d="M62 64 L72 176 H128 L138 64"/>
      <path d="M68 96 H132" opacity=".55"/>
      <path d="M118 26 L104 140"/>
      <path d="M78 66 C62 44 70 22 94 26 C96 48 90 60 78 66 Z" ${f ? `fill="${f}"` : ''}/>
      <path d="M78 66 C80 50 86 38 94 26"/>
      <path d="M86 66 C100 52 120 54 130 66 C116 74 98 74 86 66 Z"/>`,
    // taça com etiqueta "&" (cardápio personalizado)
    tag: f => `
      <path d="M44 48 H120"/>
      <path d="M44 48 C46 100 118 100 120 48"/>
      <path d="M82 92 V160"/>
      <path d="M54 168 C70 160 94 160 110 168"/>
      <path d="M120 54 C134 64 140 74 140 84"/>
      <path d="M128 84 H174 V140 H128 Z" transform="rotate(8 151 112)" ${f ? `fill="${f}"` : ''}/>
      <circle cx="140" cy="92" r="4" transform="rotate(8 151 112)"/>
      <text x="152" y="128" text-anchor="middle" transform="rotate(8 151 112)" stroke="none" fill="currentColor" style="font:italic 700 34px FONT">&amp;</text>`,
    // três pinos de mapa em rota (PR, SC, RS)
    pins: f => `
      <path d="M40 150 C70 120 130 170 160 120" stroke-dasharray="3 11"/>
      ${[[40, 96], [100, 128], [160, 80]].map(([x, y]) => `
        <path d="M${x} ${y + 44} C${x - 22} ${y + 18} ${x - 22} ${y - 8} ${x} ${y - 10} C${x + 22} ${y - 8} ${x + 22} ${y + 18} ${x} ${y + 44} Z" ${f ? `fill="${f}"` : ''}/>
        <circle cx="${x}" cy="${y + 8}" r="7"/>`).join('')}`,
    // três pinos na vertical, de norte a sul (PR, SC, RS)
    pinsV: f => `
      <path d="M80 70 C84 84 92 80 104 80" stroke-dasharray="2 9"/><path d="M112 126 C110 136 96 134 88 140" stroke-dasharray="2 9"/>
      ${[[78, 30, 'PR'], [112, 86, 'SC'], [84, 146, 'RS']].map(([x, y, t]) => `
        <path d="M${x} ${y + 34} C${x - 17} ${y + 14} ${x - 17} ${y - 6} ${x} ${y - 8} C${x + 17} ${y - 6} ${x + 17} ${y + 14} ${x} ${y + 34} Z" ${f ? `fill="${f}"` : ''}/>
        <circle cx="${x}" cy="${y + 6}" r="5"/>
        <text x="${x + 26}" y="${y + 16}" stroke="none" fill="currentColor" style="font:italic 700 26px FONT">${t}</text>`).join('')}`,
    // tábua de degustação com três copinhos
    tasting: f => `
      <path d="M22 150 H178"/><path d="M30 150 V164 H170 V150"/>
      <path d="M38 96 L44 148 H72 L78 96 Z" ${f ? `fill="${f}"` : ''}/>
      <path d="M86 84 L92 148 H120 L126 84 Z"/>
      <path d="M134 96 L140 148 H168 L174 96 Z" ${f ? `fill="${f}"` : ''}/>
      <path d="M90 108 H122" opacity=".55"/>
      <path d="M150 70 l8 10 l18 -26"/>`,
    // marcador (salvar)
    bookmark: f => `<path d="M62 28 H138 V176 L100 142 L62 176 Z" ${f ? `fill="${f}"` : ''}/>`,
    // aviãozinho (compartilhar)
    send: f => `<path d="M22 98 L178 30 L134 174 L98 116 Z"/><path d="M98 116 L178 30"/>`,
    // seta "arrasta"
    arrow: f => `<path d="M20 100 H176"/><path d="M140 64 L178 100 L140 136"/>`,
  };
  window.ICON = function (name, o = {}) {
    const size = o.size || 200, sw = o.sw || 4, color = o.color || 'currentColor';
    let body = P[name](o.fill);
    body = body.split('FONT').join(o.font || 'serif');
    return `<svg class="ico ico-${name}" width="${size}" height="${size}" viewBox="0 0 200 200" fill="none" stroke="${color}" color="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" style="overflow:visible">${body}</svg>`;
  };
  // Textura de grão (SVG feTurbulence) como data URI
  window.GRAIN = function (freq = 0.85, alpha = 0.5) {
    const s = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' stitchTiles='stitch'/><feColorMatrix type='matrix' values='1 0 0 0 0  1 0 0 0 0  1 0 0 0 0  0 0 0 0 ${alpha}'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>`;
    return `url("data:image/svg+xml;utf8,${s.replace(/"/g, "'").replace(/</g, '%3C').replace(/>/g, '%3E')}")`;
  };
})();
