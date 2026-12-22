#!/usr/bin/env python3
"""English captions from script-en.md (exact wording) aligned to the whisper word times -> out .srt"""
import json,re,sys,os,difflib
H=os.path.dirname(os.path.abspath(__file__))
md=open(H+'/../script-en.md').read(); body=md[md.index('## 1.'):md.index('## Notes')]
txt=' '.join(l for l in body.split('\n') if l and not l.startswith('#'))
rep=[('57.6 percent','57.6%'),('52.1 percent','52.1%'),('44.1 percent','44.1%'),('128 thousand','128,000')]
for a,b in rep: txt=txt.replace(a,b)
txt=re.sub(r'(\d+) percent',r'\1%',txt)
sw=txt.split(); norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower())
W=json.load(open(H+'/../vo/words.json'))
# character-level alignment is robust to split numbers and compounds
A=''.join(norm(x) for x in sw); own=[i for i,x in enumerate(sw) for _ in norm(x)]
B=''.join(norm(x[0]) for x in W); bw=[i for i,x in enumerate(W) for _ in norm(x[0])]
st=[None]*len(sw); en=[None]*len(sw)
for a,b,n in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
    for k in range(n):
        i=own[a+k]; w=W[bw[b+k]]
        st[i]=w[1] if st[i] is None else min(st[i],w[1]); en[i]=w[2] if en[i] is None else max(en[i],w[2])
miss=[sw[i] for i in range(len(sw)) if st[i] is None]
for i in range(len(sw)):
    if st[i] is None: st[i]=en[i-1] if i else 0
    if en[i] is None: en[i]=st[i]+.2
C=[];cur=[]
for i,x in enumerate(sw):
    cur.append(i); s=' '.join(sw[k] for k in cur); nx=sw[i+1] if i+1<len(sw) else ''
    end=bool(re.search(r'[.?!]$',x)); com=bool(re.search(r'[,:]$',x))
    if end or (com and len(s)>42) or len(s)+len(nx)+1>76: C.append(cur);cur=[]
if cur:C.append(cur)
# avoid orphan cues
i=1
while i<len(C):
    a=' '.join(sw[k] for k in C[i-1]+C[i])
    if len(C[i])<=2 and len(a)<=84 and not re.search(r'[.?!]$',sw[C[i-1][-1]]): C[i-1]+=C.pop(i)
    else:i+=1
f=lambda t:'%02d:%02d:%02d,%03d'%(t//3600,t%3600//60,t%60,round(t%1*1000)%1000)
def two(s):
    if len(s)<=42:return s
    b=min((abs(m.start()-len(s)/2),m.start()) for m in re.finditer(' ',s))[1];return s[:b]+'\n'+s[b+1:]
out=[]
for n,c in enumerate(C):
    a=st[c[0]];b=en[c[-1]]+.25
    if n+1<len(C): b=min(max(b,a+1.0),st[C[n+1][0]]-.02)
    out.append(f"{n+1}\n{f(a)} --> {f(b)}\n{two(' '.join(sw[k] for k in c))}\n")
open(sys.argv[1],'w').write('\n'.join(out)); print(len(C),'cues; unmatched words:',miss[:12])
