#!/usr/bin/env python3
"""python3 -I mix2.py silent.mp4 out.mp4 : version 2 sound. VO, a few soft SFX that passed the voice check, -14 LUFS, TP <= -1.
Also writes <work>/sfx_only.wav so the effects can be checked for voices on their own."""
import sys, os, json, re, subprocess
import numpy as np

H = os.path.dirname(os.path.abspath(__file__)); FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg'); SR = 48000
S = os.path.join(H, '../../sfx/user/pack2/'); VO = os.path.join(H, '../vo/vo_full.wav')
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqskills2/'); os.makedirs(W, exist_ok=True)

E = 'SFX/Essential Sound Pack/Swoosh/'; M = 'MY PACK/'
# every sample scored under 0.02 for voice and under 0.08 for music
POOL = {
    'section': [E + 'SFX- Swoosh09.mp3', E + 'SFX- Swoosh12.mp3', E + 'SFX- Swoosh01.mp3', M + 'Whoosh/Copy of Reverse Suction Whoosh 08.wav'],
    'move': [M + 'Reverse Suction/Copy of Reverse Suction 22.wav', M + 'Whoosh/Copy of Whoosh Airy Suction 01.wav',
             'SFX/random/Whoosh Sound Effect HD _ No Copyright.mp3', M + 'Whoosh/Copy of Reverse Suction Whoosh 04.wav',
             M + 'Whoosh/Copy of Reverse Suction Whoosh 10.wav', M + 'Reverse Suction/Copy of Reverse Suction Ghostly Whoosh 17.wav',
             M + 'Whoosh/Copy of Reverse Suction Whoosh 03.wav', 'drive-download-20250624T042404Z-1-001/SFX- Swoosh03.mp3'],
    'click': [M + 'Random Mix/mouse click.mp3', 'SFX 2/UI - Tombol UI Sentuh Kaca Halus.wav'],
    'result': [M + 'Random Mix/correct sfx.mp3', 'SFX 2/UI - Nada Notifikasi HP 02.mp3'],
    'paper': ['SFX/random/Page Flip Sound Effect  No copyrhgt ...sound effect LNC.mp3'],
    'bell': ['drive-download-20250624T042404Z-1-001/Notification Bell Sound Effect ( By Ashish Editz )_01.mp3'],
}
# loudest 250 ms of a cue against the voice, dB
LEVEL = {'section': -13, 'move': -18, 'click': -13, 'result': -14, 'paper': -14, 'bell': -12}
CUT = {'section': 1.3, 'move': .8, 'click': .5, 'result': 1.2, 'paper': 1.1, 'bell': 1.8}


def load(p, af='anull'):
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-af', af, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()


info = json.load(open(H + '/info.json')); DUR = info['total']; N = int(DUR * SR)
words = json.loads(open(H + '/words.js').read().split('=', 1)[1].rstrip(';\n'))
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())


def said(phrase):
    k = [norm(x) for x in phrase.split()]
    for i in range(len(words)):
        if [norm(w[0]) for w in words[i:i + len(k)]] == k:
            return words[i][1]
    sys.exit('not said: ' + phrase)


story = info['sfx']
cues = [(t + .12, 'section') for t, n, _ in story if n == 'section']
cues += [(t + .3, 'result') for t, n, _ in story if n == 'result']
cues += [(said('Aku punya laporan') + .2, 'paper'), (said('buku panduan') + .1, 'paper')]
end = [t for t, n, _ in story if n == 'ding']
cues += [(end[-1] - .7, 'click'), (end[-1], 'bell')]


def spread(times, kind, gap, limit, away=1.2):
    got = []
    for t in sorted(times):
        if len(got) < limit and all(abs(t - g) >= gap for g in got) and all(abs(t - c[0]) >= away for c in cues):
            got.append(t)
    cues.extend((t, kind) for t in got)


spread([t for t, n, _ in story if n == 'click' and t < DUR - 20], 'click', 40, 3)
spread([t + .2 for t, n, _ in story if n == 'move'], 'move', 38, 13, away=4)
cues.sort()

vo = load(VO, 'highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140,alimiter=limit=0.7:level=false')
speech = vo[np.abs(vo[:, 0]) > .02]
voice = 20 * np.log10(np.sqrt((speech ** 2).mean()))
used, sfx = {}, np.zeros((N, 2), np.float32)
for t, kind in cues:
    name = min(POOL[kind], key=lambda p: (used.get(p, 0), POOL[kind].index(p)))
    used[name] = used.get(name, 0) + 1
    a = load(S + name)
    loud = np.nonzero(np.abs(a).max(1) > np.abs(a).max() * .08)[0]
    a = a[loud[0]:][:int(CUT[kind] * SR)].copy()
    f = min(len(a), int(.2 * SR)); a[-f:] *= np.linspace(1, 0, f)[:, None]
    win = int(.25 * SR)
    p = np.convolve((a ** 2).mean(1), np.ones(win) / win, 'same') if len(a) > win else np.array([(a ** 2).sum() / 2 / win])
    a *= min(10 ** ((voice + LEVEL[kind] - 10 * np.log10(p.max() + 1e-12)) / 20), .5 / np.abs(a).max())
    peak = int(np.argmax(p)) / SR if len(a) > win else 0
    i = max(0, int((t - (min(peak, .45) if kind in ('move', 'section') else 0)) * SR))
    a = a[:N - i]; sfx[i:i + len(a)] += a
out = np.zeros((N, 2), np.float32); out[:min(N, len(vo))] += vo[:N]; out += sfx
print('sfx cues %d (one every %.0f s), samples %d, max uses %d' % (len(cues), DUR / len(cues), len(used), max(used.values())),
      {k: sum(c[1] == k for c in cues) for k in POOL})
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
