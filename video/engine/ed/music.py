#!/usr/bin/env python3
"""Original score, synthesized with numpy only (no samples, no licence needed).
usage: python3 -I video/engine/ed/music.py video/<slug> [bpm]
in : video/<slug>/music.json  {"sections":[{"t0":0,"style":"pulse"},...]}  styles: pulse calm minimal groove piano tense outro
     out/<slug>/vo_master.wav (only for the total length)
out: out/<slug>/music.wav (48 kHz stereo float). Sections crossfade over 2 bars; tense ends on a release chord.
"""
import json, os, subprocess, sys, numpy as np
SR = 48000
d = sys.argv[1]; slug = os.path.basename(os.path.normpath(d)); root = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
BPM = float(sys.argv[2]) if len(sys.argv) > 2 else 92.0; B = 60 / BPM; BAR = 4 * B
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg'); FF = FF if os.path.exists(FF) else 'ffmpeg'
out = os.path.join(root, 'out', slug)
probe = subprocess.run([FF, '-i', os.path.join(out, 'vo_master.wav')], capture_output=True, text=True).stderr
h, m, s = probe.split('Duration: ')[1].split(',')[0].split(':'); TOTAL = int(h) * 3600 + int(m) * 60 + float(s) + 1.0
cfg = json.load(open(os.path.join(d, 'music.json')))
N = int(TOTAL * SR); L = np.zeros(N); R = np.zeros(N); rng = np.random.default_rng(7)
hz = lambda n: 440.0 * 2 ** ((n - 69) / 12)

def put(sig, t, pan=0.0, g=1.0):
    s = int(t * SR)
    if s >= N or s + len(sig) <= 0: return
    if s < 0: sig = sig[-s:]; s = 0
    k = min(len(sig), N - s); a = sig[:k] * g
    L[s:s + k] += a * np.sqrt(0.5 * (1 - pan)); R[s:s + k] += a * np.sqrt(0.5 * (1 + pan))

def env(n, a, r, sus=1.0):
    e = np.full(n, float(sus)); ai = max(1, int(a * SR)); ri = max(1, int(r * SR))
    e[:ai] = np.linspace(0, sus, ai)[:n] if ai <= n else np.linspace(0, sus, n)
    if ri < n: e[-ri:] *= np.linspace(1, 0, ri)
    return e

def pad(notes, t, dur, g=0.05, bright=5, pan=0.0):
    n = int((dur + 1.5) * SR); tt = np.arange(n) / SR; sig = np.zeros(n)
    for f0 in map(hz, notes):
        for det in (-0.12, 0.0, 0.13):
            f = f0 * 2 ** (det / 12); ph = rng.uniform(0, 6.28)
            for k in range(1, bright + 1): sig += np.sin(2 * np.pi * f * k * tt + ph * k) / (k ** 1.6)
    sig *= (1 + 0.08 * np.sin(2 * np.pi * 0.21 * tt)) * env(n, 1.6, 1.8)
    put(sig / (len(notes) * 3), t, pan - 0.25, g); put(sig / (len(notes) * 3), t + 0.011, pan + 0.25, g)

def pluck(note, t, g=0.05, dec=0.28, pan=0.0):
    f = hz(note); n = int(dec * 5 * SR); tt = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * f * tt) + 0.35 * np.sin(4 * np.pi * f * tt) * np.exp(-tt / (dec * 0.4))) * np.exp(-tt / dec)
    sig[:96] *= np.linspace(0, 1, 96); put(sig, t, pan, g)

def bell(note, t, g=0.03, pan=0.0):
    f = hz(note); n = int(3 * SR); tt = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * f * tt) * np.exp(-tt / 1.1) + 0.3 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt / 0.35))
    sig[:48] *= np.linspace(0, 1, 48); put(sig, t, pan, g)

def piano(note, t, g=0.07, pan=0.0, length=2.6):
    f = hz(note); n = int(length * SR); tt = np.arange(n) / SR; sig = np.zeros(n)
    for k, a in enumerate((1, .55, .3, .18, .1, .06), 1):
        fk = f * k * np.sqrt(1 + 0.0004 * k * k); sig += a * np.sin(2 * np.pi * fk * tt) * np.exp(-tt * (0.9 + 0.7 * k))
    sig[:120] *= np.linspace(0, 1, 120); sig[-2400:] *= np.linspace(1, 0, 2400); put(sig, t, pan, g)

def kick(t, g=0.16):
    n = int(0.4 * SR); tt = np.arange(n) / SR; f = 46 + 70 * np.exp(-tt / 0.035)
    sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.13); sig[:24] *= np.linspace(0, 1, 24); put(sig, t, 0, g)

def hat(t, g=0.025, pan=0.15, dec=0.03):
    n = int(dec * 6 * SR); x = rng.standard_normal(n + 1); x = np.diff(np.diff(np.r_[0, x]))[:n]
    put(x * np.exp(-np.arange(n) / SR / dec) / 4, t, pan, g)

def rim(t, g=0.03, pan=-0.2):
    n = int(0.08 * SR); tt = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * 1700 * tt) + 0.6 * np.diff(np.r_[0, rng.standard_normal(n)]) / 2) * np.exp(-tt / 0.012); put(sig, t, pan, g)

def bass(note, t, dur, g=0.08):
    f = hz(note); n = int(dur * SR); tt = np.arange(n) / SR
    sig = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt)) * env(n, 0.01, 0.12, 1) * np.exp(-tt / (dur * 1.4)); put(sig, t, 0, g)

def drone(note, t, dur, g=0.05):
    f = hz(note); n = int(dur * SR); tt = np.arange(n) / SR
    sig = np.sin(2 * np.pi * f * tt) + 0.6 * np.sin(2 * np.pi * f * 1.004 * tt) + 0.3 * np.sin(2 * np.pi * f * 1.5 * tt)
    sw = np.convolve(rng.standard_normal(n), np.ones(400) / 400, 'same') * 3
    sig = (sig + sw * (0.5 + 0.5 * np.sin(2 * np.pi * 0.07 * tt))) * env(n, 3, 3); put(sig, t, -0.1, g); put(sig, t + 0.017, 0.1, g)

# warm major loop (D) and a darker minor loop (B minor) for the tense chapter
WARM = [[50, 57, 62, 66, 69, 73], [47, 54, 59, 62, 66, 69], [43, 50, 55, 59, 62, 66], [45, 52, 57, 61, 64, 71]]
DARK = [[47, 54, 59, 62, 66], [43, 50, 55, 59, 62], [40, 47, 52, 55, 59], [42, 49, 54, 57, 61]]
ARP = [0, 2, 4, 3, 5, 3, 4, 2]

def play(style, a, b):
    t = a - (a % BAR); bar = 0
    while t < b:
        ch = (DARK if style == 'tense' else WARM)[bar % 4]; root = ch[0]; top = ch[1:]
        last = t + BAR >= b
        if style == 'pulse':
            pad(top[1:4], t, BAR, 0.035, 4)
            for i in range(8): pluck(top[ARP[i] % len(top)] + 12, t + i * B / 2, 0.03 + 0.012 * (i % 2 == 0), pan=0.3 * np.sin(i))
            bass(root, t, B * 1.6, 0.06); bass(root, t + 2 * B, B * 1.6, 0.05)
        elif style == 'calm':
            pad(top[:4], t, BAR, 0.05, 5)
            if bar % 2 == 0: bell(top[(bar // 2) % len(top)] + 12, t + B, 0.025, pan=0.35)
            bass(root, t, BAR * 0.9, 0.04)
        elif style == 'minimal':
            pad(top[:3], t, BAR, 0.035, 3)
            for i in range(4): kick(t + i * B, 0.09 if i % 2 == 0 else 0.06); hat(t + i * B + B / 2, 0.018)
            for i in (0, 3, 5): pluck(top[ARP[i] % len(top)] + 12, t + i * B / 2, 0.028, 0.18, pan=-0.3)
            bass(root, t, B * 1.8, 0.05)
        elif style == 'groove':
            pad(top[1:4], t, BAR, 0.03, 4)
            for i in range(4): kick(t + i * B, 0.11 if i in (0, 2) else 0.0) if i in (0, 2) else rim(t + i * B, 0.028)
            kick(t + 2.5 * B, 0.07)
            for i in range(8): hat(t + i * B / 2, 0.02 if i % 2 else 0.012, pan=0.2)
            for i, (o, ln) in enumerate(((0, .45), (.75, .2), (1.5, .45), (2.5, .3), (3.25, .2))): bass(root + (7 if i == 3 else 0), t + o * B, ln * B * 2, 0.075)
            for i in (1, 4, 6): pluck(top[ARP[i] % len(top)] + 12, t + i * B / 2, 0.026, 0.2, pan=0.35)
        elif style == 'piano':
            pad(top[:3], t, BAR, 0.025, 3)
            piano(root, t, 0.06, -0.1, 3.0); piano(top[1], t + B, 0.045, 0.1); piano(top[2], t + 1.5 * B, 0.04, 0.15)
            piano(top[3] + 12 if len(top) > 3 else top[0] + 12, t + 2.5 * B, 0.035, 0.2)
        elif style == 'tense':
            if bar % 2 == 0: drone(35, t, BAR * 2 + 2, 0.045)
            pad(top[1:4], t, BAR, 0.03, 3)
            for i in range(4): hat(t + i * B + B / 2, 0.01, dec=0.02)
            if bar % 2 == 1: kick(t, 0.07)
            if last:  # release into D major for the next chapter
                pad([62, 66, 69, 74], t + B * 2, B * 4, 0.05, 5); bell(78, t + B * 2, 0.03)
        elif style == 'outro':
            pad(top[:5], t, BAR, 0.05, 6)
            piano(top[1] + 12, t, 0.045, 0.1); piano(top[3] + 12 if len(top) > 3 else top[0] + 24, t + 2 * B, 0.04, -0.1)
            for i in range(8): pluck(top[ARP[i] % len(top)] + 24, t + i * B / 2, 0.016, 0.2, pan=0.4 * np.sin(i))
            bass(root, t, BAR * 0.9, 0.05)
        t += BAR; bar += 1

secs = cfg['sections']; XF = 2 * BAR; AL = np.zeros(N); AR = np.zeros(N)
for i, sct in enumerate(secs):
    a = sct['t0']; b = secs[i + 1]['t0'] if i + 1 < len(secs) else TOTAL
    L[:] = 0; R[:] = 0
    play(sct['style'], a, b + XF)
    ai, bi = int(a * SR), int(min(b + XF, TOTAL) * SR); g = np.ones(bi - ai) * sct.get('gain', 1.0); x = int(XF * SR)
    if i > 0: g[:x] *= np.linspace(0, 1, x)[:len(g)]
    if i + 1 < len(secs): s0 = int(b * SR) - ai; k = len(g[s0:s0 + x]); g[s0:s0 + k] *= np.linspace(1, 0, x)[:k]; g[s0 + k:] = 0
    AL[ai:bi] += L[ai:bi] * g; AR[ai:bi] += R[ai:bi] * g
L, R = AL, AR
fi, fo = int(1.5 * SR), int(6 * SR); ramp = np.ones(N); ramp[:fi] = np.linspace(0, 1, fi); ramp[-fo:] = np.linspace(1, 0, fo)
st = np.stack([L * ramp, R * ramp], 1); st /= np.abs(st).max() / 0.7
subprocess.run([FF, '-v', 'error', '-y', '-f', 'f64le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'pcm_f32le', os.path.join(out, 'music.wav')], input=st.tobytes(), check=True)
print(f'music {TOTAL:.1f}s, {len(secs)} sections, {BPM:.0f} bpm -> {out}/music.wav')
