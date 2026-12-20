#!/usr/bin/env python3
"""python3 -I video/gh-repos/caps.py : words.json (faster-whisper --lang id) -> caps.js (window.CAPS phrase groups).
Fixes whisper spellings for on-screen text only; the VO itself is untouched."""
import json, os, re
D = os.path.dirname(os.path.abspath(__file__)); W = json.load(open(os.path.join(D, 'words.json')))
FIX = {'reset': 'riset', 'FGT': 'FGD', 'locksec.': 'Logseq.', 'BAP2,': 'BAB 2,', 'cloud': 'Claude', 'Jurnal': 'jurnal', 'Bahas': 'Bahasa',
       'whisper.': 'Whisper.', 'transcript': 'transkrip', 'starnya': 'star-nya', 'kemana.': 'ke mana.', 'scientific': 'Scientific', 'agent': 'Agent', 'skills.': 'Skills.'}
KEY = {'GitHub', 'gratis', 'riset', 'puluhan', 'ribu', 'Save', 'Whisper', 'teks', 'FGD', 'Indonesia', 'manual', 'MinerU', 'PDF', 'berantakan', 'rapi',
       'tabel', 'rumusnya', 'AI', 'Scientific', 'Agent', 'Skills', 'ilmiah', 'terarah', 'Logseq', 'nyambung', 'BAB', '2', 'teori', 'Google', 'Claude',
       'code', 'Code', 'chat', 'installkan', 'Gampang', 'contoh', 'case-nya', 'panduan', 'Follow', 'ResearchQ', 'link', 'Paste', 'install'}
tok = []
i = 0
while i < len(W):
    w, s, e = W[i]['w'].strip(), W[i]['start'], W[i]['end']
    if w in ('minor', 'Minor') and i + 1 < len(W) and W[i + 1]['w'].strip().rstrip('.') == 'U':
        p = W[i + 1]['w'].strip()[1:]; tok.append(['MinerU' + p, s, W[i + 1]['end']]); i += 2; continue
    if w.startswith('-') and tok: tok[-1][0] += w; tok[-1][2] = e; i += 1; continue
    if w == 'AI' and tok and tok[-1][0] == 'AI': i += 1; continue
    if w == 'saling' and i + 1 < len(W) and W[i + 1]['w'].strip() == 'link': w = 'salin'
    tok.append([FIX.get(w, w), s, e]); i += 1
for t in tok:
    if t[0] == 'code,': t[0] = 'Code,'
S, cur = [], []
for t in tok:
    cur.append(t)
    if re.search(r'[.,?]$', t[0]): S.append(cur); cur = []
if cur: S.append(cur)
G = []
for c in S:
    n = -(-len(c) // 5); k = -(-len(c) // n)
    G += [c[j:j + k] for j in range(0, len(c), k)]
out = [[[w, round(s, 2), 1 if re.sub(r'[^\w\-]', '', w.split('-')[0]) in KEY or re.sub(r'[^\w\-]', '', w) in KEY else 0] for w, s, e in g] + [round(g[-1][2], 2)] for g in G]
open(os.path.join(D, 'caps.js'), 'w').write('window.CAPS=' + json.dumps(out, ensure_ascii=False) + ';\n')
print(len(out), 'groups'); [print(' '.join(x[0] for x in g[:-1])) for g in out]
