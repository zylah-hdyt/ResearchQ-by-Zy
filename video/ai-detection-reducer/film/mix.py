#!/usr/bin/env python3
"""python3 mix.py silent.mp4 out.mp4 : user's VO plus soft SFX from video/sfx/user (local only).
Never touches sfx/user/pool or reference_cues (they carry voices). Each sample used at most twice.
Writes sfx_used.txt (cue sheet) and sfx_only.wav (for the speech check). Needs info.json from render.js info."""
import subprocess, sys, json, os, glob, itertools
import numpy as np

H = os.path.dirname(os.path.abspath(__file__))
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg')
SR = 48000
S = os.path.join(H, '../../sfx/user')
OUT = os.path.join(H, '../../../out/ai-detection-reducer')
info = json.load(open(H + '/info.json'))
N = int(info['total'] * SR)

every = [p for p in glob.glob(S + '/pack2/**/*', recursive=True) if p.lower().endswith(('.wav', '.mp3')) and '/Viral/' not in p]
every += [p for p in glob.glob(S + '/*.wav')]


def pool(*words, skip=()):
    r = sorted({p for p in every for w in words
                if w.lower() in os.path.basename(p).lower() and not any(k.lower() in os.path.basename(p).lower() for k in skip)})
    return itertools.cycle(r), len(r)


POOLS = {
    'move': pool('whoosh', 'swoosh', 'swipe', skip=('glass', 'shatter', 'debris', 'eerie', 'ghostly', 'loud', 'riser', 'metal', 'cinematic')),
    'paper': pool('page flip', 'kertas - membalik', 'kertas - lembaran', 'rustle'),
    'ui': pool('ui0', 'mouse click', 'tombol', 'pop', 'click.wav', 'tick.wav', 'screenshot'),
    'hit': pool('hit 2', 'hit 3', 'stempel', 'sub drop', 'dramatic impact', 'impact.wav', 'mountain audio'),
    'ding': pool('ding', 'correct sfx', 'notification bell', 'notifikasi', 'ping boom'),
}
LEVEL = {'move': (-13, 1.0), 'paper': (-13, .9), 'ui': (-14, .5), 'hit': (-9, 1.1), 'ding': (-11, 1.2)}

# hand-picked moments on top of the transitions
MARKS = [(0.0, 'hit'), (4.6, 'ding'), (8.8, 'hit'), (53.2, 'hit'), (341.4, 'hit'), (383.6, 'hit'), (422.0, 'hit'),
         (483.0, 'ding'), (506.6, 'hit'), (514.3, 'hit'), (620.6, 'hit'), (639.7, 'ui'),
         (57.0, 'ui'), (57.8, 'ui'), (58.6, 'ui'), (59.6, 'ui'), (60.6, 'ui'),
         (120.2, 'ui'), (121.6, 'ui'), (124.6, 'ui'), (206.4, 'ui'), (206.7, 'ui'), (207.0, 'ui'),
         (261.8, 'ui'), (262.6, 'ui'), (263.3, 'ui'), (264.0, 'ui'),
         (327.0, 'ui'), (328.4, 'ui'), (330.2, 'ui'), (401.8, 'ui'), (403.8, 'ui'), (405.3, 'ui'), (408.2, 'ui'), (410.6, 'ui'),
         (520.1, 'ui'), (521.0, 'ui'), (521.6, 'ui'), (522.6, 'ui'), (569.1, 'ui'), (572.0, 'ui'), (579.8, 'ui'), (581.8, 'ui')]
cues = list(MARKS)
k = 0
for t0, t1, bg, tr in info['sc']:
    if tr:
        k += 1
        if k % 2 == 0 and all(abs(t0 - m) > 1.2 for m, _ in cues):
            cues.append((t0, 'paper' if bg == '#EFEDE6' else 'move'))
cues.sort()


def load(p, af='anull'):
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-af', af, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()


db = lambda x: 10 ** (x / 20)
rms = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
loudest = lambda x: max(rms(x[i:i + SR // 10]) for i in range(0, max(1, len(x) - SR // 20), SR // 40))

vo = load(OUT + '/vo_final.wav', 'highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140,alimiter=limit=0.8:level=false')[:N]
ref = loudest(vo)
ref = float(np.percentile([rms(vo[i:i + SR // 10]) for i in range(0, len(vo) - SR, SR // 2)], 90))
fx = np.zeros((N, 2), np.float32)
used, sheet = {}, []
for t, kind in cues:
    cyc, n = POOLS[kind]
    for _ in range(n):
        p = next(cyc)
        if used.get(p, 0) < 2:
            break
    else:
        continue
    used[p] = used.get(p, 0) + 1
    level, keep = LEVEL[kind]
    x = load(p, 'silenceremove=start_periods=1:start_threshold=-45dB')[:int(keep * SR)]
    if len(x) < SR // 50:
        continue
    fade = min(len(x), int(.15 * SR))
    x[-fade:] *= np.linspace(1, 0, fade)[:, None]
    x *= db(ref + level - loudest(x))
    lead = int(min(.25, int(np.abs(x).sum(1).argmax()) / SR) * SR) if kind == 'move' else 0
    i = max(0, int(t * SR) - lead)
    m = min(len(x), N - i)
    fx[i:i + m] += x[:m]
    sheet.append(f'{t:7.2f}  {kind:5s}  {os.path.relpath(p, S)}')

mix = fx.copy()
mix[:len(vo)] += vo
open(H + '/sfx_used.txt', 'w').write('\n'.join(sheet) + '\n')


def wav(a, p, af):
    subprocess.run([FF, '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', af, '-ar', str(SR), p],
                   input=a.astype(np.float32).tobytes(), check=True)


wav(fx, OUT + '/sfx_only.wav', 'anull')
raw = OUT + '/mix_raw.wav'
subprocess.run([FF, '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', raw], input=mix.tobytes(), check=True)
r = subprocess.run([FF, '-i', raw, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(r[r.rindex('{'):r.rindex('}') + 1])
gain = -14 - float(j['input_i'])
subprocess.run([FF, '-y', '-v', 'error', '-i', sys.argv[1], '-i', raw, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af',
                f'volume={gain + .3:.2f}dB,alimiter=limit=0.82:level=false:attack=3:release=60', '-ar', str(SR), '-c:a', 'aac', '-b:a', '192k',
                '-movflags', '+faststart', '-shortest', sys.argv[2]], check=True)
print(len(sheet), 'cues,', len(used), 'different samples')
