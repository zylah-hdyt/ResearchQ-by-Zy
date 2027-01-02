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
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqabh/mix/')  # scratch
os.makedirs(W, exist_ok=True)
D = 65.2
N = int(D * SR)

# few sounds, only on the moments that matter; level of the loudest 100 ms against the voice (dB),
# longest length kept (s), seconds kept before the peak (the whoosh peaks on the moment)
KIND = {
    'trans': ('Transisi - Whoosh Lembut Halus.mp3', -4, .9, .3),     # the four big section changes only
    'page': ('Page Flip Sound Effect  No copyrhgt ...sound effect LNC.mp3', -7, .42, None),  # paper moves
    'click': ('mouse click.mp3', -6, .2, None),                      # the cursor taps a button
    'ok': ('correct sfx.mp3', -7, .9, None),                         # done, saved, found
    'bad': ('wrong answer.mp3', -6, .8, None),                       # wrong, warning
    'rise': (None, -5, None, None),                                 # a number counting up (tone computed below)
}

CUES = []


def at(kind, *ts):
    CUES.extend((t, kind) for t in ts)


at('trans', 16.78, 31.16, 42.34, 57.57)
at('page', .25, .76, 3.42, 11.15, 31.92, 35.98, 44.46)
at('rise', 2.06, 21.6, 24.8)                  # the moment each number lands
at('click', 6.42, 9.98, 56.3, 59.34, 64.2)
at('ok', 6.5, 10.06, 48.72, 56.46, 59.42, 64.3)
at('bad', 35.02, 38.6, 41.52)
CUES.sort()


def rising(d=.9, tail=.12):
    """a smooth tone that climbs from 392 to 1047 Hz and swells until the number lands"""
    t = np.arange(int(d * SR)) / SR
    ph = 2 * np.pi * np.cumsum(392 * (1047 / 392) ** (t / d)) / SR
    x = (np.sin(ph) + .2 * np.sin(2 * ph)) * (.15 + .85 * (t / d) ** 1.5) * np.minimum(1, t / .03)
    u = np.arange(int(tail * SR)) / SR
    end = (np.sin(ph[-1] + 2 * np.pi * 1047 * u) + .2 * np.sin(2 * (ph[-1] + 2 * np.pi * 1047 * u))) * np.exp(-u / .04) * np.minimum(1, (tail - u) / .02)
    x = np.concatenate([x, end])
    return np.repeat(x[:, None], 2, axis=1).astype(np.float32)


def load(p, af='anull'):
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-af', af, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()


db = lambda x: 10 ** (x / 20)
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
loudest = lambda x: max(rms(x[i:i + SR // 10]) for i in range(0, max(1, len(x) - SR // 20), SR // 40))

vo = load(VO, 'highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140,alimiter=limit=0.8:level=false')
out = np.zeros((N, 2), np.float32)
out[:len(vo)] += vo[:N]
voice = rms(vo[SR:int(63 * SR)])

files = [p for p in glob.glob(glob.escape(S) + '/**/*', recursive=True) if os.path.isfile(p) and '/pool/' not in p and '/reference_cues/' not in p]  # both are cut from reference videos and carry voices
sfx = np.zeros_like(out)
used = []
for t, kind in CUES:
    name, level, keep, before = KIND[kind]
    if name is None:
        x = rising()
        start, pk, before, rel = 0, int(.9 * SR), .9, 'computed rising tone'
    else:
        found = sorted((p for p in files if p.endswith('/' + name)), key=len)
        if not found:
            sys.exit('missing sample: ' + name)
        rel = os.path.relpath(found[0], S)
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
    used.append(f'{t:6.2f}  {kind:6s}  {rel}')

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
