"""Gambar asli dari researchqofficial.netlify.app (img/, tidak di-commit) -> img/x/*.jpg. python3 -I prep.py"""
import pathlib
from PIL import Image
H = pathlib.Path(__file__).resolve().parent; I = H / 'img'; X = I / 'x'; X.mkdir(exist_ok=True)
def put(src, name, box=None, w=None):
    im = Image.open(I / src).convert('RGB')
    if box: im = im.crop(box)
    if w and im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(X / (name + '.jpg'), quality=92)
put('hasil-outer-merah-2.webp', 'outerM'); put('hasil-outer-merah.webp', 'outerM1'); put('hasil-hipotesis-merah.webp', 'hipM')
put('hasil-outer-hijau.webp', 'outerH'); put('hasil-htmt-hijau.webp', 'htmtH'); put('hasil-vif-outer.webp', 'vifO')
put('testi-6.webp', 'rev', (20, 692, 470, 782)); put('testi-9.webp', 'pub', (200, 668, 580, 815))
for i in range(1, 10): put(f'testi-{i}.webp', f't{i}', w=420)
for m in 'tam second-order mediasi 625 utaut2-moderasi moderasi-gender-usia kompleks tam-klasik 3x-1y tpb'.split(): put(f'model-{m}.webp', 'm_' + m, w=640)
put('jasa_sec.png', 'web', (0, 0, 1075, 2150), w=900)
put('linktree.png', 'lt', (0, 310, 1290, 2558), w=900)
print(sorted(p.name for p in X.iterdir()))
