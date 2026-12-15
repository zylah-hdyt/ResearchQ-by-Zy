# English dub: Kokoro TTS per VO sentence, placed on the Indonesian VO timeline so the visuals stay in sync.
# usage: build_dub.py <production dir> <kokoro.onnx> <voices.bin> [voice]
# Writes final/audio/vo_en_24k.wav (full video length) and final/audio/dub_report.json.
import sys, os, json, re
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en_script import EN

P, MODEL, VOICES = sys.argv[1:4]
VOICE = sys.argv[4] if len(sys.argv) > 4 else 'am_michael'
DUR = 577.0; SR = 24000; GAP = 0.08; BASE = 1.08; MAXSPEED = 1.18; PREROLL = 0.25; MAXC = 42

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
    say = re.sub(r'(?<![-A-Za-z])SEM(?![-A-Za-z])', 'S E M', say)  # spell the bare acronym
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

# subtitles: source/scripts/build_srt_en.py reads dub_report.json
print('max drift', max(r['drift'] for r in report), 'overflows', sum(r['over'] > 0 for r in report),
      'speed>1.15', sum(r['speed'] > 1.15 for r in report))
