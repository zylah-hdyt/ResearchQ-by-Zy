# English dub: Kokoro TTS per VO sentence, placed on the Indonesian VO timeline so the visuals stay in sync.
# usage: build_dub.py <production dir> <kokoro.onnx> <voices.bin> [voice]
# Writes final/audio/vo_en.wav (48 kHz mono, full video length), subtitles_en.srt and final/audio/dub_report.json.
import sys, os, json, re
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en_script import EN

P, MODEL, VOICES = sys.argv[1:4]
VOICE = sys.argv[4] if len(sys.argv) > 4 else 'am_michael'
DUR = 658.06; SR = 24000; GAP = 0.08; BASE = 1.08; MAXSPEED = 1.18; PREROLL = 0.25; MAXC = 42

cues = json.load(open(f'{P}/source/remotion/src/cues.json'))
sents, cur = [], None
for q in cues:
    cur = dict(q) if cur is None else {**cur, 'e': q['e'], 't': cur['t'] + ' ' + q['t']}
    if cur['t'].rstrip().endswith(('.', '?', '!')): sents.append(cur); cur = None
if cur: sents.append(cur)
assert len(sents) == len(EN), (len(sents), len(EN))

k = Kokoro(MODEL, VOICES)
def synth(text, speed):
    a, sr = k.create(text, voice=VOICE, speed=speed, lang='en-us'); assert sr == SR
    a = np.asarray(a, dtype=np.float32); thr = 0.01 * np.abs(a).max()
    nz = np.nonzero(np.abs(a) > thr)[0]
    return a[max(0, nz[0] - 240): nz[-1] + 480]

track = np.zeros(int(DUR * SR) + SR, dtype=np.float32)
cursor, report, subs = 0.0, [], []
for i, (s, item) in enumerate(zip(sents, EN)):
    sub, say = (item, item) if isinstance(item, str) else item
    end = (sents[i + 1]['s'] if i + 1 < len(sents) else DUR - 0.4) - 0.08
    start = max(s["s"] - PREROLL if i else 0.0, cursor + GAP)
    a = synth(say, BASE); d = len(a) / SR; speed = BASE
    if d > end - start:
        speed = min(MAXSPEED, BASE * d / max(end - start, 0.3) * 1.03)
        a = synth(say, speed); d = len(a) / SR
    n0 = int(start * SR); track[n0:n0 + len(a)] += a
    cursor = start + d
    report.append({'i': i, 'orig': s['s'], 'start': round(start, 2), 'dur': round(d, 2), 'speed': round(speed, 2),
                   'drift': round(start - s['s'], 2), 'over': round(max(0, cursor - end), 2)})
    subs.append((start, cursor, sub))
    print(i, report[-1], flush=True)

track = track[:int(DUR * SR)]
sf.write(f'{P}/final/audio/vo_en_24k.wav', track, SR)
json.dump(report, open(f'{P}/final/audio/dub_report.json', 'w'), indent=0)

# one-line subtitles, split at punctuation when possible, timed by character share
def pieces(text):
    words, out, line = text.split(), [], ''
    for w in words:
        if line and len(line) + 1 + len(w) > MAXC: out.append(line); line = w
        else: line = (line + ' ' + w).strip()
    out.append(line)
    # rebalance: prefer breaking after a comma near the middle of a two-piece split
    if len(out) == 2 and ', ' in text:
        cands = [m.end() for m in re.finditer(r', ', text) if len(text[:m.end()].strip()) <= MAXC and len(text[m.end():]) <= MAXC]
        if cands:
            c = min(cands, key=lambda x: abs(x - len(text) / 2)); out = [text[:c].strip(), text[c:].strip()]
    return out
def ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'
cues_en = []
for st, en, text in subs:
    ps = pieces(text); tot = sum(len(p) for p in ps); t = st
    for p in ps:
        e = t + (en - st) * len(p) / tot; cues_en.append([t, e, p]); t = e
for j in range(len(cues_en)):  # hold each cue a little longer when there is room
    nxt = cues_en[j + 1][0] if j + 1 < len(cues_en) else DUR
    cues_en[j][1] = min(max(cues_en[j][1] + 0.2, cues_en[j][0] + 0.8), nxt - 0.02)
with open(f'{P}/subtitles_en.srt', 'w') as f:
    for j, (a, b, t) in enumerate(cues_en, 1): f.write(f'{j}\n{ts(a)} --> {ts(b)}\n{t}\n\n')
print('cues', len(cues_en), 'max chars', max(len(c[2]) for c in cues_en),
      'max drift', max(r['drift'] for r in report), 'overflows', sum(r['over'] > 0 for r in report),
      'speed>1.15', sum(r['speed'] > 1.15 for r in report))
