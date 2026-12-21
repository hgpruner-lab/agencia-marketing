# Anúncios de depoimento (D01–D08) e de preço (P01–P03): conjunto "P. Envolvimento"

Projeto: open-bar-drinks (WH Drinks) · Data: 21/12/2026 · Autor: Gestor de tráfego
Conta: Wh Drinks (2131256394126132)

## Status: BLOQUEADO no envio dos vídeos. Nenhum anúncio foi criado.

Nada foi criado, alterado, ativado ou pausado na conta. A campanha, o conjunto e os 9 anúncios atuais estão como estavam.

## Destino (lido na conta em 21/12/2026)

| Item | Valor |
|---|---|
| Campanha | Funil de atendimento · 120249229277180590 · ATIVA · orçamento na campanha R$ 26/dia (não mexido) |
| Conjunto | P. Envolvimento · 120249229277190590 · ATIVO · destino WHATSAPP · otimização CONVERSATIONS |
| Página do Facebook | 1248134078377354 (a mesma dos anúncios atuais) |
| Instagram | 17841469765096002 (o mesmo dos anúncios atuais) |
| Botão dos anúncios atuais | WHATSAPP_MESSAGE ("Enviar mensagem"), link `https://api.whatsapp.com/send`. O número sai do WhatsApp ligado à página, não do criativo |

Referência lida: criativo 1675650873940217 do anúncio "[01.12] Depoimento degustação Aperol" (120250628754450590).

## O que travou

1. `ads_create_upload_url` (envio de arquivo local) respondeu: **"This tool is new and is being gradually rolled out"**. Não está liberado para esta conta (mesmo erro de 09/12).
2. `ads_creative_upload_media` com `LOCAL_FILE` respondeu: **"This client cannot open the file picker needed for local uploads"**. O seletor de arquivo só abre numa conversa com app interativo, não aqui.
3. A única outra forma é `ads_creative_upload_media` por **URL pública direta** do `.mp4`. Os vídeos não estão em lugar público: `**/render/*.mp4` está no `.gitignore` do repositório (que é público), e eles não estão no Drive nem na biblioteca de vídeos da conta (conferi a lista: não há D0x nem PRECO).
4. Não publiquei os vídeos em nenhum lugar por conta própria: os depoimentos mostram clientes reais, e colocar isso num link público antes da revisão é decisão do Henrique.

## Para destravar (escolher uma opção)

- **A) Henrique sobe os 11 vídeos na biblioteca da conta** (Gerenciador de Anúncios → Mídia → Vídeos, ou pelo app do Claude com seletor de arquivo). Com os 11 lá, eu crio os anúncios em minutos usando os IDs.
- **B) Henrique autoriza um link público temporário**: por exemplo, os 11 `.mp4` no Google Drive como "qualquer pessoa com o link" (removo o compartilhamento depois do envio) ou um commit temporário no GitHub. Eu envio por URL, crio os anúncios e o CEO apaga o link/commit depois.

## Arquivos prontos para o envio

| Anúncio | Vídeo | Tamanho | Thumbnail (quadro do gancho, 1,5 s) |
|---|---|---|---|
| DEP-D01 | criativos/2026-12-09-depoimentos/render/D01-anuncio.mp4 | 19,7 MB · 23 s · 1080x1920 | gerado |
| DEP-D02 | .../D02-anuncio.mp4 | 21,1 MB · 25 s | gerado |
| DEP-D03 | .../D03-anuncio.mp4 | 20,3 MB · 24 s | gerado |
| DEP-D04 | .../D04-anuncio.mp4 | 19,5 MB · 23 s | gerado |
| DEP-D05 | .../D05-anuncio.mp4 | 16,6 MB · 20 s | gerado |
| DEP-D06 | .../D06-anuncio.mp4 | 7,8 MB · 10 s | gerado |
| DEP-D07 | .../D07-anuncio.mp4 | 20,9 MB · 25 s | gerado |
| DEP-D08 | .../D08-anuncio.mp4 | 18,5 MB · 22 s | gerado |
| PRECO-P01 | criativos/2026-12-21-anuncios-preco/render/PRECO-P01.mp4 | 13,3 MB · 17 s | gerado |
| PRECO-P02 | .../PRECO-P02.mp4 | 16,7 MB · 20 s | gerado |
| PRECO-P03 | .../PRECO-P03.mp4 | 13,3 MB · 17 s | gerado |

Os thumbnails foram extraídos com ffmpeg no 1,5 s (gancho na tela, ex.: "QUANTO CUSTA UM OPEN BAR?", "Cliente exigente recomenda?"). Estão na pasta temporária da sessão; se a sessão reiniciar, refaço em segundos.

## Como cada anúncio vai ser montado (quando os vídeos subirem)

- Nome: DEP-D01 … DEP-D08, PRECO-P01 … PRECO-P03. Todos criados **PAUSADOS** dentro do conjunto 120249229277190590.
- Página 1248134078377354 + Instagram 17841469765096002.
- Botão WHATSAPP_MESSAGE ("Enviar mensagem"), link `https://api.whatsapp.com/send`.
- Textos: depoimentos com texto principal A e B como opções (o conjunto é de Engajamento, que aceita variações) + título e descrição do arquivo `copy/2026-12-21-anuncios-depoimentos-engajamento.md`; preço com o texto A + título e descrição de `copy/2026-12-21-anuncios-preco.md`.
- Thumbnail: quadro do gancho.

### Atenção: mensagem pré-preenchida do WhatsApp

A ferramenta `ads_create_creative` (a que aceita textos A e B) **não define mensagem de boas-vindas/pré-preenchida no criativo**: usa a saudação padrão da página. Para ter "Eu gostaria de solicitar um orçamento com a WH Drinks." há dois caminhos:
1. Criar o anúncio com criativo inline (`page_welcome_message` dentro do `video_data`). Isso funciona só com **um** texto principal (o A). Ainda não testado nesta conta.
2. Configurar essa frase como mensagem padrão do WhatsApp/da página (no WhatsApp Business ou no Gerenciador, em "Modelo de mensagem"), e aí os anúncios com A e B herdam.

Recomendação: caminho 1 (texto A + mensagem pré-preenchida) e testar o texto B depois, num segundo anúncio, se o Henrique quiser. Se o caminho 1 falhar, aviso e uso o 2.

## Lista de ações propostas

| Entidade | ID | Ação | De → Para | Motivo |
|---|---|---|---|---|
| Vídeos D01–D08, P01–P03 | (a criar) | Subir na biblioteca da conta | fora da conta → na conta | Sem isso não há criativo. Depende da opção A ou B acima |
| Anúncios DEP-D01…D08, PRECO-P01…P03 | (a criar) | Criar no conjunto 120249229277190590 | inexistente → PAUSADO | Pedido do Henrique; ativação só depois da Revisora + "aprovado" |
| Conjunto P. Envolvimento | 120249229277190590 | Nenhuma | sem mudança | Orçamento, público e anúncios atuais não são tocados |

## Pendências que vêm da copy (para o CEO resolver antes de ativar)

- D01, D03, D05, D07: tela final com "Agende sua degustação" x CTA "Solicite seu orçamento" (conferir se os `-anuncio.mp4` de 21/12 já corrigiram).
- D02: confirmar se a liberação vale para anúncio pago. D06: ok para Stories/Reels. D04: marca de terceiro na fala.
- Parquinho ao fundo em vários depoimentos: risco de reprovação em anúncio de bebida alcoólica.

## Resumo para o CEO

Nenhum dos 11 anúncios foi criado: a Meta não deixa subir arquivo local nesta conta e nesta conversa (as duas ferramentas de envio recusaram), e os vídeos não têm link público. Está tudo pronto (destino, página, Instagram, botão, textos, thumbnails). Assim que o Henrique subir os 11 vídeos na conta ou liberar um link temporário, eu crio os 11 pausados na mesma hora.
