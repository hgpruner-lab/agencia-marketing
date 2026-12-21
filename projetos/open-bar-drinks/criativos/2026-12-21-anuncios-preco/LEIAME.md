# Anúncios com preço (P01 a P03), 21/12/2026

Projeto: open-bar-drinks (WH Drinks). Copy: `copy/2026-12-21-anuncios-preco.md` (gancho A de cada um). Objetivo: filtrar quem não tem orçamento e levar ao clique em **Enviar mensagem** (WhatsApp).
**Nada foi publicado nem subido.** Os .mp4 ficam fora do git (`**/render/*.mp4`); `trabalho/` também.

| Arquivo | Gancho (0 a 2,7 s) | Preço na tela | Telas seguintes | Duração |
|---|---|---|---|---|
| `render/PRECO-P01.mp4` | QUANTO *CUSTA* UM OPEN BAR? (sobre o flair) | 2,7 s | Tudo incluso: bartenders, bar, destilados, insumos e gelo · +500 eventos em SC / Nota 5,0 no Google | 16,6 s |
| `render/PRECO-P02.mp4` | OPEN BAR COM *TUDO INCLUSO* (drink sendo coado em câmera lenta) | 2,7 s | Lista entrando item a item, cada um sobre a imagem dele: Bartenders (equipe), Bar montado (bar no fim de tarde), Destilados (coqueteleira e garrafas), Insumos (taças com morango), Gelo (cuba de gelo) · Sem fila / Nota 5,0 no Google | 20,0 s |
| `render/PRECO-P03.mp4` | SEU EVENTO É *GRANDE?* (dois bartenders finalizando a fileira de drinks) | 2,7 s | Mais convidados? Montamos a operação sob medida. · Sem fila / +500 eventos em SC | 16,6 s |

Todos: 1080x1920 (9:16), 30 fps, H.264 + AAC, −14 LUFS.
- Cartão de preço: "Open bar a partir de **R$ 2.410** / até 35 pessoas · 5h de open bar" (sempre juntos).
- Depois do cartão, uma etiqueta fixa no topo (y 232) repete "A partir de R$ 2.410 · até 35 pessoas · 5h" até a tela final.
- Tela final (4 s): logo, "Solicite seu *orçamento*", botão com ícone do WhatsApp + (48) 99960-2898, "Toque em Enviar mensagem", a linha do preço e "Beba com moderação".
- "Beba com moderação" fica discreto (28 px) em y 1580 o vídeo todo.
- Zona segura: nada acima de 200 px nem abaixo de 1.670 px. Cada texto fica no mínimo 2 s parado.

## Imagens (todas do acervo da WH, sem banco de imagem nem IA)
- Vídeo: `../2026-12-03-anuncio-motion/brutos/preformatura-medicina.mp4`: flair (10,5–12,95 s, 0,85x), coado (3,65–4,6 s, 0,5x), equipe (4,65–5,95 s, 0,75x), coqueteleira (8,25–9,25 s, 0,6x) e o balcão com a cuba de gelo (6,7–8,1 s, 0,5x, recortado à direita para tirar as convidadas).
- Fotos (Ken Burns): `captacao/acervo-2026-12-09` IMG_7833 (bar no fim de tarde, bartender pequeno), IMG_7788 (gelo com orquídea), IMG_7850 (taças com morango, vista de cima).
- Ficou de fora de propósito: o brinde dos formandos e as convidadas (aparentam menos de 25), a placa "Bem-vindos turma" e o papel de arroz com o brasão da turma (logo de cliente) e as fotos com rosto de convidado ou nome de cliente.
- Som: trilha de festa a 124 bpm (bumbo marcado, palma, chimbal, baixo e acordes; trocada em 21/12 a pedido do Henrique) e efeitos, tudo sintetizado em código (`fonte/audio.py`, trilha `festa`), sem música de terceiros e sem o áudio ambiente do evento.

## Atenção
- Aparecem rótulos de destilados (Absolut, Aperol, Bacardi, Tanqueray) e a geladeira "craft beer" do espaço. A decisão do Henrique em 10/12 foi não desfocar rótulos.
- Os bartenders aparecem de rosto (o mesmo material do anúncio flair já aprovado).
- Ganchos B e C da copy não foram renderizados. Para fazer, é só trocar `lines` do hook em `fonte/comp.html` e rodar `fonte/fazer.sh`.

## Como refazer
`fonte/prep.sh` (extrai os planos e as fotos para `trabalho/`) → `fonte/fazer.sh [P01 P02 P03]` (cues de áudio, render HTML/Playwright em 4 processos, áudio, H.264).
