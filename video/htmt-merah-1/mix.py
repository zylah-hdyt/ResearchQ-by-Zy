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
FILES = {'tap': 'UI - Tombol UI Sentuh Kaca Halus.wav', 'pop': 'Pop Bubble Sound Effect.mp3', 'ding': 'correct sfx.mp3',
         'klik': 'mouse click.mp3', 'whoosh': 'Copy of Whoosh Airy Suction 01.wav', 'drop': 'Sub Drop.mp3'}
for k, v in FILES.items():
    shutil.copy(one(v), OUT / (k + pathlib.Path(v).suffix))
# buang hening di depan file (Pop Bubble punya ~0,3 dtk hening, ding/klik ~0,07) supaya bunyi jatuh tepat di gerakannya
for k in ('pop', 'ding', 'klik'):
    src = next(OUT.glob(k + '.*')); tmp = OUT / (k + '_trim.wav')
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(src), '-af', 'silenceremove=start_periods=1:start_silence=0.005:start_threshold=-40dB', str(tmp)], check=True)
    src.unlink(); tmp.rename(OUT / (k + '.wav'))
# nada kalimba (V5+V6: nada tiap node/baris muncul), naik per item: 0, +2, +4, +7 semitone
nada = one('UI - Nada Notifikasi HP 02.mp3')
for j, st in enumerate((0, 2, 4, 7)):
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(nada), '-af', f'aresample={SR},asetrate={int(SR * 2 ** (st / 12))},aresample={SR}', str(OUT / f'nada{j+1}.wav')], check=True)
# swell yang mendarat tepat di potongan (V5): sapuan 0,78 dtk, mulai 0,7 dtk sebelum potong
shutil.copy(one('mixkit-fast-small-sweep-transition-166.wav'), OUT / 'sapu.wav')
c = []
add = lambda t, s, v: c.append({'t': round(t, 2), 'sfx': s, 'vol': v})
add(0.0, 'drop', .32); add(0.86, 'pop', .2)                                                   # hook
for t in (3.3, 4.48, 33.12, 34.36, 64.3, 64.8, 68.3, 72.0, 76.2, 88.6, 89.6, 104.68, 105.86, 108.0): add(t, 'pop', .26)   # pil / node
for t in (7.92, 8.25, 10.22, 35.3, 35.5, 65.24, 69.3, 74.12, 77.6, 91.9): add(t, 'tap', .2)                       # lingkaran / coret
for t in (11.6, 14.3, 20.55, 91.6, 93.26, 95.86, 99.76, 102.24): add(t, 'tap', .17)            # kartu / rekaman
for t in (3.5, 4.85, 106.6, 108.75): add(t, 'klik', .34)                                      # kursor
for t, n in ((19.45, 1), (19.7, 2), (19.95, 3), (68.14, 1), (71.96, 2), (76.22, 3),
             (83.46, 1), (84.3, 2), (85.24, 3), (85.84, 4), (108.8, 2)): add(t, f'nada{n}', .24) # baris / langkah / ukuran
for t in (40.7, 86.1): add(t, 'ding', .16)                                                    # HTMT diusulkan / semua dicek
for cut in (17.7, 20.4, 60.6, 66.8, 86.6, 91.6): add(cut - .55, 'sapu', .2)                                      # mendarat di potongan blur
add(40.7, 'drop', .2); add(90.06, 'drop', .26)                                                # HTMT / reveal skill
c.sort(key=lambda x: x['t'])
(H / 'cues.json').write_text('[\n' + ',\n'.join(json.dumps(x) for x in c) + '\n]\n')
env = dict(__import__('os').environ, PATH=str(pathlib.Path(FF).parent) + ':' + __import__('os').environ['PATH'])
subprocess.run([sys.executable, '-I', str(H / 'sfx.py'), 'mix', str(H / 'cues.json'), '111.7', str(H / 'sfx_track.wav'), str(OUT)], check=True, env=env)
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
