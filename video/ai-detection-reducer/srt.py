#!/usr/bin/env python3
"""python3 -I srt.py : subtitle text comes from the approved script (vo.txt), timings from the transcript
of the final VO (film/words.js), aligned word by word. Writes out/ai-detection-reducer/*.srt"""
import json, re, difflib, os

H = os.path.dirname(os.path.abspath(__file__))
W = json.loads(open(H + '/film/words.js').read().split('=', 1)[1].strip().rstrip(';'))
text = [l for l in open(H + '/vo.txt', encoding='utf-8').read().splitlines() if l.strip() and not l.startswith('#')]
S = ' '.join(text).split()
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())
times = [None] * len(S)
m = difflib.SequenceMatcher(None, [norm(x) for x in S], [norm(x[0]) for x in W], autojunk=False)
for a, b, n in m.get_matching_blocks():
    for i in range(n):
        times[a + i] = (W[b + i][1], W[b + i][2])
print(f'matched {sum(t is not None for t in times)} of {len(S)} script words')
# spread unmatched runs evenly between their matched neighbours
i = 0
while i < len(S):
    if times[i] is None:
        j = i
        while j < len(S) and times[j] is None:
            j += 1
        a = times[i - 1][1] if i else 0
        b = times[j][0] if j < len(S) else W[-1][2]
        step = max(0, b - a) / (j - i)
        for k in range(i, j):
            times[k] = (a + (k - i) * step, a + (k - i + 1) * step)
        i = j
    else:
        i += 1

cues, cur = [], []
for i, w in enumerate(S):
    cur.append(i)
    n = len(' '.join(S[k] for k in cur))
    nxt = len(S[i + 1]) if i + 1 < len(S) else 0
    if w[-1] in '.?!' or n + nxt > 76 or (w[-1] in ',:' and n > 45):
        cues.append(cur)
        cur = []
if cur:
    cues.append(cur)


def ts(t):
    ms = int(round(t * 1000))
    return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'


def two_lines(s):
    if len(s) <= 42:
        return s
    sp = [i for i, c in enumerate(s) if c == ' ']
    k = min(sp, key=lambda i: abs(i - len(s) / 2))
    return s[:k] + '\n' + s[k + 1:]


out = []
for n, c in enumerate(cues):
    a = times[c[0]][0]
    b = times[c[-1]][1] + .25
    if n + 1 < len(cues):
        b = min(b, times[cues[n + 1][0]][0] - .02)
    out.append(f'{n + 1}\n{ts(a)} --> {ts(max(b, a + .4))}\n{two_lines(" ".join(S[k] for k in c))}\n')
p = H + '/../../out/ai-detection-reducer/ai-detection-reducer_id.srt'
open(p, 'w', encoding='utf-8').write('\n'.join(out))
print(len(out), 'cues ->', os.path.normpath(p))
