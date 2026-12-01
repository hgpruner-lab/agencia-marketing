# Revisão: carrossel "7 perguntas" v2 (3 direções) — post de 02/12/2026 (@whdrinks)

**Projeto:** open-bar-drinks · **Revisora** · **Revisado em:** 01/12/2026
**Peças revisadas:** `criativos/2026-12-02-v2/` — `LEIAME.md`, `A|B|C/prancha-*.jpg`, `A|B|C/tela-01..09.png` (todas abertas em tamanho real, 1080 x 1350) e o texto de `A|B|C/index.html`.
**Base:** `copy/2026-12-02-conteudo-do-dia.md` (seção 1) + parecer `revisoes/2026-12-02-criativos.md` + `briefing.md` (atende todo o Sul do Brasil: PR, SC e RS).

## Veredito geral

- **A:** 🔧 AJUSTAR (1 ajuste pequeno, sem mexer em texto da copy)
- **B:** ✅ APROVADO
- **C:** 🔧 AJUSTAR (cabeçalho "Ficha de orçamento Nº 007" e carimbo "Provado e aprovado")

---

## O que foi conferido e está OK nas três direções

| Item | Resultado |
|---|---|
| Formato | 27 PNG em 1080 x 1350 (4:5), 9 telas por direção, paginação 01/09 a 09/09 certa |
| Português e acentuação (tamanho real) | Sem erro. Acentos e cedilhas renderizam certo em todas as fontes (orçamento, álcool, cardápio, incluída, DEGUSTAÇÃO, ninguém, Florianópolis). Nenhum caractere trocado ou faltando |
| Texto cortado ou sobreposto | Nenhum texto cortado pela borda em nenhuma tela. Única sobreposição é na C (checks sobre o rótulo "Perguntas feitas", item C-3, não bloqueia) |
| Fatos | Só os do briefing: degustação incluída no pacote; avulsa R$100 para até 4 pessoas, no espaço da WH, descontada se fechar; todo o Sul do Brasil: PR, SC e RS (tela 7 com o texto exato pedido no parecer anterior). Nenhum número, depoimento ou cliente inventado. Nome do casal saiu (tela 6), como eu tinha sugerido |
| CTA | "Comenta DEGUSTAÇÃO que a gente te chama no direct." + "Manda esse post pra quem vai casar." na tela 9 das três |
| Advertência de álcool | Telas 6, 8 e 9 nas três; B também na capa. Tela 5 (drink sem álcool) não precisa. Falta só na capa da A (item A-1) |
| Cortes de texto listados no LEIAME | Aceitáveis: tela 2 (saíram "frutas" e "utensílios"; na B "utensílios" voltou num rótulo), tela 4 ("Confirma início e fim e como funciona se passar do combinado"), tela 6 (sem nome do casal), tela 8 (saiu "com quem vai casar contigo..."). Nenhum corte mudou sentido ou fato |
| Fotos | Não há quadro de foto vazio (o problema das telas 6 e 8 do Canva sumiu) |
| Logo de bebida / regras de álcool | Nenhuma marca, garrafa ou rótulo; nada de embriaguez, desempenho ou menor |

**Cortes não listados no LEIAME (aceitáveis, só para registro):**
- Tela 3 (A e C): "Fala a quantidade de convidados" virou "Fala quantos convidados". Coloquial, mas se entende; ver sugestão opcional no fim.
- Tela 3 (B): saiu "Fala quantos convidados"; o rótulo "quantos convidados?" cobre.
- Tela 4 (B): resposta ficou só "Melhor saber agora do que no meio da pista."; "início / fim / e se passar do combinado?" estão nos rótulos.
- Tela 8 (B): saiu "Sem surpresa no dia."; o rótulo "fecha sem surpresa" cobre.
- Tela 9 (A, B, C): "A degustação avulsa é" virou "A avulsa é"; o título logo acima já diz "degustação", então fica claro.

---

## Direção A · Revista à meia-luz — 🔧 AJUSTAR

**A-1. Capa (tela-01): falta a advertência de álcool.**
- Onde: `A/tela-01.png`. O selo "Salva pra usar no orçamento" tem um copo de coquetel (taça coupe com guarnição) no centro.
- Por quê: é imagem de drink alcoólico, e na B o próprio Editor pôs a advertência na capa pelo mesmo motivo. A capa é a tela que mais aparece (feed e compartilhamento), então tem que seguir a mesma regra.
- Como corrigir (escolher uma):
  a) Incluir "Beba com moderação. Venda proibida para menores de 18 anos." no rodapé da capa, acima de "@whdrinks", igual às telas 6/8/9 (no `index.html`, a capa usa o rodapé próprio; basta inserir o mesmo bloco `WARN`); **ou**
  b) Trocar o ícone `coupe` do selo por um ícone neutro (ex.: `clipboard` ou `bookmark`).
- Recomendo a (a): o copo no selo é bonito e identifica o negócio.
- Quem: **Editor de vídeo** (editar `A/index.html` e rodar `node shared/render.js A A`).

Nada mais na A: texto, contraste (inclusive a advertência sobre o vermelho da tela 8) e hierarquia estão bons.

---

## Direção B · Ficha de bar em cores — ✅ APROVADO

Sem ajuste obrigatório. Texto correto, rótulos legíveis, linhas curvas ligando ao ícone sem cruzar texto, advertência na capa e nas telas 6, 8 e 9, ticket do CTA legível. A tela 7 mostra PR, SC e RS na ordem certa (norte para sul).

---

## Direção C · Orçamento / comanda — 🔧 AJUSTAR

**C-1. Cabeçalho "WH DRINKS · FICHA DE ORÇAMENTO · Nº 007" (telas 01 a 09). Decisão: TROCAR.**
- Problema: o cabeçalho, o número de documento e o fato de a tela 9 trazer preço (R$100) fazem a peça parecer um orçamento de verdade, o sétimo da WH ou o de um cliente. Quem recebe o post compartilhado (o público-alvo do "manda pra quem vai casar") pode achar que aquilo é um orçamento emitido, ou perguntar "esse é o valor do pacote?". E "Nº 007" ainda dá a entender que a WH fez poucos orçamentos. A piada com o 7 das perguntas não compensa o risco.
- Trocar, em todas as telas (é a função `hd()` no `C/index.html`, então muda em um lugar só):
  - "WH DRINKS · FICHA DE ORÇAMENTO" → **"WH DRINKS · CHECKLIST DO ORÇAMENTO"**
  - "Nº 007" → **"7 PERGUNTAS"**
- A estética de comanda/ficha continua igual (papel, picote, caneta, marca-texto). Só sai a cara de documento emitido.
- Quem: **Editor de vídeo**.

**C-2. Carimbo da tela 8: tirar "PROVADO E APROVADO".**
- Onde: `C/tela-08.png`, anel do carimbo vermelho ("PROVADO E APROVADO • WH DRINKS •"). O miolo "PROVA ANTES" pode ficar.
- Problema: carimbo com "aprovado" tem cara de selo de qualidade ou certificação, e diz que o drink já foi aprovado (por quem?). É uma afirmação nova, que não está na copy nem no briefing. "PROVA ANTES" só repete a resposta e não promete nada.
- Trocar o anel por: **"DEGUSTAÇÃO • WH DRINKS •"**. O miolo continua "PROVA / ANTES".
- Quem: **Editor de vídeo**.

**C-3. Checks à caneta sobrepondo o rótulo "PERGUNTAS FEITAS" (telas 02 a 08). Não bloqueia, mas vale corrigir junto.**
- Onde: barra de progresso no pé da ficha. As pontas dos ✓ azuis passam por cima das letras de "PERGUNTAS FEITAS" (muito visível nas telas 04, 05 e 08, por exemplo nas letras "TAS F").
- Como corrigir: subir o rótulo uns 20 px ou baixar a fileira de quadrados uns 20 px no `prog()` do `C/index.html`, para o ✓ não tocar o texto.
- Quem: **Editor de vídeo**.

**Conferido e OK na C:**
- Anotações à caneta ("pede por escrito!!", "conta os convidados", "e se esticar??", "quem não bebe brinda junto", "a cara de vocês", "PR, SC e RS: todo o Sul!", "a que quase ninguém faz ↓", "essa quase ninguém faz!") só repetem o que a resposta já diz. Nenhuma cria promessa ou fato novo.
- Círculo à caneta no item 07 da capa encosta no quadradinho, mas é traço à mão proposital e não esconde texto.
- Advertência nas telas 6, 8 e 9. A capa não mostra bebida, então não precisa.

---

## Sugestão opcional (não bloqueia, vale para A e C)
- Tela 3: "Fala quantos convidados e pergunta como eles dimensionam a equipe." Se quiser mais claro, use "Fala quantos convidados vão ser e pergunta como eles dimensionam a equipe." Cabe na mesma área (só uma linha a mais na C, que tem espaço sobrando).

## Para o CEO / Henrique
- A escolha da direção é do Henrique. Qualquer uma, depois dos ajustes acima, pode ir ao ar. A B já pode ir agora.
- Cores e fontes continuam provisórias (o briefing não tem brand kit). Ao escolher a direção, o Henrique está aprovando essa identidade também.
- Depois de mexer no texto, renderizar de novo (`node shared/render.js X X`, precisa de internet para as fontes) e me mandar só as telas alteradas para conferir (A: tela 01; C: telas 01 a 09, porque o cabeçalho muda em todas).
- Legenda do carrossel: não mudou e já foi aprovada no parecer anterior.
- Nada foi publicado. Postar só com o "aprovado" do Henrique.

**Veredito por direção:**
- **A: 🔧 AJUSTAR: pôr a advertência de álcool na capa (ou trocar o copo do selo). O resto está aprovado.**
- **B: ✅ APROVADO: pode ir ao ar como está.**
- **C: 🔧 AJUSTAR: trocar "Ficha de orçamento · Nº 007" por "Checklist do orçamento · 7 perguntas", trocar "Provado e aprovado" do carimbo por "Degustação" e tirar os ✓ de cima do rótulo "Perguntas feitas".**
