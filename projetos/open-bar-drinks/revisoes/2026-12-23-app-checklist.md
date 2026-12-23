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
