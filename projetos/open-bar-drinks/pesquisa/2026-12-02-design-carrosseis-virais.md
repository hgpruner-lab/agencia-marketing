# Design de carrosséis virais: referências visuais para o carrossel da WH

**Projeto:** open-bar-drinks (@whdrinks) · **Responsável:** Espião · **Data:** 01/12/2026 (para o post de 02/12)
**Pedido do Henrique:** "Não gostei dos carrosséis, ficou com cara de feito no Canva. Tinha que ser bem mais bonito, mais chamativo. Pegue carrosséis que viralizaram e faça no mesmo estilo deles, formato, design."
**Restrição nova (CEO, 01/12):** o carrossel sai **sem fotos**. Só tipografia, cor, textura e elementos gráficos (ilustração, ícone ou forma simples feita em código). Nada de foto de banco nem imagem de IA que pareça foto de evento da WH.
**Conteúdo (não muda):** "7 perguntas pra fazer ANTES de contratar o open bar do teu evento" (`projetos/open-bar-drinks/copy/2026-12-02-conteudo-do-dia.md`).

---

## Como foi feito e o que eu realmente vi

- **TikTok, carrosséis de fotos (photo mode):** listei os posts de 30 perfis com `yt-dlp --flat-playlist`. Os posts de foto aparecem com 2 miniaturas em vez de 3. Depois abri a página de cada candidato com `curl`, li os números no JSON da página (`playCount`, `diggCount`, `commentCount`, `shareCount`, `collectCount`) e **baixei todas as telas em resolução original**. Para baixar as imagens, liberei os hosts `p16-common-sign.tiktokcdn-us.com` e `p19-common-sign.tiktokcdn-us.com` no ambiente `agencia-marketing` (aprovado pelo Henrique).
- **Tudo nas seções 1 e 2 foi VISTO**: abri cada tela, medi proporção e tirei as cores direto dos pixels (as cores marcadas "estimado" foram tiradas a olho).
- **Instagram:** não tentei, porque exige login.
- **Web (artigos 2025–2026 sobre estilos de carrossel):** a busca só trouxe blogs de ferramentas, sem exemplos visuais que eu pudesse abrir. Behance, Dribbble, Pinterest, Lemon8 e Reddit estão bloqueados na rede deste ambiente. O que vem da web está na seção 3, marcado como **[Lido, não visto]**.
- **Limitação honesta:** não achei carrossel viral **de open bar ou bar de eventos brasileiro** em photo mode. Os perfis de bar que já pesquisamos (@randbartender, @ggdrinks, @drinkeros etc.) quase só postam vídeo. Por isso as melhores referências de **estilo** são de revistas e marcas de casamento e bebida (The Cut/New York Magazine, Hello May, Zola, theSkimm, Jules), e uma da Netflix Brasil. Isso serve: o pedido é sobre o design, não o nicho.
- **Números:** todos foram **[Verificado na página]** em 01/12/2026. "Salvamentos" é o `collectCount`. A taxa de salvamento é salvamentos ÷ visualizações.
- **Imagens para o Editor:** as telas baixadas estão em `projetos/open-bar-drinks/pesquisa/radar-2026-12-02-carrosseis/videos/<referência>/`, com `sheet.jpg` mostrando o carrossel inteiro numa folha só. O `.gitignore` deixa as imagens fora do GitHub: são material de terceiros, só para estudo.

---

## 1. Referências que funcionam SEM foto (prioridade)

### R1. The Cut: "My Roommate Made a 30-Part TikTok Series Dragging Me" (degradê com grão + recorte)
- **Link:** https://www.tiktok.com/@thecut/video/7701443724705811725
- **Números [Verificado na página]:** 97.400 visualizações · 5.501 curtidas · 34 comentários · 93 compartilhamentos · **873 salvamentos (0,90%)** · 27/10/2026 · 5 telas
- **Proporção:** 1080 x 1440 (3:4)
- **Fundo:** degradê vertical de lavanda (#AEACEB no topo) para azul-violeta elétrico (#504CD5 no meio, #2422B4 embaixo), com **grão de filme fino por cima**, como papel impresso. Nas telas internas o degradê vira **radial**: um círculo central lavanda (#7977DA) com borda clara quase branca (#F2F0F1), como uma luz de ring light vista de frente. Nenhuma foto de pessoa.
- **Tipografia:** o título da capa é uma **serifada de alto contraste, fina (Light)**, branca, com caixa alta e baixa e entrelinha apertada, ocupando cerca de 30% da altura (3 linhas). A linha fina vem em serifada Regular (cerca de 1/3 do tamanho do título). O crédito "As Told To…" é uma sem serifa pequena e espaçada. Nas internas, o corpo é serifado branco de 9 a 12 linhas, centralizado no círculo, com **destaques em sem serifa Bold** no meio da frase.
- **Elementos gráficos:** na capa, dois objetos **recortados com contorno branco grosso** (adesivo/sticker): um ring light e um post-it amarelo-limão com texto manuscrito "I'm moving OUT!", levemente girado (cerca de 10°). Logo "THE CUT" pequeno no rodapé esquerdo.
- **Como a capa prende:** frase entre aspas em primeira pessoa, com número concreto ("30-Part") e conflito.
- **Como termina:** a última tela é uma **citação grande** em serifada Light (cerca de 2x o corpo), com crédito em versalete.
- **O que levar para a WH:** degradê com grão + objeto "adesivo" recortado + serifada fina. O recorte pode ser **ilustração vetorial** (taça, coqueteleira, prancheta) com contorno branco. Não precisa de foto.

### R2. The Cut: "'My Husband Has No Friends'" (cor chapada + citação + realce em negrito)
- **Link:** https://www.tiktok.com/@nymag/video/7686503899028671758 (publicado pela @nymag)
- **Números [Verificado na página]:** 88.200 visualizações · 1.601 curtidas · 168 comentários · **307 compartilhamentos** · **515 salvamentos (0,58%)** · 17/09/2026 · 8 telas
- **Proporção:** 1080 x 1440 (3:4)
- **Capa:** **ilustração chapada** (pessoas numa festa, cores fortes, sem degradê) com o título por cima em **serifada condensada Bold** branca, entre aspas, 2 linhas. Depois vêm a linha fina em serifada e o crédito em versalete.
- **Telas internas:** **vermelho chapado #B5212D** de ponta a ponta, sem textura. Uma citação por tela: serifada Regular branca, centralizada, de 6 a 7 linhas, corpo grande (cerca de 50 px numa tela de 1080). **Trechos-chave em sem serifa Bold branca** no meio da frase (ex.: "I was gone for, like, six hours"). Abaixo vem a assinatura "—Maria," em sem serifa Bold, com a descrição em sem serifa Light. Logo "C" num círculo preto, centralizado no rodapé.
- **Quanto texto:** 40 a 70 palavras por tela, mas a mistura serifada + negrito faz o olho ler só os negritos.
- **Como termina:** tela vermelha só com "Read … full report at the link in our bio" em sem serifa pequena.
- **O que levar para a WH:** fundo chapado de **uma cor forte só**, a pergunta em serifada grande e a **resposta curta com a palavra-chave em negrito sem serifa**. É o oposto do visual "template de Canva" (sem caixas, sem ícones genéricos, sem cantinhos arredondados).

### R3. Hello May: "Does the best man speech need a rewrite?" (checklist editorial monocromático)
- **Link:** https://www.tiktok.com/@hellomaymagazine/video/7496487583816404242
- **Números [Verificado na página]:** 968 visualizações · 23 curtidas · 0 comentários · 1 compartilhamento · 3 salvamentos · 23/04/2025 · 10 telas
- **Atenção:** **NÃO viralizou** (o perfil tem mediana de 748 visualizações). Entra só porque é o exemplo mais limpo que achei de **checklist de casamento feito só com tipografia** e tem exatamente a estrutura do nosso conteúdo. Use como referência de estrutura, não como prova de desempenho.
- **Proporção:** 2160 x 3840 (9:16, pensado para tela cheia no TikTok)
- **Paleta:** fundo bege-areia **#DCD4C7**, todo o texto num **verde-oliva escuro** (cerca de #6B6B45, estimado). Duas cores só.
- **Tipografia:** serifada de texto (estilo livro) em **tudo**. Título da capa em Semibold, de 3 a 4 linhas e grande. Corpo em Regular. "Do:" e "Don't:" em Bold como rótulo. **Paginação "4 / 10"** no topo em sem serifa condensada pequena. Selo "HELP DESK" no topo da capa.
- **Ritmo:** capa com a pergunta → 2 telas de contexto → 1 item por tela → tela final.
- **Como termina:** ícone de **marcador (bookmark)** + "Save me for later or share me with your mates" + logo. O pedido de salvar está **no design**, não só na legenda.

### R4. Zola: "take it off notes app" (print do app Notas)
- **Link:** https://www.tiktok.com/@zola/video/7364231822299057454
- **Números [Verificado na página]:** 11.800 visualizações · 471 curtidas · 9 comentários · **111 compartilhamentos** · 23 salvamentos · 02/05/2024 · 7 telas. A mediana do perfil é cerca de 1.800 visualizações, então rendeu **cerca de 6,5x o normal do perfil**.
- **Proporção:** 1242 x 887 a 1242 x 1011 (telas largas, prints de iPhone recortados)
- **Visual:** cópia fiel do **app Notas do iPhone em modo escuro**: fundo preto, barra de status (hora, bateria), "< All iCloud" e ícones em **amarelo-âmbar da Apple**. O título da nota vem em sem serifa Bold branca ("Guest list", "Registry dog", "Photography ideas") e o corpo em Regular cinza-claro com tracinhos, até o cursor piscando.
- **Por que funciona:** parece algo pessoal, não propaganda ("cara de nota da noiva"). Texto mínimo (1 a 4 linhas por tela) e humor pelo vazio (nota "Forks" com uma palavra só).

### R5. Jules: "If you had to pick ONE which would you drink?" (ficha técnica em cor pastel)
- **Link:** https://www.tiktok.com/@join_jules/video/7636511378982964494
- **Números [Verificado na página]:** 32.000 visualizações · 951 curtidas · 5 comentários · 149 compartilhamentos · **883 salvamentos (2,76%, a maior taxa de salvamento desta pesquisa)** · 05/05/2026 · 7 telas. A mediana do perfil é cerca de 4.800, então rendeu cerca de 6,7x.
- **Proporção:** 1080 x 1350 (4:5)
- **Visual:** cada tela tem **uma cor pastel chapada diferente**: #BAA95B (oliva-mostarda), #EFF8B7 (limão-claro), #FFD0B2 (pêssego), e também amarelo, creme e rosa. O drink fica no centro, recortado. Ao redor, os ingredientes vêm ligados ao copo por **linhas curvas finas desenhadas à mão** (como um infográfico de rótulo).
- **Tipografia:** tudo em **verde-garrafa escuro** (cerca de #1F4A35, estimado). Título em **serifada itálica Bold caixa alta** ("CLASSIC MARGARITA"), subtítulo em serifada itálica com piada ("please I'm begging you"), nome do ingrediente em serifada itálica Semibold e medida em serifada itálica pequena.
- **Aviso:** o drink aqui é **foto recortada**. Para a WH sem fotos, o mesmo layout funciona com **ilustração** de copo ou ícone de linha no centro. O que dá o resultado é o **sistema** (cor por tela + linhas curvas + serifada itálica), não a foto.

### R6. theSkimm: "When To Watch All of Your Favorite Sports During the 2026 Winter Olympics" (tabela útil)
- **Link:** https://www.tiktok.com/@theskimm/video/7603481935276428575
- **Números [Verificado na página]:** 166.500 visualizações · 2.074 curtidas · 4 comentários · 395 compartilhamentos · **1.236 salvamentos (0,74%)** · 05/02/2026 · 12 telas
- **Visual:** fundo verde-limão claro **#D8ECA4** com um "cartão" branco de cantos arredondados e contorno preto fino, como uma folha de agenda. Dentro há uma tabela em sem serifa preta (Data | Prova | Onde assistir), pura utilidade e muito texto.
- **O que ensina:** **material de consulta é salvo** mesmo sem nenhum charme visual. Confirma a escolha do Copywriter pelo checklist. Para a WH, tiro só a ideia do **cartão/ficha dentro da tela**, não a densidade de texto.

---

## 2. Referências com foto (só para tipografia e estrutura, sem usar a foto)

### R7. The Cut: "The Shane Gillis Experience" (texto editorial em fundo escuro)
- **Link:** https://www.tiktok.com/@thecut/video/7711876670050864397
- **Números [Verificado na página]:** **379.400 visualizações** · 21.200 curtidas · 407 comentários · **1.433 compartilhamentos** · **1.742 salvamentos (0,46%)** · 24/11/2026 · 5 telas
- **Só a capa tem foto.** As 4 telas internas são **fundo berinjela quase preto #2D2230**, texto branco em serifada Regular **alinhado à esquerda** (11 a 14 linhas, cerca de 38 px), com **trechos em sem serifa Bold** e a marca "THE CUT" pequena no topo. A tela final é uma citação grande em serifada Light, centralizada.
- **Para a WH:** prova que **telas internas só de texto, em fundo escuro**, seguram leitura até o fim num carrossel com 379 mil visualizações.

### R8. New York Magazine: "The Fake Cartier and the Fake Rockefeller" (página de revista branca)
- **Link:** https://www.tiktok.com/@nymag/video/7621678904046013709
- **Números [Verificado na página]:** 254.700 visualizações · 6.779 curtidas · 87 comentários · 490 compartilhamentos · **1.235 salvamentos (0,48%)** · 26/03/2026 · 12 telas
- **Visual:** a maioria das telas é **fundo branco** com serifada preta alinhada à esquerda e **frases-chave em sem serifa Bold**. O logo "New York" fica pequeno no rodapé. A capa tem título em **serifada condensada Extra Bold** branca sobre foto.
- **Para a WH:** o mesmo sistema da R7 em versão clara.

### R9. Netflix Brasil: "Dê uma de detetive Patrick Jane e arrase no ENEM" (imitação de documento)
- **Link:** https://www.tiktok.com/@netflixbrasil/video/7705877713373941012
- **Números [Verificado na página]:** 227.300 visualizações · 13.500 curtidas · 141 comentários · **1.621 compartilhamentos** · 424 salvamentos · 08/11/2026 · 1 tela
- **Visual:** imita uma **folha de prova do ENEM**: papel cinza-claro com leve sombra de digitalização, "QUESTÃO-143" em sem serifa Bold, enunciado em sem serifa Regular, alternativas A–E com letras em círculos pretos e uma alternativa "riscada" à caneta. A foto é a imagem da série, mas o **formato** (documento conhecido) é que faz rir e compartilhar.
- **Para a WH:** o checklist pode imitar um **documento que todo noivo conhece**: orçamento, contrato ou comanda de bar. Isso dá a direção C.

**Vistas e descartadas** (dependem 100% de foto ou não têm relação com o nosso caso): The Knot "things we do to fill our cup" (7,7 mi visualizações, mas é **anúncio pago**, `isAd: true`), Cosmopolitan "A Night of Historic Firsts", theSkimm "the future isn't female", Bon Appétit "Where to Eat in NYC", Nubank "o primeiro da minha linhagem" e "Conta NuPet", Zola "We encourage messy" (meme com foto de celebridade). Do Nubank vale só um detalhe: **etiqueta fixa no topo** ("O PRIMEIRO DA MINHA LINHAGEM") repetida em todas as telas, como assinatura da série.

---

## 3. O que li na web [Lido, não visto]

Nenhum dos artigos trouxe exemplo visual de marca de bebida ou evento que eu pudesse abrir. São blogs de ferramentas, então trate como direção geral, não como dado.
- Carrossel educativo com **uma ideia por tela** e **capa como gancho / última tela como chamada para ação** é o padrão recomendado. Comprimento ideal citado: 7 a 10 telas (dev.to, guia 2026: https://dev.to/fermainpariz/how-to-create-instagram-carousel-posts-that-get-saved-and-shared-2026-guide-1jjm ; Metricool: https://metricool.com/instagram-carousels/).
- **Manter o mesmo layout em todas as telas**: texto que muda de lugar a cada tela passa amadorismo (mesmos guias).
- "Photo dump" e "mito x verdade" aparecem como formatos fortes (Sked Social: https://skedsocial.com/blog/creative-ways-to-use-instagram-carousels-in-2025). O "photo dump" fica fora desta vez, porque não teremos fotos.
- Autenticidade pesando mais que acabamento (ContentStudio: https://contentstudio.io/blog/instagram-trends). Isso combina com a R4 (print de notas).

---

## 4. Padrões que se repetem nos carrosséis vistos

1. **Duas famílias de fonte, com papel fixo:** serifada para a voz (título, citação, pergunta) e sem serifa Bold para o destaque (palavra-chave, rótulo, número). Apareceu em R1, R2, R7 e R8, que somam mais de 800 mil visualizações.
2. **Uma cor de fundo forte por carrossel** (vermelho chapado, degradê violeta, bege, berinjela) **ou uma cor por tela** (R5). Nunca 4 cores disputando a mesma tela.
3. **Sem caixas, sombras, ícones de banco ou molduras arredondadas.** O "ar de revista" vem do espaço vazio: o texto ocupa só 40 a 60% da tela.
4. **Marca discreta:** logo pequeno sempre no mesmo canto. Nada de @ gigante.
5. **Destaque dentro da frase** (negrito no meio do texto) em vez de título + parágrafo separados.
6. **Fim com pedido de salvar ou compartilhar desenhado na tela** (R3) ou com uma citação de impacto (R1, R7).
7. **Formato:** os de revista usam **3:4 (1080 x 1440)**, que no Instagram de 2026 ocupa mais tela que o 4:5. Os de marca usam 4:5 (1080 x 1350). **Recomendo 1080 x 1350 (4:5)**, mantendo toda a informação dentro de uma área segura central para não cortar em nenhuma das duas proporções.

---

## 5. Três direções para o carrossel da WH (só tipografia, cor, textura e gráfico)

Valem para as três: 9 telas (capa + 7 perguntas + fechamento), 1080 x 1350 px, margem lateral de 96 px, área segura de 1080 x 1200 centralizada. A advertência "Beba com moderação. Venda proibida para menores de 18 anos." vai em 22 px nas telas que mostram drink ou ilustração de drink. "@whdrinks" vai em 26 px, sempre no mesmo canto. **Nenhuma precisa de foto.** Quando houver fotos reais do Henrique (degustação, bar montado), elas rendem mais que qualquer ilustração, e a direção A é a que melhor as recebe no futuro.

### Direção A: "Revista à meia-luz" (inspirada em R2 + R7 + R1)
Sensação de bar premium à noite, como uma matéria de revista.
- **Fontes (Google Fonts):** títulos e perguntas em **Playfair Display** (Regular e Italic; Black só para o número). Destaques e rótulos em **Inter Tight** Bold / SemiBold.
- **Cores:** fundo **#1E1A1F** (berinjela quase preta), texto **#F4EFE6** (marfim), destaque **#E8B04B** (âmbar/whisky), segundo destaque **#B5212D** (vermelho bitter), usado em **uma** tela só (a 7, da degustação). Grão de filme por cima de tudo: ruído monocromático com 6 a 8% de opacidade, modo "overlay".
- **Capa:** fundo escuro com um **degradê radial âmbar** saindo do canto inferior direito (#E8B04B com 35% de opacidade para 0%), como a luz de um balcão. No topo, a etiqueta "GUIA DO ORÇAMENTO" em Inter Tight Bold, 24 px, caixa alta, espaçamento +12%, cor âmbar. Título em Playfair Display Regular, **104 px**, entrelinha 0,95, alinhado à esquerda, 5 linhas: "7 perguntas pra fazer *antes* de contratar o open bar do teu evento". O "*antes*" fica em Playfair Italic, cor âmbar. Embaixo, "A última é a que quase ninguém faz." em Inter Tight Regular 34 px, marfim com 70% de opacidade. No canto inferior direito, um **selo circular girando o texto** "SALVA PRA USAR NO ORÇAMENTO •" (220 px de diâmetro, contorno âmbar de 2 px).
- **Telas internas:** no topo à esquerda, o número "01" em **Playfair Display Black 280 px**, só contorno âmbar (texto vazado, 2 px), sangrando 30% para fora da margem. Embaixo, a pergunta em Playfair Display Regular **64 px**, marfim, até 4 linhas. Depois, a resposta em Inter Tight Regular **36 px**, **máximo 30 palavras**, com 3 a 6 palavras-chave em Inter Tight Bold âmbar (ex.: "**pede tudo por escrito**"). Uma **linha fina horizontal** âmbar de 1 px separa pergunta e resposta. Paginação "02/09" no canto superior direito, Inter Tight 22 px.
- **Tela da degustação (pergunta 7):** inverte as cores: fundo vermelho bitter #B5212D chapado, texto marfim. O destaque é "Degustação incluída nos pacotes" e "avulsa R$100 até 4 pessoas, descontada se fechar", em Inter Tight Bold.
- **Fechamento:** fundo escuro, ícone de marcador (bookmark) desenhado em linha âmbar de 4 px, 120 px. Abaixo, "Manda pra quem vai casar." em Playfair Italic 72 px e o CTA "Comenta DEGUSTAÇÃO que eu te chamo no direct" em Inter Tight Bold 36 px.
- **Gráfico opcional (sem foto):** uma taça coupé desenhada em **traço contínuo** (linha única, 3 px, âmbar), pequena (cerca de 180 px), no canto da capa e do fechamento. Pode ser feita em SVG.

### Direção B: "Ficha de bar em cores" (inspirada em R5 + R3)
Mais alegre e cítrico, como um cardápio de drinks impresso. É a que mais tende a gerar salvamento (padrão da R5).
- **Fontes:** títulos em **Fraunces** (Italic, peso 700, eixo "SOFT" no máximo, se disponível). Texto em **Fraunces** Regular, tamanho óptico 14. Rótulos e números em **DM Mono** Medium, que dá a cara de comanda ou ficha.
- **Cores (uma por tela, sempre com o texto em #1F3D2B, verde-garrafa):**
  capa #F3E9D2 (creme) · 01 #EFF8B7 (limão-claro) · 02 #FFD0B2 (pêssego) · 03 #D9E8C4 (sálvia) · 04 #FBE3A1 (amarelo-manteiga) · 05 #F7C9C4 (rosa-toranja) · 06 #CFE3E0 (água-tônica) · 07 #E8B04B (âmbar, a tela de destaque) · fechamento #1F3D2B com texto #F3E9D2.
- **Capa:** fundo creme. No centro, **ilustração vetorial** de um copo baixo com fatia de limão (traço #1F3D2B de 4 px e preenchimento de uma cor chapada, sem sombra). Ao redor do copo saem **4 linhas curvas finas** (2 px, traço à mão) que apontam para palavras-isca: "bartenders?", "gelo?", "quanto tempo?", "dá pra provar?", em Fraunces Italic 34 px. Título no topo, centralizado: "7 PERGUNTAS ANTES DE CONTRATAR O OPEN BAR" em Fraunces Italic Bold, caixa alta, **78 px**, 3 linhas. Subtítulo "(a última quase ninguém faz)" em Fraunces Italic 32 px.
- **Telas internas:** no topo, "PERGUNTA 01/07" em DM Mono 24 px, espaçado. Pergunta em Fraunces Italic Bold **66 px**, centralizada, 2 a 3 linhas. No meio, **um ícone de linha** grande (220 px, traço 4 px, #1F3D2B) que muda por tela: prancheta, bartender/coqueteleira, relógio, cubo de gelo, folha de hortelã, copo, colher bailarina. Em volta do ícone, 2 a 3 **rótulos ligados por linhas curvas** com os itens da resposta (ex.: "insumos", "copos", "montagem") em Fraunces Italic 30 px. No pé, uma frase-resumo em Fraunces Regular 34 px, no máximo 18 palavras.
- **Fechamento:** fundo verde-garrafa, "Salva este post e leva pro orçamento." em Fraunces Italic Bold 70 px creme, CTA "Comenta DEGUSTAÇÃO" em DM Mono 30 px, ícone de marcador de 100 px.
- **Observação:** os ícones devem ser **desenhados de propósito para a WH** (mesmo traço, mesmo peso). Ícone de banco misturado é justamente o que dá "cara de Canva".

### Direção C: "Orçamento / comanda" (inspirada em R9 + R4 + R6)
O carrossel imita um **documento real de evento**, uma comanda/ficha de orçamento de bar, e cada pergunta vira um item a marcar. É diferente de tudo no nicho e muito compartilhável ("manda pro noivo").
- **Fontes:** **IBM Plex Mono** (Regular, Medium, Bold) para todo o "documento". **Caveat** (Google Fonts, manuscrita) para as anotações à caneta. **Instrument Serif** para o título da capa.
- **Cores:** fundo da tela **#2B2A28** (mesa escura). "Papel" **#F6F1E7** com textura de papel (ruído de 4% + leve vinheta). Tinta #1C1C1C. Caneta **#2346C8** (azul de caneta esferográfica). Marca-texto **#F4E04D** (amarelo, 60% de opacidade, modo multiply).
- **Capa:** uma folha/comanda em pé ocupa 85% da tela, girada **-2°**, com sombra suave (0 20 40 de desfoque, preto a 35%) e **borda superior picotada** (serrilhado em SVG). No cabeçalho da folha: "WH DRINKS · FICHA DE ORÇAMENTO · Nº 007" em Plex Mono Medium 24 px. Título em Instrument Serif **96 px**: "7 perguntas pra fazer antes de fechar o open bar". Embaixo, **7 caixinhas vazias** "[ ]" em Plex Mono com as perguntas em versão curta (22 px). Anotação em Caveat 44 px azul, circulando a última: "← essa ninguém faz!".
- **Telas internas:** a mesma folha, com zoom num item. No topo, "ITEM 01 / 07" em Plex Mono Bold 26 px. A pergunta em Plex Mono Bold **52 px**, alinhada à esquerda, com caixinha "[✓]" desenhada à caneta (Caveat). A resposta em Plex Mono Regular **32 px**, máximo 30 palavras, com **marca-texto amarelo** em 1 ou 2 trechos. Uma anotação à mão por tela, em Caveat 40 px azul, na margem (ex.: "pede por escrito!!", "conta os bartenders"). A linha pontilhada de "total" no rodapé da folha é um detalhe de documento que ninguém mais usa no nicho.
- **Tela 7 (degustação):** a folha recebe um **carimbo** circular vermelho (#B5212D, textura de carimbo falhado) escrito "PROVADO E APROVADO", girado 12°. A resposta traz os fatos da degustação (incluída nos pacotes; avulsa R$100 até 4 pessoas, descontada se fechar).
- **Fechamento:** a folha completa com todas as caixinhas marcadas. Em Caveat azul grande (72 px): "Salva e leva pro próximo orçamento". Embaixo, CTA "Comenta DEGUSTAÇÃO" em Plex Mono Bold.
- **Cuidado:** não use o visual de um documento oficial de terceiro (contrato de outra empresa, nota fiscal). É uma **ficha inventada da própria WH**, sem dados reais de cliente.

---

## 6. Recomendação do Espião

- **Para amanhã (02/12), vá de Direção A (Revista à meia-luz).** É a mais próxima dos carrosséis que comprovadamente seguraram leitura com texto puro (R2, R7: 88 mil a 379 mil visualizações, 515 a 1.742 salvamentos), passa "premium" sem foto e é a mais simples de executar bem.
- **Direção B** é a aposta de salvamento (sistema da R5: 2,76% de salvamento) e combina com o tom leve do "tu".
- **Direção C** é a mais original no nicho. Boa para testar numa segunda versão ou num carrossel de objeções.
- Para o Editor sair da "cara de Canva": nada de caixas com sombra, cantos arredondados, ícones de banco misturados nem mais de 2 fontes. O **número grande** e a **palavra em negrito** fazem o trabalho.

**Fontes das referências (TikTok, números verificados em 01/12/2026):**
- R1 https://www.tiktok.com/@thecut/video/7701443724705811725
- R2 https://www.tiktok.com/@nymag/video/7686503899028671758
- R3 https://www.tiktok.com/@hellomaymagazine/video/7496487583816404242
- R4 https://www.tiktok.com/@zola/video/7364231822299057454
- R5 https://www.tiktok.com/@join_jules/video/7636511378982964494
- R6 https://www.tiktok.com/@theskimm/video/7603481935276428575
- R7 https://www.tiktok.com/@thecut/video/7711876670050864397
- R8 https://www.tiktok.com/@nymag/video/7621678904046013709
- R9 https://www.tiktok.com/@netflixbrasil/video/7705877713373941012
