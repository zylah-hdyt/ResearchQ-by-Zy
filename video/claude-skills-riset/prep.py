"""Screenshot user + PDF Library Skills (img/, tidak di-commit) -> img/x/*.jpg. python3 -I prep.py
Nomor HP, nama anggota dan foto profil diburamkan sebelum dipakai."""
import pathlib, subprocess
from PIL import Image, ImageFilter
H = pathlib.Path(__file__).resolve().parent; I = H / 'img'; X = I / 'x'; X.mkdir(exist_ok=True)
S = 1290 / 923                       # screenshot 1290 px, koordinat dicatat di tampilan 923 px
def blur(im, boxes):
    for b in boxes:
        b = tuple(round(v * S) for v in b); r = im.crop(b).filter(ImageFilter.GaussianBlur(22)); im.paste(r, b)
    return im
def put(src, name, box=None, w=None, hide=(), scale=True):
    im = Image.open(I / src).convert('RGB'); im = blur(im, hide)
    if box: im = im.crop(tuple(round(v * S) for v in box) if scale else box)
    if w and im.width > w: im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(X / (name + '.jpg'), quality=92)
put('poster.png', 'poster', w=760, scale=False)
put('wa_files1.png', 'guide', (188, 518, 888, 902), w=720)          # Claude Guide Book.pdf
put('wa_files2.png', 'etika', (188, 308, 888, 735), w=720)          # AI Is Copilot, Not A Pilot
put('wa_files2.png', 'lib', (188, 742, 888, 1125), w=720)           # ResearchQ Library Skills.pdf
put('yt2.png', 'ytlist', (30, 330, 900, 1672), w=760)               # daftar tutorial NotYourLecture
put('komunitas.png', 'kom', (30, 265, 900, 1370), w=760,
    hide=[(180, 490, 890, 578), (180, 742, 890, 828), (180, 912, 890, 998), (180, 1084, 890, 1168), (180, 1254, 890, 1340)])
put('support.png', 'sup', (0, 250, 900, 1640), w=760,
    hide=[(110, 272, 720, 318), (10, 395, 85, 465), (220, 522, 870, 562)])
put('update.png', 'upd', (188, 262, 890, 1640), w=720)
put('linktree.png', 'lt', (0, 180, 1290, 2796), w=900, scale=False)   # setinggi layar ponsel
subprocess.run(['pdftoppm', '-r', '70', '-f', '1', '-l', '8', '-jpeg', str(I / 'library.pdf'), str(I / 'pg')], check=True)
for i in range(1, 9): put(f'pg-{i:02d}.jpg', f'pg{i}', w=560, scale=False)
print(sorted(p.name for p in X.iterdir()))
