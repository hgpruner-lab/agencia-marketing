# Revisão: 5 depoimentos de clientes (Reels orgânicos), 09/12/2026

Projeto: open-bar-drinks (WH Drinks) · Revisora
Peças: `criativos/2026-12-09-depoimentos/render/D01.mp4` … `D05.mp4` + `D0x-ganchoB.mp4` + `D0x-capa.png`
Fontes conferidas: `briefing.md`, `aprendizados.md`, `LEIAME.md`, `transcricoes/IMG_2429/2430/2431.md`, `fonte-motion/specs.py` (texto exato das legendas).
Método: quadros com ffmpeg a cada 0,5 s nos 4 primeiros segundos e a cada 1,5 s no resto, nas 10 versões; quadros a cada 0,1–0,25 s nos pontos críticos (D04 de 1,5 a 3,75 s; transições do D05; entrada do "Beba com moderação"); capas; ffprobe; ebur128/volumedetect.

## Veredito geral: 🔧 AJUSTAR (nenhum vídeo precisa ser refeito; são correções de render + 2 decisões do Henrique)

| Vídeo | Orgânico (Instagram) | Pode virar anúncio? | Veredito |
|---|---|---|---|
| D01 "Será que vai dar certo?" | Sim, após os ajustes gerais | Só com tratamento (parquinho + idade) | 🔧 AJUSTAR |
| D02 "Por que elas trocaram de bar?" | Só se o Henrique aceitar a comparação; corrigir capa e ambiguidade | **Não** (comparativo) | 🔧 AJUSTAR (anúncio: NÃO USAR) |
| D03 "Cliente exigente recomenda?" | Sim, após os ajustes gerais (usar gancho A) | Só com tratamento (parquinho + idade) | 🔧 AJUSTAR |
| D04 "Ela fez o próprio drink" | Sim, após corrigir o título sobre o rosto | **Não** como está (marca Aperol + expectativa) | 🔧 AJUSTAR |
| D05 "O único defeito da festa" | Sim, após os ajustes gerais (o mais animado) | Só com tratamento (parquinho + idade) | 🔧 AJUSTAR |

## O que está OK (conferido)

- **Formato:** todos 1080x1920 (9:16), 30 fps, H.264 + AAC 48 kHz estéreo. Durações: D01 23,2 s · D02 24,7 s · D03 23,9 s · D04 22,9 s · D05 19,7 s (A e B iguais).
- **Áudio (técnico):** há trilha em todos. Loudness integrado −14,1 a −14,6 LUFS, pico −4,2 a −4,5 dBFS, LRA 3,8–4,7 LU (bom para Reels, sem clipping). A e B têm o mesmo áudio.
- **Gancho:** título em placa escura entra em ~0,4 s e fica legível até ~3,0–3,3 s (≈2,6 s parado, cumpre a regra dos ≥2 s do Henrique). Fala forte logo no corte frio em todos.
- **Legendas x transcrição:** o texto de `specs.py` bate palavra por palavra com as transcrições dos três brutos e com o LEIAME. Falantes conferidos nos quadros (verde-oliva = C1, vermelho = C2) e batem com o que está atribuído.
- **Regras:** sem nome das clientes, da empresa ou de bartender; sem preço; sem "cortesia / sem compromisso / até 4 pessoas"; sem "show"; só "Santa Catarina" (sem PR/RS); "Beba com moderação" em todos os planos e na tela final.
- **Tela final (pedido do Henrique):** D01, D03 e D05 = "Agende sua degustação" + "Link na bio para solicitar orçamento"; D02 e D04 = "Solicite seu orçamento" + "Pelo link na bio". Mais "ou chama no WhatsApp" e "@WHDRINKS · SANTA CATARINA". Logo oficial correto. CTA fica ≥2,5 s na tela.
- **Português:** sem erros de grafia nas legendas, nos títulos nem na tela final. Duas construções vêm da fala e foram mantidas como foram ditas: "A experiência que eles trazem [...] **são** muito boas" (D03) e "**Há** três semanas **atrás**" (D04). Recomendo manter: é depoimento e a legenda tem que bater com o áudio.
- **Cor/cortes:** tone mapping HDR → SDR bom (céu com nuvens, pele natural), vinheta discreta. Transições com desfoque duram ~0,2 s e são suaves. Nenhum corte seco estranho nos quadros.

## Ajustes

### Gerais (os 5 vídeos, as duas variações) — **Editor de vídeo**

1. **Capas com palavra solta da legenda.** Em `D0x-capa.png` aparecem pedaços da legenda: D01 sem legenda (ok), D02 **"caro."**, D03 "pessoa muito", D04 "aqui,", D05 "que tá acabando.". Na grade do perfil isso fica com cara de print. O D02 é o pior: "Por que elas trocaram de bar?" + "caro." dá a entender que **a WH é cara**. Como corrigir: gerar as capas só com título + selo + foto, sem a camada de legenda.
2. **"Beba com moderação" não aparece no início.** Nos primeiros ~0,4 s não tem a frase (ela entra com fade em 0,43 s). Como corrigir: deixar a frase fixa a partir do quadro 0, sem animação de entrada.
3. **"Beba com moderação" pouco legível no celular.** Fica fina, pequena e semitransparente, e some sobre a blusa verde-oliva e o fundo verde. Como corrigir: aumentar ~30% e deixar 100% opaca com sombra leve (ou uma plaquinha escura translúcida), mantendo discreta.
4. **Tela final: rodapé na área da interface do Reels.** "@WHDRINKS · SANTA CATARINA" (~1.535 px) e "Beba com moderação" (~1.620 px) ficam na faixa de baixo onde o Instagram põe o nome do perfil e a legenda do post. Como corrigir: subir o bloco inteiro (logo → CTA → rodapé) ~200 px, para tudo ficar acima de ~1.450 px. Aproveitar e aumentar um pouco "ou chama no WhatsApp" e o @, que estão pequenos para a tela do celular.
5. **Quadro 0 com a placa do título vazia.** De 0 a ~0,4 s aparece só a placa preta sem texto (a animação de entrada). Como o Reels abre direto no vídeo, quem passa rápido vê uma tarja vazia. Como corrigir: o texto do título precisa estar na tela já no quadro 0 (pop de 0,1–0,15 s, ou placa e texto entrando juntos).

### D01 — Editor de vídeo
6. Só os ajustes gerais (1 a 5). Conteúdo aprovado. A fala "vocês iriam estar aqui na hora certa / os drinks iriam ser muito bons" é opinião real da cliente, sem número nem garantia. Em orgânico tudo bem; em anúncio também é aceitável, porque o depoimento é real e autorizado.

### D02 — Editor de vídeo + **decisão do Henrique**
7. **Decisão do Henrique (comparação):** o vídeo diz que o fornecedor anterior era "muito mais acessível" e que "o barato sai caro". Ninguém é citado, então a crítica é leve. Mas o vídeo **assume em público que a WH é mais cara**. Isso combina com o posicionamento premium e de eventos grandes, mas a escolha é dele. Se ele não quiser, este vídeo fica de fora. **Anúncio: NÃO USAR** (publicidade comparativa e depreciativa, risco de denúncia no CONAR e de rejeição na Meta).
8. **Ambiguidade:** "o atendimento, toda a infraestrutura, os drinks, **a degustação que não houve** para a gente ter essa segurança" pode soar como se a **WH** não tivesse oferecido degustação, que é justamente o nosso diferencial. Como corrigir: no trecho de 41,8 a 44,1 s do bruto, pôr uma etiqueta pequena e fixa (≥2 s), por exemplo "na empresa anterior: sem degustação". Ou então reforçar na legenda do post: "na empresa anterior não teve degustação; aqui elas provaram tudo antes".
9. Capa: ver ajuste 1 (tirar o "caro.").

### D03 — Editor de vídeo
10. Só os ajustes gerais. **Gancho B "Ela odeia ser cobrada"**: fora de contexto, "ser cobrada" lê como "pagar/levar cobrança", sem ligação com o serviço. **Usar o gancho A** ("Cliente exigente recomenda?"), que é claro e puxa a prova social.
11. Há uma pausa de ~0,7 s na fala entre "muito" e "exigente" (30,8 → 31,5 s do bruto), com "pessoa muito" parado na tela. Não é erro, mas o Henrique deve conferir com som se o ritmo está bom.

### D04 — Editor de vídeo + **decisão do Henrique**
12. **Título cobrindo o rosto (confirmado):** de **~2,2 s a ~3,3 s** (A e B), a cliente chega perto da câmera com o drink e a placa do título cobre **o rosto inteiro, olhos incluídos**. Por ~1 s, bem no gancho, só se vê o copo e o corpo. Como corrigir: fazer o título sair por volta de 2,2 s (já terá ficado ~1,8 s; para cumprir os 2 s, entrar no quadro 0 como no ajuste 5) ou mover a placa para a metade de baixo nesse trecho (acima do copo, longe do rosto). A opção mais simples: título entra em 0 s e sai em 2,2 s.
13. **Marca "Aperol"** na fala e na legenda (com destaque âmbar e sublinhado, em 10,5–11 s). Em orgânico, como menção espontânea da cliente, o risco é baixo. Mesmo assim, **tirar o destaque âmbar de "Aperol"** (deixar texto branco comum), para não parecer que estamos promovendo a marca. Para anúncio: **cortar a última frase** ("hoje eu sei fazer um Aperol. Há três semanas atrás eu não sabia") ou não usar.
14. **Decisão do Henrique (expectativa):** o título A "Ela fez o próprio drink na festa" vende "você vai preparar seu drink" como parte do serviço. Pela transcrição, foi um improviso no fim da festa ("a gente fez até um workshop"). Se não for algo oferecido sempre, usar o gancho B ("Eu nunca tinha feito um drink", fala literal) e, na legenda do post, não prometer workshop. Se for oferecido, ok manter o A.
15. LEIAME: a legenda do trecho de abertura foi sincronizada por frase, porque há fala sobreposta e risos. O Henrique precisa conferir com som.

### D05 — Editor de vídeo
16. Só os ajustes gerais. Ganchos A e B honestos (o "defeito" é a festa acabar). É o mais animado dos 5: boa escolha para postar primeiro.
17. "A equipe também, né? Teve uma aceitação maravilhosa" pode ser entendido como "a equipe da WH". O sentido real é "os colegas da empresa delas amaram". Sugestão (opcional): a legenda do post deixar claro ("os colegas amaram todos os drinks").

## Riscos para virar anúncio (D01, D03, D05; D02 e D04 ver acima) — Gestor de tráfego avalia, Henrique decide

- **Parquinho infantil colorido ao fundo** em praticamente todos os planos, com as clientes de copo na mão. O Anexo A do CONAR (bebidas alcoólicas) pede para não associar bebida a elementos do universo infantil. Em orgânico o risco é baixo. **Para anúncio: não subir como está.** Só com desfoque de fundo forte ou reenquadramento que tire o parquinho (pedir ao Editor uma versão "ads").
- **Idade aparente:** a cliente de vermelho aparenta adulta jovem e não dá para garantir "25 anos ou mais" pela imagem (é o critério do CONAR para quem aparece em peça de bebida alcoólica). **Henrique precisa confirmar a idade** antes de qualquer anúncio pago com ela. A de verde-oliva aparenta mais de 25.
- **Botão falso:** a tela final tem um "botão" com cursor de mão clicando. No orgânico funciona como indicação. Em anúncio, a Meta pode reprovar por "funcionalidade inexistente": na versão ads, tirar o cursor.
- **Autorização de imagem:** o Henrique informou que as duas autorizaram. Para anúncio pago, guardar a autorização por escrito (LGPD/direito de imagem), não só verbal.

## O que o Henrique precisa fazer antes de aprovar

- **Assistir os 10 vídeos com som.** Nem a Revisora nem o Editor conseguem ouvir. Conferi só o técnico (trilha, duração, loudness). Prestar atenção em: sincronia da legenda no início do D04 (fala sobreposta), corte de áudio entre os trechos (respirações e palavras cortadas pela metade), volume dos efeitos sonoros sintetizados e se a voz soa natural depois da redução de ruído.
- Decidir: D02 entra ou não (comparação, item 7); D04 com gancho A ou B (item 14).
- Confirmar que o link da bio leva mesmo para o pedido de orçamento e que existe caminho para o WhatsApp (o número comercial ainda não chegou, pelo briefing). A tela final diz "ou chama no WhatsApp".

## Quem corrige

- **Editor de vídeo:** itens 1, 2, 3, 4, 5, 8, 12, 13 (e a versão "ads" sem parquinho e sem cursor, se o Henrique quiser anúncio).
- **Copywriter:** legendas dos posts com o contexto dos itens 8 e 17, sem prometer workshop (item 14).
- **Henrique:** itens 7, 14, confirmação de idade, assistir com som.

**Veredito para o CEO:** 🔧 AJUSTAR. Os 5 servem para o orgânico depois de um re-render rápido (capas limpas, "Beba com moderação" desde o quadro 0 e mais legível, tela final acima da interface, título do D04 fora do rosto); o D02 depende do Henrique aceitar a comparação, e nenhum vai para anúncio sem a versão sem parquinho + confirmação de idade (D02 nunca, D04 sem a frase do Aperol).
