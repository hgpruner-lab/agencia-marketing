# Lote 2 (C04–C08): 10 criativos a partir do anúncio do flair

**Projeto:** open-bar-drinks (WH Drinks) · **Responsável:** Editor de vídeo B · **Feito em:** 03/12/2026 · **Versão:** 3, com o pedido do Henrique de 03/12 (mostrar o brinde dos convidados e mais o bar, com menos zoom). A versão 2 trouxe os ajustes da Revisora (`../../revisoes/2026-12-03-10-criativos.md`)
**Base:** `conceitos.md` (Copywriter), pipeline aprovado da rodada 4 (`../2026-12-03-anuncio-motion/`), bruto `preformatura-medicina.mp4`, imagens de IA em `ia/prontas/` e logo oficial.
**Objetivo de todos:** parar o dedo nos 3 primeiros segundos e levar ao clique em **Enviar mensagem (WhatsApp)**.

> As imagens de IA novas (N1–N4) **não existem** (limite do plano grátis da ElevenLabs). Cada conceito foi adaptado com o que existe, mantendo gancho, estrutura e CTA. A seção "Quando N1–N4 existirem" diz o que trocar.

## Versão 3: brinde dos convidados e bar em plano aberto (vale sobre as descrições abaixo)

Pedido do Henrique: "Tinha que mostrar os convidados: tem a hora que eles brindam. Ali no bar foca muito na cara dos bartenders, mostra mais o bar. Está dando muito zoom em coisas desnecessárias."

O que mudou em todas as peças:
- **Menos zoom.** As cenas do bar usam o quadro inteiro do bruto, com toda a largura e sem recorte. O movimento é um Ken Burns leve, de no máximo 104–105%. Entram balcão, luminárias, taças, flores e a equipe trabalhando. O close de rosto de bartender saiu.
- **Rótulos com desfoque localizado** (`blurs` no `engine.js`). Só as garrafas e o letreiro da geladeira ficam desfocados. O resto do quadro fica nítido e o rosto do bartender também.
- **Brinde dos convidados** (bruto de 1,35 a 2,95 s). Formandos brindam com os drinks rosa diante do painel "Medicina 2025–2030". O plano é médio, com foco nas taças se encontrando, em câmera lenta leve (cerca de 37%). Ninguém aparece bebendo, nem em close.

| Peça | Mudanças |
|---|---|
| C04 | Colunas do gancho e itens 2 e 3 em plano aberto (equipe com luminárias e taças; flair com o bar inteiro). A cena 13,4–16,6 s virou o **brinde**, com **A WH entrega os 3. / Premium Cocktailing.** Era a coqueteleira de IA; agora o C04 é 100% real, por isso saiu a nota de IA. |
| C05 | Metade de baixo do gancho com o flair em plano aberto. A equipe aparece em plano aberto em tela cheia a partir de 6,4 s. A cena final 9,4–12,4 s virou o **brinde**, com **A diferença / tu prova no copo.** embaixo, sobre a festa. |
| C07 | 0–3 s: bar real em plano aberto com as luminárias acendendo. 3–6 s: **brinde** com **Premium Cocktailing.** + "Open bar de drinks em Santa Catarina." (era o drink de IA). 6–9 s: bar inteiro com luminária, balcão, drinks e convidados, mais **Equipe montada para o teu evento.** O C07 agora é 100% real. |
| C08 | Logo depois da virada "Ou o 4" entra o **brinde**, com **Formatura · Casamento / Aniversário · Empresa** (6,5–9,4 s). Depois vem a equipe em plano aberto (9,4–12,2 s), com **Equipe montada para o teu evento.** As opções 1 e 2 do gancho continuam de IA, com aviso. |

CTAs, textos parados por 2 s ou mais, transições, advertência, logo e "Santa Catarina" continuam como estavam. Conferi tudo de novo nas folhas de quadros.

**[CONFIRMAR] com o Henrique / Revisora:** o brinde mostra formandos jovens com taça na mão, em plano médio, sem ninguém bebendo. A regra que usamos antes (CONAR: quem aparece com bebida deve aparentar mais de 25 anos) pedia que essa cena ficasse de fora. Ela entrou agora a pedido do Henrique. A Revisora precisa dar o ok final antes de subir.

## Entregas (pasta `render/`)

Para cada peça: `Cxx.mp4` (com áudio), `Cxx-sem-audio.mp4` (para subir com música liberada da Meta) e `Cxx-capa.png` (quadro do gancho com todos os textos nítidos). H.264, 30 fps, todos ≤ 12 MB.

| Peça | Formato | Duração | Gancho (0–3 s) | CTA final | Mensagem pronta no WhatsApp | Tamanho |
|---|---|---|---|---|---|---|
| **C04 Top 3** | Feed 4:5 (1080x1350) | 20 s | **3 coisas** (quadro 0) + "que o open bar do teu evento precisa ter." sobre 3 colunas reais (papel de arroz, equipe, flair) com os números 1·2·3 acendendo | Solicite seu orçamento | "Oi! Vi o vídeo dos 3 itens e quero um orçamento." | 11,1 MB |
| **C05 De sempre x WH** | Reels/Stories 9:16 | 16 s | Tela dividida: **Open bar de sempre** (frio, quadro 0) x **Premium Cocktailing** (flair real, quente) | Agende sua degustação | "Oi! Vi o vídeo do antes e depois e quero agendar a degustação." | 8,8 MB |
| **C06 Ouviu?** | Reels/Stories 9:16 | 15 s | **Ouviu?** (quadro 0) + "É o teu drink começando." · impacto com zoom, tremor e respingos + som de gelo no cristal | Quer esse drink no teu evento? · Chama no WhatsApp | "Oi! Vi o vídeo do gelo e quero esse drink no meu evento." | 8,0 MB |
| **C07 Um bar assim** | Quadrado 1:1 (1080x1080) | 12 s | **Teu evento merece** (quadro 0) + "um bar assim." com sublinhado · plano aberto real do bar (3 bartenders, luminárias geométricas, taças) com as luminárias acendendo uma a uma | Solicite seu orçamento | "Oi! Vi o vídeo do bar e quero um orçamento." | 6,6 MB |
| **C08 Escolhe um** | Feed 4:5 (1080x1350) | 15 s | **Escolhe um.** (quadro 0) + "1, 2 ou 3?" · 3 colunas: âmbar (IA), vermelho (IA), drink rosa (real) | Chama no WhatsApp e reserva tua data. | "Oi! Escolhi o 4 :) Quero ver a data do meu evento." | 8,3 MB |

## Roteiro de cada peça (como ficou)

**C04 (4:5, 20 s)** · 0–3,2 gancho com 3 colunas reais em câmera lenta e números 1/2/3 (0,5 s, 1,0 s, 1,5 s) · 3,2 whip → **1. Drink com a cara de vocês.** + "Papel de arroz com a logo, as cores e a história de vocês." · 6,6 dissolve → **2. Equipe no balcão.** + "Montada para o teu evento. Do começo ao fim, sem fila." · 10,0 dissolve → **3. Flair no balcão.** + "O bar vira a atração da festa." · 13,4 dissolve → coqueteleira (IA, paralaxe, gotas e brilhos) **A WH entrega os 3. / Premium Cocktailing.** · 16,6 tela final. Contador 1→2→3 com "flip" no canto superior esquerdo e barra de progresso âmbar no topo.
- Flair: só o trecho seguro do bruto, até cerca de 11,3 s (revisão de 03/12). Ele fica esticado em câmera lenta de 10,0 a 13,4 s, sem rosto borrado e sem garrafa parada.
- O CTA "Solicite seu orçamento" (C04 e C07) **fica**: o Henrique pediu CTAs diferentes para testar.
- Mudança em relação ao conceito: o item 3 era "Show no balcão"; virou **"Flair no balcão"** (regra do Henrique: "flair", não "show"). O gancho usa as 3 cenas reais no lugar da N3.

**C05 (9:16, 16 s)** · 0–3,4 cima: ilustração "de sempre" (luz fluorescente fria, mesa simples, copos plásticos iguais, cores dessaturadas e grão) com **Open bar de sempre**; baixo: flair real com **Premium Cocktailing** · 3,4 zoom nos copos **Drink igual pra todo mundo.** x papel de arroz **Drink com a logo de vocês.** · 6,4 a linha divisória sobe (0,55 s, suave) e a equipe ocupa a tela: **Equipe montada para o teu evento.** + "Do começo ao fim, sem fila." · 9,4 dissolve → drink rosa coado **A diferença tu prova no copo.** · 12,4 tela final.
- Flair: só o trecho seguro do bruto, até cerca de 11,3 s, em câmera lenta de 0 a 3,4 s. O rosto do bartender fica sempre nítido. O desfoque da geladeira começa à direita dele. "Open bar de sempre" foi clareado para #E6E8EA.
- Mudança: a divisória sobe em 6,4 s (no conceito, em 9,4 s, com a metade de cima escura por 3 s). Com a metade escura, a tela ficava "morta"; assim a WH "toma" a tela antes.
- O "de sempre" é desenho gerado em código: sem foto, empresa, pessoa, marca ou @. Rótulos "DE SEMPRE" / "WH DRINKS" junto da divisória.

**C06 (9:16, 15 s, só IA animada)** · 0–3 hero (drink âmbar com gelo): zoom de impacto 109%→100%, tremor de 3 quadros, respingos, névoa fria, fumaça do alecrim, bokeh, brilhos · 3,0 dissolve → coqueteleira: paralaxe (mãos na frente, bar atrás), gotas caindo, brilhos: **Batido na hora,** + "no balcão do teu evento." · 6,0 dissolve → drink vermelho: gotas escorrendo no copo, gelo cintilando: **Premium Cocktailing.** + "Drinks com a história do teu evento." · 9,0 as 3 imagens descem em cascata (colunas) com **Formaturas / Casamentos / Aniversários / Empresas** · 12,0 tela final **Quer esse drink no teu evento?**
- Áudio (versão com som): gelo batendo no cristal em 0,0 s, tilintar em 0,4 s, coqueteleira no ritmo a partir de 3,0 s e uma trilha suave (pad). **Tudo sintetizado do zero** (`fonte-lote2/sfx_c06.py`): sem banco de terceiros, sem direito a pagar. Normalizado em −16 LUFS.
- O drink vermelho **não** é chamado de "sem álcool".

**C07 (1:1, 12 s)** · 0–3 plano aberto **real** do bar (bruto 4,8 s): 3 bartenders, luminárias geométricas e taças; o quadro começa à meia-luz e as 3 luminárias acendem uma a uma (piscada e brilho dourado), garrafas desfocadas · 3,0 dissolve → hero (IA) com paralaxe, fumaça e brilho na borda da taça: **Premium Cocktailing.** + "Open bar de drinks em Santa Catarina." · 6,0 dissolve → equipe real mais de perto (bartenders e taças, enquadramento diferente do gancho): **Equipe montada para o teu evento.** + "Do começo ao fim, sem fila." · 9,0 tela final.
- Mudança: o gancho abre no bar real com a equipe, e não na N2 (revisão de 03/12: o close da luminária não mostrava "um bar assim"). A cena 6–9 usa a equipe real no lugar do `shaker.jpg`.

**C08 (4:5, 15 s)** · 0–3,2 três colunas: 1 = drink âmbar (IA, fumaça), 2 = drink vermelho (IA), 3 = drink rosa sendo coado (real); números e brilho em cada taça (0,5 / 0,9 / 1,3 s) · 3,2 whip → papel de arroz real: **Ou o 4:** + "com a logo de vocês na espuma." + selo "Imagem real · evento WH Drinks" · 6,5 dissolve → equipe real no bar (plano aberto): **Equipe montada para o teu evento.** + "Do começo ao fim, sem fila.". A revisão de 03/12 pediu essa troca, porque o texto do papel de arroz sobre a luminária não combinava e repetia o "4" · 9,4 dissolve → vermelho → âmbar em dissolve lento, fundo desfocado: **Formatura · Casamento / Aniversário · Empresa** · 12,2 tela final.

## Regras conferidas

- **Gancho no quadro 0:** a palavra principal de cada gancho aparece nítida no quadro 0 (C04 "3 coisas", C05 "Open bar de sempre", C06 "Ouviu?", C07 "Teu evento merece", C08 "Escolhe um."). O complemento fica legível até 0,6 s.
- **Cada texto ≥ 2 s parado e legível:** ganchos de 2,5 a 3,1 s; corpo de 2,2 a 2,8 s (o menor é o "Formatura · Casamento…" do C08, 2,2 s); tela final de 2,6 a 3,4 s até o último quadro. Folhas de quadros conferidas (3 s iniciais a 10 fps e vídeo inteiro a 3 fps).
- **Transições:** whip curto com borrão (0,24 s), dissolve de 0,4 s com leve zoom, cascata de colunas e divisória deslizando. Nenhum corte seco e nenhum quadro preto. Os textos saem em 0,12 s com desfoque antes de cada troca.
- **Conformidade:**
  - Garrafas sempre desfocadas (máscaras da rodada 4 + desfoque inferior no plano aberto da equipe).
  - A geladeira "craft beer" no flair fica desfocada pelo lado direito.
  - Brinde dos formandos e rostos de convidados não entram: convidados só aparecem desfocados atrás da luminária.
  - Logo da turma em papel de arroz liberado.
  - Só "Santa Catarina". Nada de preço, "cortesia", "sem compromisso", "até 4 pessoas", escassez ou "à vontade". "Flair", não "show".
- **IA sinalizada:** "Imagem ilustrativa (IA)" discreto em toda cena com imagem de IA, e nota na tela final (C04: só a coqueteleira; C06: tudo; C07: só o drink âmbar; C08: tudo menos o drink com logo, o drink rosa e a equipe).
- **Tela final:** logo oficial animado (fade, escala leve e brilho dourado), botão "Chama no WhatsApp" pulsando e advertência "Beba com moderação. Venda proibida para menores de 18 anos." em 31–32 px, parada até o último quadro.
- **Safe zones:**
  - 9:16: textos entre y 290 e 1570, fora da faixa dos botões.
  - 4:5 e 1:1: margem de 80 px.
  - A barra de progresso do C04 é decorativa e fica no topo.
- **Áudio:** C04, C05, C07 e C08 levam só o som ambiente do bruto, baixo (−15 dB), como na rodada 4. Para música, usar a versão `-sem-audio` com a biblioteca liberada da Meta. O C06 leva o áudio sintetizado.

## Ganchos alternativos (para o teste de 3 ganchos por anúncio)

Os 2 ganchos alternativos de cada conceito estão em `conceitos.md`. Para renderizar, troque só o texto do primeiro bloco `.g` (`data-t0="0"`) do `Cxx.html` e rode os comandos abaixo. Cada versão leva cerca de 2 minutos. Ainda não foram renderizados.

## Quando N1–N4 existirem (salvar em `ia/N1.png` … `ia/N4.png`)

| Imagem | Onde trocar | O que fazer |
|---|---|---|
| **N1** (gelo caindo no copo) | `C06.html`, cena 0 (`img:'hero_9x16.png'`) | Trocar por `../N1.png` (copiar para `ia/prontas/N1_9x16.png`), ajustar `fg` e `splash` para a posição do copo. A hero volta para a cascata das colunas. |
| **N2** (bar montado com luminárias) | `C07.html`, cena 0 (`clip:'teamW'`) | Opcional: o bar real com a equipe já cumpre o gancho e é mais forte por ser real. Para testar a N2, use `type:'still', img:'N2_1x1.png'` com `lights:{on,pts:[[u,v,r],…]}` nas posições das luminárias da imagem, como variação. |
| **N3** (três drinks) | `C08.html` cena 0 (colunas) e, se quiser, `C04.html` cena 0 | Trocar as colunas por `type:'still', img:'N3_4x5.png'` com os números sobre cada taça. No C04, o gancho com as 3 cenas reais pode ficar como variação. |
| **N4** (mesa comum com copos plásticos) | `C05.html`, função `drawSempre()` | Desenhar `N4` (recorte 9:8, 1080x960) dessaturado, com luz fria e grão, no lugar da ilustração. O zoom dos copos (3,4–6,4 s) já está pronto. |

Em todos os casos, a nota "Imagens ilustrativas" da tela final continua.

## Edição e reprodução

- Fonte: `fonte-lote2/`. Os arquivos são:
  - `engine.js`: motor de cenas, paralaxe 2.5D e efeitos (fumaça, névoa, bokeh, brilhos, gotas, respingos, reflexo, luz acendendo e desfoque de conformidade).
  - `common.css`
  - `C04.html` … `C08.html`: textos, tempos e cenas.
  - `extract.sh`: cenas do bruto em câmera lenta, com cor e máscaras.
  - `renderv.sh`: quadros, via Playwright.
  - `encode.sh`: MP4 com áudio, sem áudio e capa.
  - `sfx_c06.py`: áudio do C06.
- Para refazer: rode o `extract.sh` com os 6 clipes abaixo. A saída vai para `OUTD`: use uma pasta temporária, porque os quadros não vão para o git. Depois rode `./renderv.sh Cxx` e `./encode.sh Cxx`. Os clipes são:
  - `foam 6.0 0.9 1200 2133 360 900 none 0`
  - `pour 3.62 1.1 1200 2133 400 200 pour 0`
  - `team 4.82 1.13 1069 1900 120 0 team 0`
  - `teamW 4.82 1.13 2160 3840 0 0 none 0`
  - `lanternS 6.9 1.25 1300 2311 860 0 none 0`
  - `flair 10.42 2.6 1400 2489 400 0 flair 0`
  - Versão 3, quadro inteiro, sem máscara (o desfoque dos rótulos é feito no `engine.js`):
    - `brinde 1.35 1.6 2160 3840 0 0 none 0`
    - `pourW 3.62 1.1 2160 3840 0 0 none 0`
    - `barW 6.7 1.3 2160 3840 0 0 none 0`
    - `flairW 10.42 1.2 2160 3840 0 0 none 0`
- Os `.mp4` ficam fora do git (`**/render/*.mp4`). Para chegar ao Henrique, mande os arquivos direto.

## [CONFIRMAR] com o Henrique

- Se o drink âmbar com alecrim e o drink vermelho com frutas estão no repertório da WH. Eles aparecem como imagens ilustrativas.
- Se há registro por escrito da comissão liberando o logo da turma (vale para C04, C05 e C08).
