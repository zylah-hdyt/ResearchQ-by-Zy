# From final/words_fixed.json build: remotion/src/words.json (normalized tokens), remotion/src/cues.json (subtitles),
# subtitles_id.srt, transcript.txt, and scene times (source/scenes_aligned.json) re-aligned to the fixed VO.
import json, re, csv
from difflib import SequenceMatcher
d = json.load(open('final/words_fixed.json'))
W, DUR = d['words'], d['duration']
FIX = [(r" -", "-"), (r" ([,.%])", r"\1"), (r"(\d) ([,.]\d)", r"\1\2"), (r"PLS [Aa]lgoritm", "PLS Algorithm"), (r"Smart ?PLS", "SmartPLS"), (r"\bSEM[ -]?PLS\b", "SEM-PLS"),
       (r"SEM -PLS", "SEM-PLS"), (r"antar variable", "antarvariabel"), (r"\bvariable\b", "variabel"),
       (r"variabel latens", "variabel laten"), (r"indikator reliability", "Indicator Reliability"),
       (r"\bAV\b", "AVE"), (r"Cronbox Alpha", "Cronbach's Alpha"), (r"Rho A\b", "rho_A"),
       (r"mirik", "mirip"), (r"varian seindikator-indikatornya", "varians indikator-indikatornya"),
       (r"Diskriminan Validity", "Discriminant Validity"), (r"Heterothreat Monothreat Ratio", "Heterotrait-Monotrait Ratio"),
       (r"autor model evaluasi", "Outer Model dievaluasi"), (r"FX Size", "Effect Size"), (r"\bMAI\b", "MAE"),
       (r"\bHire\b|\bHerr\b", "Hair"), (r"BAP4", "BAB 4"), (r"utala", "utama"), (r"\bZao\b", "Zhao"),
       (r"potokan", "patokan"), (r"dari 0 sampai", "dari nol sampai"), (r"CB SEM", "CB-SEM"), (r"PLS SEM", "PLS-SEM"),
       (r"PLSM", "PLS-SEM"), (r"PLS Predict", "PLSpredict"), (r"Collinearity Statistic\b", "Collinearity Statistics"),
       (r"\bcalculate\b", "Calculate"), (r"R²", "R-Square"), (r"F²", "F-Square"), (r"Q² Predict", "Q-Square predict"),
       (r"t-statistik", "t-statistic"), (r"\b[Oo]uter [Mm]odel\b", "Outer Model"), (r"\b[Ii]nner [Mm]odel\b", "Inner Model"),
       (r"\bbootstrapping\b", "Bootstrapping"), (r"outer loading", "outer loading"), (r"kawan -kawan", "kawan-kawan"),
       (r"Path Weighting Scheme", "path weighting scheme"), (r"tidak melewati 0", "tidak melewati nol"),
       (r"di atas 0\.", "di atas nol."), (r"\b0,6 sampai", "0,60 sampai"),
       (r"smart PLS-nya|SmartPLS-nya", "SmartPLS-nya"), (r"template interpretasi", "Template Interpretasi"),
       (r"SEM-PLS workflow", "SEM-PLS Workflow"), (r"endogen\. Ketika", "endogen ketika"),
       (r"effect\. Yang di", "effect, yang di"), (r"revisi\. Pengujian hipotesis", "revisi: pengujian hipotesis"),
       (r"1,96\. Sedangkan", "1,96, sedangkan"), (r"dulu\. Karena", "dulu, karena"), (r"SEM-PLS\. Karena", "SEM-PLS, karena"),
       (r"SmartPLS\. Memasukkan", "SmartPLS, memasukkan"), (r"R-square", "R-Square"), (r"PLSpredict\.", "PLSpredict."),
       (r"specific indirect effects", "Specific Indirect Effects")]
def fix(t):
    for a, b in FIX: t = re.sub(a, b, t)
    return t
norm = lambda w: re.sub(r"[^a-z0-9\-]", "", w.lower().strip())
toks = [{'s': round(w['s'], 3), 'e': round(w['e'], 3), 'w': norm(w['w'])} for w in W if norm(w['w'])]
R = 'source/remotion/src/'
json.dump(toks, open(R + 'words.json', 'w'), ensure_ascii=False)
# cues: split at sentence ends / pauses, <= 84 chars, <= 6.5 s
cues, cur = [], None
for i, w in enumerate(W):
    txt = w['w'].strip()
    gap = w['s'] - cur['e'] if cur else 0
    if cur and (gap > 0.45 or len(cur['t']) + len(txt) > 80 or w['e'] - cur['s'] > 6.5 or re.search(r"[.?!]$", cur['t'])):
        cues.append(cur); cur = None
    if cur is None: cur = {'s': w['s'], 'e': w['e'], 't': txt, 'ws': [w]}
    else: cur['t'] += ' ' + txt; cur['e'] = w['e']; cur['ws'].append(w)
cues.append(cur)
# merge tiny fragments into the previous cue; repair ASR sentence breaks across cues
m = []
for c in cues:
    if m and len(c['t']) < 14 and c['s'] - m[-1]['e'] < 0.3 and len(m[-1]['t']) + len(c['t']) <= 92:
        m[-1]['t'] += ' ' + c['t']; m[-1]['e'] = c['e']; m[-1]['ws'] += c['ws']; continue
    m.append(c)
for a, b in zip(m, m[1:]):
    if a['t'].endswith('.') and re.match(r"(Ketika|Yang di SmartPLS|Sedangkan)\b", b['t']):
        a['t'] = a['t'][:-1] + ','; b['t'] = b['t'][0].lower() + b['t'][1:]
cues = m
# Single-line subtitles (owner request): split each fixed sentence cue into one-line pieces of <= MAXC chars.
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
    """Time at a fraction of the cue's spoken characters, from word timings."""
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
        # snap piece start to the nearest word start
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
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"
with open('subtitles_id.srt', 'w') as f:
    for i, c in enumerate(out, 1): f.write(f"{i}\n{ts(c['s'])} --> {ts(c['e'])}\n{c['t']}\n\n")
with open('transcript.txt', 'w') as f:
    for c in out: f.write(f"[{ts(c['s'])[3:11]}] {c['t'].replace(chr(10), ' ')}\n")
# scenes
rows = list(csv.DictReader(open('source/scenes.tsv'), delimiter='\t'))
tk = [(t['w'], t['s']) for t in toks]
tok = lambda s: [x for x in (norm(p) for p in s.replace(',', ' ').replace('.', ' ').split()) if x]
pos, starts = 0, []
for r in rows:
    a = tok(r['anchor']); n = len(a); best, bi = 0, None
    for i in range(pos, len(tk) - n + 1):
        sc = SequenceMatcher(None, a, [t for t, _ in tk[i:i + n]]).ratio()
        if sc > best: best, bi = sc, i
        if sc == 1: break
    assert best >= 0.75, (r['anchor'], best)
    pos = bi + 1; starts.append(0.0 if not starts else tk[bi][1])
sc = [{**r, 'start': round(s, 3), 'end': round(starts[i + 1] if i + 1 < len(starts) else DUR, 3)} for i, (r, s) in enumerate(zip(rows, starts))]
json.dump(sc, open('source/scenes_aligned.json', 'w'), ensure_ascii=False, indent=1)
print(len(toks), 'words,', len(out), 'cues,', len(sc), 'scenes, duration', round(DUR, 2))
