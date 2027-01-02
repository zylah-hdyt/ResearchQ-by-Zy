"""film.js + orang.js + font + bahan + bukaan mulut -> video.html. python3 -I build.py"""
import array, base64, json, pathlib, subprocess
H = pathlib.Path(__file__).resolve().parent; b = lambda p: base64.b64encode((H / p).read_bytes()).decode()
P = 'm_warn n_idea m_thumb'.split(); M = '../assets/mascot/'
aset = {f'b_{k}': f'{M}poses/b_{k}.png' for k in P} | {f'mo_{k}': f'{M}mouths/mo_{k}.png' for k in P} | {'logo': '../smartpls-doctor/film/shots/sp_smartpls_logo.png', 'model': 'img/model.jpg', 'situs': 'img/sp.jpg', 'buku': 'img/buku.jpg', 'bio': 'img/bio.jpg', 'web': 'img/web.jpg', 'rq': '../smartpls-doctor/film/shots/av.jpg'}
pcm = array.array('h', subprocess.run([str(pathlib.Path.home() / '.local/ffmpeg/ffmpeg'), '-v', 'error', '-i', str(H / 'src/vo.wav'), '-f', 's16le', '-ac', '1', '-ar', '12000', '-'], capture_output=True, check=True).stdout)
rms = [(sum(v * v for v in pcm[i:i + 400]) / 400) ** .5 for i in range(0, len(pcm) - 399, 400)]; ref = sorted(rms)[int(len(rms) * .9)]
env = [0 if r < ref * .08 else 1 if r < ref * .3 else 2 if r < ref * .6 else 3 for r in rms]
mime = lambda p: 'image/png' if p.endswith('png') else 'image/jpeg'
(H / 'video.html').write_text('<!doctype html><meta charset="utf-8"><style>@font-face{font-family:ON;font-weight:100 900;src:url(data:font/woff2;base64,' + b('font/onest-latin-wght-normal.woff2') + ')}'
  + (H / 'film.css').read_text() + '</style><body><div id="st"></div><script>window.ENV=' + json.dumps(env) + ';window.ASET=' + json.dumps({k: f'data:{mime(v)};base64,' + b(v) for k, v in aset.items()})
  + '</script><script>' + (H / 'orang.js').read_text() + '</script><script>' + (H / 'film.js').read_text() + '</script>')
