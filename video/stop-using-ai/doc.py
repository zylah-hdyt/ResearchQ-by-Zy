import json,html,base64,subprocess,sys
W=json.load(open('words.json'));L=[l.rstrip('\n') for l in open('shots.txt') if l.strip()];END=460.05
sh=[];sc=None
for l in L[1:]:
    if l.startswith('## '):sc=l[3:].split('|');continue
    r=l.split('|');sh.append(dict(zip('t f st why scene cam mot light tr met snd'.split(),[float(r[0])]+r[1:]),sc=sc))
ST={'3D':'Cinematic 3D','UI':'Realistic UI Animation','MOTION':'Editorial Motion Graphics','B-ROLL':'Documentary B-Roll'}
src=open('script.txt').read().split()
W2=[w for w in W]
for i,s in enumerate(sh):
    s['e']=sh[i+1]['t'] if i+1<len(sh) else END;s['n']=i+1
    s['vo']=' '.join(w[0] for w in W if s['t']-.05<=(w[1]+min(.12,(w[2]-w[1])/2))<s['e']-.05)
fix=[('70 ,000','70,000'),('75 %','75 percent'),(' %',' percent'),('%',' percent'),('real -world','real-world'),('AI -generated','AI-generated'),('This is not your lecture','This is NotYourLecture'),('2026 AI Index, citing','2026 AI Index, citing')]
for s in sh:
    for a,b in fix:s['vo']=s['vo'].replace(a,b)
import re
n=lambda x:re.sub(r'[^a-z0-9]','',x.lower())
allv=n(''.join(s['vo'] for s in sh));sc0=n(open('script.txt').read())
print('VO matches script:',allv==sc0,len(allv),len(sc0))
if allv!=sc0:
    import difflib
    for o in difflib.SequenceMatcher(None,sc0,allv,autojunk=False).get_opcodes():
        if o[0]!='equal':print(o[0],sc0[o[1]-15:o[2]+15],'->',allv[o[3]-15:o[4]+15])
json.dump(sh,open('storyboard.json','w'),indent=0)
tc=lambda t:f'{int(t//60)}:{t%60:04.1f}'
from collections import Counter
ct=Counter(s['st'] for s in sh);du=Counter()
for s in sh:du[s['st']]+=s['e']-s['t']
print(ct,{k:round(v/END*100) for k,v in du.items()})
e=html.escape
def shot(s):
    F=[('Concept',s['why']),('Scene',s['scene']),('Camera',s['cam']),('Movement',s['mot']),('Light',s['light']),('Transition',s['tr']),('Production',s['met']),('Sound',s['snd'])]
    return f"""<div class="sh"><div class="l"><img src="shots/fr/{s['f']}.jpg"><div class="m"><b>{s['n']:02d}</b> {tc(s['t'])} to {tc(s['e'])} <span>{s['e']-s['t']:.1f} s</span></div><div class="k">{ST[s['st']]}</div></div><div class="r"><p class="vo">{e(s['vo'])}</p><table>{''.join(f'<tr><th>{a}</th><td>{e(b)}</td></tr>' for a,b in F)}</table></div></div>"""
body='';last=None
for s in sh:
    if s['sc']!=last:
        body+=f"<h2>{e(s['sc'][0])}<small>{e(s['sc'][1])}</small></h2>";last=s['sc']
    body+=shot(s)
def lst(st):return ', '.join(f"{s['n']:02d}" for s in sh if st(s))
pr=''
for l in open('prompts.txt'):
    t,p=l.strip().split('|');s=min(sh,key=lambda s:abs(s['t']-float(t)));pr+=f"<div class='pr'><img src='shots/fr/{s['f']}.jpg'><div><b>Shot {s['n']:02d}</b><p>{e(p)}</p></div></div>"
T=open('front.html').read()
for k,v in dict(SHOTS=body,PROMPTS=pr,N=str(len(sh)),N3=str(ct['3D']),NU=str(ct['UI']),NM=str(ct['MOTION']),NB=str(ct['B-ROLL']),L3=lst(lambda s:s['st']=='3D'),LU=lst(lambda s:s['st']=='UI'),LM=lst(lambda s:s['st']=='MOTION'),LB=lst(lambda s:s['st']=='B-ROLL'),**{'P'+k[0]:f'{du[k]/END*100:.0f}' for k in du}).items():T=T.replace('{{'+k+'}}',v)
open('blueprint.html','w').write(T)
