# Varredura de virais: TikTok e Instagram, nicho Open Bar de Drinks

**Projeto:** open-bar-drinks · **Data:** 2026-12-01 (versão 2: vídeos assistidos) · **Responsável:** Espião
**Pedido do Henrique:** lista dos vídeos mais virais do nicho, com análise de gancho, retenção, desenvolvimento e CTA, para servir de referência (não de cópia). Na versão 2: "ele tem que ver o vídeo".

---

## 0. Como a pesquisa foi feita (leia primeiro)

**Método novo (versão 2): os vídeos do TikTok foram ASSISTIDOS.**
- **Números:** abri a página de cada vídeo no TikTok e li os contadores que a própria página entrega (`playCount` = visualizações, `diggCount` = curtidas, `commentCount`, `shareCount` = compartilhamentos, `collectCount` = salvamentos), além da duração, data, país e áudio usado. Marcados **[Verificado na página, 01/12/2026]**. A data de postagem vem do próprio registro do vídeo.
- **Imagem:** baixei cada vídeo (yt-dlp) e gerei folhas de quadros: os 3 primeiros segundos a 3 quadros por segundo (gancho) e o vídeo inteiro em 20–24 quadros (1 quadro a cada 1–12 s, conforme a duração). Nos vídeos longos do Rand, também os primeiros e os últimos 16 segundos a 1 quadro por segundo. Li texto na tela, enquadramento, cortes e legendas queimadas.
- **Fala:** transcrição completa pelo Scriptivox em 2 vídeos (Kingston do @randbartender e @atlmixersmobilebartender). **O plano gratuito do Scriptivox bateu o limite de 3 transcrições por dia** (reinicia em 02/12/2026, 00h UTC). Para os demais, a fala foi lida **das legendas queimadas no vídeo** quando existiam (Rand, @ibelledutra, GGDrinks tacacá e @alwaysrookie; o vídeo da @kimquindlen só tem marcações de horário na tela, não a fala). Onde não havia legenda e não houve transcrição, está escrito **"fala não transcrita"**: a análise desses é pela imagem, pela legenda do post e pelo áudio informado na página. Tentei alternativas (legendas automáticas do TikTok e transcrição local), mas os servidores necessários estão bloqueados na rede da sessão.
- **Ordem por visualizações:** listei todos os vídeos dos perfis @randbartender (574 vídeos), @ggdrinks (1.072), @cdbartending (803) e @benjispears (1.102) e ordenei por `playCount`.
- **Assistidos: 15 vídeos** (8 brasileiros). Um vídeo do Rand (garotinha de 9 anos, 11 milhões de views) teve os números lidos, mas o download foi bloqueado pelo TikTok ("IP bloqueado para este post"); está marcado como não assistido.

**Instagram continua sem acesso.** O Instagram exige login para abrir Reels e eu não burlei login nem usei APIs internas. Nenhum Reel foi assistido. Para incluir Reels: o Henrique manda os links (ou grava a tela), ou conectamos Windsor.ai/Metricool às contas de referência.

**Concorrentes da Biblioteca de Anúncios no TikTok:** procurei os perfis. Open Bar DROP existe (@openbardrop: 104 seguidores, 21 vídeos, 312 curtidas no total) **[Verificado na página]**; Bartenders Brasil Cia (@bartendersbrasil: 253 seguidores, 4 vídeos) e Open Fest Drinks (@openfestdrinks: 11 seguidores). Los Bartenders, Prime Bartender e Tribos Bartender não foram encontrados com os @ testados (losbartenders, primebartender, tribosbartender e variações). **Conclusão: as empresas de open bar brasileiras quase não têm presença no TikTok.** Os virais brasileiros do nicho vêm de criadores bartenders (Rand, GGDrinks) e de noivas (conteúdo de cliente). Isso é uma oportunidade: o espaço está vazio.

**Limitações que continuam:** a busca por hashtag/termo dentro do TikTok não funcionou daqui (página de descoberta não carrega a lista e o extrator de hashtag está quebrado), então os vídeos BR de noivas vieram da busca na web, não do ranking interno do TikTok. Os itens que só tinham matéria (parede de grama, soda bar, Starbucks, primeiro x último drink, Costco) **não tiveram o vídeo original localizado**: continuam como antes, marcados "NÃO ASSISTIDO". Nenhum número foi estimado; "não disponível" quer dizer que não achei o dado.

---

## 1. Vídeos virais e análise

Legenda: **Nicho direto** = bar/drinks em casamento ou evento. **Adjacente** = bartender/drinks em geral, aplicável a open bar de eventos.
**% comp.** = compartilhamentos ÷ visualizações; **% salv.** = salvamentos ÷ visualizações. Compartilhar e salvar indicam que a pessoa quer mostrar para alguém ou guardar como referência, que é o comportamento que interessa a um fornecedor de casamento.
Nota de aplicabilidade para o open bar do Henrique: 1 (pouco) a 5 (muito).

### Tabela-resumo dos vídeos ASSISTIDOS (ordem de visualizações) [Verificado na página, 01/12/2026]

| # | Perfil | País | Views | Curtidas | Coment. | Compart. | Salv. | % comp. | % salv. | Duração | Postado |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A1 | @randbartender (Kingston) | BR | 57.300.000 | 1.200.000 | 4.570 | 10.300 | 55.847 | 0,02 | 0,10 | 3min37 | 28/01/2023 |
| A2 | @randbartender (Ari Falcão) | BR | 19.600.000 | 2.000.000 | 16.600 | 28.700 | 85.969 | 0,15 | 0,44 | 4min32 | 18/02/2025 |
| A3 | @ggdrinks (charuto) | BR | 18.600.000 | 1.700.000 | 3.783 | 18.200 | 35.224 | 0,10 | 0,19 | 43s | 01/09/2021 |
| A4 | @benjispears (amigo "alterado") | EUA | 14.300.000 | 1.300.000 | 1.480 | 9.430 | 35.412 | 0,07 | 0,25 | 20s | 27/04/2023 |
| A5 | @cdbartending (rum com Coca "extra") | CA | 14.200.000 | 2.300.000 | 28.200 | 85.200 | 74.725 | 0,60 | 0,53 | 59s | 15/09/2020 |
| A6 | @ggdrinks (sem álcool p/ família) | BR | 10.700.000 | 1.800.000 | 9.628 | 113.000 | 149.603 | 1,06 | 1,40 | 59s | 21/08/2020 |
| A7 | @randbartender (Alicia X, evento) | BR | 10.000.000 | 866.500 | 3.257 | 2.698 | 35.663 | 0,03 | 0,36 | 2min51 | 25/11/2024 |
| A8 | @atlmixersmobilebartender | EUA | 7.200.000 | 170.700 | 1.461 | 135.500 | 74.556 | **1,88** | 1,04 | 21s | 10/04/2025 |
| A9 | @benjispears (casamento de 350) | EUA | 3.100.000 | 191.200 | 1.015 | 1.590 | 2.105 | 0,05 | 0,07 | 28s | 22/09/2024 |
| A10 | @kimquindlen (POV bartender) | EUA | 521.200 | 69.000 | 446 | 13.800 | 2.111 | **2,65** | 0,41 | 59s | 19/09/2023 |
| A11 | @ggdrinks (tacacá) | BR | 265.300 | 27.100 | 92 | 249 | 794 | 0,09 | 0,30 | 54s | 10/12/2023 |
| A12 | @ibelledutra (preço do bar) | BR | 162.400 | 11.100 | 65 | 84 | 539 | 0,05 | 0,33 | 61s | 16/04/2024 |
| A13 | @thalitamelo25 (carta de drinks) | BR | 77.600 | 1.745 | 34 | 255 | 1.145 | 0,33 | **1,48** | 24s | 04/04/2024 |
| A14 | @highball901 (POV drinks) | EUA | 40.600 | 2.204 | 12 | 284 | 499 | 0,70 | 1,23 | 15s | 12/08/2024 |
| A15 | @alwaysrookie (300 drinks) | EUA | 15.100 | 913 | 10 | 27 | 56 | 0,18 | 0,37 | 45s | 17/06/2025 |

Leitura rápida: **visualização alta não é o mesmo que compartilhamento alto.** O Kingston do Rand tem 57 milhões de views, mas só 0,02% de compartilhamento; o drink de bar móvel (A8) e o POV da bartender (A10) têm 1,9% e 2,7%. Os que mais são **salvos** são receita fácil (A6, A8) e cardápio de casamento (A13, A14).

---

### A1. ASSISTIDO · "Kingston": bartender em POV conversa com o cliente e cria o drink
- **Link:** https://www.tiktok.com/@randbartender/video/7193855395234876678
- **Perfil / país:** @randbartender (Rand Marinho), Brasil · **Nicho:** adjacente BR (bar)
- **Números [Verificado na página]:** 57,3 mi views · 1,2 mi curtidas · 4.570 comentários · 10.300 compartilhamentos · 55.847 salvamentos · 3min37 · 28/01/2023
- **Áudio:** som original (voz do Rand e do cliente, ambiente de bar). Transcrição completa: Scriptivox.
- **Gancho (0–3s):** câmera presa ao peito do bartender (grande-angular, de cima), mostrando o balcão de inox, as cubas de frutas e o cliente sentado do outro lado. Fala: "Boa noite, chefe." / "Opa, diga lá." Legenda queimada na tela repete a fala. O espectador **vira o bartender** desde o primeiro quadro.
- **Retenção (o que acontece):** 0–28s: conversa ("Qual é o seu nome?", "Eu gosto de Negroni", "hoje tô a fim de algo diferente") e o Rand propõe "um drink que eu tô doido pra fazer há tempos" (loop aberto: qual é?). 28s–2min20: preparo explicado em tom de aula (rum envelhecido 30 ml, vermute rosso, Campari; "não existe Negroni sem Campari"; mexer para gelar e diluir) com a cara do cliente sempre no fundo do quadro. ~2min58: alguém entrega uma laranja e o cliente reage "Caramba, é uma mágica". 3min13–3min37: entrega, "Prove e diga o que você achou", cliente prova e reage.
- **Desenvolvimento:** pedido do cliente > proposta do bartender > preparo didático > prova e reação. Sem cortes bruscos; é quase um plano contínuo.
- **CTA:** nenhum CTA falado ou escrito para quem assiste. A legenda do post só explica o drink e opina ("eu particularmente acho esse drink melhor").
- **Por que engajou:** (1) POV coloca o espectador atrás do balcão, coisa que ninguém vê; (2) diálogo real com cliente cria história com começo, meio e fim; (3) a pergunta "o que ele vai fazer?" só é respondida na prova. Observação: a taxa de curtidas (2,1% das views) e de compartilhamento (0,02%) é baixa para o tamanho; o vídeo foi muito distribuído, mas pouco repassado. Leitura do Espião, não dado.
- **Aplicabilidade: 5.** É o formato que mais escala no Brasil e pode ser gravado em todo evento com câmera de peito: convidado pede, bartender cria.

### A2. ASSISTIDO · Cantora de funk (Ari Falcão) pede drink com whisky no bar do evento
- **Link:** https://www.tiktok.com/@randbartender/video/7472897869612141830
- **Perfil / país:** @randbartender, Brasil · **Nicho:** direto BR (bar de evento/festa)
- **Números [Verificado na página]:** 19,6 mi views · 2,0 mi curtidas · **16.600 comentários** (o segundo maior número de comentários entre os assistidos, atrás de A5 com 28.200) · 28.700 compartilhamentos · 85.969 salvamentos · 4min32 · 18/02/2025
- **Áudio:** som original. Fala lida das legendas queimadas (transcrição não feita por limite do Scriptivox).
- **Gancho (0–3s):** mesma câmera de peito; a cantora já está no balcão, com festa e balões ao fundo. Legendas: "Boa, meu parceiro" / "Tudo bem?" / "Ó, o bagulho é o seguinte". Ela fala do jeito dela, na gíria; o contraste com o bartender técnico é o tempero.
- **Retenção:** 4–16s: o pedido em forma de desafio ("mano, eu sou maloqueira", "eu tô acostumado a tomar minha dose com whisky energético", "gelinho de coco", "tem um bagulho assim aí pra mim?"). O Rand responde: "aqui cê não vai conseguir isso, mas eu posso fazer algo mais sofisticado pra você" (conflito leve + promessa). Depois: preparo do whiskey sour explicado, com ela comentando ("só com whisky", "com xarope de açúcar", "tacou o negócio do ovo aí dentro"); uma amiga entra no quadro. Final (últimos 16s): ela prova em close, faz caretas e pausas, e reage falando (sem legenda nessa parte). A reação demora: a pessoa fica até o fim para ver se ela gostou.
- **Desenvolvimento:** pedido-desafio da convidada > contraproposta do bartender (conflito leve) > preparo explicado com ela comentando > prova com a reação adiada até o fim. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** a legenda do post pede para ficar: "Não perde o vídeo pra ver a reação dela e o passo a passo do drink! 👇". Nada falado.
- **Por que engajou:** rosto famoso + choque de linguagens (funk x coquetelaria) + reação no final. Os 16,6 mil comentários indicam que a conversa é sobre a pessoa e a reação, não sobre o drink.
- **Aplicabilidade: 4.** O Henrique não terá famosos em todo evento, mas tem sempre "as celebridades da noite": noivos, padrinhos, aniversariante, o tio que só bebe "dose". O formato "convidado pede do jeito dele, o bartender eleva" funciona com qualquer pessoa carismática (com autorização de imagem).

### A3. ASSISTIDO · "Drink com charuto? Essa você tem que ver!"
- **Link:** https://www.tiktok.com/@ggdrinks/video/7003099690799582469
- **Perfil / país:** @ggdrinks (GGDrinks), Brasil, 4,1 mi seguidores **[Verificado na página]** · **Nicho:** adjacente BR
- **Números [Verificado na página]:** 18,6 mi views · 1,7 mi curtidas · 3.783 comentários · 18.200 compartilhamentos · 35.224 salvamentos · 43s · 01/09/2021
- **Áudio:** som original, ele fala para a câmera o tempo todo (**fala não transcrita**; sem legenda na tela).
- **Gancho (0–3s):** close do criador segurando um copo com um encaixe lateral estranho, olhando o copo de perto e fazendo cara de dúvida. O objeto curioso responde ao título "drink com charuto?".
- **Retenção (pela imagem):** acende o charuto (2–6s), apoia o charuto no encaixe do copo, prepara o drink no mixing glass (whisky, vermute, bitter de laranja), serve sobre gelo, coloca casca de limão, prova e encerra com o copo e o charuto em primeiro plano. Fundo neutro, câmera fixa, um plano com cortes secos a cada passo.
- **Desenvolvimento:** objeto curioso > acender o charuto > preparo passo a passo em cortes secos > prova e copo final em destaque. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum visível. O título no post é o gancho escrito.
- **Por que engajou:** objeto inusitado + "essa você tem que ver" (promessa de novidade) + execução rápida (43s).
- **Aplicabilidade: 3.** Mostra que um **acessório/apresentação diferente** (copo, fumaça, guarnição) vira o gancho. Usar com drinks do cardápio do evento. Fumo não entra em anúncio.

### A4. ASSISTIDO · Benji: "quando o amigo alterado insiste em mais um drink"
- **Link:** https://www.tiktok.com/@benjispears/video/7226794141567503658
- **Perfil / país:** @benjispears (Benji Smith), EUA, 1,6 mi seguidores **[Verificado na página]** · **Nicho:** adjacente (bar)
- **Números [Verificado na página]:** 14,3 mi views · 1,3 mi curtidas · 1.480 comentários · 9.430 compartilhamentos · 35.412 salvamentos · 20s · 27/04/2023
- **Observação:** provavelmente é o vídeo citado pela Fox News em 2023 (mesmo tema e mesma época), mas não está confirmado; a matéria falava em 8,5 mi views.
- **Áudio:** som original (ele fala; **fala não transcrita**, sem legenda na tela).
- **O que se vê:** copo alto com gelo; nos quadros ele serve só da pistola de refrigerante (líquido claro e depois vermelho), vira de costas para a prateleira de garrafas, volta, espreme limão, mexe e entrega, falando com a câmera como se ela fosse o amigo. Nos quadros analisados não aparece garrafa de destilado sendo servida.
- **Gancho (0–3s):** ele olhando para o lado e falando com o "amigo", já com o copo de gelo na frente; a legenda do post dá o contexto.
- **Desenvolvimento:** contexto dado pela legenda > "preparo" só com refrigerante (o truque) > entrega ao "amigo". *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum visível nos quadros analisados (fala não transcrita).
- **Por que engajou:** cumplicidade ("todo mundo tem esse amigo") + truque de bastidor.
- **Alerta de política:** o enquadramento é **embriaguez como piada** ("drunk bestie"). Não serve como referência para anúncio do Henrique; só a ideia de **cuidado com o convidado** (ideia 4) é aproveitável, sem falar em alguém alterado.
- **Aplicabilidade: 3.**

### A5. ASSISTIDO · Flair: "Is this EXTRA enough?" (rum com Coca a pedido de seguidor)
- **Link:** https://www.tiktok.com/@cdbartending/video/6872823458489781506 (é o vídeo citado pela Wine Enthusiast: o número bate com "quase 14 milhões")
- **Perfil / país:** @cdbartending (Zach Prohaska, "Cocktails & Dreams Luxury Mobile Bar"), Canadá (registro do vídeo), 1,0 mi seguidores **[Verificado na página]** · **Nicho:** adjacente, mas o perfil é de **bar móvel para eventos**
- **Números [Verificado na página]:** 14,2 mi views · 2,3 mi curtidas (16,2% das views, a segunda maior taxa de curtida dos assistidos, atrás de A6 com 16,8%) · 28.200 comentários · 85.200 compartilhamentos · 74.725 salvamentos · 59s · 15/09/2020
- **Áudio:** "The Banjo Beat, Pt. 1" (Ricky Desktop), música de terceiro, sem fala.
- **Gancho (0–3s):** figurinha de resposta a comentário no topo da tela: "Take the classic rum and coke and make it super extra" (pegue o clássico rum com Coca e deixe super extra); ele já aparece fazendo careta e jogando a garrafa.
- **Retenção:** 59s de malabarismo contínuo com garrafa e coqueteleira, cada movimento mais ousado; a lata de Coca também é lançada; final com o copo **equilibrado na testa** e joinha. Cenário fixo com neon do logo da empresa ao fundo o vídeo todo.
- **Desenvolvimento:** pedido do seguidor na tela > malabarismos em escalada > desfecho com o copo equilibrado na testa. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum falado; o próprio formato "responde a comentário" convida novos pedidos.
- **Por que engajou:** drink banal + exagero assumido + humor no rosto + risco de cair. O logo da empresa aparece em 100% do vídeo sem parecer anúncio.
- **Aplicabilidade: 4.** O logo no fundo é uma lição direta para a marca do Henrique.

### A6. ASSISTIDO · "Manda pra família ou pra aquela pessoa que não bebe!" (drink sem álcool)
- **Link:** https://www.tiktok.com/@ggdrinks/video/6863553594780601605
- **Perfil / país:** @ggdrinks, Brasil · **Nicho:** adjacente BR, mas o tema (sem álcool) é central para eventos
- **Números [Verificado na página]:** 10,7 mi views · 1,8 mi curtidas · 9.628 comentários · **113.000 compartilhamentos** · **149.603 salvamentos** (1,4% das views; o maior volume de salvamentos entre os assistidos) · 59s · 21/08/2020
- **Áudio:** som original, fala para a câmera (**fala não transcrita**, sem legenda).
- **Gancho (0–3s):** close do criador mostrando meio limão e um morango para a câmera, com cara de "olha isso".
- **Retenção (pela imagem):** 3–9s: pega uma garrafa de vodka, cheira, dá um beijo na garrafa e **dispensa com um tchauzinho** (piada visual: "hoje não"). Depois: macera morango com limão e açúcar, gelo, xarope, coqueteleira, completa com refrigerante de lata (joga a lata de uma mão para a outra), mexe, guarnição de morango e limão, close final do copo vermelho cheio de gelo.
- **Desenvolvimento:** ingredientes na mão > piada da vodka dispensada > preparo da receita > copo pronto em close. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** a própria legenda do post: "Manda pra família ou pra aquela pessoa que não bebe!" (pedido explícito de compartilhamento, e funcionou: 113 mil).
- **Por que engajou:** resolve um problema real de festa (quem não bebe) + pede o compartilhamento com um destinatário claro + receita fácil para salvar.
- **Aplicabilidade: 5.** Confirma com dado o ângulo "cardápio sem álcool" (ideia 5) e o CTA "manda para quem...".

### A7. ASSISTIDO · Desafio em evento: "faz um drink da cor do meu cabelo"
- **Link:** https://www.tiktok.com/@randbartender/video/7441364601263951159
- **Perfil / país:** @randbartender, Brasil (evento "Clube da Influência") · **Nicho:** direto BR (bar em evento)
- **Números [Verificado na página]:** 10,0 mi views · 866.500 curtidas · 3.257 comentários · 2.698 compartilhamentos · 35.663 salvamentos · 2min51 · 25/11/2024
- **Áudio:** som original; fala lida das legendas queimadas.
- **Gancho (0–3s):** câmera de peito; a convidada (cantora e atriz Alicia X) se debruça no balcão bem perto da lente. Legenda: "eu te desafio". Em seguida: "a fazer uma bebida inspirada no cabelo vermelho", "pra postar uma foto nos stories", "um drink da cor do seu cabelo?", "é, olha pro meu cabelo".
- **Retenção:** desafio visual claro (vermelho) e prazo implícito (ela está esperando ali). Preparo com suco de goiaba, limão, chá de pitaya e grenadine, explicado; ela comenta e dança no fundo; o evento lotado ao fundo prova que é um bar de evento real. Final: "e esse aqui é o Alicia X" (o drink ganha o nome dela), ela prova e aprova ("não minto, tá").
- **Desenvolvimento:** desafio da convidada > preparo explicado com ela no quadro > drink batizado com o nome dela > prova e aprovação. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum para o público; o "postar nos stories" dela é o CTA embutido (o drink é feito para ser fotografado).
- **Por que engajou:** desafio + personalização + nome do drink = pessoa homenageada.
- **Aplicabilidade: 5.** Valida a ideia 1 ("drink com a história/cor de vocês") com um formato pronto para evento: convidado desafia, bartender cria e batiza.

### A8. ASSISTIDO · "Summer Drink": empresa de bar móvel, receita com ingrediente de mercado
- **Link:** https://www.tiktok.com/@atlmixersmobilebartender/video/7491688603752467754
- **Perfil / país:** @atlmixersmobilebartender (ATL Mixers), EUA · **Nicho:** direto (empresa de bar para eventos)
- **Números [Verificado na página]:** 7,2 mi views · 170.700 curtidas · 1.461 comentários · **135.500 compartilhamentos (1,88%)** · 74.556 salvamentos (1,04%) · 21s · 10/04/2025
- **Áudio:** "Anxiety" (Doechii), música em alta; nenhuma fala (Scriptivox só captou a letra da música).
- **Gancho (0–3s):** close de mãos de luva preta despejando um pacote de Kool-Aid de uva **dentro da garrafa de vodka**; texto rosa "Summer drink" e depois "Grape Kool-Aid". Gesto inesperado (misturar refresco em pó na garrafa) em 1 segundo.
- **Retenção:** cada ingrediente tem **rótulo de texto no centro da tela** ("Vodka", "Lemonade", "Sprite"); a garrafa é sacudida e fica roxa; corte para o copo com o logo "ATL Mixers" estampado; guarnição de limão, mirtilo e flor branca; close final girando o copo. Ritmo de corte de cerca de 1 por segundo, no tempo da música.
- **Desenvolvimento:** gesto inesperado > ingredientes com rótulo > mistura muda de cor > copo com logo e guarnição em close. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum falado ou escrito; a legenda do post tem #howtomakedrinksathome (como fazer em casa).
- **Por que engajou:** receita barata e reproduzível em casa, cor forte, 21s, música em alta. O logo no copo e na camiseta faz o branding sozinho.
- **Aplicabilidade: 5.** Formato curto, barato de gravar e com a maior taxa de compartilhamento entre as empresas de bar.

### A9. ASSISTIDO · Benji: "bartender de casamento é o que mais dá dinheiro" (casamento de 350 pessoas)
- **Link:** https://www.tiktok.com/@benjispears/video/7417554093972966686
- **Perfil / país:** @benjispears, EUA · **Nicho:** direto (bar de casamento)
- **Números [Verificado na página]:** 3,1 mi views · 191.200 curtidas · 1.015 comentários · 1.590 compartilhamentos · 2.105 salvamentos · 28s · 22/09/2024
- **Áudio:** som original, fala para a câmera (**fala não transcrita**).
- **O que se vê:** 0–3s: selfie falando no salão de casamento ainda vazio; corte para o bar (um trailer de cavalo decorado com folhagens, letreiro "BAR" iluminado e placa "The drinks are on us / The hangover is on you"); ele conta notas de gorjeta na frente do bar; final com texto "350 person wedding" e o salão lotado.
- **Desenvolvimento:** selfie no salão vazio > bar decorado > contagem de gorjeta > salão lotado com "350 person wedding". *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum visível nos quadros analisados (fala não transcrita).
- **Por que engajou:** dinheiro + bastidor de profissão. Público majoritariamente de outros profissionais (poucos salvamentos e compartilhamentos).
- **Alerta:** a placa do bar brinca com ressaca, o que não pode aparecer em peça do Henrique. O **visual do bar** (trailer decorado, letreiro iluminado) é a referência útil.
- **Aplicabilidade: 2.** Fala com bartenders, não com noivos.

### A10. ASSISTIDO · "POV: você é o bartender de um casamento" (comédia)
- **Link:** https://www.tiktok.com/@kimquindlen/video/7280551058684874030
- **Perfil / país:** @kimquindlen, EUA · **Nicho:** direto
- **Números [Verificado na página]:** 521.200 views · 69.000 curtidas · 446 comentários · **13.800 compartilhamentos (2,65%, a maior taxa dos assistidos)** · 2.111 salvamentos · 59s · 19/09/2023. (Versão 1 tinha só os likes do snippet; o número de views é novo.)
- **Áudio:** som original, monólogo (**fala não transcrita**).
- **Gancho (0–3s):** selfie em close, texto fixo no topo "POV you're the bartender at a wedding" e um carimbo de horário **"7:02 pm"**. O espectador é o bartender; ela é a convidada falando com você.
- **Retenção:** o horário avança a cada fala (7:48, 8:06, 8:18, 8:37, 8:41, 8:49, "also 8:50" três vezes seguidas, 9:01 ... 9:58 pm). O relógio vira a piada: a mesma convidada volta ao bar o tempo todo. A escalada do comportamento não foi confirmada porque o áudio não foi transcrito.
- **Desenvolvimento:** premissa POV no texto fixo > falas da convidada em horários crescentes > a repetição do horário é a escalada da piada (conteúdo da fala não confirmado). *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum. A legenda "Sooooo happy for them!" é ironia.
- **Por que engajou:** identificação de quem trabalha em evento ("é exatamente assim") gera **compartilhamento com colegas**.
- **Aplicabilidade: 4.** O recurso de **horário na tela** é ótimo para mostrar a noite inteira de um evento (ideia 2 e ideia 8). Não copiar a personagem convidada que bebe demais.

### A11. ASSISTIDO · Drink de tacacá (GGDrinks) [vídeo original localizado]
- **Link:** https://www.tiktok.com/@ggdrinks/video/7311070144950750470 (matéria: https://www.oliberal.com/cultura/tiktoker-prepara-drink-de-tacaca-e-viraliza-nas-redes-sociais-video-1.756599)
- **Números [Verificado na página]:** 265.300 views (a matéria falava em mais de 80 mil, na data dela) · 27.100 curtidas · 92 comentários · 249 compartilhamentos · 794 salvamentos · 54s · 10/12/2023
- **Áudio:** som original; fala lida das legendas queimadas.
- **Gancho (0–3s):** criador sorrindo para a câmera; legenda "Mas você sabe o que é um tacacá?" e, em seguida, a foto do prato aparece colada na tela ("Tacacá é um prato indígena muito consumido no Norte").
- **Retenção:** ensina o prato (jambu, tucupi, caldo de mandioca) > "mas eu vou transformar em drink" > preparo com cachaça de jambu ("que faz a sua língua adormecer"), mel, maracujá, uma colher de tucupi > "Copo baixo, coloca um gelão" > "E se liga nessa corzinha, papai!" > camarão na guarnição "pra manter a origem" > "tá pronto seu tacacá" e prova. Legendas em todo o vídeo, bordões próprios ("papai", "Cetadoooido").
- **Desenvolvimento:** pergunta educativa > explicação do prato > "vou transformar em drink" > preparo com bordões > guarnição e prova. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** pergunta na legenda do post: "Curtiu?".
- **Por que engajou:** orgulho regional e estranheza; desempenho bem abaixo dos vídeos de 10–18 mi do mesmo perfil.
- **Aplicabilidade: 3.**

### A12. ASSISTIDO · Noiva BR: "Preço + incluso no bar de drinks do meu casamento"
- **Link:** https://www.tiktok.com/@ibelledutra/video/7358507333342809350
- **Perfil / país:** @ibelledutra (Isabelle), Brasil · **Nicho:** direto BR (cliente de bar de drinks de casamento)
- **Números [Verificado na página]:** 162.400 views · 11.100 curtidas · 65 comentários · 84 compartilhamentos · 539 salvamentos · 61s · 16/04/2024
- **Áudio:** som original (ela narra); fala lida das legendas queimadas.
- **Gancho (0–3s):** selfie da noiva sorrindo, tomando um drink com chantilly; o noivo rindo atrás. Texto fixo no topo em caixa azul: "Preço + incluso no bar de drinks do meu casamento". Fala: "quanto vai custar e o que tá incluso no meu bar de drinks pro meu casamento".
- **Retenção:** é a **degustação** com o fornecedor, gravada no celular. Ela lista em sequência, mostrando cada drink: "lembrando que **todos os drinks são sem álcool**", "são quatro horas de open bar", "pra todos os meus convidados, que no total vai ser oitenta", "caipirinhas sem álcool, feitas com água de coco, água com gás ou energético saborizado", "cinco sabores", "seis drinks maravilhosos", "taças pra frutas", "utensílios do bar e os ingredientes", "dois bartenders", "antes da gente fechar com esse fornecedor ... a degustação de todos os drinks". **O preço fica para o final:** "foi cobrado dezenove reais por pessoa", "a gente vai pagar mil quinhentos e vinte" (80 × R$19), "eu achei que ficou muito barato".
- **Desenvolvimento:** pergunta na tela > lista do que está incluso, item a item > preço revelado no final. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum explícito; o próprio formato (preço revelado no fim) segura até o final.
- **Por que engajou:** responde à pergunta que toda noiva pesquisa ("quanto custa e o que vem incluso") com número real.
- **Achado importante:** esse bar viral de noiva brasileira é **100% sem álcool**, e a noiva destaca a **degustação** antes de fechar. Dado de mercado: R$19 por pessoa, 80 convidados, 4h, 2 bartenders (abril de 2024, cidade não informada).
- **Aplicabilidade: 5.**

### A13. ASSISTIDO · Noiva BR: "Menu para o bar do meu casamento"
- **Link:** https://www.tiktok.com/@thalitamelo25/video/7354050327903063302
- **Números [Verificado na página]:** 77.600 views · 1.745 curtidas · 34 comentários · 255 compartilhamentos · **1.145 salvamentos (1,48%, a maior taxa de salvamento dos assistidos)** · 24s · 04/04/2024
- **Áudio:** "Big God" (Terrian), música; sem fala.
- **Gancho (0–3s):** imagem de um bar de casamento sofisticado (balcão verde, teto de orquídeas), com setas apontando os porta-cardápios, e o texto "Menu para o bar do meu casamento". (Pela aparência, a primeira imagem é uma referência/inspiração, não o bar real dela; não confirmado.)
- **Retenção:** cortes do cardápio impresso em ângulos diferentes até o plano final legível. Drinks no cardápio: GT, Mojito, Moscow Mule, Da Roça (cachaça, maracujá, laranja, cravo e canela), Caipirinha & Caipiroska (morango, abacaxi, limão), Whisky Black Label e **Drink sem álcool** (laranja, groselha e soda limonada).
- **Desenvolvimento:** imagem de bar de inspiração > cortes do cardápio impresso > plano final legível. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum.
- **Por que engajou:** é um **modelo para salvar**: noivas guardam como referência de cardápio e de arte. Poucas curtidas, muitos salvamentos.
- **Aplicabilidade: 5.** O Henrique pode publicar "cardápios reais" (com autorização) e um cardápio-modelo para baixar.

### A14. ASSISTIDO · "POV: os drinks do seu casamento" (bar móvel de Memphis)
- **Link:** https://www.tiktok.com/@highball901/video/7402339952815623466
- **Números [Verificado na página]:** 40.600 views · 2.204 curtidas · 12 comentários · 284 compartilhamentos · 499 salvamentos (1,23%) · 15s · 12/08/2024
- **Áudio:** "Just Can't Get Enough" (Black Eyed Peas); sem fala.
- **Gancho (0–3s):** close de vários copos coloridos com frutas sob luz de fim de tarde; texto fixo "POV: the cocktails at your wedding".
- **Retenção:** sequência de ~12 cenas de drinks prontos (flores comestíveis, borda de pimenta, melancia), placa "Signature drinks" com QR code, o trailer-bar.
- **Desenvolvimento:** texto POV fixo > sequência de ~12 drinks prontos > placa com QR code e trailer-bar. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum.
- **Por que engajou:** pouco; serve como **vitrine para salvar**, não para viralizar. Confirma a leitura da versão 1.
- **Aplicabilidade: 3.**

### A15. ASSISTIDO · "Fiz 300 drinks para o meu próprio casamento" (parte 3 de 3)
- **Link:** https://www.tiktok.com/@alwaysrookie/video/7517023835187711263
- **Números [Verificado na página]:** **15.100 views** (a versão 1 dizia 136,6 mil pelo snippet da busca: estava errado) · 913 curtidas · 10 comentários · 27 compartilhamentos · 56 salvamentos · 45s · 17/06/2025
- **Áudio:** som original, narração com legenda queimada.
- **Gancho (0–3s):** ele segurando um dirty martini; legenda "I batched 300 cocktails for my own wedding" / "and this is the one I questioned most".
- **Retenção:** receita em lote explicada; final com fotos do casamento (beijo, festa) e a frase "keep things simple and embrace the rough edges".
- **Desenvolvimento:** dúvida sobre o drink no gancho > receita em lote explicada > fotos do casamento e frase de encerramento. *(síntese da Revisora a partir da sequência descrita acima)*
- **CTA:** nenhum visível nos quadros analisados.
- **Por que engajou:** não viralizou. Descartado como referência de alcance.
- **Aplicabilidade: 2.**

---

### Vídeos NÃO ASSISTIDOS (mantidos da versão 1)

**N1. Rand: "você faz drink pra criança?" (garotinha de 9 anos, mocktail de piña colada) · NÃO ASSISTIDO (download bloqueado pelo TikTok)**
- Link: https://www.tiktok.com/@randbartender/video/7511484149673266437
- Números [Verificado na página]: 11,0 mi views · 788.300 curtidas · 5.112 comentários · 5.901 compartilhamentos · 36.941 salvamentos · 4min34 · 02/06/2025
- Pela legenda do post: no evento @peladadodigital uma menina pergunta se ele faz drink para criança e ele prepara um mocktail. Outros vídeos sem álcool do Rand também passam de 6 mi (ex.: "drink sem álcool de morango e maracujá", 7,2 mi; "batida de maracujá sem álcool", 6,9 mi) **[lista do perfil, números do TikTok]**.
- Alerta: envolve menor de idade; serve só como prova do interesse por sem álcool, nunca como referência de peça com criança em perfil que vende álcool.

**N2. "Bar escondido" com parede de grama e luva branca (casamento) · NÃO ASSISTIDO (vídeo original não localizado)**
- Matéria: https://businessinsider.in/thelife/news/a-video-of-a-wedding-where-bar-staff-were-hidden-behind-a-grass-wall-caused-a-stir-on-tiktok-as-some-felt-it-was-dehumanizing/amp_articleshow/100944615.cms
- Números: mais de 7,4 mi views e 600 comentários; vídeo anterior com a mesma ideia, 2,1 mi e 400 comentários [Citado por terceiros: Business Insider]. Likes: não disponível.
- Resumo: convidado toca um sino, uma portinhola na parede de grama abre e uma mão de luva branca entrega espumante. Engajamento veio da polêmica ("desumanizante" x "lindo"). Aplicabilidade 5 como ideia de ativação; mostrar a equipe com dignidade.

**N3. "Soda bar drunk" (Utah, EUA) · NÃO ASSISTIDO (vídeo original não localizado)**
- Matéria: https://www.aol.com/articles/utah-wedding-venue-owner-breaks-183755180.html · perfil: Ariel Pettigrew (The Fifth Floor)
- Números: 7,5 mi views [Citado por terceiros: People/AOL]. Demais: não disponível.
- Resumo: pista eufórica com o texto "todo o açúcar, nenhum álcool". Aplicabilidade 4 (cardápio sem álcool), sem usar termos de embriaguez.

**N4. Caminhão da Starbucks no casamento (Malásia) · NÃO ASSISTIDO (vídeo original não localizado)**
- Matéria: https://says.com/my/amp/fun/newlywed-couple-spend-rm14000-hire-starbucks-truck-wedding
- Números: mais de 4 mi views e cerca de 450 mil likes [Citado por terceiros: SAYS].
- Resumo: o bar como atração do evento; preço divulgado (RM14.000) gerou conversa. Aplicabilidade 5.

**N5. Trend "Primeiro drink x último drink" · NÃO ASSISTIDO (vídeo original não localizado)**
- Links: https://knowyourmeme.com/memes/first-drink-last-drink-challenge · https://www.eltribuno.com/jujuy/nota/2021-6-10-18-2-0--marisela-el-video-de-un-casamiento-con-los-invitados-borrachos-que-se-volvio-viral-y-genero-polemica
- Números: caso Marisela, cerca de 4 mi segundo uma fonte e 10 mi segundo outra [Citado por terceiros, divergentes].
- **Alerta de política (Revisora):** o formato original vende a embriaguez como piada. Viola as regras da Meta/TikTok e do CONAR para álcool. Usar só a estrutura antes/depois, nunca convidado alterado (ver ideia 2).

**N6. Hack "open bar barato no Costco" · NÃO ASSISTIDO (vídeo original não localizado)**
- Matéria: https://brobible.com/culture/article/costco-open-bar/ · perfil @olivia.s54
- Números: mais de 69 mil views na data da matéria [Citado por terceiros: BroBible].
- Resumo: "quanto custa o open bar" é assunto quente. Aplicabilidade 3.

**Contexto adicional (não são vídeos de referência principal)**
- Polêmica de preço de fornecedor de casamento no Brasil: noiva Bruna Eloísa passou de 6 mi de views [Citado por terceiros: Jornal de Brasília / O Povo, jan/2024]. https://jornaldebrasilia.com.br/entretenimento/noiva-viraliza-apos-golpe-em-maquiadora-para-pagar-preco-de-convidada-no-dia-do-casamento/
- Debate "casamento sem álcool / cash bar" entre a Geração Z nos EUA: https://dailydot.com/gen-z-dry-weddings-cash-bars
- Tamanho do público de "show de bartender": @cdbartending com 1,0 mi de seguidores e 12,7 mi de curtidas; @benjispears com 1,6 mi de seguidores e 75,2 mi de curtidas; @ggdrinks com 4,1 mi de seguidores e 94,4 mi de curtidas **[Verificado nas páginas dos perfis, 01/12/2026]**.
- O vídeo mediano do @randbartender tem cerca de 518 mil views (574 vídeos listados) e os 20 mais vistos duram entre 2min37 e 4min34 **[lista do perfil]**.

---

## 2. Biblioteca de Anúncios da Meta (Brasil, anúncios ativos em 01/12/2026)

A ferramenta funcionou, mas **ela devolve os anúncios mais recentes primeiro e não informa há quanto tempo cada anunciante roda o mesmo criativo**, então **não foi possível identificar anúncios "escalados" de longa duração**. Também não traz texto completo, formato nem métricas. O que dá para dizer:

- Termo "open bar para casamento": cerca de 626 resultados ativos; "bartender para eventos drinks": cerca de 202; "open bar drinks": cerca de 1.233 (muitos de festas e baladas, fora do nicho).
- **Anunciantes do nicho com anúncio ativo** (data de início da veiculação):

| Anunciante | Título do anúncio | Início | Link |
|---|---|---|---|
| Open Bar DROP (RJ) | "Um cardápio com a história de vocês" | 30/11/2026 | https://www.facebook.com/ads/library/?id=1497290772328805 |
| Open Bar DROP (RJ) | "Coquetelaria autoral para o seu casamento" | 30/11/2026 | https://www.facebook.com/ads/library/?id=1724444886056062 |
| Open Bar DROP (RJ) | "Open bar para casamentos no Rio" | 30/11/2026 | https://www.facebook.com/ads/library/?id=1508414764719855 |
| Iris Drinketeria | "Open bar para o seu casamento" | 30/11/2026 | https://www.facebook.com/ads/library/?id=1438756331674608 |
| Prime Bartender | "Agende sua degustação" | 01/12/2026 | https://www.facebook.com/ads/library/?id=1491735422922617 |
| Los Bartenders | "Não escolha seu bar no escuro." | 18/11/2026 | https://www.facebook.com/ads/library/?id=1681358176912647 |
| Tribos Bartender | "Seu evento merece um bar à altura da experiência que você quer entregar aos seus convidados." | 25/11/2026 | https://www.facebook.com/ads/library/?id=1129453319853911 |
| Limma Garçom&Bartender (2 variações) | "Bar de drinks para sua confraternização" | 19/11/2026 | https://www.facebook.com/ads/library/?id=1926553052049805 |
| JR Drinks | "Promoção dezembro a partir de 249" | 30/11/2026 | https://www.facebook.com/ads/library/?id=2482258142581297 |
| Mega Drink (2 variações) | link para WhatsApp | 17 e 19/11/2026 | https://www.facebook.com/ads/library/?id=1124204643842170 |
| Nortedrinksopenbar | link para WhatsApp | 27/11/2026 | https://www.facebook.com/ads/library/?id=1477708961165171 |
| The Bartenders Open Bar / indiadrinksoficial / RM Drinks | link para WhatsApp | 29/11/2026 | ver ids 4684182481800245, 1853443465854624, 1739561237739217 |

- **Leitura rápida dos títulos:** (1) quem é mais sofisticado vende **personalização** ("cardápio com a história de vocês", "coquetelaria autoral"); (2) **degustação** como passo de conversão (Prime Bartender); (3) **medo de errar** na escolha ("Não escolha seu bar no escuro"); (4) dezembro puxa **confraternização de empresa** e **preço de entrada** ("a partir de 249"); (5) a maioria leva direto ao **WhatsApp**.
- **Próximo passo sugerido:** abrir os links acima no navegador para ver o criativo (vídeo/imagem) e a data de início real, ou rodar `competitor_ads_research` do Adspirer com os nomes Open Bar DROP, Los Bartenders e Prime Bartender.

---

## 3. Padrões que se repetem (revisado depois de ASSISTIR)

**O que mudou depois de assistir**
1. **Vídeo longo funciona no Brasil.** Os três vídeos do Rand assistidos (A1, A2 e A7, de 10 a 57 mi de views) têm de 2min51 a 4min32, e os 20 mais vistos do perfil duram de 2min37 a 4min34. A versão 1 dizia "vídeos curtos, 7 a 30s"; isso vale para receita e vitrine, não para história.
2. **O formato que mais escala no Brasil é o POV do bartender com câmera no peito**, em diálogo real com um convidado que pede algo. Não é receita, não é flair: é **conversa + pedido + criação + prova/reação**.
3. **O bar de noiva BR que viralizou é sem álcool** (A12), e o drink sem álcool do GGDrinks (A6) é o vídeo com mais salvamentos e um dos com mais compartilhamentos. Sem álcool deixou de ser nicho: é ângulo principal.
4. **Os snippets de busca erraram números**: @alwaysrookie tinha 15,1 mil views, não 136,6 mil. Por isso, daqui em diante, só número lido na página.
5. **Empresas de open bar BR praticamente não estão no TikTok** (Open Bar DROP com 104 seguidores). Não há concorrente local para copiar nem para disputar atenção lá.

**Ganchos que funcionam (vistos nos vídeos)**
1. **Pedido/desafio de pessoa real no balcão**: "eu te desafio", "tem um bagulho assim aí pra mim?" (A2, A7). O conflito vem na primeira frase.
2. **Resposta a comentário na tela** (figurinha do TikTok): "make it super extra" (A5).
3. **Objeto ou gesto inesperado em 1 segundo**: refresco em pó dentro da garrafa (A8), copo com encaixe para charuto (A3), dispensar a garrafa de vodka com tchauzinho (A6).
4. **Pergunta que a noiva pesquisa, escrita na tela**: "Preço + incluso no bar de drinks do meu casamento" (A12), "Menu para o bar do meu casamento" (A13).
5. **POV com texto fixo**: "POV you're the bartender at a wedding" (A10), "POV: the cocktails at your wedding" (A14). Sozinho rende pouco (A14: 40 mil); com personagem e roteiro, rende mais (A10: 521 mil e 2,65% de compartilhamento).
6. **Pergunta educativa**: "Você sabe o que é um tacacá?" (A11).

**O que segura a atenção (segundo a segundo)**
- **A resposta fica para o fim:** a reação da cantora (A2), o preço (A12: R$19 por pessoa só aos 50s), o drink pronto (A8). Quem revela cedo perde o motivo para ficar.
- **Legenda queimada em toda fala** (Rand, Isabelle, GGDrinks 2023): o vídeo funciona sem som.
- **Rótulo de texto em cada ingrediente**, no ritmo da música (A8).
- **Horário na tela que avança** (A10): cria progressão sem precisar de narração.
- **Rosto da pessoa servida sempre no quadro** (A1, A2, A7): a expectativa da reação segura o vídeo.
- **Risco/espetáculo** (A5: garrafas voando, copo na testa).

**Estrutura típica observada**
- Viral de história (BR): conversa 0–15s > pedido/desafio > preparo explicado com o cliente no quadro > prova e reação no final. 2–4,5 min, som original.
- Viral de receita/vitrine (EUA): gesto inesperado no 1º segundo > ingredientes com rótulo > copo pronto em close. 15–60s, música em alta.
- Conteúdo de noiva: pergunta na tela > lista do que tem > número no final. 24–61s, voz própria ou música.

**O que gera compartilhamento e salvamento (números da página)**
- **Compartilhamento:** pedir com destinatário ("manda pra família ou pra quem não bebe": 113 mil compartilhamentos, A6); identificação profissional (A10: 2,65%); receita fácil de reproduzir (A8: 1,88%).
- **Salvamento:** cardápio e receita (A13: 1,48%; A6: 1,40%; A14: 1,23%; A8: 1,04%).
- **Comentário:** pessoa famosa ou polêmica (A2: 16,6 mil; A5: 28,2 mil com pedidos de novos desafios).
- **Curtida alta não garante repasse:** Kingston (A1) tem 57 mi de views e 0,02% de compartilhamento.

**Marca dentro do vídeo sem parecer anúncio:** logo em neon no fundo durante 100% do vídeo (A5), logo no copo e na camiseta (A8), letreiro "BAR" e bar decorado (A9). Nenhum dos virais tem CTA de venda falado.

**Áudios usados (página do TikTok)**
- Som original (fala): todos os brasileiros com história (Rand, GGDrinks, Isabelle) e as comédias (Benji, Kim).
- Música de terceiros: "Anxiety" (Doechii) em A8; "The Banjo Beat, Pt. 1" (Ricky Desktop) em A5; "Just Can't Get Enough" (Black Eyed Peas) em A14; "Big God" (Terrian) em A13. São de anos diferentes; o Social media deve escolher o áudio em alta na semana da postagem.

**Ângulos de venda que aparecem nos anúncios BR** (seção 2, sem mudança): personalização, degustação (a noiva do A12 também valoriza a degustação), segurança na escolha, preço "a partir de", confraternização de fim de ano.

---

## 4. Oito ideias de criativos ORIGINAIS para o open bar do Henrique (ajustadas depois de assistir)

> Todas usam o padrão, não o vídeo de ninguém. Regra: gravar sempre com autorização de noivos e convidados e nunca incentivar consumo excessivo (políticas da Meta/TikTok para álcool: público 18+).
>
> **Regras de álcool para virar anúncio (incluído pela Revisora):** (a) ninguém aparentando estar alterado, e nada de "ficar bêbado" como benefício ou piada; (b) nenhum menor de 18 anos em peça que mostre ou anuncie bebida alcoólica, e modelos/convidados em destaque com aparência adulta (o CONAR, Anexo A, pede que aparentem mais de 25 anos); (c) nada de associar álcool a direção, desempenho ou sucesso; (d) incluir a advertência "Beba com moderação. Venda proibida para menores de 18 anos." na legenda/arte; (e) segmentação 18+ na Meta; (f) **TikTok:** conferir na política de anúncios do TikTok se anúncio que mostra bebida alcoólica é aceito no Brasil antes de impulsionar; no orgânico, seguir as mesmas regras (a)–(d).
>
> **Complemento do Espião após assistir:** vários virais de referência têm elementos proibidos para o Henrique: "amigo bêbado" como piada (A4), placa "a ressaca é por sua conta" (A9), convidada que volta ao bar a noite toda como piada (A10), criança pedindo drink (N1) e fumo (A3). Usar só a estrutura; esses elementos ficam fora de qualquer peça.

**Prioridade sugerida pelo que foi visto:** 7, 1, 5 e 3 primeiro (formatos com prova mais forte no Brasil); depois 6, 8, 4 e 2.

**1. "O drink que conta a história de vocês"** (padrão: personalização + revelação; **reforçado por A7**, em que o drink ganha o nome da convidada)
- Gancho (texto na tela + fala): "Eles se conheceram num show de forró em Caruaru. Olha o drink que criamos pra eles." *(exemplo ilustrativo: usar a história real de um casal atendido, com autorização por escrito; não inventar história)*
- Roteiro (20–40s): foto do casal > bartender explica os ingredientes ligados à história (fruta da cidade, cor do casamento) > preparo em close com som do gelo > **o drink é batizado com o nome do casal** > noivos provando e reagindo (a reação fica para o fim).
- CTA: "Quer um drink com a história de vocês? Comenta 'MEU DRINK' que a gente te chama no direct."

**2. "Primeiro brinde x último brinde"** (padrão: antes/depois, versão do bar; **ajuste por A10: usar horário na tela**)
- Gancho: "Mesmos convidados. 19h e 2h da manhã." com o relógio no canto da tela avançando.
- Roteiro (15s): cortes secos de 6 convidados recebendo o drink na chegada (arrumados) e depois na pista com o drink de fim de festa (água de coco / drink refrescante). Encerra com a equipe ainda sorrindo às 2h. O contraste é de **energia e diversão**, nunca de embriaguez: ninguém cambaleando, descabelado ou com aparência alterada.
- CTA: "Marca o amigo que não sai da pista até o fim da festa."
- Observação: o vídeo original da trend não foi assistido; prova fraca, por isso fica no fim da fila.

**3. "Quanto custa um open bar de drinks para 150 convidados?"** (padrão: dinheiro + transparência; **validado por A12**)
- Gancho (texto fixo no topo, como em A12): "Preço + o que está incluso no open bar de 150 convidados".
- Roteiro (40–60s): o Henrique ou bartender na frente do balcão listando, com cada item mostrado em imagem: horas de bar, número de convidados, quantos bartenders, quantos drinks e quais, se tem opção sem álcool, utensílios e ingredientes, degustação antes de fechar. **O valor por convidado só no final** (é o que segura até o fim em A12). Usar o preço REAL do Henrique, a definir no briefing. Legenda queimada em todas as falas.
- CTA: "Salva para mostrar no dia do orçamento. Quer a tabela completa? Comenta 'TABELA'."

**4. "Segredos do balcão: como a gente cuida do seu convidado"** (padrão: bastidor + objeção de segurança)
- Gancho: "Tem uma coisa que o bartender faz no seu casamento e você nem percebe."
- Roteiro (20s): mostra a água entre drinks, o mocktail idêntico ao drink alcoólico para quem pede "mais fraco", água e comida oferecidas entre os drinks, gelo filtrado, controle de estoque. Tom acolhedor, não de "enganar". **Diferente de A4**: nada de "amigo bêbado"; o tema é cuidado.
- CTA: "Noivos: essa é a pergunta que vocês devem fazer para qualquer open bar. Manda para quem vai casar."

**5. "Bar sem álcool que ninguém percebeu"** (padrão: contradição + sem álcool; **fortemente reforçado por A6, A12 e N1**)
- Gancho: "Esse bar de casamento não tem uma gota de álcool. Olha o cardápio." (ou, na linha de A6, o bartender afasta a garrafa de destilado com um gesto e começa o preparo).
- Roteiro (20–30s): cortes rápidos dos drinks sem álcool coloridos (caipirinha de água de coco, soda de frutas, drink cremoso), com rótulo de texto em cada ingrediente; pista animada de evento adulto (casamento evangélico, corporativo). Criar um nome próprio em português para o cardápio, **sem termos de embriaguez** (evitar "pileque", "porre", "bêbado"; ex.: "festa zero álcool", "brinde zero"). Atenção: festa de 15 anos tem menores; usar imagem de menores só no orgânico, com autorização por escrito dos responsáveis, e **não** usar essas imagens em anúncio de empresa que também vende open bar alcoólico.
- CTA (com destinatário, como em A6): "Manda para quem vai casar e não quer álcool na festa. A gente tem cardápio só para isso."

**6. "Desafio do convidado"** (padrão: resposta a comentário + espetáculo; **confirmado por A5**)
- Gancho: figurinha de resposta a comentário real na tela: "Duvido fazer uma caipirinha que vire show."
- Roteiro (15–60s): bartender faz flair simples e seguro com a caipirinha, termina com um detalhe visual (fumaça de alecrim, gelo esculpido). **Logo do Henrique visível no fundo o vídeo todo** (lição de A5 e A8). Série semanal com pedidos dos seguidores.
- CTA: "Comenta o drink mais simples que você conhece e a gente transforma no próximo vídeo."

**7. NOVA: "POV: você é o bartender do casamento"** (padrão: câmera no peito + diálogo real; **o formato que mais escala no Brasil, A1, A2 e A7**; substitui a antiga ideia 7 "POV da noiva", cuja referência A14 rendeu só 40 mil views)
- Gancho: abrir já no diálogo, com legenda queimada: o padrinho chega no balcão e diz "Me surpreende, mas eu só tomo caipirinha de limão." O espectador está atrás do balcão. *(exemplo ilustrativo: usar a fala real gravada no evento; não roteirizar convidado nem apresentar fala ensaiada como espontânea)*
- Roteiro (1min30–3min): câmera de peito (tipo GoPro) no bartender durante um evento real. Convidado pede do jeito dele > bartender propõe uma versão melhor e explica enquanto prepara (rosto do convidado sempre no quadro) > entrega > prova e reação no final. Pode render uma série ("o convidado pede, a gente cria"). Só convidados adultos e com autorização de imagem e voz assinada (a câmera de peito grava a conversa); para anúncio, convidado em destaque com aparência de mais de 25 anos (regra b); nada de convidado alterado; bebidas e reação sem exagero. **Conferir o fundo do quadro** antes de publicar: sem criança, sem convidado aparentando estar alterado, sem cigarro/charuto; quem aparecer identificável sem autorização deve ser cortado ou desfocado (LGPD).
- CTA: na legenda do post, não falado (nenhum viral visto tem CTA falado): "Quer esse bar no seu evento? Link na bio." *(confirmar com o Henrique datas abertas e link da bio)*

**8. "A gente preparou X drinks em uma noite"** (padrão: escala + bastidor; **ajuste por A10: horário na tela**)
- Gancho: "Casamento de 220 pessoas. Quantos drinks você acha que saíram?"
- Roteiro (25s): timelapse da montagem do bar, frutas cortadas, caixas de gelo, **relógio e contador na tela subindo ao longo da noite**, número final real do evento (contar de verdade, não inventar), equipe brindando no fim (com copo sem álcool: equipe em serviço não aparece bebendo).
- CTA: "Chuta nos comentários antes de ver o final. Quer saber quanto o seu evento vai precisar? Manda a quantidade de convidados no direct."

---

## 5. Pendências e recomendações
1. **Instagram:** continua sem acesso (exige login). Para Reels: o Henrique manda links de 5 a 10 Reels de referência (ou gravações de tela), ou conectamos Windsor.ai/Metricool.
2. **Transcrever as falas que faltaram** (A3, A4, A6, A9, A10) quando o Scriptivox liberar o limite (02/12/2026, 00h UTC) ou com plano pago. Não muda os números, mas pode refinar o gancho falado.
3. **Achar mais virais de noivas e open bar BR no TikTok:** a busca interna do TikTok não abre daqui. Se o Henrique ou a equipe mandarem links de vídeos que viram no app, eu assisto e meço.
4. **Preencher o briefing** (cidade, preço, @ do Henrique, concorrentes locais) para as ideias 3 e 7.
5. **Rodar `competitor_ads_research` (Adspirer)** com Open Bar DROP, Los Bartenders, Prime Bartender e Tribos Bartender para ver criativos e tempo de veiculação.
6. **Conectar Windsor.ai** às contas do Henrique para cruzar com o que já performou no perfil dele.
