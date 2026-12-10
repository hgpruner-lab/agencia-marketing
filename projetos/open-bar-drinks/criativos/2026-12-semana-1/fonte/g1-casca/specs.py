# Casca de edicao da G1 (gravacao de sexta 11/12 com o Henrique): P01, P04, P08, P10.
# Mesmo formato dos depoimentos (criativos/2026-12-09-depoimentos/fonte-motion/specs.py):
# seg: (arquivo, inicio, fim, enquadramento inicial, transicao de entrada, palavras, [punches])
# palavras: "texto@inicio" (fim = inicio da proxima); "*" na frente = destaque dourado.
# QUANDO O BRUTO CHEGAR: 1) por os .MOV em ../../brutos-g1/ (fora do git) e trocar P em build.py se preciso;
# 2) transcrever (Scriptivox) e preencher "segs" com os tempos de palavra; 3) ./fazer-tudo.sh P01 ...
# titles: [A, B, C] = 3 variacoes do gancho (A sai no .mp4 principal; B no -ganchoB; C: node render.js Pxx 0 132 <saida> 2)
WIDE = (1.0, .5, .5)
CLOSE = (1.35, .5, .42)
END = 4.0
CTA = ("Solicite seu", "*orçamento*", "Link na bio ou WhatsApp")
WA = "(48) 99960-2898"
V = {}

V['P01'] = dict(  # G1-01 · posta seg 14/12 12h
    titles=[["Open bar de evento grande", "dá errado *na fila*"], ["Onde o open bar de", "evento grande *dá errado*"], ["*Fila* no bar do", "seu evento grande?"]],
    cta=CTA, wa=WA, icons=[], segs=[])

V['P04'] = dict(  # G1-02 · posta qua 16/12 12h · sem print real de cliente: gancho e o tema, sem numero
    titles=[["Quantos *bartenders*", "o seu evento", "grande precisa?"], ["Bartender por convidado:", "*depende de 3 coisas*"], ["E nenhuma delas", "é *o preço*"]],
    cta=CTA, wa=WA, icons=[], segs=[])

V['P08'] = dict(  # G1-03 · posta sex 18/12 18h · lista de 4 com numero na tela (usar notes) + corte do papel de arroz do anuncio A
    titles=[["Comissão de formatura:", "ficou com o bar?", "*Anota isso.*"], ["*4 coisas* para o bar", "da sua formatura"], ["Formatura: não feche", "o bar *sem ver isso*"]],
    cta=CTA, wa=WA, icons=[], segs=[])

V['P10'] = dict(  # G1-04 · posta dom 20/12 11h · os 3 itens escritos na tela (notes)
    titles=[["*3 perguntas* antes", "de aceitar um", "evento grande"], ["Antes de dizer *sim*", "a um evento grande"], ["O que eu pergunto", "*antes de fechar*"]],
    cta=CTA, wa=WA, icons=[], segs=[])
