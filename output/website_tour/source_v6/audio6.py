import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;END=53.0;rng=np.random.default_rng(5)
PK='../ResearchQ_Studio_Pack/assets/sfx/'
def ld(n):
    x,sr=sf.read(PK+n+'.wav');x=x.mean(1) if x.ndim>1 else x;return x/np.abs(x).max()
SND={k:ld(v) for k,v in dict(spark='s00',ding='s02',clk='s03',pop='s04',tap='s07',rise='s06',swoosh='s13',hit='s14',boom='s01').items()}
def fit(x,rate=1.,trim=None):
    n=int(len(x)/rate);y=np.interp(np.arange(n)*rate,np.arange(len(x)),x)
    if trim:m=int(trim*SR);y=y[:m];y[-int(.02*SR):]*=np.linspace(1,0,int(.02*SR))
    return y
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def whoosh(d=.6,lo=400,hi=5000):
    n=int(d*SR);t=np.arange(n)/SR;x=rng.standard_normal(n);f=np.geomspace(lo,hi,8);out=np.zeros(n)
    for i in range(len(f)-1):
        c=np.exp(-((t/d-(i+.5)/(len(f)-1))**2)/.03);out+=bp(x,f[i],f[i+1])*c
    return out*np.sin(np.pi*np.clip(t/d,0,1))**2
N=int(END*SR)+SR;S=np.zeros((N,2))
def put(x,at,db,pan=0.):
    g=10**(db/20);i=int(at*SR);x=x[:max(0,N-i)];l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4)
    S[i:i+len(x),0]+=x*g*l*1.41;S[i:i+len(x),1]+=x*g*r*1.41
w=lambda d:whoosh(d)/np.abs(whoosh(d)).max()
# camera moves (world)
for a,b in [(3.3,3.85),(9.0,9.42),(11.0,11.35),(12.72,13.07),(14.52,14.9),(17.32,17.86)]:
    put(w(b-a+.25),a-.08,-20);put(fit(SND['swoosh'],1.3,.3),a,-26)
# web: portal reveal + whip transitions
put(fit(SND['rise'],.9),23.6,-25);put(w(1.0),24.95,-21)
for k,a in enumerate([27.9,30.0,31.65,33.35,35.1,36.5,38.15,39.7,41.1]):put(w(.62),a-.3,-21,.35 if k%2 else -.35);put(fit(SND['swoosh'],1.4,.25),a-.12,-28)
put(w(.9),45.2,-20);put(fit(SND['boom'],1.4,.4),45.55,-20);put(fit(SND['spark']),45.7,-25)
put(w(.6),48.95,-26)
# pops (vary rate, alternate pan)
pops=[(0.15,1.0,0),(2.0,1.08,-.4),(2.3,.95,.4),(2.62,1.12,.4),(2.9,.9,-.4),(5.06,1.0,-.2),(6.38,1.06,-.2),(9.45,1.0,0),(9.8,1.15,.4),(11.35,1.04,0),(11.7,1.18,.4),(13.1,.96,0),(13.45,1.12,.4),(14.95,1.02,0),(15.3,1.16,.4)]
for i in range(8):a=17.9+i*.12+(2.6 if i>=4 else 0);pops.append((a,.9+.04*i,-.5+i*.14))
pops+= [(3.95,.85,.4),(17.95,.9,0),(43.95,1.1,.4),(49.75,.95,.4)]
for a0 in [2.66,7.88]:put(fit(SND['boom'],1.5,.35),a0,-21)
put(w(.7),48.85,-22);put(fit(SND['rise'],1.2),49.05,-27)
put(fit(SND['clk']),50.95,-18,.1);put(fit(SND['pop'],.9),50.97,-22,.1);put(fit(SND['ding'],1.12),51.05,-21,.1)
for a,r,p in pops:put(fit(SND['pop'],r),a,-24,p)
# success / emphasis
put(fit(SND['ding'],1.0),7.88,-22);put(fit(SND['ding'],1.12),16.5,-23);put(fit(SND['ding'],1.24),44.22,-22)
put(fit(SND['spark']),23.96,-26);put(fit(SND['clk']),36.85,-22,.3);put(fit(SND['clk']),38.84,-21,.3);put(fit(SND['clk']),39.78,-21,.3)
for k in range(8):put(fit(SND['tap'],1.1+k*.05,.07),28.84+k*.095,-27)
ir=rng.standard_normal(int(.7*SR))*np.exp(-np.arange(int(.7*SR))/SR/.18);ir=lp(ir,6000);ir/=np.abs(ir).sum()**.5*8
for c in range(2):S[:,c]=S[:,c]+fftconvolve(S[:,c],ir)[:N]*.5
sf.write('work/sfx6.wav',S.astype('float32'),SR)
print('peak',np.abs(S).max())
