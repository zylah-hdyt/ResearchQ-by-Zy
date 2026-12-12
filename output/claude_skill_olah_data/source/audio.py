"""Soft SFX only (no boom/hit/spark/riser/noise swells). events from work/events.json"""
import numpy as np, soundfile as sf, json
R='../../ResearchQ_Studio_Pack/assets/sfx'; SR=48000
E=json.load(open('work/events.json')); END=E['END']
OUT=np.zeros((int((END+1)*SR),2)); N_=len(OUT); rs=np.random.default_rng(7)
def load(p):
    x,sr=sf.read(p,dtype='float64'); x=x.mean(1) if x.ndim>1 else x
    if sr!=SR: n=int(len(x)*SR/sr); x=np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x)
    return x
def fit(x,rate=1.0,trim=None):
    if trim: x=x[:int(trim*SR)]
    if rate!=1.0: n=int(len(x)/rate); x=np.interp(np.linspace(0,len(x)-1,n),np.arange(len(x)),x)
    f=int(.006*SR); w=np.ones(len(x)); w[:f]=np.linspace(0,1,f); w[-f:]=np.linspace(1,0,f); return x*w
def put(t,y,g,pan=0.):
    y=y/(np.abs(y).max()+1e-9)*10**(g/20); i=int(max(0,t)*SR); j=min(N_,i+len(y)); y=y[:j-i]
    OUT[i:j,0]+=y*np.sqrt((1-pan)/2)*1.414; OUT[i:j,1]+=y*np.sqrt((1+pan)/2)*1.414
K={n:load(f'{R}/s{i:02d}.wav') for i,n in [(2,'ding'),(3,'clk1'),(4,'pop1'),(5,'clk2'),(7,'tap'),(10,'typing'),(11,'clk3'),(12,'blips'),(13,'swoosh')]}
for k,t in E['ev']:
    p=rs.uniform(-.3,.3)
    if k=='swoosh': put(t-.1,fit(K['swoosh'],rate=rs.uniform(1.05,1.3),trim=.42),-25,p)
    elif k=='pop': put(t,fit(K['pop1'],rate=rs.uniform(.92,1.12)),-26,p)
    elif k=='popbig': put(t,fit(K['pop1'],rate=.85),-24)
    elif k=='click': put(t,fit(K['clk2'],rate=1.05),-27,p)
    elif k=='tap': put(t,fit(K['tap'],rate=1.15),-27,p)
    elif k.startswith('card'): i=int(k[-1]); put(t,fit(K['pop1'],rate=[.94,1.05,1.16][i]),-25,[-.3,0,.3][i])
    elif k=='blips': put(t,fit(K['blips'],rate=1.1),-31,p)
    elif k=='fly': put(t,fit(K['swoosh'],rate=1.5,trim=.32),-27,p)
    elif k=='scratch': put(t,fit(K['swoosh'],rate=1.9,trim=.2),-29,.2)
    elif k=='typing': put(t,fit(K['typing'],trim=1.1),-31)
    elif k=='ding': put(t,fit(K['ding']),-26)
    elif k=='ding2': put(t,fit(K['ding'],rate=1.2),-27,p)
sf.write('work/sfx.wav',OUT,SR,subtype='FLOAT'); print('END',round(END,2),'peak %.1f dB'%(20*np.log10(np.abs(OUT).max())),'events',len(E['ev']))
