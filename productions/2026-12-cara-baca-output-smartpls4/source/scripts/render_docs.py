# Render owner's toolkit pages used in the video into remotion/public/private/docs (gitignored, paid product).
# Usage: python3 render_docs.py "<SEM-PLS Toolkit dir>"
# Never renders Playbook p24 (prompt shortcut) or Bagian K (p39-42, Turnitin).
# Owner rule (v3): the video never shows the words "Template Interpretasi". The TI footer
# ("Template Interpretasi Output SmartPLS") is repainted as "SEM-PLS Playbook" and the TI cover is not used.
import sys, subprocess, os, re
from PIL import Image, ImageDraw, ImageFont
D = sys.argv[1]
OUT = 'source/remotion/public/private/docs'; os.makedirs(OUT, exist_ok=True)
TI = [3, 5, 11, 12, 13, 16, 18, 22, 23, 25, 27, 29, 30, 32, 35]
PB = [5, 6, 9, 14, 18, 28, 30]
BLOCK = {24, 39, 40, 41, 42}
def page(pdf, n, name, dpi=130):
    subprocess.run(['pdftoppm', '-f', str(n), '-l', str(n), '-r', str(dpi), '-png', '-singlefile', os.path.join(D, pdf), os.path.join(OUT, name)], check=True)
FONT = '/usr/share/fonts/opentype/inter/Inter-Regular.otf'
def relabel_footer(n, name, dpi=130):
    bbox = subprocess.run(['pdftotext', '-f', str(n), '-l', str(n), '-bbox', os.path.join(D, 'Template Interpretasi.pdf'), '-'],
                          check=True, capture_output=True, text=True).stdout
    words = [(float(a), float(b), float(c), float(d), w) for a, b, c, d, w in
             re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)<', bbox)]
    foot = [x for x in words if x[1] > 780]
    i = next(k for k, x in enumerate(foot) if x[4] == 'Template' and foot[k + 1][4] == 'Interpretasi')
    span = foot[i:i + 6]  # Template Interpretasi Output SmartPLS | ResearchQ.id
    assert [x[4] for x in span] == ['Template', 'Interpretasi', 'Output', 'SmartPLS', '|', 'ResearchQ.id'], span
    k = dpi / 72
    x0, y0, x1, y1 = span[0][0] * k, span[0][1] * k, span[-1][2] * k, span[-1][3] * k
    f = os.path.join(OUT, name + '.png')
    im = Image.open(f).convert('RGB'); dr = ImageDraw.Draw(im)
    dr.rectangle([x0 - 2, y0 - 3, x1 + 4, y1 + 3], fill=(255, 255, 255))
    h = y1 - y0
    font = ImageFont.truetype(FONT, round(h * 1.0))
    dr.text((x0, y0 + h * 0.76), 'SEM-PLS Playbook  |  ResearchQ.id', font=font, fill=(107, 114, 128), anchor='ls')
    im.save(f)
for n in TI:
    page('Template Interpretasi.pdf', n, f'ti{n:02}')
    relabel_footer(n, f'ti{n:02}')
for n in PB:
    assert n not in BLOCK
    page('SmartPLS Playbook.pdf', n, f'pb{n:02}')
page('SmartPLS Playbook.pdf', 1, 'cover', 240)
page('SEM-PLS Workflow.pdf', 1, 'wf01', 130)
print(sorted(os.listdir(OUT)))
