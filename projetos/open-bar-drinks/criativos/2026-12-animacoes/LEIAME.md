# Animações "a Org": 3 roteiros animados (10/12/2026)

**Projeto:** open-bar-drinks (WH Drinks) · **Feito por:** Editor de vídeo · **Status:** para a Revisora e depois o Henrique (nada publicado, nada subido).
**Roteiros:** `copy/2026-12-10-animacao-roteiros-v3.md` · **Referências:** `pesquisa/2026-12-10-referencias-animacao.md`
**Pedido:** "faz os três e eu vejo qual fica melhor". 100% animação: personagem desenhada, texto grande, música e efeitos. Sem narração e sem o Henrique.

## O que tem em `render/`

| Arquivo | Roteiro | Gancho (0 a 3 s) | Duração |
|---|---|---|---|
| `ANIM-1.mp4` | 1 · "Os 3 orçamentos" (**prioridade**) | 1A: três envelopes caem, tum-tum-tum, e o 3º (dourado) treme e dá um tapinha na mão da Org. "3 ORÇAMENTOS QUE QUEM ORGANIZA EVENTO JÁ RECEBEU" | 38 s |
| `ANIM-1-ganchoB.mp4` | 1 | 1B: pilha gigante de papéis com só a cabeça e as pernas da Org. "SE VOCÊ TÁ COM 3 ORÇAMENTOS ABERTOS AGORA…" | 38 s |
| `ANIM-1-anuncio.mp4` | 1 | igual ao ANIM-1; muda só a tela final: seta + "TOQUE EM ENVIAR MENSAGEM" (para anúncio com botão de WhatsApp) | 38 s |
| `ANIM-2.mp4` | 2 · "Rebobina" | 2A: festa congelada em pausa, placar "ERROS 0/4", o dedo aperta play. "ESSA FESTA VAI DAR ERRADO 4 VEZES." | 39 s |
| `ANIM-2-ganchoB.mp4` | 2 | 2B: 3h, estacionamento escuro, a Org descalça carregando caixa. "3 DA MANHÃ. A FESTA ACABOU. O BAR, NÃO." | 39 s |
| `ANIM-2-anuncio.mp4` | 2 | ANIM-2 com a tela final de anúncio | 39 s |
| `ANIM-3.mp4` | 3 · "O celular de quem organiza" | 3A: tela de bloqueio vibrando, notificações empilhando, 99+, bateria 9%. "O CELULAR DE QUEM ESTÁ ORGANIZANDO UM EVENTO" | 37 s |
| `ANIM-3-ganchoB.mp4` | 3 | 3B: notificação gigante "Grupo Evento 2026: e o bar??? (112)" e o grupo não para. "SE VOCÊ TEM UM GRUPO ASSIM, ESSE VÍDEO É PRA VOCÊ" | 37 s |
| `ANIM-3-anuncio.mp4` | 3 | ANIM-3 com a tela final de anúncio | 37 s |
| `*-capa.png` | capas 1080x1920 de cada versão (gancho A e B) | | |

Formato de todos: 1080x1920 (9:16), 30 fps, H.264 (High) + AAC 48 kHz estéreo, loudness integrado −14 LUFS (pico real ≤ −1,5 dBTP), `faststart`.
Os `.mp4` ficam fora do git (regra `**/render/*.mp4` do `.gitignore`); as capas e a fonte vão.

## Como os três ficaram da mesma "série" (kit visual comum, `fonte/kit.js`)
- **A Org:** organizadora de evento neutra (serve para noiva, RH, comissão de formatura), flat 2D, contorno preto #12100d. Expressão por olhos (pisca sozinha), sobrancelhas e 7 bocas (reta, "O", sorriso, triste, onda, "ué", gargalhada). Poses: em pé, no telefone, derretida na cadeira, dançando, segurando celular/envelope, carregando caixa (descalça).
- **Objetos:** envelope (com lacre WH no dourado), folha de orçamento, carimbo NÃO INCLUSO (vermelho) e INCLUSO (dourado), balcão de madeira, balcão espelhado WH aceso com garrafas iluminadas sem rótulo, taças de vidro (com papel de arroz), copo de plástico (que "sua"), saco de gelo, cubos de gelo, freezer vazio, termômetro, relógio, garrafa, mapa com pinos e rota, celular com conversa estilizada, notificações, nuvem de chuva, convidados, bartenders, selo "melhor sobrar do que faltar", táxi.
- **Cores:** mundo da dor em creme acinzentado e azul frio, sem dourado; na virada o fundo **esquenta** para creme/dourado (#c9a25e / #e4c78d) com raios girando. A festa da WH é à noite, com varal de luzes.
- **Texto:** títulos em Noto Serif Display caixa alta dentro de "adesivo" com contorno e sombra chapada; palavra-chave em vermelho (dor) ou branco/dourado (WH); entrada palavra por palavra. Apoio em Inter. **Todo texto fica 2 s ou mais parado** (o gancho já está legível no quadro 0).
- **Tela final igual nos 3:** cartão escuro com o logo oficial, botão dourado **[SOLICITE SEU ORÇAMENTO]** que o dedo da Org toca e afunda, WhatsApp **(48) 99960-2898** com ícone genérico de balão verde (não é o logo do WhatsApp), selo **+500 eventos em SC · 5,0 no Google**, **@whdrinks · link na bio** (ou a seta de anúncio) e **Beba com moderação.** Tudo acima da área de interface do Reels (y < 1550).

## Animação (não é slide)
Easing em tudo (outBack, elastic, bounce), squash & stretch nos objetos que caem (envelopes, caixa, balcão, saco de gelo), tremida de tela em cada batida e carimbo, personagem piscando e reagindo, troca de cena por deslize (empurra a cena anterior), rebobinar de verdade no ANIM-2 (a noite volta para trás a 4,4x com linhas de fita), algo novo a cada 2 a 3 s. Cada quadro é desenhado por código em função do tempo (render determinístico).

## Som (100% gerado em código, `fonte/audio.py`)
Nenhuma música ou efeito de terceiros. Tudo sintetizado: carimbo "tum" (e o "tum dourado" mais grave com brilho), envelope, papel, telefone chamando, caixa postal, gelo pingando, zumbido de freezer, badalada de relógio, suspiro, "whoosh", vibração de celular, digitação, "plim" de mensagem, ding, buzina de erro, disco arranhando, grilo, rebobinar de fita, porta, gelo tilintando, acorde final.
Trilha: pizzicato tenso (cordas Karplus-Strong em lá menor) na dor → drone curto na virada → jazz suave (piano elétrico, baixo andando, vassourinha) no alívio; festa abafada nas cenas de festa. Normalizado a −14 LUFS em 2 passadas.

## Regras conferidas
- Ninguém bebe: os drinks ficam no balcão; convidados sem copo na mão. Todos adultos.
- Nenhum concorrente identificável: os orçamentos ruins não têm nome, logo, cor de marca nem cidade. Remetentes genéricos ("Locadora de balcão", "Fornecedor de gelo", "Loja de copos", "Bartender"); grupo "Evento 2026".
- Interface de conversa e de celular estilizadas, sem logo de app. Ícone de WhatsApp = balão verde genérico.
- Como incluso só aparece o que é verdade (taças de vidro, gelo premium, bar espelhado aceso, bartenders +10 anos, barbacks, montagem e desmontagem, bebida calculada com sobra). Cerveja, refrigerante e água não aparecem. Nada promete "sem hora extra".
- Anúncio pago: só Santa Catarina na tela ("+500 eventos em SC"). CTA = "Solicite seu orçamento" (não é vídeo de degustação).
- Logo: o oficial (`marca/logo-wh-original.png`). "WH Drinks" no cabeçalho da conversa.

## Pontos para a Revisora / Henrique olharem
1. A mensagem pronta tem emoji 🎉 e a resposta 🙂 (do roteiro). No ANIM-3 a notificação da WH na virada diz "O bar do seu evento já está todo resolvido ✓" (frase minha, sem prometer prazo; trocar se não quiser).
2. A mensagem da WH no ANIM-3 cita "Montagem e desmontagem inclusas" e "Bebida calculada pro seu evento ✓ Melhor sobrar do que faltar." (fatos do briefing de 10/12).
3. Os nomes no grupo do ANIM-3 (Tia Rose, Marcos, Ju, Pedro, Carla…) são fictícios e genéricos.
4. Os vídeos ficaram com 37 a 39 s (o roteiro previa 36 a 39). A CTA ganhou ~0,8 s para a mensagem pronta ser lida antes de enviar.

## Conferência por quadros e autocrítica (ritmo e leitura no celular)
Conferi cada vídeo em mosaico: a cada 0,5 s no gancho e a cada 1 s no resto, mais os pontos de transição. O que corrigi nessa rodada: cenas que ficavam pequenas no meio da tela (aproximei 15 a 20%), duas cenas aparecendo ao mesmo tempo nas trocas, placar e relógio batendo no título de 3 linhas, polegar fora do botão de enviar, ícone do WhatsApp encostando no número, fotos da conversa da WH escondidas atrás do fundo do chat (ANIM-3), fundo preto aparecendo quando a tela final entra (ANIM-2), gancho B do ANIM-2 com a Org saindo da tela.

O que ainda vale saber (minha opinião):
- **Leitura:** títulos de 66 a 100 px em caixa alta; textos dentro do celular (notificações, conversa) de 27 a 40 px. No celular dá para ler, mas as notificações pequenas do ANIM-3 são "textura": o que precisa ser lido está sempre no título.
- **Tempo de texto:** quase todos os títulos ficam de 2 a 3,4 s; quatro do ANIM-1 ficam 1,9 a 2,0 s (Orçamento 1, Orçamento 2, Agora sim, Orçamento 3), por causa da batida do roteiro. Se o Henrique achar rápido, dá para esticar cada um em 0,3 s.
- **Ritmo:** o ANIM-1 é o mais "redondo" (o envelope dourado brilhando no canto segura até a virada). O ANIM-2 tem a ideia mais forte de retenção (placar + rebobinar), mas a segunda metade repete a mesma festa 5 vezes; se a retenção cair no meio, cortar a parte das 3h (−2 s). O ANIM-3 é o mais "nativo" de Reels, com o choque da tela apagando.
- **Gancho:** o 1A e o 3A já se movem desde o quadro 0; o 2A começa parado de propósito (festa em pausa) e anda quando o dedo aperta play (2,4 s).
- **Áudio:** sem fala, então o vídeo funciona no mudo; o som ajuda, mas nenhuma informação depende dele.

## Como refazer (`fonte/`)
```
cd fonte
SCR=/tmp/anim-wh ./fazer.sh 1 A            # ANIM-1.mp4  (v = 1, 2 ou 3; g = A ou B)
SCR=/tmp/anim-wh ./fazer.sh 1 B            # ANIM-1-ganchoB.mp4
SCR=/tmp/anim-wh ./fazer.sh 1 A ad 1044    # ANIM-1-anuncio.mp4 (refaz só a tela final; 2 → 1080, 3 → 1020)
node capa.js 1 A 1.9 ../render/ANIM-1-capa.png
node quadros.js 1 A /tmp/conferir.jpg 0 .5 1 1.5 2   # mosaico de conferência
```
Arquivos: `kit.js` (personagem, objetos, títulos, tela final), `a1.js`/`a2.js`/`a3.js` (roteiro animado + lista de efeitos e trilha de cada vídeo), `index.html` (palco), `render.js` (Playwright → quadros), `audio.py` (síntese + loudness), `fazer.sh` (tudo de uma vez), `capa.js`, `quadros.js`, `fonts/` (Noto Serif Display + Inter, OFL), `logo.png` (logo oficial).
Precisa de: Node + Playwright (Chromium), ffmpeg, Python 3 com numpy.
