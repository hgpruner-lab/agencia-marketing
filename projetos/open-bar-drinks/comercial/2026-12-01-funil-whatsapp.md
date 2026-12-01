# Funil comercial Instagram → WhatsApp: WH Drinks

**Projeto:** open-bar-drinks (WH Drinks, @whdrinks) · **Responsável:** Comercial · **Data:** 01/12/2026
**Pedido do Henrique:** "Comercial, crie uma lista de follow-up, direct, uma de fechamento para que seja conectada direto no WhatsApp do cliente."
**Gatilho de origem:** carrossel "7 perguntas pra fazer antes de contratar o open bar", CTA "Comenta DEGUSTAÇÃO que a gente te chama no direct".
**Fonte das regras comerciais:** `projetos/open-bar-drinks/briefing.md`
- Degustação **incluída nos pacotes**.
- Para quem quer **provar antes de fechar** (qualquer tipo de evento): **cortesia**, sem custo, sem compromisso, **até 4 pessoas**, no **espaço da WH**. Não usar mais "R$100".
- Atende Florianópolis e todo o Sul: PR, SC e RS.
- **Preço dos pacotes: não informado.** Nenhuma mensagem cita valor.

---

## Como usar este arquivo

- Cada mensagem tem um **ID** (D1, W1, Q1, AG1, FA1, FP1, F1, OB1…). O Dev usa o ID como atalho de resposta rápida no WhatsApp Business (ex.: `/q1`) ou como nome do template na automação.
- **Variáveis** entre chaves: `{nome}`, `{tipo_evento}`, `{data_evento}`, `{cidade}`, `{convidados}`, `{data_degustacao}`, `{hora_degustacao}`, `{link_whatsapp}`, `{opcao_1}`/`{opcao_2}`/`{opcao_3}`, `{dado_faltante}`, `{quem_decide}`. Se a variável estiver vazia, a automação não deve enviar a mensagem (mandar para revisão manual).
- **[PREENCHER]** = dado que o Henrique precisa me passar. Nenhuma mensagem com [PREENCHER] pode ir para o cliente.
- **[CONFIRMAR]** = trecho que só deve ficar se for verdade na operação da WH. Se não for, apague o trecho.
- **Quem envia é o Henrique** (ou automação que o Henrique aprovar com o Dev). Nada aqui dispara sozinho sem essa aprovação.

### Dados que faltam (o CEO precisa pegar com o Henrique)

| # | Dado | Onde aparece |
|---|---|---|
| 1 | Número do WhatsApp comercial (com DDD) | D1–D5 (link wa.me) |
| 2 | Endereço do espaço de degustação + referência/estacionamento (confirmar se fica em Florianópolis, como dizem AG1 e Q3) | AG1, AG2, AG3, AG4, Q3 |
| 3 | Dias e horários disponíveis para degustação + duração média | AG1 |
| 4 | Preço/faixa dos pacotes (se o Henrique quiser falar valor antes da proposta) | D4, OB1 |
| 5 | O que está incluso em cada pacote (bartenders, horas, cardápio, estrutura, insumos) | F2, OB1, OB3 |
| 6 | Validade da proposta (se existir) | F2, FP3 |
| 7 | Política de reserva de data: sinal (% ou valor), forma de pagamento, parcelamento, contrato | F4, F5, OB4 |
| 8 | Taxa de deslocamento para fora de Floripa (se houver) | F2, OB3 |
| 9 | Se tem opção sem álcool na degustação e no evento | AG3 [CONFIRMAR] |
| 10 | Se o cardápio pode ser personalizado | FP2 [CONFIRMAR] |
| 11 | Próximos passos depois do contrato (reunião de cardápio, prazos) | F6 |

---

## 1. Direct do Instagram

Objetivo: responder rápido, de forma humana, e levar para o WhatsApp com o texto já pronto. Nada de qualificar no direct: só uma pergunta leve (tipo de evento) para a conversa não morrer se a pessoa não clicar no link.

### Links de WhatsApp com mensagem pronta (para o Dev)

Texto pré-preenchido para degustação: "Oi! Vim pelo Instagram, quero agendar minha degustação 🍸"
```
https://wa.me/55[PREENCHER-DDD-NUMERO]?text=Oi%21%20Vim%20pelo%20Instagram%2C%20quero%20agendar%20minha%20degusta%C3%A7%C3%A3o%20%F0%9F%8D%B8
```

Texto pré-preenchido para orçamento: "Oi! Vim pelo Instagram e quero um orçamento de open bar 🥂"
```
https://wa.me/55[PREENCHER-DDD-NUMERO]?text=Oi%21%20Vim%20pelo%20Instagram%20e%20quero%20um%20or%C3%A7amento%20de%20open%20bar%20%F0%9F%A5%82
```

Sugestão ao Dev: para o Analista medir post → contrato, usar um texto pré-preenchido diferente por origem (ex.: terminar com "(deg)" no do carrossel) ou um link encurtado por campanha. Assim a primeira mensagem no WhatsApp já diz de onde o lead veio.

### D0 · Resposta pública no comentário (quem comentou DEGUSTAÇÃO)
Situação: alguém comentou DEGUSTAÇÃO no post. Responder o comentário publicamente (mostra para os outros que funciona) e mandar o D1 no direct.
```
Te chamei no direct, {nome}! 🍸
```
Variações para não repetir igual em todos (o Instagram pode tratar resposta idêntica em massa como spam):
```
Chegou no teu direct 🥂
```
```
Já te mandei mensagem, dá uma olhada no direct!
```
Depois: enviar D1. Etiqueta: nenhuma ainda (lead só entra no WhatsApp quando chamar lá).

### D1 · Direct para quem comentou DEGUSTAÇÃO
Situação: resposta privada ao comentário (pode ser automática, via resposta privada da Meta).
```
Oi, {nome}! Aqui é o Henrique, da WH Drinks 🍸

Vi teu comentário. A degustação pra quem quer provar antes de fechar é cortesia: sem custo, sem compromisso, pra até 4 pessoas, aqui no nosso espaço.

Pra eu ver horário contigo, me chama no WhatsApp por esse link (a mensagem já vai pronta, é só enviar):
{link_whatsapp}

Ah, e me conta: o evento é casamento, aniversário, formatura, festa ou da empresa?
```
Depois: se clicou e chamou no WhatsApp → W1. Se respondeu só no direct → D5. Se nunca respondeu → encerrar (o D1 é a única mensagem permitida).

### D2 · Direct para quem mandou mensagem espontânea (sem vir do comentário)
Situação: pessoa chamou no direct pedindo informação, orçamento ou "quanto custa".
```
Oi, {nome}! Que bom que tu chamou 🥂 Aqui é o Henrique, da WH Drinks.

Pra te passar tudo certinho (e com mais agilidade), o atendimento é pelo WhatsApp. É só clicar aqui que a mensagem já vai pronta:
{link_whatsapp}

E se quiser provar antes de fechar, a degustação é cortesia, sem compromisso.
```
Depois: W1 quando chamar no WhatsApp. Se perguntou preço, usar D4.

### D3 · Direct para quem respondeu story
Situação: reação ou resposta a story (ex.: story do carrossel, enquete, caixinha).
```
Oi, {nome}! Vi que tu respondeu nosso story 🍸

Tá organizando algum evento? Se quiser, te mostro como funciona o open bar e já marcamos uma degustação (é cortesia, sem compromisso, pra até 4 pessoas).

É só me chamar no WhatsApp por aqui, a mensagem já vai pronta:
{link_whatsapp}
```
Variação para quem só reagiu com emoji (não força venda):
```
Valeu pela reação, {nome}! 🥂 Se um dia estiver organizando evento, me chama que te mostro tudo e marcamos uma degustação: {link_whatsapp}
```
Depois: W1 se chamar. Se não responder, não fazer follow-up de story (é contato frio).

### D4 · "Quanto custa?" no direct
Situação: pessoa pede preço antes de qualquer coisa. Não inventar valor.
```
Boa pergunta, {nome}! O valor depende do teu evento: número de convidados, horas de bar e cardápio [CONFIRMAR esses fatores com o Henrique]. Por isso eu monto a proposta certinha pra ti.

[PREENCHER, opcional: "Pra tu ter uma ideia, os pacotes começam em R$ ___ para ___ convidados."]

Me chama no WhatsApp que eu te explico tudo por lá: {link_whatsapp}
```
Depois: W1. Se o Henrique não quiser falar faixa de preço, apagar a linha [PREENCHER].

### D5 · Lead respondeu no direct mas não foi para o WhatsApp
Situação: a pessoa está conversando no direct e não clicou no link. Não insistir no link a cada mensagem: atender no direct e oferecer o WhatsApp uma segunda vez, de forma leve.
```
Perfeito! Se preferir, posso seguir por aqui mesmo. Só que pelo WhatsApp fica mais fácil te mandar a proposta e o endereço da degustação. Se for melhor pra ti, é só clicar: {link_whatsapp}
```
Depois: se continuar no direct, usar as mensagens Q1/Q2 e AG adaptadas no direct.

### D6 · Lead parou de responder no direct (só 1 vez, dentro da janela)
Situação: a pessoa **respondeu** no direct pelo menos uma vez e depois sumiu. Atenção, Dev: na API do Instagram a empresa só pode mandar mensagem até 24h depois da **última mensagem da pessoa** (a janela conta a partir da mensagem dela, não do D1). A resposta privada ao comentário (D1) é **uma única mensagem**: se a pessoa nunca respondeu, a automação **não pode** mandar o D6. Nesse caso, encerrar.
```
Oi, {nome}! Só passando pra deixar o link da degustação à mão, caso tenha ficado perdido aqui 🍸 {link_whatsapp}
```
Depois: encerrar no direct. Não mandar mais nada.

---

## 2. Primeiro contato no WhatsApp + qualificação

Objetivo: responder em minutos, se apresentar e coletar o essencial em no máximo 2 perguntas em bloco. **Não pedir CPF, endereço residencial nem e-mail aqui** (LGPD: só o que é necessário para o orçamento).

### W1 · Primeira resposta no WhatsApp (pessoa chegou com a mensagem pronta)
Gatilho: chegou mensagem contendo "Vim pelo Instagram".
```
Oi, {nome}! Que bom te ver por aqui 🍸 Aqui é o Henrique, da WH Drinks.

Pra eu já separar um horário de degustação e montar uma proposta do teu jeito, me conta rapidinho:

1. Que tipo de evento é? (casamento, aniversário, formatura, festa, empresa)
2. Qual a data (ou mês, se ainda não tiver fechado)?
3. Em que cidade vai ser?
4. Mais ou menos quantos convidados?

Pode responder tudo numa mensagem só, do jeito que vier 😉

Ah, posso te mandar por aqui a proposta e os lembretes da degustação? Se em algum momento não quiser mais receber, é só me avisar.
```
Depois: etiqueta **Novo lead** + etiqueta de origem. Resposta positiva à última pergunta = **opt-in** (Dev registra data/hora; sem opt-in, nada de template proativo). Quando responder → Q1. Se não responder → FA1 (dia 1).

### Q1 · Segunda mensagem de qualificação (depois que respondeu W1)
Gatilho: lead respondeu as 4 perguntas (ou parte delas).
```
Show, {nome}! {tipo_evento} em {cidade}, {data_evento}, uns {convidados} convidados. Anotado 🥂

Só mais duas, pra eu não te mandar nada fora da realidade:

1. Tu já tem outros orçamentos de open bar ou somos os primeiros?
2. Quem mais decide junto contigo? (noivo/noiva, família, sócio, RH…) Pergunto porque a degustação é pra até 4 pessoas, então vale trazer quem decide.
```
Depois: com as respostas, mover para **Qualificado** e enviar AG1. Registrar na planilha: tem outros orçamentos (sim/não), quem decide.

### Q2 · Faltou alguma resposta
Gatilho: o lead respondeu, mas faltou dado essencial (data, cidade ou convidados).
```
Valeu, {nome}! Só me faltou {dado_faltante}. Se ainda não tiver certeza, me passa uma estimativa que já ajuda 🙂
```
Depois: volta para Q1 ou AG1.

### Q3 · Evento fora de Floripa ou longe do espaço de degustação
Gatilho: `{cidade}` fora da Grande Florianópolis (ex.: Curitiba, Porto Alegre, interior).
```
Atendemos todo o Sul, então {cidade} tá tranquilo 🥂

A degustação é no nosso espaço em Florianópolis. Se tu tiver planos de vir pra cá, a gente encaixa num dia que fique bom pra ti. Se não der, sem problema: monto a proposta assim mesmo e te mostro tudo por aqui.
```
Depois: se vem a Floripa → AG1. Se não → F2 (proposta sem degustação prévia). [CONFIRMAR com Henrique se existe alguma alternativa para quem é de longe; não prometer nada além disso.]

### Q4 · Lead fora do perfil (sem encaixe)
Gatilho: evento fora do Sul, data que a WH não atende, ou pedido de serviço que a WH não faz.
```
{nome}, obrigado por chamar! Pra esse caso a gente não vai conseguir te atender do jeito que tu merece, então prefiro ser sincero contigo. Se surgir outro evento aqui no Sul, conta com a gente 🥂
```
Depois: etiqueta **Perdido**, motivo "fora do perfil".

---

## 3. Agendamento da degustação (cortesia, até 4 pessoas)

### AG1 · Proposta de horários
Gatilho: lead qualificado.
```
Bora marcar tua degustação, {nome} 🍸

Lembrando: é cortesia, sem custo e sem compromisso, pra até 4 pessoas, aqui no nosso espaço em Florianópolis.

Tenho esses horários:
• {opcao_1}
• {opcao_2}
• {opcao_3}

Qual fica melhor? Se nenhum der, me diz o dia e o turno que funcionam pra ti que eu me ajusto.
```
[PREENCHER: dias e horários de degustação + duração média. Dar sempre 2 a 3 opções concretas, não "quando tu pode?".]
Depois: escolheu → AG2. Sem resposta → FA1.

### AG2 · Confirmação
Gatilho: lead escolheu horário.
```
Fechado! Tua degustação tá marcada ✅

📅 {data_degustacao}, às {hora_degustacao}
📍 [PREENCHER endereço + referência/estacionamento]
👥 Até 4 pessoas, todas maiores de 18 anos

Me confirma quem vem contigo (só os nomes), pra eu deixar tudo pronto. Se precisar mudar o horário, é só me avisar aqui.
```
Depois: etiqueta **Degustação marcada**. Agendar AG3 (1 dia antes) e AG4 (no dia).

### AG3 · Lembrete 1 dia antes
Gatilho: data_degustacao − 1 dia, entre 10h e 18h.
```
Oi, {nome}! Passando pra lembrar da tua degustação amanhã, {data_degustacao}, às {hora_degustacao} 🍸

📍 [PREENCHER endereço]

A degustação é só pra maiores de 18 anos. [CONFIRMAR: "Se alguém da turma não toma álcool, avisa que a gente prepara opção sem álcool."]

Segue de pé? É só responder com um 👍
```
Depois: respondeu 👍 → nada. Pediu para remarcar → AG5. Sem resposta → AG4 normalmente.

### AG4 · Lembrete no dia
Gatilho: dia da degustação, 2h a 3h antes do horário (se for de manhã cedo, mandar às 8h).
```
Hoje é dia, {nome}! Te espero às {hora_degustacao} 🥂

📍 [PREENCHER endereço + link do Google Maps]

Qualquer imprevisto, me chama aqui.
```
Depois: lead veio → F1 (no mesmo dia). Não veio → AG6.

### AG5 · Remarcar
```
Sem problema, {nome}! Me diz que dia e turno ficam melhores que eu te mando as opções 🙂
```
Depois: volta para AG1/AG2.

### AG6 · Não compareceu (no-show)
Gatilho: passou 1h do horário e a pessoa não veio nem avisou. Sem bronca.
```
Oi, {nome}! Senti tua falta hoje 🙂 Imagino que tenha surgido algum imprevisto. Quer que eu remarque tua degustação? Me diz um dia bom que eu encaixo.
```
Depois: respondeu → AG1. Não respondeu → FA3 e FA7 (a partir de amanhã). Registrar "no-show" na planilha.

---

## 4. Follow-up de quem parou de responder

Regras gerais:
- Só envia se o lead **não respondeu** desde a última mensagem da WH. Se ele responder, a sequência para.
- Horário: dias úteis e sábado, entre 9h e 19h. Nada aos domingos.
- Cada mensagem traz **um motivo novo**. Nunca "e aí?" ou "viu minha mensagem?".
- **Atenção, Dev:** no WhatsApp Business **API**, mensagem enviada mais de 24h depois da última mensagem do cliente precisa ser **modelo (template) aprovado pela Meta**. Conte com a categoria **marketing** para FA1–FA7 e FP1–FP15 (são retomada de conversa, não aviso de algo que o cliente pediu); a Meta reclassifica sozinha template de "utilidade" que tenha esse perfil, e marketing custa mais e pode ter limite de entrega por pessoa. Lembretes AG3/AG4 cabem em **utilidade** (lembrete de agendamento). Mensagem proativa por template só para quem deu **opt-in** (ver W1). Qualquer mensagem manual na API fora da janela de 24h (ex.: F2 enviado no dia seguinte) também precisa de template. No app WhatsApp Business comum (envio manual), não há essa regra.

### Antes da degustação (lead que sumiu na qualificação ou no agendamento)

#### FA1 · Dia 1: facilitar a resposta
```
Oi, {nome}! Sei que a rotina de quem organiza evento é corrida 😅 Pra facilitar: se tu me mandar só a data e a cidade, eu já te passo os horários de degustação. O resto a gente vê depois.
```

#### FA3 · Dia 3: conteúdo útil (motivo novo)
```
{nome}, lembrei de ti: aquelas 7 perguntas do nosso post servem pra qualquer orçamento de open bar, não só o nosso. Uma que pesa muito no dia é a do número de bartenders pro número de convidados. Se quiser, me passa quantos convidados tu espera que eu te digo como a gente dimensionaria o bar 🍸
```

#### FA7 · Dia 7: porta aberta (encerra a sequência)
```
Oi, {nome}! Não vou ficar te enchendo de mensagem 🙂 Vou deixar tua degustação em aberto por aqui: quando fizer sentido, é só mandar "quero marcar" que eu te passo os horários. Boa organização do teu evento! 🥂
```
Depois de FA7 sem resposta: etiqueta **Perdido**, motivo "sem resposta antes da degustação". Pode voltar se o lead chamar.

### Depois de receber a proposta (lead que sumiu após o orçamento)

#### FP1 · Dia 1: tirar dúvida
```
Oi, {nome}! Conseguiu dar uma olhada na proposta? Se alguma parte ficou confusa (o que está incluso, horas de bar, cardápio), me diz qual que eu te explico em 2 minutos, por aqui ou por áudio.
```

#### FP3 · Dia 3: ajuste da proposta (motivo novo)
```
{nome}, uma coisa que muita gente não sabe: a proposta não é fechada. Dá pra ajustar [CONFIRMAR: horas de bar, número de convidados e cardápio]. Se algo não encaixou no que tu imaginou, me diz o que mudaria que eu refaço sem compromisso.
```

#### FP7 · Dia 7: degustação ou quem decide (motivo novo)
Versão A, se ainda não fez a degustação:
```
{nome}, se ainda tá na dúvida, a melhor forma de decidir é provando. A degustação continua de pé pra ti: cortesia, sem compromisso, até 4 pessoas. Traz quem decide junto. Quer que eu te mande os horários dessa semana?
```
Versão B, se já fez a degustação:
```
{nome}, se ajudar na conversa com {quem_decide}, te mando um resumo da proposta em 5 linhas, fácil de encaminhar. Quer?
```

#### FP15 · Dia 15: encerramento com pergunta de motivo
Objetivo: fechar o ciclo com respeito e descobrir o motivo da perda (alimenta a planilha do Analista).
```
Oi, {nome}! Vou parar de te mandar mensagem pra não incomodar 🙂

Se puder me ajudar com uma coisa rápida, me responde só com o número:
1. Fechei com outro fornecedor
2. O valor não coube no orçamento
3. A data ou o evento mudou
4. Ainda estou decidindo

Isso me ajuda a melhorar. E se o teu evento (ou o próximo) precisar de open bar, conta com a gente 🥂
```
Depois: resposta 1, 2 ou 3 → **Perdido** com motivo. Resposta 4 → manter **Proposta enviada** e só voltar a falar se o lead chamar ou em 30 dias com uma mensagem manual do Henrique.

---

## 5. Fechamento

### F1 · Pós-degustação (no mesmo dia, até 2h depois)
```
{nome}, obrigado por virem hoje! Foi muito bom receber vocês 🥂

Me conta: qual drink mais agradou? E teve algum que tu trocaria?

Com isso eu já monto tua proposta do jeito que vocês gostaram e te mando até [PREENCHER: prazo, ex.: amanhã].
```
Depois: etiqueta **Degustação feita**. Anotar os drinks preferidos na planilha (vira argumento na proposta). Enviar F2 no prazo prometido.

### F2 · Envio da proposta
```
{nome}, tua proposta tá pronta 🍸 [anexo PDF ou link]

Resumo:
• Evento: {tipo_evento}, {data_evento}, {cidade}
• Convidados: {convidados}
• Horas de bar: [PREENCHER]
• Equipe: [PREENCHER nº de bartenders]
• Cardápio: [PREENCHER, incluindo os drinks que tu escolheu na degustação]
• Incluso: [PREENCHER]
• Valor: [PREENCHER]
[PREENCHER se houver: deslocamento / validade da proposta]

Posso te ligar 10 minutos amanhã pra passar contigo e tirar dúvidas? Me diz um horário bom.
```
Regra: sempre terminar com **próxima ação marcada** (ligação, chamada ou resposta com data). Nunca "qualquer coisa me chama".
Depois: etiqueta **Proposta enviada**. Sem resposta → FP1.

### F3 · Quando o lead diz "vamos fechar"
```
Que notícia boa, {nome}! 🥂

Pra garantir tua data, o processo é:
1. [PREENCHER: contrato, como é enviado/assinado]
2. [PREENCHER: sinal, % ou valor, forma de pagamento]
3. [PREENCHER: saldo, quando e como]

Pro contrato eu vou precisar de alguns dados teus. Te mando a lista agora?
```
Depois: etiqueta **Negociação** (se ainda não estava). → F4.

### F4 · Pedido de dados para o contrato e sinal
LGPD: só aqui, no fechamento, pedir documento. Explicar para que serve.
```
Perfeito! Pro contrato preciso de:
• Nome completo
• CPF (ou CNPJ, se for evento de empresa)
• E-mail
• Endereço do local do evento

Esses dados são usados só pro contrato [CONFIRMAR: e pra nota fiscal], nada mais.

Sinal: [PREENCHER valor/percentual]
Forma de pagamento: [PREENCHER: Pix (chave), cartão, parcelamento]

Assim que o sinal cair, a data fica reservada pra ti ✅ [PREENCHER: como o contrato é enviado/assinado, igual ao F3]
```
Atenção: a chave Pix e os dados bancários devem ser **conferidos pelo Henrique** antes de virar resposta rápida. Nunca deixar a automação mudar dados de pagamento.

### F5 · Confirmação do sinal
```
Recebido, {nome}! ✅ Sinal confirmado e tua data ({data_evento}) tá reservada com a WH Drinks.

Já te mando o contrato [PREENCHER: assinado / para assinatura].
```
Depois: etiqueta **Fechado**. → F6.

### F6 · Boas-vindas pós-contrato
```
Bem-vindo(a) à família WH, {nome}! 🍸🥂

Daqui pra frente, funciona assim:
• [PREENCHER: ex.: reunião de cardápio final, quando]
• [PREENCHER: ex.: confirmação do número final de convidados, até quando]
• [PREENCHER: ex.: contato da equipe no dia do evento]

Qualquer dúvida até lá, é por aqui comigo. Vai ser um baita evento!
```
Depois: registrar na planilha data de fechamento e origem do lead (para o Analista medir post → contrato). Opcional, depois do evento: pedir depoimento/foto (com autorização do cliente para publicar).

### Quebra de objeções

Regra para todas: **não dar desconto que o Henrique não aprovou, não inventar que "a data está acabando", não pressionar.** Entender a objeção, responder, e marcar a próxima ação.

#### OB1 · "Achei caro"
```
Entendo, {nome}, e obrigado por falar abertamente. Me diz: o valor ficou acima do que tu tinha planejado, ou ficou difícil comparar com outra proposta?

Se for orçamento, dá pra ajustar [CONFIRMAR: menos horas de bar, cardápio mais enxuto ou outro número de convidados]. Prefiro montar algo que caiba do que tu ficar sem open bar bom no evento.
[PREENCHER se existir: "E dá pra parcelar em ___."]

Quer que eu te mande uma versão ajustada?
```
Depois: refazer proposta (F2). Não oferecer desconto sem aprovação do Henrique.

#### OB2 · "Vou pensar"
```
Claro, {nome}, decisão de evento é com calma mesmo 🙂

Só pra eu te ajudar: o que ainda tá pesando mais? O valor, o cardápio, a data, ou falar com mais alguém?

Se tu me disser qual, eu te mando exatamente a informação que falta.
```
Depois: a resposta vira OB1, OB4 ou OB5. Sem resposta → segue FP1, FP3…

#### OB3 · "Tenho outro orçamento mais barato"
```
Faz muito bem em comparar, {nome}! É exatamente o que a gente falou no post das 7 perguntas.

Pra comparar de igual pra igual, vale olhar nas duas propostas:
• Quantos bartenders e quantas horas de bar
• O que está incluso (insumos, gelo, copos, estrutura)
• Se tem deslocamento à parte
• Se dá pra provar antes

Se quiser, me manda os itens da outra proposta (pode tirar nome e valor) que eu te mostro lado a lado o que muda. Se a nossa não fizer sentido, tudo bem também.
```
Depois: se mandar → comparação manual do Henrique. Nunca falar mal do concorrente.

#### OB4 · "A data ainda não está confirmada"
```
Sem problema, {nome}! Dá pra adiantar tudo agora e só fechar quando a data sair:
• A degustação tu já pode fazer (é cortesia e sem compromisso)
• A proposta eu atualizo quando tu tiver a data

Quando tu acha que confirma a data? Te chamo nessa semana pra gente ver.
```
Depois: registrar a data prevista na planilha e marcar lembrete manual para essa semana. [CONFIRMAR: se a WH tem política de "pré-reserva" de data sem sinal. Se não tiver, não oferecer.]

#### OB5 · "Preciso falar com o noivo/a noiva/o sócio"
```
Super justo, {nome}! Decisão a dois (ou a mais) é melhor mesmo.

Duas ideias que costumam ajudar:
1. Trazer {quem_decide} na degustação: é pra até 4 pessoas, então dá pra virem juntos e decidir provando.
2. Te mando um resumo curtinho da proposta pra tu encaminhar.

Qual prefere? E quando tu acha que conseguem conversar? Te chamo depois disso.
```
Depois: 1 → AG1. 2 → mandar resumo e marcar retorno na data combinada.

---

## 6. Etiquetas do funil no WhatsApp Business

O WhatsApp Business permite até 20 etiquetas. Usar **8 de etapa** (o lead tem sempre só uma) + **3 de origem** (fica para sempre). O motivo de perda vai na planilha, não em etiqueta.

| Cor sugerida | Etiqueta | Quando o lead entra | Sai para |
|---|---|---|---|
| Azul | 1 · Novo lead | Primeira mensagem no WhatsApp (W1 enviado) | Qualificado (respondeu dados essenciais) ou Perdido (FA7 sem resposta / Q4) |
| Amarelo | 2 · Qualificado | Respondeu tipo de evento, data/mês, cidade e convidados | Degustação marcada, Proposta enviada (sem degustação, ex.: Q3) ou Perdido |
| Laranja | 3 · Degustação marcada | Confirmou dia e horário (AG2) | Degustação feita, ou volta para Qualificado se não compareceu e não remarcou |
| Roxo | 4 · Degustação feita | Veio na degustação (F1 enviado) | Proposta enviada |
| Verde-claro | 5 · Proposta enviada | Recebeu a proposta (F2) | Negociação, Fechado ou Perdido (FP15) |
| Rosa | 6 · Negociação | Disse que quer fechar, ou pediu ajuste/objeção ativa (OB1–OB5, F3, F4) | Fechado ou Perdido |
| Verde-escuro | 7 · Fechado | Sinal confirmado (F5) | (fim) |
| Cinza | 8 · Perdido | Q4, FA7 sem resposta, FP15 com motivo, ou recusa | Novo lead, se voltar a chamar |
| — | Origem: comentário | Veio do D1 (comentou DEGUSTAÇÃO) | fixa |
| — | Origem: direct | Veio do D2/D4 | fixa |
| — | Origem: story | Veio do D3 | fixa |

**Planilha do funil (fica com o Henrique, não em pasta pública, LGPD).** Colunas mínimas para o Analista medir post → contrato:
`data_entrada | origem (comentário/direct/story) | post de origem | tipo_evento | data_evento | cidade | convidados | tem outros orçamentos (s/n) | quem decide | etapa atual | data_degustacao | compareceu (s/n) | drinks preferidos | data_proposta | valor_proposta | data_fechamento | motivo_perda`
Usar só primeiro nome ou um código do lead na planilha de análise; telefone e dados de contrato ficam apenas no WhatsApp/contrato.

---

## 7. Tabela-resumo para automação (Dev)

Legenda de "Quem": **Auto** = pode ser automatizado se o Henrique aprovar; **Manual** = o Henrique envia (decisão, dinheiro ou conversa sensível).

| ID | Etapa | Quando enviar | Gatilho (evento que dispara) | Próxima etapa | Quem |
|---|---|---|---|---|---|
| D0 | Direct | Imediato | Comentário com "DEGUSTAÇÃO" no post | D1 | Auto |
| D1 | Direct | Imediato | Comentário com "DEGUSTAÇÃO" (resposta privada) | W1 (chamou no WhatsApp) / D5 / D6 | Auto |
| D2 | Direct | Imediato | Nova conversa no direct (não veio de comentário) | W1 | Auto |
| D3 | Direct | Imediato | Resposta ou reação a story | W1 | Auto |
| D4 | Direct | Imediato | Mensagem no direct contém "preço", "valor", "quanto custa", "orçamento" | W1 | Auto (após preencher) |
| D5 | Direct | Na 2ª resposta no direct sem ir ao WhatsApp | Lead responde no direct e não clicou no link | Q1/AG no direct | Manual |
| D6 | Direct | Até 23h após a **última mensagem da pessoa** no direct | Lead respondeu no direct e parou (nunca enviar se só comentou) | Encerrar | Auto |
| W1 | Primeiro contato | Imediato | Mensagem no WhatsApp contém "Vim pelo Instagram" | Q1 / FA1 | Auto |
| Q1 | Qualificação | Após resposta | Lead respondeu W1 | AG1 | Manual (ler resposta) |
| Q2 | Qualificação | Após resposta | Faltou data, cidade ou convidados | Q1 / AG1 | Manual |
| Q3 | Qualificação | Após resposta | Cidade fora da Grande Florianópolis | AG1 / F2 | Manual |
| Q4 | Qualificação | Após resposta | Evento fora do perfil | Perdido | Manual |
| AG1 | Agendamento | Logo após qualificar | Etiqueta Qualificado | AG2 / FA1 | Manual (horários) |
| AG2 | Agendamento | Imediato | Lead escolheu horário | AG3, AG4 | Manual |
| AG3 | Lembrete | Véspera, 10h–18h | data_degustacao − 1 dia | AG4 / AG5 | Auto (template utilidade) |
| AG4 | Lembrete | No dia, 2–3h antes (mín. 8h) | data_degustacao, hora − 2h | F1 / AG6 | Auto (template utilidade) |
| AG5 | Agendamento | Imediato | Lead pediu para remarcar | AG1 | Manual |
| AG6 | No-show | 1h após o horário | Lead não compareceu | AG1 / FA3 | Manual |
| FA1 | Follow-up pré-degustação | 1 dia sem resposta | Última msg da WH sem resposta (Novo lead/Qualificado) | FA3 | Auto (template) |
| FA3 | Follow-up pré-degustação | 3 dias sem resposta | FA1 sem resposta | FA7 | Auto (template) |
| FA7 | Follow-up pré-degustação | 7 dias sem resposta | FA3 sem resposta | Perdido | Auto (template) |
| F1 | Fechamento | Mesmo dia, até 2h após degustação | Degustação realizada | F2 | Manual |
| F2 | Proposta | No prazo prometido em F1 | Proposta pronta | Ligação marcada / FP1 | Manual |
| FP1 | Follow-up pós-proposta | 1 dia sem resposta | F2 sem resposta | FP3 | Auto (template) |
| FP3 | Follow-up pós-proposta | 3 dias sem resposta | FP1 sem resposta | FP7 | Auto (template) |
| FP7 | Follow-up pós-proposta | 7 dias sem resposta | FP3 sem resposta (versão A sem degustação, B com) | FP15 | Auto (template) |
| FP15 | Follow-up pós-proposta | 15 dias sem resposta | FP7 sem resposta | Perdido (com motivo) / manter | Auto (template) |
| OB1 | Objeção | Imediato | Lead fala em preço alto | F2 (proposta ajustada) | Manual |
| OB2 | Objeção | Imediato | "Vou pensar" | OB1/OB4/OB5 / FP | Manual |
| OB3 | Objeção | Imediato | "Tenho orçamento mais barato" | Comparação / F2 | Manual |
| OB4 | Objeção | Imediato | Data não confirmada | Lembrete na data prevista | Manual |
| OB5 | Objeção | Imediato | Precisa falar com noivo(a)/sócio | AG1 / retorno marcado | Manual |
| F3 | Fechamento | Imediato | Lead disse que quer fechar | F4 | Manual |
| F4 | Contrato e sinal | Imediato | Lead aceitou receber a lista | F5 | Manual (dados de pagamento) |
| F5 | Confirmação | Ao cair o sinal | Pagamento do sinal confirmado | F6 | Manual |
| F6 | Boas-vindas | Logo após F5 | Etiqueta Fechado | (fim) | Manual ou Auto |

**Regras para o Dev:**
1. Toda sequência de follow-up **para** na hora em que o lead responde.
2. Follow-ups (FA/FP): só de segunda a sábado, entre 9h e 19h. Lembretes AG3/AG4 seguem a data da degustação (podem cair no domingo se a degustação for no domingo), nunca antes das 8h nem depois das 20h.
3. Nenhuma mensagem com [PREENCHER] ou [CONFIRMAR] vai ao ar.
4. Dados de pagamento (Pix, valores) nunca entram em automação sem conferência do Henrique.
5. Respeitar pedido de "não quero mais receber": tirar da sequência na hora e marcar Perdido.
6. Nada de mensagem em massa para quem nunca falou com a WH no WhatsApp.
7. Template proativo (fora da janela de 24h) só para quem deu opt-in no W1.
