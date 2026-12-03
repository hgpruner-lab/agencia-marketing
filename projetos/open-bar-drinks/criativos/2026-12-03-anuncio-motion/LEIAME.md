# Anúncio motion: pré-formatura (WH Drinks)

**Projeto:** open-bar-drinks · **Responsável:** Editor de vídeo · **Feito em:** 03/12/2026
**Versão atual: rodada 4.** O Henrique escolheu a versão que abre com o **flair** como principal.
**Base:** `roteiro-textos.md` (Copywriter), referência New Cia (`referencia-newcia.md`), bruto `brutos/preformatura-medicina.mp4` e logo oficial `../../marca/logo-wh-original.png`.
**Objetivo:** prender nos 3 primeiros segundos e levar ao clique em "Enviar mensagem" (WhatsApp).

## Rodada 5 (03/12): mais bar e o brinde da turma (só `anuncio-flair`)

Pedido do Henrique: mostrar os convidados brindando, mostrar mais o bar e dar menos zoom em rosto e detalhe. Só a versão flair foi refeita. As versões A e C continuam da rodada 4.

O que mudou:
- **Gancho (0–2,0 s):** flair em plano aberto, com o quadro inteiro, o balcão, a luminária e a parede do bar. O zoom vai de 100% a 103%.
  - "BARTENDER / ou atração?" e a tarja desceram para y ≈ 1000–1490, para não cobrir o bartender.
- **Rótulos:** desfoque localizado só nas garrafas do balcão e no letreiro da geladeira, sem recortar o quadro.
- **Coado (2,0–3,6 s) e papel de arroz (3,6–6,4 s):** zoom máximo de 105% (antes 118% e 110%).
- **Equipe (6,4–9,2 s):** plano aberto com o bar montado (luminárias, fileira de taças, flores); as garrafas da frente ficam desfocadas.
- **Tipos de evento (9,2–12,0 s):** agora sobre o **brinde da turma**, em plano aberto e câmera lenta (cerca de 40%), com as taças se encontrando e o painel "Medicina 2025–2030" ao fundo, sem ninguém bebendo.
  - As 5 linhas desceram para y ≈ 1000–1550 (82 px), para deixar as taças à vista.
- **Tela dividida (12–15,2 s):** as colunas do papel de arroz e do coado foram de 122–125% para 105%.
- **Igual à rodada 4:** tempos, textos, transições, tela final, advertência (31 px) e logo.
- **Tamanho:** 10,5 MB com áudio e 10,2 MB sem áudio. Nenhum quadro preto.
- **Fonte:**
  - A comp anterior ficou guardada fora do projeto.
  - As cenas novas (`toast`, `teamw`, `flairw`) são extraídas do bruto em quadro inteiro (`extract.sh <nome> <início> <duração> 2160 3840 0 0 none 0`), como em `../2026-12-03-10-criativos/fonte-lote1/fazer-tudo.sh`.
  - Os parâmetros estão no topo de `fonte-motion/comp.html` (CLIPS e ZONES).
- **[CONFIRMAR] com o Henrique:**
  - Os formandos do brinde aparentam ter menos de 25 anos. A cena está em plano aberto e sem ninguém bebendo, mas a regra do CONAR pede uma decisão consciente dele.
  - O painel mostra parte do nome da universidade.

## Versões (pasta `render/`)

Todas: 1080x1920 (9:16), 30 fps, **18,6 s**, H.264 (+ AAC), entre 10,2 e 10,8 MB cada. O corpo é igual nas 3; só o gancho (0–3,6 s) muda.

| Arquivo | Gancho (0–3,6 s) |
|---|---|
| **`anuncio-flair.mp4` (PRINCIPAL)** | **BARTENDER / ou atração?** + "Não entregamos só um open bar. / Entregamos uma experiência." Flair em câmera lenta com speed ramp (o canto direito fica fora de foco para esconder a geladeira); aos 2,0 s, whip para a coqueteleira |
| `anuncio-A.mp4` | **O LOGO DA TURMA / no drink.** + "Feito só pra vocês." Close do papel de arroz na espuma; aos 2,0 s, corte com flash âmbar para a coqueteleira |
| `anuncio-C.mp4` | **PROVA ANTES / de fechar.** + selo "degustação · agende" + "Agende tua degustação." Drink sendo coado em câmera lenta |
| `anuncio-X-sem-audio.mp4` | o mesmo vídeo, sem nenhum som (para subir com a música da Meta) |
| `capa-flair.png` (1,6 s), `capa-A.png` (1,5 s), `capa-C.png` (2,0 s) | quadro do gancho com todos os textos nítidos |

A versão B antiga (`anuncio-B*`, `capa-B.png`) foi substituída pela `anuncio-flair`.

## Corpo novo (rodada 4)

1. **3,6–6,4 s:** papel de arroz na espuma, com **PERSONALIZADO** + "Papel de arroz com a logo, / as cores e a história de vocês."
2. **6,4–9,2 s:** equipe, com **EQUIPE no balcão** + "Montada para o teu evento. / Do começo ao fim, sem fila." ("10 anos de experiência" não entrou porque ainda não foi confirmado.)
3. **9,2–12,0 s:** salão desfocado, com **Formaturas / Casamentos / Aniversários / Empresas / Social** (5 linhas no mesmo estilo e na mesma animação, alternando branco e âmbar) + "e muito mais", menor, embaixo.
4. **12,0–15,2 s:** oferta numa tela dividida em 3 colunas (papel de arroz, coqueteleira, mãos preparando), com **PROVA ANTES de fechar.** + "Agende tua degustação / no nosso espaço." + selo "degustação · agende" + botão "Chama no WhatsApp ↓". A cena "Show / O bar vira atração." saiu, porque repetia o gancho.
5. **15,2–18,6 s:** tela final com o logo oficial da WH (fade, escala leve e brilho dourado só sobre o desenho do logo), **Solicite seu orçamento**, botão **Chama no WhatsApp**, "Open bar de drinks · Santa Catarina" e a advertência em 31 px.

O monograma WH aparece como marca d'água discreta no canto superior direito de 3,7 a 12,0 s.

## Transições (revisadas quadro a quadro)

A "cortada" depois da tela dos tipos de evento vinha de um plano de 0,6 s do bartender servindo, entrando com corte seco e logo depois um whip. Esse plano saiu. Agora as transições são estas:

| Tempo | Transição |
|---|---|
| 2,0 s | whip curto (0,22 s) com borrão de movimento: do flair para a coqueteleira (flair e C) / corte com flash âmbar (A) |
| 3,6 s | whip curto com borrão de movimento, do gancho para o papel de arroz |
| 6,4 s | dissolve de 0,4 s com leve zoom, do papel de arroz para a equipe |
| 9,2 s | dissolve de 0,4 s, da equipe para o salão desfocado. O escurecimento do salão entra junto com o dissolve, sem salto de cor. O fim do plano da equipe foi encurtado, porque escurecia no bruto. |
| 11,85–12,5 s | as 3 colunas da oferta descem em cascata por cima do salão, sem quadro preto |
| 15,05–15,35 s | dissolve da tela dividida para a tela final escura |

Os textos saem em 0,12 s com desfoque logo antes de cada transição e entram depois dela.

## Tempos de cada texto (legível a partir de → começa a sair = tempo parado)

| Tela | Texto | Legível a partir de | Sai | Parado |
|---|---|---|---|---|
| Gancho flair | BARTENDER (já no quadro 0) / ou atração? | 0,23 s / 0,42 s | 3,48 s | 3,1–3,3 s |
| | Não entregamos só um open bar. / Entregamos uma experiência. | 1,40 s | 3,48 s | 2,1 s |
| Gancho A | O LOGO DA TURMA (quadro 0) / no drink. | 0,27 s / 0,42 s | 3,48 s | 3,1–3,2 s |
| | Feito só pra vocês. | 1,40 s | 3,48 s | 2,1 s |
| Gancho C | PROVA ANTES (≥ 70% no quadro 0) / de fechar. | 0,30 s / 0,45 s | 3,48 s | 3,0–3,2 s |
| | selo "degustação · agende" / Agende tua degustação. | 1,25 s / 1,40 s | 3,48 s | 2,1–2,2 s |
| Corpo | PERSONALIZADO + Papel de arroz com a logo, as cores e a história de vocês. | 4,02 s | 6,28 s | 2,26 s |
| | EQUIPE no balcão + Montada para o teu evento. Do começo ao fim, sem fila. | 6,84 s | 9,08 s | 2,24 s |
| | Formaturas / Casamentos / Aniversários / Empresas / Social + e muito mais | 9,75 s | 11,88 s | 2,13 s |
| | PROVA ANTES de fechar. + Agende tua degustação no nosso espaço. + botão + selo | 12,62 s | 15,05 s | 2,43 s |
| Tela final | Logo WH + Solicite seu orçamento + botão Chama no WhatsApp + Open bar de drinks · Santa Catarina + advertência | 15,66 s | até o fim (18,6 s) | 2,94 s |

## Conformidade

- **Rótulos de bebida:**
  - As garrafas estão recortadas ou desfocadas e a estampa do tapete de bar fica desfocada acompanhando o movimento.
  - A cena do papel de arroz termina antes do corte do bruto, onde aparecia o balcão com Aperol.
  - Na coluna das mãos da tela dividida, o quadro foi fechado nas mãos, sem as garrafas do fundo.
  - Nenhum rótulo aparece legível.
- **Pessoas:** os convidados aparecem só desfocados, na tela dos tipos de evento. O brinde da turma não entra. Os rostos em destaque são dos bartenders.
- **Oferta e região:**
  - Nada de preço, escassez, "cortesia", "sem compromisso" ou "até 4 pessoas".
  - A região citada é só "Santa Catarina".
  - A advertência "Beba com moderação. Venda proibida para menores de 18 anos." fica na tela final de 15,2 a 18,6 s, em 31 px.
- **Safe zones:** os textos ficam entre y ≈ 290 e y ≈ 1570, fora da faixa direita dos botões.
- **Logo da turma:** liberado pelo Henrique em 03/12 e mostrado sem desfoque. [CONFIRMAR] se há registro por escrito da comissão guardado na pasta do projeto.

## Música e áudio

A versão com áudio leva só o som ambiente do bruto, baixo (cerca de −15 dB, com fade in e fade out), e não tem música com direitos. **Escolha a música na biblioteca de sons liberados da Meta/Instagram na hora de subir o anúncio** e, nesse caso, use a versão `-sem-audio`. As viradas para sincronizar a música ficam em 2,0 s, 3,6 s, 6,4 s, 9,2 s, 12,0 s e 15,2 s.

## Edição

- Logo da tela final e marca d'água: `fonte-motion/assets/logo-wh.png` (oficial) e `fonte-motion/assets/mono.png`. Para atualizar, troque os arquivos mantendo o nome.
- Textos, tempos e cortes ficam em `fonte-motion/comp.html`: objeto `T` (linha do tempo), listas `HOOKS`, `BODY` e `SPLIT`, e a função `drawUI`.
- Para refazer tudo, rode `fonte-motion/fazer-tudo.sh` (gera flair, A e C). Precisa de ffmpeg, Node e Playwright (Chromium).
- Os `.mp4` ficam fora do git (regra `**/render/*.mp4` no `.gitignore`). Para chegar ao Henrique, mande os arquivos direto.
