# Revisão: site de TESTE (WH Drinks)

- **Projeto:** open-bar-drinks
- **Peça:** `projetos/open-bar-drinks/site/` (index.html, privacidade.html, assets/css/site.css, assets/js/site.js, LEIAME.md)
- **Feito por:** Criador de sites (tom ajustado pelo CEO)
- **Revisado em:** 02/12/2026 (arquivo com data de 01/12, conforme pedido)
- **Como testei:** Playwright, 390x844 (celular) e 1440x900 (desktop), página inteira em partes, olhando cada tela. Screenshots em `/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/rev-site/` (`m-00` a `m-14`, `d-00` a `d-15`).

## Veredito: APROVADO (como versão de teste), com as correções abaixo já feitas

## Checklist

| Item | Resultado |
|---|---|
| Briefing | OK. Degustação incluída nos pacotes + cortesia até 4 pessoas para quem quer provar antes de fechar; Sul do Brasil (PR, SC, RS) com base em Florianópolis; os 5 tipos de evento. Nada de "R$100". |
| Fatos inventados | Nenhum. Sem preço, sem número, sem prêmio, sem depoimento. O que não está no briefing está marcado com [CONFIRMAR] (equipe por convidados, drink personalizado, sem álcool, taxa de deslocamento) ou [PREENCHER]. |
| Português | OK, sem erro nem frase truncada. |
| Tom "tu" | Estava misturado ("Peça", "Confirme", "Chame", "Sua data", "Prove/Decida"). Corrigido, ver lista. "Tu chama / tu quer / tu prova" segue o mesmo padrão das copies aprovadas. "Vocês" ficou só onde é plural (casal/empresa) ou na voz do cliente ("Vocês atendem no meu local?"), o que está certo. |
| Advertência de álcool | OK: "Beba com moderação. Venda proibida para menores de 18 anos." no rodapé, legível. |
| "Imagem ilustrativa" | OK nas 6 aparições das 3 imagens (hero, experiência, sem álcool, 3x na galeria). O rodapé também avisa "imagens ilustrativas geradas por IA". |
| Imagens IA | Conferidas a olho: sem rosto identificável, sem rótulo ou marca, garrafas do fundo desfocadas. As 3 carregam do `assets/img/` (1280x720). |
| LGPD | OK para teste: não há formulário, link "Política de privacidade" no rodapé, página com noindex e texto [PREENCHER] descrevendo o que precisa constar. **Bloqueia a publicação real** até o texto da política existir. |
| WhatsApp | OK: os 7 botões/links montam `wa.me/5548999999999` com mensagem pronta. Número FICTÍCIO marcado no `site.js` ([PREENCHER]) e no rodapé ("WhatsApp [PREENCHER]"). O JSON-LD também traz o fictício `+55-48-99999-9999`: trocar junto. |
| noindex | Mantido no index.html e na privacidade.html; `robots.txt` com `Disallow: /`. |
| Layout | Sem rolagem lateral (scrollWidth = largura da tela nos 2 tamanhos), console sem erros, sem texto cortado ou sobreposto. O botão flutuante do WhatsApp cobre por instantes uma linha de texto ao rolar (normal em botão fixo, não bloqueia). |
| Placeholders | Discretos depois do ajuste (ver item 3). Os que ficaram visíveis são necessários: endereço/horário da degustação, CNPJ, WhatsApp, vídeo real, depoimentos, FAQ de pacote e antecedência. |

## Correções que fiz direto (replicar na prévia `site-preview/index.html`)

1. **index.html, linha 7 (meta description):** `Prove antes de fechar:` → `Prova antes de fechar:`
2. **index.html, linha 16 (og:title):** `WH Drinks · Prove antes de fechar o open bar do teu evento` → `WH Drinks · Prova antes de fechar o open bar do teu evento`
3. **site.css, regra `.tag` (linha 26):** selo [CONFIRMAR] ficou discreto (contorno tracejado, sem fundo âmbar). Substituir a regra inteira por:
   `.tag{display:inline-block;font:500 10px/1.4 var(--sans);letter-spacing:.04em;color:rgba(232,176,75,.75);background:transparent;border:1px dashed rgba(232,176,75,.4);padding:0 5px;border-radius:2px;vertical-align:middle}`
4. **index.html, 7 perguntas, item 01:** `Peça tudo por escrito.` → `Pede tudo por escrito.`
5. **index.html, 7 perguntas, item 03:** `Confirme início, fim e como funciona...` → `Confirma início, fim e como funciona...`
6. **index.html, Depoimentos:** os 3 cartões [PREENCHER] viraram 1 cartão só. Trocar os 3 `<figure class="depo-card reveal">...</figure>` por:
   `<figure class="depo-card depo-vazio reveal"><blockquote>Depoimentos reais de clientes entram aqui, com autorização por escrito.</blockquote><figcaption>[PREENCHER: até 3 depoimentos · nome · tipo de evento · cidade]</figcaption></figure>`
   e acrescentar no CSS (depois do `@media (max-width: 900px){.depo-grid...}`):
   `.depo-grid:has(.depo-vazio){grid-template-columns:1fr;max-width:720px}`
   `.depo-vazio{min-height:0;padding:28px 26px;gap:18px}`
   `.depo-vazio blockquote{font-size:18px}`
   `.depo-vazio blockquote::before{font-size:44px;margin-bottom:8px}`
7. **index.html, FAQ "Quanto custa o open bar?":** `Chame no WhatsApp que a gente...` → `Chama no WhatsApp que a gente...`
8. **index.html, FAQ drink personalizado e sem álcool:** o `[CONFIRMAR]` cru no início da resposta foi para o fim, no selo discreto:
   `<p>Sim, o cardápio pode ser personalizado com a história de vocês. <span class="tag">[CONFIRMAR]</span></p>`
   `<p>Sim, drinks sem álcool preparados com o mesmo cuidado. <span class="tag">[CONFIRMAR]</span></p>`
9. **index.html, CTA final:** `Sua data ainda está livre?` → `Tua data ainda está livre?` e `Prove primeiro.<br><em>Decida depois.</em>` → `Prova primeiro.<br><em>Decide depois.</em>`
10. **site.css, `@media (max-width: 640px)`:** `.hero-media img{object-position:74% 50%}` → `.hero-media img{object-position:90% 50%}`. No celular a taça aparecia cortada na borda esquerda; agora fica centralizada atrás do título, com o alecrim e a fumaça visíveis em cima. O texto continua legível.
11. **LEIAME.md:** a seção "Problemas na geração" estava desatualizada (dizia que as fotos não estavam em `assets/img/` e que o site usava `remotas`). Atualizei: fotos locais, `FOTOS='locais'`, imagens conferidas a olho, teste de 02/12 sem erros.

## Pendências (não bloqueiam o teste; bloqueiam a publicação real)

1. Número real do WhatsApp em `site.js` (`WA_NUMERO`), no rodapé e no JSON-LD (`telephone`). Quem: Criador de sites, com o número do Henrique.
2. Texto da política de privacidade (controlador, CNPJ, dados, cookies/pixel, contato). Quem: Dev/Criador de sites, com dados do Henrique.
3. Henrique confirmar os [CONFIRMAR] (equipe por convidados, drink personalizado, sem álcool, taxa de deslocamento) e preencher endereço/horários da degustação, CNPJ, domínio, o que está incluso e a antecedência.
4. Trocar as imagens ilustrativas por fotos reais e colocar depoimentos reais (com autorização por escrito) antes de publicar.
5. Na publicação: tirar o noindex e liberar o `robots.txt` (só com o "aprovado" do Henrique).

## Screenshots para mostrar ao Henrique

- Celular, abertura: `/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/rev-site/m-00.png`
- Celular, degustação cortesia: `/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/rev-site/m-06.png`
- Desktop, abertura: `/tmp/claude-0/-home-user/823f45a7-6db1-5b5e-ba8e-c34e50205b21/scratchpad/rev-site/d-00.png`

**Veredito para o CEO:** APROVADO como site de teste. Fiz 11 correções pequenas (tom "tu", selos discretos, depoimentos num cartão só, enquadramento do hero no celular, LEIAME); replicar os itens 1 a 10 na prévia. Para publicar de verdade ainda faltam WhatsApp real, política de privacidade e os [CONFIRMAR].
