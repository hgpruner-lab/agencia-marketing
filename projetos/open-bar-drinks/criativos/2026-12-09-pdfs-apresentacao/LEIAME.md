# PDFs de apresentação: formaturas e parceiros (WH Drinks)

**Projeto:** open-bar-drinks · **Responsável:** Designer · **Feito em:** 09/12/2026
**Texto:** roteiros do Parcerias (`../../parcerias/2026-12-09-empresas-de-formatura/proposta.md` e `proposta-parceiros.md`, seção 4), enxugados. Nada foi enviado a ninguém.

## O que é cada arquivo

| Arquivo | O que é | Páginas | Tamanho |
|---|---|---|---|
| `WH-Drinks-Formaturas.pdf` | Para empresas de formatura. **Versão para enviar.** | 8 | 2,2 MB |
| `WH-Drinks-Parceiros.pdf` | Para organizadoras, centros e casas de evento, cerimonialistas. **Versão para enviar.** | 9 | 2,4 MB |
| `WH-Drinks-Formaturas-1-pagina.png` (e `.pdf`) | Resumo das formaturas em 1 imagem (1080x1350), para colar no direct ou no WhatsApp | 1 | 1,0 MB |
| `trabalho/…-TRABALHO.pdf` | Os mesmos dois PDFs com os espaços de "foto a inserir" e as notas do que o Henrique ainda define. **Não enviar.** | 9 e 9 | 2,2 MB cada |
| `paginas/` | Cada página em JPG e as 4 pranchas (`prancha-*.jpg`) | | |
| `fonte/` | HTML/CSS, fotos tratadas, fontes e `build.js` | | |

Formato: 16:9 (1920x1080), texto grande, lê bem no celular deitado e no computador. Identidade "Revista à meia-luz" (fundo #1E1A1F, âmbar #E8B04B, Playfair Display + Inter Tight), logo oficial.

## O que o Henrique faz

1. Olha as pranchas em `paginas/prancha-formaturas.jpg` e `paginas/prancha-parceiros.jpg`.
2. Passa o **número do WhatsApp comercial**. Hoje o botão da última página abre o Instagram (@whdrinks) e o texto diz "responda a mensagem em que esta apresentação chegou". Com o número, o botão vira "Chama no WhatsApp" com link `wa.me` e mensagem pronta.
3. Aprovado, é só mandar o PDF pelo WhatsApp ou por e-mail (anexo comum, abre em qualquer celular).

## Como as páginas pendentes foram resolvidas na versão para enviar

- **Valores, tabela e comissão:** não aparecem. As páginas de parceria dizem "valores e condições a gente apresenta na conversa" e "o retorno da parceria a gente combina com você, caso a caso".
- **Capacidade (Henrique, 09/12):** entraram "2 módulos de bar próprios + módulos extras conforme o evento", "bartenders com mais de 10 anos de experiência", "espaço próprio de degustação" e "já servimos um evento corporativo do Sebrae" (só texto, sem logo, sem número de pessoas). Não há número de capacidade máxima.
- **Degustação:** sem "cortesia", "sem compromisso" nem "até 4 pessoas". Formato para comissão de formatura: "a gente combina na conversa".
- **Fotos que não existem:** a versão para enviar usa layout tipográfico. A versão de trabalho mostra onde cada foto entra.

## O que entra quando o Henrique responder

| # | O que falta | Onde entra |
|---|---|---|
| 1 | Número do WhatsApp comercial (e e-mail, se houver) | Última página dos dois PDFs e a versão de 1 página. Preencher em `fonte/config.js` e rodar o build |
| 2 | Quadro do vídeo do evento do Sebrae | Formaturas pág. 4 e Parceiros pág. 6 (espaço já preparado na versão de trabalho) |
| 3 | Qual modelo de parceria oferecer primeiro, tabela, condição de parceiro e comissão | Formaturas pág. 7, Parceiros pág. 8 |
| 4 | Formato da degustação para comissão de formatura (pessoas, custo, quem é de fora de Florianópolis) | Formaturas pág. 5 |
| 5 | **Confirmar que a WH entrega vídeo e fotos do bar para a empresa** (quem grava, prazo, autorização de imagem) e onde o vídeo fica, para entrar link ou QR code | Formaturas pág. 6 e item 4 da versão de 1 página. Se ele não quiser prometer isso, a página sai |
| 6 | Autorização das clientes do depoimento (fala; e imagem, se quiser o quadro delas) | Parceiros pág. 7. Sem autorização, a página sai |
| 7 | Passo a passo real da operação e horários | Parceiros pág. 6 (os 5 passos estão genéricos) |
| 8 | Lista final de drinks do cardápio padrão | Parceiros pág. 5 |
| 9 | Se a WH já fez congresso/convenção e casamento grande (e foto) | Parceiros pág. 3 (hoje os dois blocos estão sem foto) |
| 10 | Uso do quadro do brinde da turma (aparecem rostos e parte do nome da universidade) | Opção para Formaturas pág. 2. Não usei |
| 11 | Números e clientes de formatura que podem ser citados | Página opcional "Quem já brindou com a WH" (só existe na versão de trabalho) |

## Imagens usadas (só material real do projeto)

Todas são quadros dos vídeos reais, com tratamento de cor para a identidade:
- `flair.jpg`, `flair2.jpg`, `team.jpg`, `wide.jpg`, `strain.jpg`, `pour.jpg`, `rice.jpg`: pré-formatura de Medicina (`../2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4`). Os recortes deixam de fora os rótulos das garrafas do balcão; em `flair2.jpg` o rótulo da garrafa no ar foi desfocado.
- `aperol.jpg`: confraternização de empresa (`../2026-12-09-depoimentos/brutos/IMG_2431.MOV`), recorte só do drink na mão, sem rosto.
- Não usei as imagens de `site/assets/img/` (são geradas por IA), nem banco de imagens, nem o quadro do brinde, nem o rosto das clientes do depoimento.
- Cardápio personalizado: não há exportação dos cardápios na pasta do projeto, e o link do Canva não abriu. Ficou como item de texto; na versão de trabalho há o espaço para a foto do cardápio impresso.

Depoimento (Parceiros pág. 7): frases literais das transcrições `../2026-12-09-depoimentos/transcricoes/IMG_2429.md` e `IMG_2431.md`, sem nome das clientes nem da empresa. A segunda frase tem um corte marcado com (…).

## Fotos que mais fazem falta

1. Salão cheio com mais de um bar (o quadro do Sebrae resolve).
2. Espaço de degustação com a mesa posta.
3. Equipe uniformizada com o bar montado, antes da abertura.
4. Cardápio impresso personalizado na mesa ou no balcão.
5. Drinks prontos em close, em fileira, com boa luz.
6. Casamento ou congresso, se já houver.

## Para gerar de novo

```
cd fonte
# 1) edite config.js (WhatsApp) ou os HTML
# 2) troque/adicione fotos em fonte/img/
NODE_PATH=/opt/node22/lib/node_modules node build.js            # tudo
NODE_PATH=/opt/node22/lib/node_modules node build.js parceiros  # só um
```
O build confere fontes e imagens, salva os PDFs (enviar e trabalho), os JPG de cada página e as pranchas. Elementos com classe `t` só aparecem na versão de trabalho; com classe `e`, só na versão para enviar.
