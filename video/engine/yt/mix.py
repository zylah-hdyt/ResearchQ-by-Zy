#!/usr/bin/env python3
"""Mix the mastered VO with the SFX cues, then re-master to -14 LUFS / true peak <= -1 dB.
usage: python3 -I video/engine/yt/mix.py video/<slug> [sfx_dir] [extra_dB]
in : out/<slug>/vo_master.wav, video/<slug>/sfx_events.json ([{t,n,g}]), <sfx_dir>/<n>.wav (default video/sfx/user)
out: out/<slug>/mix_master.wav (48 kHz stereo 16-bit); post.sh uses it when present.
SFX gains are dB on a -1 dBFS-peak clip; extra_dB shifts all of them (user: "sfx harus jelas")."""
import json, os, subprocess, sys, numpy as np
d = sys.argv[1]; slug = os.path.basename(os.path.normpath(d)); root = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
lib = sys.argv[2] if len(sys.argv) > 2 else os.path.join(root, 'video/sfx/user'); X = float(sys.argv[3]) if len(sys.argv) > 3 else 0.0
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg'); FF = FF if os.path.exists(FF) else 'ffmpeg'; SR = 48000; out = os.path.join(root, 'out', slug)
dec = lambda p: np.frombuffer(subprocess.run([FF, '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
vo = dec(os.path.join(out, 'vo_master.wav')); fx = np.zeros(len(vo)); cache = {}; n = 0
for e in json.load(open(os.path.join(d, 'sfx_events.json'))):
    if e['n'] not in cache: cache[e['n']] = dec(os.path.join(lib, e['n'] + '.wav'))
    a = cache[e['n']] * 10 ** ((e['g'] + X) / 20); s = int(e['t'] * SR)
    if s < 0: a = a[-s:]; s = 0
    k = min(len(a), len(fx) - s)
    if k > 0: fx[s:s + k] += a[:k]; n += 1
mix = vo + fx
raw = os.path.join(out, 'mix_raw.wav')
subprocess.run([FF, '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'pcm_f32le', raw], input=mix.tobytes(), check=True)
def lufs(p):
    r = subprocess.run([FF, '-hide_banner', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    L = [l for l in r.splitlines() if l.strip().startswith('I:')]; P = [l for l in r.splitlines() if l.strip().startswith('Peak:')]
    return float(L[-1].split()[1]), float(P[-1].split()[1])
g = 0.0
for _ in range(3):   # gain + true-peak limiter, corrected from measurement
    subprocess.run([FF, '-v', 'error', '-y', '-i', raw, '-af', f'volume={g:.2f}dB,aresample=192000,alimiter=limit=0.84:attack=2:release=50:level=false,aresample=48000',
                    '-ac', '2', '-c:a', 'pcm_s16le', os.path.join(out, 'mix_master.wav')], check=True)
    I, P = lufs(os.path.join(out, 'mix_master.wav'))
    if abs(I + 14) < 0.25: break
    g += -14 - I
os.remove(raw)
print(f'{n} cues mixed, I {I:.1f} LUFS, true peak {P:.1f} dBFS -> {out}/mix_master.wav')
