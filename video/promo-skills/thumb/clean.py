"""python3 -I clean.py in.png out.jpg : drop the logo row and the last line, enlarge "Stop Prompting?" from the user's own image."""
import sys, numpy as np
from PIL import Image, ImageFilter, ImageDraw
im = Image.open(sys.argv[1]).convert('RGB').resize((1672, 941)); a = np.asarray(im).astype(float)
# cut-outs: the blue channel separates white letters from both black and yellow
al = np.zeros(a.shape[:2]); al[165:425, 60:675] = np.clip((a[165:425, 60:675, 2] - 60) / 170, 0, 1)
stop = Image.fromarray((al * 255).astype('uint8')).crop((60, 160, 680, 430))
y = a.copy(); y[380:440, 478:570] = y[380:440, 380:472]                       # torn edge under the old "p"
q = y[380:452, 470:580]; q[q[..., 0] > 95] = np.median(y[445:452, 200:460].reshape(-1, 3)[y[445:452, 200:460].reshape(-1, 3)[:, 0] > 200], axis=0)
m = ((y[..., 0] > 120) & (y[..., 2] < 130) & (y[..., 1] > 110)); k = np.zeros_like(m); k[370:652, 20:1003] = m[370:652, 20:1003]
o = Image.fromarray(np.where(k, 255, 0).astype('uint8')).filter(ImageFilter.MedianFilter(3)); o2 = o.convert('L')
ImageDraw.floodfill(o2, (0, 0), 128); sm = Image.fromarray(np.where(np.asarray(o2) == 128, 0, 255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.3))
strip = Image.fromarray(y.astype('uint8')).crop((20, 370, 1006, 662)); sm = sm.crop((20, 370, 1006, 662))
# background without any text: smooth surfaces fitted to the untouched dark pixels of the backdrop and of the card
Y, X = np.mgrid[0:941, 0:1672]; B = lambda x, y_: np.stack([np.ones(x.shape), x / 1672, y_ / 941, (x / 1672) ** 2, (y_ / 941) ** 2, x * y_ / 1672 / 941], -1)
def fit(mask):
    c = np.linalg.lstsq(B(X[mask], Y[mask]), a[mask], rcond=None)[0]; return B(X, Y) @ c
def poly(p, blur=1.0):
    q_ = Image.new('L', (1672 * 3, 941 * 3), 0); ImageDraw.Draw(q_).polygon([(u * 3, v * 3) for u, v in p], fill=255); return np.asarray(q_.resize((1672, 941), Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur))).astype(float)[..., None] / 255
back = fit((a.max(-1) < 22) & ((X < 820) | (Y < 85) | (Y > 900) | (X > 1610)))
inside = (X > 885) & (X < 1050) & (Y > 180) & (Y < 380) & (X - 838 > (Y - 215) * .19 + 20) & (a.max(-1) > 8) & (a.max(-1) < 70)
body = fit(inside); r = np.random.default_rng(1).normal(0, .8, a.shape)
b = a.copy(); w = poly([(0, 0), (826, 0), (826, 160), (826, 215), (846, 366), (866, 376), (1000, 376), (1006, 700), (1000, 941), (0, 941)], 3); b = b * (1 - w) + (back + r) * w
ys = np.arange(240, 366); wt = np.clip(a[240:366, 836:882, 2] - 90, 0, None); cx = (wt * np.arange(836, 882)).sum(1) / wt.sum(1); f1 = np.polyfit(ys, cx, 1); xl = lambda v: float(np.polyval(f1, v)); print('edge', f1, np.abs(cx - np.polyval(f1, ys)).max()); dk = a[384:392, 1006:1040].reshape(-1, 3).mean(0) - body[384:392, 1006:1040].reshape(-1, 3).mean(0)
w = poly([(xl(372), 372), (1004, 372), (1004, 560), (xl(560), 560)], 2); keep = np.clip((Y - 377) / 2, 0, 1)[..., None]; b = b * (1 - w * keep) + (body + dk * np.clip((Y - 376) / 30, 0, 1)[..., None] + r) * w * keep
col = a[300:372, 845:885].max(1); c0 = np.median(col, axis=0); w = poly([(xl(366) - 3.3, 366), (xl(366) + 3.3, 366), (xl(560) + 3.3, 560), (xl(560) - 3.3, 560)], .5) * np.clip((Y - 370) / 8, 0, 1)[..., None]; b = b * (1 - w) + c0 * w
g = Image.fromarray(np.clip(b, 0, 255).astype('uint8')); print(c0, dk)
def put(img, mask, x, y_, s, shadow=0):
    w, h = round(mask.width * s), round(mask.height * s); mk = mask.resize((w, h), Image.LANCZOS)
    if shadow:
        sh = Image.new('L', g.size, 0); sh.paste(mk, (x + 4, y_ + 12)); g.paste((0, 0, 0), (0, 0), sh.filter(ImageFilter.GaussianBlur(12)).point(lambda v: int(v * shadow)))
    g.paste(img.resize((w, h), Image.LANCZOS) if img else (255, 255, 255), (x, y_) if img else (x, y_, x + w, y_ + h), mk)
put(strip, sm, 14, 446, 1.03, .5); put(None, stop, 52, 128, 1.27, .35)
g.save(sys.argv[2], quality=95, subsampling=0); print(g.size)
