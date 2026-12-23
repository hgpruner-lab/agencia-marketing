# Revisão: app de checklist de eventos

**Veredito: ✅ APROVADO.** Nenhum erro que impeça o uso.

Peça: `estoque/app-checklist/index.html`. Fonte: `estoque/modelo-checklist-original.xlsx`.

## O que foi conferido
- **Itens:** 113 na planilha, 113 no app, nas mesmas 15 categorias, inclusive nas colunas que trocam de título no meio. Só mudou a grafia (ex.: "Cramberry" virou "Cranberry").
- **Kit por bartender:** as 24 linhas batem. Os 8 "caso seja necessário" entram como opcionais. A aba de kits de decoração só tem os títulos, sem conteúdo.
- **Contas:** 1 bartender = 6 coqueteleiras, 4 dosadores, 12 copos por drink, 12 L de destilados. 3 bartenders = 18, 12, 36 e 36 L.
- **Uso em 390x844, claro e escuro, com banco falso:** criar, ajustar, marcar, falta separar, copiar, conferir a volta, duplicar, apagar, desfazer e trazer de volta funcionaram, sem erro de script.
- **Teste do Dev:** também rodado, tudo passou (inclui sem internet e dois celulares).
- **GitHub público:** sem link do app, dado de cliente, preço ou dado financeiro no app, no teste, no LEIAME e na planilha (comentário e propriedades incluídos).

**Não testado:** iPhone/Safari de verdade e o banco real.

## Erros que impedem o uso
Nenhum.

## Melhorias opcionais (Dev), por prioridade
1. **"Tudo separado" pode enganar** (visto no código). O botão só conta itens com quantidade. Se bebidas e frutas ainda estão em "Escolher", ele diz "Tudo separado" mesmo assim. Sugestão: avisar "Faltam escolher: Frutas, Licores...".
2. **Cancelar a duplicação não cancela.** A cópia "(cópia)" continua na lista. Sugestão: criar só ao salvar, ou trocar "Cancelar" por "Voltar".
3. **Conteúdo dos Kits 1, 2 e 3 escondido** no botão "⋯". Sugestão: mostrar "Toque para dizer o que tem neste kit".
4. **"Editar evento", "Conferir a volta" e "Duplicar" ficam no fim da tela**, depois de 15 categorias. Sugestão: pôr "Editar" no topo.
5. **Textos:** "Mais 7 itens que não vão" ficaria melhor como "Ver outros 7 itens"; "Adicionar item próprio" como "Adicionar outro item".
6. **Convidados aparece "0"** ao editar um evento em que ficou vazio. Deixar em branco.
7. **iPhone desatualizado:** as cores usam `light-dark()`, que Safari antigo não entende. Incluir cores de reserva.

---

# Revisão 2: carta de drinks no checklist

**Veredito: 🔧 AJUSTAR (REPROVADO).** O app diz "Tudo separado" e copia a lista com quantidade faltando, sem avisar.

Só a parte nova, em Chromium 390x844 com banco falso. Não testado: iPhone/Safari de verdade, banco real e comparação com o site.

## Impede o uso (Dev)
1. **Quantidade faltando passa sem aviso.** Teste: Bar misto, 2 bartenders, todos os itens marcados sem preencher e as outras categorias em "não vou levar". Resultado: "38 de 38 separados", "Tudo separado" e "Lista copiada", com 18 itens sem número. Na lista sai só "- Rum".
   Corrigir: aviso "Falta a quantidade de 18 itens" no evento e ao copiar, com toque que leva a eles; não mostrar "Tudo separado" nem "Pronto" enquanto houver algum; na lista, escrever "- Rum: falta a quantidade".
2. **Drink sem copo não entra na conta dos copos, sem aviso.** No Bar misto e nos clássicos, Moscow Mule e Gin Tônica vêm sem copo, e o campo diz "opcional". Com 2 bartenders são 48 copos a menos. Corrigir: avisar "Sem copo: Moscow Mule, Gin Tônica" na tela Copos, no evento e ao copiar.
3. **Caipirinha sem sabor pode ser salva.** Aparece "Toque nos sabores", mas o "Pronto" segue e nenhuma fruta da caipirinha entra; se outro drink pede limão, nada avisa depois. Corrigir: pedir o sabor antes de seguir ou manter o aviso no evento.

## O que passou
- Os 3 atalhos marcam os drinks e sabores certos. Drink surpresa, troca de copo e salvar funcionam.
- Tirar o Mojito: hortelã e xarope simples saem; rum com 4 L fica; conhaque do Alexander fica.
- Receitas: os 21 drinks pedem tudo o que a receita do `index.html` cita, com uma dúvida (Penicillin, abaixo).
- Eventos v1 e v2: mesmas contagens e quantidades da versão anterior, e abrir não altera o banco. Só muda o texto novo (nomes dos drinks e "para:").
- Arquivos da pasta: sem link do app, dado de cliente, custo ou preço.
- `teste-carta.js` do Dev: tudo passou, mas não cobre os 3 pontos acima.

## Confirmar com o Henrique
- **Penicillin:** a receita diz "limão"; o app pede só limão siciliano.
- **Itens que não estão no texto da receita do app** (o Dev diz que vêm da guarnição do site): hortelã no Moscow Mule, laranja no Cosmopolitan, limão no Gin Tônica, noz-moscada no Alexander, anis-estrelado no Penicillin, grãos de café no Espresso Martini, açúcar na caipirinha de limão.

## Melhorias (Dev)
1. Item já separado não reabre quando entra outro drink que o usa: limão com 2 kg continuou pronto depois de somar Mojito e Bramble. Avisar "Entrou drink novo, confira".
2. Tocar + e depois − em item pedido leva a zero, e ele sai da conta. Voltar para "?".
3. Drink surpresa em aberto ou digitado à mão não pede ingrediente: lembrar de incluir.
4. O "?" é discreto: destacar o campo e escrever "Preencha".

---

# Revisão 3: correções da carta de drinks

**Veredito: 🔧 AJUSTAR (REPROVADO por 2 pontos pequenos).** Os 3 itens da revisão 2 foram corrigidos; as correções deixaram estes dois.

Teste próprio em Chromium 390x844 com banco falso, mais `teste.js` e `teste-carta.js` do Dev (tudo passou).

## Falta corrigir (Dev)
1. **Ele fica preso em "Sem copo".** O aviso só sai escolhendo um dos 6 copos da lista. Se o Moscow Mule vai em caneca, não há opção: adicionei "Caneca de cobre: 24" em Copos e o evento continuou em "Falta resolver". A única saída é escolher um copo errado, que soma 24 copos à toa com 2 bartenders. E o campo ainda diz "opcional".
   Corrigir: opção "Outro copo / não precisa contar" no campo, que tira o aviso; trocar o texto por "Qual copo?".
2. **Copiar não avisa do item já separado que ganhou outro drink.** Com "Confira a quantidade de 3 itens" pendente no evento, copiar mostrou só "Lista copiada".
   Corrigir: incluir esse aviso no painel de copiar. Pelo código, falta também o da caipirinha sem sabor (evento salvo antes da correção).

## Conferido e certo
- **Bar misto, 2 bartenders, sem número:** o círculo pede a quantidade nos 21 itens. O evento mostra "Falta a quantidade de 21 itens" e "Falta separar (21)"; "Tudo separado" não aparece.
- **Copiar com pendência:** avisa quantidade e copo, e os 21 itens saem com "(falta a quantidade)".
- **Drink sem copo:** avisa "Sem copo: Moscow Mule, Gin Tônica" no evento e ao copiar.
- **Caipirinha sem sabor:** não passa do "Pronto".
- **Item separado que ganha outro drink:** somar Bramble avisou gin, xarope simples e limão; "Já conferi, está certo" tira o aviso. Funciona também por "Editar evento".
- **Tudo certo:** com números e copos preenchidos, chega em "Tudo separado", sem aviso.
- **Eventos v1 e v2:** nenhum aviso novo, mesma conta, banco intacto; lista da v2 idêntica.
- **Arquivos da pasta:** sem link do app, preço ou dado de cliente.

Não testado: iPhone/Safari de verdade e banco real.
