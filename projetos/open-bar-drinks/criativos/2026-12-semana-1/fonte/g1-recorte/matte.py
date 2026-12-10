#!/usr/bin/env python3
"""Recorte (matting) de um bruto da G1 com Robust Video Matting (ONNX, CPU).
uso: matte.py IMG_8032 [ratio]
 -> $SCR/matte/IMG_8032/fg/%04d.jpg (quadro tonemapped HDR->SDR, 1080x1920)
    $SCR/matte/IMG_8032/a/%04d.png  (alfa 8 bits)
Modelo: $SCR/modelos/rvm_resnet50_fp32.onnx (ou RVM_MODEL)."""
import sys, os, subprocess, numpy as np, cv2, onnxruntime as ort, time
S = os.path.dirname(os.path.abspath(__file__))
P = os.path.dirname(S)
SCR = os.environ.get('SCR', os.path.join(P, '..', 'trabalho'))
BRUTOS = os.environ.get('BRUTOS', os.path.join(P, '..', 'brutos-g1'))
b = sys.argv[1]; ratio = float(sys.argv[2]) if len(sys.argv) > 2 else 0.4
model = os.environ.get('RVM_MODEL', os.path.join(SCR, 'modelos', 'rvm_resnet50_fp32.onnx'))
W, H = 1080, 1920
TM = ("zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt709,tonemap=hable:desat=0,"
      "zscale=t=bt709:m=bt709:r=tv,format=rgb24")
o = os.path.join(SCR, 'matte', b); os.makedirs(o + '/fg', exist_ok=True); os.makedirs(o + '/a', exist_ok=True)
p = subprocess.Popen(['ffmpeg', '-v', 'error', '-i', os.path.join(BRUTOS, b + '.mov'), '-vf', TM, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
so = ort.SessionOptions(); so.intra_op_num_threads = int(os.environ.get('THREADS', '4'))
sess = ort.InferenceSession(model, so, providers=['CPUExecutionProvider'])
rec = [np.zeros((1, 1, 1, 1), np.float32)] * 4
dr = np.array([ratio], np.float32)
i = 0; t0 = time.time()
while True:
    buf = p.stdout.read(W * H * 3)
    if len(buf) < W * H * 3: break
    i += 1
    fr = np.frombuffer(buf, np.uint8).reshape(H, W, 3)
    src = (fr.astype(np.float32) / 255).transpose(2, 0, 1)[None]
    fgr, pha, *rec = sess.run(None, {'src': src, 'r1i': rec[0], 'r2i': rec[1], 'r3i': rec[2], 'r4i': rec[3], 'downsample_ratio': dr})
    a = (pha[0, 0] * 255 + 0.5).clip(0, 255).astype(np.uint8)
    cv2.imwrite(f'{o}/a/{i:04d}.png', a)
    # borda: usa a cor de frente estimada pelo RVM (tira o branco da parede que vaza no cabelo)
    al = pha[0, 0][..., None]
    w = np.clip((al - 0.75) / 0.23, 0, 1); w = w * w * (3 - 2 * w)
    fg = fr.astype(np.float32) * w + (fgr[0].transpose(1, 2, 0) * 255) * (1 - w)
    cv2.imwrite(f'{o}/fg/{i:04d}.jpg', cv2.cvtColor(fg.clip(0, 255).astype(np.uint8), cv2.COLOR_RGB2BGR), [cv2.IMWRITE_JPEG_QUALITY, 96])
    if i % 30 == 0: print(b, i, '%.2fs/q' % ((time.time() - t0) / i), flush=True)
print(b, 'ok', i, 'quadros')
