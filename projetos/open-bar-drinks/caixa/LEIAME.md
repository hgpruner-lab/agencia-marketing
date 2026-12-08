# Caixa da WH Drinks

Painel do caixa da empresa: saldo, faturamento, despesas, lucro e margem, contas a receber e a pagar, e o saldo projetado.

- **Painel (privado, só o Henrique abre):** https://claude.ai/artifact/MVAjW3mr2rPYvemQefVh53
- Quem cuida: o agente **Caixa** (`.claude/agents/caixa.md`).

> Este arquivo fica no GitHub, que é **público**. Aqui só entra a explicação de como funciona.
> Nenhum valor, nome, extrato ou print vai para o repositório: os dados ficam só dentro do painel.

## Ponto de partida

O caixa começa logo após a **última distribuição de lucros**: o primeiro lançamento é o pagamento da internet feito logo depois dela.
- Esse pagamento e tudo depois dele contam; o que veio antes foi apagado do painel (fase fechada).
- O **saldo inicial** é o saldo da conta logo antes desse pagamento e fica guardado no painel (`data_inicio` e `saldo_inicial`).
- Conferência automática: saldo inicial + entradas − saídas do extrato tem que dar o saldo atual do PicPay. O painel mostra "Confere" ou a diferença.
- Numa nova distribuição de lucros, o caixa pode ser reiniciado do mesmo jeito: peça ao CEO.

## O que o painel mostra

- **Cards:** saldo atual da conta, faturamento, despesas, lucro e margem do período, a receber (previsto), a pagar (previsto), distribuição de lucros e quantos lançamentos estão "A classificar" ou para confirmar.
- **Período:** desde o início do caixa (padrão), mês atual, mês anterior, 3 meses ou personalizado (vale para os cards e para as despesas por categoria).
- **Gráficos:** saldo da conta real e projetado, começando no saldo inicial (com as contas previstas pelo vencimento), entradas x saídas por mês e despesas por categoria.
- **A classificar:** bloco em destaque com o que o time não soube classificar, agrupado por quem recebeu ou pagou.
- **Lançamentos:** lista com busca e filtros por categoria, escopo e status. Toque num lançamento para mudar categoria, escopo ou evento.
- **Novo lançamento:** entrada ou saída, já paga/recebida ou prevista, com data ou vencimento e evento.

## Regras dos números

- Só entra nos indicadores o que tem escopo **empresa**.
- **Transferência** (dinheiro do Henrique entrando na conta) não é faturamento nem despesa.
- **Pix recebido da WH Drinks LTDA** é entrada de evento (empresa). Pix enviado para ela é perguntado ao Henrique.
- **Distribuição de lucros** (retirada dos sócios, escopo próprio): não entra em despesas, lucro nem margem; aparece num card à parte e sai do saldo da conta. O Florisvaldo é sócio.
- **Contas pessoais** (escopo "pessoal", ex.: fatura de cartão pessoal e boletos pessoais em aberto): ficam fora de todos os números, cards, gráficos e do saldo projetado; aparecem só na lista, com o filtro "Pessoal".
- **Pagamento pessoal que sair da conta da empresa** entra como Distribuição de lucros, marcado para confirmar.
- **Saldo projetado:** considera só as entradas e saídas previstas da empresa.
- **Cartão de crédito: compra no cartão é despesa; pagamento de fatura não é** — mas só quando as compras daquela fatura estão lançadas uma a uma. Aí o pagamento da fatura vira "Pagamento de fatura" (fora das despesas, sai do saldo). Se as compras não estão lançadas, a fatura conta como despesa ("Cartão de crédito") e fica marcada para confirmar o que tem dentro, para os gastos não sumirem do resultado.
- **Adiantamento ao cartão** (dinheiro da empresa mandado para pagar fatura antes do vencimento) não é despesa: fica fora das despesas e sai do saldo.
- Fatura de cartão pessoal é conta pessoal: fica fora do caixa da empresa.
- Lançamentos **A classificar** ficam fora dos números até o Henrique dizer o que são.
- Faturamento = entradas da empresa já recebidas. Despesas = saídas da empresa já pagas. Lucro = faturamento − despesas. Margem = lucro ÷ faturamento.
- A receber / a pagar = lançamentos previstos da empresa.
- Saldo atual = saldo do PicPay na última importação.
- A fatura do cartão entra como uma saída só ("Cartão de crédito"); as compras dentro da fatura não são lançadas uma a uma, para não contar duas vezes.

## Como classificar (pelo celular)

1. Abra o painel e vá em **A classificar**.
2. Em cada nome, escolha a **categoria** e o **escopo** (empresa, pessoal ou transferência) e, se quiser, o evento.
3. Deixe marcado **"vale para todos de …"** para aplicar a todos os lançamentos daquele nome e o caixa lembrar na próxima importação (vira uma regra).
4. Toque em **Salvar**.

Lançamentos marcados "confirmar" (ex.: mercado, Pix recebido de pessoa física) já estão classificados com um palpite: confira pelo filtro **Status → Para confirmar**.

### Categorias

- Entradas: Evento (sinal), Evento (saldo final), Degustação, Outras entradas.
- Saídas: Bebidas e insumos, Mercado e frutas, Equipe/freelancers, Locação e materiais, Contabilidade, Transporte, Gráfica e impressão, Alimentação, Marketing, Impostos, Contas fixas, Cartão de crédito, Outras saídas.
- Fora da despesa (mas saem do saldo): Distribuição de lucros, Adiantamento ao cartão, Pagamento de fatura.
- Outras: Transferência, A classificar.

## Como lançar

- **Pelo painel:** bloco **Novo lançamento** (ex.: sinal de evento fechado, pagamento em dinheiro, conta que vai vencer).
- **Pelo CEO:** mande os lançamentos para o CEO; o Caixa grava no painel e reaplica as regras.
- **Importar o banco de novo:** peça ao CEO "atualizar o caixa". O Caixa lê o PicPay (só leitura), grava só o que é novo e atualiza o saldo. Para não duplicar, compara data, hora, contraparte e valor (o código da transação do PicPay muda a cada consulta, então não serve sozinho).

## Segurança

- O PicPay é usado **só para leitura**. Ninguém do time faz Pix, pagamento, transferência ou agendamento.
- Só quem edita o painel (o Henrique) pode mudar lançamentos; quem só visualiza não consegue alterar nada.
- Não compartilhe o link do painel: quem tiver acesso vê todos os dados.

## Onde os dados ficam (dentro do painel)

- `data/caixa/lancamentos` — os lançamentos (data, descrição, contraparte, valor, categoria, escopo, status, vencimento, evento, origem, id de origem).
- `data/caixa/regras` — regras "nome → categoria/escopo", com sentido (entrada, saída ou ambos).
- `data/caixa/meta` — saldo atual, data da última atualização, data de início e saldo inicial do caixa.
