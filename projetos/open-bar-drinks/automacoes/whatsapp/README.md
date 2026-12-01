# Automação Instagram → WhatsApp: WH Drinks (@whdrinks)

**Projeto:** open-bar-drinks · **Responsável:** Dev · **Data:** 01/12/2026
**Pedido do Henrique:** "Comercial, crie uma lista de follow-up, direct, uma de fechamento para que seja conectada direto no WhatsApp do cliente."
**Mensagens (fonte única):** `projetos/open-bar-drinks/comercial/2026-12-01-funil-whatsapp.md` (Comercial). Este README trata só de **como conectar**.

> Situação atual da conta: temos Metricool, Windsor.ai e Meta Ads. **Não temos** número/API do WhatsApp, ManyChat nem CRM. Nada abaixo foi ativado, nenhuma mensagem foi enviada e nenhum número real foi usado.

---

## Resumo em 30 segundos

| Nível | O que é | Custo (estimativa) | Setup | Automação real? |
|---|---|---|---|---|
| **1. Hoje, grátis** | App WhatsApp Business no celular: respostas rápidas (`/w1`, `/fa1`…), etiquetas do funil, saudação, ausência + links wa.me com texto pronto na bio e no direct | R$ 0 | 15 min (+ 30 min para cadastrar as 30 respostas) | Só saudação e ausência. Follow-up é **manual**, com 2 toques |
| **2. Instagram automático** | Comentou "DEGUSTAÇÃO" → resposta privada automática no direct com o link do WhatsApp (ManyChat ou similar parceiro da Meta) | ManyChat Pro: ~US$ 29 a 39/mês (estimativa, ver fontes) | 1 a 2 h | Sim, no Instagram (D0, D1, D2, D3, D6; D4 depois de preenchido) |
| **3. API oficial + CRM** | WhatsApp Business Platform via provedor oficial (BSP) + CRM com funil, lembretes e follow-up por modelo aprovado pela Meta | Mensalidade do provedor/CRM (cotar) + Meta por mensagem: ~R$ 0,32 marketing / ~R$ 0,035 utilidade (estimativa) | 1 a 3 semanas (verificação + aprovação de modelos) | Sim, no WhatsApp (W1, AG3, AG4, FA, FP) |

**Recomendação do Dev:** começar no **Nível 1 hoje**, subir para o **Nível 2** quando o carrossel "comenta DEGUSTAÇÃO" estiver rodando (é onde há volume e onde a demora mata o lead), e só ir para o **Nível 3** quando o volume de leads no WhatsApp passar do que o Henrique consegue acompanhar à mão (sugestão: mais de ~10 leads novos por dia ou follow-ups esquecidos com frequência).

---

## Regras que valem para os 3 níveis (pesquisadas em 01/12/2026)

1. **Janela de 24h no WhatsApp (API):** quando o cliente manda mensagem, abre uma janela de atendimento de 24h, renovada a cada nova mensagem dele. Dentro dela pode-se responder com texto livre. **Fora dela, só modelo (template) aprovado pela Meta.** Conversas iniciadas por anúncio Click-to-WhatsApp ganham 72h de mensagens **grátis** se a empresa responder em até 24h (fonte: Infobip); isso muda só o **custo**: texto livre continua valendo só dentro das 24h da última mensagem do cliente. [1][2][3]
2. **Opt-in:** para a empresa iniciar mensagem fora da janela é preciso ter o consentimento (opt-in) da pessoa para receber mensagens da WH no WhatsApp. Usuário pode bloquear/denunciar quem manda sem consentimento, e isso derruba a qualidade do número. [1][2]
3. **Escalonamento humano:** automação é permitida, mas a pessoa precisa ter caminho claro para falar com um humano. [1]
4. **Instagram, resposta privada a comentário = 1 mensagem só:** **1 resposta privada por comentário**, enviada em até **7 dias** do comentário (em Live, só durante a transmissão). Ela **não abre** janela de conversa: mensagens seguintes só depois que a pessoa responder no direct. **A janela de 24h do Instagram conta a partir da última mensagem da pessoa** (não da última mensagem da WH) e renova a cada nova mensagem dela. Existe a tag "Human Agent" que permite resposta feita **por uma pessoa** (nunca por automação) até 7 dias depois da última mensagem do cliente. [4][5]
5. **Categorias de template no funil:** follow-ups **FA1–FA7 e FP1–FP15 = marketing** (retomada de conversa; a Meta reclassifica sozinha se forem enviados como utilidade); lembretes **AG3/AG4 = utilidade** (lembrete de agendamento pedido pelo cliente). Qualquer mensagem pela API fora das 24h, mesmo manual (ex.: F2 no dia seguinte), precisa de template.
6. **Template proativo só com opt-in registrado:** sem a resposta positiva à pergunta de opt-in do W1 guardada no CRM (data/hora e texto aceito), **nenhum** template é enviado para o lead. Pedido de "não quero mais"/"PARAR" tira o lead de todas as sequências na hora.
7. **Bebida alcoólica (Política Comercial do WhatsApp):** a política proíbe **transacionar a venda de álcool** pelo WhatsApp Business (exemplos citados: bebidas alcoólicas, kits para produzir álcool e itens relacionados). Um provedor oficial (360dialog) relata exceção recente para empresas licenciadas em partes da América Latina, **mas mesmo nela continuam proibidos mensagens de compra/venda/pagamento, catálogo e pagamentos** desses produtos; não confirmamos essa exceção na página oficial da Meta. [15][16][17] Na prática, para a WH:
   - Apresentar sempre como **serviço de bar/bartenders para eventos** (equipe, estrutura, horas de serviço, degustação para avaliar o serviço).
   - **Não** usar Catálogo do WhatsApp Business nem pagamento/carrinho no WhatsApp para bebidas; não montar "cardápio com preço por garrafa/dose".
   - Nos templates de marketing (FA/FP), **não citar nome de bebida alcoólica** nem incentivar consumo; manter os avisos de +18 do Comercial (AG2/AG3).
   - Proposta e contrato descrevem o **serviço de open bar**; o sinal (F4/F5) é tratado manualmente pelo Henrique, fora de qualquer automação.
   - Risco se ignorar: template recusado, conta da WH restrita/banida na API. Revalidar com o provedor no momento de submeter os templates.
8. **Proibido em qualquer nível:** lista comprada, disparo em massa para quem nunca falou com a WH, ferramentas não oficiais que automatizam o WhatsApp Web/celular ("disparadores", extensões de navegador). Isso viola os termos do WhatsApp e pode **banir o número** da WH.
9. **LGPD:** telefone e dados de contrato ficam no WhatsApp/CRM; na planilha do Analista, só primeiro nome ou código (como o Comercial já definiu).

### Como essas regras batem com o funil do Comercial (conferido na versão atual do arquivo)

| ID | Regra | Situação |
|---|---|---|
| **D6** | Quem só comentou e **não respondeu** a D1 não pode receber outra mensagem (1 resposta privada por comentário). | **OK**: o Comercial já restringiu D6 a quem respondeu no direct, até 23h após a última mensagem da pessoa. |
| **D0** | Resposta pública idêntica em massa parece spam. | **OK**: 3 variações (`/d0a`, `/d0b`, `/d0c`); configurar rodízio aleatório no Nível 2. |
| **W1** | Template proativo só com **opt-in registrado**. | **OK**: W1 termina com "posso te mandar por aqui a proposta e os lembretes da degustação? Se em algum momento não quiser mais receber, é só me avisar." No Nível 3 o CRM registra data/hora e texto da resposta positiva; sem isso, nenhum template. |
| **Templates em geral** | Restrição de álcool (regra 7). | **Atenção na submissão**: FA3 e os demais falam de "open bar"/"bar" e "drinks" de forma genérica, sem venda de bebida nem preço, o que se encaixa como serviço para eventos. Ainda assim o Dev deve revisar cada template com o provedor antes de submeter. |
| **FA1–FA7, FP1–FP15** | No Nível 3, mais de 24h após a última mensagem do lead, **só como modelo aprovado**, categoria **marketing** (mais caro); AG3/AG4 como **utilidade**. | **OK**: o funil corrigido pela Revisora já prevê isso. No Nível 1 (envio manual pelo app) essa regra técnica não existe, mas o bom senso é o mesmo. |
| **AG3, AG4** | Lembrete de degustação agendada é o caso típico de **utilidade** (barato). | **OK**: cadastrar como utilidade, sem promoção no texto. |

---

## Nível 1: WhatsApp Business app (hoje, grátis)

**O que entrega:** atendimento padronizado com 2 toques (digita `/` e escolhe), funil visível por etiquetas, resposta automática para quem chega (saudação) e fora do horário (ausência), e o lead chegando com a primeira mensagem já pronta e com a origem marcada.
**O que não entrega:** follow-up automático. O Henrique filtra a etiqueta e manda o `/fa1`, `/fp3` etc. à mão. É a forma mais segura: zero risco de bloqueio, zero custo.

### Arquivos deste nível

| Arquivo | Para quê |
|---|---|
| `respostas-rapidas.csv` | Gerado do funil **já corrigido pela Revisora** (36 IDs). 30 respostas rápidas do WhatsApp (W, Q, AG, FA, FP, F, OB). Colunas `atalho, mensagem`. Abre no Excel/Google Planilhas. |
| `respostas-salvas-instagram.csv` | 10 respostas do direct (D0–D6) para "Respostas salvas" do Instagram (mesmo formato). |
| `gerar_respostas_rapidas.py` | Regera os dois CSVs a partir do arquivo do Comercial. Rodar de novo sempre que o Comercial mudar o texto. |
| `textos-links.txt` | Textos pré-preenchidos dos links wa.me, um por origem (deg, bio, dm, story). |
| `gerar_links.py` | Gera os links wa.me com URL-encode correto. O número entra como argumento. |

**Importante sobre o CSV:** o app WhatsApp Business **não importa CSV** (até onde verificamos); o arquivo é a lista pronta para copiar e colar. Os atalhos são o ID do Comercial em minúsculas (`/w1`, `/ag3`, `/fp15`); quando a mensagem tem variações, ganha letra (`/fp7a` = ainda não fez degustação, `/fp7b` = já fez).

**Não cadastrar ainda** (têm `[PREENCHER]` ou `[CONFIRMAR]`, regra do Comercial): `/ag2`, `/ag3`, `/ag4`, `/fp3`, `/f1`, `/f2`, `/f3`, `/f4`, `/f5`, `/f6`, `/ob1` e, no Instagram, `/d4`. Faltam endereço, horários, valores, sinal e Pix (lista completa na seção "Dados que faltam" do arquivo do Comercial). Pode cadastrar já as outras **19 do WhatsApp** e **9 do Instagram**.
`{nome}`, `{data_evento}` etc. são campos que o Henrique troca na hora de enviar (o app não preenche sozinho).

### Passo a passo (15 minutos no celular)

Os nomes dos menus podem variar um pouco conforme a versão do app.

**Minuto 0–3 · Conta**
1. Instale o **WhatsApp Business** (ícone com "B"). Se o número comercial hoje está no WhatsApp comum, o app oferece migrar a conta mantendo as conversas.
2. Em **Configurações → Ferramentas comerciais → Perfil comercial**: nome "WH Drinks", categoria (Bar / Serviços de eventos), descrição curta, horário de atendimento (sugestão: seg–sáb, 9h–19h; [CONFIRMAR] com o Henrique), Instagram @whdrinks. **Não colocar** endereço do espaço de degustação público se o Henrique preferir mandar só para quem agendou. **Não ativar o Catálogo** com bebidas/preços: a Política Comercial do WhatsApp proíbe vender álcool pelo app (regra 7); se quiser catálogo, só com o **serviço** (pacotes de bar para eventos), sem bebida avulsa.

**Minuto 3–5 · Mensagem de saudação** (vai sozinha para quem fala com a WH pela 1ª vez ou após um tempo sem conversa)
3. **Ferramentas comerciais → Mensagem de saudação** → ativar → colar o texto do **W1** (está em `respostas-rapidas.csv`, atalho `/w1`). Trocar `{nome}` por nada: começar com "Oi! Que bom te ver por aqui 🍸…". Destinatários: "Todos".

**Minuto 5–7 · Mensagem de ausência**
4. **Ferramentas comerciais → Mensagem de ausência** → ativar → "Fora do horário comercial" (usa o horário do Perfil comercial, passo 2) → texto revisado pela Revisora:
   > Oi! Aqui é da WH Drinks 🍸 Agora estamos fora do horário de atendimento (seg a sáb, 9h às 19h). Se quiser, já deixa aqui o tipo de evento, a data, a cidade e o número de convidados, que eu te respondo no próximo horário de atendimento!

   Se o horário real da WH for outro, trocar no texto e no Perfil comercial.

**Minuto 7–10 · Etiquetas do funil**
5. **Ferramentas comerciais → Etiquetas** (ou na aba Conversas, menu ⋮ → Etiquetas). Criar as 11 da seção 6 do arquivo do Comercial, com as cores sugeridas: `1 · Novo lead`, `2 · Qualificado`, `3 · Degustação marcada`, `4 · Degustação feita`, `5 · Proposta enviada`, `6 · Negociação`, `7 · Fechado`, `8 · Perdido`, `Origem: comentário`, `Origem: direct`, `Origem: story`.
6. Rotina diária (2 min), só de seg a sáb entre 9h e 19h: filtrar `1 · Novo lead`, `2 · Qualificado` e `5 · Proposta enviada`, ver quem está sem resposta há 1, 3 ou 7 dias (pós-proposta: 1, 3, 7 ou 15) e mandar o `/fa…` ou `/fp…` correspondente. Se a pessoa respondeu ou pediu para não receber mais, a sequência para.

**Minuto 10–13 · Respostas rápidas (comece pelas 5 que mais usa)**
7. **Ferramentas comerciais → Respostas rápidas → +** → em "Mensagem" cole o texto, em "Atalho" digite o atalho **sem a barra** (ex.: `w1`). Comece por `w1`, `q1`, `fa1`, `fa3`, `fa7`. O resto (até 19 liberadas) dá para cadastrar depois com calma, copiando do CSV aberto no computador e usando o WhatsApp Web.
8. Para usar: na conversa, digite `/` e escolha a resposta. Troque `{nome}` e os outros campos antes de enviar.

**Minuto 13–15 · Link na bio e no direct**
9. Gere os links com o número real **no computador** (o número nunca fica salvo no código):
   ```
   python3 gerar_links.py 55DDDNUMERO --arquivo textos-links.txt --csv links.csv
   ```
   O Henrique roda isso (ou passa o número ao CEO na conversa para o Dev rodar). **Não commitar** `links.csv` com o número real se o repositório for compartilhado.
10. Instagram → **Editar perfil → Links** (ou botão de contato WhatsApp): colocar o link **ORC_BIO**. No direct, o D1 usa o link **DEG**; o D2/D4/D5 usam **ORC_DIRECT**; o D3 usa **ORC_STORY**.
11. Teste: abra o link no celular de outra pessoa, envie a mensagem e confira que a saudação chegou e que dá para ver a origem `(deg)`, `(bio)`, `(dm)` ou `(story)` no fim da 1ª mensagem. Dê a etiqueta de origem certa.
12. Instagram (opcional, 5 min a mais): **Configurações → Ferramentas para empresas/criadores → Respostas salvas** e cadastrar as do `respostas-salvas-instagram.csv` (`d1`, `d2`, `d3a`…), trocando `{link_whatsapp}` pelo link certo. O D1 vai como resposta privada ao comentário: **1 mensagem só**; se a pessoa não responder, não mande mais nada.

### Links wa.me: como funcionam e teste

- Formato: `https://wa.me/<DDI+DDD+número só com dígitos>?text=<texto codificado>`.
- O texto precisa de URL-encode completo: espaço vira `%20`, `ç` vira `%C3%A7`, emoji vira bytes UTF-8 (`🍸` = `%F0%9F%8D%B8`), quebra de linha `%0A`, e `& ? # + %` são escapados (senão cortam o texto).
- Todos os textos contêm "Vim pelo Instagram", que é o gatilho do W1 no funil do Comercial. O sufixo `(deg)/(bio)/(dm)/(story)` atende à sugestão do Comercial de medir a origem até o contrato.

Saída real do teste, com **número fictício 5548999999999 (não é real)**:
```
[DEG] Oi! Vim pelo Instagram, quero agendar minha degustação 🍸 (deg)
  https://wa.me/5548999999999?text=Oi%21%20Vim%20pelo%20Instagram%2C%20quero%20agendar%20minha%20degusta%C3%A7%C3%A3o%20%F0%9F%8D%B8%20%28deg%29

[ORC_BIO] Oi! Vim pelo Instagram e quero um orçamento de open bar 🥂 (bio)
  https://wa.me/5548999999999?text=Oi%21%20Vim%20pelo%20Instagram%20e%20quero%20um%20or%C3%A7amento%20de%20open%20bar%20%F0%9F%A5%82%20%28bio%29

[ORC_DIRECT] Oi! Vim pelo Instagram e quero um orçamento de open bar 🥂 (dm)
  https://wa.me/5548999999999?text=Oi%21%20Vim%20pelo%20Instagram%20e%20quero%20um%20or%C3%A7amento%20de%20open%20bar%20%F0%9F%A5%82%20%28dm%29

[ORC_STORY] Oi! Vim pelo Instagram e quero um orçamento de open bar 🥂 (story)
  https://wa.me/5548999999999?text=Oi%21%20Vim%20pelo%20Instagram%20e%20quero%20um%20or%C3%A7amento%20de%20open%20bar%20%F0%9F%A5%82%20%28story%29
```
Outros usos: `python3 gerar_links.py 5548999999999 --texto "linha 1\nlinha 2"` (o `\n` vira quebra de linha). Aceita `+55 (48) 99999-9999` e limpa os símbolos; recusa número curto/inválido (sai com erro, código 2).

---

## Nível 2: automação do Instagram (comentário → direct)

**Fluxo:** pessoa comenta "DEGUSTAÇÃO" (ou "degustacao", "Degustação 🍸") no carrossel → a ferramenta responde o comentário em público com uma das 3 variações do **D0** → manda **1 resposta privada** com o **D1** e o link **DEG** → se a pessoa responder no direct, abre janela de 24h e a conversa passa para o Henrique (D5 é manual no funil) → se clicar no link, cai no WhatsApp com a mensagem pronta (Nível 1 assume).
Extras do mesmo nível: D2 (nova conversa no direct), D3 (resposta a story) e D4 (palavras "preço", "valor", "quanto custa", "orçamento"; só depois de preencher o [PREENCHER]/[CONFIRMAR]) como respostas automáticas por palavra-chave, **todas dentro da janela de 24h** aberta pela mensagem da pessoa.

**Opções:**
- **ManyChat** (parceiro oficial da Meta, usa a API oficial do Instagram). Plano Pro, que é o usado para Instagram, custa **~US$ 29/mês (anual) ou ~US$ 39/mês (mensal)** no modelo de preços novo, válido desde 02/03/2026, e sobe com o número de contatos ativos. Contas antigas ainda podem aparecer com "a partir de US$ 15". Há teste grátis de 14 dias. **Estimativa: confirmar na página de preços antes de assinar.** [6][7][8]
- **Ferramentas nativas da Meta** (Meta Business Suite → Caixa de entrada → Automações): respostas automáticas e perguntas frequentes no direct, grátis. **Não confirmamos** se a versão atual faz "comentário com palavra-chave → direct" no Instagram; o Henrique pode checar na conta em 2 minutos. Se fizer, cobre D0/D1 sem custo.
- Ferramentas não oficiais (que fazem login com a senha do Instagram ou simulam cliques): **não usar**, risco de bloqueio da conta.

**Regras da Meta que a configuração tem que respeitar:** 1 resposta privada por comentário, até 7 dias depois do comentário; sem 2ª mensagem se a pessoa não respondeu (por isso **D6 só para quem já respondeu**); resposta pública com variação; botão/palavra para falar com humano ("fala com o Henrique"). [4][5]

**O que o Henrique precisa ter/fazer:** conta do Instagram profissional (Empresa ou Criador) ligada a uma Página do Facebook; criar a conta no ManyChat e **ele mesmo** conectar o Instagram (login dele, nada de senha passada para a agência); ativar "Permitir acesso a mensagens" nas configurações de privacidade do Instagram (Mensagens → Ferramentas conectadas). O Dev então monta o fluxo dentro do ManyChat a partir do `respostas-salvas-instagram.csv`, deixa **desativado**, e só liga com "aprovado" do Henrique.

**Setup:** 1 a 2 h. **Teste antes de ligar:** comentar "DEGUSTAÇÃO" com uma conta pessoal de teste num post e conferir D0, D1, o link e o rodízio das variações.

---

## Nível 3: WhatsApp Business Platform (API oficial) + CRM

**Fluxo:** lead chega pelo link wa.me → CRM cria o contato com origem (`deg/bio/dm/story`) e envia o **W1** (com pergunta de opt-in) → Henrique qualifica no CRM (Q1–Q4, AG1, AG2 continuam **manuais**, como o Comercial definiu) → CRM agenda **AG3** (véspera) e **AG4** (no dia) como modelos de **utilidade** → se o lead some, CRM dispara **FA1/FA3/FA7** ou **FP1/FP3/FP7/FP15** como modelos aprovados, **só em seg–sáb 9h–19h** e **para na hora que o lead responde** ou pede para sair → etiquetas viram etapas do funil no CRM → exportação semanal (sem telefone) para o Analista.

**Peças:**
1. **Provedor oficial (BSP) ou CRM que já tenha a API oficial embutida.** No Brasil há vários (CRMs de vendas com WhatsApp oficial e provedores de mensageria). **Não cotamos preços de provedor nesta rodada**: pedir 2 ou 3 cotações e exigir que seja "API oficial / WhatsApp Business Platform / Cloud API", não "WhatsApp Web automatizado".
2. **Conta no Gerenciador de Negócios da Meta** verificada, com o número comercial registrado.
3. **Número:** perguntar ao provedor se ele oferece "coexistência" (usar o mesmo número no app WhatsApp Business e na API). **Não verificamos**; se não houver, o número sai do app e passa a funcionar só pelo CRM.
4. **Modelos (templates) para aprovação:** AG3, AG4 (**utilidade**); FA1, FA3, FA7, FP1, FP3, FP7a, FP7b, FP15 (**marketing**). Todos descrevendo **serviço de bar para eventos**, sem venda/catálogo de bebida (regra 7). Variáveis `{nome}` etc. viram `{{1}}`, `{{2}}`. A Meta pode recusar, pausar ou reclassificar um modelo a qualquer momento. [1]
5. **Opt-in registrado** no CRM (data/hora, texto aceito no W1) como condição para qualquer template, e palavra de saída ("PARAR"/"não quero mais") que tira o lead de todas as sequências.

**Custo Meta por mensagem (estimativa, sujeito a mudança):** desde 01/07/2025 a Meta cobra **por mensagem entregue**, não mais por conversa; modelo de utilidade dentro da janela de 24h é grátis; respostas de atendimento dentro da janela são grátis segundo guias de parceiros; preços podem mudar a cada trimestre; contas do Brasil podem ser faturadas em reais. [9][10][11] Tabela de terceiros com vigência 01/07/2026 para o Brasil: **marketing ≈ R$ 0,32/mensagem, utilidade ≈ R$ 0,035/mensagem** [12]; outras fontes dão números diferentes (ex.: US$ 0,0625 marketing) [13]. **Não conseguimos abrir a tabela oficial da Meta nesta sessão** (o site developers.facebook.com está fora da rede liberada); conferir lá antes de orçar.
Conta de padeiro (estimativa): 100 leads/mês, cada um recebendo em média 4 follow-ups de marketing + 2 lembretes de utilidade ≈ 400 × R$ 0,32 + 200 × R$ 0,035 ≈ **R$ 135/mês de Meta**, mais a mensalidade do provedor/CRM.

**Setup:** 1 a 3 semanas (verificação da empresa, registro do número, aprovação de modelos, montagem do fluxo, testes com número de teste do provedor).

**O que o Henrique precisa configurar (o Dev não faz por ele):** escolher e assinar o provedor; fazer a verificação da empresa na Meta com os dados dele; gerar a chave/token da API **dentro do provedor** e guardar como segredo lá (nunca mandar por chat, nunca em arquivo). Se algum script nosso precisar da chave, ela entra como variável de ambiente (ex.: `WHATSAPP_TOKEN`), configurada pelo Henrique.

---

## Como testar / o que foi testado

| Item | Testado? | Como |
|---|---|---|
| `gerar_links.py` | **Sim** | Gerou links com 5548999999999 (fictício); decodifiquei cada link de volta e o texto bateu 100% (acentos, emoji, `& ? # = + %`, quebra de linha); o link de degustação sem sufixo saiu idêntico ao que o Comercial codificou à mão; número inválido é recusado. |
| `gerar_respostas_rapidas.py` / CSVs | **Sim** | Extraiu os 36 IDs da tabela do Comercial (40 mensagens contando variações), atalhos únicos, sem acento; lista de pendentes conferida. |
| Links abrindo no WhatsApp | **Não** | Exige número real e celular. Passo 11 do Nível 1. |
| Cadastro no app WhatsApp Business | **Não** | Feito pelo Henrique no celular. |
| Nível 2 e 3 | **Não** | Nada contratado nem configurado; dependem de aprovação e contas do Henrique. |

Regerar tudo depois que o Comercial preencher os `[PREENCHER]`:
```
cd projetos/open-bar-drinks/automacoes/whatsapp
python3 gerar_respostas_rapidas.py ../../comercial/2026-12-01-funil-whatsapp.md .
python3 gerar_links.py 5548999999999 --arquivo textos-links.txt     # fictício, para conferir
```

---

## Fontes (consultadas em 01/12/2026; preços são estimativa e mudam)

1. WhatsApp Business Messaging Policy: https://business.whatsapp.com/policy
2. Meta, Get opt-in for WhatsApp: https://developers.facebook.com/docs/whatsapp/overview/getting-opt-in
3. Infobip, opt-in e janela de atendimento (inclui 72h de Click-to-WhatsApp): https://www.infobip.com/en/blog/how-to-collect-whatsapp-business-opt-ins · https://www.infobip.com/docs/whatsapp/manage-integration/integration-essentials
4. Meta, Instagram Private Replies: https://developers.facebook.com/docs/instagram-platform/private-replies/
5. Meta, Messenger Platform and IG Messaging API Policy: https://developers.facebook.com/docs/messenger-platform/policy/policy-overview
6. ManyChat, Pricing explained: https://manychat.com/blog/manychat-pricing-explained/
7. ManyChat Help Center (billing/novo modelo): https://help.manychat.com/hc/en-us/articles/14281409288604-Billing-FAQ
8. Tidio, ManyChat review (modelo antigo x novo): https://www.tidio.com/blog/manychat-review/
9. Meta, Pricing on the WhatsApp Business Platform: https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing
10. Twilio, mudança de preços de julho/2025: https://support.twilio.com/hc/en-us/articles/30304057900699-Notice-Changes-to-WhatsApp-s-Pricing-July-2025
11. Sleekflow, preços da API (pt-BR): https://help.sleekflow.io/pt_BR/whatsapp/pricing
12. ChatMaxima, WhatsApp API pricing Brazil (jul/2026): https://chatmaxima.com/whatsapp-api-pricing/brazil/
13. Whautomate, WhatsApp API pricing Brazil: https://whautomate.com/whatsapp-business-api-pricing-brazil
14. WhatsApp Business, recursos do app (respostas rápidas, etiquetas, saudação, ausência): https://www.whatsappbusiness.com/products/business-app-features/
15. WhatsApp Business Messaging/Commerce Policy (seção de álcool): https://business.whatsapp.com/policy (não foi possível abrir nesta sessão: host fora da rede liberada; texto conferido via resultados de busca e fontes 16–17)
16. Meta, WhatsApp Business Platform: Policy Enforcement / Violations (cita "Businesses may not transact in the sale of alcohol"): https://developers.facebook.com/docs/whatsapp/overview/policy-enforcement/violations
17. 360dialog, WABA policy enforcement (exceção regional para álcool, com catálogo/pagamento/venda ainda proibidos): https://docs.360dialog.com/partner/partner-hub/waba-profile-and-compliance/waba-policy-enforcement
