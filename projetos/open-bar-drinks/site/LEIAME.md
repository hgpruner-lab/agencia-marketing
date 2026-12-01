# Site WH Drinks: versão de TESTE (para o Henrique aprovar)

**Projeto:** open-bar-drinks · **Responsável:** Criador de sites · **Data:** 01/12/2026
**Pedido:** "Cria o site da WH Drinks, bem cinematográfico, com imagens, vídeos; faz um teste só para eu analisar e ver se aprovo ou não."
**Status:** teste local. **Nada foi publicado.** O site está com `noindex` e `robots.txt` bloqueando o Google até a aprovação.

## Como abrir
Dê dois cliques em `index.html` (abre no navegador). Para ver só a arte em CSS, sem fotos: `index.html?fotos=nenhuma`.

## O que tem na página (uma página longa)
1. **Abertura em tela cheia**: imagem com zoom lento (efeito câmera), fumaça âmbar animada em canvas, título grande "O drink que o seu convidado *vai lembrar.*", botão **Agendar degustação cortesia** (WhatsApp).
2. Faixa animada: Casamentos · Aniversários · Formaturas · Festas · Corporativos.
3. **A experiência**: bar autoral, bartenders, drinks com a história do casal/da empresa, sem álcool de verdade.
4. **Quem não bebe também brinda** (sem álcool, com imagem).
5. **Tipos de evento** (lista tipográfica grande).
6. **Como funciona**: contato → degustação cortesia (até 4 pessoas) → proposta → evento.
7. **Degustação em destaque**: "Foto bonita não tem gosto." + quadro Cortesia / Até 4 pessoas / No espaço da WH / Nenhum compromisso.
8. **Galeria à meia-luz** (com espaço para vídeo real).
9. **7 perguntas antes de contratar** (resumo do carrossel aprovado; a 7ª em vermelho, como no carrossel).
10. **Depoimentos**: 3 espaços vazios [PREENCHER]. Nenhum depoimento foi inventado.
11. **Atendimento no Sul**: PR · SC (base em Florianópolis) · RS.
12. **FAQ** (8 perguntas). 13. **Chamada final** "Prove primeiro. *Decida depois.*" 14. **Rodapé** com @whdrinks, WhatsApp, política de privacidade e o aviso "Beba com moderação. Venda proibida para menores de 18 anos."
- Botão flutuante de WhatsApp aparece depois da abertura.
- Rolagem com revelações suaves e paralaxe leve. Quem usa "reduzir movimento" no celular vê tudo parado (sem zoom, sem fumaça, sem animação).

## Imagens e vídeo: o que é ilustrativo
| Arquivo esperado em `assets/img/` | O que mostra | Onde aparece | Situação |
|---|---|---|---|
| `hero.jpg` | Taça âmbar com gelo, alecrim defumando, balcão de madeira | Abertura e galeria | **Gerada por IA (ElevenLabs), ilustrativa** |
| `shaker.jpg` | Mãos de bartender com coqueteleira | A experiência e galeria | **Gerada por IA, ilustrativa** |
| `sem-alcool.jpg` | Drink sem álcool rosado com hortelã | Sem álcool e galeria | **Gerada por IA, ilustrativa** |

Toda imagem gerada tem a legenda pequena **"Imagem ilustrativa"** e o rodapé avisa que são geradas por IA. **Trocar todas por fotos reais da WH antes de publicar.**

**Problemas na geração (importante):**
- **Vídeo não foi gerado**: a ElevenLabs respondeu que vídeo exige plano pago. A abertura usa imagem com zoom lento + fumaça animada no lugar do vídeo. Quando houver vídeo real (5 a 8 s, horizontal, sem som), ele entra no lugar da imagem da abertura e no quadro "Vídeo real do evento [PREENCHER]" da galeria.
- **Só 3 das 6 imagens saíram**: o plano grátis da ElevenLabs bateu o limite diário. Faltaram: mesa de evento com luzes, mesa de degustação com 4 taças e close de guarnição. A seção de degustação usa uma arte em CSS (4 taças vistas de cima) no lugar.
- **O download foi bloqueado pela rede desta sessão** (host `elevenlabsusercontent.com`). Por isso os arquivos **não estão** em `assets/img/`. O site está configurado para puxar as URLs geradas (só para o teste) e elas **expiram hoje, 01/12/2026, por volta das 21h UTC (18h de Brasília)**. Depois disso, ou se não carregarem, o site mostra sozinho a arte em CSS (taça, coqueteleira e copo em traço âmbar). Foi essa versão (só arte) que aparece nos screenshots.
- **As imagens geradas não foram conferidas a olho** (o bloqueio impediu de abrir). Antes de mostrar a alguém, confirmar que não há rosto identificável, rótulo ou marca.

**Para usar as 3 imagens geradas:** abrir o projeto na ElevenLabs (flow `RsFRnRLH9W5HgNZyqETg`, em elevenlabs.io → Flows), baixar as 3 imagens, salvar como `hero.jpg`, `shaker.jpg` e `sem-alcool.jpg` em `site/assets/img/` (de preferência convertidas para JPG/WebP com até ~250 KB cada) e trocar no `assets/js/site.js` a linha `var FOTOS = 'remotas';` por `var FOTOS = 'locais';`.

## O que falta ([PREENCHER] / [CONFIRMAR])
| # | Item | Onde |
|---|---|---|
| 1 | **Número real do WhatsApp** (hoje está o fictício 5548999999999) | `assets/js/site.js`, linha `WA_NUMERO` (um lugar só) e o `telephone` dos dados estruturados no `index.html` |
| 2 | Endereço, dias e horários da degustação | Seção Degustação e FAQ |
| 3 | O que está incluso no pacote | FAQ |
| 4 | Antecedência para reservar a data | FAQ |
| 5 | Taxa de deslocamento fora de Floripa [CONFIRMAR] | Seção Sul e FAQ |
| 6 | Opção sem álcool [CONFIRMAR] | A experiência, seção Sem álcool, FAQ |
| 7 | Cardápio personalizado com a história do casal/empresa [CONFIRMAR] | A experiência, FAQ |
| 8 | Tamanho da equipe por nº de convidados [CONFIRMAR] | A experiência |
| 9 | 3 depoimentos reais **com autorização por escrito** (nome, tipo de evento, cidade) | Depoimentos |
| 10 | Fotos e vídeos reais de eventos (com autorização dos clientes) | Abertura, experiência, sem álcool, galeria |
| 11 | Texto da política de privacidade (LGPD) e CNPJ | `privacidade.html` e rodapé |
| 12 | Domínio (ex.: whdrinks.com.br) | `index.html` (canonical, Open Graph, dados estruturados) e `sitemap.xml` |

Preço de pacote **não aparece** em lugar nenhum (não foi informado). O FAQ diz que depende do evento e manda para o WhatsApp.

## Técnico
- HTML + CSS + JS puro, sem biblioteca. Página ~70 KB sem as fotos. Fontes: Playfair Display + Inter Tight (Google Fonts).
- WhatsApp com mensagem pronta: degustação "Oi! Vim pelo site e quero agendar minha degustação cortesia 🍸 (site)" e orçamento "...quero um orçamento de open bar para o meu evento 🥂 (site)". O "(site)" marca a origem para o Analista, no mesmo padrão dos links do Dev.
- Medição: cada clique no WhatsApp envia `clique_whatsapp` (tipo e origem do botão) para o `dataLayer` e dispara `Contact` no Pixel da Meta, se ele existir. **O Dev instala GTM/Pixel; nenhum ID está no código** (precisa de aprovação do Henrique).
- SEO: title e description, headings em ordem, dados estruturados LocalBusiness (Florianópolis, área PR/SC/RS), Open Graph com imagem própria `assets/img/og.jpg` (1200×630, feita em CSS, sem foto), favicon, `sitemap.xml`.
- Acessibilidade: textos alternativos nas imagens, foco visível, link "Pular para o conteúdo", contraste alto, respeito a "reduzir movimento".
- LGPD: o site não tem formulário; o contato é todo pelo WhatsApp. Link para a política de privacidade no rodapé.
- Teste (Playwright, 390×844 e 1440×900): sem rolagem lateral; **console sem erros** no modo arte. No modo `remotas` os únicos erros são as 6 imagens bloqueadas pela rede desta sessão (`elevenlabsusercontent.com`), que no navegador do Henrique devem carregar até expirarem.
- Screenshots: `screenshots/celular-*.png` e `screenshots/desktop-*.png` (13 de cada, uma por seção).

## Como publicar (SÓ depois do "aprovado" do Henrique)
Opção mais simples, grátis, **Netlify Drop**:
1. Entrar em app.netlify.com/drop e arrastar a pasta `site/` inteira (pode deixar a pasta `screenshots/` de fora).
2. O Netlify gera um endereço provisório (ex.: nome-aleatorio.netlify.app) para conferir no celular.
3. Domínio próprio: em "Domain settings", adicionar o domínio e seguir as instruções de DNS (**comprar domínio e mexer no DNS também só com aprovação**).
Alternativas: GitHub Pages (o repositório já existe; publicar a pasta `projetos/open-bar-drinks/site/`) ou Vercel.

**Antes de publicar de verdade:** remover a linha `<meta name="robots" content="noindex, nofollow">` do `index.html`, trocar o `robots.txt` para liberar o Google, preencher domínio, número de WhatsApp e política de privacidade, e trocar as imagens ilustrativas por fotos reais.

## O que o Henrique precisa aprovar
1. A direção visual do site (este teste).
2. As frases: "O drink que o seu convidado vai lembrar.", "Foto bonita não tem gosto.", "Prove primeiro. Decida depois."
3. Os itens [CONFIRMAR] (sem álcool, personalização, equipe, deslocamento).
4. Se usa imagens ilustrativas geradas por IA até ter fotos reais, ou se espera as fotos.
5. Publicação, domínio e instalação de Pixel/GTM (cada um com "aprovado" separado).
