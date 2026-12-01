# Revisão: automação Instagram → WhatsApp (entrega do Dev)

**Projeto:** open-bar-drinks (WH Drinks) · **Revisora** · 01/12/2026
**Peças:** `projetos/open-bar-drinks/automacoes/whatsapp/` (README.md, mensagem de ausência, respostas-rapidas.csv, respostas-salvas-instagram.csv, textos-links.txt, gerar_links.py, gerar_respostas_rapidas.py)
**Base:** `briefing.md`, funil aprovado `comercial/2026-12-01-funil-whatsapp.md` e meu parecer `revisoes/2026-12-01-funil-whatsapp.md`.

## O que conferi e está certo
- **CSVs batem com o funil aprovado:** regerei os dois arquivos a partir da versão atual do funil e o resultado é idêntico (30 do WhatsApp + 10 do Instagram = 40 mensagens dos 36 IDs). A pendência 2 do meu parecer (CSVs antigos) está resolvida.
- **"Pode cadastrar já" sem [PREENCHER]/[CONFIRMAR]:** o script lista como pendentes exatamente `/d4, /ag2, /ag3, /ag4, /fp3, /f1, /f2, /f3, /f4, /f5, /f6, /ob1`, igual ao README. As 19 do WhatsApp e as 9 do Instagram liberadas não têm marcação. Observação: `/ag1` e `/q3` afirmam "espaço em Florianópolis" (dado nº 2 do funil, ainda a confirmar). O briefing diz Florianópolis/SC, então podem ser cadastradas, mas o Henrique confirma o endereço antes de usar.
- **gerar_links.py:** sem número real e sem segredo (só o número fictício 5548999999999, avisado como fictício). Testei: o encode sai correto e um número inválido é recusado com código 2. O script não envia nada.
- **Custos:** todos marcados como estimativa, com fonte numerada e data de consulta (01/12/2026). O texto diz que não conseguiu abrir a tabela oficial da Meta e manda conferir antes de orçar. A conta de 100 leads, ≈ R$ 135/mês, está certa (400 × 0,32 + 200 × 0,035).
- **Regras da Meta coerentes com meu parecer:** 24h no IG contadas da última mensagem da pessoa, 1 resposta privada por comentário em até 7 dias, D6 só para quem respondeu, template fora da janela (FA/FP = marketing, AG3/AG4 = utilidade), opt-in registrado no W1 e saída com "PARAR". O Dev acrescentou a **regra 7 (bebida alcoólica)**, que estava pendente: serviço de bar para eventos, sem catálogo nem venda de bebida, sem nome de bebida nos templates de marketing e com o aviso de +18.
- **Segurança:** token só no provedor ou em variável de ambiente, ManyChat conectado pelo próprio Henrique e nada ativado.

## Correções feitas direto no README
1. **Regra 1 (72h do Click-to-WhatsApp):** dizia "janela estendida de 72h", o que dá a entender que se pode mandar texto livre por 72h. Corrigi para: as 72h são de mensagens **grátis**. Isso muda só o custo; o texto livre continua valendo só nas 24h.
2. **Regra 4 (Human Agent):** "resposta manual até 7 dias" ficou como "resposta feita por uma pessoa (nunca por automação) até 7 dias depois da última mensagem do cliente".
3. **Mensagem de ausência:** "te respondo **logo cedo**" era uma promessa que falha no sábado à noite e no domingo. Troquei por "no próximo horário de atendimento" e acrescentei "Se quiser," para soar menos como ordem. Tirei a nota "passar pela Revisora antes" e o horário seg–sáb 9h–19h ficou marcado para confirmar com o Henrique (no funil, esse é o horário dos follow-ups, não necessariamente o de atendimento).
4. **Passo 6 (rotina de follow-up):** acrescentei "só seg–sáb, 9h–19h", a etiqueta `2 · Qualificado` (o FA1 também vale para ela, conforme o funil) e "parou de responder ou pediu para sair, a sequência para".
5. **Passo 12:** acrescentei que o D1 é a resposta privada ao comentário, **1 mensagem só**, e que não se manda mais nada se a pessoa não responder.
6. **Nível 2:** dizia que a ferramenta "pode seguir (D5)". No funil, o D5 é **manual**, então corrigi para "passa para o Henrique". O D4 automático ficou condicionado a preencher o [PREENCHER]/[CONFIRMAR]. Na tabela-resumo, o Nível 2 agora diz "D0, D1, D2, D3, D6; D4 depois de preenchido".
7. **`.gitignore` da raiz:** acrescentei `**/automacoes/whatsapp/links.csv` para o arquivo com o número real nunca ir para o repositório.

## Observações (não bloqueiam)
- Um contato novo fora do horário recebe ausência + saudação (W1) juntas e as perguntas aparecem repetidas. É aceitável no Nível 1. Se incomodar, o Henrique pode encurtar a ausência depois.
- A saudação reenvia o W1 para quem ficou 14 dias sem conversar, inclusive um lead em negociação. O Henrique não precisa mandar `/w1` à mão para quem já recebeu a saudação.
- O passo 9 (rodar Python) não é para leigo: no passo a passo final, o Henrique só passa o número ao CEO e o Dev gera os links.

## Pendências (dependem do Henrique, não do texto)
1. Número do WhatsApp comercial (para gerar os links DEG, ORC_BIO, ORC_DIRECT e ORC_STORY).
2. Horário real de atendimento (perfil + ausência).
3. Os [PREENCHER]/[CONFIRMAR] do funil, para liberar as 12 mensagens bloqueadas.

## Veredito
✅ **APROVADO** com as correções pequenas aplicadas pela Revisora. O Nível 1 pode ser montado hoje, com as 19 + 9 mensagens liberadas. Os Níveis 2 e 3 só com "aprovado" do Henrique.
