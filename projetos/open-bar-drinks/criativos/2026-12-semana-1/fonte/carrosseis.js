// Texto e montagem dos carrosseis da semana 1 (P03, P06, P11). Tipos de tela:
// capa (foto + titulo, fundo preto) | foto (foto + barra preta + texto, fundo creme) | passo (numero + titulo + texto + foto ou grafico)
// lista (titulo + itens com losango) | cta (tela final).  *texto* = destaque dourado.
window.CARROSSEIS = {
  P03: {
    beba: true,
    telas: [
      { t: 'capa', img: 'p03-capa.jpg', pos: '50% 40%', kick: 'Uma festa com a WH', h: 'Do welcome drink ao último drink da noite', sub: 'Uma festa de aniversário, do fim de tarde até a noite.' },
      { t: 'foto', img: 'p03-02.jpg', pos: '50% 60%', cap: 'A chegada', lbl: 'Welcome drink', p: 'A mesa de boas-vindas já está *pronta* quando o primeiro convidado chega.' },
      { t: 'foto', img: 'p03-03.jpg', pos: '50% 60%', cap: 'O primeiro brinde', lbl: 'Clericot', p: 'Taças servidas com morango e pétalas. Ninguém espera para *começar a festa*.' },
      { t: 'foto', img: 'p03-04.jpg', pos: '50% 55%', cap: 'O bar montado', lbl: '2 módulos', p: 'Bar móvel espelhado, *montado e abastecido* antes de a festa começar.' },
      { t: 'foto', img: 'p03-05.jpg', pos: '50% 45%', cap: 'Fim de tarde', lbl: 'Balcão aberto', p: 'Bartenders com *mais de 10 anos* de experiência atrás do balcão.' },
      { t: 'foto', img: 'p03-06.jpg', pos: '50% 50%', cap: 'Feito na hora', lbl: 'Coqueteleira', p: 'Cada drink do *cardápio da festa* sai batido na hora.' },
      { t: 'foto', img: 'p03-07.jpg', pos: '50% 50%', cap: 'Águas saborizadas', lbl: 'Sem álcool', p: 'Pepino, frutas e hortelã na suqueira, para *hidratar* a noite toda.' },
      { t: 'foto', img: 'p03-08.jpg', pos: '50% 50%', cap: 'À noite', lbl: 'Taça iluminada', p: 'Base de LED e o nome da festa no papel de arroz: o *último drink* também é especial.', nota: 'Nome da cliente desfocado.' },
      { t: 'cta', kick: 'Do primeiro ao último drink', h: 'Solicite seu orçamento', sub: 'Conta a data, a cidade e o tipo do seu evento.' },
    ],
  },
  P06: {
    beba: true,
    telas: [
      { t: 'capa', img: '../../2026-12-09-pdfs-apresentacao/fonte/img/garrafas.jpg', pos: '50% 50%', kick: 'Como funciona · 5 passos', h: 'Do primeiro WhatsApp ao último drink', sub: 'Como é contratar o open bar do seu evento com a WH.' },
      { t: 'passo', n: '01', h: 'Chama no WhatsApp', p: 'Manda uma mensagem ou toca no link da bio. Conta a *data* e a *cidade* do evento.', g: 'whats' },
      { t: 'passo', n: '02', h: 'A gente conversa', p: 'Entendemos o seu evento para dimensionar *equipe, bar e cardápio*:', itens: ['Data e horário', 'Local', 'Número de convidados', 'Perfil do evento: formatura, empresa, congresso, casamento'], img2: '../../2026-12-09-pdfs-apresentacao/fonte/img/bar-espelhado.jpg', pos2: '50% 50%' },
      { t: 'passo', n: '03', h: 'Degustação', p: 'Você *prova os drinks* no nosso espaço antes de fechar.', img: '../../2026-12-09-pdfs-apresentacao/fonte/img/drink-alecrim.jpg', pos: '50% 45%' },
      { t: 'passo', n: '04', h: 'Proposta personalizada', p: 'Cardápio *6 + 1*: seis drinks e um drink surpresa, com o logo, as cores ou o nome do evento no papel de arroz.', img: '../../2026-12-09-pdfs-apresentacao/fonte/img/arroz-turma.jpg', pos: '50% 62%' },
      { t: 'passo', n: '05', h: 'No dia do evento', p: 'A equipe *chega antes*, monta o bar e serve do primeiro ao último convidado.', img: '../../2026-12-09-pdfs-apresentacao/fonte/img/equipe.jpg', pos: '50% 40%' },
      { t: 'cta', kick: 'O passo 1 é seu', h: 'Solicite seu orçamento', sub: 'Conta a data, a cidade e o tipo do seu evento.' },
    ],
  },
  P11: {
    beba: true,
    telas: [
      { t: 'capa', img: 'p11-capa.jpg', pos: '50% 40%', full: true, kick: 'Bar sem álcool de verdade', h: '“E quem não bebe?”', q: true, sub: 'A pergunta que sempre aparece na hora de fechar o bar. A resposta está no mesmo cardápio.' },
      { t: 'lista', kick: 'Com ou sem álcool', h: 'Os mesmos drinks, do jeito que o convidado pedir', itens: [['Penicillin', ''], ['Moscow Mule', ''], ['Caipirinha', 'limão, maracujá e morango'], ['Mojito', ''], ['Bramble', '']], tag: 'Opção com/sem álcool', tagtx: 'em todos estes: é só pedir.' },
      { t: 'foto', img: '../../2026-12-03-10-criativos/ia/prontas/sem-alcool_4x5.png', pos: '50% 40%', ia: true, cap: 'Mesmo capricho', lbl: 'Sem álcool', p: 'Quem não bebe escolhe no *mesmo cardápio*, com fruta, gelo e guarnição, sem destilado.' },
      { t: 'lista', kick: 'Para quem é', h: 'Ninguém fica de fora do brinde', itens: [['Quem vai dirigir na volta', ''], ['Gestantes', ''], ['Quem não bebe por escolha', ''], ['Quem quer uma pausa entre um drink e outro', '']], extra: 'E tem *águas saborizadas* na suqueira a noite toda.' },
      { t: 'cta', kick: 'Todo mundo no mesmo brinde', h: 'Solicite seu orçamento', sub: 'Conta a data, a cidade e o tipo do seu evento.' },
    ],
  },
};
