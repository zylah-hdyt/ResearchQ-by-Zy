"""film.js + font + maskot + logo + bukaan mulut -> video.html. python3 -I build.py"""
import array, base64, json, pathlib, subprocess
H = pathlib.Path(__file__).resolve().parent; b = lambda p: base64.b64encode((H / p).read_bytes()).decode()
P = 'm_open m_thumb m_think m_point m_warn n_idea n_shrug n_wink'.split()
aset = {f'b_{k}': f'../assets/mascot/poses/b_{k}.png' for k in P} | {f'mo_{k}': f'../assets/mascot/mouths/mo_{k}.png' for k in P} | {'logo': '../smartpls-doctor/film/shots/sp_smartpls_logo.png'}
pcm = array.array('h', subprocess.run([str(pathlib.Path.home() / '.local/ffmpeg/ffmpeg'), '-v', 'error', '-i', str(H / 'src/vo.wav'), '-f', 's16le', '-ac', '1', '-ar', '12000', '-'], capture_output=True, check=True).stdout)
rms = [(sum(v * v for v in pcm[i:i + 400]) / 400) ** .5 for i in range(0, len(pcm) - 399, 400)]; ref = sorted(rms)[int(len(rms) * .9)]
env = [0 if r < ref * .08 else 1 if r < ref * .3 else 2 if r < ref * .6 else 3 for r in rms]
(H / 'video.html').write_text('<!doctype html><meta charset="utf-8"><style>@font-face{font-family:BL;font-weight:400 800;src:url(data:font/woff2;base64,' + b('font/baloo-2-latin-wght-normal.woff2')
  + ')}*{margin:0}body{width:1080px;height:1920px;overflow:hidden}canvas{display:block}</style><canvas width="1080" height="1920"></canvas><script>window.ENV=' + json.dumps(env) + ';window.ASET='
  + json.dumps({k: 'data:image/png;base64,' + b(v) for k, v in aset.items()}) + '</script><script>' + (H / 'film.js').read_text() + '</script>')
