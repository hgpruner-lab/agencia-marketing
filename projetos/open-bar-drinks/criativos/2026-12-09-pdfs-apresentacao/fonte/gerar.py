#!/usr/bin/env python3
# Monta formaturas.html e parceiros.html a partir de blocos comuns (padrão do orçamento oficial).
# Uso: python3 gerar.py   (depois: node build.js)
import os, urllib.parse
D = os.path.dirname(os.path.abspath(__file__))
WA = "5548999602898"; WA_TXT = "(48) 99960-2898"; IG = "whdrinks"; MAIL = "whdrinks@gmail.com"

def wa(msg): return f"https://wa.me/{WA}?text={urllib.parse.quote(msg)}"
def ph(src, h, pos="50% 50%", extra=""): return f'<div class="ph" style="height:{h}px;{extra}"><img src="img/{src}.jpg" alt="" style="object-position:{pos}"></div>'
def pg(body, dark=False, cls=""): return f'<section class="pg{" dark" if dark else ""}{" "+cls if cls else ""}">\n{body}\n</section>\n'
FOOT = '<div class="foot">WH Drinks · Open bar &amp; coquetelaria</div>'

def capa(titulo, sub):
    return pg(f'''<img class="logo" src="img/logo-wh.png" alt="WH Drinks · Premium Cocktailing">
<div class="kick">Apresentação para</div>
<h1>{titulo}</h1>
<div class="ln"></div>
<div class="sub">{sub}</div>
<div class="sp"></div>
<div class="adv">Beba com moderação.</div>''', dark=True, cls="capa")

def quem_somos(frase, p1, p2):
    return pg(f'''<h2 class="t">Quem somos</h2>
<div class="g28"></div>
<div class="stats"><div class="stat"><b>+500</b><span>Eventos realizados</span></div><div class="stat"><b>5,0 ★</b><span>No Google · 41 avaliações</span></div></div>
<div class="g36"></div>
<p class="lead">{frase}</p>
<div class="g14"></div>
<p class="tx">{p1}</p>
<div class="g14"></div>
<p class="tx">{p2}</p>
<div class="g28"></div>
<p class="serifline">Mais que drinks,<br>criamos experiências inesquecíveis.</p>
<div class="g28"></div>
{ph("equipe", 0, "50% 0%", "flex:1 1 0;min-height:0")}
<div class="g28"></div>
{FOOT}''')

def nosso_bar(texto_final):
    return pg(f'''<h2 class="t">Nosso bar</h2>
<div class="g28"></div>
{ph("bar-espelhado", 400, "50% 50%")}
<div class="cap"><b>Bar móvel espelhado</b><span>Incluso em todos os pacotes</span></div>
<div class="g28"></div>
{ph("garrafas", 0, "50% 40%", "flex:1 1 0;min-height:0")}
<div class="cap"><b>Garrafas iluminadas</b><span>Toque premium no balcão</span></div>
<div class="g36"></div>
<p class="lead">Um bar que já chega chamando atenção.</p>
<div class="g14"></div>
<p class="tx">{texto_final}</p>
<div class="g20"></div>
<ul class="dia">
<li>2 módulos de bar próprios, mais módulos extras conforme o evento</li>
<li>Montagem e desmontagem feitas pela nossa equipe</li>
<li>Já incluso em todos os pacotes</li>
</ul>
<div class="g28"></div>
{FOOT}''')

def cardapio61(quem, evento, foto="gelo", pos="50% 55%"):
    return pg(f'''<div class="kick" style="text-align:center">Menu</div>
<div class="g8"></div>
<h2 style="font:700 66px/1 var(--serif);text-transform:uppercase;text-align:center">Cardápio<br>personalizado</h2>
<div style="width:58px;height:2px;background:var(--g);margin:24px auto 30px"></div>
<div style="display:flex;gap:36px;align-items:center">
  <div style="font:700 158px/1 var(--serif);color:var(--g);white-space:nowrap">6 + 1</div>
  <div><p class="lead" style="font-size:22px">{quem} 6 drinks da nossa carta de clássicos e autorais WH e ainda ganha um 7º: o drink surpresa.</p></div>
</div>
<div class="g20"></div>
<p class="tx">Um drink autoral, criado exclusivamente para {evento} e revelado no dia da festa. <b style="color:var(--g)">A carta também tem opções sem álcool.</b></p>
<div class="g28"></div>
<div class="row">
  <div style="border:1px solid rgba(244,238,227,.25);padding:20px 18px"><div style="font:700 40px/1 var(--serif);color:var(--g);margin-bottom:12px">1</div><p class="tx" style="font-size:17px">A carta completa de drinks chega pelo WhatsApp.</p></div>
  <div style="border:1px solid rgba(244,238,227,.25);padding:20px 18px"><div style="font:700 40px/1 var(--serif);color:var(--g);margin-bottom:12px">2</div><p class="tx" style="font-size:17px">A escolha de 6 drinks entre os clássicos e autorais.</p></div>
  <div style="border:1px solid rgba(244,238,227,.25);padding:20px 18px"><div style="font:700 40px/1 var(--serif);color:var(--g);margin-bottom:12px">3</div><p class="tx" style="font-size:17px">Nós criamos o 7º drink, uma surpresa feita sob medida.</p></div>
</div>
<div class="g48"></div>
<div class="kick">Três linhas de destilados</div>
<div class="g28"></div>
<div class="pks" style="height:250px">
  <div class="pk p1"><div class="selo">Mais escolhido</div><h4>Premium</h4><p>Vodka Docca<br>Gin Docca<br>Rum Bacardi<br>Whisky Verve Single Malt</p></div>
  <div class="pk p2"><h4>Ultra Premium</h4><p>Vodka Absolut<br>Gin Tanqueray<br>Rum Bacardi<br>Whisky Jack Daniel's</p></div>
  <div class="pk p3"><h4>Legendary</h4><p>Vodka Grey Goose<br>Gin Bombay ou Beefeater<br>Rum Havana Club<br>Whisky Woodford Reserve</p></div>
</div>
<div class="g28"></div>
{ph(foto, 0, pos, "flex:1 1 0;min-height:0")}
<div class="g28"></div>
<div class="out">A linha de destilados escolhida vale para todos os drinks, inclusive o drink surpresa.<br><b>Linha completa e valores: no orçamento.</b></div>''', dark=True)

def docca():
    return pg('''<div class="kick">Parceria oficial · Pacote Premium</div>
<div class="g14"></div>
<h2 style="font:700 88px/.98 var(--serif);text-transform:uppercase">Docca<br>Destilaria</h2>
<div class="g14"></div>
<div style="font:italic 500 33px/1.2 var(--serif);color:var(--g)">nossa parceira premium</div>
<div class="g48"></div>
<p class="tx">No pacote Premium, a vodka e o gin servidos pela WH Drinks são da <b>Docca Destilaria</b>, uma microdestilaria de Camboriú (SC) dedicada a destilados premium, feitos de forma artesanal e em pequenos lotes.</p>
<div class="g14"></div>
<p class="tx">Em 2025, foi eleita a <b>destilaria mais premiada do Brasil Spirits Cup</b>.</p>
<div class="g36"></div>
<div class="out" style="padding:28px 26px"><div style="font:700 31px/1.15 var(--serif);color:var(--g)">Destilaria mais premiada do<br>Brasil Spirits Cup 2025</div><div style="margin-top:10px;font:500 14px/1 var(--sans);letter-spacing:.24em;text-transform:uppercase;color:var(--on)">Catarinense, como a WH Drinks</div></div>
<div class="g48"></div>
<div class="kick">Também no nosso bar</div>
<div class="g20"></div>
<ul class="dia">
<li><b>Gelo premium Hoshizaki</b> em abundância. Por ser um gelo mais denso, ele derrete devagar e mantém o drink na medida certa até o último gole, sem aguar.</li>
<li><b>Drinks servidos em taças e copos de vidro.</b></li>
<li><b>Bebidas, frutas, insumos e materiais de consumo</b> inclusos.</li>
</ul>
<div class="g36"></div>
''' + ph("drink-alecrim", 0, "50% 45%", "flex:1 1 0;min-height:0") + '''
<div class="g28"></div>
<div class="adv">Beba com moderação.</div>''', dark=True)

def final(titulo, h3, texto, botao, msg):
    return pg(f'''<h2 class="t">{titulo}</h2>
<div class="g36"></div>
<div class="cta"><h3>{h3}</h3><p>{texto}</p><a class="btn" href="{wa(msg)}">{botao} →</a></div>
<div class="g36"></div>
<div class="ct">
<span>WhatsApp</span><a href="{wa(msg)}">{WA_TXT}</a>
<span>Instagram</span><a href="https://www.instagram.com/{IG}/">@{IG}</a>
<span>E-mail</span><a href="mailto:{MAIL}">{MAIL}</a>
</div>
<div class="g36"></div>
{ph("equipe", 560, "50% 0%")}
<div class="sp"></div>
<div class="sig"><b>WH DRINKS</b><span>Open bar · Coquetelaria para eventos</span></div>
<div class="g20"></div>
<div class="adv">Beba com moderação. Venda e consumo proibidos para menores de 18 anos.</div>''', dark=True)

def doc(title, pages):
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>{title}</title>
<link rel="stylesheet" href="base.css">
</head>
<body>
{"".join(pages)}<script>window.FONT_CHECKS=["700 40px 'Noto Serif Display'","italic 500 40px 'Noto Serif Display'","400 40px 'Inter'","600 40px 'Inter'","700 40px 'Inter'"];</script>
</body>
</html>
'''

SEBRAE = '''<div class="sebrae"><div class="kick">Sebrae · Comentário oficial no Instagram</div><p>“Foi especial demais ter vocês com a gente, pessoal! Sem vocês nosso evento não seria o mesmo!”</p></div>'''
G1 = '''<div class="card"><div class="st">★★★★★</div><p>“Contratamos o WH Drinks para um evento corporativo e eles superaram todas as expectativas! Profissionais pontuais, atendimento simpático e extremamente personalizado (…) Todos os convidados elogiaram a qualidade das bebidas e a apresentação do serviço.”</p><div class="who">German R. · Avaliação no Google</div></div>'''
G2 = '''<div class="card"><div class="st">★★★★★</div><p>“Excelente serviço, organização, cordialidade, apresentação dos drinks, equipe muito bem preparada, os melhores.”</p><div class="who">Eduardo Y. · Avaliação no Google</div></div>'''
NOTA = '''<div style="background:var(--k);color:var(--on);text-align:center;padding:16px 18px 18px;flex:none"><div style="font:700 44px/1 var(--serif);color:var(--g)">5,0</div><div style="color:var(--g);letter-spacing:.18em;font-size:15px;margin:6px 0 8px">★★★★★</div><div style="font:700 11.5px/1.4 var(--sans);letter-spacing:.2em;text-transform:uppercase">Nota máxima<br>no Google</div></div>'''

# ============================ FORMATURAS ============================
F = []
F.append(capa("Empresas de formatura", "O bar que ajuda a vender a formatura"))
F.append(quem_somos("O bar que é a atração principal do baile.",
  "A WH Drinks é um serviço de open bar e coquetelaria premium para eventos grandes: bailes e formaturas, convenções, eventos corporativos e casamentos. Somos de Florianópolis e atendemos PR, SC e RS.",
  "Cuidamos de tudo: montagem do bar, cardápio, destilados, frutas, gelo, insumos e equipe. Vocês escolhem o pacote, a gente entrega o bar pronto e funcionando do primeiro ao último drink."))
F.append(pg(f'''<h2 class="t m">Na hora<br>da venda</h2>
<div class="g28"></div>
<p class="lead">A comissão compara pacotes. O que ela consegue ver e provar pesa na escolha.</p>
<div class="g14"></div>
<p class="tx">Bar com fila e drink igual ao de toda festa não ajuda a vender. Um bar que vira atração e leva o logo da turma no drink, sim.</p>
<div class="g36"></div>
<div class="h2">O que a turma vê</div>
<div class="g20"></div>
<div class="row">
<div>{ph("arroz-turma", 610, "64% 80%")}<div class="lbl">Logo no drink</div></div>
<div>{ph("cardapio-evento", 610, "62% 30%")}<div class="lbl">Cardápio do evento</div></div>
<div>{ph("flair-maos", 610, "45% 30%")}<div class="lbl">Flair no balcão</div></div>
</div>
<div class="g36"></div>
<ul class="dia">
<li><b>Flair:</b> o bartender vira parte da festa.</li>
<li><b>O logo da turma no drink,</b> em papel de arroz comestível.</li>
<li><b>Cardápio impresso com o nome da turma,</b> personalizado por evento.</li>
<li><b>Opções sem álcool</b> na carta, para ninguém ficar de fora.</li>
</ul>
<div class="sp"></div>
<div class="strip">Papel de arroz personalizado · incluso em todos os pacotes</div>'''))
F.append(pg(f'''<div class="kick">Feito para evento grande</div>
<div class="g14"></div>
<h2 style="font:700 78px/.98 var(--serif);text-transform:uppercase">Baile cheio,<br>bar sem fila</h2>
<div class="g14"></div>
<div style="font:italic 500 33px/1.2 var(--serif);color:var(--g)">do primeiro ao último drink</div>
<div class="g36"></div>
<p class="tx">Estrutura dimensionada para o tamanho do evento: vários bares ao mesmo tempo no salão. Drinks padronizados, com ou sem álcool.</p>
<div class="g28"></div>
{ph("bar-modulos", 0, "45% 45%", "flex:1 1 0;min-height:0")}
<div class="cap"><b>Módulos de bar próprios</b><span>+ módulos extras</span></div>
<div class="g36"></div>
<ul class="dia">
<li><b>Bartenders com mais de 10 anos de experiência.</b></li>
<li><b>Barbacks dedicados,</b> para que ninguém pegue fila: repõem gelo, copos e frutas e mantêm o bar sempre abastecido.</li>
<li><b>Gelo premium Hoshizaki</b> em abundância.</li>
<li><b>Montagem e desmontagem completas.</b></li>
</ul>
<div class="g36"></div>
<div class="sem"><div class="tag">Sem surpresas</div><p>Tudo incluso e zero dor de cabeça: bebidas, gelo, insumos, equipe e estrutura. A gente cuida de tudo.</p></div>''', dark=True))
F.append(nosso_bar("O revestimento espelhado reflete as luzes da festa, e as garrafas iluminadas sobre o balcão criam um jogo de luz que deixa o bar ainda mais elegante. Vira cenário para as fotos da turma."))
F.append(cardapio61("A comissão escolhe", "a turma"))
F.append(docca())
F.append(pg(f'''<h2 class="t m">A comissão<br>decide provando<i>degustação no nosso espaço</i></h2>
<div class="g28"></div>
<p class="tx">Degustação no nosso espaço próprio, em Florianópolis. Vocês trazem a comissão, nós servimos o cardápio da festa.</p>
<div class="g28"></div>
<div class="num">
<div class="it"><div class="n">1</div><div><div class="k">Em local próprio, já montado</div><p>Um espaço preparado especialmente para a degustação, com toda a estrutura de bar pronta.</p></div></div>
<div class="it"><div class="n">2</div><div><div class="k">Conduzida pelo chefe de bar</div><p>Quem conduz é o chefe de bar da WH Drinks, com mais de 10 anos de experiência.</p></div></div>
<div class="it"><div class="n">3</div><div><div class="k">Uma seleção completa de coquetéis</div><p>Dos cítricos e refrescantes aos mais encorpados, clássicos e autorais. Com e sem álcool.</p></div></div>
<div class="it"><div class="n">4</div><div><div class="k">A comissão monta a carta</div><p>Enquanto a comissão prova, ajustamos as sugestões. No dia do baile, os drinks saem como na degustação.</p></div></div>
</div>
<div class="g28"></div>
{ph("trio", 0, "40% 45%", "flex:1 1 0;min-height:0")}
<div class="g28"></div>
<div class="strip">O formato para a comissão de vocês a gente combina na conversa.</div>'''))
F.append(pg(f'''<div style="display:flex;gap:20px;align-items:flex-start"><h2 class="t s" style="flex:1">Quem já brindou com a WH</h2>{NOTA}</div>
<div class="g28"></div>
<p class="lead">De pré-formatura de Medicina a convenção.</p>
<div class="g20"></div>
<ul class="dia">
<li><b>Pré-formatura de Medicina</b></li>
<li><b>Convenção</b></li>
<li><b>Evento corporativo do Sebrae</b></li>
<li><b>Casamento</b></li>
</ul>
<div class="g28"></div>
{SEBRAE}
<div class="g20"></div>
{G1}
<div class="g14"></div>
{G2}
<div class="g28"></div>
{ph("garrafas", 0, "50% 40%", "flex:1 1 0;min-height:0")}
<div class="g28"></div>
<div class="goldline">Mais de 500 eventos realizados<br>em Santa Catarina.</div>'''))
F.append(pg(f'''<h2 class="t m">Como trabalhamos juntos<i>no formato que faz sentido para vocês</i></h2>
<div class="g36"></div>
<div class="num big">
<div class="it"><div class="n">01</div><div><div class="k">Indicação</div><p>Vocês indicam a WH, a comissão contrata direto com a gente e vocês recebem <b>10% do valor total do evento</b>.</p></div></div>
<div class="it"><div class="n">02</div><div><div class="k">Outro formato</div><p>Preferem o bar dentro do pacote da turma? A gente combina na conversa.</p></div></div>
</div>
<div class="g36"></div>
<div class="blk"><div class="kick">Um fornecedor para o Sul</div><div class="g14"></div><div class="serifline" style="color:var(--g)">PR · SC · RS</div><div class="g14"></div><p class="tx">Saímos de Florianópolis e atendemos os eventos de vocês no Paraná, em Santa Catarina e no Rio Grande do Sul.</p></div>
<div class="g36"></div>
{ph("bar-bartender", 0, "42% 45%", "flex:1 1 0;min-height:0")}
<div class="g28"></div>
{FOOT}'''))
F.append(final("Agendem a degustação", "Comecem por uma degustação",
  "Tragam quem decide fornecedores. Vocês provam o cardápio, veem o flair de perto e conversamos sobre a proposta.",
  "Chamem no WhatsApp", "Olá! Vi a apresentação da WH Drinks para formaturas e quero conversar."))
open(os.path.join(D, "formaturas.html"), "w").write(doc("WH Drinks · Para empresas de formatura", F))

# ============================ PARCEIROS ============================
P = []
P.append(capa("Parceiros", "O bar que você indica sem medo, do coquetel ao baile"))
P.append(quem_somos("O bar que é a atração principal do evento.",
  "A WH Drinks é um serviço de open bar e coquetelaria premium para eventos grandes: formaturas, convenções, festas de empresa e casamentos, e estamos preparados para congressos. Somos de Florianópolis e atendemos PR, SC e RS.",
  "Cuidamos de tudo: montagem do bar, cardápio, destilados, frutas, gelo, insumos e equipe. Você indica, a gente entrega o bar pronto e funcionando do primeiro ao último drink."))
def bloco(n, t, p): return f'<div style="background:#fff;border:1px solid #dccfb9;padding:22px 22px 24px"><div style="font:700 40px/1 var(--serif);color:var(--bz)">{n}</div><div style="font:700 27px/1.1 var(--serif);margin:12px 0 9px">{t}</div><p class="tx" style="font-size:17px;line-height:1.42">{p}</p></div>'
P.append(pg(f'''<h2 class="t">Onde a<br>WH entra</h2>
<div class="g28"></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
{bloco("01","Formaturas e bailes","Pré-formatura, baile e festa da turma.")}
{bloco("02","Convenções e congressos","Coquetel de abertura, welcome drink, festa de encerramento. <b>Já fizemos convenção. Estamos preparados para congresso.</b>")}
{bloco("03","Empresas","Confraternização, lançamento, convenção de vendas. <b>Já servimos um evento corporativo do Sebrae.</b>")}
{bloco("04","Casamentos e festas grandes","Do welcome drink ao último brinde.")}
</div>
<div class="g28"></div>
<div class="blk">
<div class="kick">Eventos realizados</div>
<div class="g14"></div>
<ul class="dia">
<li>Evento corporativo Sebrae</li>
<li>Campeonato de padel na Just Play</li>
<li>Evento Lez a Lez</li>
<li>Aniversário no Costão Golf</li>
</ul>
</div>
<div class="g28"></div>
{ph("bar-bartender", 0, "42% 42%", "flex:1 1 0;min-height:0")}
<div class="g28"></div>
<div class="goldline">Mais de 500 eventos realizados<br>em Santa Catarina.</div>'''))
P.append(pg(f'''<h2 class="t m">O que o<br>convidado vê<i>bartender ou atração?</i></h2>
<div class="g28"></div>
<div class="row">
<div>{ph("arroz-evento", 560, "45% 40%")}<div class="lbl">Logo no drink</div></div>
<div>{ph("cardapio-evento", 560, "62% 30%")}<div class="lbl">Cardápio do evento</div></div>
<div>{ph("flair-maos", 560, "45% 30%")}<div class="lbl">Flair no balcão</div></div>
</div>
<div class="g20"></div>
<div class="strip">Papel de arroz personalizado · incluso em todos os pacotes</div>
<div class="g36"></div>
<p class="lead">O evento estampado em cada drink.</p>
<div class="g14"></div>
<p class="tx">Papel de arroz comestível sobre o drink com o logo do evento, da empresa ou da turma. Fica lindo na foto e surpreende os convidados.</p>
<div class="g20"></div>
<ul class="dia">
<li><b>Flair:</b> o bartender vira parte do evento.</li>
<li><b>Cardápio impresso</b> com a marca do evento.</li>
<li><b>Opções sem álcool</b> na carta.</li>
</ul>
<div class="sp"></div>
{FOOT}'''))
P.append(nosso_bar("O revestimento espelhado reflete as luzes da festa, e as garrafas iluminadas sobre o balcão criam um jogo de luz que deixa o bar ainda mais elegante. Vira cenário para as fotos dos convidados."))
P.append(pg(f'''<div class="kick">A operação no seu evento</div>
<div class="g14"></div>
<h2 style="font:700 70px/.98 var(--serif);text-transform:uppercase">Evento grande,<br>operação<br>sem susto</h2>
<div class="g28"></div>
<p class="tx">Estrutura dimensionada para o tamanho do evento, vários bares ao mesmo tempo, bartenders com mais de 10 anos de experiência e barbacks dedicados, para que ninguém pegue fila.</p>
<div class="g28"></div>
<div class="num">
<div class="it"><div class="n">1</div><div><p>Degustação e escolha do cardápio</p></div></div>
<div class="it"><div class="n">2</div><div><p>Alinhamento com o espaço e a organização do evento</p></div></div>
<div class="it"><div class="n">3</div><div><p>Montagem antes da abertura</p></div></div>
<div class="it"><div class="n">4</div><div><p>Bar do começo ao fim do evento</p></div></div>
<div class="it"><div class="n">5</div><div><p>Desmontagem e área limpa</p></div></div>
</div>
<div class="g28"></div>
{ph("bar-modulos", 0, "45% 45%", "flex:1 1 0;min-height:0")}
<div class="g28"></div>
<div class="sem"><div class="tag">Sem surpresas</div><p>Tudo incluso e zero dor de cabeça: bebidas, gelo, insumos, equipe e estrutura. Montagem e desmontagem completas.</p></div>''', dark=True))
def dk(n, d): return f'<div style="padding:15px 0 16px;border-bottom:1px solid rgba(26,23,18,.2);text-align:center"><div style="font:700 25px/1 var(--serif);letter-spacing:.14em;text-transform:uppercase">{n}</div><div style="font:400 16.5px/1.4 var(--sans);color:var(--ink2);margin-top:7px">{d}</div></div>'
P.append(pg(f'''<div style="display:flex;gap:22px">
<div style="flex:1;min-width:0">
<div style="text-align:center"><div style="font:700 58px/1 var(--serif);letter-spacing:.06em">MENU</div><div class="kick" style="margin-top:8px">Clássicos · com e sem álcool</div></div>
<div class="g14"></div>
<div style="border-top:1px solid rgba(26,23,18,.2)">
{dk("Caipiras *","Limão, morango e maracujá.")}
{dk("Mojito *","Rum, hortelã, limão e soda.")}
{dk("Moscow Mule *","Vodka, limão e espuma de gengibre.")}
{dk("Gin Tônica","Gin, água tônica, limão e especiarias.")}
{dk("Penicillin *","Whisky, limão siciliano, mel e gengibre.")}
{dk("Espresso Martini","Vodka, café espresso e licor de café.")}
</div>
</div>
<div style="width:262px;display:flex;flex-direction:column;gap:14px">{ph("drink-alecrim", 0, "50% 50%", "flex:1")}{ph("trio", 0, "35% 45%", "flex:1")}{ph("drink-duo", 0, "50% 50%", "flex:1")}</div>
</div>
<div class="g20"></div>
<div class="out" style="font-size:17px"><b>* Opção sem álcool.</b> Os drinks acima são sugestões e podem ser alterados conforme o gosto e a necessidade do cliente.</div>
<div class="g28"></div>
<div class="h2">Adicionais</div>
<div class="g20"></div>
<div style="display:flex;gap:22px;align-items:stretch;flex:1 1 0;min-height:0">
<div style="flex:1"><div class="num big" style="border-top:0">
<div class="it" style="padding-top:0"><div class="n">01</div><div><div class="k">Welcome drink</div><p>Brinde de boas-vindas servido em um bloco de gelo personalizado com o tema do evento.</p></div></div>
<div class="it" style="border-bottom:0;padding-bottom:0"><div class="n">02</div><div><div class="k">Água saborizada</div><p>Dispensers de vidro com frutas e ervas frescas, à vontade durante todo o evento.</p></div></div>
</div></div>
{ph("gelo", 0, "50% 50%", "width:262px;flex:none;height:auto")}
</div>
<div class="g28"></div>
{FOOT}'''))
P.append(cardapio61("O cliente escolhe", "o evento", "trio", "30% 20%"))
P.append(docca())
P.append(pg(f'''<div style="display:flex;gap:20px;align-items:flex-start"><h2 class="t s" style="flex:1">O que dizem nossos clientes</h2>{NOTA}</div>
<div class="g28"></div>
{SEBRAE}
<div class="g20"></div>
<div class="blk" style="padding:28px 30px">
<div class="kick">Confraternização de empresa · gravado no dia do evento</div>
<div class="g14"></div>
<div style="font:italic 500 40px/1.14 var(--serif);color:var(--on)">“A nossa palavra base foi <span style="color:var(--g)">segurança.</span>”</div>
<div class="g20"></div>
<p class="tx" style="font-size:17.5px">“A gente sabia que vocês iriam estar aqui na hora certa, que os drinks iriam ser muito bons. Tudo que a gente está servindo a gente provou ali na degustação.”</p>
<div class="g14"></div>
<p class="tx" style="font-size:17.5px">“Ter fornecedores bons para nós (…) é um alicerce. (…) A gente recomenda, e recomenda muito.”</p>
</div>
<div class="g20"></div>
{G1}
<div class="g14"></div>
{G2}
<div class="g20"></div>
{ph("gelo", 0, "50% 55%", "flex:1 1 0;min-height:0")}
<div class="g28"></div>
{FOOT}'''))
P.append(pg(f'''<h2 class="t m">A parceria<i>você indica, a gente cuida do resto</i></h2>
<div class="g36"></div>
<div class="num big">
<div class="it"><div class="n">01</div><div><div class="k">Conheça antes de indicar</div><p>Degustação no nosso espaço próprio, em Florianópolis, conduzida pelo chefe de bar.</p></div></div>
<div class="it"><div class="n">02</div><div><div class="k">Sua indicação: 10%</div><p>Comissão de 10% do valor total do evento fechado.</p></div></div>
<div class="it"><div class="n">03</div><div><div class="k">A marca do evento no drink</div><p>Logo em papel de arroz e cardápio com a marca do evento.</p></div></div>
<div class="it"><div class="n">04</div><div><div class="k">Organizadoras e centros de eventos</div><p>Proposta por evento.</p></div></div>
</div>
<div class="g36"></div>
<div class="blk"><div class="kick">Um fornecedor para o Sul</div><div class="g14"></div><div class="serifline" style="color:var(--g)">PR · SC · RS</div><div class="g14"></div><p class="tx">Saímos de Florianópolis e atendemos eventos no Paraná, em Santa Catarina e no Rio Grande do Sul.</p></div>
<div class="g36"></div>
{ph("garrafas", 0, "50% 40%", "flex:1 1 0;min-height:0")}
<div class="g28"></div>
{FOOT}'''))
P.append(final("Agende sua degustação", "Vamos marcar a sua degustação?",
  "Você prova o cardápio, vê o flair de perto e conversamos sobre a parceria.",
  "Chame no WhatsApp", "Olá! Vi a apresentação de parceria da WH Drinks e quero conversar."))
open(os.path.join(D, "parceiros.html"), "w").write(doc("WH Drinks · Para parceiros", P))

# ============================ 1 PÁGINA (1080x1350) ============================
msg = "Olá! Vi a apresentação da WH Drinks para formaturas e quero conversar."
open(os.path.join(D, "uma-pagina.html"), "w").write(f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<title>WH Drinks · Formaturas · resumo em 1 página</title>
<link rel="stylesheet" href="base.css">
<style>
@page{{size:1080px 1350px;margin:0}}
.pg{{width:1080px;height:1350px;padding:0}}
.topo{{display:flex;height:440px}}
.topo .esq{{width:520px;background:var(--k);color:var(--on);padding:44px 44px 0 56px}}
.topo .esq img{{height:112px;display:block}}
.topo .esq .kick{{color:var(--g);margin-top:34px;font-size:14px}}
.topo .esq h1{{font:700 43px/1.05 var(--serif);text-transform:uppercase;margin-top:12px}}
.corpo{{padding:34px 56px 0;display:flex;flex-direction:column;flex:1}}
.corpo .stats .stat{{padding:16px 10px 18px}}
.corpo .stats .stat b{{font-size:44px}}
.corpo ul.dia{{margin-top:30px}}
.corpo ul.dia li{{font-size:26px;line-height:1.3;margin-bottom:17px;padding-left:36px}}
.corpo ul.dia li::before{{top:11px;width:12px;height:12px}}
.corpo ul.dia li span{{color:var(--ink2)}}
.base{{background:var(--k);color:var(--on);padding:30px 56px 26px;display:flex;align-items:center;justify-content:space-between;gap:20px}}
.base .btn{{background:var(--g);color:var(--k);font-size:19px;padding:24px 26px;white-space:nowrap}}
.base div{{font:400 20px/1.5 var(--sans)}}
.base div b{{color:var(--g);font-weight:700}}
</style>
</head>
<body>
<section class="pg">
<div class="topo">
  <div class="esq"><img src="img/logo-wh.png" alt="WH Drinks"><div class="kick">Para empresas de formatura</div><h1>O bar que ajuda a vender a formatura</h1></div>
  {ph("bar-bartender", 440, "42% 40%", "flex:1")}
</div>
<div class="corpo">
  <div class="stats"><div class="stat"><b>+500</b><span>Eventos realizados</span></div><div class="stat"><b>5,0 ★</b><span>No Google · 41 avaliações</span></div><div class="stat"><b>+10 anos</b><span>De experiência dos bartenders</span></div></div>
  <ul class="dia">
  <li><b>Flair:</b> <span>o bartender vira atração.</span></li>
  <li><b>O logo da turma no drink,</b> <span>em papel de arroz.</span></li>
  <li><b>Vários pontos de bar, sem fila.</b> <span>Drinks padronizados, com ou sem álcool.</span></li>
  <li><b>Cardápio personalizado 6 + 1:</b> <span>seis drinks e um drink surpresa da turma.</span></li>
  <li><b>A comissão prova antes:</b> <span>degustação no nosso espaço, em Florianópolis.</span></li>
  </ul>
  <div class="row" style="flex:1 1 0;min-height:0;margin:14px 0 18px">{ph("arroz-turma", 0, "50% 75%", "flex:1;height:auto")}{ph("garrafas", 0, "50% 40%", "flex:1.5;height:auto")}{ph("cardapio-evento", 0, "62% 30%", "flex:1;height:auto")}</div>
  <div class="adv" style="margin-bottom:16px;font-size:17px">Beba com moderação. Venda e consumo proibidos para menores de 18 anos.</div>
</div>
<div class="base"><div><b>Atendemos PR, SC e RS.</b><br>WhatsApp {WA_TXT} · @{IG}</div><a class="btn" href="{wa(msg)}">Chamem no WhatsApp →</a></div>
</section>
<script>window.FONT_CHECKS=["700 40px 'Noto Serif Display'","400 40px 'Inter'","700 40px 'Inter'"];</script>
</body>
</html>
''')
print("ok: formaturas.html (%d pág.), parceiros.html (%d pág.), uma-pagina.html" % (len(F), len(P)))
