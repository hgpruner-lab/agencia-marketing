# Revisão: depoimentos, rodada 3 (D06 a D09 + stories S1 a S8), 10/12/2026

Projeto: open-bar-drinks (WH Drinks) · Revisora
Peças: `criativos/2026-12-09-depoimentos/render/D06.mp4` … `D09.mp4` + `D0x-ganchoB.mp4`, e `S1.mp4` … `S8.mp4`
Fontes conferidas: `briefing.md` (WhatsApp de 10/12), `LEIAME.md` (seção "Rodada 3"), `transcricoes/IMG_2429/2430/2431.md`, `fonte-motion/specs.py` e `data/*.json` (texto exato das legendas), parecer anterior `revisoes/2026-12-09-depoimentos.md`.
Método: ffprobe; ebur128 (loudness integrado, LRA, true peak); quadros a cada 0,25 s nos 4 primeiros segundos (A e B), a cada 0,1 s na saída do título, a cada 1 s no resto; stories a cada 0,5 s; quadros em resolução cheia da tela final, das áreas seguras e dos closes.

## Veredito por vídeo

| Vídeo | Uso | Veredito |
|---|---|---|
| D06 "10 horas" (9,9 s) | Reels | 🔧 AJUSTAR (ou não usar como Reels: o S1 já cobre) |
| D07 "Elas avisaram a empresa toda" | Reels | ✅ APROVADO (A ou B) |
| D08 "O feedback de segunda-feira" | Reels | ✅ APROVADO (A ou B) |
| D09 "Melhores momentos" (55 s) | Reels | ✅ APROVADO (gancho fraco, ver item 5) |
| D09 junto com proposta | WhatsApp/e-mail | 🔧 AJUSTAR (versão leve + tela final sem "link na bio") |
| S1 a S8 | Stories | ✅ APROVADOS (S1 com ressalva do item 2) |

## O que está OK (conferido)

- **Formato:** os 20 arquivos em 1080x1920 (9:16), 30 fps, H.264 yuv420p + AAC 48 kHz estéreo. Durações batem com o LEIAME (D06 9,9 · D07 24,7 · D08 21,7 · D09 55,4 · S1 5,9 · S2 6,7 · S3 5,9 · S4 5,1 · S5 5,5 · S6 6,7 · S7 6,3 · S8 6,6 s). A e B com a mesma duração e o mesmo áudio.
- **Loudness:** integrado −13,9 a −15,3 LUFS, true peak −3,8 a −4,5 dBFS (sem clipping). LRA 0,4–5,3 LU; o D06 dá 9,3 LU só porque 40% dele é tela final quase em silêncio (a fala fica entre −12 e −16 LUFS momentâneo).
- **Gancho:** título com texto já no quadro 0 em todos (A e B), parado e legível até a saída: D06 ~2,3 s, D07 ~2,3 s, D08 ~2,9 s, D09 ~4,0 s. Cumpre os ≥2 s. Fala forte no corte frio.
- **Rosto:** em nenhum quadro o título cobre rosto; ele sai antes de cada close (D06 2,3 s, D07 2,3 s, D08 2,9 s, D09 4,0 s; o close vem 0,1–0,3 s depois). Legenda fica na altura do queixo/pescoço nos closes, sem cobrir boca ou olhos.
- **"Beba com moderação":** visível e opaca desde o quadro 0 em todos os 20 arquivos (plaquinha escura), e na tela final.
- **Legendas x transcrição:** o texto de `specs.py` bate palavra por palavra com as transcrições, inclusive os trechos inéditos do S7 (IMG_2429 [00:18]) e do S8 (IMG_2430 [01:02–01:12]). Falantes conferidos nos quadros (verde-oliva = C1, vermelho = C2), batem com o atribuído.
- **Regras:** sem nome das clientes, da empresa delas, do sítio ou de bartender; sem preço; sem a piada do desconto; **sem "não vou de carro"**; sem "Aperol"; sem "o barato sai caro" e sem o trecho "cara fechada / se sentia obrigado"; sem PR/RS.
- **Tela final (D06 a D09, A e B):** logo oficial, CTA certo (D06/D08 "Solicite seu orçamento / Pelo link na bio"; D07/D09 "Agende sua degustação / Link na bio para solicitar orçamento"), **"ou chama no WhatsApp: (48) 99960-2898" correto** (igual ao briefing de 10/12), "@WHDRINKS · SANTA CATARINA" e "Beba com moderação". Tudo acima de ~1.420 px (WhatsApp ~1.255 px, @ ~1.340 px), fora da faixa da interface do Reels. Sem cursor de mão. Fica ≥2,5 s parado.
- **Stories:** sem título e sem tela final, como pedido. Selo + etiqueta começam em ~235 px (no limite de baixo da barra de perfil, sem ficar embaixo dela); legenda em ~1.075 px e "Beba com moderação" em ~1.500 px, livres da barra de resposta. Sobra espaço entre 1.550 e 1.700 px para o adesivo de link/WhatsApp.
- **Português:** sem erro de grafia em títulos, legendas e telas finais. Construções orais mantidas como foram ditas ("esse ano", "tu percebe", "iríamos"): correto para depoimento.

## Ajustes

### D06 — Editor de vídeo + decisão do Henrique

1. **Título A "Ano que vem: 10 horas de bar" — trocar pelo B "De 6 para 10 horas de festa".** "10 horas de bar" em destaque, com as duas de copo na mão, puxa para "mais tempo bebendo". O Anexo A do CONAR não aceita estimular consumo excessivo. "Festa" diz a mesma coisa sem esse risco. Usar só o `D06-ganchoB.mp4`.
2. **"Ano que vem, 10 anos" / "10 anos, 10 horas" não se entende fora de contexto** (os 10 anos são da empresa delas; isso não aparece no vídeo). Quem vê pode achar que errou a legenda. Vale também para o S1. Como corrigir (opcional): uma etiqueta pequena e fixa (≥2 s) no trecho "10 anos": "a empresa delas faz 10 anos". Ou explicar na legenda do post/story.
3. **Proporção fala x tela final.** São 5,9 s de fala e 4,0 s de tela final (40% do vídeo). No Reels a pessoa sai antes do CTA e o loop volta para uma tela parada. **Decisão do Henrique:** (a) não usar o D06 como Reels e postar só o S1 nos stories (o conteúdo é o mesmo), ou (b) Editor encurta a tela final do D06 para ~2,5 s e, se ele aceitar repetir, estica a fala com "Foi muito bom, gente. Ano que vem, com certeza" do D05 (~13 s, como o LEIAME sugere). Recomendo a (a).

### D07 — sem ajuste obrigatório
4. (Opcional) A palavra "vão" de "vocês **vão** amar" fica só ~0,08 s na tela (2 quadros) e quase não aparece. Não muda o sentido. Se houver re-render, segurar por ~0,2 s. Editor de vídeo.

### D09 — Editor de vídeo (proposta) · Copywriter (post)
5. **Reels: gancho fraco.** "O que as clientes disseram" e "Melhores momentos do depoimento" não prendem nos 3 s como os títulos dos outros. Para o Instagram, ele funciona melhor como **post fixado / destaque** do que como Reels de alcance. Se for postar, usar o A.
6. **Para mandar junto com proposta: fazer uma versão `D09-proposta.mp4`.**
   - **Peso:** 48,5 MB. Não vai como anexo de e-mail (o Gmail limita a 25 MB) e o WhatsApp recomprime forte. Como corrigir: exportar uma versão de ~12–15 MB (ex.: 720x1280, CRF ~26, áudio 128k).
   - **Tela final:** "Link na bio para solicitar orçamento" não faz sentido para quem já está recebendo o orçamento no WhatsApp. Como corrigir: na versão proposta, tela final só com logo + "Agende sua degustação" + "(48) 99960-2898" (sem "link na bio" e sem o @). Ou tirar a tela final e terminar em "Ano que vem, com certeza".
   - **Conteúdo:** serve para proposta. Sem comparação com concorrente, sem Aperol, sem preço, 11 trechos curtos com segurança + degustação + recomendação. Única ambiguidade é a que já foi apontada no D05 ("A equipe também… eles amaram todos" = os colegas delas, não a equipe da WH). Na mensagem que vai com o vídeo, o texto pode dizer "os colegas amaram os drinks".

### Stories — sem ajuste obrigatório
7. S1: ver item 2 ("10 anos" sem contexto). Na hora de postar, o adesivo de link/WhatsApp vai entre 1.550 e 1.700 px para não cobrir a legenda nem o "Beba com moderação". Social media.

## Lembretes (valem desde a rodada 1)

- **Ninguém ouviu os vídeos.** Conferi só o técnico. O Henrique precisa assistir com som, principalmente o D06 e o S1 (risadas e fala sobreposta), os cortes do D09 (11 emendas) e a voz do entrevistador da WH no fim do D06/S1 ("10 anos, 10 horas. Boa!").
- **Parquinho infantil ao fundo** em quase todos os planos e **idade aparente da cliente de vermelho**: tudo isso é só para orgânico/proposta. Nada vai para anúncio pago sem versão sem parquinho e sem confirmar a idade.
- D01 a D05 seguem sem o número do WhatsApp na tela final (padronizar só se o Henrique quiser).

## Quem corrige

- **Editor de vídeo:** itens 3(b) se escolhido, 6 (versão proposta), 2 e 4 opcionais.
- **Henrique:** item 1 (confirmar o gancho B do D06), item 3 (D06 como Reels ou só story), assistir com som.
- **Copywriter / Social media:** contexto do "10 anos" e da "equipe" nas legendas dos posts e na mensagem da proposta (itens 2, 6 e 7).

**Veredito para o CEO:** 🔧 AJUSTAR só no D06 e no D09 para proposta. D07, D08, D09 (Reels) e S1 a S8 estão APROVADOS para orgânico. O D06 deve ir com o gancho B ou ficar só como story (S1). O D09 serve para proposta depois de uma versão leve (≤15 MB) com tela final sem "link na bio".
