#!/usr/bin/env python3
"""python3 -I video/gh-repos/encaps.py : en.js (+ words.json for sentence ends) -> encaps.js (window.ENC kinetic chunks)."""
import json, os, re
D = os.path.dirname(os.path.abspath(__file__)); TOTAL = 89.64
EN = json.loads(re.sub(r'^\s*//.*$', '', open(os.path.join(D, 'en.js')).read(), flags=re.M).split('=', 1)[1].strip().rstrip(';'))
W = json.load(open(os.path.join(D, 'words.json')))
KEY = {'github', 'free', 'research', 'stars', 'thousands', 'save', 'whisper', 'minerU'.lower(), 'logseq', 'scientific', 'skills', 'easy', 'claude', 'google', 'install',
       'follow', 'researchq', 'text', 'tables', 'formulas', 'mess', 'theory', 'guessing', 'direction', 'science', 'connect', 'journals', 'transcribing', 'indonesian', 'example', 'four'}
STOP = {'the', 'and', 'for', 'you', 'your', 'this', 'that', 'with', 'from', 'into', 'out', 'are', 'its', 'how', 'what', 'when', 'where', 'each', 'other', 'every', 'which'}
toks = []
for i, (t0, txt) in enumerate(EN):
    nxt = EN[i + 1][0] if i + 1 < len(EN) else TOTAL
    ends = [w['end'] for w in W if t0 - .05 <= w['start'] < nxt - .02]
    end = min(max(ends) if ends else t0 + 1.5, nxt - .05); end = max(end, t0 + .5)
    ws = []
    for p in txt.split():
        m = re.match(r'^(.*)@([\d.]+)$', p); ws.append([m.group(1), float(m.group(2))] if m else [p, None])
    if ws[0][1] is None: ws[0][1] = t0
    wt = lambda w: len(re.sub(r'\W', '', w)) + (2 if re.search(r'[.,?:]$', w) else 0) + 1
    anc = [j for j, w in enumerate(ws) if w[1] is not None] + [len(ws)]
    for a, b in zip(anc, anc[1:]):
        tb = ws[b][1] if b < len(ws) else end; ta = ws[a][1]; cum = [0]
        for j in range(a, b): cum.append(cum[-1] + wt(ws[j][0]))
        for j in range(a + 1, b): ws[j][1] = ta + (cum[j - a] / cum[-1]) * (tb - ta)
    toks.append(ws)
FN = {'the','a','an','of','in','to','for','and','or','on','it','is','you','your','so','no','with','from','into','as','by','at','then','its','how','do','what\'s','which','when','and','too','up','out','this','that','are','where','each','through','go'}
fn = lambda w: re.sub(r'[^\w\']', '', w).lower() in FN
chunks = []
for ws in toks:
    cur = []
    for w, t in ws:
        cur.append([w, round(t, 2)])
        punct = re.search(r'[.,?:!]$', w)
        if punct or len(cur) >= 3 or sum(len(x[0]) for x in cur) >= 22:
            carry = []
            while not punct and len(cur) > 1 and fn(cur[-1][0]): carry.insert(0, cur.pop())
            chunks.append(cur); cur = carry
    if cur: chunks.append(cur)
out = []
for i, c in enumerate(chunks):
    words = [x[0] for x in c]
    key = -1
    for j, w in enumerate(words):
        if re.sub(r'[^\w]', '', w).lower() in KEY: key = j; break
    if key < 0:
        L = [(len(re.sub(r'\W', '', w)), j) for j, w in enumerate(words) if re.sub(r'\W', '', w).lower() not in STOP and len(re.sub(r'\W', '', w)) >= 5]
        if L: key = max(L)[1]
    last = c[-1][1]; nt = chunks[i + 1][0][1] if i + 1 < len(chunks) else 1e9
    exit_ = nt - last > .9; t1 = last + .9 if exit_ else nt
    out.append({'i': i, 't0': c[0][1], 't1': round(min(t1, TOTAL + 1), 2), 'exit': 1 if exit_ else 0, 'k': key, 'w': c})
open(os.path.join(D, 'encaps.js'), 'w').write('window.ENC=' + json.dumps(out, ensure_ascii=False) + ';\n')
print(len(out), 'chunks'); [print(f"{c['t0']:6.2f} {' '.join(w[0] for w in c['w'])}  [{c['w'][c['k']][0] if c['k']>=0 else ''}]") for c in out[:60]]
