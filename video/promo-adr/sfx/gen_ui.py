# python3 gen_ui.py : soft interface sounds computed here (no recordings): blip, tap, count up, count down
import numpy as np, wave, os
SR = 48000; H = os.path.dirname(os.path.abspath(__file__))
def t_(d): return np.arange(int(d * SR)) / SR
def sweep(f0, f1, d): f = f0 * (f1 / f0) ** (t_(d) / d); return np.sin(2 * np.pi * np.cumsum(f) / SR)
def env(d, a=.008, k=5): t = t_(d); return np.minimum(1, t / a) * np.exp(-k * t / d) * np.minimum(1, (d - t) / .01)
def note(f0, f1, d, k=5): return (sweep(f0, f1, d) + .25 * sweep(2 * f0, 2 * f1, d)) * env(d, k=k)
def put(out, x, at, g=1.0):
    i = int(at * SR); x = x[:len(out) - i]; out[i:i + len(x)] += x * g
def save(n, x):
    x = x / np.abs(x).max() * .7
    with wave.open(f'{H}/{n}.wav', 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype('<i2').tobytes())
def count(n, f0, f1, d, tail):
    out = np.zeros(int((d + tail) * SR))
    k, at = 0, 0.0
    while at < d:  # steps get closer together as the number runs
        u = at / d; f = f0 * (f1 / f0) ** u
        put(out, note(f, f * 1.06, .07, 3), at, .45 + .55 * u)
        at += .085 - .045 * u
    put(out, sweep(f0, f1, d) * np.linspace(.05, .45, int(d * SR)) * np.minimum(1, (d - t_(d)) / .03), 0)
    for r, g in ((1, 1), (1.5, .6), (2, .4)): put(out, note(f1 * r, f1 * r, tail, 4), d, g)
    save(n, out)
save('blip', note(620, 1040, .11, 4))
save('tap', note(1500, 1900, .06, 6))
count('up', 392, 1175, .8, .45)
count('down', 1175, 440, .75, .4)
