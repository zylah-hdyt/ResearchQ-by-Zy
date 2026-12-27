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
         'klik': 'mouse click.mp3', 'whoosh': 'Copy of Whoosh Airy Suction 01.wav', 'drop': 'Sub Drop.mp3',
         'spidol': 'Kertas - Spidol Mencoret Kardus Singkat.mp3', 'sobek': '9 paper rip.wav'}
for k, v in FILES.items():
    shutil.copy(one(v), OUT / (k + pathlib.Path(v).suffix))
# nada kalimba (V5+V6: nada tiap node/baris muncul), naik per item: 0, +2, +4, +7 semitone
nada = one('UI - Nada Notifikasi HP 02.mp3')
for j, st in enumerate((0, 2, 4, 7)):
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(nada), '-af', f'aresample={SR},asetrate={int(SR * 2 ** (st / 12))},aresample={SR}', str(OUT / f'nada{j+1}.wav')], check=True)
# swell yang mendarat tepat di potongan (V5): sapuan 0,78 dtk, mulai 0,7 dtk sebelum potong
shutil.copy(one('mixkit-fast-small-sweep-transition-166.wav'), OUT / 'sapu.wav')
c = []
add = lambda t, s, v: c.append({'t': round(t, 2), 'sfx': s, 'vol': v})
add(0.0, 'drop', .32); add(0.85, 'pop', .2)                                                   # hook
for t, n in ((1.75, 1), (9.4, 1), (10.66, 2), (14.12, 1), (15.12, 2), (16.46, 3),
             (18.6, 1), (19.0, 2), (19.4, 4), (29.65, 4), (32.5, 1), (33.6, 2), (38.0, 3)):
    add(t, f'nada{n}', .24)                                                                   # node / baris / logo muncul
for t in (7.7, 11.76, 18.3, 30.4): add(t, 'pop', .22)                                               # node akar
for t in (5.2, 6.1, 26.6, 29.14, 37.4): add(t, 'pop', .24)                                    # pil / tombol
for t in (2.4, 12.1, 22.0, 23.5, 25.1, 27.9, 32.2): add(t, 'tap', .17)                       # kartu / screenshot
for t in (5.6, 6.65, 22.45, 23.75, 26.7, 37.7): add(t, 'klik', .34)                           # kursor
for t in (29.65, 31.0): add(t, 'ding', .16)                                                   # hasil oke / gratis
for t in (4.3, 21.2, 23.95, 26.75): add(t, 'spidol', .24)                                     # garis / kotak / lingkaran
add(13.3, 'sobek', .2)                                                                        # jawaban dipangkas
add(20.15, 'whoosh', .16)                                                                     # blur ke cara pasang
for cut in (30.3, 37.0): add(cut - .7, 'sapu', .2)                                            # mendarat di potongan
add(30.5, 'drop', .26)                                                                        # reveal "Gratis"
c.sort(key=lambda x: x['t'])
(H / 'cues.json').write_text('[\n' + ',\n'.join(json.dumps(x) for x in c) + '\n]\n')
env = dict(__import__('os').environ, PATH=str(pathlib.Path(FF).parent) + ':' + __import__('os').environ['PATH'])
subprocess.run([sys.executable, '-I', str(H / 'sfx.py'), 'mix', str(H / 'cues.json'), '40.5', str(H / 'sfx_track.wav'), str(OUT)], check=True, env=env)
# musik latar (V5+V6 punya musik di bawah suara dari awal sampai akhir), ~19 dB di bawah VO
def lufs(p):
    out = subprocess.run([FF, '-hide_banner', '-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(out[out.rindex('I:') + 2:].split()[0])
mus = one('Tropic Fuse - French Fuse.mp3'); subprocess.run([FF, '-y', '-v', 'error', '-i', str(mus), '-t', '40.5', '-ac', '1', '-ar', '48000', str(H / 'mus.wav')], check=True)
mg = lufs(str(H / 'src/vo.wav')) - 19 - lufs(str(H / 'mus.wav'))
pre = str(H / 'pre.wav')
subprocess.run([FF, '-y', '-v', 'error', '-i', str(H / 'src/vo.wav'), '-i', str(H / 'sfx_track.wav'), '-i', str(H / 'mus.wav'), '-filter_complex',
    f'[0]aresample=48000,apad=whole_dur=40.5[v];[1]anull[s];[2]volume={mg:.2f}dB,afade=t=in:d=0.2,afade=t=out:st=39.3:d=1.2[m];[v][s][m]amix=inputs=3:normalize=0:duration=longest,atrim=0:40.5', pre], check=True)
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
