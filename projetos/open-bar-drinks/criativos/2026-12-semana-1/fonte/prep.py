#!/usr/bin/env python3
"""Trata as fotos do acervo para as pecas da semana 1 (P03, P11, P46).
Le os HEIC originais (so leitura) de captacao/acervo-2026-12-09/brutos/ e grava os recortes em fonte/img/.
Coordenadas de recorte e desfoque na escala 1500 x 2000 (a mesma dos JPGs de trabalho).
Tratamento: perfil P3 -> sRGB, balanco de branco pela area neutra indicada (tira o lilas do salao),
contraste leve, desfoque de rotulos de bebida, QR code e nome da cliente.
uso: python3 prep.py            (todas)   |   python3 prep.py p03-capa p46-a   (so algumas)
"""
import io, os, sys
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance, ImageCms, ImageDraw
import pillow_heif
pillow_heif.register_heif_opener()

S = os.path.dirname(os.path.abspath(__file__))
ACERVO = os.path.join(S, '..', '..', '..', 'captacao', 'acervo-2026-12-09', 'brutos')
OUT = os.path.join(S, 'img')
CACHE = {}


def load(n):
    if n in CACHE:
        return CACHE[n]
    im = Image.open(os.path.join(ACERVO, f'IMG_{n}.HEIC'))
    icc = im.info.get('icc_profile')
    im = im.convert('RGB')
    if icc:
        src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
        im = ImageCms.profileToProfile(im, src, ImageCms.createProfile('sRGB'), outputMode='RGB')
    CACHE[n] = im
    return im


def wb(a, box, k, target=(236, 230, 219), strength=1.0):
    """balanco de branco: a media da area 'box' (escala 1500) vai para o tom creme neutro 'target'"""
    x0, y0, x1, y1 = [int(v * k) for v in box]
    m = a[y0:y1, x0:x1].reshape(-1, 3).mean(0)
    g = np.array(target, float) / m
    g = g / (g @ np.array([.299, .587, .114]))  # preserva o brilho
    g = 1 + (g - 1) * strength
    return np.clip(a * g, 0, 255)


def blur_boxes(im, boxes, k):
    for b in boxes:
        x0, y0, x1, y1 = [int(v * k) for v in b[:4]]
        r = (b[4] if len(b) > 4 else 14) * k
        pad = int(r * 3)
        X0, Y0, X1, Y1 = max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)
        reg = im.crop((X0, Y0, X1, Y1))
        bl = reg.filter(ImageFilter.GaussianBlur(r))
        mask = Image.new('L', reg.size, 0)
        ImageDraw.Draw(mask).rounded_rectangle((x0 - X0, y0 - Y0, x1 - X0, y1 - Y0), radius=int(12 * k), fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(6 * k))
        reg.paste(bl, (0, 0), mask)
        im.paste(reg, (X0, Y0))
    return im


# id: (foto, recorte x0,y0,x1,y1, largura de saida, area neutra p/ balanco ou None, forca, desfoques[(x0,y0,x1,y1,raio)], contraste, saturacao)
LBL_7830 = [(225, 990, 335, 1290, 16), (675, 860, 790, 1120, 16), (270, 1110, 670, 1350, 14), (1390, 670, 1500, 930, 16),
            (815, 990, 925, 1105, 12), (0, 1090, 210, 1370, 8)]
LBL_7828 = [(425, 985, 505, 1195, 16), (455, 1095, 805, 1225, 14), (725, 935, 795, 1105, 14), (1165, 815, 1235, 995, 14),
            (295, 1055, 445, 1245, 8), (785, 975, 865, 1095, 12), (1215, 845, 1325, 965, 8)]
LBL_7833 = [(200, 1170, 310, 1400, 16), (210, 1250, 690, 1470, 15), (570, 1100, 670, 1260, 15), (670, 1120, 760, 1240, 12),
            (0, 1230, 210, 1490, 8), (1020, 950, 1090, 1120, 12), (1070, 980, 1190, 1110, 8)]
LBL_7837 = [(440, 1190, 610, 1570, 18), (0, 1570, 650, 1830, 16), (1250, 1010, 1370, 1250, 16), (1340, 1050, 1500, 1270, 9),
            (630, 1360, 770, 1510, 12)]
LBL_7822 = [(965, 1385, 1285, 1450, 10), (1040, 1010, 1160, 1270, 12), (1140, 1000, 1260, 1270, 12)]
LBL_7821 = [(975, 1395, 1285, 1460, 10), (1030, 1020, 1150, 1280, 12), (1140, 1000, 1260, 1280, 12)]
JOBS = {
    # P03 carrossel (02 e 03 recortados SEM o gelo com orquidea, que e o gancho do P46 no mesmo dia) "Do welcome drink ao ultimo drink da noite" (aniversario de 05/12, sem convidados)
    'p03-capa': ('7830', (0, 430, 1500, 1569), 1500, None, 0, LBL_7830, 1.05, 1.04),
    'p03-02':   ('7845', (120, 1065, 1200, 2000), 1400, (930, 1500, 1250, 1560), .85, [(1110, 1290, 1300, 1560, 7), (1140, 540, 1310, 1090, 22)], 1.05, 1.0),
    'p03-03':   ('7848', (200, 926, 1440, 2000), 1400, (880, 250, 1120, 560), .9, [(1150, 1480, 1340, 1540, 9)], 1.05, 1.0),
    'p03-04':   ('7828', (0, 300, 1500, 1733), 1400, None, 0, LBL_7828, 1.05, 1.04),
    'p03-05':   ('7833', (0, 330, 1500, 1763), 1400, None, 0, LBL_7833, 1.05, 1.04),
    'p03-06':   ('7837', (0, 230, 1500, 1663), 1400, None, 0, LBL_7837, 1.05, 1.04),
    'p03-07':   ('7822', (0, 340, 1270, 1553), 1400, None, 0, LBL_7822, 1.05, 1.03),
    'p03-08':   ('7909', (110, 470, 1400, 1702), 1400, None, 0, [(630, 600, 940, 860, 22), (760, 430, 1260, 700, 9), (1090, 690, 1260, 1150, 9)], 1.03, 1.0),
    # P11 carrossel "E quem nao bebe?" (capa em tela cheia)
    'p11-capa': ('7821', (0, 160, 1270, 1748), 1400, None, 0, LBL_7821, 1.05, 1.04),
    # P46 Reels "Esse gelo tem uma orquidea dentro" (9:16 com folga de 12% para o zoom lento)
    'p46-a':    ('7788', (340, 60, 1380, 1909), 1300, (480, 40, 800, 300), .9, [], 1.06, 1.04),
    'p46-b':    ('7789', (430, 470, 1130, 1714), 1300, (480, 40, 800, 300), .9, [], 1.06, 1.04),
    'p46-c':    ('7850', (0, 0, 1125, 2000), 1300, (1150, 1650, 1380, 1900), 1.0, [], 1.05, 1.02),
}


def run(name):
    n, crop, wout, neu, stg, blurs, con, sat = JOBS[name]
    im = load(n)
    k = im.width / 1500
    if neu:
        a = wb(np.asarray(im, float), neu, k, strength=stg)
        im = Image.fromarray(a.astype(np.uint8))
    else:
        im = im.copy()
    im = blur_boxes(im, blurs, k)
    x0, y0, x1, y1 = [int(v * k) for v in crop]
    im = im.crop((x0, y0, x1, y1))
    im = im.resize((wout, round(wout * (y1 - y0) / (x1 - x0))), Image.LANCZOS)
    im = ImageEnhance.Contrast(im).enhance(con)
    im = ImageEnhance.Color(im).enhance(sat)
    im.save(os.path.join(OUT, name + '.jpg'), quality=92)
    print(name, im.size)


if __name__ == '__main__':
    for j in (sys.argv[1:] or JOBS):
        run(j)
