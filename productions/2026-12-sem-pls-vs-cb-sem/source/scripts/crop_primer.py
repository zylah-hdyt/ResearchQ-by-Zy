# Crop short passages from the owner's Primer PDF and mark the key sentence (brand-yellow marker).
# Output goes to remotion/public/private/primer (gitignored: copyrighted material, never committed).
# Usage: python3 crop_primer.py <primer.pdf>
import sys, subprocess, re, os, html
from PIL import Image, ImageDraw
PDF = sys.argv[1]
OUT = 'source/remotion/public/private/primer'
DPI = 220; S = DPI / 72
# id, page, crop from, crop to, [(highlight from, highlight to), ...]
SPECS = [
 ('p35', 35, 'There are two types', 'sample data set.', [('primarily used', 'reject) theories'), ('It does this', 'sample data set.')]),
 ('p48a', 48, 'A crucial conceptual', 'underlying construct.', [('CB-SEM represents', 'associated indicators.')]),
 ('p48b', 48, 'PLS-SEM, on the other', '(Chapter 3).', [('regarded as a composite-based', 'SEM method'), ('combining the indicators', 'composite variables')]),
 ('p48c', 48, 'Researchers can include', 'without any limitations.', [('Researchers can include', 'without any limitations.')]),
 ('p49', 49, 'In short, PLS-SEM', 'endogenous constructs.', [('with the goal', 'explained variance)')]),
 ('p53', 53, 'Furthermore, since', 'certain situations.', [('does not have an established', 'certain situations.')]),
 ('p57', 57, 'While this rule', 'the estimates.', [('the minimum sample', 'the estimates.')]),
 ('p62a', 62, 'As can be seen,', 'all situations', [('not recommended as a universal', 'to CB-SEM.'), ('Neither of the', 'all situations')]),
 ('p62b', 62, 'Researchers need', 'Sánchez-Franco, 2012).', [('research objective, data', 'model setup')]),
 ('p62obj', 62, 'Rules of Thumb for', 'theory development);', [('testing a theoretical', 'prediction perspective;'), ('exploring theoretical', 'theory development);')]),
 ('p62model', 62, 'the structural model is complex', 'formatively measured constructs;', [('the structural model', 'model relationships;'), ('one or more formatively', 'constructs;')]),
 ('p62small', 62, 'a small population', 'lack of normality;', [('a small population', 'large sample sizes;'), ('distribution issues', 'normality;')]),
 ('p62other', 62, 'the research is based on secondary', 'follow-up analyses.', [('secondary data,', 'measurement theory;'), ('requires latent variable', 'follow-up analyses.')]),
 ('p63a', 63, 'the goal is theory', 'goodness-of-fit criterion.', [('the goal', 'confirmation;')]),
 ('p63b', 63, 'the goal is theory', 'goodness-of-fit criterion.', [('error terms require', 'covariation;'), ('requires a global', 'criterion.')]),
 ('p65cb', 65, 'PLS-SEM aims at maximizing', 'is minimized.', [('CB-SEM estimates', 'is minimized.')]),
 ('p65pls', 65, 'PLS-SEM aims at maximizing', 'is minimized.', [('PLS-SEM aims', 'least squares regressions.')]),
 ('p65both', 65, 'PLS-SEM aims at maximizing', 'is minimized.', [('PLS-SEM aims', 'least squares regressions.'), ('CB-SEM estimates', 'is minimized.')]),
]
def words(page):
    xml = subprocess.run(['pdftotext', '-f', str(page), '-l', str(page), '-bbox-layout', PDF, '-'], capture_output=True, text=True).stdout
    out = []
    for ln, line in enumerate(re.findall(r'<line [^>]*>(.*?)</line>', xml, re.S)):
        for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', line):
            out.append((html.unescape(m.group(5)), ln, *map(float, m.group(1, 2, 3, 4))))
    return out
def find(ws, phrase, start=0, end_of=False):
    ph = phrase.split()
    for i in range(start, len(ws) - len(ph) + 1):
        if all(ws[i + k][0].startswith(p) or p.startswith(ws[i + k][0]) and k == len(ph) - 1 for k, p in enumerate(ph)) and ws[i][0].startswith(ph[0]):
            return i + len(ph) - 1 if end_of else i
    raise SystemExit(f'phrase not found: {phrase!r}')
for sid, page, a, b, hls in SPECS:
    ws = words(page)
    i0 = find(ws, a); i1 = find(ws, b, i0, True)
    seg = ws[i0:i1 + 1]
    lines = sorted({w[1] for w in seg})
    line_words = [w for w in ws if w[1] in lines]
    x0 = min(w[2] for w in line_words); x1 = max(w[4] for w in line_words)
    y0 = min(w[3] for w in line_words); y1 = max(w[5] for w in line_words)
    png = f'/tmp/_p{page}'
    subprocess.run(['pdftoppm', '-hide-annotations', '-f', str(page), '-l', str(page), '-r', str(DPI), '-png', '-singlefile', PDF, png], check=True)
    im = Image.open(png + '.png').convert('RGB')
    ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); dr = ImageDraw.Draw(ov)
    for ha, hb in hls:
        j0 = find(ws, ha, i0); j1 = find(ws, hb, j0, True)
        for ln in sorted({w[1] for w in ws[j0:j1 + 1]}):
            lw = [w for w in ws[j0:j1 + 1] if w[1] == ln]
            dr.rectangle([min(w[2] for w in lw) * S - 4, min(w[3] for w in lw) * S - 2, max(w[4] for w in lw) * S + 4, max(w[5] for w in lw) * S + 4], fill=(255, 210, 31, 120))
    im = Image.alpha_composite(im.convert('RGBA'), ov).convert('RGB')
    pad = 22
    im.crop((int(x0 * S) - pad, int(y0 * S) - 2, int(x1 * S) + pad, int(y1 * S) + 5)).save(f'{OUT}/{sid}.png')
    print(sid, len(lines), 'lines')
subprocess.run(['pdfimages', '-f', '1', '-l', '1', '-j', PDF, '/tmp/_cover'], check=True)
Image.open('/tmp/_cover-000.jpg').convert('RGB').save(f'{OUT}/cover.jpg', quality=92)
print('cover ok')
