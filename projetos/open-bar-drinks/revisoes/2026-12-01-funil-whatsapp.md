# Revisão: funil comercial Instagram → WhatsApp (WH Drinks)

**Projeto:** open-bar-drinks · **Peça:** `projetos/open-bar-drinks/comercial/2026-12-01-funil-whatsapp.md` · **Revisora** · 01/12/2026
**Base:** `projetos/open-bar-drinks/briefing.md` (degustação incluída nos pacotes; cortesia para quem quer provar antes de fechar, sem compromisso, até 4 pessoas, no espaço próprio; atende PR, SC e RS) e legenda do carrossel A.

## O que está bom
- Tom "tu" consistente em todas as mensagens (só "vocês" no F1, correto porque fala com o grupo que veio). Português limpo, mensagens curtas e naturais de WhatsApp.
- Nenhum preço, desconto ou "R$100". Onde falta dado há [PREENCHER] e a regra "nada com [PREENCHER]/[CONFIRMAR] vai ao ar".
- Sem escassez falsa nem pressão: regra explícita de não inventar "data acabando" e não dar desconto sem aprovação. FA7/FP15 encerram com respeito.
- LGPD: CPF/e-mail só no F4 (fechamento), com explicação de uso; planilha com primeiro nome/código; opt-out na regra 5 do Dev.
- Nada de incentivo ao consumo de álcool. Não fala mal de concorrente (OB3).
- IDs: todos os IDs do texto estão na tabela do Dev e vice-versa; fluxos "Depois" batem com "Próxima etapa".

## Correções feitas direto no arquivo
1. **D6 / D1 / tabela (regra do Instagram errada):** estava "23h após D1 (dentro da janela de 24h)". A janela de 24h conta da **última mensagem da pessoa**, não do D1, e a resposta privada a comentário é uma única mensagem. Reescrevi: D6 só para quem já respondeu no direct; quem só comentou e não respondeu encerra no D1.
2. **Nota de templates do WhatsApp (seção 4):** o texto sugeria escrever follow-ups para "passar como utilidade". Troquei por: FA/FP devem ser tratados como **marketing** (a Meta reclassifica), AG3/AG4 como **utilidade**; mensagem manual na API fora das 24h (ex.: F2 no dia seguinte) também precisa de template.
3. **Opt-in (não existia):** acrescentei no fim do W1 "posso te mandar por aqui a proposta e os lembretes da degustação? Se não quiser mais receber, é só me avisar", a instrução para o Dev registrar o opt-in e a regra 7 do Dev (template proativo só com opt-in).
4. **Tabela:** AG3/AG4 marcados "Auto (template utilidade)". Etiqueta "Origem: direct" tirou o D5 (D5 não é origem, é continuação de qualquer origem).
5. **Horários conflitantes:** a seção 4 dizia 9h–19h e "nada de domingo à noite"; a regra 2 dizia 20h–9h e "nem aos domingos (lembretes também)", o que batia de frente com AG4 "mín. 8h". Agora: follow-ups seg–sáb, 9h–19h; lembretes seguem a data da degustação, entre 8h e 20h.
6. **Maiores de 18:** o aviso só aparecia na véspera (AG3). Incluí no AG2: "Até 4 pessoas, todas maiores de 18 anos".
7. **D4 (fato inventado + promessa):** tirei "sem pacote engessado" (o briefing fala em pacotes) e "em poucos minutos te passo" (promessa de prazo, e o valor não sai em minutos). Os "3 fatores do preço" ficaram como [CONFIRMAR].
8. **FA3:** "A que mais pesa no dia é a dos bartenders" contradizia o próprio post ("a 7ª é a que mais evita surpresa"). Agora: "Uma que pesa muito no dia é a do número de bartenders pro número de convidados."
9. **OB1 e FP3:** flexibilidade (horas, convidados, cardápio) não está no briefing; tudo ficou em [CONFIRMAR].
10. **F4:** "te mando o contrato assinado" afirmava um processo que o F3/F5 deixam em [PREENCHER]; virou [PREENCHER]. "pra nota" virou [CONFIRMAR: e pra nota fiscal].
11. **Variáveis:** `{opcao_1..3}`, `{dado_faltante}` e `{quem_decide}` eram usadas e não estavam listadas; adicionadas. Dado nº 2 agora pede confirmar se o espaço fica em Florianópolis (AG1 e Q3 afirmam isso; o briefing só diz "espaço próprio").

## Pendências (não são erro do texto; impedem ir ao ar)
1. **Henrique (via CEO):** preencher a tabela "Dados que faltam" (WhatsApp, endereço do espaço, horários, sinal/contrato, incluso, deslocamento etc.) e responder os [CONFIRMAR] (opção sem álcool, cardápio personalizável, ajustes de proposta, pré-reserva, nota fiscal, fatores do preço).
2. **Dev:** `automacoes/whatsapp/respostas-rapidas.csv` e `respostas-salvas-instagram.csv` foram gerados **antes** destas correções. Rodar de novo os scripts a partir do arquivo corrigido (W1, AG2, D4, D6, FA3, FP3, OB1, F4 mudaram).
3. **Dev:** confira na hora de submeter templates que a Política Comercial do WhatsApp restringe transação de bebida alcoólica. Apresentar como **serviço de bar para eventos**, sem catálogo/venda de bebidas pelo WhatsApp e sem nome de bebida alcoólica nos templates de marketing.
4. **Observação ao CEO:** o arquivo tem **36** IDs (D0–D6, W1, Q1–Q4, AG1–AG6, FA1/3/7, FP1/3/7/15, F1–F6, OB1–OB5), não 35. Tudo consistente com a tabela.
5. **Operação (Henrique):** na degustação, conferir documento de quem for provar (venda/serviço de álcool a menor é crime, Lei 13.106/2015).

## Veredito
✅ **APROVADO** com as correções aplicadas pela Revisora. Nada vai ao ar até o Henrique preencher os [PREENCHER]/[CONFIRMAR] e o Dev gerar os CSVs de novo.
