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
CTA = ("Solicite seu", "*orçamento*", "Link na bio")   # o WhatsApp ja vem na linha de baixo
WA = "(48) 99960-2898"
V = {}

V['P01'] = dict(  # G1-01 · posta seg 14/12 12h · brutos IMG_8032..8041 (sexta 11/12), todos takes do G1-01
    # fundo de bar atras dele (recorte + composicao em ../g1-recorte/), legenda no peito, lista no alto
    comp=True, seal=False, icon_dur=1.9, dy={},
    layout=dict(title=200, capaTitle=318, cap=1262, note=1474, mod=1570, icon=[862, 640]),
    titles=[["Open bar de evento grande", "dá errado *na fila*"], ["Onde o open bar de", "evento grande *dá errado*"], ["*Fila* no bar do", "seu evento grande?"]],
    title_out=2.3,
    cta=CTA, wa=WA,
    segs=[
        ('8032', 0.58, 5.45, WIDE, 'cold', "Open@0.68 bar@0.98 de@1.22 evento@1.32 grande@1.68|2.25 sempre@2.48 peca@2.88 no@3.30 mesmo@3.44 ponto,@3.84|4.25 a@4.66 *fila.@4.94|5.33",
         [(4.62, (1.1, .5, .5))]),
        ('8034', 0.60, 2.42, (1.06, .5, .5), 'cold', "A@0.71 fila@0.85 tem@1.15 *três@1.37 *causas.@1.77|2.30", []),
        ('8036', 0.72, 4.42, WIDE, 'cold', "Um.@0.81|1.17 Pouca@1.65 gente@2.00 no@2.34 *balcão@2.46 para@3.02 o@3.26 tamanho@3.32 do@3.74 público.@3.88|4.28", []),
        ('8038', 0.62, 4.27, (1.06, .5, .5), 'cold', "Dois.@0.70|1.23 *Cardápio@1.59 comprido@2.10 demais@2.68 na@3.20 hora@3.36 do@3.58 *pico.@3.76|4.16", []),
        ('8038', 4.56, 12.75, WIDE, 'cold', "10@4.66 drinks,@5.14 12@5.60 drinks,@6.04|6.55 as@6.74 pessoas@6.88 demoram@7.26 muito@7.70 tempo@8.02 para@8.32 poder@8.54 escolher@8.82 o@9.23 drink@9.29|9.58 e@9.95 assim@10.07|10.52 *congestiona@10.83|11.87 o@12.27 bar.@12.37|12.62",
         [(10.80, (1.08, .5, .5))]),
        ('8039', 0.58, 4.95, (1.06, .5, .5), 'cold', "Três.@0.66|1.17 Bartender@1.50 que@2.20 para@2.42 de@2.74 fazer@2.88 drink@3.26 para@3.80 buscar@4.00 *gelo.@4.44|4.80", []),
        ('8040', 0.38, 15.55, WIDE, 'cold', "Na@0.45 *WH@0.83 *Drinks@1.05 você@1.45 não@1.73 tem@1.89 esse@2.09 problema,@2.27|2.77 a@3.05 *equipe@3.17 é@3.59 dimensionada@3.67 pelo@4.59 tamanho@4.85 do@5.33 evento,@5.47|5.97 então@6.39 temos@6.73 *barback@7.45 para@8.07 repor@8.29 o@8.67 gelo,@8.79 repor@9.29 copos@9.71|10.27 e@10.69 os@10.79 bartenders@10.94 que@11.62 possuem@11.76 mais@12.12 de@12.26 *10@12.34 *anos@12.76 de@12.97 experiência@13.07|13.82 para@14.20 fazer@14.50 os@14.84 drinks.@14.96|15.41",
         [(1.40, (1.07, .5, .5)), (6.30, (1.0, .5, .5)), (12.25, (1.08, .5, .5))]),
        ('8041', 0.40, 6.80, WIDE, 'cold', "Vai@0.53 fazer@0.71 evento@1.01 grande@1.37 e@1.91 não@2.03 quer@2.27 ter@2.51 problemas@2.71 e@3.33 dor@3.39 de@3.57 *cabeça?@3.67|4.24 Solicite@4.55 seu@5.09 *orçamento@5.21 no@5.79 link@5.93 da@6.19 bio.@6.33|6.66",
         [(4.50, (1.08, .5, .5))]),
    ],
    # mapa frase a frase: mapa-animacao-P01.md (tempos abaixo ja no video final, em segundos)
    icons=[(0.9, 'multidao'), (29.39, 'equipe'), (33.67, 'balde'), (38.56, 'dez'), (42.4, 'multidao'),
           (44.76, 'dorcabeca'), (45.95, 'whats'), (47.3, 'seta')],
    notes=[('8038', 6.70, 9.75, 'Orçamento no WhatsApp *(48) 99960-2898*'), ('8040', 13.05, 15.5, '*+500 eventos* realizados em SC')],
    # lista no alto: 3 cartoes vazios que se preenchem; depois viram as 3 respostas da WH (aparece em janelas)
    card=[dict(win=[(6.0, 8.3), (9.9, 12.4), (22.2, 24.3)], head='A fila tem *3 causas*', blank=True,
               items=[dict(t=6.79, n='1', text='Pouca gente no balcão'),
                      dict(t=10.48, n='2', text='Cardápio longo no pico'),
                      dict(t=22.31, n='3', text='Bartender buscando gelo')]),
          dict(win=[(28.45, 29.9), (32.6, 34.4), (38.45, 40.4)], head='Na *WH Drinks*', check=True,
               items=[dict(t=29.39, n='✓', text='Equipe do tamanho do evento'),
                      dict(t=33.67, n='✓', text='Barback repondo gelo e copos'),
                      dict(t=38.56, n='✓', text='Bartenders com +10 anos')])],
    scenes=[dict(k='fila', m='top', s=2.3, e=5.45, mk=dict(stamp=4.33)),
            dict(k='tres', m='top', s=5.45, e=6.1, mk=dict(tres=5.47, causas=5.95)),
            dict(k='balanca', m='pip', s=8.3, e=9.9),
            dict(k='cardapio', m='pip', s=12.4, e=14.05, mk=dict(pico=13.5)),
            dict(k='contador', m='pip', s=14.05, e=16.15, mk=dict(n10=14.1, n12=15.05)),
            dict(k='duvida', m='top', s=16.15, e=19.35),
            dict(k='trava', m='pip', s=19.35, e=22.2, mk=dict(cong=20.28)),
            dict(k='gelo', m='pip', s=24.3, e=27.0),
            dict(k='virada', m='full', s=27.0, e=28.45, mk=dict(check=27.6)),
            dict(k='escala', m='top', s=29.9, e=31.5),
            dict(k='photo', m='photo', s=31.5, e=32.6, src='assets/equipe-p01.jpg'),
            dict(k='repor', m='top', s=34.4, e=36.95, mk=dict(gelo=35.0, copos=35.9)),
            dict(k='photo', m='photo', s=36.95, e=38.45, src='bar-bartender.jpg'),
            dict(k='photo', m='photo', s=40.4, e=41.75, src='drink-alecrim.jpg')],
    plates=[('8041', 0.95, '8041', 4.45, ["Evento grande", "sem *dor de cabeça*"]),
            ('8041', 4.50, '8041', 6.80, ["Solicite seu", "*orçamento*"])],
)

V['P04'] = dict(  # G1-02 · posta qua 16/12 12h · sem print real de cliente: gancho e o tema, sem numero
    titles=[["Quantos *bartenders*", "o seu evento", "grande precisa?"], ["Bartender por convidado:", "*depende de 3 coisas*"], ["E nenhuma delas", "é *o preço*"]],
    cta=CTA, wa=WA, icons=[], segs=[])

V['P08'] = dict(  # G1-03 · posta sex 18/12 18h · lista de 4 com numero na tela (usar notes) + corte do papel de arroz do anuncio A
    titles=[["Comissão de formatura:", "ficou com o bar?", "*Anota isso.*"], ["*4 coisas* para o bar", "da sua formatura"], ["Formatura: não feche", "o bar *sem ver isso*"]],
    cta=CTA, wa=WA, icons=[], segs=[])

V['P10'] = dict(  # G1-04 · posta dom 20/12 11h · os 3 itens escritos na tela (notes)
    titles=[["*3 perguntas* antes", "de aceitar um", "evento grande"], ["Antes de dizer *sim*", "a um evento grande"], ["O que eu pergunto", "*antes de fechar*"]],
    cta=CTA, wa=WA, icons=[], segs=[])


# P01 curto (~42 s, gancho C no principal): sem o trecho "10 drinks, 12 drinks ... congestiona o bar" (14,03 a 22,23 s)
# e tela final de 3 s. Selo do WhatsApp passa para a 2a causa. Quadros: os mesmos do P01 (links), ver g1-recorte/compose.py.
def _curto(v, a=14.0333, b=22.2333):
    import copy
    q = copy.deepcopy(v); d = b - a
    sh = lambda t: t if t < a else (None if t < b else round(t - d, 3))
    sc = lambda t: t if t < a else (round(a, 3) if t < b else round(t - d, 3))   # janelas: encosta no corte
    q['segs'] = [sg for i, sg in enumerate(q['segs']) if i != 4]
    q['titles'] = [v['titles'][2], v['titles'][1], v['titles'][0]]
    q['end'] = 3.0; q['clips_from'] = {'P01c_s%d' % (i + 1): 'P01_s%d' % j for i, j in enumerate([1, 2, 3, 4, 6, 7, 8])}
    q['icons'] = [(sh(t), ic) for (t, ic) in v['icons'] if sh(t) is not None]
    q['notes'] = [('8038', 0.90, 3.65, 'Orçamento no WhatsApp *(48) 99960-2898*'), ('8040', 13.05, 15.5, '*+500 eventos* realizados em SC')]
    q['scenes'] = []
    for x in v['scenes']:
        if sh(x['s']) is None: continue
        y = dict(x); y['s'] = sh(x['s']); y['e'] = sc(x['e']); y['mk'] = {k: sh(t) for k, t in x.get('mk', {}).items()}; q['scenes'].append(y)
    q['card'] = []
    for c in v['card']:
        y = dict(c); y['win'] = [(sc(w0), sc(w1)) for w0, w1 in c['win'] if sc(w1) > sc(w0)]
        y['items'] = [dict(it, t=sh(it['t'])) for it in c['items']]; q['card'].append(y)
    return q
V['P01c'] = _curto(V['P01'])


# ---------------- P01 em UGC (pedido do Henrique 10/12: sem ilustracoes; B-roll REAL cinematografico) ----------------
# V1 = ambiente real dele; V2 = recorte com o fundo do bar da WH mais natural. Gancho C no principal (texto no quadro 0).
# brolls: (inicio, fim, id) no tempo do video final; quadros em $SCR/broll/<id> (../g1-ugc/broll.py)
def _ugc(v, base):
    import copy
    q = copy.deepcopy(v)
    q.update(ugc=True, comp=False, base=base, seal=False, card=[], scenes=[], plates=[], icons=[], icon_dur=1.35,
             titles=[v['titles'][2], v['titles'][1], v['titles'][0]], title_out=2.6, end=4.6, end_delay=1.6,
             layout=dict(title=250, capaTitle=330, cap=1250, note=1470, mod=1590),
             notes=[('8038', 6.70, 9.75, 'Orçamento no WhatsApp (48) 99960-2898'), ('8040', 13.05, 15.5, '+500 eventos realizados em SC')])
    # cortes secos entre takes + punch-in (1.0 -> 1.15) nas palavras fortes
    fr = [WIDE, (1.08, .5, .47), WIDE, (1.08, .5, .47), WIDE, (1.08, .5, .47), WIDE, WIDE]
    pun = {0: [(4.62, (1.15, .5, .47))], 1: [(1.35, (1.15, .5, .46))], 2: [(2.40, (1.12, .5, .47))], 3: [(1.55, (1.14, .5, .46))],
           4: [(10.80, (1.15, .5, .47))], 5: [(4.40, (1.15, .5, .47))],
           6: [(1.70, (1.14, .5, .47)), (6.30, (1.0, .5, .5)), (12.25, (1.15, .5, .47))], 7: [(3.35, (1.15, .5, .46)), (5.15, (1.1, .5, .47))]}
    q['segs'] = [(f, a, b, fr[i], 'cut', txt, pun[i]) for i, (f, a, b, _fr, _tr, txt, _p) in enumerate(v['segs'])]
    q['brolls'] = [(7.65, 9.6, 'balcao'), (11.45, 13.5, 'cardapio'), (20.2, 22.15, 'cheio'), (25.15, 26.6, 'gelo'),
                   (27.0, 28.55, 'whbar'), (29.85, 31.7, 'equipe'), (33.55, 35.9, 'barback'), (38.2, 40.25, 'flair'),
                   (40.4, 41.75, 'preparo'), (48.17, 50.5, 'final')]
    return q
V['P01U1'] = _ugc(V['P01'], 'real')
V['P01U2'] = _ugc(V['P01'], 'bar')
