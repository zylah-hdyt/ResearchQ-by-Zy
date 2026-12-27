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
         'klik': 'mouse click.mp3', 'whoosh': 'Copy of Whoosh Airy Suction 01.wav',
         'stempel': 'Kertas - Stempel Karet Dokumen Tunggal.mp3', 'spidol': 'Kertas - Spidol Mencoret Kardus Singkat.mp3',
         'kecil': 'MA_Jaras72_Cute_Little_Pops_4.wav', 'blok': 'MA_ThreeStateAudio_SpeechBubbles_01.wav',
         'sobek': '9 paper rip.wav'}
for k, v in FILES.items():
    shutil.copy(one(v), OUT / (k + pathlib.Path(v).suffix))
# riser: ambil 0,6 dtk terakhir (puncaknya) supaya pas mendarat di kata "Gratis"
subprocess.run([FF, '-y', '-v', 'error', '-sseof', '-0.6', '-i', str(one('Copy of Riser Short 01.wav')), '-af', 'afade=t=in:d=0.25', str(OUT / 'naik.wav')], check=True)
# pop bernada naik untuk tiga logo yang muncul berurutan
pop = next(OUT.glob('pop.*'))
for j in range(3):
    subprocess.run([FF, '-y', '-v', 'error', '-i', str(pop), '-af', f'aresample={SR},asetrate={int(SR * (1 + .06 * j))},aresample={SR}', str(OUT / f'pop{j+1}.wav')], check=True)
c = []
add = lambda t, s, v: c.append({'t': round(t, 2), 'sfx': s, 'vol': v})
for t in (0.1, 0.85, 1.75, 12.94, 20.94, 30.45, 37.25): add(t, 'stempel', .3)              # judul besar menghantam
for t in (7.7, 8.5, 11.8, 20.4, 21.75, 23.45, 24.85): add(t, 'blok', .2)                   # judul terbuka dari bawah
for t in (5.08, 6.06, 6.38, 28.32, 28.46, 35.96, 36.5): add(t, 'kecil', .2)               # kata muncul ikut suara
for t in (4.3, 21.2, 23.9, 26.75): add(t, 'spidol', .26)                                   # garis / kotak / lingkaran digambar
for t in (9.9, 11.0, 29.5): add(t, 'spidol', .16)                                          # stabilo menyapu kata
add(13.3, 'sobek', .2)                                                                     # jawaban dipangkas
add(29.85, 'naik', .2)                                                                     # naik menuju "Gratis"
for t in (5.2, 14.1): add(t, 'pop', .3)                                                    # tombol / pil, di bawah suara VO
for t in (6.1, 15.1, 16.45, 26.6, 29.1, 32.5, 33.6, 38.0): add(t, 'pop', .2)              # tombol / pil muncul
for j, t in enumerate((18.6, 19.0, 19.4)): add(t, f'pop{j+1}', .22)                       # tiga logo AI, nada naik
for t in (2.5, 9.3, 10.6, 12.0, 21.9, 24.9, 27.9, 32.2): add(t, 'tap', .16)              # kartu masuk
for t in (5.6, 6.65, 22.45, 23.75, 26.7, 37.7): add(t, 'klik', .34)                        # kursor menekan
for t in (29.65, 31.0): add(t, 'ding', .17)                                                # hasil oke / gratis
add(20.3, 'whoosh', .15)                                                                   # pindah ke cara pasang
c.sort(key=lambda x: x['t'])
(H / 'cues.json').write_text('[\n' + ',\n'.join(json.dumps(x) for x in c) + '\n]\n')
env = dict(__import__('os').environ, PATH=str(pathlib.Path(FF).parent) + ':' + __import__('os').environ['PATH'])
subprocess.run([sys.executable, '-I', str(H / 'sfx.py'), 'mix', str(H / 'cues.json'), '40.5', str(H / 'sfx_track.wav'), str(OUT)], check=True, env=env)
# VO + SFX, lalu loudnorm dua tahap
pre = str(H / 'pre.wav')
subprocess.run([FF, '-y', '-v', 'error', '-i', str(H / 'src/vo.wav'), '-i', str(H / 'sfx_track.wav'), '-filter_complex',
    '[0]aresample=48000,apad=whole_dur=40.5[v];[1]anull[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:40.5', pre], check=True)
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
