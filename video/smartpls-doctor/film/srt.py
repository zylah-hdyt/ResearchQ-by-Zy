"""words.js -> SRT, max two lines, breaks at punctuation or before dan/hingga/untuk."""
import json,os,sys
w=json.loads(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'words.js')).read()[10:-1]);c=[];cur=[]
for i,(a,b,_) in enumerate(w):
    cur.append((a,b)); nx=w[i+1][1] if i+1<len(w) else 64.0; t=' '.join(x[0] for x in cur)
    if a[-1] in '.?' or (a[-1]==',' and len(t)>30) or (len(t)>50 and w[i+1][0] in('dan','hingga','untuk')): c.append((cur[0][1],min(nx-.05,b+1.2),t)); cur=[]
def wrap(t):
    if len(t)<=42: return t
    k=min((i for i,ch in enumerate(t) if ch==' '),key=lambda i:abs(i-len(t)/2)); return t[:k]+'\n'+t[k+1:]
f=lambda s:'%02d:%02d:%02d,%03d'%(s//3600,s%3600//60,s%60,round(s%1*1000)%1000)
open(sys.argv[1],'w').write('\n'.join(f'{i+1}\n{f(a)} --> {f(b)}\n{wrap(t)}\n' for i,(a,b,t) in enumerate(c))); print(len(c),max(len(x) for a in c for x in wrap(a[2]).split('\n')))
