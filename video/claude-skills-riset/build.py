"""film.js + film.css + font + gambar + maskot + bukaan mulut -> video.html. python3 -I build.py (jalankan prep.py dulu)"""
import array, base64, json, pathlib, subprocess
H = pathlib.Path(__file__).resolve().parent; b = lambda p: base64.b64encode(p.read_bytes()).decode()
M = H / '../assets/mascot'; P = 'm_thumb n_present n_idea n_wink'.split()
aset = {p.stem: 'data:image/jpeg;base64,' + b(p) for p in sorted((H / 'img/x').glob('*.jpg'))}
aset |= {p.stem.replace('-icon', ''): 'data:image/svg+xml;base64,' + b(p) for p in sorted((H / 'img').glob('*-icon.svg'))}
aset |= {f'{d}_{k}': 'data:image/png;base64,' + b(M / f'{s}/{d}_{k}.png') for k in P for d, s in (('b', 'poses'), ('mo', 'mouths'))}
# bukaan mulut 0-3 per frame dari VO (30 per detik)
pcm = array.array('h', subprocess.run([str(pathlib.Path.home() / '.local/ffmpeg/ffmpeg'), '-v', 'error', '-i', str(H / 'src/vo.wav'), '-f', 's16le', '-ac', '1', '-ar', '12000', '-'], capture_output=True, check=True).stdout)
rms = [(sum(v * v for v in pcm[i:i + 400]) / 400) ** .5 for i in range(0, len(pcm) - 399, 400)]; ref = sorted(rms)[int(len(rms) * .9)]
env = [0 if r < ref * .08 else 1 if r < ref * .3 else 2 if r < ref * .6 else 3 for r in rms]
(H / 'video.html').write_text('<!doctype html><meta charset="utf-8"><style>@font-face{font-family:FT;font-weight:300 900;src:url(data:font/woff2;base64,'
  + b(H / 'font/figtree-latin-wght-normal.woff2') + ')}' + (H / 'film.css').read_text() + '</style><body><div id="st"></div><script>window.ENV=' + json.dumps(env) + ';window.ASET='
  + json.dumps(aset) + '</script><script>' + (H / 'film.js').read_text() + '</script>')
