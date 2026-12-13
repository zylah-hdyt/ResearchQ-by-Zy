# English SRT from the dub placement (final/audio/dub_report.json) and en_script.py.
# One line per cue, at most MAXC characters, pieces balanced in length (a comma is a preferred break).
# usage: build_srt_en.py <production dir>
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from en_script import EN

P = sys.argv[1]; DUR = 658.06; MAXC = 42
report = json.load(open(f'{P}/final/audio/dub_report.json'))
assert len(report) == len(EN)

def pieces(text):
    w = text.split()
    n = max(1, math.ceil(len(text) / MAXC))
    while True:
        target = len(text) / n
        # dp over word boundaries: cost = squared deviation from target, minus a bonus after a comma
        best = {0: (0.0, [])}
        for k in range(1, n + 1):
            nxt = {}
            for i, (c, cuts) in best.items():
                for j in range(i + 1, len(w) + 1):
                    line = ' '.join(w[i:j])
                    if len(line) > MAXC: break
                    if k == n and j != len(w): continue
                    cost = c + (len(line) - target) ** 2 - (60 if line.endswith((',', ':', ';', '?')) and j < len(w) else 0)
                    if j not in nxt or cost < nxt[j][0]: nxt[j] = (cost, cuts + [line])
            best = nxt
        if len(w) in best: return best[len(w)][1]
        n += 1

def ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{s:02},{ms:03}'

cues = []
for r, item in zip(report, EN):
    text = item if isinstance(item, str) else item[0]
    st, en = r['start'], r['start'] + r['dur']
    ps = pieces(text); tot = sum(len(p) for p in ps); t = st
    for p in ps:
        e = t + (en - st) * len(p) / tot; cues.append([t, e, p]); t = e
for j in range(len(cues)):  # hold each cue a little longer when there is room
    nxt = cues[j + 1][0] if j + 1 < len(cues) else DUR
    cues[j][1] = min(max(cues[j][1] + 0.2, cues[j][0] + 0.8), nxt - 0.02)
with open(f'{P}/subtitles_en.srt', 'w') as f:
    for j, (a, b, t) in enumerate(cues, 1): f.write(f'{j}\n{ts(a)} --> {ts(b)}\n{t}\n\n')
short = [c for c in cues if len(c[2].split()) == 1]
print('cues', len(cues), 'max chars', max(len(c[2]) for c in cues), 'one-word cues', [c[2] for c in short],
      'min dur', round(min(c[1] - c[0] for c in cues), 2))
