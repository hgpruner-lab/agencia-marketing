# Anúncios do nicho que estão há mais tempo no ar (Biblioteca de Anúncios da Meta)

**Projeto:** open-bar-drinks (WH Drinks, @whdrinks) · **Data:** 2026-12-03 · **Responsável:** Espião
**Pedido do Henrique:** "Espione os anúncios do meu nicho que mais estão dando certo. Busque na biblioteca de anúncios e me traga aqui que eu vou modelar para minha empresa. E a gente vai fazer um anúncio junto do zero."

---

## 0. Leia primeiro: o que deu e o que não deu para ver

**Como "dando certo" foi medido.** A Meta não mostra resultado (leads, vendas, gasto) de anúncio comercial. Usei os sinais públicos:
1. **Dias no ar:** anúncio ATIVO hoje com data de início antiga. Quem paga um anúncio por 3, 6 ou 10 meses provavelmente está tendo retorno.
2. **Variações:** vários anúncios ativos com o mesmo título ou criados no mesmo dia (o anunciante duplicou o que funcionou ou está testando versões).
3. **Volume:** anunciante com muitos anúncios ativos.

**Isso é indício, não prova.** Um anúncio pode ficar ligado por esquecimento, com orçamento baixo, ou ser de quem não mede resultado.

**Como busquei.** Ferramenta `ads_library_search` (Meta), Brasil, só anúncios ativos. Termos: "open bar casamento" (918 ativos), "open bar de drinks" (1.158), "bartender para eventos" (704), "bar de drinks para eventos" (793), "drinks para casamento" (633), "degustação drinks" (211), "coquetelaria para casamento" (97), "open bar Florianópolis" (186, quase tudo réveillon/balada, fora do nicho), "Los Bartenders" (3). A busca por termo só devolve os 50 mais recentes, então depois consultei **página por página** os ~45 anunciantes de open bar/bartender que apareceram. Assim apareceram as datas antigas.

**O que a ferramenta NÃO entrega (marcado como "não disponível" no relatório):**
- **Texto principal (corpo do anúncio), formato (vídeo/imagem/carrossel), plataformas (Facebook/Instagram) e o criativo em si.** A ferramenta só traz: id, página, **título do link** (`ad_creative_link_title`), data de criação, data de início e moeda.
- **Ver o criativo:** tentei abrir `facebook.com/ads/library` (curl e WebFetch), `graph.facebook.com` e `scontent.xx.fbcdn.net`: **os três hosts estão bloqueados na rede desta sessão** (proxy recusou, HTTP 403 / DNS não resolve). **Nenhum criativo foi visto.** Para ver: abrir os links abaixo no navegador (é público, não precisa login) ou liberar `www.facebook.com` e `scontent.xx.fbcdn.net` no ambiente.
- **Adspirer (`competitor_ads_research`)**, que mostra os criativos com leitura de imagem, **exige o site (domínio) do concorrente**; com nome de marca ele volta vazio, e a regra da ferramenta é não chutar domínio. Nenhum dos anunciantes que mais duram tem site confirmado na busca. Conta conectada: "Wh Drinks" (2131256394126132), cota 7 de 15 usada no mês. **Não foi rodado.** Se o Henrique souber o site de algum concorrente, rodo na hora.

**Como ler o "título".** É o texto em negrito embaixo da imagem/vídeo. Quando vem `api.whatsapp.com` o destino é **WhatsApp**; `instagram.com` = **perfil do Instagram**; "Converse conosco/Fale conosco/Chat with us" é o título padrão de anúncio de **mensagem** (Messenger/WhatsApp/Direct); título vazio = não disponível. Títulos repetidos com " | " (ex.: "Fale conosco | Fale conosco") indicam **criativo com várias opções de texto** (a Meta testa as combinações sozinha). Isso é leitura do Espião, não dado.

Datas em UTC; "dias no ar" = dias corridos entre a data de início e 03/12/2026 (corrigido pela Revisora: estavam 1 dia a menos em quase todas as linhas).

---

## 1. Ranking: quem está há mais tempo no ar (anúncios ATIVOS hoje)

| # | Anunciante | Anúncios ativos | Anúncio ativo mais antigo | Dias no ar | Sinal |
|---|---|---|---|---|---|
| 1 | New Cia - Experience & Drinks | 6 | 11/12/2025 | **357** | anúncio de quase 1 ano + reforços em fev, mai, jun, nov |
| 2 | Top Service Bartenders | 8 | 03/02/2026 | **303** | 4 anúncios criados no mesmo dia, todos vivos há 10 meses |
| 3 | Malibu Bar (antes "Malibu Bartenders") | 11 | 13/02/2026 | **293** | anúncio de 9 meses + formulário há 7 meses + novos todo mês |
| 4 | Bombar Drinks | 4 | 21/05/2026 | 196 | 2 anúncios de 6 meses (1 para WhatsApp) |
| 5 | Bar in Bar Coquetelaria (MS) | 20 | 10/07/2026 | 146 | escada: jul, ago, set, out, nov e **12 novos em 02/12** |
| 6 | Vitoria Bartender | 5 | 30/07/2026 | 126 | 1 antigo + 4 novos ontem |
| 7 | Moment Bar | 5 | 12/08/2026 | 113 | 1 antigo + ângulo novo "sem fila" em 3 variações |
| 8 | Único Cocktail Bar | 9 | 14/08/2026 | 111 | mesmo título "Bar de drinks para eventos" em 5 anúncios de ago e set |
| 9 | Bartira Coquetelaria | 12 | 29/09/2026 | 65 | 12 ativos, novos a cada 2 a 4 semanas |
| 10 | Stylo Drinks | 10 | 29/09/2026 | 65 | 4 cópias do mesmo título no mesmo dia, todas vivas |
| 11 | montreal_coquetelaria | **72** | 13/10/2026 (entre os 50 mais recentes) | ≥ 51 | o maior volume do nicho: ~45 anúncios criados no mesmo dia, levando ao Instagram |
| 12 | Mega Drink | 13 | 23/10/2026 | 41 | renovação constante, sempre para WhatsApp |

**Fora do ranking, mas relevantes:**
- **Prime Bartender** (9 ativos, de 27/11 em diante): o único que vende **degustação** no título ("Agende sua degustação 👉", 4 anúncios). Mesmo ângulo da WH.
- **Mister Drinks**: cerca de 45 anúncios ativos, **todos iniciados entre 30/11 e 02/12** ("Converse conosco", "Seu evento inesquecível"). Está testando em massa agora; ainda não dá para saber o que sobrevive.
- **TS Bartenders** (SP, 14 ativos, 26/11): o único focado em **evento corporativo**.
- **Osíris Coquetelaria**: tem anúncio de 15/04/2026, mas os antigos vendem o bar-restaurante (chope, picanha), não o open bar. Não conta.
- **Sul do Brasil:** Start Drinks Cascavel (PR, 1 anúncio p/ WhatsApp desde 30/11) e La bar.rs (RS, 2 anúncios, desde 23/11, título não disponível). A Malibu Bartenders aparece no Casamentos.com.br em **Curitiba** e **Porto Alegre** (https://www.casamentos.com.br/bebidas-casamento/malibu-bartenders-curitiba--e379319 e https://www.casamentos.com.br/bebidas-casamento/malibu-bartenders--e259727), mas **não confirmei** que é a mesma página que anuncia. **Nenhum concorrente de Florianópolis** apareceu anunciando open bar de eventos.
- **[CONFIRMAR com o Henrique] A própria WH teria anúncio ativo:** "Prove antes de fechar 🍸", id 2215692022490184, desde 01/12/2026 (página WH Drinks, 1248134078377354). Sem fonte no relatório (não consta nos termos buscados nem há link); nenhum outro arquivo do projeto registra esse anúncio.

---

## 2. Os 10 melhores, um a um

Para todos: **texto principal, formato, plataformas e o que o criativo mostra = não disponível** (ver seção 0). Os links abrem o anúncio na Biblioteca; vale abrir os marcados com ★ antes da gravação.

### 2.1 ★ New Cia - Experience & Drinks · 357 dias
- **Página:** 119700111224085 · cidade não disponível (não achei site)
- **Anúncios ativos (6):**
  - https://www.facebook.com/ads/library/?id=25412201798470159 · início **11/12/2025** (357 d) · título: "fale com a nossa equipe agora mesmo!"
  - https://www.facebook.com/ads/library/?id=1201703245408188 · 05/02/2026 (301 d) · título vazio
  - https://www.facebook.com/ads/library/?id=811709968489295 · 27/05/2026 (190 d) · vazio
  - https://www.facebook.com/ads/library/?id=1011395044777649 · 10/06/2026 (176 d) · vazio
  - https://www.facebook.com/ads/library/?id=1182040814247768 e https://www.facebook.com/ads/library/?id=1719867436198852 · 25/11/2026 · vazios
- **CTA / destino:** conversa com a equipe (título do mais antigo). Destino exato não disponível.
- **Leitura:** o nome "Experience & Drinks" vende **experiência**, não bebida. O CTA é de conversa imediata, sem preço. Um anúncio vivo há quase um ano é o sinal mais forte do nicho. **Por que provavelmente funciona:** pedir só uma conversa é um passo pequeno para quem ainda está pesquisando.

### 2.2 ★ Top Service Bartenders · 303 dias, 4 variações gêmeas
- **Página:** 896841717076030 · cidade não disponível
- **Ativos (8):**
  - Criados juntos em 03/02/2026 e **todos ainda no ar** (~300 d): https://www.facebook.com/ads/library/?id=3080963755407726 · https://www.facebook.com/ads/library/?id=1431526171821319 · https://www.facebook.com/ads/library/?id=939769541952805 (títulos vazios) · https://www.facebook.com/ads/library/?id=1598618614506996 (título: "Top Service Bartenders | Fale conosco | Fale conosco | Fale conosco | Fale conosco | Fale conosco")
  - 25 e 26/05/2026: https://www.facebook.com/ads/library/?id=4608022142804561 · https://www.facebook.com/ads/library/?id=1676531633680636
  - 21/07/2026: https://www.facebook.com/ads/library/?id=1073771741644295 · https://www.facebook.com/ads/library/?id=2090355118524555 (título "Top Service Bartenders | Fale conosco | Fale conosco")
- **CTA:** "Fale conosco" (anúncio de mensagem).
- **Leitura:** 4 versões lançadas juntas e nenhuma desligada em 10 meses. Ou todas convertem, ou o anunciante não mexe na conta. **O que vale modelar é o método** (lançar 4 versões de uma vez e deixar a Meta escolher), não o conteúdo.

### 2.3 ★ Malibu Bar / Malibu Bartenders · 293 dias, com formulário
- **Página:** 1565133737067574 (o anúncio mais antigo ainda mostra o nome "Malibu Bartenders")
- **Ativos (11):**
  - https://www.facebook.com/ads/library/?id=894043866743384 · **13/02/2026** (293 d) · "Converse conosco"
  - https://www.facebook.com/ads/library/?id=1783226559320279 · 16/04/2026 (231 d) · **"Preencha o formulário e nossa equipe te manda uma surpresa especial no WhatsApp 🥂"**
  - https://www.facebook.com/ads/library/?id=968744792795798 · 20/04/2026 (227 d) · mesmo título acima
  - https://www.facebook.com/ads/library/?id=1538161964429906 (24/07) · https://www.facebook.com/ads/library/?id=1782147532954194 (05/08) · https://www.facebook.com/ads/library/?id=38125896673691915 (01/09): títulos vazios
  - https://www.facebook.com/ads/library/?id=1611581520486986 · 17/08/2026 · "Malibu Bar — Sua Proposta"
  - 30/11/2026, 4 variações com o mesmo título **"O Bar Que Move Seu Casamento"**: ids 2452418465585233, 1097467629947452, 1809109807053454, 1154556580648710
- **CTA / destino:** formulário de cadastro (lead) → contato no WhatsApp; conversa.
- **Oferta:** "**surpresa especial no WhatsApp**" (curiosidade + presente; o que é a surpresa não está disponível).
- **Leitura:** é o melhor exemplo de **isca**: em vez de pedir "orçamento", promete um presente para quem preencher. Rodando há 7 meses. "O Bar Que Move Seu Casamento" (novo) vende **animação da festa**, não drink.

### 2.4 Bombar Drinks · 196 dias
- **Página:** 1127173543806546
- https://www.facebook.com/ads/library/?id=1009435238176967 · 21/05/2026 (196 d) · título vazio
- https://www.facebook.com/ads/library/?id=1519187919865594 · 21/05/2026 (196 d) · destino **api.whatsapp.com**
- https://www.facebook.com/ads/library/?id=29836577589258953 · 24/11 · vazio
- https://www.facebook.com/ads/library/?id=1489930990870365 · 28/11 · **"A experiência que seu evento merece."**
- **Leitura:** clique direto para o WhatsApp, mantido por 6 meses. Ângulo novo de "experiência".

### 2.5 ★ Bar in Bar Coquetelaria (Mato Grosso do Sul) · 146 dias, 20 ativos
- **Página:** 528169384324596
- **Escada de anúncios ainda vivos:** 10/07 (https://www.facebook.com/ads/library/?id=996736249910992), 18/08 (1568596551414056), 04/09 (1392453462302866), 19/10 (1084048144267472), 11 e 12/11 (1607433291070590, 1446851913552784, 1273911804934771), 19/11 (1087069977620758). Todos com título vazio.
- **12 anúncios novos em 02/12**, com títulos:
  - "Seu casamento merece um brinde inesquecível!" (1093302003732943, 1205439635500546)
  - "Bar in Bar Coquetelaria | Bar de drinks completo para a sua festa" (1508086897900357, 2099164724096579, 3614674295366811, 2631896810616007)
  - **"Bar de drinks, receptivo e torre de taças pro seu casamento"** (2087758692630813, 1193871289738654)
  - **"Bar personalizado e equipe completa em todo MS"** (2675291046233431, 4632652333671873)
  - título em branco (1166935642747984, 1138231162314781)
- **Leitura:** quem mais investe em volume no nicho. Nos títulos: **lista do que está incluso** (bar, receptivo, torre de taças), **personalização** e **área de atendimento no estado todo** ("em todo MS"). A WH pode usar o mesmo recurso: "em todo o Sul".

### 2.6 Vitoria Bartender · 126 dias
- **Página:** 416472608223905
- https://www.facebook.com/ads/library/?id=1212264244419584 · 30/07/2026 · "Entre em contato em nosso WhatsApp | Entre em contato em nosso WhatsApp"
- 02/12 (4 novos): "Quer garantir a sua data? Chama a gente no WhatsApp" (1461565475552768), "👇 Quer garantir a sua data? Chama a gente no WhatsApp" (1456739066053324), "Garanta a sua data! Peça seu orçamento pelo WhatsApp:" (1735490041266934, 29485355057742937)
- **Leitura:** **escassez de agenda** ("garantir a sua data") + WhatsApp. Ângulo clássico de dezembro/janeiro, quando os casais fecham fornecedores.

### 2.7 Moment Bar · 113 dias
- **Página:** 1102318882955679
- https://www.facebook.com/ads/library/?id=2579519725811592 · 12/08/2026 · **"Open Bar de Drinks Para Seu Evento Social ou Corporativo!"**
- 17/11: **"Curta sua festa, não a fila do bar"** (29081120878220781, 1783703672686880) e "Curta sua festa sem filas no bar" (1881036553256800)
- 02/12: "Open Bar Para Eventos" (1827367121925971; criado em 14/11, começou a rodar só em 02/12)
- **Leitura:** o anúncio antigo é genérico (social + corporativo). O ângulo novo ataca uma **dor concreta: fila no bar**. 3 variações do mesmo ângulo = estão testando a frase.

### 2.8 Único Cocktail Bar · 111 dias, mesmo título repetido
- **Página:** 1191699360689583
- **"Bar de drinks para eventos"**: 14/08 (1081375251088695, 2129505270938791), 15/08 (1407872467931998), 23/09 (1584439289268756, 1276310024567744). São 5 anúncios com o mesmo título, os primeiros com 111 dias.
- "Drinks que impressionam": 01/10 (2268316477281899) e 26/11 (1862389314755752, 2111744346146477, 4196535507143115)
- "Bar completo aqui": 15/10 (1788263632429349)
- **Leitura:** título descritivo e simples ("Bar de drinks para eventos") duplicado 5 vezes e mantido. Funciona como anúncio de busca: diz o que é, sem enfeite.

### 2.9 Stylo Drinks · 65 dias, 4 cópias
- **Página:** 204347282770433
- 29/09, 4 cópias de **"Leve a Stylo Drinks para o seu evento! Solicite um orçamento no WhatsApp."** (3577933289051876, 1075831325249208, 1434271195455183, 1427076346056335), todas vivas
- 05/10: "Drinks artesanais e bar exclusivo para o seu evento" (1409127214746750)
- 26/10: **"Torre de champanhe no seu casamento: consulte a agenda 2027"** (1693218418834480), "Drinks artesanais e bar exclusivo para o seu evento" (1652299056587456), "Leve a Stylo Drinks para o seu evento! ..." (975818822243315, 1165658869457251), "Leve a Stylo Drinks para a sua Festa 🍹" (3561464574014321)
- **Leitura:** CTA explícito para WhatsApp no próprio título. "Torre de champanhe" é um **item visual** usado como gancho, e "agenda 2027" cria urgência de data.

### 2.10 montreal_coquetelaria · 72 ativos (o maior volume)
- **Página:** 139189112607597
- Cerca de 45 anúncios criados em 13/10/2026 (ex.: https://www.facebook.com/ads/library/?id=29112549195008012, início 13/10; https://www.facebook.com/ads/library/?id=1658533449266780), mais um lote em 22/10 (ex.: 4529891217229234) e reativações em 17/11 (ex.: 2217598725467076). Quase todos com destino **instagram.com**.
- A ferramenta só devolveu os 50 mais recentes; podem existir ativos mais antigos que não vi.
- **Leitura:** levar o tráfego ao **perfil do Instagram** (não ao WhatsApp) e subir dezenas de criativos. Provavelmente impulsiona posts e Reels do perfil. Estratégia de **marca/seguidores**, não de orçamento direto.

**Menção:** **Prime Bartender** (569147752943195). "Agende sua degustação 👉" em 4 anúncios: https://www.facebook.com/ads/library/?id=2667593323698895 (criado 03/11, no ar desde 27/11), 1491735422922617 (01/12), 1859812155152588, 1365071726699442; e 2 para WhatsApp (1003090292875073, 1775678040753926). Ainda é cedo (≤ 6 dias) para dizer que funciona, mas confirma que **degustação** é um ângulo que concorrente também usa.

---

## 3. Padrões que se repetem (40+ anunciantes olhados)

1. **O destino é conversa, quase sempre.** WhatsApp (api.whatsapp.com), "Converse conosco", "Fale conosco". Ninguém do nicho manda para site com checkout. Só o montreal manda para o Instagram.
2. **Preço quase nunca aparece.** Só os anúncios novos e de entrada mostram valor: OCTO "por apenas R$ 35 por pessoa", projetadrinks "Bar de casamento a partir de R$1.990", JR Drinks "a partir de 249" (pesquisa de 01/12). Os que estão no ar há mais tempo **não** mostram preço. (Coincide com a regra da WH de não mostrar preço.)
3. **Os anúncios mais longevos têm o texto mais simples:** "fale com a nossa equipe agora mesmo!", "Fale conosco", "Bar de drinks para eventos". Nos anúncios de mensagem o trabalho todo fica com o **criativo** (que não pude ver).
4. **Isca em vez de orçamento:** Malibu ("surpresa especial no WhatsApp", 7 meses) e Prime ("Agende sua degustação"). Pedir algo **gratuito e pequeno** é mais fácil do que pedir "orçamento".
5. **Ângulos que aparecem:**
   - **experiência / animação** ("A experiência que seu evento merece.", "O Bar Que Move Seu Casamento", "Experience & Drinks");
   - **personalização** ("Um bar com a cara de vocês", "Um cardápio com a história de vocês", "Coquetelaria autoral");
   - **dor concreta** ("Curta sua festa, não a fila do bar", "Aproveite a sua própria festa");
   - **agenda/escassez** ("Quer garantir a sua data?", "consulte a agenda 2027", "Garanta a sua data agora");
   - **lista do incluso** ("Bar de drinks, receptivo e torre de taças", "6 drinks e 5h de open bar");
   - **território** ("em todo MS", "no Rio", "no ABC", "em Alphaville").
6. **Método de quem escala:** lança **3 a 12 variações no mesmo dia** (Top Service, Stylo, Bar in Bar, Malibu) e mantém as vivas, somando lotes novos a cada 2 a 6 semanas. Os antigos não são desligados.
7. **Dezembro:** onda de anúncios novos entre 25/11 e 03/12 (Mister Drinks ~45, Bar in Bar 12, TS 14). A concorrência no leilão está subindo agora. Ângulo corporativo/confraternização aparece (TS Bartenders, Limma, JR Drinks).
8. **No Sul há pouca concorrência anunciando:** Cascavel (PR) e RS com 1 a 2 anúncios cada; Florianópolis sem nenhum open bar de evento anunciando nos termos buscados. (Busca por termo, não exaustiva.)
9. **Garantias:** nenhum título fala em garantia. Não disponível no corpo do texto.

---

## 4. Três modelos para a WH modelar (estrutura, não cópia)

Base real da WH: **degustação cortesia, sem custo e sem compromisso, até 4 pessoas, no espaço próprio em Florianópolis; atende PR, SC e RS; sem preço no anúncio.**
**Regras de álcool (valem para os três):** público 18+ na segmentação; ninguém aparentando menos de 25 anos bebendo; sem embriaguez, sem "virar a noite bebendo", sem associar álcool a sucesso ou desempenho; ninguém dirigindo; advertência "Beba com moderação. Venda proibida para menores de 18 anos." na peça ou na legenda; mostrar também a opção sem álcool.

### Modelo A: "Isca da degustação" (estrutura Malibu + Prime)
- **Por que:** a isca de 7 meses da Malibu e o "Agende sua degustação" da Prime. A WH já tem a isca mais forte: **provar antes, de graça**.
- **Formato sugerido:** Reels/Stories 9:16, 15 a 20 s, + 1 versão em imagem.
- **Estrutura:**
  0 a 3 s, gancho visual: mãos servindo 3 drinks lado a lado na mesa da degustação + texto "Tu provaria antes de fechar?";
  3 a 12 s: o casal (ou 2 amigos) provando e escolhendo, um drink sem álcool incluído; texto "Degustação cortesia · até 4 pessoas · sem compromisso";
  12 a 18 s: logo + "Atendemos PR, SC e RS".
- **Título (3 variações para lançar juntas):** "Prova antes de fechar 🍸" (se o anúncio da WH já estiver no ar com esse título, [CONFIRMAR com o Henrique]) · "Degustação cortesia para até 4 pessoas" · "Escolhe teus drinks provando".
- **CTA / destino:** "Enviar mensagem" → WhatsApp, com mensagem pronta "Quero agendar minha degustação".
- **Teste opcional:** formulário instantâneo (como a Malibu) com 3 perguntas: data do evento, cidade, número de convidados. LGPD: o formulário exige link da política de privacidade da WH (hoje [PREENCHER] no site) e aviso de que o contato será pelo WhatsApp.

### Modelo B: "Dor concreta" (estrutura Moment Bar)
- **Por que:** o Moment Bar trocou o anúncio genérico pela dor "fila do bar" e lançou 3 variações; ataca o medo real do anfitrião.
- **Formato:** vídeo 9:16, 10 a 15 s, com horário na tela (aprendizado da pesquisa de 01/12).
- **Estrutura:**
  0 a 3 s: texto grande "Tua festa vai ter fila no bar?" sobre o balcão vazio arrumado;
  3 a 10 s: horários na tela (21:00, 22:30, 00:15) mostrando o bar servindo rápido, convidados conversando e brindando (sem exagero, sem ninguém alterado), 2 bartenders trabalhando;
  10 a 15 s: "Bartenders dimensionados para o teu número de convidados" [CONFIRMAR com o Henrique] + "Prova antes: degustação cortesia".
- **Títulos:** "Tu no salão, a gente no bar" · "Drink na mão sem perder a festa" · "Teu bar no ritmo da tua festa".
- **CTA:** WhatsApp. Só prometer o que a operação cumpre (confirmar com o Henrique a proporção bartender/convidados antes de afirmar "sem fila").

### Modelo C: "O que está incluso + território" (estrutura Bar in Bar + Stylo)
- **Por que:** os títulos que listam o incluso e dizem a região são os que o maior anunciante do nicho está multiplicando agora.
- **Formato:** carrossel de 4 a 5 cards ou vídeo de cortes rápidos (1 corte por item).
- **Estrutura:**
  card 1: "Open bar de drinks para o teu evento · todo o Sul";
  cards 2 a 4: um item por card (cardápio de drinks montado com vocês; opção sem álcool para quem não bebe; equipe e estrutura do bar; um item visual de impacto, se a WH tiver, como torre de taças ou guarnição especial: **confirmar com o Henrique o que realmente entra no pacote**);
  card 5: "Prova antes: degustação cortesia no nosso espaço" (endereço do espaço: [CONFIRMAR com o Henrique]).
- **Títulos:** "Open bar de drinks em PR, SC e RS" · "Teu casamento no Sul, com drinks do teu jeito" · "Agenda 2027 aberta: prova antes de fechar" ([CONFIRMAR com o Henrique] se a agenda 2027 já está aberta).
- **CTA:** WhatsApp. Variação com "Agenda 2027" para usar a urgência de data (Vitoria, Stylo), sem inventar escassez falsa.

**Como lançar (método de quem escala, sem mexer em dinheiro agora):** 1 campanha de mensagens, os 3 modelos com 2 a 3 variações de título cada, todos no mesmo dia, campanha criada **pausada** até o Henrique aprovar. Depois de 7 a 14 dias, desligar só o que claramente não traz conversa e duplicar o que traz (decisão do Gestor de tráfego + Analista).

---

## 5. Pendências e próximos passos

1. **Ver os criativos (vídeo/imagem e texto principal):** o Henrique abre no navegador os ★ da seção 2 (New Cia 25412201798470159, Top Service 3080963755407726, Malibu 1783226559320279 e 2452418465585233, Bar in Bar 2087758692630813, Moment 29081120878220781) e manda prints/gravação de tela. Ou liberar `www.facebook.com` e `scontent.xx.fbcdn.net` na rede do ambiente para eu baixar e analisar quadro a quadro.
2. **Adspirer:** se souber o site de New Cia, Top Service, Malibu ou Bar in Bar, rodo `competitor_ads_research` (ele lê o criativo com visão e mostra dias no ar). Restam 8 consultas no mês.
3. **Confirmar a cidade** de New Cia, Top Service e Malibu Bar (se a Malibu for Curitiba/Porto Alegre, é concorrente direta no Sul).
4. Confirmar com o Henrique o que está incluso no pacote (para o Modelo C) e a proporção de bartenders (para o Modelo B).
5. [CONFIRMAR com o Henrique] O anúncio da WH "Prove antes de fechar 🍸" (2215692022490184, desde 01/12), se existir, já segue o Modelo A; o Analista pode ler os números dele quando tiver 7 dias.

**Fonte de todos os dados de anúncio:** Biblioteca de Anúncios da Meta via `mcp__Meta_Ads__ads_library_search`, consultada em 03/12/2026 (Brasil, ativos). Links no formato https://www.facebook.com/ads/library/?id=<id>.
