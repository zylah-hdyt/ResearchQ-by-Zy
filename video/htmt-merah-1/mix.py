"""SFX dari folder user lalu digabung VO, -14 LUFS.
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
# v4 poster: sedikit bunyi, tiap bunyi punya alasan (potong besar, hantaman kata, angka, jepret, coret, centang)
FILES = {'land': ('Copy of Reverse Suction Whoosh 08.wav', 1.7), 'air': ('Copy of Whoosh Airy Suction 01.wav', 1.1),
         'hit': ('Hit 2.mp3', 1.4), 'hit2': ('Hit 3.mp3', 1.4), 'rise': ('Copy of Riser Short 01.wav', 2.3),
         'shut': ('Camera Shutter_01.wav', .7), 'zip': ('Safety Cable Fasteners 1.mp3', .75), 'ding': ('correct sfx.mp3', 1.4),
         'klik': ('mouse click.mp3', .35), 'drop': ('Sub Drop.mp3', 2.0), 'metal': ('Copy of Hit Metal Reverb 05.wav', 2.0)}
PEAK = {}
for k, (v, mx) in FILES.items():
    src = one(v)
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(src), '-af', f'silenceremove=start_periods=1:start_silence=0.005:start_threshold=-45dB,atrim=0:{mx},afade=t=out:st={mx-.25:.2f}:d=0.25', '-ar', str(SR), '-ac', '1', str(OUT / (k + '.wav'))], check=True)
    with wave.open(str(OUT / (k + '.wav'))) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(float)
    PEAK[k] = float(np.argmax(np.abs(x)) / SR)          # detik puncak: bunyi "mendarat" tepat di potongan
c = []
add = lambda t, s, v: c.append({'t': round(t, 2), 'sfx': s, 'vol': v})
land = lambda t, s, v: add(max(0, t - PEAK[s]), s, v)
# v5 Flow UI: bunyi mengikuti gerak. Transisi dibaca langsung dari video.src.html
import re
TR = [(float(t), k) for t, k in re.findall(r"bd\(([\d.]+),'\w',\{tr:'(\w+)'", (H / 'video.src.html').read_text())]
BIG = {17.62, 39.1, 66.72, 86.55, 104.6}                                                      # pergantian bagian besar
for t, k in TR:
    if t in BIG or k == 'iris': land(t, 'land', .3)
    else: land(t, 'air', .2)                                                                  # adegan mengecil / terbang masuk / sheet naik
for t in (3.72, 4.96, 106.2, 108.0): add(t, 'klik', .4)                                       # tombol ditekan
add(40.7, 'hit', .45); add(90.82, 'hit', .4)                                                  # HTMT diusulkan / nama skill
land(10.6, 'rise', .28)                                                                        # batang 0,956 terisi melewati 0,90
add(11.94, 'shut', .5)                                                                         # screenshot
add(35.26, 'zip', .4); add(35.44, 'zip', .34)                                                 # dua kriteria dicoret
for t in (19.8, 19.95, 20.1, 41.1, 80.9, 81.6, 83.61, 84.45, 85.39, 85.99): add(t, 'ding', .13)   # centang
add(64.8, 'metal', .28); add(77.6, 'drop', .22); add(69.3, 'air', .18); add(79.0, 'air', .16)   # A kembar / x3 dihapus / skala dibalik / x4 geser
c.sort(key=lambda x: x['t'])
(H / 'cues.json').write_text('[\n' + ',\n'.join(json.dumps(x) for x in c) + '\n]\n')
env = dict(__import__('os').environ, PATH=str(pathlib.Path(FF).parent) + ':' + __import__('os').environ['PATH'])
# v4: campur langsung (sfx.py mewajibkan tap/pop, dua bunyi yang user anggap murahan)
y = np.zeros(int(111.7 * SR))
for q in c:
    with wave.open(str(OUT / (q['sfx'] + '.wav'))) as w:
        x = np.frombuffer(w.readframes(w.getnframes()), dtype='<i2').astype(float)
    x = x / (np.max(np.abs(x)) or 1) * q['vol']; i0 = int(q['t'] * SR); n = min(len(x), len(y) - i0); y[i0:i0 + n] += x[:n]
with wave.open(str(H / 'sfx_track.wav'), 'w') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
# tanpa musik latar (user, 2026-12-27: hapus backsound)
def lufs(p):
    out = subprocess.run([FF, '-hide_banner', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(out[out.rindex('I:') + 2:].split()[0])
pre = str(H / 'pre.wav')
subprocess.run([FF, '-y', '-v', 'error', '-i', str(H / 'src/vo.wav'), '-i', str(H / 'sfx_track.wav'), '-filter_complex',
    '[0]aresample=48000,apad=whole_dur=111.7[v];[1]anull[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:111.7', pre], check=True)
LN = 'loudnorm=I=-14:TP=-1.5:LRA=11'
log = subprocess.run([FF, '-hide_banner', '-i', pre, '-af', LN + ':print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(log[log.rindex('{'):log.rindex('}') + 1])
subprocess.run([FF, '-y', '-v', 'error', '-i', pre, '-af', LN + f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true", '-ar', '48000', str(H / 'ln.wav')], check=True)
# loudnorm mentok di batas puncak; naikkan sisanya lewat limiter
gain = -14 - lufs(str(H / 'ln.wav'))
for _ in range(3):
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(H / 'ln.wav'), '-af', f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=60:level=false,aresample=48000', str(H / 'audio.wav')], check=True)
    d = -14 - lufs(str(H / 'audio.wav'))
    if abs(d) < .2: break
    gain += d
print('cue:', len(c))
