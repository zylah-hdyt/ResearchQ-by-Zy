import numpy as np, wave, sys
out = sys.argv[1]; DUR = float(sys.argv[2]); SR = 48000
N = int(DUR * SR); t = np.arange(N) / SR
rng = np.random.default_rng(7)
def note(m): return 440.0 * 2 ** ((m - 69) / 12)
# progression (MIDI): Am9, Fmaj7, Cadd9, G6sus — 8 s each, calm tech feel
chords = [[45, 57, 60, 64, 67, 71], [41, 57, 60, 64, 65, 69], [48, 55, 60, 62, 64, 67], [43, 55, 59, 62, 64, 66]]
CH = 8.0
L = np.zeros(N); R = np.zeros(N)
def lp(x, a):  # one-pole lowpass, vectorised via cumulative filtering in blocks
    y = np.empty_like(x); acc = 0.0
    for i in range(0, len(x), 4096):
        blk = x[i:i+4096]
        out_ = np.empty_like(blk)
        for j, v in enumerate(blk):
            acc += a * (v - acc); out_[j] = acc
        y[i:i+4096] = out_
    return y
nchords = int(np.ceil(DUR / CH)) + 1
for k in range(nchords):
    c = chords[k % 4]; st = k * CH
    i0 = int(max(st - 1.5, 0) * SR); i1 = min(int((st + CH + 2.5) * SR), N)
    if i0 >= N: break
    tt = t[i0:i1] - st
    env = np.clip((tt + 1.5) / 2.5, 0, 1) * np.clip((CH + 2.5 - tt) / 3.0, 0, 1)
    env = env ** 1.5
    for idx, m in enumerate(c):
        f = note(m)
        for det, pan in ((-0.12, 0.25), (0.12, 0.75)):
            ff = f * 2 ** (det / 12 / 4)
            ph = rng.uniform(0, 2*np.pi)
            # soft saw-ish: 4 harmonics with falling amplitude
            w = sum(np.sin(2*np.pi*ff*h*tt + ph*h) / h**1.6 for h in range(1, 5))
            amp = (0.5 if m < 50 else 0.16) * env
            L[i0:i1] += w * amp * (1 - pan); R[i0:i1] += w * amp * pan
# gentle arpeggio pluck (100 BPM 8ths), very quiet, only between 0:35 and 5:28
step = 60 / 100 / 2
for n in range(int(DUR / step)):
    st = n * step
    if st < 40 or st > 606: continue
    c = chords[int(st // CH) % 4]; m = c[2 + (n % 4)] + 12
    i0 = int(st * SR); i1 = min(i0 + int(0.9 * SR), N); tt = t[i0:i1] - st
    w = np.sin(2*np.pi*note(m)*tt) * np.exp(-tt * 6) * 0.07
    pan = 0.3 if n % 2 else 0.7
    L[i0:i1] += w * (1 - pan); R[i0:i1] += w * pan
# warm filter + slow breathing LFO
L = lp(L, 0.12); R = lp(R, 0.12)
lfo = 0.85 + 0.15 * np.sin(2*np.pi*t/16)
master = np.clip(t / 3.0, 0, 1) * np.clip((DUR - t) / 4.0, 0, 1)
# lift for the closing (10:09 onward)
master *= 1 + 0.35 * np.clip((t - 609) / 4, 0, 1)
L *= lfo * master; R *= lfo * master
pk = max(np.abs(L).max(), np.abs(R).max()); L /= pk / 0.7; R /= pk / 0.7
st = (np.stack([L, R], 1) * 32767).astype(np.int16)
with wave.open(out, "wb") as f:
    f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes(st.tobytes())
print("music ok", DUR)
