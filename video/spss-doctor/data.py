"""Contoh data (sintetis) untuk layar SPSS di video: semua angka di layar dihitung dari sini, tidak ditulis tangan."""
import numpy as np, pandas as pd, json
from scipy import stats
def make(seed):
    r=np.random.default_rng(seed); n=60
    f=r.normal(size=n); g=.55*f+r.normal(size=n)*.8; h=.45*f+.45*g+r.normal(size=n)*.75
    lk=lambda z:np.clip(np.round(3.5+.95*z),1,5).astype(int)
    d={}
    for i,(l,s) in enumerate([(.62,.85),(.6,.85),(.58,.9),(-.25,1.),(.6,.9)]): d[f'X1_{i+1}']=lk(l*f+s*r.normal(size=n))
    for i in range(4): d[f'M_{i+1}']=lk(.75*g+.65*r.normal(size=n))
    for i in range(4): d[f'Y_{i+1}']=lk(.75*h+.65*r.normal(size=n))
    return pd.DataFrame(d)
def alpha(d): k=d.shape[1]; return k/(k-1)*(1-d.var(ddof=1).sum()/d.sum(axis=1).var(ddof=1))
X=[f'X1_{i}' for i in range(1,6)]
for seed in range(4000):
    d=make(seed); a=alpha(d[X]); b=alpha(d[[c for c in X if c!='X1_4']])
    R=d.copy(); 
    if .50<a<.62 and .71<b<.80: break
tot=d[X].sum(axis=1)
items=[dict(n=c,mean=(tot-d[c]).mean(),var=(tot-d[c]).var(ddof=1),r=np.corrcoef(d[c],tot-d[c])[0,1],ad=alpha(d[[k for k in X if k!=c]])) for c in X]
x=d[[c for c in X if c!='X1_4']].sum(axis=1); m=d[[f'M_{i}' for i in range(1,5)]].sum(axis=1); y=d[[f'Y_{i}' for i in range(1,5)]].sum(axis=1)
A=np.column_stack([np.ones(60),x,m]); be,*_=np.linalg.lstsq(A,y,rcond=None); res=y-A@be; s2=(res**2).sum()/57; se=np.sqrt(np.diag(s2*np.linalg.inv(A.T@A))); t=be/se; p=2*stats.t.sf(abs(t),57)
R2=1-(res**2).sum()/((y-y.mean())**2).sum(); beta=[be[1]*x.std()/y.std(),be[2]*m.std()/y.std()]
tc=lambda df:stats.t.ppf(.975,df); rc=lambda df:tc(df)/np.sqrt(df+tc(df)**2)
vif=1/(1-np.corrcoef(x,m)[0,1]**2)
o=dict(seed=seed,n=60,alpha=a,alpha_del=b,items=items,coef=[dict(b=v,se=s,t=q,p=w) for v,s,q,w in zip(be,se,t,p)],beta=beta,R=R2**.5,R2=R2,vif=vif,r58=rc(58),t57=tc(57),
 corr=pd.DataFrame(dict(X1=x,M=m,Y=y)).corr().values.tolist(),corrp=[stats.pearsonr(x,m)[1],stats.pearsonr(x,y)[1],stats.pearsonr(m,y)[1]],
 zres=(res/np.sqrt(s2)).tolist(),zpre=((A@be-(A@be).mean())/(A@be).std(ddof=1)).tolist(),sw=stats.shapiro(res).pvalue,x=x.tolist(),y=y.tolist(),rows=d.values.tolist(),cols=list(d.columns))
o=json.loads(json.dumps(o,default=float)); open('film/data.js','w').write('window.DT='+json.dumps(o)+';')
d.to_csv('contoh.csv',index=False)
import pyreadstat
L={1:'Sangat Tidak Setuju',2:'Tidak Setuju',3:'Netral',4:'Setuju',5:'Sangat Setuju'}
d['X1_4_R']=6-d['X1_4']; pyreadstat.write_sav(d,'/tmp/claude-0/s/645594389497/scratchpad/contoh.sav',variable_value_labels={c:L for c in d.columns},variable_measure={c:'ordinal' for c in d.columns})
print({k:v for k,v in o.items() if k not in('zres','zpre','x','y','rows')}); print('alpha if reversed',alpha(d[['X1_1','X1_2','X1_3','X1_4_R','X1_5']]))
import json as _j
q=_j.loads(open('film/data.js').read()[10:-1]); q['rt']=[[d,rc(d)] for d in range(55,62)]; q['tt']=[[d,tc(d)] for d in range(54,61)]
open('film/data.js','w').write('window.DT='+_j.dumps(q)+';')
