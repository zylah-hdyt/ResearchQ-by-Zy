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
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqfilm/voice/')
os.makedirs(W, exist_ok=True)
D = json.load(open(H + '/info.json'))['total']
N = int(D * SR)

# kind: level of the loudest 100 ms against the voice (dB), longest length kept (s), seconds kept before the peak
KIND = {'move': (-8, 1.2, .45), 'rise': (-11, 1.5, 1.2), 'hit': (-6, 1.3, None), 'ui': (-9, .7, None), 'bed': (-13, 1.3, None)}

# (moment on screen, file name ending, kind)
CUES = [
    (.03, 'Mountain Audio - Hit.mp3', 'hit'),
    (.90, 'Pop Bubble Sound Effect.mp3', 'ui'),
    (2.18, 'Copy of SFX Whoosh Complex 01.wav', 'move'),
    (2.74, 'pool/ref_05_pop_whoosh_accent.wav', 'ui'),
    (4.28, 'Copy of Reverse Suction Whoosh 03.wav', 'move'),
    (4.85, 'pool/ref_16_resonant_ui_ding.wav', 'ui'),
    (5.64, 'UI - Notifikasi Pesan Terkirim Klasik.mp3', 'ui'),
    (6.52, 'pool/07_ui_success_chirp.wav', 'ui'),
    (7.78, 'Short Swoosh Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (8.55, 'pool/08_watery_pops.wav', 'ui'),
    (9.22, 'SFX- Swoosh18.mp3', 'move'),
    (9.95, 'Shutter Zenit.mp3', 'ui'),
    (10.45, 'Kertas - Membalik Halaman Kertas Tebal.mp3', 'ui'),
    (11.58, 'Copy of Whoosh Slow 02.wav', 'move'),
    (12.12, 'Mekanik - Detak Jam Dinding Stabil.mp3', 'bed'),
    (13.45, 'Trail Swoosh.mp3', 'move'),
    (14.22, 'Ping Boom Major_Minor G.wav', 'hit'),
    (15.68, 'Whip Low Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (16.18, 'pool/ref_10_hollow_pop.wav', 'ui'),
    (16.98, 'Flash Swoosh Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (19.55, 'pool/14_ding_swipe.wav', 'ui'),
    (20.70, 'Deep Swoosh Sound Effect ( By Ashish Editz )_01.mp3', 'move'),
    (21.08, 'Hit 3.mp3', 'hit'),
    (23.44, 'pool/19_shimmer_bling.wav', 'ui'),
    (23.90, 'pool/13_hollow_pop_tinkle.wav', 'ui'),
    (24.50, 'swipes.mp3', 'move'),
    (26.68, 'pool/02_button_clicks.wav', 'bed'),
    (28.12, 'Copy of SFX Whoosh Magical 01.wav', 'move'),
    (29.40, 'iPhone Notification Sound Effect.mp3', 'ui'),
    (30.18, '4 paper rip.wav', 'ui'),
    (30.82, 'pool/12_clack_whoosh.wav', 'ui'),
    (31.64, 'Beep 5.wav', 'ui'),
    (32.62, 'Copy of Whoosh Glass Debris 01.wav', 'move'),
    (33.70, 'Riser Deep Breath Major_Minor F.wav', 'bed'),
    (34.78, 'wrong answer.mp3', 'ui'),
    (35.88, 'pool/11_thump_zip.wav', 'hit'),
    (36.52, 'pool/ref_17_closing_digital_whoosh.wav', 'move'),
    (37.92, 'Pop Slow Down Sound Effect ( By Ashish Editz )_01.mp3', 'ui'),
    (39.02, 'pool/ref_09_ui_tap_click.wav', 'ui'),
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
voice = rms(vo[SR:int(36 * SR)])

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
