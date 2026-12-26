#!/usr/bin/env python3
"""python3 mix.py silent.mp4 out.mp4 : user's VO + one DIFFERENT sample per moment from the user's SFX packs
(video/sfx/user, local). -14 LUFS, true peak <= -1.5. Also writes sfx_used.txt (the cue sheet)."""
import subprocess, sys, json, re, os, glob
import numpy as np

H = os.path.dirname(os.path.abspath(__file__))
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg')
SR = 48000
S = os.path.join(H, '../../sfx/user')
VO = os.path.join(H, 'vo.wav')
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqcvg/mix/')
os.makedirs(W, exist_ok=True)
D = 83.2
N = int(D * SR)

# kind: level of the loudest 100 ms against the voice (dB), longest length kept (s), seconds kept before the peak
KIND = {'move': (-4, 1.2, .45), 'rise': (-7, 1.5, 1.2), 'hit': (-2, 1.3, None), 'ui': (-5, .7, None), 'bed': (-9, 1.3, None)}

# (moment on screen, file name ending, kind)
CUES = [
    (0.05, 'pop.wav', 'ui'),
    (1.5, 'error-126627.mp3', 'hit'),
    (1.56, 'impact.wav', 'hit'),
    (1.98, 'SFX- Swoosh01.mp3', 'move'),
    (2.14, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (2.35, 'tick.wav', 'ui'),
    (2.5, 'Camera Shutter_01.wav', 'ui'),
    (2.65, 'Shutter Zenit.mp3', 'ui'),
    (2.8, 'Safety Cable Fasteners 1.mp3', 'ui'),
    (2.9, 'whoosh.wav', 'move'),
    (2.95, 'Safety Cable Fasteners 3.wav', 'ui'),
    (3.1, 'clunk.wav', 'ui'),
    (3.25, 'tick.wav', 'ui'),
    (3.4, 'Camera Shutter_01.wav', 'ui'),
    (4.72, 'SFX- Swoosh06.mp3', 'move'),
    (5.2, 'MA_Jaras72_Cute_Little_Pops_4.wav', 'ui'),
    (6.5, 'Hit 2.mp3', 'hit'),
    (6.75, 'MA_ThreeStateAudio_SpeechBubbles_01.wav', 'ui'),
    (8.9, 'SFX- Swoosh09.mp3', 'move'),
    (8.98, 'Hit 3.mp3', 'hit'),
    (9.08, 'SFX- Ui01.mp3', 'ui'),
    (9.28, 'SFX- Ui03.mp3', 'ui'),
    (9.48, 'SFX- Ui05.mp3', 'ui'),
    (9.68, 'SFX- Ui07.mp3', 'ui'),
    (10.45, 'SFX- Ui08.mp3', 'ui'),
    (11.18, 'SFX- Ui09.mp3', 'ui'),
    (12.1, 'SFX- Swoosh18.mp3', 'move'),
    (12.55, 'click.wav', 'ui'),
    (12.95, 'riser.wav', 'bed'),
    (13.4, 'ding.wav', 'ui'),
    (14.86, 'ping.wav', 'ui'),
    (15.15, 'Copy of Riser Short 01.wav', 'bed'),
    (15.72, 'correct sfx.mp3', 'ui'),
    (16.3, 'Ping Boom Major_Minor A.wav', 'ui'),
    (17.18, 'SFX- Swoosh14.mp3', 'move'),
    (17.36, 'swoosh.wav', 'move'),
    (17.55, 'Digital counting.mp3', 'bed'),
    (18.06, 'Ping Boom Major_Minor G.wav', 'ui'),
    (19.24, 'Ping Boom Major_Minor D#_Eb.wav', 'ui'),
    (20.0, 'Beep 5.wav', 'ui'),
    (20.42, 'SFX- Swoosh03.mp3', 'move'),
    (20.72, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (20.86, 'mouse click.mp3', 'ui'),
    (21.55, 'Elektronik - Tombol Senter Klik Nyala Mati.mp3', 'ui'),
    (22.27, 'Punch With Bass Sound Effect By Techno.mp3', 'hit'),
    (23.82, 'Sub Drop.mp3', 'hit'),
    (24.3, 'Display Digits 4.wav', 'ui'),
    (25.66, 'Deep Whoosh Sound Effect By Techno.mp3', 'move'),
    (25.92, 'Pop Slow Down Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (26.45, 'keys.wav', 'bed'),
    (26.95, 'notif.wav', 'ui'),
    (27.8, 'Camera Shutter 3.mp3', 'ui'),
    (28.2, 'UI - Notifikasi Pesan Terkirim Klasik.mp3', 'ui'),
    (28.62, 'UI - Nada Notifikasi HP 02.mp3', 'ui'),
    (29.48, 'Whoosh Sound Effect By Techno.mp3', 'move'),
    (29.66, 'Screenshot Sound Effects ( By Ashish Editz ) .mp3', 'ui'),
    (29.78, 'gta-menu.mp3', 'ui'),
    (30.0, 'ticks.wav', 'bed'),
    (30.24, 'iPhone Notification Sound Effect.mp3', 'ui'),
    (31.76, 'Notification Bell Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (32.3, 'Magic - Kilau Mantra Penyembuhan Surgawi 01.mp3', 'ui'),
    (32.82, 'Loud Whoosh Sound Effect By Techno.mp3', 'move'),
    (32.95, 'Camera Flash 2 - Copy.wav', 'ui'),
    (33.6, 'Camera Flash 4 - Copy.wav', 'ui'),
    (34.3, 'Magic - Kilau Mantra Penyembuhan Surgawi 02.mp3', 'ui'),
    (35.32, 'Magic Spell Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (35.6, 'Shimmering Light 03.wav', 'ui'),
    (35.84, 'Side Swoosh Sound Effect By Techno.mp3', 'move'),
    (36.02, 'Shutter Click sound effect (no copyright ).mp3', 'ui'),
    (36.2, 'pop.wav', 'ui'),
    (36.45, 'Page Flip Sound Effect  No copyrhgt ...sound effect LNC.mp3', 'ui'),
    (37.14, 'Shimmering Light 02.mp3', 'ui'),
    (37.75, 'Kertas - Membalik Halaman Kertas Tebal.mp3', 'ui'),
    (38.46, 'shimmer.wav', 'ui'),
    (38.9, 'MA_Floraphonic_Arcade_Bonus_Sequence_4.wav', 'ui'),
    (39.12, 'Trail Swoosh.mp3', 'move'),
    (39.22, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (39.4, 'MA_Jaras72_Cute_Little_Pops_4.wav', 'ui'),
    (40.46, 'MA_ThreeStateAudio_SpeechBubbles_01.wav', 'ui'),
    (41.3, 'SFX- Liquid5.mp3', 'bed'),
    (42.02, 'Beep.mp3', 'ui'),
    (42.7, 'Transisi - Riser Sedot Balik Reverse Whoosh.mp3', 'bed'),
    (43.42, 'ding.wav', 'ui'),
    (43.9, 'correct sfx.mp3', 'ui'),
    (44.55, 'Transisi - Whoosh Gelap Sinematik Bernada.mp3', 'move'),
    (44.66, 'SFX- Ui01.mp3', 'ui'),
    (45.7, 'streak.wav', 'move'),
    (45.9, 'SFX- Ui03.mp3', 'ui'),
    (46.6, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (46.82, 'SFX- Ui05.mp3', 'ui'),
    (47.15, 'Transisi - Whoosh Lembut Singkat.mp3', 'move'),
    (47.75, 'Copy of Whoosh Slow 02.wav', 'move'),
    (48.0, 'Kertas - Spidol Mencoret Kardus Singkat.mp3', 'ui'),
    (48.94, 'Transisi - Whoosh Sedang.mp3', 'move'),
    (49.2, 'Kertas - Sentilan dan Sobekan Kertas Singkat.mp3', 'ui'),
    (49.62, 'SFX- Ui07.mp3', 'ui'),
    (50.22, 'SFX- Ui08.mp3', 'ui'),
    (51.3, 'Rustle Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (51.95, 'Short Swoosh Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (52.1, 'SFX- Ui09.mp3', 'ui'),
    (52.4, 'click.wav', 'ui'),
    (53.5, 'ES_Riser Suction 5 - SFX Producer.mp3', 'bed'),
    (54.2, 'Ping Boom Major_Minor A.wav', 'ui'),
    (55.65, 'riser.wav', 'bed'),
    (56.35, 'Ping Boom Major_Minor G.wav', 'ui'),
    (59.4, 'Ping Boom Major_Minor D#_Eb.wav', 'ui'),
    (60.9, 'ping.wav', 'ui'),
    (62.52, 'Deep Swoosh Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (65.3, 'Dramatic Impact.mp3', 'hit'),
    (65.52, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (67.45, 'thump.wav', 'hit'),
    (67.68, 'mouse click.mp3', 'ui'),
    (69.4, 'Mountain Audio - Hit.mp3', 'hit'),
    (69.62, 'Elektronik - Tombol Senter Klik Nyala Mati.mp3', 'ui'),
    (70.42, 'Flash Swoosh Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (70.55, 'Pop Slow Down Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (71.3, 'Copy of Whoosh Flange 03.wav', 'move'),
    (72.4, 'Beep 5.wav', 'ui'),
    (73.2, 'Sound Effect 5.wav', 'move'),
    (74.82, 'Display Digits 4.wav', 'ui'),
    (76.55, 'Copy of Whoosh Airy Suction 01.wav', 'move'),
    (76.95, 'Camera Shutter 3.mp3', 'ui'),
    (77.1, 'Screenshot Sound Effects ( By Ashish Editz ) .mp3', 'ui'),
    (78.55, 'gta-menu.mp3', 'ui'),
    (79.2, 'Camera Flash 2 - Copy.wav', 'ui'),
    (80.3, 'swipes.mp3', 'move'),
    (80.46, 'Camera Flash 4 - Copy.wav', 'ui'),
    (80.68, 'Shutter Click sound effect (no copyright ).mp3', 'ui'),
    (81.52, 'notif.wav', 'ui'),
    (82.3, 'UI - Notifikasi Pesan Terkirim Klasik.mp3', 'ui'),
]


def load(p, af='anull'):
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-af', af, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()


db = lambda x: 10 ** (x / 20)
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
loudest = lambda x: max(rms(x[i:i + SR // 10]) for i in range(0, max(1, len(x) - SR // 20), SR // 40))

vo = load(VO, 'highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140,alimiter=limit=0.8:level=false')
out = np.zeros((N, 2), np.float32)
out[:len(vo)] += vo[:N]
voice = rms(vo[SR:int(80 * SR)])

files = [p for p in glob.glob(glob.escape(S) + '/**/*', recursive=True) if os.path.isfile(p) and '/pool/' not in p and '/reference_cues/' not in p]  # both are cut from reference videos and carry voices
sfx = np.zeros_like(out)
used = []
for t, name, kind in CUES:
    found = sorted((p for p in files if p.endswith('/' + name)), key=len)
    if not found:
        sys.exit('missing sample: ' + name)
    level, keep, before = KIND[kind]
    x = load(found[0])
    a = np.abs(x).max(axis=1)
    on = int(np.argmax(a > a.max() * .08))
    pk = int(a.argmax())
    start = max(0, on - SR // 100) if before is None else max(on - SR // 100, pk - int(before * SR), 0)
    x = x[start:start + int(keep * SR)].copy()
    f = max(1, int(len(x) * .3))
    x[-f:] *= np.linspace(1, 0, f)[:, None]
    g = min(30., voice + level - loudest(x))
    x *= db(g)
    # moves and risers put their peak on the moment; the rest start on it
    at = int(t * SR) - (pk - start if before is not None and pk - start < len(x) else 0)
    if at < 0:
        x, at = x[-at:], 0
    x = x[:N - at]
    sfx[at:at + len(x)] += x
    used.append(f'{t:6.2f}  {kind:4s}  {os.path.relpath(found[0], S)}')

assert max(sum(v.split(None, 2)[2] == u.split(None, 2)[2] for v in used) for u in used) <= 2, 'a sample is used more than twice'
open(H + '/sfx_used.txt', 'w').write('\n'.join(used) + '\n')
print('cues', len(used), 'different files', len({u.split(None, 2)[2] for u in used}), '| per s %.2f' % (len(used) / D))
out += sfx
sfx.astype(np.float32).tofile(W + 'sfx.f32')  # SFX alone, to check it for voices
f = int(.4 * SR)
out[-f:] *= np.linspace(1, 0, f)[:, None]
raw = W + 'mix.f32'
out.astype(np.float32).tofile(raw)
I = ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw]
p = subprocess.run([FF, '-nostats'] + I + ['-af', 'loudnorm=I=-14:TP=-1.6:LRA=7:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(p[p.rfind('{'):p.rfind('}') + 1])
gain = -14 - float(m['input_i'])
af = f"volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.70:attack=2:release=60:level=false,aresample=48000,lowpass=f=16000"
subprocess.run([FF, '-y', '-v', 'error'] + I + ['-af', af, W + 'master.wav'], check=True)


def meas(x):
    r = subprocess.run([FF, '-nostats', '-i', x, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    r = r[r.rfind('Integrated'):]
    return [float(re.search(k + r':\s+(-?[\d.]+)', r).group(1)) for k in ('I', 'LRA', 'Peak')]


q = meas(W + 'master.wav')
af = af.replace(f'volume={gain:.2f}', f'volume={gain - 14 - q[0]:.2f}')
subprocess.run([FF, '-y', '-v', 'error'] + I + ['-af', af, W + 'master.wav'], check=True)
print('master I/LRA/TP', meas(W + 'master.wav'))
if len(sys.argv) > 2:
    subprocess.run([FF, '-y', '-v', 'error', '-i', sys.argv[1], '-i', W + 'master.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-t', str(D), sys.argv[2]], check=True)
    print('file', meas(sys.argv[2]))
