# App de checklist de eventos

Página única (`index.html`) que transforma a planilha `../modelo-checklist-original.xlsx` em um checklist para o celular. O link fica com o Henrique e não entra neste repositório (o GitHub é público).

**Fluxo:** criar evento → informar bartenders e o copo de cada drink → o app sugere as quantidades → ajustar → marcar "separado" → copiar a lista → depois do evento, conferir a volta.

**Regras (todas da planilha):**
- Kit por bartender × número de bartenders. Os "caso seja necessário" aparecem como opcionais e só contam depois de tocar em "Levar".
- Destilados: meta de 12 L por bartender (8 L + 4 L de margem, 5 horas). O app não divide entre as bebidas.
- Copos: 12 × drinks que usam aquele copo × bartenders.
- Item sem regra fica sem quantidade. O que foi mudado à mão nunca é trocado pela sugestão.

- Categoria sem nada escolhido gera o aviso "Você ainda não olhou", até ele escolher algo ou tocar em "Não vou levar nada desta categoria" (campo `sem_<categoria>` no evento).

**Dados:** banco da própria página (capability `db`): `eventos/<id>`, `eventos/<id>/itens/<item>` e `config/kits`. Só grava os campos que mudaram, para dois celulares usarem juntos. Uma cópia fica no celular e o que faltar enviar sai quando a internet volta. Nenhum dado de cliente fica no código.

**Cuidado ao editar:** o id do item sai do nome dele (`CAT`, no começo do script). Trocar um nome depois que há eventos salvos faz esse item perder a marcação.

**Testar:** `NODE_PATH=/opt/node-tools/node_modules node teste.js <pasta das capturas>` (usa um banco falso, não mexe nos dados reais). `teste-dados-v1.json` são dados inventados, gravados pela primeira versão, para garantir que eventos antigos continuam abrindo.
