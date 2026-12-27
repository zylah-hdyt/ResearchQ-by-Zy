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

# one sound per kind of movement, each checked with `earshot describe`; level of its loudest 100 ms against the voice (dB),
# longest length kept (s), seconds kept before the peak (moves put their peak on the moment)
KIND = {
    'trans': ('Transisi - Whoosh Lembut Halus.mp3', -1, .9, .3),     # scene change (soft air whoosh)
    'trans2': ('SFX- Swoosh01.mp3', -1, .9, .3),                     # scene change (fast whoosh)
    'move': ('SFX- Swoosh01.mp3', -3, .5, .12),                     # something slides, grows, fills
    'page': ('Page Flip Sound Effect  No copyrhgt ...sound effect LNC.mp3', -6, .42, None),  # paper moves
    'click': ('mouse click.mp3', -6, .2, None),                      # tap on a button
    'rise': ('ES_Riser Suction 5 - SFX Producer.mp3', -8, 1.05, .75),    # a number counting up
    'key': ('mouse click.mp3', -16, .09, None),                      # typing, counting, scanning
    'ok': ('correct sfx.mp3', -6, .9, None),                         # done, saved, found
    'bad': ('wrong answer.mp3', -5, .8, None),                       # wrong, warning
}

SCENES = [2.74, 5.62, 9.36, 10.92, 14.4, 16.66, 18.4, 22.5, 27.22, 31.04, 35.86, 39.5, 42.22, 43.48, 45.94, 49.34, 54.48, 57.45, 60.04]
CUES = [(t + .12, 'trans' if i % 2 == 0 else 'trans2') for i, t in enumerate(SCENES)]


def at(kind, *ts):
    CUES.extend((t, kind) for t in ts)


def run(a, b, step=.13, kind='key'):
    n = 0
    while a + n * step < b:
        CUES.append((round(a + n * step, 3), kind))
        n += 1


# 0 hook: pages fly in, the file name, the number counts up and lands
at('page', .2, .38, .57, .76, .95); at('rise', 2.0)
# 1 three logos, the page grid, the reading frame, the rest greys out
at('page', 3.42); at('move', 3.86, 4.34)
# 2 save
at('move', 6.1); at('click', 6.42); at('ok', 6.5)
# 3 follow
at('click', 9.98); at('ok', 10.06)
# 4 how much is read at once
at('page', 11.15, 12.35); at('move', 11.95, 12.92)
# 5 context window
at('move', 14.6)
# 6 free accounts
at('click', 17.92)
# 7 ChatGPT
at('rise', 21.55)
# 8 Gemini
at('rise', 24.76); at('move', 25.12)
# 9 Claude
at('move', 29.6)
# 10 asking about page 80
at('page', 31.92, 32.2, 32.48); at('move', 32.72); at('bad', 35.02)
# 11 never read
at('page', 35.98, 36.2); at('move', 36.42, 37.92); at('bad', 38.6)
# 12 still answers with confidence
run(39.82, 41.3, .1); at('bad', 41.52)
# 13 four tips

# 14 split by chapter
at('page', 43.82, 44.46, 44.66, 44.86)
# 15 summaries merge
at('move', 48.14); at('ok', 48.72)
# 16 ask for the original sentence
run(50.32, 51.68, .1); run(52.22, 53.46, .1)
# 17 check it in the file
at('click', 56.3); at('ok', 56.46)
# 18 follow again
at('move', 59.0); at('click', 59.34); at('ok', 59.42)
# 19 comment
run(62.02, 63.2, .1); at('move', 63.82); at('click', 64.2); at('ok', 64.3)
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
voice = rms(vo[SR:int(63 * SR)])

files = [p for p in glob.glob(glob.escape(S) + '/**/*', recursive=True) if os.path.isfile(p) and '/pool/' not in p and '/reference_cues/' not in p]  # both are cut from reference videos and carry voices
sfx = np.zeros_like(out)
used = []
for t, kind in CUES:
    name, level, keep, before = KIND[kind]
    found = sorted((p for p in files if p.endswith('/' + name)), key=len)
    if not found:
        sys.exit('missing sample: ' + name)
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
    used.append(f'{t:6.2f}  {kind:6s}  {os.path.relpath(found[0], S)}')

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
