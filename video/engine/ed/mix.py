#!/usr/bin/env python3
"""Editorial mix: VO + music ducked under the voice + sparse foley, mastered to -14 LUFS / true peak <= -1 dB.
usage: python3 -I video/engine/ed/mix.py video/<slug> [music_under_dB] [gap_lift_dB] [sfx_dir]
in : out/<slug>/vo_master.wav, out/<slug>/music.wav (music.py), video/<slug>/sfx_events.json ([{t,n,g}])
out: out/<slug>/mix_master.wav (48 kHz stereo 16-bit); post.sh uses it when present.
Music sits music_under_dB (default 20) below the voice while it speaks and rises gap_lift_dB (default 7) in pauses
longer than ~0.6 s; attack 0.12 s, release 0.5 s."""
import json, os, subprocess, sys, numpy as np
d = sys.argv[1]; slug = os.path.basename(os.path.normpath(d)); root = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
UNDER = float(sys.argv[2]) if len(sys.argv) > 2 else 20.0; LIFT = float(sys.argv[3]) if len(sys.argv) > 3 else 7.0
lib = sys.argv[4] if len(sys.argv) > 4 else os.path.join(root, 'video/sfx/user')
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg'); FF = FF if os.path.exists(FF) else 'ffmpeg'; SR = 48000; out = os.path.join(root, 'out', slug)
dec = lambda p, ch=1: np.frombuffer(subprocess.run([FF, '-v', 'error', '-i', p, '-ac', str(ch), '-ar', str(SR), '-f', 'f32le', '-'],
                                                   capture_output=True, check=True).stdout, np.float32).astype(np.float64).reshape(-1, ch)
vo = dec(os.path.join(out, 'vo_master.wav'))[:, 0]; N = len(vo)
mu = dec(os.path.join(out, 'music.wav'), 2)[:N]; mu = np.pad(mu, ((0, N - len(mu)), (0, 0)))

# speech activity per 10 ms block
H = SR // 100; nb = N // H; rms = np.sqrt((vo[:nb * H].reshape(nb, H) ** 2).mean(1)) + 1e-9
db = 20 * np.log10(rms); act = db > (np.percentile(db, 90) - 24)
hold = np.convolve(act.astype(float), np.ones(60), 'same') > 0          # pauses under ~0.6 s stay ducked
speech_db = 20 * np.log10(np.sqrt((vo[:nb * H].reshape(nb, H)[act] ** 2).mean()))
mus_db = 20 * np.log10(np.sqrt((mu.mean(1) ** 2).mean()) + 1e-9)
base = speech_db - UNDER - mus_db                                        # gain that puts music UNDER dB below speech
tgt = np.where(hold, base, base + LIFT); g = np.empty(nb); g[0] = tgt[0]
for i in range(1, nb):                                                    # attack 0.12 s down, release 0.5 s up
    c = 1 / 12 if tgt[i] < g[i - 1] else 1 / 50; g[i] = g[i - 1] + (tgt[i] - g[i - 1]) * c
gl = np.repeat(10 ** (g / 20), H); gl = np.pad(gl, (0, N - len(gl)), 'edge')

fx = np.zeros(N); cache = {}; n = 0
for e in json.load(open(os.path.join(d, 'sfx_events.json'))):
    if e['n'] not in cache: cache[e['n']] = dec(os.path.join(lib, e['n'] + '.wav'))[:, 0]
    a = cache[e['n']] * 10 ** (e['g'] / 20); s = int(e['t'] * SR)
    if s < 0: a = a[-s:]; s = 0
    k = min(len(a), N - s)
    if k > 0: fx[s:s + k] += a[:k]; n += 1
mix = np.stack([vo, vo], 1) + mu * gl[:, None] + fx[:, None]
raw = os.path.join(out, 'mix_raw.wav')
subprocess.run([FF, '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', raw], input=mix.tobytes(), check=True)
def lufs(p):
    r = subprocess.run([FF, '-hide_banner', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    I = [l for l in r.splitlines() if l.strip().startswith('I:')]; P = [l for l in r.splitlines() if l.strip().startswith('Peak:')]
    return float(I[-1].split()[1]), float(P[-1].split()[1])
G = 0.0
for _ in range(4):
    subprocess.run([FF, '-v', 'error', '-y', '-i', raw, '-af', f'volume={G:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=50:level=false,aresample=48000',
                    '-c:a', 'pcm_s16le', os.path.join(out, 'mix_master.wav')], check=True)
    I, P = lufs(os.path.join(out, 'mix_master.wav'))
    if abs(I + 14) < 0.25: break
    G += -14 - I
os.remove(raw)
print(f'speech {act.mean() * 100:.0f}% of blocks, music {UNDER:.0f} dB under VO (+{LIFT:.0f} in gaps), {n} sfx, I {I:.1f} LUFS, TP {P:.1f} dBFS')
