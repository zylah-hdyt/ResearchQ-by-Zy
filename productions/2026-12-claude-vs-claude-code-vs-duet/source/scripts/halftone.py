"""Editorial halftone versions of the B-roll photos (ink dots on cream paper) for the collage B-roll."""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageOps, ImageFilter
src_dir, names = sys.argv[1], sys.argv[2:]
W, CELL, SS = 1500, 10, 3
for n in names:
    im = Image.open(f"{src_dir}/{n}.jpg").convert("L")
    im = im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
    im = ImageOps.autocontrast(im, cutoff=2).filter(ImageFilter.UnsharpMask(2, 120))
    g = (np.asarray(im).astype(float) / 255) ** 0.65
    h, w = g.shape
    out = Image.new("RGB", (w * SS, h * SS), (250, 247, 239))
    d = ImageDraw.Draw(out)
    for y in range(0, h, CELL):
        for x in range(0, w, CELL):
            v = 1 - g[y:y + CELL, x:x + CELL].mean()
            r = (CELL * 0.6) * np.sqrt(v) * SS
            if r > 0.4:
                cx, cy = (x + CELL / 2) * SS, (y + CELL / 2) * SS
                d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(20, 20, 19))
    out = out.resize((w, h), Image.LANCZOS)
    out.save(f"{src_dir}/ht_{n}.jpg", quality=90)
    print("ok", n, out.size)
