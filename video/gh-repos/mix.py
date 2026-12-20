#!/usr/bin/env python3
"""python3 -I video/gh-repos/mix.py : VO + SFX cues (sfx.json, video/sfx/user) -> out/gh-repos/mix_vo_sfx.wav (48 kHz mono float).
Each SFX is peak-normalised to (VO peak - 8 dB) and then offset by its gain, so cues sit 10-17 dB under the voice."""
import json, os, subprocess, numpy as np
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(D, '../..')); O = os.path.join(R, 'out', 'gh-repos'); os.makedirs(O, exist_ok=True)
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg'); SR = 48000
def load(p): return np.frombuffer(subprocess.run([FF, '-v', 'error', '-i', p, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, np.float32).astype(np.float64)
vo = load(os.path.join(D, 'assets/vo/vo.wav')); N = int(89.64 * SR); out = np.zeros(N); out[:min(N, len(vo))] = vo[:N]
ref = np.max(np.abs(vo)) * 10 ** (-8 / 20)
for cue in json.load(open(os.path.join(D, 'sfx.json')))['cues']:
    t, name, g, why = cue[:4]; rate = cue[4] if len(cue) > 4 else 1.0
    s = load(os.path.join(R, 'video/sfx/user', name + '.wav'))
    if rate != 1.0: s = np.interp(np.arange(0, len(s) - 1, rate), np.arange(len(s)), s)
    s = s / (np.max(np.abs(s)) + 1e-9) * ref * 10 ** (g / 20)
    a = int(t * SR); k = min(len(s), N - a); out[a:a + k] += s[:k]
out.astype(np.float32).tofile(os.path.join(O, 'mix.f32'))
subprocess.run([FF, '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', os.path.join(O, 'mix.f32'), '-c:a', 'pcm_s24le', os.path.join(O, 'mix_vo_sfx.wav')], check=True)
os.remove(os.path.join(O, 'mix.f32')); print('mix ->', os.path.join(O, 'mix_vo_sfx.wav'))
