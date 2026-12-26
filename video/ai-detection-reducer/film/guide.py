#!/usr/bin/env python3
"""python3 -I guide.py <panduan.pdf> : word boxes of the guide in the pixels of assets/g-NN.png -> guide.js (local)."""
import subprocess, sys, json, re, os, html

H = os.path.dirname(os.path.abspath(__file__))
x = subprocess.run(['pdftotext', '-bbox', sys.argv[1], '-'], capture_output=True, check=True, text=True).stdout
pages = {}
for n, body in enumerate(re.findall(r'<page [^>]*>(.*?)</page>', x, re.S), 1):
    k = 992 / 594.96
    pages[f'g-{n:02d}'] = [[html.unescape(t), round(float(a) * k), round(float(b) * k), round(float(c) * k), round(float(d) * k)]
                           for a, b, c, d, t in re.findall(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', body)]
open(H + '/guide.js', 'w').write('window.GW=' + json.dumps(pages) + ';\n')
print(len(pages), 'pages')
