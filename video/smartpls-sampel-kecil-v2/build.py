"""film.js + font + logo -> video.html. python3 -I build.py"""
import base64, pathlib
H = pathlib.Path(__file__).resolve().parent; b = lambda p: base64.b64encode((H / p).read_bytes()).decode()
(H / 'video.html').write_text('<!doctype html><meta charset="utf-8"><style>@font-face{font-family:BG;font-weight:200 800;src:url(data:font/woff2;base64,' + b('font/bricolage-grotesque-latin-wght-normal.woff2')
  + ')}*{margin:0}body{width:1080px;height:1920px;overflow:hidden}canvas{display:block}</style><canvas width="1080" height="1920"></canvas><script>window.LOGO_URI="data:image/png;base64,'
  + b('../smartpls-doctor/film/shots/sp_smartpls_logo.png') + '"</script><script>' + (H / 'film.js').read_text() + '</script>')
