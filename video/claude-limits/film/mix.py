#!/usr/bin/env python3
"""python3 -I mix.py silent.mp4 out.mp4 : VO, a few soft SFX that passed the voice check, -14 LUFS, TP <= -1.
Also writes <work>/sfx_only.wav so the effects can be checked for voices on their own."""
import sys, os, json, re, subprocess
import numpy as np

H = os.path.dirname(os.path.abspath(__file__)); FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg'); SR = 48000
S = os.path.join(H, '../../sfx/user/pack2/'); VO = os.path.join(H, '../vo/vo_full.wav')
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqlimits/'); os.makedirs(W, exist_ok=True)

D = 'drive-download-20250624T042404Z-1-001/'; U = 'SFX/Essential Sound Pack/Ui Sound/'
# (seconds or spoken phrase, sample, dB against the voice, seconds kept). Each sample matches what the screen does.
CUES = json.load(open(H + '/cues.json'))


def load(p, af='anull'):
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-af', af, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()


def box(x, n):  # centred moving average, same result as np.convolve(x, ones(n) / n, 'same')
    c = np.concatenate([[0], np.cumsum(x, dtype=np.float64)]); i = np.arange(len(x)) + (n - 1) // 2 + 1
    return (c[np.clip(i, 0, len(x))] - c[np.clip(i - n, 0, len(x))]) / n


info = json.load(open(H + '/info.json')); DUR = float(os.environ.get('CUT', info['total'])); N = int(DUR * SR)
words = json.loads(open(H + '/words.js').read().split('=', 1)[1].rstrip(';\n'))
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())


def said(phrase):
    k = [norm(x) for x in phrase.split()]
    for i in range(len(words)):
        if [norm(w[0]) for w in words[i:i + len(k)]] == k:
            return words[i][1]
    sys.exit('not said: ' + phrase)


cues = sorted((q[0], q[1], q[2], q[3]) for q in CUES if q[0] < DUR - .3)

vo = load(VO, 'highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140,alimiter=limit=0.7:level=false')
speech = vo[np.abs(vo[:, 0]) > .02]
voice = 20 * np.log10(np.sqrt((speech ** 2).mean()))
used, sfx = {}, np.zeros((N, 2), np.float32)
for t, name, lev, keep in cues:
    used[name] = used.get(name, 0) + 1
    a = load(S + name)
    loud = np.nonzero(np.abs(a).max(1) > np.abs(a).max() * .08)[0]
    a = a[loud[0]:][:int(keep * SR)].copy()
    f = min(len(a), int(.2 * SR)); a[-f:] *= np.linspace(1, 0, f)[:, None]
    win = int(.25 * SR)
    p = box((a ** 2).mean(1), win) if len(a) > win else np.array([(a ** 2).sum() / 2 / win])
    a *= min(10 ** ((voice + lev - 10 * np.log10(p.max() + 1e-12)) / 20), .5 / np.abs(a).max())
    peak = int(np.argmax(p)) / SR if len(a) > win else 0
    i = max(0, int((t - (min(peak, .45) if 'woosh' in name.lower() else 0)) * SR))
    a = a[:N - i]; sfx[i:i + len(a)] += a
out = np.zeros((N, 2), np.float32); out[:min(N, len(vo))] += vo[:N]; out += sfx
print('sfx cues %d (one every %.0f s), samples %d, max uses %d' % (len(cues), DUR / len(cues), len(used), max(used.values())))
f = int(1.0 * SR); out[-f:] *= np.linspace(1, 0, f)[:, None]
raw = W + 'mix.f32'; out.tofile(raw); IN = ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw]


def meas(x):
    r = subprocess.run([FF, '-nostats', '-i', x, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    r = r[r.rfind('Integrated'):]
    return [float(re.search(k + r':\s+(-?[\d.]+)', r).group(1)) for k in ('I', 'LRA', 'Peak')]


p = subprocess.run([FF, '-nostats'] + IN + ['-af', 'loudnorm=I=-14:TP=-1.6:LRA=7:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(p[p.rfind('{'):p.rfind('}') + 1]); gain = -14 - float(m['input_i'])
for _ in range(3):
    af = f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=60:level=false,aresample=48000'
    subprocess.run([FF, '-y', '-v', 'error'] + IN + ['-af', af, W + 'master.wav'], check=True)
    q = meas(W + 'master.wav'); gain += -14 - q[0]
    if abs(q[0] + 14) < .25:
        break
print('master I/LRA/TP', q)
(sfx * 10 ** (gain / 20)).astype(np.float32).tofile(W + 'sfx.f32')
subprocess.run([FF, '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', W + 'sfx.f32', W + 'sfx_only.wav'], check=True)
if len(sys.argv) > 2:
    subprocess.run([FF, '-y', '-v', 'error', '-i', sys.argv[1], '-i', W + 'master.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-t', str(DUR), sys.argv[2]], check=True)
    print('file I/LRA/TP', meas(sys.argv[2]))
