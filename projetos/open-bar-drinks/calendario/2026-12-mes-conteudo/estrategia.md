# Estratégia do mês: conteúdo que vira pedido de orçamento (14/12/2026 a 12/01/2027)

**Projeto:** open-bar-drinks (WH Drinks, @whdrinks) · **Responsável:** Social media · **Feito em:** 09/12/2026 · **Rodada 2:** 10/12/2026
**Base:** pesquisa do Espião `pesquisa/2026-12-09-social-que-converte.md` (30 vídeos do nicho, de vizinhos e de fora do nicho) e decisões do Henrique de 09/12 no `briefing.md`.

## Objetivo
Levar quem decide um **evento grande** (comissão de formatura, RH, organizadora de congresso e convenção, associação, espaço de eventos) a clicar no link da bio ou no WhatsApp e pedir orçamento ou degustação. Views e seguidores são meio, não meta.

## Para quem falamos
Com **quem paga e decide**, não com o convidado ([referência: o bartender que fala com a mãe da debutante](https://www.tiktok.com/@atlmixersmobilebartender/video/7660356689736011021)). O gancho nomeia a pessoa: "Se você é da comissão...", "Para o RH que...".

## Funil
| Etapa | Pergunta do cliente | Formatos do mês | Sinal que medimos |
|---|---|---|---|
| **Alcance** (19 posts) | "Quem são esses?" | flair, drink com resultado no 1º quadro, bastidor, antes e depois, recap, 1 trend por semana | alcance fora dos seguidores, compartilhamentos |
| **Confiança** (18 posts) | "Dão conta do meu evento?" | Henrique falando para a câmera, "como funciona", listas para comissão e RH, depoimentos | salvamentos, visitas ao perfil por alcance |
| **Orçamento** (14 posts) | "Como eu chamo?" | resposta a pergunta real, depoimento com chamada, degustação por dentro, stories com adesivo de link | toques no link, conversas no WhatsApp, orçamentos, degustações |

## Proporção semanal (feed: 11 a 13 posts por semana, pelo menos 1 Reels por dia)
- **3 a 4 de confiança:** 2 do Henrique falando (manchete na tela) + 1 "como funciona" ou lista + 1 depoimento.
- **3 a 4 de alcance:** 1 vídeo de detalhe (flair, drink, papel de arroz) + 1 em foto (antes e depois, recap) + **no máximo 1 trend**.
- **3 a 4 de orçamento:** 1 resposta a pergunta real + 1 depoimento ou degustação com chamada direta.
- **Formatos:** cerca de 4 Reels para cada carrossel (40 Reels e 11 carrosséis no mês); todo dia tem pelo menos 1 Reels.
- **Stories:** todo dia, uma sequência de 5 a 9 com começo, meio e link (`stories.md`).
O Espião recomenda 4 a 5 posts por semana; aqui são 11 a 13 porque o Henrique pediu 1 a 2 vídeos por dia. O risco é repetir o acervo; por isso 24 posts são material novo (gravações G1 a G4) e as fotos do acervo não se repetem no mesmo formato.

## Pilares de conteúdo (voltados para evento grande)
1. **Operação em escala (30%):** sem fila, equipe dimensionada, bartenders com mais de 10 anos de experiência, 2 módulos de bar próprios + extras conforme o evento, bastidor.
2. **Personalização (20%):** logo da turma ou da empresa no drink, cardápio com a cara do evento, welcome drink.
3. **Prova (20%):** depoimentos reais, casamento e convenção já feitos, "evento corporativo do Sebrae" (sem número, sem logo), fotos reais.
4. **Como contratar (20%):** passo a passo, perguntas reais, degustação no espaço próprio, atendimento em PR, SC e RS no orgânico (decisão do CEO; em anúncio, só SC).
5. **Alcance e datas (10%):** flair, receitas sem álcool de fim de ano, trend da equipe, Natal e Ano-Novo.
Congresso entra como "estamos preparados para", nunca como experiência. Não afirmar capacidade máxima em número.

## CTA padrão
- **Regra do Henrique (10/12):** post sobre degustação → **"Agende sua degustação"**; todos os demais → **"Solicite seu orçamento"**. Sempre com **"link na bio ou chama no WhatsApp"**.
- **Contato cedo:** no carrossel, o contato entra no passo 1 ou 2; no vídeo, a tela final fica 2 s ou mais.
- **Stories:** adesivo de link no último story e em um do meio.
- **Não usar:** "comenta X" como caminho principal (0 comentários no "7 perguntas"), preço, "cortesia / sem compromisso / até 4 pessoas", "show".
- **Pré-requisito:** o número do WhatsApp comercial e o destino do link da bio. Para medir, o Dev cria um link de rastreio próprio para a bio e outro para os stories.

## Metas que vamos medir (sem número inventado)
A conta ainda tem alcance de centenas por post, então não há base para prometer número. **A semana 1 vira a linha de base** e o Analista propõe as metas das semanas 2 a 4 em cima dela.
| Métrica | Fonte | Quando |
|---|---|---|
| **Pedidos de orçamento e degustações agendadas** que vieram do Instagram | Comercial (perguntar "como nos conheceu?" e marcar) | toda semana |
| Conversas iniciadas no WhatsApp a partir do Instagram | WhatsApp (link de rastreio) | toda semana |
| Toques no link da bio e no adesivo de link | Metricool / Instagram | toda semana |
| Visitas ao perfil ÷ alcance (o "7 perguntas" fez 12,2%, base pequena: 5 de 41) | Windsor / Metricool | 7 dias após cada post |
| Salvamentos + compartilhamentos ÷ alcance | Windsor / Metricool | 7 dias após cada post |
| Respostas de enquete e caixinha; saída por story | Instagram | por sequência |
Regras de leitura (aprendizados de 02/12): comparar por taxa sobre o alcance, decidir em 7 dias, contar só comentário de terceiros (há uma resposta automática duplicando comentários, a corrigir pelo Dev).

## Ritmo de aprovação
Toda quinta o lote da semana seguinte vai ao Henrique pelo CEO. Com o "aprovado", o CEO agenda o feed no Metricool com `createScheduledPost` (publicação automática no horário, como em 01/12). É automático para o que está PRONTO ou já PRODUZIDO e aprovado; o que depende de gravação entra quando o material chega. Os stories sem adesivo são agendados junto; os com adesivo ficam numa pasta do dia para postar pelo app: 2 a 4 entradas por dia, cerca de 15 a 20 minutos no total. Responsável: Henrique.
