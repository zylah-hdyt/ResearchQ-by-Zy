"""SFX dari folder user (+ suara air naik dari sampel gelembung user) lalu digabung VO, -14 LUFS.
python3 -I mix.py -> audio.wav"""
import json, pathlib, shutil, subprocess, sys, wave
import numpy as np
H = pathlib.Path(__file__).resolve().parent; SR = 48000
FF = str(pathlib.Path.home() / '.local/ffmpeg/ffmpeg'); USER = H / '../sfx/user'; OUT = H / 'sfx'
OUT.mkdir(exist_ok=True)
def one(name):
    hit = sorted(USER.rglob(name))
    if not hit: sys.exit('tidak ada: ' + name)
    return hit[0]
FILES = {'tap': 'UI - Tombol UI Sentuh Kaca Halus.wav', 'pop': 'Pop Bubble Sound Effect.mp3', 'ding': 'correct sfx.mp3',
         'klik': 'mouse click.mp3', 'whoosh': 'Copy of Whoosh Airy Suction 01.wav'}
for k, v in FILES.items():
    shutil.copy(one(v), OUT / (k + pathlib.Path(v).suffix))
# air naik: sampel gelembung diputar makin cepat (nada naik) selama animasi
raw = subprocess.run([FF, '-v', 'error', '-i', str(one('SFX- Liquid5.mp3')), '-af', 'highpass=f=250', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
src = np.frombuffer(raw, dtype='<f4').astype(float)[int(.15 * SR):]
def rise(name, dur):
    n = int(dur * SR); u = np.linspace(0, 1, n)
    pos = np.cumsum(.75 * (2.4 ** u))
    y = np.interp(pos % (len(src) - 1), np.arange(len(src)), src)
    k = int(.04 * SR); env = np.sqrt(np.convolve(y * y, np.ones(k * 3) / (k * 3), 'same'))
    y = y / np.maximum(env, np.percentile(env, 40))          # ratakan gelembung supaya terdengar mengalir
    y *= (.4 + .6 * u) * np.minimum(1, u * dur / .08) * np.minimum(1, (1 - u) * dur / .14)
    y /= np.abs(y).max()
    with wave.open(str(OUT / (name + '.wav')), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32000).astype('<i2').tobytes())
rise('air_labu', 1.25)
# pop per ikon "8 tes": sampel pop yang sama, nada naik sedikit tiap ikon
pop = next(OUT.glob('pop.*'))
for j in range(8):
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(pop), '-af', f'aresample={SR},asetrate={int(SR * (1 + .05 * j))},aresample={SR}', str(OUT / f'pop{j+1}.wav')], check=True)
c = []
add = lambda t, s, v: c.append({'t': round(t, 2), 'sfx': s, 'vol': v})
add(.05, 'pop', .22); add(1.5, 'pop', .2); add(2.7, 'ding', .16)
for t in (4.5, 6.8): add(t, 'tap', .16)
add(8.95, 'whoosh', .14)
for j in range(8): add(9.5 + j * .2, f'pop{j+1}', .24)
for t in (12.2, 17.2, 20.9, 25.6, 29.4, 32.9, 35.9, 45.2, 67.5, 69.4): add(t, 'tap', .15)
for t in (41.55, 43.0, 54.05, 56.2): add(t, 'air_labu', .28)          # air hanya untuk labu
add(40.6, 'pop', .18); add(44.4, 'whoosh', .16)
add(60.05, 'ding', .18); add(60.9, 'pop', .16); add(65.4, 'ding', .15); add(72.8, 'pop', .2); add(75.65, 'ding', .16)
add(76.4, 'whoosh', .14); add(81.6, 'klik', .35)
c.sort(key=lambda x: x['t'])
(H / 'cues.json').write_text('[\n' + ',\n'.join(json.dumps(x) for x in c) + '\n]\n')
env = dict(__import__('os').environ, PATH=str(pathlib.Path(FF).parent) + ':' + __import__('os').environ['PATH'])
subprocess.run([sys.executable, '-I', str(H / 'sfx.py'), 'mix', str(H / 'cues.json'), '83.2', str(H / 'sfx_track.wav'), str(OUT)], check=True, env=env)
# VO + SFX, lalu loudnorm dua tahap
pre = str(H / 'pre.wav')
subprocess.run([FF, '-y', '-v', 'error', '-i', str(H / '../claude-vs-chatgpt/film/vo.wav'), '-i', str(H / 'sfx_track.wav'), '-filter_complex',
    '[0]aresample=48000,apad=whole_dur=83.2[v];[1]anull[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:83.2', pre], check=True)
LN = 'loudnorm=I=-14:TP=-1.5:LRA=11'
log = subprocess.run([FF, '-hide_banner', '-i', pre, '-af', LN + ':print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(log[log.rindex('{'):log.rindex('}') + 1])
subprocess.run([FF, '-y', '-v', 'error', '-i', pre, '-af', LN + f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true", '-ar', '48000', str(H / 'ln.wav')], check=True)
# loudnorm mentok di batas puncak; naikkan sisanya lewat limiter
def lufs(p):
    out = subprocess.run([FF, '-hide_banner', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(out[out.rindex('I:') + 2:].split()[0])
gain = -14 - lufs(str(H / 'ln.wav'))
for _ in range(3):
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(H / 'ln.wav'), '-af', f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=60:level=false,aresample=48000', str(H / 'audio.wav')], check=True)
    d = -14 - lufs(str(H / 'audio.wav'))
    if abs(d) < .2: break
    gain += d
print('cue:', len(c))
