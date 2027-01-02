"""python3 -I words.py whisper.json : naskah.md + whisper times -> film/words.js (script spelling, spoken times)"""
import json,re,sys,os,difflib
H=os.path.dirname(os.path.abspath(__file__)); d=json.load(open(sys.argv[1])); d=d if isinstance(d,list) else d['words']
W=[]
for x in d:
    t=x['w'].strip()
    if W and (t[0]=='.' and t[1:2].isdigit() or t[0]=='-'): W[-1][0]+=t; W[-1][2]=x['end']
    else: W.append([t,x['start'],x['end']])
v=open(H+'/naskah.md').read().split('## VO')[1].split('## Sumber')[0]; v=re.sub(r'^###.*$','',v,flags=re.M).split()
n=lambda s:re.sub(r'[^a-z0-9]','',s.lower().replace('klot','claude').replace('klod','claude').replace('cloud','claude').replace('entropic','anthropic').replace('anthropik','anthropic').replace('koding','coding').replace('noding','ngoding'))
a,b=[n(x) for x in v],[n(x[0]) for x in W]; out=[None]*len(v)
for tag,i,j,k,l in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
    if j==i: 
        if tag=='insert': print('VO only:',' '.join(x[0] for x in W[k:l]),W[k][1])
        continue
    if l==k: print('SCRIPT only:',' '.join(v[i:j])); s=W[k-1][2]; e=s+.05
    else: s,e=W[k][1],W[l-1][2]
    if j-i==l-k:
        for m in range(j-i): out[i+m]=[v[i+m],W[k+m][1],W[k+m][2]]
    else:
        L=[len(x)+1 for x in v[i:j]]; c=0
        for m in range(j-i): out[i+m]=[v[i+m],s+(e-s)*c/sum(L),s+(e-s)*(c+L[m])/sum(L)]; c+=L[m]
open(H+'/film/words.js','w').write('window.WD='+json.dumps([[x[0],round(x[1],2),round(x[2],2)] for x in out],ensure_ascii=False)+';')
print(len(v),len(W))
