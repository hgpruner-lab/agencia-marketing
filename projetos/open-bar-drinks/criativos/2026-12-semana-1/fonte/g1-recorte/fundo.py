#!/usr/bin/env python3
"""Fundo de bar da G1: foto REAL do bar da WH (orcamento oficial, img-029: bar a noite com garrafas iluminadas),
recortada SEM pessoas (so a parte direita: garrafas, quadro do cardapio e luzes), rotulos desfocados,
desfoque de profundidade e luz quente. Le a foto (privada, so leitura) e grava $SCR/fundo/bar.png (1782x3168)."""
import os, cv2, numpy as np
S = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(S)
SCR = os.environ.get('SCR', os.path.join(P, '..', 'trabalho'))
SRC = os.path.join(P, '..', '..', '..', 'referencias', 'orcamento-modelo', 'imagens', 'img-029.jpg')
im = cv2.imread(SRC).astype(np.float32)
NAT = os.environ.get('FUNDO') == 'natural'   # P01 UGC V2: rotulos nitidos (decisao 10/12), pouco desfoque
# 1) rotulos e marcas desfocados ja na foto original (antes do recorte)
def blur_rect(x0, y0, x1, y1, k=61, feather=18):
    global im
    m = np.zeros(im.shape[:2], np.float32); m[y0:y1, x0:x1] = 1
    m = cv2.GaussianBlur(m, (0, 0), feather)[..., None]
    im = im * (1 - m) + cv2.GaussianBlur(im, (0, 0), k / 3) * m
if not NAT:
  blur_rect(612, 400, 835, 800)    # rotulo do whiskey
  blur_rect(665, 240, 800, 430, k=90)    # rotulos do gargalo e do ombro
  blur_rect(815, 415, 1020, 680)   # quadro do cardapio (nome do evento)
  blur_rect(950, 430, 1080, 630)   # rotulo da 2a garrafa
  blur_rect(790, 600, 1260, 869)   # tapete de bar com marca
# 2) recorte sem pessoas (o 2o bartender termina em x~600)
c = im[8:869, 618:1101]
c = cv2.resize(c, (1782, 3168), interpolation=cv2.INTER_CUBIC)
# 3) profundidade de campo (fundo desfocado como lente aberta)
c = cv2.GaussianBlur(c, (0, 0), 7 if NAT else 19)
# 4) luz quente: puxa o ceu azulado para ambar, levanta um pouco as sombras
c = c / 255.0
b, g, r = c[..., 0], c[..., 1], c[..., 2]
lum = 0.114 * b + 0.587 * g + 0.299 * r
c = np.stack([b * 0.78 + lum * 0.06, g * 0.93 + lum * 0.04, r * 1.06 + lum * 0.05], -1)
c = 0.035 + c * 1.02
c = np.clip(c, 0, 1) ** 0.94
os.makedirs(os.path.join(SCR, 'fundo'), exist_ok=True)
cv2.imwrite(os.path.join(SCR, 'fundo', 'bar-natural.png' if NAT else 'bar.png'), (c * 255).clip(0, 255).astype(np.uint8))
print('fundo ok', c.shape)
