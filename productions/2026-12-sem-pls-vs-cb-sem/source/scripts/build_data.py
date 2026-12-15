# From final/words_raw.json (faster-whisper word timings of the owner's VO) build:
# remotion/src/words.json (normalized tokens), remotion/src/cues.json (single-line subtitles),
# subtitles_id.srt and transcript.txt. Run from the production root.
import json, re
d = json.load(open('final/words_raw.json'))
W, DUR = d['words'], d['duration']

# Token-level ASR fixes (applied before anything else, so scene anchors use the real words).
TOK = {'plsm': 'PLS-SEM', 'plsm,': 'PLS-SEM,', 'cbsm': 'CB-SEM', 'sibisem': 'CB-SEM', 'sibisem.': 'CB-SEM.',
       'heer': 'Hair', 'heir': 'Hair', 'kuisyoner': 'kuesioner'}
for w in W:
    k = w['w'].strip(); core = k.rstrip('.,?!'); tail = k[len(core):]
    if core.lower() in TOK:
        w['w'] = ' ' + TOK[core.lower()] + tail

FIX = [(r" -", "-"), (r" ([,.%])", r"\1"),
       (r"Partial Least Square Structural", "Partial Least Squares Structural"),
       (r"Covariance Based", "Covariance-Based"), (r"CB SEM", "CB-SEM"), (r"PLS SEM", "PLS-SEM"),
       (r"[Ss]mart PLS", "SmartPLS"), (r"berbasis Covariance", "berbasis kovarians"),
       (r"matriks Covariance", "matriks kovarians"), (r"matriks covarians", "matriks kovarians"),
       (r"covariance antar error", "kovarians antar-error"), (r"kovarian santar error", "kovarians antar-error"),
       (r"Global Goodness of Fit Measures", "global goodness-of-fit measures"),
       (r"Global Goodness of Fit", "global goodness-of-fit"), (r"goodness of it", "goodness-of-fit"), (r"Common Factor Model Logic", "common factor model logic"),
       (r"regresi Ordinary Least Squares", "regresi ordinary least squares"),
       (r"varians-based SEM", "variance-based SEM"), (r"higher order konstruks", "higher-order constructs"),
       (r"formatif measurement models", "formative measurement models"), (r"reflektif dan formative", "reflective dan formative"),
       (r"formatif measurement", "formative measurement"), (r"sampel size", "sample size"),
       (r"measurement teori", "measurement theory"), (r"teori testing and confirmation", "theory testing and confirmation"),
       (r"Measurement Model", "measurement model"), (r"Structural Model", "structural model")]
def fix(t):
    for a, b in FIX: t = re.sub(a, b, t)
    return t
norm = lambda w: re.sub(r"[^a-z0-9\-]", "", w.lower().strip())
toks = [{'s': round(w['s'], 3), 'e': round(w['e'], 3), 'w': norm(w['w'])} for w in W if norm(w['w'])]
R = 'source/remotion/src/'
json.dump(toks, open(R + 'words.json', 'w'), ensure_ascii=False)

# Sentence cues: split at sentence ends / pauses.
cues, cur = [], None
for w in W:
    txt = w['w'].strip()
    gap = w['s'] - cur['e'] if cur else 0
    if cur and (gap > 0.45 or len(cur['t']) + len(txt) > 80 or w['e'] - cur['s'] > 6.5 or re.search(r"[.?!]$", cur['t'])):
        cues.append(cur); cur = None
    if cur is None: cur = {'s': w['s'], 'e': w['e'], 't': txt, 'ws': [w]}
    else: cur['t'] += ' ' + txt; cur['e'] = w['e']; cur['ws'].append(w)
cues.append(cur)
m = []
for c in cues:
    if m and len(c['t']) < 14 and c['s'] - m[-1]['e'] < 0.3 and len(m[-1]['t']) + len(c['t']) <= 92:
        m[-1]['t'] += ' ' + c['t']; m[-1]['e'] = c['e']; m[-1]['ws'] += c['ws']; continue
    m.append(c)
cues = m

# Single-line subtitles (owner rule): pieces of <= MAXC characters, no bold.
MAXC = 46
def pieces(t):
    if len(t) <= MAXC: return [t]
    ws = t.split(); best = None
    for i in range(1, len(ws)):
        a, b = ' '.join(ws[:i]), ' '.join(ws[i:])
        sc = max(len(a), len(b)) - (6 if a.endswith(',') else 0) + (40 if len(a) > MAXC and len(b) > MAXC else 0)
        if best is None or sc < best[0]: best = (sc, a, b)
    return pieces(best[1]) + pieces(best[2])
def char_time(ws, frac):
    L = [len(w['w'].strip()) + 1 for w in ws]; tot = sum(L); x = frac * tot; acc = 0
    for w, l in zip(ws, L):
        if acc + l >= x: return w['s'] + (w['e'] - w['s']) * min(1, max(0, (x - acc) / l))
        acc += l
    return ws[-1]['e']
split = []
for c in cues:
    ps = pieces(fix(c['t'])); tot = sum(len(q) + 1 for q in ps); acc = 0
    for j, q in enumerate(ps):
        a = c['s'] if j == 0 else char_time(c['ws'], acc / tot)
        acc += len(q) + 1
        b = c['e'] if j == len(ps) - 1 else char_time(c['ws'], acc / tot)
        if j: a = min(c['ws'], key=lambda w: abs(w['s'] - a))['s']
        split.append({'s': a, 'e': b, 't': q})
for x, y in zip(split, split[1:]):
    if y['s'] < x['e']: x['e'] = y['s']
out = []
for k, c in enumerate(split):
    e = max(c['e'], c['s'] + 0.7)
    if k + 1 < len(split): e = min(e + 0.2, split[k + 1]['s'] - 0.02)
    out.append({'s': round(c['s'], 3), 'e': round(e, 3), 't': c['t']})
json.dump(out, open(R + 'cues.json', 'w'), ensure_ascii=False, indent=0)
def ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m_, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m_:02}:{s:02},{ms:03}"
with open('subtitles_id.srt', 'w') as f:
    for i, c in enumerate(out, 1): f.write(f"{i}\n{ts(c['s'])} --> {ts(c['e'])}\n{c['t']}\n\n")
with open('transcript.txt', 'w') as f:
    for c in cues: f.write(f"[{ts(c['s'])[3:11]}] {fix(c['t'])}\n")
print(len(toks), 'words,', len(out), 'cues, duration', round(DUR, 2), 'max cue len', max(len(c['t']) for c in out))
