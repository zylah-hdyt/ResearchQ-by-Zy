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
# sedikit bunyi, satu jenis kejadian satu bunyi; tidak ada bunyi transisi, tidak ada musik
FILES = {'nada': ('UI - Nada Notifikasi HP 02.mp3', .83), 'hit': ('Hit 3.mp3', 1.8), 'ding': ('correct sfx.mp3', 1.4), 'klik': ('mouse click.mp3', .35), 'naik': ('riser.wav', 1.2)}
NAIK = {'nada2': 2, 'nada3': 4, 'nada4': 7, 'nada5': 9}   # nada yang sama, naik per setengah nada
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
for k, st in NAIK.items():
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(OUT / 'nada.wav'), '-af', f'asetrate={int(SR * 2 ** (st / 12))},aresample={SR}', str(OUT / (k + '.wav'))], check=True)
add(5.48, 'nada', .2); add(8.26, 'nada3', .2)                       # save terisi, follow tercentang
for k, (t, n) in enumerate(((10.86, 'nada'), (11.76, 'nada2'), (13.08, 'nada3'), (14.1, 'nada4'), (15.46, 'nada5'))): add(t, n, .13)   # lima tahap menyala
land(22.6, 'naik', .16)                                             # 68 halaman mendarat
add(37.34, 'ding', .14)                                             # diajarin sampai bisa
land(45.32, 'hit', .28)                                             # Rp250.000
add(55.95, 'nada', .2); add(57.35, 'klik', .4)                      # komen terkirim; tombol Ebook, Software & Claude Skill
c.sort(key=lambda x: x['t'])
(H / 'cues.json').write_text('[\n' + ',\n'.join(json.dumps(x) for x in c) + '\n]\n')
env = dict(__import__('os').environ, PATH=str(pathlib.Path(FF).parent) + ':' + __import__('os').environ['PATH'])
# v4: campur langsung (sfx.py mewajibkan tap/pop, dua bunyi yang user anggap murahan)
y = np.zeros(int(60.5 * SR))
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
    '[0]aresample=48000,apad=whole_dur=60.5[v];[1]anull[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:60.5', pre], check=True)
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
