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
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqpromorq/mix/')
os.makedirs(W, exist_ok=True)
D = 57.6
N = int(D * SR)

# kind: level of the loudest 100 ms against the voice (dB), longest length kept (s), seconds kept before the peak
KIND = {'move': (-10, 1.2, .45), 'rise': (-11, 1.5, 1.2), 'hit': (-8, 1.3, None), 'ui': (-11, .7, None), 'bed': (-15, 1.3, None)}

# (moment on screen, file name ending, kind)
CUES = [
    (0.1, 'keys.wav', 'bed'),
    (0.9, 'pop.wav', 'ui'),
    (1.7, 'SFX- Ui07.mp3', 'ui'),
    (2.82, 'click.wav', 'ui'),
    (3.75, 'Side Swoosh Sound Effect By Techno.mp3', 'move'),
    (4.72, 'Shimmering Light 03.wav', 'ui'),
    (5.65, 'Page Flip Sound Effect  No copyrhgt ...sound effect LNC.mp3', 'ui'),
    (7.65, 'SFX- Swoosh03.mp3', 'move'),
    (8.5, 'SFX- Ui05.mp3', 'ui'),
    (9.45, 'Deep Whoosh Sound Effect By Techno.mp3', 'move'),
    (11.15, 'SFX- Swoosh12.mp3', 'move'),
    (12.55, 'Short Swoosh Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (14.6, 'Copy of Whoosh Flange 03.wav', 'move'),
    (16.82, 'tick.wav', 'ui'),
    (17.52, 'SFX- Ui08.mp3', 'ui'),
    (18.48, 'SFX- Ui01.mp3', 'ui'),
    (19.45, 'SFX- Swoosh06.mp3', 'move'),
    (19.9, 'mouse click.mp3', 'ui'),
    (20.72, 'SFX- Ui09.mp3', 'ui'),
    (21.9, 'Copy of Whoosh Airy Suction 01.wav', 'move'),
    (22.64, 'Punch With Bass Sound Effect By Techno.mp3', 'hit'),
    (24.2, 'SFX- Swoosh09.mp3', 'move'),
    (26.05, 'MA_Jaras72_Cute_Little_Pops_4.wav', 'ui'),
    (26.6, 'Kertas - Membalik Halaman Kertas Tebal.mp3', 'ui'),
    (27.55, 'SFX- Swoosh14.mp3', 'move'),
    (29.14, 'thump.wav', 'hit'),
    (30.48, 'Rustle Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (32.22, 'streak.wav', 'ui'),
    (34.15, 'Whoosh Sound Effect By Techno.mp3', 'move'),
    (36.3, 'Notification Bell Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (37.45, 'ping.wav', 'ui'),
    (38.04, 'notif.wav', 'ui'),
    (38.55, 'Pop Slow Down Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (39.3, 'correct sfx.mp3', 'hit'),
    (40.52, 'ding.wav', 'hit'),
    (42.8, 'Trail Swoosh.mp3', 'move'),
    (44.6, 'Transisi - Whoosh Lembut Singkat.mp3', 'move'),
    (46.34, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (47.36, 'clunk.wav', 'hit'),
    (48.4, 'Elektronik - Tombol Senter Klik Nyala Mati.mp3', 'ui'),
    (49.4, 'Kertas - Sentilan dan Sobekan Kertas Singkat.mp3', 'ui'),
    (50.25, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (51.38, 'swoosh.wav', 'move'),
    (52.4, 'Hit 2.mp3', 'hit'),
    (53.3, 'SFX- Swoosh01.mp3', 'move'),
    (54.54, 'shimmer.wav', 'ui'),
    (56.55, 'Kertas - Spidol Mencoret Kardus Singkat.mp3', 'ui'),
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
voice = rms(vo[SR:int(55 * SR)])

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

assert len({u.split(None, 2)[2] for u in used}) == len(used), 'a sample repeats'
open(H + '/sfx_used.txt', 'w').write('\n'.join(used) + '\n')
print('cues', len(used), 'different files', len(used), '| per s %.2f' % (len(used) / D))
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
