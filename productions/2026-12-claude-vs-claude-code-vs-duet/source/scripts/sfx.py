import numpy as np, wave, sys
SR = 48000; d = sys.argv[1]
def save(name, x):
    x = x / np.abs(x).max() * 0.6
    with wave.open(f"{d}/{name}.wav", "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((x*32767).astype(np.int16).tobytes())
t = np.arange(int(0.12*SR))/SR
save("tick", np.sin(2*np.pi*1500*t) * np.exp(-t*45) + 0.4*np.sin(2*np.pi*3000*t)*np.exp(-t*80))
t = np.arange(int(0.08*SR))/SR
save("click", np.sin(2*np.pi*900*t) * np.exp(-t*90) + 0.3*np.random.default_rng(1).normal(size=t.size)*np.exp(-t*200))
# whoosh: noise through a sweeping resonant bandpass (2-pole), 0.6 s
n = int(0.6*SR); t = np.arange(n)/SR; x = np.random.default_rng(2).normal(size=n)
fc = 300 * (12 ** (t/0.6)); y = np.zeros(n); y1 = y2 = 0.0
for i in range(n):
    w0 = 2*np.pi*fc[i]/SR; r = 0.97
    v = x[i] + 2*r*np.cos(w0)*y1 - r*r*y2; y2, y1 = y1, v; y[i] = v
env = np.sin(np.pi*np.clip(t/0.6, 0, 1))**2
save("whoosh", y*env)
print("sfx ok")
