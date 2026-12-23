#!/usr/bin/env python3
"""python3 -I assemble.py : puts the privacy part into the main recording, before "Prices and features change".
Reads vo/vo_main.wav + vo/vo_privacy.wav and their word times; writes vo/vo_full.wav + vo/words.json."""
import json, pathlib, wave
import numpy as np

V = pathlib.Path(__file__).resolve().parent / 'vo'
CUT = 452.04            # silence between "web." and "Prices", s
START, END = .20, 54.85  # the part starts with a short click, speech from 0.28 s
GAP0, GAP1 = .35, .30


def read(n):
    with wave.open(str(V / n)) as w:
        assert (w.getframerate(), w.getnchannels(), w.getsampwidth()) == (24000, 1, 2), n
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64)


R = 24000
a, b = read('vo_main.wav'), read('vo_privacy.wav')
fade = lambda x, n=int(.02 * R): np.concatenate([x[:n] * np.linspace(0, 1, n), x[n:-n], x[-n:] * np.linspace(1, 0, n)])
k = int(CUT * R)
part = fade(b[int(START * R):int(END * R)]) * 10 ** (.2 / 20)   # 0.2 LU quieter than the main take
out = np.concatenate([fade(a[:k]), np.zeros(int(GAP0 * R)), part, np.zeros(int(GAP1 * R)), fade(a[k:])])
with wave.open(str(V / 'vo_full.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes(np.clip(np.round(out), -32768, 32767).astype(np.int16).tobytes())
at, back = CUT + GAP0 - START, GAP0 + END - START + GAP1
A, B = json.load(open(V / 'words_main.json')), json.load(open(V / 'words_privacy.json'))
if B[0]['w'].strip().lower() == 'but':   # the recogniser's guess for the click
    B = B[1:]
B[0]['start'] = max(B[0]['start'], .28)
mv = lambda ws, d: [{**w, 'start': round(w['start'] + d, 3), 'end': round(w['end'] + d, 3)} for w in ws]
json.dump([w for w in A if w['start'] < CUT] + mv(B, at) + mv([w for w in A if w['start'] >= CUT], back), open(V / 'words.json', 'w'))
print('length', round(len(out) / R, 2), 's, part from', round(at + .28, 2), 'main resumes', round(CUT + back, 2))
