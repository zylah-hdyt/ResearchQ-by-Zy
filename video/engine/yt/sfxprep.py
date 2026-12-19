#!/usr/bin/env python3
"""Trim user-supplied SFX clips into a clean cue set for the yt engine.
usage: python3 -I video/engine/yt/sfxprep.py <map.json> <out_dir>
map.json = {"name": {"src": "/abs/clip.wav", "from": 0.0, "max": 1.2}, ...}
Each clip: mono 48 kHz, starts 10 ms before its onset, ends where it falls 42 dB under its peak (max 'max' s),
30 ms fade-out, peak-normalised to -1 dBFS. Output: <out_dir>/<name>.wav (24-bit)."""
import json, sys, os, wave, numpy as np
M = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
def rd(p):
    w = wave.open(p); sr = w.getframerate(); ch = w.getnchannels(); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float).reshape(-1, ch).mean(1) / 32768
    if sr != 48000: x = np.interp(np.arange(0, len(x), sr / 48000), np.arange(len(x)), x)
    return x
for n, m in M.items():
    x = rd(m['src'])[int(m.get('from', 0) * 48000):]
    h = 480; e = np.array([np.sqrt((x[i:i + h] ** 2).mean() + 1e-12) for i in range(0, len(x) - h, h)]); db = 20 * np.log10(e)
    pk = db.max(); on = max(0, int(np.argmax(db > pk - 24)) - 1) * h
    act = np.where(db > pk - 42)[0]; end = min(len(x), (act[-1] + 2) * h, on + int(m.get('max', 1.2) * 48000))
    y = x[on:end].copy(); f = min(len(y), 1440); y[-f:] *= np.linspace(1, 0, f); y[:96] *= np.linspace(0, 1, 96)
    y = y / (np.abs(y).max() + 1e-9) * 10 ** (-1 / 20)
    w = wave.open(os.path.join(out, n + '.wav'), 'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(48000)
    w.writeframes((y * 32767).astype(np.int16).tobytes()); w.close()
    print(f'{n:9s} {len(y)/48000:5.2f}s  from {os.path.basename(m["src"])}')
