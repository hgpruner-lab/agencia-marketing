# Revisão: plano de conteúdo do mês (14/12/2026 a 12/01/2027)

Projeto: open-bar-drinks (WH Drinks) · Revisora · Feita em 09/12/2026 (parecer com data de 10/12, a pedido do CEO)
Peças: `calendario/2026-12-mes-conteudo/` (`calendario.md`, `calendario.csv`, `estrategia.md`, `stories.md`, `producao-semana-1.md`, `gravar.md`)
Base: `briefing.md`, `pesquisa/2026-12-09-social-que-converte.md`, `captacao/acervo-2026-12-09/catalogo.md`, `revisoes/2026-12-09-depoimentos.md`, `revisoes/2026-12-03-10-criativos.md`, `revisoes/2026-12-03-anuncio-motion.md`, `revisoes/2026-12-09-pdfs-apresentacao.md`, LEIAMEs dos criativos.
Como conferi:
- Abri todos os caminhos marcados PRONTO (`ls`/`stat`).
- Montei folhas de quadros (1 por segundo) de C01, C02, C03, C06, C09, anúncio A e anúncio C. Fiz quadros soltos dos depoimentos re-renderizados (quadro 0, tela final, D04 em 2,6 s) e da transição de 1,5 a 2,3 s do anúncio A (flash da Aperol).
- Validei o CSV por script: dia da semana de cada data, totais, soma de stories e dias sem vídeo.
- Conferi que os links de referência do TikTok estão na pesquisa do Espião.

Não consegui conferir no Metricool os horários nem o "já publicado". Ficam como informados pelo Social media.

## Veredito: 🔧 AJUSTAR

A estrutura é boa:
- O funil é claro e as regras do briefing estão escritas em todos os arquivos.
- Os 30 dias batem com os dias da semana.
- Os totais conferem: 45 posts, 34 Reels, 11 carrosséis, 16/16/13 no funil, 201 stories (105 agendáveis e 96 na hora).
- O plano é honesto sobre a falta de material.

O plano não vai ao Henrique como está, por 4 motivos:
- **3 peças contam como prontas ou como plano B, mas têm o brinde dos formandos:** C02 (P23) e C03 (plano B do P29 e do P30).
- **Não sobra vídeo pronto para o plano B:** todos os vídeos prontos que não estão no calendário também têm o brinde.
- **6 dias ficam sem nenhum vídeo no feed.** O Henrique pediu de 1 a 2 vídeos por dia.
- **O resumo diz "feed 100% automático"**, mas os posts entram no Metricool "para revisão" e 21 dos 45 dependem de gravar. Os stories "5 minutos por dia" estão subestimados.

Além disso, há ajustes de texto pontuais (P26, P28, P04, P27, P33, P21, P42) e a G2 precisa ser refeita para caber no tempo.

---

## A. Bloqueantes (corrigir antes de mostrar ao Henrique)

1. **P23 (28/12) "POV da comissão" = C02 com o brinde dos formandos.**
   - **O quê:** a folha de quadros mostra que, de 11,6 a 14,6 s, o C02 atual tem o brinde da turma (formandos jovens com taça, diante do painel "MEDICINA UNIVALI 2025–2030"). Ele entrou na rodada "mais bar e brinde" (03/12, à tarde), depois da aprovação da Revisora. A nota "Aprovado em 03/12" vale para a versão anterior, não para o arquivo que está em `render/C02.mp4`.
   - **Como corrigir:** trocar o status para PRODUZIR. O Editor re-renderiza o C02 sem a cena `toast`, pondo no lugar o salão desfocado (como no anúncio A/C) ou a equipe `teamw`. Depois disso, volta à Revisora.
   - **Quem:** Editor de vídeo (A, `fonte-lote1/comp.html`) e Social media (status).
2. **P29 (02/01) e P30 (03/01): o plano B é o C03, que também tem o brinde.**
   - **O quê:** o brinde está em 6,2 a 8,8 s do C03. Além disso, o CTA do C03 é "Manda 'DRINK' no WhatsApp", que depende de o Gestor configurar a mensagem e de o Comercial ter a resposta pronta, e ainda não existe número comercial.
   - **Como corrigir:** trocar o plano B dos dois. Sugestões: um Reels com os extras da G2 (3 tomadas de flair) ou o antes e depois feito no próprio espaço com a G2 ("foto do canto vazio e do bar montado do mesmo ponto", já previsto na G2), sem dizer que é evento.
   - **Quem:** Social media.
3. **Não existe "plano B com vídeos prontos".**
   - **O quê:** `calendario.md` (item 2 de "O que o Henrique aprova") diz que, sem a G1 e a G2, os posts "caem para o plano B (vídeos prontos)". Os vídeos prontos que estão fora do calendário são C03, C04, C05, C07, C08 e o anúncio flair (rodada 5), e todos têm o brinde. O C10 é modelo e está bloqueado.
   - **Como corrigir:** escrever a verdade: se não houver G1 e G2, os dias ficam com carrossel ou Reels de fotos do acervo (PRODUZIR). Outro caminho é o Henrique decidir conscientemente sobre o brinde (risco CONAR, idade aparente). Corrigir também a conta da semana 1: são 4 PRONTO (P02, P05, P07, P09) e 3 PRODUZIR (P03, P06, P11), e não "5 prontos e 2 produzidos".
   - **Quem:** Social media.
4. **6 dias sem vídeo no feed, contra o pedido de "1 a 2 vídeos por dia".**
   - **Onde:** 15/12 (P03), 17/12 (P06), 22/12 (P14), 29/12 (P24), 05/01 (P34) e 12/01 (P45). Nesses dias o único post é um carrossel.
   - **Como corrigir:** pôr um Reels curto nesses dias. Pode ser o próprio carrossel em versão vídeo (as mesmas telas animadas, de 15 a 20 s, sem custo de gravação) ou um Reels de fotos do acervo. A outra saída é o Henrique aceitar, por escrito, carrossel no lugar de vídeo nesses 6 dias. A linha "34 dos 45 são vídeo" deve dizer também quantos dias ficam sem vídeo.
   - **Quem:** Social media (calendário) e Editor (versão vídeo).
5. **"Feed: 100% automático" não está certo do jeito que está escrito.**
   - **O quê, primeira contradição:** o próprio plano diz que cada lote entra por `createScheduledPostForReview`, que "vai para revisão, não publica direto". Então alguém precisa aprovar cada post dentro do Metricool, senão nada sai.
   - **O quê, segunda contradição:** 21 dos 45 posts só existem se o Henrique gravar (4h45 no mês, com bartender em 2 sessões). Além disso, toda semana há um lote para aprovar e decisões pendentes (D02, D04, C06, autorizações).
   - **Como corrigir:** reescrever o bloco "O que é automático e o que não é" assim:
     - **(a)** Quem aprova no Metricool e quando. Por exemplo: "o CEO libera no Metricool logo depois do 'aprovado' do Henrique". Também dá para trocar para agendamento direto depois do "aprovado".
     - **(b)** "Só aprovar" vale para os 24 posts PRONTO/PRODUZIR. Os 21 GRAVAR dependem das 4 sessões.
     - **(c)** O que o Henrique faz no mês, em horas: 4h45 de gravação, 4 lotes, assistir os depoimentos com som e as decisões.
   - **Quem:** Social media.
6. **Stories "5 minutos por dia" estão subestimados, e falta dizer quem posta.**
   - **O quê:** 96 stories são feitos na hora, e vários têm hora certa:
     - o repost do feed (S8, S10, S12) entra "logo depois de o post sair", às 12h e às 19h;
     - a caixinha abre de manhã e volta à noite (S2a);
     - o resultado da enquete sai no dia seguinte;
     - nos 4 dias AO VIVO são 8 a 9 stories, das 15h às 23h, com alguém no evento.
   - **Como corrigir:** trocar por "2 a 4 entradas por dia, de 10 a 20 minutos no total; nos dias de evento, uma pessoa dedicada". Pôr um nome de responsável fixo em vez de "o Henrique ou alguém da equipe", com um substituto.
   - **Quem:** Social media. O CEO confirma o nome com o Henrique.

## B. Material marcado PRONTO: existe e está liberado?

Todos os arquivos indicados existem no caminho. O que muda é se cada um está liberado:

| Item | Arquivo | Situação | Ajuste |
|---|---|---|---|
| P02 (D05) | `depoimentos/render/D05.mp4` + capa | Re-render da rodada 2 feito (20:31). Conferi por amostra: título e "Beba com moderação" no quadro 0, capa sem legenda, tela final acima da interface. Sem 2ª volta formal da Revisora. | Fica PRONTO **condicionado** a o Henrique assistir com som. Na legenda: "os colegas amaram" (item 17 da revisão dos depoimentos). |
| P07 (D03) | `D03.mp4` (gancho A) + capa | Igual ao D05. | Ok, com a mesma condição. |
| P12 (D01) | `D01.mp4` + capa | Igual ao D05. | Ok, com a mesma condição. |
| P19 (D04) | `D04-ganchoB.mp4` + **`D04-capa.png`** | **A capa tem o título A** ("Ela fez o *próprio* drink na festa"). Não existe capa do gancho B. Com o vídeo B e a capa A, a grade do perfil volta a prometer o "faça você mesmo" que o gancho B quer evitar. | **7.** Editor: gerar `D04-ganchoB-capa.png` (título B, sem legenda). Social media: trocar o caminho no P19. Se o Henrique escolher o A, fica como está. |
| P30 (D02) | `D02.mp4` + capa | Depende do Henrique aceitar a comparação. O plano B (C03) é inválido (A2). | Ver A2. |
| P05 (C01) | `C01.mp4` | Aprovado em 03/12. A folha confirma: sem brinde, só SC, advertência presente. | Ok. |
| P16 (C09) | `C09.mp4` | **8.** A nota "Aprovado pela Revisora em 03/12" está errada. Em 03/12 o veredito foi AJUSTAR ("1 drink" e "1 show"). O Editor corrigiu, e conferi hoje na folha: "ZERO FILA." → "Drink com a logo de vocês" → "Flair no balcão do teu evento", sem "1", sem "show" e sem brinde. | Fica PRONTO. Social media: corrigir a nota para "corrigido após a revisão de 03/12, conferido em 09/12". |
| P09 (anúncio A) | `anuncio-motion/render/anuncio-A.mp4` | Rodada 4 sem brinde (confere). Na transição de 1,5 a 2,3 s não há o flash da Aperol. Sem "cortesia" e sem "show", só SC, advertência presente. O logo da turma foi liberado pelo Henrique em 03/12. | Ok. Recomendo guardar o "ok" por escrito da comissão. |
| P36 (anúncio C) | `anuncio-C.mp4` | Igual ao A, sem brinde. | Ok. |
| P23 (C02) | `C02.mp4` | **Tem o brinde.** | Bloqueante A1. |
| P27 (C06) | `C06.mp4` | É 100% IA, com selo. Está condicionado a o Henrique confirmar que o drink âmbar com alecrim e o vermelho com frutas estão no repertório. A tela final diz "Quer esse drink no teu evento?", então, se não estiverem no repertório, é promessa falsa. | **9.** Ver item 16. |
| ST05, ST14, ST21, ST26 (stories "PRONTO") | trechos de depoimentos, prints, PDF | **10.** Não estão prontos. Os trechos de 10 s ainda precisam ser cortados pelo Editor (a própria `producao-semana-1.md`, item 12, manda fazer). Os prints de clientes dependem do Comercial e do "ok" delas. O PNG do PDF de formaturas foi "aprovado com pendências do Henrique" (imagem dos bartenders e logo da turma em peça comercial). | Trocar para PRODUZIR. No ST26, anotar a pendência do PDF. Quem: Social media. |

Também conferi a P44 (C05). Ela está corretamente como PRODUZIR: o C05 atual tem o brinde (lote 2, versão 3, de 9,4 a 12,4 s). A versão editada volta à Revisora.

## C. Regras do briefing (ganchos, roteiros, CTAs)

Estão certos em todo o plano:
- sem preço e sem "cortesia / sem compromisso / até 4";
- "flair" e nunca "show";
- Sebrae sem número e sem logo (P15, P21);
- congresso como "preparados para" (P28, P34, S6k);
- nenhuma capacidade máxima em número;
- "Beba com moderação" e 25+ nas regras de gravação e de stories.

Ajustes:

11. **P26 (30/12) "Vocês atendem fora de Floripa?" e as regras "orgânico pode citar PR, SC e RS"** (`stories.md`, `estrategia.md` pilar 4, nota do P26).
    - **O quê:** o briefing (03/12) diz "**Anúncios e criativos**: por enquanto falar só em Santa Catarina (não citar PR/RS)". Na revisão dos depoimentos (orgânicos), "só Santa Catarina" foi tratado como regra. O plano criou uma exceção para o orgânico que o Henrique não deu.
    - **Como corrigir:** ou o Henrique libera PR e RS no orgânico (e isso vai para o briefing), ou o P26 vira "atendemos toda Santa Catarina, a equipe e os módulos vão até o evento". Nesse caso, tirar "PR, SC e RS" de `stories.md` e de `estrategia.md`.
    - **Quem:** CEO pergunta ao Henrique; Social media e Copywriter ajustam.
    - **Ainda no P26:** "Essa é a pergunta que mais chega no nosso WhatsApp" é uma afirmação de dado. Só fica se o Comercial confirmar. Se não, usar "Uma pergunta que sempre chega".
12. **P28 (01/01): "Em 2027 a WH vai estar nos maiores eventos do Sul."**
    - **O quê:** é promessa sem base. Hoje não há evento grande fechado para 2027 informado, e o maior feito até agora não é "dos maiores do Sul". O "do Sul" também esbarra no item 11.
    - **Como corrigir:** "2027 vai ser o ano dos eventos grandes da WH. E a gente se preparou para isso." (o mesmo texto do gancho da G3-03). Tirar a frase da coluna "Fala" do calendário e do CSV.
    - **Quem:** Social media e Copywriter.
13. **P04 (16/12): "Quantos bartenders para 300 pessoas?" com "print da pergunta".**
    - **O quê:** `producao-semana-1.md` (item 9) diz que, se não houver print real, "a pergunta entra digitada como 'pergunta que chega no WhatsApp'". Isso é inventar uma pergunta de cliente. O número 300 também passa a ideia de "a gente faz 300". O briefing não quer capacidade em número, e o maior evento até agora é menor que isso.
    - **Como corrigir:** só usar print real (sem nome), com o número que o cliente perguntou. Sem print, o gancho vira tema e não citação: "Quantos bartenders o seu evento grande precisa?". Tirar o "Me perguntaram" da fala na G1-02.
    - **Quem:** Social media, Copywriter e Comercial.
14. **P14 (22/12) "As 6 perguntas que mais chegaram" e P38 (08/01) "A pergunta que mais apareceu na caixinha".**
    - **O quê:** "mais" exige contagem.
    - **Como corrigir:** usar "Perguntas que chegam no nosso WhatsApp" e "Uma pergunta da caixinha". Se a caixinha não receber pergunta (o alcance hoje é de centenas), o S2b (ST08 e ST22) e o P38 precisam de plano B com perguntas reais do WhatsApp. Anotar esse plano B no calendário.
    - **Quem:** Social media.
15. **CTA "Solicite seu orçamento" em 34 dos 45 posts.**
    - **O quê:** o briefing (03/12) manda fechar os vídeos com "Agende sua degustação" + "Chama no WhatsApp". O Henrique já aceitou "Solicite seu orçamento" nos depoimentos D02 e D04, mas essa exceção não está no briefing.
    - **Como corrigir:** o CEO confirma com o Henrique que "orçamento" vale como CTA para eventos grandes e registra no briefing. Se ele não confirmar, os vídeos voltam para "Agende sua degustação".
    - **Quem:** CEO.

## D. Coerência, promessas e "nada fingindo evento grande"

16. **P27 (31/12, 11h) "Ouviu? O primeiro drink do ano".**
    - **O quê:** o título interno fala em "primeiro drink do ano", mas o post sai no último dia do ano. Além disso, num mês para gerar confiança em quem contrata evento grande, um post 100% IA fica fraco e depende da confirmação do repertório.
    - **Como corrigir:** trocar por um vídeo real (os extras de flair da G2). Se o Henrique confirmar o repertório e quiser manter, mudar o título e a legenda (nada de "primeiro drink do ano").
    - **Quem:** Social media.
17. **P03 (15/12) "Welcome drink às 17h. Bar lotado às 22h."**
    - **O quê:** os horários batem com o EXIF do evento B (17h03 a 22h25), mas é o aniversário de 40 anos numa casa. No plano B sem autorização, que usa 7788, 7781, 7850, 7825, 7830 e 7833, **não tem nenhuma foto de bar lotado**: o gancho promete uma coisa que o carrossel não mostra.
    - **Mais 2 problemas:**
      - 7825 e 7830 têm o rosto do bartender, e a autorização da equipe ainda está pendente (pergunta 11 do catálogo).
      - A legenda não pode dar a entender que foi evento grande.
    - **Como corrigir:** no plano B, mudar o gancho (por exemplo, "Do welcome drink ao último drink da noite") e escrever na legenda o tipo real do evento (festa de aniversário). Confirmar o "pode" da equipe para rosto.
    - **Quem:** Social media, Copywriter e Designer.
18. **P33 (04/01) "Bar cheio. Ninguém parado esperando."**
    - **O quê:** a rajada 7892–7906 mostra convidadas em volta do balcão. "Ninguém parado esperando" é uma afirmação que a foto não prova e que pode ser desmentida por quem esteve lá. É também uma festa de casa, num mês com o tema "evento grande".
    - **Como corrigir:** "Bar cheio. Drink saindo o tempo todo." e, na legenda, o tipo real do evento.
    - **Sobre o número de convidados:** a ideia de "trocar pelo vídeo real com o número verdadeiro de convidados" (aqui e no `gravar.md`, "Em qualquer evento", item 2) só vale com o ok do Henrique. Ele não quer número pequeno em conteúdo (a mesma lógica do Sebrae). Escrever isso na regra.
    - **Quem:** Social media e Copywriter.
19. **P21 (27/12) "2026 em brindes: casamento, convenção, Sebrae" com fotos do acervo.**
    - **O quê:** o acervo só tem o aniversário e a confraternização de 04 e 05/12. Não há foto de casamento, de convenção nem do Sebrae. Se a foto do aniversário aparecer no slide "convenção", o carrossel finge um evento.
    - **Como corrigir:** slides de tipo de evento só com texto ou com detalhe neutro (gelo, guarnição, bancada), sem legenda que ligue a foto ao evento. Também dá para usar fotos reais desses eventos, se o Henrique tiver.
    - **Quem:** Designer e Copywriter.
20. **P42 (10/01) "Qual desses no seu evento?": "foto + nome + com/sem álcool".**
    - **O quê:**
      - 7744 (espresso martini), 7767 (drinks de café), 7788 (gelo do clericot) e 7909 (gin tônica) não estão na lista do Henrique que pode sair sem álcool. Só podem levar "com álcool".
      - 7889 e 7909 têm "Vanessa 40" na guarnição e precisam do "pode" da cliente. Isso não está anotado no P42, ao contrário do P39.
      - A 7744 mostra o cardápio do evento A ("Arthur Inc."): recortar.
    - **Quem:** Designer e Copywriter.
21. **P18 (25/12):** a 7744 é do evento A, com o cardápio "Arthur Inc." ao lado. Recortar o nome ou trocar a foto. **Quem:** Editor.
22. **P20 (27/12) "3 bartenders entregando drinks ao mesmo tempo" × G2 "Henrique + 1 bartender".**
    - **O quê:** a cena não fecha com a equipe prevista. Os extras da G2 também pedem "5 s da equipe alinhada", o que não existe com 1 bartender.
    - **Como corrigir:** chamar 2 ou 3 bartenders para a G2 ou reescrever o P20 com 1 bartender.
    - **Quem:** Social media (CEO confirma com o Henrique).
23. **P34 (05/01) "Coffee e coquetel de abertura".**
    - **O quê:** dá a entender que a WH faz coffee break.
    - **Como corrigir:** se não faz, trocar por "coquetel de abertura e bar no intervalo".
    - **Quem:** Copywriter.
24. **P28 e P01, "módulos próprios".**
    - **O quê:** o briefing diz 2 módulos próprios + módulos alugados conforme o evento. Em evento grande, "levamos os nossos próprios módulos" pode soar como "todos os módulos são nossos".
    - **Como corrigir:** "módulos de bar próprios e quantos mais o evento pedir".
    - **Quem:** Copywriter (no roteiro final da G1-01 e da G3-03).
25. **P10 (G1-04): "formatura bebe diferente de convenção".**
    - **O quê:** a frase põe o foco no volume de bebida de um público jovem (CONAR, Anexo A).
    - **Como corrigir:** "formatura pede um cardápio diferente de convenção".
    - **Quem:** Copywriter.

## E. Gravações G1 a G4: são viáveis?

As datas e os dias da semana estão certos: G1 sex 11/12, G2 seg 14/12, G3 sex 18/12, G4 qua 30/12. Cada sessão acontece antes do primeiro post que usa o material dela.

26. **G1 (sex 11/12, 1h, 5 vídeos + 1 story)**
    - **Viável:** 5 falas curtas, cada uma gravada 2 vezes, com roteiro pronto.
    - **Riscos:**
      - **(a)** O plano precisa do "aprovado" do Henrique até quinta 10/12, porque a G1 é em 2 dias.
      - **(b)** Sexta de dezembro é dia de confraternização: confirmar a agenda dele.
      - **(c)** A cadeia de sábado e domingo (edição de 4 vídeos → Copy → Revisora → aprovação do Henrique até domingo, 12h) não tem folga. Se a G1 escorregar, a semana 1 fica com P01, P04, P08 e P10 sem plano B real (ver A3).
    - **Quem:** CEO confirma a data com o Henrique.
27. **G2 (seg 14/12, 1h30, Henrique + 1 bartender): não cabe em 1h30.**
    - **O quê:** a sessão tem 5 vídeos, 10 fotos e 5 clipes da degustação, mais os extras:
      - 2 receitas filmadas ingrediente por ingrediente;
      - papel de arroz com logo impresso, que precisa estar pronto antes;
      - o POV com a luz acendendo;
      - a sequência de bastidor com caixas indo ao carro e módulo sendo montado;
      - 3 tomadas de flair a 60 qps;
      - o antes e depois do mesmo ponto;
      - a equipe alinhada.
    - **Como corrigir:** ou 3 horas com 2 ou 3 bartenders, ou dividir em G2a (14/12: P13, P17, S5, fotos do P24) e G2b (até 22/12: P20, P25, P37 e os extras).
    - **Mais 2 pontos:**
      - Deixar na lista de preparo o que comprar e imprimir antes: ingredientes das 2 receitas sem álcool e a folha de papel de arroz com o logo.
      - O cabeçalho diz "5 vídeos + fotos", mas a lista tem G2-01 a G2-06. Está certo se a G2-04 for só foto: escrever isso.
    - **Quem:** Social media.
28. **G3 (sex 18/12, 1h):**
    - É viável.
    - É a sexta antes do Natal, pico de confraternização: confirmar a agenda.
    - As respostas da caixinha #1 dependem de chegarem perguntas (ver item 14).
29. **G4 (qua 30/12, 1h15, com bartender):**
    - É viável no tempo.
    - É a véspera do réveillon, e o ST18 conta com um evento em 31/12: se houver, 30/12 é dia de preparação. Pôr uma data alternativa (por exemplo, 28 ou 29/12).
    - A caixinha #2 abre em 28/12 e a G4 é em 30/12: são só 2 dias de perguntas.
30. **AO VIVO (ST06 19/12, ST13 26/12, ST18 31/12, ST27 09/01):**
    - Os 4 dependem de evento confirmado. Os planos B estão bons (S4/S9 com acervo; o S9 depende do "pode" da aniversariante).
    - Falta a regra: **filmar stories ao vivo no evento de um cliente exige o ok prévio do contratante**, não só do nome. Acrescentar no S1 e no `gravar.md`.
    - **Quem:** Social media.

## F. Riscos (bebida, CONAR, idade, autorizações)

31. **Brinde dos formandos:** fica fora de tudo (A1 a A3, P44), a menos que o Henrique decida o contrário por escrito.
32. **Idade aparente (25+):**
    - A cliente de vermelho dos depoimentos (D01, D02, D03, D05) não tem a idade confirmada. São 5 posts de feed e 4 sequências de stories com ela e drink na mão. Em orgânico o risco é baixo, mas o volume é alto: vale o Henrique confirmar.
    - O bartender da G2 e da G4 precisa aparentar 25 anos ou mais (o catálogo aponta um membro da equipe "bem jovem" nas IMG_7839 a 7842).
    - No P20, o bartender "entrega o drink direto para a câmera" (POV de quem recebe a bebida). Manter "Beba com moderação" na tela e nenhum gesto de beber.
33. **Parquinho infantil ao fundo** dos depoimentos: ok em orgânico (revisão de 09/12). **Nenhum depoimento pode ser impulsionado** sem a versão "ads". Escrever isso no calendário, porque impulsionar post é um clique no app.
34. **Autorizações pendentes que travam peças**, a pôr numa lista só no "O que o Henrique aprova agora":
    - "pode" da aniversariante (7889, 7894, 7905, 7909, rajada 7892–7906, S9);
    - "pode" da empresa do evento A (7694, 7696);
    - rosto dos bartenders (7825, 7830, PDF);
    - prints de clientes (S3);
    - autorização por escrito das 2 clientes dos depoimentos;
    - "ok" por escrito da comissão de Medicina (logo).
35. **Rótulos:** o acervo tem Verve, Aperol, Bacardí e Stock. Os carrosséis P03, P18, P39 e P42 precisam do mesmo tratamento de desfoque já previsto no P03. Escrever isso na regra geral dos carrosséis.
36. **Repetição de material:** P05, P09, P16, P23, P36, P44 e P27 vêm do mesmo bruto de 13 s da pré-formatura ou de IA. Não bloqueia, mas, com 7 posts do mesmo evento em 4 semanas, o perfil parece ter feito um evento só. Espaçar os posts ou trocar por material da G2.

## G. O que está OK (conferido)

- 30 dias, de 14/12/2026 a 12/01/2027, com todos os dias da semana certos no CSV e no `.md`.
- Totais: 45 posts (34 Reels + 11 carrosséis), 15 dias com 2 posts, 30 sequências e 201 stories (105 + 96, a soma de cada linha bate), todas com 5 a 9 stories.
- Trend no máximo 1 por semana (P20 e P40).
- CTA para link ou WhatsApp em tudo, sem "comenta X".
- As referências do TikTok citadas estão na pesquisa do Espião.
- O "12,2%" vem de `aprendizados.md`. A base é pequena (5 de 41), e vale dizer isso quando for usado como meta.
- As metas são sem número inventado (a semana 1 vira a base).
- O S7 (agenda 2027) só sai com dado real, e há plano B para cada dia AO VIVO.
- O roteiro da G1-05 cita "convenção" e "evento corporativo do Sebrae" sem número, como o briefing pede.

## Quem corrige

- **Social media:**
  - A1 (status), A2, A3, A4 (calendário), A5, A6;
  - 7 (caminho do P19), 8, 10, 11 (texto), 12, 13, 14, 16, 17, 18, 22, 27, 29, 30;
  - lista única de autorizações (34), nota de "não impulsionar" (33) e regra de rótulos (35).
- **Editor de vídeo:** A1 (C02 sem o brinde), 7 (capa do D04 com o gancho B), 21, versão em vídeo dos 6 carrosséis (A4), P44 sem o brinde.
- **Copywriter:** 11, 12, 13, 15 (se mudar), 17, 18, 19, 20, 23, 24, 25.
- **Designer:** 17, 19, 20, 35.
- **Comercial:** 11 ("a pergunta que mais chega"), 13 (print real), 14.
- **CEO / Henrique:**
  - aprovar o plano até 10/12 e confirmar a G1;
  - decisões: brinde (31), PR/RS no orgânico (11), CTA "orçamento" (15), D02, gancho do D04, repertório do C06;
  - agenda das sextas, de 30/12 e dos sábados;
  - responsável pelos stories (6);
  - autorizações (34);
  - idade da cliente de vermelho (32);
  - número do WhatsApp e destino do link da bio.

Depois dos ajustes, volta à Revisora só o que mudou: o calendário (A, C, D e E), o C02 sem o brinde e a capa do D04 com o gancho B.

**Veredito para o CEO:** 🔧 AJUSTAR. O plano é sólido e honesto, mas não vai ao Henrique antes de quatro coisas:
- tirar o C02 e o C03 com o brinde (P23 e os planos B do P29 e do P30) e assumir que não há vídeo pronto de reserva;
- cobrir os 6 dias sem vídeo;
- corrigir o "feed 100% automático" e os "5 minutos de stories";
- acertar P26, P28, P04, P27, P33, P21 e P42.

Além disso, a G2 precisa de mais tempo e de mais bartenders.

---

## 2ª volta (rodada 2 do Social media, conferida em 09/12/2026)

Como conferi:
- Li de novo os 6 arquivos e cruzei cada item do parecer acima.
- Validei o `calendario.csv` por script.
- Conferi no `catalogo.md` as fotos novas usadas em P46 a P51.
- Olhei a pasta de render: `C02.mp4` e `C05.mp4` ainda são os de 03/12 (com o brinde), e a `D04-ganchoB-capa.png` ainda não existe. Os três estão como PRODUZIR, então está coerente.

Duas decisões do CEO não contam como erro: PR, SC e RS no orgânico (só SC vale para anúncio) e o feed agendado com `createScheduledPost` depois do "aprovado".

### Validação do CSV
| Conferência | Resultado |
|---|---|
| Dia da semana das 81 linhas | ok, nenhum erro |
| Feed | 51 posts: 40 Reels e 11 carrosséis; 9 PRONTO, 18 PRODUZIR e 24 GRAVAR; funil com 19 A, 18 C e 14 O. Bate com o resumo, com a `estrategia.md` e com o `gravar.md` (22 vídeos + P24 + P29 = 24) |
| Reels por dia | os 30 dias têm pelo menos 1 Reels; 21 dias têm 2 posts e nenhum tem 3; nenhum id repetido ou faltando (P01 a P51) |
| Stories | 30 sequências, 1 por dia, 201 stories (105 agendáveis e 96 na hora); cada linha soma certo, todas com 5 a 9 |
| Semana 1 | 13 posts: 4 PRONTO, 4 PRODUZIR e 5 GRAVAR, igual ao `calendario.md` e à `producao-semana-1.md` |
| Material com o brinde | Nenhum está PRONTO nem é plano B. C02 (P23) e C05 (P44) estão em PRODUZIR, com a re-edição indicada. P09 e P36 são da rodada 4, sem o brinde. Os planos B do P29 (flair da G2), do P30 (fotos) e do P27 (flair da G2) não usam o brinde |

### Pontos do parecer anterior
| Item | Situação |
|---|---|
| A1 P23 / C02 | **Resolvido.** Está em PRODUZIR, e o C02 re-renderizado volta à Revisora. |
| A2 planos B do P29 e do P30 | **Resolvido.** |
| A3 "plano B com vídeos prontos" | **Resolvido.** O texto agora diz que não há vídeo de reserva, e a conta da semana 1 está certa. |
| A4 dias sem vídeo | **Resolvido.** P46 a P51 cobrem os 6 dias. |
| A5 "feed 100% automático" | **Resolvido.** O texto segue a decisão do CEO: quem agenda, o que depende de gravação e as horas do Henrique (cerca de 6h15). |
| A6 stories | **Resolvido no texto:** 15 a 20 minutos, horários por dia e uma pessoa dedicada nos dias AO VIVO. **O nome do responsável e do substituto fica com o Henrique.** |
| 7 capa do D04 com o gancho B | **Resolvido no calendário** (P19 em PRODUZIR). Falta o Editor gerar a capa. |
| 8, 9, 10 | **Resolvidos.** P16 com a nota corrigida, C06 condicionado com plano B, ST05, ST14, ST21 e ST26 em PRODUZIR, e a pendência do PDF anotada. |
| 11 PR e RS | **Fora da revisão** (decisão do CEO). A frase virou "uma pergunta que sempre chega". Sugestão: registrar a decisão no `briefing.md`, que hoje só fala de anúncios. |
| 12, 13, 14 | **Resolvidos** (P28, P04 / G1-02, P14 / P38 com plano B). |
| 15 CTA "orçamento" | **Pendente do Henrique** (está na lista de decisões). |
| 16 a 25 | **Resolvidos** (P27, P03, P33 e a regra do número de convidados, P21, P42, P18, P20 com 2 a 3 bartenders, P34, "módulos + extras", P10). |
| 26 a 30 gravações | **Resolvidos.** G2 com cerca de 3h ou dividida em G2a e G2b, lista de compras, G2-04 só foto, data alternativa para a G4, ok do contratante no AO VIVO. |
| 31 a 35 riscos | **Resolvidos.** Lista única de autorizações, regra de não impulsionar e regra de rótulos. |
| 36 repetição | **Parcial.** A linha "Repetição" não cita P23 (C02) nem P44 (C05), que vêm do mesmo bruto da pré-formatura: são 7 posts desse material, não 5. Basta corrigir a nota. |

### Os 6 Reels novos (P46 a P51)
Todos respeitam as regras: sem preço, "flair", CTA de link ou WhatsApp, nada fingindo evento grande, só drinks do briefing. Os pontos abaixo **não bloqueiam**. O Social media corrige antes de fechar o lote de cada semana, e confiro na revisão do lote.

1. **O gelo com orquídea aparece 5 vezes, e 2 delas no mesmo dia.**
   - **Onde:** em 15/12, o P03 (carrossel, 18h) e o P46 (Reels, 21h) usam as mesmas 7788, 7781 e 7850. No plano B sem autorização, o P03 fica só com 7788, 7781, 7850 e 7833, ou seja, quase o mesmo post duas vezes no mesmo dia. As mesmas fotos voltam no P18 (outro Reels de fotos, 25/12), no P21 e no plano B do P30.
   - **Problema:** isso contradiz a `estrategia.md` ("as fotos do acervo não se repetem no mesmo formato").
   - **Como corrigir:** o gelo fica só no P46. O P03 abre com outra foto (7833, ou 7889/7825/7830 se vierem as autorizações). Se não houver autorização até 13/12, o P03 troca de lugar com um carrossel de texto (por exemplo, o P31 ou o P34) e volta quando houver fotos. No P18, usar fotos da G2.
   - **Quem:** Social media.
2. **P46: dois cuidados com o material.**
   - A 7789 também tem a embalagem de mercado, como a 7788.
   - O clipe IMG_7870 tem uma convidada ao fundo (evento da aniversariante). Recortar ou desfocar, ou usar só o trecho sem ela.
   - **Quem:** Editor.
3. **P48 e P49 (flair e os 5 drinks):** escrever na linha de cada um "Beba com moderação na tela", como já está no P20. A regra geral cobre, mas são os dois Reels com mais bebida em cena. **Quem:** Social media.
4. **O flair da G2b vira 3 posts se os planos B entrarem.**
   - **Onde:** P48 (22/12), o plano B do P27 (31/12) e o plano B do P29 (02/01), além do P05 (C01, flair) e do P40.
   - **Como corrigir:** trocar o plano B do P29 por um Reels de fotos da G2-04 (degustação) ou da G2-09 (drinks).
   - **Quem:** Social media.
5. **G2b "até 19/12" fica depois do lote da semana 2 (quinta 17/12),** e esse lote inclui o P48 (22/12) e o P20 (27/12). Está coberto pela regra "entra quando o material chega". Mesmo assim, se der, gravar a G2b até 16/12 para que esses dois entrem no lote. **Quem:** CEO, com o Henrique.
6. **O tema "sem álcool" sai 3 vezes no feed:** P11 (20/12), P49 (29/12) e P42 (10/01), além de 2 sequências S11. Não é erro, porque o tema é pilar. Se o Analista vir queda de alcance, o P42 é o primeiro a trocar.

### O que o Henrique precisa decidir para a semana 1 (14 a 20/12)
1. **Aprovar o plano até quinta 10/12.** Sem isso, a G1 de sexta 11/12 não acontece e P01, P04, P08 e P10 caem para fotos.
2. **Agenda das gravações:** G1 sexta 11/12 (1h). G2 segunda 14/12 com 2 ou 3 bartenders (cerca de 3h, ou G2a em 14/12 e G2b até 19/12), com os ingredientes e o papel de arroz comprados antes. Confirmar que os bartenders aparentam 25 anos ou mais.
3. **Número do WhatsApp comercial e destino do link da bio.** Todos os CTAs da semana dependem disso a partir de 14/12.
4. **Quem posta os stories no app** (e o substituto), a partir de segunda 14/12.
5. **Assistir com som o D05 (P02, 14/12) e o D03 (P07, 18/12).** Confirmar a autorização por escrito das clientes e a idade aparente da cliente de vermelho.
6. **CTA "Solicite seu orçamento" vale?** Ele está em 10 dos 13 posts da semana.
7. **Autorizações que mexem na semana:**
   - aniversariante (fotos extras do P03);
   - rosto dos bartenders (7825 e 7830 no P03);
   - prints de clientes (ST05, 18/12);
   - "ok" por escrito da comissão de Medicina (P09, 19/12). É recomendado; o logo já foi liberado por ele em 03/12.
8. **Tem evento no sábado 19/12?** Se tiver, o contratante precisa liberar a filmagem (ST06). Se não, entra o plano B.
9. **Aprovar o lote da semana 1 no domingo 13/12, 12h.**

As decisões sobre D02, o gancho do D04 e o repertório do C06 podem ficar para o lote da semana 2 (quinta 17/12).

### Veredito da 2ª volta: ✅ APROVADO COM PENDÊNCIAS DO HENRIQUE
O calendário está correto e honesto:
- o CSV bate em tudo;
- todo dia tem Reels;
- nenhum material com o brinde está pronto ou é plano B;
- os 36 pontos do parecer anterior foram resolvidos ou dependem de uma decisão do Henrique.

Os 6 pontos de P46 a P51 são acabamento: o Social media corrige ao fechar cada lote, sem nova volta. O principal é não repetir as fotos do gelo no P03 e no P46 em 15/12.

**Veredito para o CEO:** ✅ APROVADO COM PENDÊNCIAS DO HENRIQUE. Pode ir ao Henrique hoje, com as 9 decisões da semana 1. O Social media ajusta o P03/P46 (fotos repetidas em 15/12) antes do lote de domingo.
