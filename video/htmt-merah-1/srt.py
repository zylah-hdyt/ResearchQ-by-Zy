"""words.json (whisper) -> SRT terpisah per kalimat, nama dibetulkan. python3 -I srt.py <out.srt>"""
import json, re, sys, pathlib
H = pathlib.Path(__file__).parent
FIX = {'akon': 'akun', 'cloud.': 'Claude.', 'Cloud': 'Claude', 'Hansler': 'Henseler', 'fornal': 'Fornell-', 'larker,': 'Larcker,', 'Ringel': 'Ringle',
       'Rasuli': 'Rasoolimanesh', 'Manesh': '', 'antarvariable': 'antarvariabel', 'menunjukan': 'menunjukkan', 'AV': 'AVE', 'kesih': 'ke', 'apa?': 'siapa?',
       'ibuknya?': 'ebook-nya?', 'Smart': 'SmartPLS', 'PLS': '', 'Doctor.': 'Doctor.', 'Profesional?': 'profesional?', 'Comment': 'Komen', 'keburu?': 'keburu.',
       'teoritis': 'teoretis', ',90.': ',90.', 'cross': 'cross-', 'loading,': 'loading,'}
w = json.load(open(H / 'words.json')); out, cur = [], []
for s, a, b in w:
    cur.append((FIX.get(s, s), a, b))
    if s[-1] in '.?!' or (s[-1] == ',' and b - cur[0][1] > 2.4):
        out.append(cur); cur = []
if cur: out.append(cur)
ts = lambda s: f'{int(s // 3600):02d}:{int(s % 3600 // 60):02d}:{int(s % 60):02d},{int(round(s % 1 * 1000)):03d}'
txt = lambda c: re.sub(r'\s+', ' ', re.sub(r'(\w)- (\w)', r'\1-\2', ' '.join(x for x, _, _ in c if x))).replace(' ,', ',').replace(' -nya', '-nya').replace(' -benar', '-benar').replace('0 ,90', '0,90').strip()
open(sys.argv[1], 'w').write(''.join(f'{i}\n{ts(c[0][1])} --> {ts(c[-1][2])}\n{txt(c)}\n\n' for i, c in enumerate(out, 1)))
