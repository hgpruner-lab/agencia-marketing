# App de checklist de eventos

Página única (`index.html`) que transforma a planilha `../modelo-checklist-original.xlsx` em um checklist para o celular. O link fica com o Henrique e não entra neste repositório (o GitHub é público).

**Fluxo:** criar evento → informar bartenders → tocar nos drinks da carta e conferir os copos → o app sugere as quantidades → ajustar → marcar "separado" → copiar a lista → depois do evento, conferir a volta.

**Regras (todas da planilha, menos o gelo):**
- Kit por bartender × número de bartenders. Os "caso seja necessário" aparecem como opcionais e só contam depois de tocar em "Levar".
- Destilados: meta de 12 L por bartender (8 L + 4 L de margem, 5 horas). O app não divide entre as bebidas.
- Gelo: 6 kg × bartenders × horas de bar (regra do Henrique, 23/12). As horas vêm com 5. Evento salvo antes disso usa 5 só na conta; se já passou, o gelo não aparece.
- Se o evento não tem 5 horas, a meta de destilados não muda, só avisa que é para 5 horas.
- Copos: 12 × drinks que usam aquele copo × bartenders.
- Item sem regra fica sem quantidade. O que foi mudado à mão nunca é trocado pela sugestão.
- Categoria sem nada escolhido gera o aviso "Você ainda não olhou", até ele escolher algo ou tocar em "Não vou levar nada desta categoria" (campo `sem_<categoria>` no evento).

**Carta de drinks** (constante `CARTA`, no começo do script): os 20 drinks do orçamento e do site, mais o Rosé Breeze. É uma cópia: se a carta mudar no site, mude aqui também.
- Os itens que a receita e a guarnição citam entram na lista sem quantidade, com "para: Mojito". Isso é calculado na hora, não é gravado. Item em que ele mexeu (`lev`, `q`, `ok`) fica mesmo se o drink sair.
- Item que não está na planilha fica em `FORA` (ids `c-...`).
- O copo é sugestão tirada da foto (`cs` no drink) até ele escolher; a escolha vale para os próximos eventos (`config/copos`).
- "Outro copo" grava `copo:'outro'` e, se tiver nome, `cn`: vira o item `k-...` em Copos, com a mesma regra dos 12. Sem nome, não conta.
- Cada sabor de caipirinha conta como um drink na regra dos copos.
- O bloco "Falta resolver" junta tudo que está pendente no evento: item sem quantidade, drink sem copo, caipirinha sem sabor, item já separado que entrou em outro drink (`okp` guarda para quais drinks ele valia) e ingredientes de drink à mão (`ing` = já coloquei). "Levar sem contar" grava `sc` no item.
- Drink digitado à mão, inclusive nos eventos antigos, não marca nada.

**Dados:** banco da própria página (capability `db`): `eventos/<id>`, `eventos/<id>/itens/<item>` `config/kits` e `config/copos`. Só grava os campos que mudaram, para dois celulares usarem juntos. Uma cópia fica no celular e o que faltar enviar sai quando a internet volta. Nenhum dado de cliente fica no código.

**Cuidado ao editar:** o id do item sai do nome dele (`CAT`, no começo do script). Trocar um nome depois que há eventos salvos faz esse item perder a marcação.

**Testar** (banco falso, não mexe nos dados reais), com `NODE_PATH=/opt/node-tools/node_modules`:
- `node teste.js <pasta das capturas>`: o app todo e os dados da versão 1.
- `node teste-carta.js <pasta das capturas>`: a carta, os avisos e os dados das versões 2 e 3. `PARTE=site|escolher|itens|antigo|v3|resolver|gelo|outro|telas` roda só um pedaço; `SITE=<cópia do index.html do site>` compara a carta com o site.
- `teste-dados-v1.json`, `-v2` e `-v3` são dados inventados, gravados pelas versões anteriores.
