# Imagens de IA para os vídeos (C04–C08)

**Aviso obrigatório em toda peça que usar estas imagens: "Imagem ilustrativa (gerada por IA)".**
Nenhuma delas mostra evento real da WH Drinks.

## Situação em 03/12/2026

| Imagem | Status |
|---|---|
| N1, N2, N3, N4 (novas) | **NÃO geradas.** A ElevenLabs recusou a geração: limite diário de imagens do plano gratuito (`free_tier_image_limit_reached`). Nada foi cobrado. |
| hero, shaker, sem-alcool (antigas) | Prontas em 1:1, 4:5 e 9:16 (pasta `prontas/`). |

Flow já montado na ElevenLabs, com os 4 nós configurados (Seedream 5.5, prompts abaixo), pronto para rodar quando o Henrique liberar
(amanhã, quando o limite diário zerar, ou com plano pago):
https://elevenlabs.io/app/flows/uy0fs1dRgtaWtycMZobB
Estimativa: ~3.140 créditos para as 4 imagens (4 variações cada).

## Imagens antigas (site) — versões prontas para vídeo

Origem: `projetos/open-bar-drinks/site/assets/img/` (1280x720, IA). Script: `preparar-16x9.sh` (lanczos + unsharp leve).

| Imagem | O que é | Usada em | Versões em `prontas/` | Técnica |
|---|---|---|---|---|
| hero.jpg | drink âmbar com alecrim fumegando no balcão | C06 (9:16), C07 (1:1), C08 (4:5 dissolve) | hero_1x1, hero_4x5, hero_9x16 | 1:1 e 4:5 recorte direto no drink; 9:16 = fundo desfocado + 4:5 nítido no centro com degradê |
| shaker.jpg | mãos/braço de bartender com coqueteleira (sem rosto) | C04 (4:5), C06 (9:16), C07 (1:1) | shaker_1x1, shaker_4x5, shaker_9x16 | recorte direto; 9:16 = extensão de bordas desfocada (o fundo desfocado comum criava "fantasma" das mãos) |
| sem-alcool.jpg | drink vermelho com frutas | C06 (9:16), C08 (4:5) | sem-alcool_1x1, sem-alcool_4x5, sem-alcool_9x16 | idem shaker (extensão de bordas no 9:16) |

Observações para os editores:
- No 9:16 a imagem nítida ocupa a faixa central (y 285–1635); topo e base são fundo escuro/desfocado — bom para texto e para as áreas livres de stories.
- A ampliação é 1,5x (1:1) e 1,9x (4:5 e centro do 9:16): fica boa em tela de celular, mas evite zoom-in acima de ~110%.
- Não chamar o `sem-alcool` de "sem álcool" sem confirmação do Henrique (ver conceitos.md, C06).

## Imagens novas (pendentes) — prompts e destino

Modelo escolhido: **Seedream 5.5** (ByteDance), o de maior resolução fotorrealista disponível (até 3K).
Parâmetros configurados: N1 e N2 9:16 3K; N3 custom 2400x3000 (4:5); N4 1:1 3K.

| Id | Usada em | Proporção | Arquivo previsto |
|---|---|---|---|
| N1 gelo | C06 | 9:16 | `ia/N1.png` |
| N2 bar montado | C07 (1:1), C08 (4:5) | 9:16 (recortar) | `ia/N2.png` |
| N3 três drinks | C04, C08 | 4:5 | `ia/N3.png` |
| N4 bar comum (contraste) | C05 | 1:1 (usar 9:8 na metade de cima) | `ia/N4.png` |

**N1:** Vertical 9:16 photorealistic macro shot of a single large crystal-clear ice sphere dropping into a heavy cut-crystal rocks glass on a dark polished wooden bar counter, cold white mist swirling out of the glass, tiny water droplets frozen mid-air, warm amber bokeh lights in the deep background, dark moody palette with amber highlights, cinematic rim lighting, shallow depth of field, high detail. No people, no hands, no text, no logos, no bottles, no labels.

**N2:** Vertical 9:16 photorealistic wide shot of an elegant event cocktail bar fully set up and empty just before a party: long softly illuminated white marble counter, neat rows of coupe glasses and polished copper and steel shakers, geometric faceted pendant lamps glowing warm gold above the bar, event hall with flowers and string lights softly out of focus behind, dim golden ambience, dark tones with amber highlights, cinematic, high detail. No people, no text, no logos, no visible bottle labels.

**N3:** 4:5 photorealistic studio shot of three different craft cocktails standing side by side on a dark marble bar top: left an amber cocktail in a crystal coupe with an orange peel twist, center a pink cocktail with a thick smooth white foam top in a coupe glass, right a pale green citrus cocktail in a tall highball glass with clear ice and a lime wheel. Dark background with warm amber bokeh, soft rim light on each glass, generous empty space in the top third for text, high detail. No people, no hands, no text, no logos, no bottles, no labels.

**N4:** Square photorealistic photo of an ordinary, plain party drinks table: a white plastic folding table with stacked clear disposable plastic cups, a plain white plastic pitcher and a simple white cooler box, flat cold fluorescent overhead lighting, slightly desaturated colors, generic banquet hall softly out of focus in the background. Clean and tidy but unremarkable and generic. No people, no hands, no text, no logos, no brand names, no cans, no bottles, no labels.

Quando forem geradas: as nativas já saem no formato principal; recortes secundários (N2 → 1:1 e 4:5) são recorte direto + `scale=...:flags=lanczos` (a fonte é 3K, não precisa de fundo desfocado).
