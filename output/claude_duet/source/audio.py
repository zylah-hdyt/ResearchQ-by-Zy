import numpy as np, soundfile as sf
R='../ResearchQ_Studio_Pack/assets/sfx'; SR=48000; END=55.0
OUT=np.zeros((int((END+.5)*SR),2)); N_=len(OUT); rs=np.random.default_rng(11)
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
NAMES=['spark','boom','ding','clk1','pop1','clk2','rise','tap','blipT',None,'typing','clk3','blips','swoosh','hit']
K={n:load(f'{R}/s{i:02d}.wav') for i,n in enumerate(NAMES) if n}
sw=lambda t,r=1.2,g=-22,p=0: put(t-.12,fit(K['swoosh'],rate=r,trim=.45),g,p)
pop=lambda t,r=1.0,g=-24,p=0: put(t,fit(K['pop1'],rate=r),g,p)
ding=lambda t,r=1.0,g=-25,p=0: put(t,fit(K['ding'],rate=r),g,p)
tap=lambda t,r=1.2,g=-25,p=0: put(t,fit(K['tap'],rate=r),g,p)
click=lambda t,g=-23,p=0: put(t,fit(K['clk1']),g,p)
typing=lambda t,d,g=-29: put(t,fit(K['typing'],trim=d),g)
# S1 hook
pop(.08,.8,-20); put(.12,fit(K['spark'],rate=1.3,trim=.5),-31)
pop(1.84,1.25,-24,.3)
sw(2.5,1.5,-27); pop(2.52,.95,-26,-.3); pop(2.6,1.05,-26,.3)
tap(3.02,1.1,-26,-.3); tap(3.8,1.25,-26,0)
# S2 chat (morph)
sw(5.05,1.1,-22)
for i,(tt,s) in enumerate([(5.42,0),(6.58,1),(7.42,0),(7.98,1),(8.62,0),(9.02,1)]): pop(tt,[1.1,.95][s]+i*.02,-26,[.35,-.35][s])
for i,tt in enumerate([7.46,7.98,8.66]): click(tt+.02,-27,-.2+.2*i)
typing(9.22,.4,-30); put(10.12,fit(K['clk2'],rate=.85),-24)
# S3 code (whip)
sw(11.45,1.3,-21,-.3); put(11.6,fit(K['clk3'],trim=.2),-27)
for i in range(7): put(12.4+i*.09,fit(K['clk3'],rate=1.3,trim=.06),-33,-.4)
for i,tt in enumerate([14.8,15.12,15.45]): tap(tt,1.0+.12*i,-26,.2)
typing(16.4,.5,-28); pop(17.6,1.0,-25); pop(17.9,1.2,-28,.3)
# S4 duet (glitch)
put(20.1,fit(K['blipT'],rate=1.4,trim=.25),-28); put(20.22,fit(K['blips'],rate=1.3,trim=.3),-30)
sw(20.35,.95,-22,.3); pop(21.0,.8,-25)
pop(23.0,1.1,-26)
for i,tt in enumerate([25.34,25.98,26.6]): ding(tt,1.0+.12*i,-27,[-.3,.3,-.3][i])
put(27.7,fit(K['clk3'],trim=.2),-27)
# S5 morning (swipe)
sw(28.75,1.15,-22,.3)
for i in range(14): u=i/13; put(28.9+ (1-(1-u)**2)*0.95,fit(K['clk3'],rate=1.4,trim=.05),-32,0)
ding(29.95,.9,-26); pop(30.0,.95,-25)
for i,tt in enumerate([30.83,31.35,31.93]): ding(tt,1.12+.12*i,-27,.2)
# S6 tasks (whip vertical)
sw(32.75,1.4,-22)
for i,tt in enumerate([33.3,34.05,35.0,35.9]): ding(tt,1.0+.1*i,-27,-.2+.13*i)
pop(33.85,1.0,-28,-.4); pop(35.1,1.1,-28,.4); click(36.47,-24)
# S7 laptop (zoom)
sw(37.4,1.0,-21); put(37.6,fit(K['clk2'],rate=.9),-28,.3)
sw(38.35,1.7,-25,.3); ding(38.95,1.3,-28)
typing(39.75,1.9,-31); pop(40.05,1.0,-27); pop(41.5,1.15,-26)
# S8 permission (diag)
sw(42.35,1.25,-22,-.3)
pop(43.2,1.0,-25,-.3); click(43.62,-25,-.3); pop(43.98,1.1,-25,.3); click(44.38,-25,.3)
sw(44.55,1.6,-29); click(45.38,-21); ding(45.7,1.2,-25)
# S9 plans (whip)
sw(46.35,1.25,-21,.3)
for i,tt in enumerate([47.42,47.78,48.22,48.66]): pop(tt,.85+.1*i,-24,-.3+.2*i)
for i in range(4): put(49.0+i*.07,fit(K['clk3'],rate=1.2,trim=.06),-31)
tap(49.4,1.0,-27)
# S10 CTA (zoomout)
sw(50.85,.95,-22)
for i in range(3): pop(50.92+i*.1,.95+.08*i,-26,[-.3,0,.3][i])
put(52.15,fit(K['pop1'],rate=.8),-22); put(52.18,fit(K['spark'],rate=1.3,trim=.5),-31)
pop(52.55,1.3,-27,.3); pop(53.0,1.05,-26,-.3); ding(53.6,1.0,-28)
sf.write('work/sfx.wav',OUT,SR,subtype='FLOAT'); print('peak %.1f dB'%(20*np.log10(np.abs(OUT).max())))
