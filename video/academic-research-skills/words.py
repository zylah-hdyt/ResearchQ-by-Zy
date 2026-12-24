#!/usr/bin/env python3
"""words.py : film/words.js and out/academic-research-skills/academic_research_skills_id.srt.
Text comes from vo_script.txt, times from vo/words.json (whisper_words.py --lang id --format objects).
Where the recogniser heard other words, the script words share that stretch of time."""
import difflib, json, pathlib, re

here = pathlib.Path(__file__).parent
norm = lambda s: re.sub(r'[^a-z0-9$]', '', s.lower())
heard = [(h['w'].strip(), h['start'], h['end']) for h in json.load(open(here / 'vo/words.json'))]
script = (here / 'vo_script.txt').read_text().split()
# read differently from the script, checked on the transcript
SPOKEN = {'seberapa jauh AI bisa': 'sejauh mana AI bisa'}
for k, v in SPOKEN.items():
    assert ' '.join(script).count(k) == 1
    script = ' '.join(script).replace(k, v).split()
out = []
sm = difflib.SequenceMatcher(None, [norm(w) for w in script], [norm(h[0]) for h in heard], autojunk=False)
for op, a, b, c, d in sm.get_opcodes():
    if op == 'equal':
        out += [[script[a + k], *heard[c + k][1:]] for k in range(b - a)]
    elif b > a:
        s = heard[c][1] if d > c else out[-1][2]
        e = heard[d - 1][2] if d > c else (heard[c][1] if c < len(heard) else s + .3)
        e = max(e, s + .02 * (b - a))
        size = [len(w) for w in script[a:b]]
        t = s
        for w, n in zip(script[a:b], size):
            step = (e - s) * n / sum(size)
            out.append([w, t, t + step])
            t += step
res = [[w, round(s, 2), round(e, 2)] for w, s, e in out]
for x, y in zip(res, res[1:]):
    y[1] = max(y[1], x[1]); y[2] = max(y[2], y[1] + .02)
assert all(x[1] <= y[1] + .001 for x, y in zip(res, res[1:])), 'times go backwards'
(here / 'film/words.js').write_text('window.WD=' + json.dumps(res, ensure_ascii=False) + ';\n')


def stamp(t):
    ms = round(t * 1000)
    return f'{ms // 3600000:02}:{ms // 60000 % 60:02}:{ms // 1000 % 60:02},{ms % 1000:03}'


# numbers as digits in the subtitles
DIG = [(r'\bdua puluh satu dari enam puluh delapan\b', '21 dari 68'), (r'\btiga titik dua empat titik tujuh\b', '3.24.7'), (r'\bAPA tujuh\b', 'APA 7'),
       (r'\blima belas ribu\b', '15.000'), (r'\bdua dolar delapan puluh sen sampai tujuh dolar\b', 'US$2,80 sampai US$7'), (r'\bdua ribu dua puluh enam\b', '2026'),
       (r'\bempat titik nol\b', '4.0'), (r'\bars plan\b', '/ars-plan')]
NUM = re.compile('|'.join(a for a, _ in DIG))
ALL = ' '.join(x[0] for x in res)
pos = [0]
for x in res:
    pos.append(pos[-1] + len(x[0]) + 1)
HOLD = {i for m in NUM.finditer(ALL) for i in range(len(res)) if pos[i] >= m.start() and pos[i + 1] <= m.end()}   # words after which a cue may not end
cues, cur = [], []
for i, w in enumerate(res):
    cur.append(w)
    gap = res[i + 1][1] - w[2] if i + 1 < len(res) else 9
    size = len(' '.join(x[0] for x in cur))
    rest = next(k for k in range(i, len(res)) if res[k][0][-1] in '.?!')
    tail = len(' '.join(x[0] for x in res[i + 1:rest + 1]))   # do not leave one or two words alone in a cue
    if i in HOLD:
        continue
    if w[0][-1] in '.?!' or (size > 66 and not (0 < tail <= 18 and size + tail < 90)) or (gap > .6 and size > 14) or (w[0][-1] == ',' and size > 40):
        cues.append(cur)
        cur = []
text = []
for n, c in enumerate(cues):
    line = ' '.join(x[0] for x in c)
    for a, b in DIG:
        line = re.sub(a, b, line)
    if len(line) > 42:
        mid = min((m.start() for m in re.finditer(' ', line)), key=lambda p: abs(p - len(line) / 2))
        line = line[:mid] + '\n' + line[mid + 1:]
    end = min(c[-1][2] + .25, cues[n + 1][0][1] - .01) if n + 1 < len(cues) else c[-1][2] + .5
    text.append(f'{n + 1}\n{stamp(c[0][1])} --> {stamp(end)}\n{line}\n')
srt = here.parent.parent / 'out/academic-research-skills/academic_research_skills_id.srt'
srt.parent.mkdir(parents=True, exist_ok=True)
srt.write_text('\n'.join(text))
print(len(res), 'words,', res[-1][2], 's,', len(cues), 'cues')
