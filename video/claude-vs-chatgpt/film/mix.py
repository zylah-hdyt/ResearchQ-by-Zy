#!/usr/bin/env python3
"""python3 mix.py silent.mp4 out.mp4 : user's VO + a small set of the user's SFX, the same sound for the same kind of event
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
KIND = {'move': (-4, 1.0, .45), 'hit': (-3, 1.1, None), 'ui': (-4, .6, None)}

# (moment on screen, file name ending, kind)
CUES = [
    (0.05, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (1.52, 'pop.wav', 'hit'),
    (1.98, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (2.35, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (2.5, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (2.65, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (2.8, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (2.95, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (3.1, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (3.25, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (3.4, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (4.72, 'SFX- Swoosh01.mp3', 'move'),
    (5.2, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (6.75, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (8.9, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (9.08, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (12.1, 'SFX- Swoosh01.mp3', 'move'),
    (12.55, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (16.3, 'correct sfx.mp3', 'ui'),
    (17.18, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (17.36, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (20.0, 'correct sfx.mp3', 'ui'),
    (20.42, 'SFX- Swoosh01.mp3', 'move'),
    (20.72, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (24.3, 'correct sfx.mp3', 'ui'),
    (25.66, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (25.92, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (28.6, 'correct sfx.mp3', 'ui'),
    (29.48, 'SFX- Swoosh01.mp3', 'move'),
    (29.66, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (32.3, 'correct sfx.mp3', 'ui'),
    (32.82, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (32.95, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (35.6, 'correct sfx.mp3', 'ui'),
    (35.84, 'SFX- Swoosh01.mp3', 'move'),
    (36.02, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (38.9, 'correct sfx.mp3', 'ui'),
    (39.12, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (39.22, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (43.9, 'correct sfx.mp3', 'ui'),
    (44.55, 'SFX- Swoosh01.mp3', 'move'),
    (44.66, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (46.1, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (47.15, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (48.94, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (49.62, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (51.95, 'SFX- Swoosh01.mp3', 'move'),
    (52.1, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (56.35, 'correct sfx.mp3', 'ui'),
    (62.52, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (65.3, 'pop.wav', 'hit'),
    (70.42, 'SFX- Swoosh01.mp3', 'move'),
    (70.55, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (74.82, 'correct sfx.mp3', 'ui'),
    (76.55, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (76.95, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (80.46, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (81.52, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (82.3, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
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

# a few consistent sounds, one per kind of event (user: reuse is fine, do not overdo it)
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
