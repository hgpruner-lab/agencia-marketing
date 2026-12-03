# Revisão: anúncio motion pré-formatura (A, B, C)

**Projeto:** open-bar-drinks (WH Drinks) · **Revisora** · **Data:** 03/12/2026
**Peças:** `criativos/2026-12-03-anuncio-motion/render/anuncio-A.mp4`, `anuncio-B.mp4`, `anuncio-C.mp4` (+ `-sem-audio`), `capa-A/B/C.png`, `LEIAME.md`, `roteiro-textos.md`
**Como revisei:** quadros extraídos com ffmpeg: folhas a 4 fps do vídeo inteiro, os 3 primeiros segundos a 10 fps, as transições (1,6 s, 2,9 s, 7,4 s, 9,8 s) a 30 fps e quadros em resolução cheia nos pontos críticos. Medi as posições em pixels (safe zones e advertência) e o áudio (volumedetect).

## O que está certo

- **Formato:** os 3 vídeos têm 1080x1920, 30 fps e 15,0 s, com H.264 + AAC. O áudio ambiente está baixo (média −34 dB, pico −18 dB). As versões `-sem-audio` não têm mesmo nenhuma faixa de som. As capas têm 1080x1920.
- **Ganchos:** os 3 começam já na imagem forte, sem logo da WH nem placa. O título grande (Playfair) entra em 0–0,1 s, a 2ª linha em âmbar até 0,8–1,3 s e o apoio em 1,7–1,8 s. Dá para ler sem som. O A é o mais forte e o mais diferente. O C fala direto com quem vai clicar para o WhatsApp.
- **Português:** os acentos estão todos certos (atração, balcão, Aniversário, Degustação, vocês, mão, até). Não encontrei erro nem frase truncada no quadro final de cada animação.
- **Fidelidade ao roteiro aprovado:** os ganchos, o corpo, a tela dividida e a tela final batem com o `roteiro-textos.md`. A única diferença é "a história" no lugar de "história", e ela melhora o texto. A oferta está dentro do briefing: degustação cortesia, sem compromisso, até 4 pessoas, PR · SC · RS, sem preço e sem escassez.
- **Advertência:** "Beba com moderação. Venda proibida para menores de 18 anos." aparece de 12,0 a 15,0 s, fixa, em y 1476–1503 e x 134–945, com cinza-claro (≈ #E0DBDD) sobre #1E1A1F. Ela é legível no quadro em tamanho real (corpo de cerca de 26–28 px).
- **Pessoas:** não aparece rosto de convidado bebendo. Os convidados só aparecem desfocados ao fundo (5,5–6,7 s), e os rostos em destaque são dos bartenders. Nada sugere embriaguez.
- **Rótulos no corpo:** a garrafa do flair passa borrada, a garrafa de vinho do plano de 6,7–7,5 s está sem rótulo visível, as garrafas do balcão estão desfocadas e os whips de 3,0 s, 7,5 s e 9,9 s estão limpos.
- **Safe zones:** os textos ficam entre y ≈ 310 e y ≈ 1510. Nada entra nos ~250 px de cima nem nos ~350 px de baixo. O selo "cortesia" (x 795–995, y 305–500) está alto, longe da coluna de ícones. A tela final inteira fica entre y 396 e 1503.

## 🔧 AJUSTAR

### Bloqueantes

1. **Rótulo de Aperol legível no gancho A (só na versão A).**
   - **Onde:** `anuncio-A.mp4`, de 1,70 s a 1,77 s (3 quadros, durante o match cut da espuma para a coqueteleira).
   - **O quê:** entra um plano do balcão com as taças em fila e, no canto inferior esquerdo, a garrafa vermelha da Aperol, com a tampa "A" e o rótulo "APEROL" legíveis, ao lado de uma garrafa transparente no formato da Absolut. É pouco tempo, mas está dentro do gancho, e o revisor da Meta e quem pausa o vídeo veem.
   - **Como corrigir:** fazer o match cut direto do quadro do logo na espuma para a coqueteleira, sem o trecho do bruto de 7,8–8,0 s. Se quiser manter esse trecho, recortar acima das garrafas ou desfocá-las.
   - **Quem corrige:** Editor de vídeo.

2. **Logo da turma sem autorização (afeta A, B e C).**
   - **Onde:** no A, de 0,0 a 1,7 s (o gancho inteiro) e na `capa-A.png`. Nas 3 versões, de 3,0 a 4,3 s (cena PERSONALIZADO, logo nítido no centro) e de 9,9 a 12,0 s (1ª coluna da tela dividida). O brasão com o caduceu também identifica o curso.
   - **O quê:** é material de terceiro (a comissão de formatura) em anúncio pago. Sem autorização por escrito, nenhuma das 3 versões vai ao ar como está.
   - **Como corrigir:**
     - (a) O CEO pede ao Henrique a autorização por escrito da comissão (mensagem ou e-mail serve) e guarda na pasta do projeto. Se ela vier, este item está resolvido.
     - (b) Enquanto ela não vem, o Editor faz versões B e C "sem logo": na cena PERSONALIZADO, desfocar o disco do logo (desfoque forte, que acompanhe o movimento) ou trocar a cena por outra taça sem logo. Na tela dividida, trocar a 1ª coluna por outro plano ou desfocar o disco.
     - (c) A versão A não tem conserto sem a autorização, porque o gancho é o próprio logo. Ela fica em espera.
   - **Quem corrige:** CEO/Henrique (autorização). Editor de vídeo (versões B e C sem logo).

### Importantes (corrigir no mesmo render)

3. **Primeiro quadro cortado no B e no C.**
   - **Onde:** no C, de 0,00 a 0,10 s, "PROVA ANTES" aparece cortado ao meio, só a metade de baixo das letras, por causa da máscara de descida. No B, em 0,00 s, "BARTENDER" sai pela borda direita (vira "BARTENDE…") por causa da escala de 120%.
   - **O quê:** o quadro 0 é o que aparece quando o vídeo ainda não deu play. Com a palavra cortada, o gancho perde força.
   - **Como corrigir:** no C, começar a animação com o texto já inteiro, ou com no mínimo 70% da altura visível, e deixar só o deslize de descida. No B, limitar a escala inicial para "BARTENDER" caber em x ≤ 980 já no quadro 0, por exemplo 108 → 100% em vez de 120 → 100%.
   - **Quem corrige:** Editor de vídeo.

4. **Capa B pegou a animação no meio.**
   - **Onde:** `capa-B.png`.
   - **O quê:** "ou atração?" está semitransparente e borrado.
   - **Como corrigir:** gerar a capa a partir de um quadro em que as duas linhas já estão nítidas, por exemplo 1,0–1,4 s do B. Conferir de novo as capas A e C depois do novo render.
   - **Quem corrige:** Editor de vídeo.

### Recomendados (não bloqueiam)

5. **Letreiro "Bem gelada" e adesivo "craft beer / draft beer".**
   - **Minha decisão: é aceitável quanto à política.** São palavras genéricas, não rótulo nem marca registrada de bebida.
   - **Ajuste recomendado:** no gancho B (0–1,8 s), o adesivo laranja "craft Beer" fica inteiro à direita do bartender e o letreiro "Bem gelada" encosta em "ou atração?". Isso puxa o olho para cerveja nos 3 segundos mais importantes de um anúncio de drinks. Como o B vai ser renderizado de novo de qualquer jeito (item 3), fechar o quadro uns 15% pela direita nesse trecho, ou escurecer e desfocar a geladeira. No corpo (7,5–9,9 s e 3ª coluna da tela dividida), pode ficar como está.
   - **Quem corrige:** Editor de vídeo.

6. **"Show" encosta na coluna de ícones.**
   - **Onde:** 7,7–9,9 s, nas 3 versões. A palavra "Show" ocupa x 96–960 e y ≈ 1050–1250, que é a altura dos botões de curtir e comentar do Reels.
   - **Como corrigir:** reduzir a palavra cerca de 8%, ou deslocá-la para a esquerda, até ficar em x ≤ 900.
   - **Quem corrige:** Editor de vídeo.

7. **Advertência um pouco maior (opcional).**
   - **Onde:** tela final.
   - **O quê:** a advertência está legível, mas é o menor texto do vídeo.
   - **Como corrigir:** subir de ~26 px para 30–32 px de corpo. Mantém a hierarquia e dá folga no celular.
   - **Quem corrige:** Editor de vídeo.

## Veredito por versão

- **A:** 🔧 AJUSTAR: tirar o flash da Aperol em 1,70–1,77 s. Mesmo corrigido, só vai ao ar com a autorização da comissão, porque o logo é o gancho.
- **B:** 🔧 AJUSTAR: logo da turma no corpo (autorização ou versão sem logo), quadro 0 cortado e capa B borrada. Fechar o quadro no "craft beer" do gancho é recomendado.
- **C:** 🔧 AJUSTAR: logo da turma no corpo (autorização ou versão sem logo) e quadro 0 com o texto cortado. É a mais perto de ficar pronta.

**Para mostrar primeiro ao Henrique: a C.** Ela não depende do logo no gancho, não tem flash de rótulo, abre com a oferta que mais leva ao clique no WhatsApp (degustação cortesia) e fica pronta com o render sem logo no corpo. A A continua sendo a principal do teste assim que chegar a autorização e o flash for corrigido.
