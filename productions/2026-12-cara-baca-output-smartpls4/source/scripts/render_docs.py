# Render owner's toolkit pages used in the video into remotion/public/private/docs (gitignored, paid product).
# Usage: python3 render_docs.py "<SEM-PLS Toolkit dir>"
# Never renders Playbook p24 (prompt shortcut) or Bagian K (p39-42, Turnitin).
import sys, subprocess, os
D = sys.argv[1]
OUT = 'source/remotion/public/private/docs'; os.makedirs(OUT, exist_ok=True)
TI = [3, 5, 11, 12, 13, 16, 18, 22, 23, 25, 27, 29, 30, 32, 35]
PB = [5, 6, 9, 14, 18, 28, 30]
BLOCK = {24, 39, 40, 41, 42}
def page(pdf, n, name, dpi=130):
    subprocess.run(['pdftoppm', '-f', str(n), '-l', str(n), '-r', str(dpi), '-png', '-singlefile', os.path.join(D, pdf), os.path.join(OUT, name)], check=True)
for n in TI: page('Template Interpretasi.pdf', n, f'ti{n:02}')
for n in PB:
    assert n not in BLOCK
    page('SmartPLS Playbook.pdf', n, f'pb{n:02}')
page('SmartPLS Playbook.pdf', 1, 'cover', 240)
page('Template Interpretasi.pdf', 1, 'ti_cover', 130)
page('SEM-PLS Workflow.pdf', 1, 'wf01', 130)
print(sorted(os.listdir(OUT)))
