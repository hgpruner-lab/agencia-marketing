#!/usr/bin/env python3
"""Trata as fotos do acervo para os stories da semana 1 (ST01-3, ST03-6, ST05-4).
Le os JPG de trabalho (1500 x 2000, so leitura) de captacao/acervo-2026-12-09/trabalho/jpg/ e grava em stories/img/.
Desfoca rotulos (Aperol, Bacardi, tapete Verve, garrafas de agua), QR code e plaquinhas de cardapio.
uso: python3 prep-stories.py
"""
import os
from PIL import Image, ImageFilter, ImageEnhance, ImageDraw

S = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(S, '..', '..', '..', '..', 'captacao', 'acervo-2026-12-09', 'trabalho', 'jpg')
OUT = os.path.join(S, 'img')


def blur_boxes(im, boxes):
    for x0, y0, x1, y1, r in boxes:
        pad = r * 3
        X0, Y0, X1, Y1 = max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)
        reg = im.crop((X0, Y0, X1, Y1))
        bl = reg.filter(ImageFilter.GaussianBlur(r))
        mask = Image.new('L', reg.size, 0)
        ImageDraw.Draw(mask).rounded_rectangle((x0 - X0, y0 - Y0, x1 - X0, y1 - Y0), radius=12, fill=255)
        mask = mask.filter(ImageFilter.GaussianBlur(6))
        reg.paste(bl, (0, 0), mask)
        im.paste(reg, (X0, Y0))
    return im


# foto, recorte (x0,y0,x1,y1), desfoques (x0,y0,x1,y1,raio)
JOBS = {
    'st01-3': ('7829', (0, 0, 1500, 2000), [(60, 955, 175, 1010, 6),
        (425, 995, 505, 1190, 16), (455, 1115, 815, 1230, 15), (715, 920, 795, 1105, 16), (800, 980, 885, 1095, 14),
        (1165, 820, 1235, 990, 16), (0, 1140, 135, 1310, 12), (1415, 795, 1500, 925, 12), (565, 1040, 625, 1115, 9),
        (1135, 865, 1190, 965, 9), (1045, 930, 1105, 990, 8), (295, 1065, 440, 1235, 9), (165, 1160, 280, 1290, 9),
        (1225, 855, 1345, 980, 9), (1315, 865, 1400, 945, 9)]),
    'st03-6': ('7831', (0, 260, 1500, 1820), [
        (140, 1075, 290, 1375, 18), (195, 1195, 765, 1405, 16), (605, 935, 725, 1215, 18), (740, 1025, 865, 1185, 15),
        (1275, 765, 1370, 995, 18), (0, 1185, 175, 1405, 10), (1350, 795, 1500, 985, 10), (530, 1095, 605, 1175, 9),
        (1235, 835, 1305, 965, 9), (370, 1145, 475, 1245, 9), (1105, 935, 1180, 1005, 8), (845, 1030, 890, 1090, 8),
        (125, 1245, 190, 1335, 9)]),
    'st05-4': ('7835', (0, 0, 1500, 2000), [
        (225, 1175, 345, 1425, 18), (245, 1315, 715, 1505, 16), (600, 1080, 695, 1295, 18), (700, 1145, 790, 1275, 15),
        (1055, 980, 1120, 1140, 16), (35, 1265, 235, 1505, 10), (1100, 1010, 1220, 1135, 9), (1180, 1015, 1230, 1095, 9),
        (1235, 955, 1315, 1065, 10), (425, 1215, 505, 1285, 9), (540, 1185, 605, 1245, 9), (1010, 1015, 1065, 1095, 9),
        (755, 1130, 835, 1190, 8), (875, 1085, 985, 1145, 8)]),
}


def run(name):
    n, crop, blurs = JOBS[name]
    im = Image.open(os.path.join(SRC, f'IMG_{n}.jpg')).convert('RGB')
    im = blur_boxes(im, blurs).crop(crop)
    im = ImageEnhance.Contrast(im).enhance(1.05)
    im = ImageEnhance.Color(im).enhance(1.03)
    im.save(os.path.join(OUT, name + '.jpg'), quality=92)
    print(name, im.size)


if __name__ == '__main__':
    for j in JOBS:
        run(j)
