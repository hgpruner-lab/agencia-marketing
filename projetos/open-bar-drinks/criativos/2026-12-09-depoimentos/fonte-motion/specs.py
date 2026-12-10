# Roteiro de corte dos 5 depoimentos. Tempos em segundos do arquivo bruto.
# seg: (arquivo, inicio, fim, enquadramento inicial, transicao de entrada, palavras, [punches])
# palavras: "texto@inicio" (fim = inicio da proxima); "*" na frente = destaque em ambar.
# punches: (tempo no bruto, enquadramento)  -> corte de enquadramento sem cortar o audio.
# enquadramento: (zoom, cx, cy) em fracao do quadro bruto.
WIDE = (1.0, .5, .5)
TWO = (1.2, .52, .47)
OLIVE = (1.5, .72, .42)
RED = (1.5, .32, .49)
OLIVE31 = (1.7, .76, .42)  # no IMG_2431 a cliente de vermelho fica mais perto: fecha mais
END = 4.0  # duracao da tela final

V = {}

V['D01'] = dict(
    titles=[["“Será que", "vai *dar certo*?”"], ["*Primeira vez*", "contratando bar"]],
    cta=("Agende sua", "*degustação*", "Link na bio para solicitar orçamento"),
    icons=[('2429', 37.44, 'check'), ('2429', 17.13, 'spark')],
    segs=[
        ('2429', 74.50, 81.33, WIDE, 'cold',
         "A@74.59 gente@74.67 não@74.83 teve@74.93 essa@75.09 *preocupação@75.25 de@76.05 pensar:@76.15 “será@76.77 que@77.01 vai@77.07 dar@77.17 *certo,@77.31 será@77.53 que@77.73 não@77.83 vai?”@78.03|78.40 "
         "E@78.59 olha@78.69 que@78.83 foi@78.89 a@78.99 *primeira@79.03 *vez@79.33 que@79.49 a@79.55 gente@79.57 está@79.69 *contratando.@80.28|81.22",
         [(78.55, OLIVE)]),
        ('2429', 14.90, 18.17, (1.06, .45, .5), 'whip',
         "Desde@14.97 o@15.29 princípio@15.35 a@15.85 nossa@15.91 palavra@16.15 base@16.61 foi@16.93 *segurança.@17.13|18.07", []),
        ('2429', 30.38, 35.40, OLIVE, 'whip',
         "A@30.39 gente@30.44 sabia@30.62 que@30.94 vocês@31.06 iriam@31.60 estar@31.90 aqui@32.04 na@32.17 *hora@32.22 *certa,@32.52|33.09 "
         "que@33.10 os@33.22 *drinks@33.36 iriam@33.80 ser@33.98 *muito@34.50 *bons.@34.98|35.34",
         [(33.10, WIDE)]),
        ('2429', 35.62, 39.70, TWO, 'punch',
         "Tudo@35.68 que@35.88 a@35.94 gente@36.00 está@36.28 servindo@36.66 a@37.12 gente@37.18 *provou@37.44 ali@37.90 na@38.48 *degustação.@38.64|39.53", []),
    ])

V['D02'] = dict(
    titles=[["Por que elas", "*trocaram* de bar?"], ["Mais barato", "*nem sempre* compensa"]],
    cta=("Solicite seu", "*orçamento*", "Pelo link na bio"),
    icons=[('2430', 59.80, 'heart'), ('2430', 45.82, 'spark')],
    notes=[('2430', 41.70, 45.30, 'Na empresa anterior: *sem degustação*')],
    segs=[
        ('2430', 27.15, 29.75, WIDE, 'cold',
         "O@27.25 *barato@27.35 sai@27.95 *caro.@28.20|28.80", [(28.20, TWO)]),
        ('2430', 19.72, 24.18, RED, 'whip',
         "Realmente@19.80 os@20.30 valores@20.40 da@20.88 empresa@21.02 *anterior@22.00 foram@22.72 muito@23.12 mais@23.36 *acessíveis.@23.52|24.12", []),
        ('2430', 35.58, 37.17, TWO, 'whip', "O@35.63 *atendimento,@35.73|37.09", []),
        ('2430', 38.64, 46.95, RED, 'punch',
         "toda@38.67 a@38.81 *infraestrutura,@38.86|40.20 os@40.90 *drinks,@41.04|41.80 a@41.82 *degustação@41.88 que@42.42 não@42.52 houve@42.74 "
         "para@43.42 a@43.54 gente@43.56 ter@43.78 essa@43.90 *segurança.@44.12|45.30 Fez@45.36 toda@45.60 a@45.80 *diferença.@45.82|46.86",
         [(41.82, WIDE), (45.36, TWO)]),
        ('2430', 57.50, 61.20, RED, 'whip',
         "É@57.56 muito@57.68 *claro@58.04 quando@58.90 alguém@59.16 *ama@59.80 o@60.34 que@60.40 *faz.@60.58|61.10", []),
    ])

V['D03'] = dict(
    titles=[["Cliente *exigente*", "recomenda?"], ["Ela *odeia*", "ser cobrada"]],
    cta=("Agende sua", "*degustação*", "Link na bio para solicitar orçamento"),
    icons=[('2431', 43.65, 'check'), ('2431', 26.96, 'spark')],
    segs=[
        ('2431', 28.97, 34.00, WIDE, 'cold',
         "Olha,@29.06 eu@29.30 sou@29.42 uma@29.54 pessoa@29.62 muito@30.06|30.80 *exigente@31.46 e@32.52 eu@32.62 *odeio@32.72 ser@33.22 *cobrada.@33.38|33.96",
         [(31.40, OLIVE31)]),
        ('2431', 34.24, 35.97, TWO, 'punch',
         "Para@34.26 mim,@34.48 ter@34.66 *fornecedores@34.82 *bons@35.60 para@35.78 nós@35.88|35.97", []),
        ('2431', 38.46, 39.72, OLIVE31, 'punch', "é@38.50 um@38.63 *alicerce.@38.77|39.63", []),
        ('2431', 43.20, 49.50, TWO, 'whip',
         "A@43.30 gente@43.35 *recomenda,@43.65|44.50 e@44.90 *recomenda@45.33 *muito.@45.85|46.24 A@46.24 experiência@46.29 que@46.98 eles@47.09 trazem@47.29 "
         "para@47.63 a@47.77 gente@47.83|48.40 são@48.61 muito@48.79 *boas.@49.03|49.42",
         [(46.24, OLIVE31)]),
        ('2431', 23.46, 29.00, RED, 'whip',
         "Realmente@23.52 a@24.12 gente@24.18 vai@24.54 estar@24.72 *passando@24.94 *adiante,@25.38|26.26 não@26.28 tenho@26.46 a@26.86 *menor@26.96 *dúvida@27.40 "
         "de@27.86 que@27.98 isso@28.06 vai@28.22 acontecer.@28.32|28.98",
         [(26.28, TWO)]),
    ])

V['D04'] = dict(
    titles=[["Ela fez o *próprio*", "*drink* na festa"], ["“Eu *nunca* tinha", "feito um drink”"]],
    cta=("Solicite seu", "*orçamento*", "Pelo link na bio"),
    icons=[('2431', 65.54, 'heart'), ('2431', 72.53, 'spark')],
    title_out=2.2,  # depois disso a cliente chega perto da camera e a placa cobriria o rosto
    segs=[
        ('2431', 49.95, 54.85, WIDE, 'cold',
         "Eu@50.02 acabei@50.14 de@50.42 fazer@50.52 esse@50.92 *drink@51.15 aqui,@51.45 galera.@52.10|52.60 E@52.85 eu@52.95 *nunca@53.05 tinha@53.50 feito@53.75 um@54.05 *drink.@54.20|54.75",
         [(52.80, (1.15, .5, .45))]),
        ('2431', 57.50, 58.70, TWO, 'whip', "Além@57.56 de@58.36|58.68", []),
        ('2431', 59.50, 67.30, OLIVE31, 'punch',
         "toda@59.56 a@59.78 *responsabilidade@59.80 que@60.62 eles@60.70 têm@60.92 ali@61.16 com@61.40|61.86 os@62.06 *insumos@62.20 e@62.84 tudo@62.90 mais,@63.12 "
         "eles@63.36 têm@63.54 a@63.66 responsabilidade@63.70 de@64.48 trazer@64.62 pra@65.00 gente@65.16 um@65.46 *bem-estar@65.54 durante@66.16 o@66.48 *evento.@66.56|67.23",
         [(63.36, TWO)]),
        ('2431', 68.60, 73.62, OLIVE31, 'whip',
         "Para@68.65 mim,@68.85 hoje@69.10 eu@69.33 sei@69.45 fazer@69.59 um@69.81 Aperol.@69.89|70.41 Há@70.75 *três@71.39 *semanas@71.61 atrás@71.97 eu@72.33 não@72.39 *sabia.@72.53|73.58",
         [(70.70, WIDE)]),
    ])

V['D05'] = dict(
    titles=[["O único *defeito*", "da festa"], ["Deu até *tristeza*", "quando acabou"]],
    cta=("Agende sua", "*degustação*", "Link na bio para solicitar orçamento"),
    icons=[('2429', 43.96, 'heart'), ('2429', 137.80, 'check')],
    segs=[
        ('2429', 124.36, 126.52, WIDE, 'cold',
         "A@124.41 gente@124.51 até@124.71 tá@124.93 meio@125.05 *triste@125.27 que@125.59 tá@125.67 *acabando.@125.73|126.45", []),
        ('2429', 40.80, 45.66, OLIVE, 'whip',
         "A@40.88 equipe@40.96 também,@41.42 né?@42.00 Teve@42.10 uma@42.38 *aceitação@42.46 *maravilhosa,@42.98|43.74 eles@43.76 *amaram@43.96|44.70 todos.@45.14|45.60",
         [(43.76, TWO)]),
        ('2429', 107.12, 110.86, RED, 'whip',
         "A@107.16 gente@107.22 falou,@107.46 né,@107.82 que@108.06 ia@108.20 ser@108.36 *sucesso@108.52|109.40 e@109.62 *realmente@109.70 está@110.20 sendo.@110.54|110.85", []),
        ('2430', 123.18, 125.32, OLIVE, 'whip',
         "Ano@123.22 que@123.36 vem@123.50|123.90 a@124.00 gente@124.08 está@124.34 com@124.52 *vocês.@124.66|125.29", []),
        ('2429', 135.68, 138.45, TWO, 'whip',
         "Foi@135.72 *muito@135.96 *bom,@136.24 gente.@136.52|136.95 Ano@137.02 que@137.16 vem,@137.30 com@137.56 *certeza.@137.80|138.40", []),
    ])


# ===================== Rodada 3: D06 a D09 + cortes de stories =====================
WA = "(48) 99960-2898"   # WhatsApp comercial (aparece pequeno na tela final dos videos novos)


def _t(seg, trans):
    """mesmo trecho com outra transicao de entrada"""
    return seg[:4] + (trans,) + seg[5:]


V['D06'] = dict(
    titles=[["Ano que vem:", "*10 horas* de bar"], ["De 6 para", "*10 horas* de festa"]],
    cta=("Solicite seu", "*orçamento*", "Pelo link na bio"), wa=WA, title_out=2.3,
    icons=[('2429', 150.73, 'spark')],
    segs=[
        ('2429', 145.72, 147.90, WIDE, 'cold',
         "O@145.78 que@145.83 foi@145.97 *6@146.13 *horas@146.51 esse@146.81 ano@147.07 vai@147.35 ser@147.50|147.86", []),
        ('2429', 148.98, 150.22, TWO, 'punch',
         "*10@149.11 *horas@149.33 no@149.61 ano@149.65 que@149.79 vem.@150.05|150.19", []),
        ('2429', 138.27, 139.46, WIDE, 'whip', "Ano@138.33 que@138.48 vem,@138.56 *10@138.68 *anos.@139.08|139.42", []),
        ('2429', 150.20, 151.52, TWO, 'whip', "10@150.23 anos,@150.26 *10@150.43 *horas.@150.73|151.07 Boa!@151.19|151.45", []),
    ])

V['D07'] = dict(
    titles=[["Elas avisaram a", "*empresa toda*"], ["Prometeram", "*antes* da festa"]],
    cta=("Agende sua", "*degustação*", "Link na bio para solicitar orçamento"), wa=WA, title_out=2.3,
    icons=[('2429', 95.29, 'spark'), ('2429', 111.66, 'check')],
    segs=[
        ('2429', 118.38, 121.62, WIDE, 'cold',
         "E@118.41 falou:@118.43 “cara,@118.73 vai@119.05 ser@119.77 *isso@120.13 e@120.73 vocês@120.77 vão@121.09 *amar”.@121.17|121.56", [(120.70, OLIVE)]),
        ('2429', 96.00, 98.52, RED, 'whip',
         "Inclusive@96.01 na@96.49 *newsletter@96.65 que@97.29 a@97.35 gente@97.41 mandou@97.69 para@97.93 a@98.04 *empresa.@98.07|98.48", []),
        ('2429', 115.34, 116.40, TWO, 'whip', "A@115.37 gente@115.43 postou@115.59 os@115.87 *drinks.@116.01|116.33", []),
        ('2429', 110.84, 112.08, OLIVE, 'punch', "E@110.90 a@110.96 gente@110.98 não@111.16 estava@111.28 com@111.52 *medo.@111.66|112.04", []),
        ('2429', 81.44, 84.70, RED, 'whip',
         "Eu@81.48 acho@81.68 que@81.86 a@81.92 *degustação@81.98 foi@82.54 um@82.70 passo@82.78 muito@83.08 *importante@83.28|84.02 para@84.24 a@84.40 gente.@84.42|84.70", []),
        ('2429', 86.58, 95.99, TWO, 'punch',
         "Porque@86.62 a@86.82 gente@86.88 sentiu@87.10 a@87.56 *segurança@87.64|88.18 e@88.20 a@88.26 gente@88.32 sabia@88.56 que@89.02|89.30 "
         "no@89.56 momento@89.66 que@90.06 vocês@90.16 chegassem@90.42 aqui,@90.92|91.30 que@91.32 a@91.42 festa@91.50 começasse,@91.78|92.80 "
         "ia@93.29 ser@93.59 algo@94.21 assim…@94.45|95.04 *sucesso.@95.29|95.95",
         [(89.50, RED), (93.25, WIDE)]),
    ])

V['D08'] = dict(
    titles=[["O feedback de", "*segunda-feira*"], ["O que a empresa", "vai *comentar*"]],
    cta=("Solicite seu", "*orçamento*", "Pelo link na bio"), wa=WA, title_out=2.85,
    icons=[('2430', 100.32, 'check'), ('2430', 105.76, 'spark')],
    segs=[
        ('2430', 74.12, 79.18, WIDE, 'cold',
         "E@74.15 a@74.21 gente@74.27 sabe@74.55 que@74.83 na@74.93 *segunda@75.07 a@75.64 gente@75.70 vai@75.90 estar@76.00 recebendo@76.16 tipo:@76.76 "
         "“nossa,@77.06 o@77.64 drink@77.66 e@77.96 tal@78.06 era@78.30 *gostoso”.@78.50|79.14", [(77.00, OLIVE)]),
        ('2430', 85.00, 86.30, TWO, 'whip', "Vai@85.04 ser@85.15 uma@85.21 experiência@85.29 *positiva.@85.69|86.28", []),
        ('2430', 92.26, 97.64, OLIVE, 'whip',
         "A@92.30 gente@92.36 vai@92.68 ter@92.82 a@92.93 *certeza@92.98 que@93.30 a@93.36 gente@93.38 não@93.52 vai@93.62 passar@93.80 um@94.10 ano@94.22 "
         "sendo@94.45 *cobrado@94.69|95.56 porque@95.85 foi@96.23 uma@96.37 coisa@96.51 que@96.73 foi@96.87 *ruim.@97.05|97.59", [(95.80, TWO)]),
        ('2430', 99.44, 100.82, OLIVE, 'punch', "Foi@99.46 uma@99.52 coisa@99.70 que@100.00 foi@100.12 *boa.@100.32|100.79", []),
        ('2430', 102.38, 107.02, WIDE, 'whip',
         "Como@102.42 eu@102.56 falei@102.64 no@102.92 início,@103.02 a@103.34 *segurança@103.46|104.40 é@104.68 o@104.78 nosso@104.84|105.45 *alicerce@105.76 aqui.@106.44|106.98",
         [(104.65, OLIVE)]),
    ])

_d1, _d2, _d3, _d5, _d8 = V['D01']['segs'], V['D02']['segs'], V['D03']['segs'], V['D05']['segs'], V['D08']['segs']
V['D09'] = dict(
    titles=[["O que as *clientes*", "disseram"], ["Melhores *momentos*", "do depoimento"]],
    cta=("Agende sua", "*degustação*", "Link na bio para solicitar orçamento"), wa=WA,
    icons=[('2431', 43.65, 'check'), ('2429', 43.96, 'heart'), ('2429', 137.80, 'spark')],
    segs=[_d1[0], _t(_d1[3], 'whip'), _d1[2], _d2[4], _t(_d3[0], 'whip'), _d3[3], _d5[1], _t(_d8[0], 'whip'),
          _t(_d5[0], 'whip'), _d3[4], _d5[4]])

# ---- cortes de stories (5 a 8 s): sem titulo e sem tela final; so selo, legenda e "Beba com moderacao"
_d6, _d7 = V['D06']['segs'], V['D07']['segs']
ST = {
    'S1': [_t(_d6[2], 'cold'), _t(_d6[0], 'punch'), _d6[1], _t(_d6[3], 'punch')],
    'S2': [_t(_d8[2], 'cold'), _d8[3]],
    'S3': [_t(_d8[1], 'cold'), _t(_d8[4], 'punch')],
    'S4': [_d8[0]],
    'S5': [_t(_d7[2], 'cold'), _t(_d7[0], 'punch'), _d7[3]],
    'S6': [('2429', 81.44, 88.18, WIDE, 'cold',
            "Eu@81.48 acho@81.68 que@81.86 a@81.92 *degustação@81.98 foi@82.54 um@82.70 passo@82.78 muito@83.08 *importante@83.28|84.02 para@84.24 a@84.40 gente@84.42 "
            "justamente@84.74 por@85.34 causa@85.52 disso.@85.86|86.52 Porque@86.62 a@86.82 gente@86.88 sentiu@87.10 a@87.56 *segurança.@87.64|88.15",
            [(83.25, RED), (86.58, TWO)])],
    'S7': [('2429', 18.17, 24.45, WIDE, 'cold',
            "A@18.19 gente@18.27 sabia@18.55 que@19.11|19.57 na@19.81 *degustação@19.95 a@20.73 gente@20.81 teve@21.23 a@21.53 *segurança@21.61 de@22.17 que@22.31 "
            "iríamos@22.49 ter@23.03 muita@23.21 *qualidade.@23.47|24.39", [(19.78, OLIVE), (22.15, TWO)])],
    'ST05-3': [_d5[0], _t(_d5[1], 'whip'), _d5[4]],   # semana 1, ST05 (18/12): corte do D05 (~10 s)
    'S8': [('2430', 62.70, 66.60, RED, 'cold', "Realmente@62.75|63.67 é@63.93 um@64.11 *diferencial@64.31|65.26 muito@65.47 *grande.@65.81|66.57", []),
           ('2430', 69.75, 72.40, TWO, 'punch', "Tu@69.77 percebe@69.89|70.38 quando@70.79 alguém@71.03 *ama@71.35 o@71.53 que@71.59 *faz.@71.75|72.36", [])],
}
for _k, _s in ST.items():
    V[_k] = dict(story=True, titles=[[""], [""]], cta=("", "", ""), icons=[], segs=_s)
