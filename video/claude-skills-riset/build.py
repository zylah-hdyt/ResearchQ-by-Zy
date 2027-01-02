"""film.js + film.css + font + gambar -> video.html. python3 -I build.py (jalankan prep.py dulu)"""
import base64, json, pathlib
H = pathlib.Path(__file__).resolve().parent; b = lambda p: base64.b64encode(p.read_bytes()).decode()
aset = {p.stem: 'data:image/jpeg;base64,' + b(p) for p in sorted((H / 'img/x').glob('*.jpg'))}
aset |= {p.stem.replace('-icon', ''): 'data:image/svg+xml;base64,' + b(p) for p in sorted((H / 'img').glob('*-icon.svg'))}
(H / 'video.html').write_text('<!doctype html><meta charset="utf-8"><style>@font-face{font-family:FT;font-weight:300 900;src:url(data:font/woff2;base64,'
  + b(H / 'font/figtree-latin-wght-normal.woff2') + ')}' + (H / 'film.css').read_text() + '</style><body><div id="st"></div><script>window.ASET='
  + json.dumps(aset) + '</script><script>' + (H / 'film.js').read_text() + '</script>')
