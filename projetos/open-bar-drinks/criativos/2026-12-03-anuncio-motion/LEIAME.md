# Anúncio motion: pré-formatura (WH Drinks)

**Projeto:** open-bar-drinks · **Responsável:** Editor de vídeo · **Feito em:** 03/12/2026
**Base:** roteiro e textos do Copywriter (`roteiro-textos.md`), estrutura da referência New Cia (`referencia-newcia.md`), bruto `brutos/preformatura-medicina.mp4`.
**Objetivo:** parar o dedo nos 3 primeiros segundos e levar a pessoa a tocar em "Enviar mensagem" (WhatsApp).

## Versões (pasta `render/`)

Todas: 1080x1920 (9:16), 30 fps, 15,0 s, H.264 + AAC, cerca de 9,5 a 9,9 MB.

| Arquivo | Gancho (0–3 s) | Cena do gancho |
|---|---|---|
| `anuncio-A.mp4` (principal) | **O LOGO DA TURMA / no drink.** + "Feito só pra vocês." | Close do logo na espuma em câmera lenta com zoom contínuo e um pulso; depois um match cut com flash âmbar para a coqueteleira servindo |
| `anuncio-B.mp4` | **BARTENDER / ou atração?** + "Show no balcão, drink na mão." | Flair com a garrafa no ar, speed ramp (normal → lento → normal), texto que entra com impacto e tremor; depois um whip para a coqueteleira |
| `anuncio-C.mp4` | **PROVA ANTES / de fechar.** + selo "cortesia" + "Degustação cortesia. Sem compromisso." | Drink sendo coado em câmera lenta (cerca de 36%); o texto desce junto com o fio do drink e "de fechar." entra quando a taça enche |
| `anuncio-X-sem-audio.mp4` | o mesmo vídeo, sem nenhum som | para subir já com a música escolhida na Meta |
| `capa-A.png`, `capa-B.png`, `capa-C.png` | quadro do gancho com o texto completo | capa ou miniatura |

**Corpo, igual nas 3 versões (3–15 s):**
- 3,0 s: whip para **PERSONALIZADO** (o tracking fecha), com "Logo, cores e a história da tua turma ou do teu casamento."
- 4,3 s: **EQUIPE no balcão**, com sublinhado âmbar desenhando e "Bartenders do começo ao fim da festa."
- 5,5 s: **Formatura / Casamento / Aniversário / Empresa**, 0,3 s cada, sobre o salão desfocado.
- 6,7 s: **E O DRINK na mão.**
- 7,5 s: whip para o flair, com **Show** gigante e "O bar vira atração da festa."
- 9,9 s: tela dividida em 3 colunas que entram em cascata (logo na espuma, coqueteleira, flair). Mostra **PROVA ANTES de fechar.**, "Degustação cortesia, sem compromisso, até 4 pessoas.", o selo "cortesia" girando e o botão "Chama no WhatsApp ↓" pulsando (reforço do CTA no meio do vídeo).
- 12–15 s: tela final #1E1A1F com grão. O wordmark **WH / DRINKS** entra por máscara, com um brilho âmbar passando. Depois entram, nesta ordem: "Prova antes *de fechar*", "Degustação cortesia · sem compromisso · até 4 pessoas", o botão "Chama no WhatsApp" (pulsa a cada 1 s), "Open bar de drinks para eventos · PR · SC · RS" e "Beba com moderação. Venda proibida para menores de 18 anos.". A advertência fica fixa até o fim.

**Acabamento:** câmera lenta com interpolação de movimento (120 qps, sem quadros repetidos), Ken Burns em todas as cenas, whips com borrão de movimento, cor quente com os altos amaciados (a cena estourada de laranja ficou de fora), vinheta e grão em todo o vídeo. As fontes são Playfair Display e Inter Tight, arquivos originais do Google Fonts; o carregamento foi conferido antes de cada render.

**Safe zones:** os textos ficam entre y = 290 e y = 1570 (longe dos ~250 px de cima e dos ~350 px de baixo) e à esquerda, fora da faixa direita dos botões. A tela final fica toda entre y = 360 e y = 1500.

## Conformidade (o que foi feito)

- **Rótulos de bebida:** nenhum rótulo de marca aparece legível. Os planos com garrafas foram recortados acima delas. O terço de baixo dos planos da equipe, do serviço e do flair foi desfocado e escurecido. O salão foi desfocado inteiro. A estampa do tapete de bar no plano da coqueteleira recebeu um desfoque que acompanha o movimento.
- **Sem rostos de formandos:** o brinde da turma **não entra**: os rostos ficam colados às taças, e o recorte só nas mãos não ficou seguro. Por isso a cena foi trocada, como o roteiro previa. Os convidados aparecem só desfocados, ao fundo da cena dos tipos de evento. Os rostos que aparecem são dos bartenders (equipe adulta).
- **Sem sugestão de embriaguez,** sem preço e sem escassez. A advertência aparece na tela final.
- **Atenção (para a Revisora):** no fundo do flair aparece a geladeira com o letreiro "Bem gelada" e um adesivo "craft beer / draft beer". São palavras genéricas, não rótulo de marca de bebida, mas ficam parcialmente visíveis. Se a Revisora preferir, dá para fechar mais o quadro nessa cena.

## [CONFIRMAR] antes de subir

1. **Autorização da comissão de formatura para usar o logo da turma.** O logo aparece no gancho A, **e também no corpo das 3 versões** (cena PERSONALIZADO e primeira coluna da tela dividida), porque é a prova visual do "personalizado". Sem autorização por escrito, nenhuma das 3 vai ao ar como está. Nesse caso, peça ao Editor uma versão com o disco do logo desfocado, ou com outra cena no lugar (cerca de 10 min de render).
2. **Áudio ambiente:** a versão com áudio leva o som ambiente do bruto, baixo (cerca de −15 dB, com fade in e fade out). Se houver música tocando no salão e o Instagram reconhecer, use a versão `-sem-audio`.

## Música

Não há música com direitos no arquivo. **A música deve ser escolhida na biblioteca de sons liberados da Meta/Instagram no momento de subir o anúncio** (Gerenciador de Anúncios → mídia → "Adicionar música"/Biblioteca de sons). Sugestão: batida marcada, de 100 a 120 BPM. O vídeo tem viradas em 1,8 s, 3,0 s, 7,5 s, 9,9 s e 12,0 s. Se for usar música, suba de preferência a versão `-sem-audio`.

## Como trocar o wordmark pelo logo oficial

1. Salve o logo em PNG transparente em `fonte-motion/assets/logo-wh.png`.
2. Em `fonte-motion/comp.html`, troque `const LOGO_SRC = '';` por `const LOGO_SRC = 'assets/logo-wh.png';`. O wordmark some e o logo entra com blur, escala e o mesmo brilho âmbar.
3. Rode `fonte-motion/fazer-tudo.sh`. Ele refaz a extração das cenas e o render das versões A, B e C. Precisa de ffmpeg, Node e Playwright (Chromium). Leva uns 10 min.

Textos, tempos e cortes ficam no mesmo `comp.html`: listas `HOOKS`, `BODY` e `SPLIT`, e a função `drawUI`.

## Arquivos

- `render/`: os vídeos e as capas. **Os .mp4 ficam fora do git** (regra `**/render/*.mp4` no `.gitignore`). Para chegar ao Henrique, mande os arquivos direto.
- `fonte-motion/`: o projeto do motion (HTML do compositor, scripts de extração, render e encode, máscaras e fontes).
