// Stories agendaveis da semana 1 (14 a 20/12) que precisavam de arte. 1080 x 1920.
// Texto = campo `texto_na_arte` de calendario/2026-12-mes-conteudo/legendas-semana-1.json (o render confere linha a linha).
// *texto* = destaque dourado.  Layouts: foto (foto em tela cheia + texto embaixo) | fotoTopo (foto em cima, texto no preto)
// tipo (so tipografia) | lista | cta.   tema: 'cr' (creme) ou 'k' (preto).
// sticker: true deixa a area livre para o adesivo e grava o arquivo com "-sticker" (nenhum desta semana: todos sao [AG]).
window.STORIES = [
  { id: 'ST01-3', l: 'foto', img: 'img/st01-3.jpg', pos: '42% 50%', beba: true,
    pre: 'Formatura, convenção, empresa, associação.', h: 'A gente monta *o bar.*' },
  { id: 'ST01-4', l: 'fotoTopo', img: 'img/st01-4.jpg', pos: '50% 86%', beba: true,
    h: 'Tudo pode ter a cara do seu evento:', sub: '*logo, cores e nome* no drink.' },
  { id: 'ST01-6', l: 'tipo', tema: 'cr', icon: 'play',
    big: 'Na segunda que vem eu respondo as *melhores perguntas*, em vídeo.' },
  { id: 'ST03-1', l: 'tipo', tema: 'k', icon: 'capelo', caps: true,
    big: 'Monta o bar da tua formatura *com a gente.*', after: 'Vota nos próximos stories.', arrow: true },
  { id: 'ST03-6', l: 'fotoTopo', img: 'img/st03-6.jpg', pos: '50% 88%', beba: true,
    h: 'Assim fica o bar *montado.*' },
  { id: 'ST03-7', l: 'cta', tema: 'k',
    big: 'Manda o resultado no WhatsApp', sub: 'que a gente monta a proposta.', num: '(48) 99960-2898' },
  { id: 'ST05-1', l: 'tipo', tema: 'k', icon: 'aspas', ital: true,
    big: 'O que disseram *depois da festa.*' },
  { id: 'ST05-4', l: 'foto', img: 'img/st05-4.jpg', pos: '45% 50%', beba: true,
    h: 'A próxima pode ser a do *seu evento.*' },
  { id: 'ST07-1', l: 'tipo', tema: 'k', icon: 'taca', ital: true, huge: true,
    big: '“E quem *não bebe?*”' },
  // ST07-2: texto ja corrigido no JSON (Revisora item 5: agua saborizada e adicional)
  { id: 'ST07-2', l: 'foto', img: 'img/st07-2.jpg', pos: '50% 40%', beba: false,
    h: 'Também dá para incluir *águas saborizadas.*' },
  { id: 'ST07-3', l: 'lista', tema: 'k', beba: true,
    h: 'Saem com ou sem álcool:', itens: [['Penicillin', ''], ['Moscow Mule', ''], ['Caipirinha', '(limão, maracujá e morango)'], ['Mojito', ''], ['Bramble', '']] },
  { id: 'ST07-5', l: 'cta', tema: 'k', logo: true, ital: true, beba18: true,
    big: 'No fim, todo mundo no *mesmo brinde.*', kick: 'Solicite seu orçamento', num: '(48) 99960-2898', bio: 'ou pelo link na bio · @whdrinks' },
];
