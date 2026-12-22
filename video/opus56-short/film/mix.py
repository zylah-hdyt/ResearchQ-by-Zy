#!/usr/bin/env python3
"""python3 mix.py silent.mp4 out.mp4 : user's VO + one DIFFERENT sample per moment from the user's SFX packs
(video/sfx/user, local). -14 LUFS, true peak <= -1.5. Also writes sfx_used.txt (the cue sheet)."""
import subprocess, sys, json, re, os, glob
import numpy as np

H = os.path.dirname(os.path.abspath(__file__))
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg')
SR = 48000
S = os.path.join(H, '../../sfx/user')
VO = os.path.join(H, '../vo/vo_full.wav')
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqfilm/short/')
os.makedirs(W, exist_ok=True)
D = json.load(open(H + '/info.json'))['total']
N = int(D * SR)

# kind: level of the loudest 100 ms against the voice (dB), longest length kept (s), seconds kept before the peak
KIND = {'move': (-8, 1.2, .45), 'rise': (-11, 1.5, 1.2), 'hit': (-6, 1.3, None), 'ui': (-9, .7, None), 'bed': (-13, 1.3, None)}

# (moment on screen, file name ending, kind)
CUES = [
    (.05, 'Essential Sound Pack/Explosion/SFX- Explosion10.mp3', 'hit'),
    (1.34, 'MA_ThreeStateAudio_SpeechBubbles_01.wav', 'ui'),
    (2.95, 'Copy of Whoosh Airy Suction 01.wav', 'move'),
    (4.40, 'Copy of Reverse Suction Whoosh 10.wav', 'move'),
    (5.80, 'Copy of Reverse Suction 22.wav', 'move'),
    (7.82, 'Punch With Bass Sound Effect By Techno.mp3', 'hit'),
    (8.82, 'MA_Jaras72_Cute_Little_Pops_4.wav', 'ui'),
    (9.75, 'Transisi - Whoosh Sedang.mp3', 'move'),
    (11.72, 'Essential Sound Pack/Ui Sound/SFX- Ui01.mp3', 'ui'),
    (14.52, 'Copy of Hit Slam Metal 04.wav', 'bed'),
    (15.20, 'Side Swoosh Sound Effect By Techno.mp3', 'move'),
    (16.75, 'Digital TV Glitch 4.mp3', 'ui'),
    (16.98, 'pool/03_keyboard_clicks.wav', 'bed'),
    (17.50, 'Elektronik - Tombol Senter Klik Nyala Mati.mp3', 'ui'),
    (18.65, 'SFX- Electric4.mp3', 'ui'),
    (19.80, 'Kertas - Sentilan dan Sobekan Kertas Singkat.mp3', 'hit'),
    (19.90, 'Digital counting.mp3', 'bed'),
    (21.10, 'correct sfx.mp3', 'ui'),
    (21.95, 'Camera Shutter_01.wav', 'ui'),
    (22.90, 'Camera Flash 4 - Copy.wav', 'ui'),
    (23.48, 'Magic - Kilau Mantra Penyembuhan Surgawi 01.mp3', 'bed'),
    (24.50, 'Deep Whoosh Sound Effect By Techno.mp3', 'move'),
    (27.55, 'Essential Sound Pack/Ui Sound/SFX- Ui08.mp3', 'ui'),
    (28.90, 'Safety Cable Fasteners 3.wav', 'ui'),
    (29.25, 'Zhwoop Sound Effect By Techno Mania.mp3', 'move'),
    (30.45, 'mixkit-fast-small-sweep-transition-166.wav', 'move'),
    (31.75, 'Text Readout Sound Effect ( By Ashish Editz )_01.mp3', 'bed'),
    (32.34, 'Page Flip Sound Effect  No copyrhgt ...sound effect LNC.mp3', 'ui'),
    (34.08, 'Screenshot Sound Effects ( By Ashish Editz ) .mp3', 'ui'),
    (35.05, 'Rustle Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (35.72, 'Clock Ticking.mp3', 'bed'),
    (38.18, 'Kertas - Stempel Karet Dokumen Tunggal.mp3', 'hit'),
    (41.30, 'Transisi - Whoosh Lembut Halus.mp3', 'move'),
    (43.12, 'Sub Drop.mp3', 'hit'),
    (44.70, 'Essential Sound Pack/Swoosh/SFX- Swoosh09.mp3', 'move'),
    (46.38, 'Copy of Riser Short 01.wav', 'rise'),
    (46.42, 'Ping Boom Major_Minor A.wav', 'hit'),
    (47.20, 'Copy of Whoosh Flange 03.wav', 'move'),
    (48.46, 'SFX- Swoosh03.mp3', 'move'),
    (49.30, 'Copy of Reverse Suction 01.wav', 'move'),
    (51.15, 'Essential Sound Pack/Swoosh/SFX- Swoosh01.mp3', 'move'),
    (53.25, 'Shimmering Light 03.wav', 'bed'),
    (54.38, 'UI - Tombol UI Sentuh Kaca Halus.wav', 'ui'),
    (54.74, 'mouse click.mp3', 'hit'),
    (54.95, 'Notification Bell Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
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
voice = rms(vo[SR:int(50 * SR)])

files = [p for p in glob.glob(glob.escape(S) + '/**/*', recursive=True) if os.path.isfile(p)]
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
f = int(1.2 * SR)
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
