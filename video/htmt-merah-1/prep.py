"""Aset lokal (tidak di-commit): tabel HTMT, potongan highlight artikel, frame rekaman yang nama skill-nya disamarkan.
python3 -I prep.py   (butuh src/rec.mp4, src/2.png 3.png 4.png, img/rec dari ffmpeg)"""
import pathlib, subprocess
import numpy as np
from PIL import Image, ImageFilter
H = pathlib.Path(__file__).resolve().parent; I = H / 'img'; FF = str(pathlib.Path.home() / '.local/ffmpeg/ffmpeg')
(I / 'rec').mkdir(parents=True, exist_ok=True); (I / 'recb').mkdir(exist_ok=True)
if not any((I / 'rec').iterdir()):
    subprocess.run([FF, '-v', 'error', '-y', '-i', str(H / 'src/rec.mp4'), '-vf', 'fps=15,crop=960:1010:480:70', '-q:v', '3', str(I / 'rec/r%04d.jpg')], check=True)
subprocess.run([FF, '-v', 'error', '-y', '-ss', '17.5', '-i', str(H / 'src/rec.mp4'), '-frames:v', '1', '-vf', 'crop=600:281:820:130', str(I / 'table.png')], check=True)
S = lambda f: Image.open(H / 'src' / f).convert('RGB')
S('4.png').crop((110, 288, 700, 553)).save(I / 'hens_a.png')
S('4.png').crop((722, 112, 1312, 712)).save(I / 'hens_b.png')
S('3.png').crop((20, 130, 1420, 300)).save(I / 'raso.png')
S('2.png').save(I / 'ringle.png')
# nama skill (teks biru) disamarkan sebelum reveal
for p in sorted((I / 'rec').glob('r*.jpg')):
    im = Image.open(p).convert('RGB'); a = np.asarray(im).astype(int)
    m = (a[..., 2] > 110) & (a[..., 2] - a[..., 0] > 35) & (a[..., 2] - a[..., 1] > 8)
    mask = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(35)).filter(ImageFilter.GaussianBlur(6))
    Image.composite(im.filter(ImageFilter.GaussianBlur(12)), im, mask).save(I / 'recb' / p.name, quality=90)
print('ok', len(list((I / 'recb').glob('*.jpg'))))
