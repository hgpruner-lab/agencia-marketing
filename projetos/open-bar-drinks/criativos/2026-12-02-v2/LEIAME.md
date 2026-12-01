# Carrossel "7 perguntas antes de contratar o open bar": versão 2 (3 direções)

**Projeto:** open-bar-drinks (@whdrinks) · **Responsável:** Editor de vídeo · **Feito em:** 01/12/2026 (para o post de 02/12)
**Pedido:** refazer o carrossel sem "vibe de Canva", mais bonito e chamativo, no estilo dos carrosséis que viralizaram. Sem fotos.
**Base:** copy `copy/2026-12-02-conteudo-do-dia.md` + ajustes de `criativos/2026-12-02-pecas.md` + pesquisa `pesquisa/2026-12-02-design-carrosseis-virais.md`.

Tudo foi feito do zero em HTML/CSS, com ícones desenhados em SVG para a WH (mesmo traço e mesmo grid em todos), e renderizado em PNG 1080 x 1350 com Playwright. Nada de foto, imagem de IA, ícone de banco ou template. A logo é só tipográfica ("WH DRINKS" / "@whdrinks"). **Nada foi publicado.**

## Onde estão os arquivos

| Direção | Telas | Prancha (as 9 de uma vez) | Fonte |
|---|---|---|---|
| A · Revista à meia-luz | `A/tela-01.png` … `A/tela-09.png` | `A/prancha-A.jpg` | `A/index.html` |
| B · Ficha de bar em cores | `B/tela-01.png` … `B/tela-09.png` | `B/prancha-B.jpg` | `B/index.html` |
| C · Orçamento / comanda | `C/tela-01.png` … `C/tela-09.png` | `C/prancha-C.jpg` | `C/index.html` |

Compartilhado: `shared/icons.js` (ícones SVG e textura de grão) e `shared/render.js` (renderizador).
Para gerar de novo depois de mexer no texto: `node shared/render.js A A` (ou `B B`, `C C`), rodando de dentro desta pasta. O script **para com erro se alguma fonte não carregar** (confere com `document.fonts`), então não sai PNG com fonte errada. As fontes vêm do Google Fonts, então precisa de internet para gerar de novo.

## As três direções

### A · Revista à meia-luz (recomendada)
Bar premium à noite, com cara de matéria de revista (The Cut / NY Mag).
- **Fontes:** Playfair Display (perguntas e títulos; Black só no número vazado) + Inter Tight (respostas, rótulos e CTA).
- **Cores:** fundo berinjela quase preto `#1E1A1F`, texto marfim `#F4EFE6`, destaque âmbar `#E8B04B`, vermelho bitter `#B5212D` só na tela 8 (a pergunta da degustação). Grão de filme por cima e luz âmbar suave, como a luz de um balcão.
- **Sistema:** número gigante vazado sangrando pela esquerda, pergunta grande em serifa com uma palavra em itálico âmbar, traço fino, resposta curta com a frase-chave em negrito âmbar e ícone de linha no canto. A capa tem selo circular "Salva pra usar no orçamento" e "Arrasta →". A tela 8 vira vermelha com "A que quase ninguém faz", que paga a promessa da capa. O CTA "Comenta DEGUSTAÇÃO" fica gigante no fechamento.

### B · Ficha de bar em cores
Alegre e cítrico, como cardápio de drinks impresso (sistema do carrossel da Jules, o de maior taxa de salvamento na pesquisa).
- **Fontes:** Fraunces (itálico Bold com eixo SOFT no máximo para as perguntas; Regular para o texto) + DM Mono (rótulos, paginação, cara de comanda).
- **Cores:** uma cor chapada por tela, sempre com texto verde-garrafa `#1F3D2B`: creme `#F3E9D2` (capa), limão `#EFF8B7`, pêssego `#FFD0B2`, sálvia `#D9E8C4`, manteiga `#FBE3A1`, toranja `#F7C9C4`, água-tônica `#CFE3E0`, âmbar `#E8B04B` (pergunta 07) e fechamento verde-garrafa com texto creme.
- **Sistema:** pergunta no topo, ícone grande no centro sobre um disco claro, 2 a 4 rótulos em itálico ligados ao ícone por linhas curvas finas (a linha é calculada pela posição real do texto) e uma frase-resumo no pé. O fechamento tem o CTA num "ticket" âmbar.

### C · Orçamento / comanda
O carrossel imita um **checklist de orçamento da própria WH** (cabeçalho "WH DRINKS · CHECKLIST DO ORÇAMENTO · 7 PERGUNTAS") (inventada, sem dado de cliente) sobre uma mesa escura, preenchida à caneta.
- **Fontes:** IBM Plex Mono (o "documento") + Caveat (anotações à caneta) + Instrument Serif (títulos da capa e do fechamento).
- **Cores:** mesa `#2B2A28`, papel `#F6F1E7` com textura e borda de bloco picotada, tinta `#1C1C1C`, caneta azul `#2346C8`, marca-texto amarelo `#F4E04D`, carimbo vermelho `#B5212D`.
- **Sistema:** a capa já é o checklist das 7 perguntas, com "antes" e o item 07 circulados à caneta e a nota "essa quase ninguém faz!". Cada tela tem um item marcado com ✓ à caneta, a resposta com marca-texto, uma anotação à mão e a barra "Perguntas feitas" enchendo de 1/7 até 7/7 (dá vontade de arrastar até o fim). A tela 8 leva o carimbo "Degustação • WH Drinks" com "Prova antes" no miolo. O fechamento fecha a conta: "Perguntas feitas 07/07" + "Comenta DEGUSTAÇÃO".

## Texto: o que mudou em relação à copy
Os fatos e o CTA não mudaram: degustação incluída no pacote; avulsa R$100 para até 4 pessoas, no espaço da WH, descontada se fechar; atende todo o Sul do Brasil (PR, SC e RS); "Comenta DEGUSTAÇÃO que a gente te chama no direct"; "Manda esse post pra quem vai casar". O que mudou foi o enxugamento para caber no estilo:
- Tela 2: "Bartenders, insumos, frutas, gelo, copos, utensílios, montagem do bar" virou "Bartenders, insumos, gelo, copos, montagem do bar".
- Tela 3 (A e C): "Fala quantos convidados vão ser e pergunta como eles dimensionam a equipe." (ajuste da Revisora).
- Tela 4: "Confirma o horário de início e fim e como funciona se a festa passar do combinado" virou "Confirma início e fim e como funciona se passar do combinado".
- Tela 6: sem nome do casal ("Num casamento que a gente atendeu, o drink saiu com o monograma do casal").
- Tela 7: texto exato pedido pela Revisora ("Pergunta se atendem a tua cidade e se tem taxa de deslocamento. A WH atende todo o Sul do Brasil: PR, SC e RS.").
- Tela 8: saiu "com quem vai casar contigo ou com quem organiza a festa" (ficou "Foto bonita não tem gosto. Prova antes e escolhe os drinks com certeza. Sem surpresa no dia.").
- Na B, parte da resposta foi para os rótulos em volta do ícone (ex.: "início", "fim", "e se passar do combinado?"), e o resumo do pé ficou mais curto. Na C, as anotações à caneta ("pede por escrito!!", "conta os convidados" etc.) só repetem o que a resposta já diz.

**Advertência de álcool** ("Beba com moderação. Venda proibida para menores de 18 anos."): nas telas 6, 8 e 9 das três direções. Na A e na B ela também está na capa (A por pedido da Revisora, por causa da taça no selo; B porque o copo de drink é a imagem principal).
**Legibilidade:** corpo de texto entre 34 e 42 px. Só rodapé, paginação e advertência ficam entre 21 e 26 px.

## Recomendação
**Para amanhã: Direção A.** Motivos:
1. É a que passa "open bar premium" sem foto. A WH vende experiência, e o escuro com âmbar parece bar de noite, não template.
2. Segue o sistema que comprovadamente segurou leitura só com texto (The Cut/NY Mag: 88 mil a 379 mil visualizações na pesquisa).
3. Tem o ritmo mais forte: número gigante em cada tela, a virada para o vermelho na tela 8 ("a que quase ninguém faz") e o CTA enorme no fim.

**Segunda opção: C.** É a mais original no nicho e a mais "compartilhável" (parece algo útil e pessoal, não propaganda), boa para testar num próximo carrossel ou como versão B do mesmo tema. A **B** é a mais alegre e a que tende a ser mais salva, mas é a que mais se parece com o que outras marcas de drinks fazem.

Se o Henrique gostar de uma direção, dá para aplicar a mesma linguagem nos stories e nos próximos carrosséis (é só trocar o texto no `index.html` e rodar o renderizador).

## Ajustes da Revisora aplicados (parecer `revisoes/2026-12-02-carrossel-v2.md`)
- A-1: advertência de álcool na capa da A, acima de @whdrinks.
- C-1: cabeçalho virou "WH DRINKS · CHECKLIST DO ORÇAMENTO" e "7 PERGUNTAS" em todas as telas.
- C-2: anel do carimbo da tela 8 virou "DEGUSTAÇÃO • WH DRINKS •" (miolo "PROVA ANTES" mantido).
- C-3: os ✓ da barra "Perguntas feitas" ficaram cerca de 20 px mais afastados do rótulo (telas 02 a 08).
- Opcional aplicado na A e na C: tela 3 com "Fala quantos convidados vão ser...".
- B aprovada sem mudanças.
