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
