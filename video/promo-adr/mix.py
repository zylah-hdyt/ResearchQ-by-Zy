#!/usr/bin/env python3
"""python3 mix.py silent.mp4 out.mp4 : user's VO + a few consistent samples from the user's SFX packs
(video/sfx/user, local). -14 LUFS, true peak <= -1.5. Also writes sfx_used.txt (the cue sheet)."""
import subprocess, sys, json, re, os, glob
import numpy as np

H = os.path.dirname(os.path.abspath(__file__))
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg')
SR = 48000
S = os.path.join(H, '../sfx/user')
VO = os.path.join(H, 'vo.wav')
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqadr/mix/')
os.makedirs(W, exist_ok=True)
D = 33.2
N = int(D * SR)

# kind: level of the loudest 100 ms against the voice (dB), longest length kept (s), seconds kept before the peak
KIND = {'move': (-1, 1.2, .45), 'rise': (-4, 1.5, 1.2), 'hit': (1, 1.3, None), 'ui': (1, .7, None), 'count': (3, 1.4, None), 'page': (-1, .9, None), 'bed': (-5, 1.0, None)}

# (moment on screen, file name ending, kind)
# one sound per kind of event, every entrance gets one; each sample was checked with earshot describe
W1, W2, W3 = 'SFX- Swoosh12.mp3', 'Transisi - Whoosh Lembut Halus.mp3', 'Side Swoosh Sound Effect By Techno.mp3'
POP, CLICK, DING = 'MA_Jaras72_Cute_Little_Pops_4.wav', 'mouse click.mp3', 'correct sfx.mp3'
PAGE, SPARK, HIT = 'Page Flip Sound Effect  No copyrhgt ...sound effect LNC.mp3', 'Shimmering Light 03.wav', 'Punch With Bass Sound Effect By Techno.mp3'
GEN = os.path.join(H, 'sfx')  # made with earshot make
CUES = [(t, n, k) for n, k, ts in [
    (W1, 'move', [3.86, 9.26, 15.5, 23.5, 29.0]), (W2, 'move', [5.8, 11.34, 18.42, 27.2]), (W3, 'move', [1.6, 10.6]),
    ('blip.wav', 'ui', [.12, 1.34, 3.94, 5.9, 6.02, 7.4, 7.62, 7.77, 9.36, 10.46, 11.45, 12.58, 13.84, 15.64, 17.1,
                        18.82, 21.02, 21.76, 23.62, 24.52, 24.66, 24.84, 25.02, 29.1, 29.32, 30.38, 31.02, 31.52]),
    ('tap.wav', 'ui', [6.55, 8.06, 17.44, 32.12]), (PAGE, 'page', [9.55, 15.75, 24.02, 27.38]),
    (HIT, 'hit', [2.54, 18.62]), (DING, 'hit', [27.84]), (SPARK, 'bed', [32.2]), ('notify.wav', 'hit', [8.12]),
    ('up.wav', 'count', [4.35]), ('down.wav', 'count', [20.02])] for t in ts]
CUES.sort()


def load(p, af='anull'):
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-af', af, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()


db = lambda x: 10 ** (x / 20)
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
loudest = lambda x: max(rms(x[i:i + SR // 10]) for i in range(0, max(1, len(x) - SR // 20), SR // 40))

vo = load(VO, 'highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140,alimiter=limit=0.8:level=false')
out = np.zeros((N, 2), np.float32)
out[:len(vo)] += vo[:N]
voice = rms(vo[SR:int(31 * SR)])

files = [p for p in glob.glob(glob.escape(S) + '/**/*', recursive=True) if os.path.isfile(p) and '/pool/' not in p and '/reference_cues/' not in p] + glob.glob(glob.escape(GEN) + '/*.wav')  # both are cut from reference videos and carry voices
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
    g = min(30., voice + level + 5 - loudest(x))  # +5: the user wants them clearly heard
    x *= db(g)
    # moves and risers put their peak on the moment; the rest start on it
    at = int(t * SR) - (pk - start if before is not None and pk - start < len(x) else 0)
    if at < 0:
        x, at = x[-at:], 0
    x = x[:N - at]
    sfx[at:at + len(x)] += x
    used.append(f'{t:6.2f}  {kind:4s}  {os.path.basename(found[0])}')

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
