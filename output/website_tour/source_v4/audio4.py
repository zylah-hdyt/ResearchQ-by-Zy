import numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
SR=48000;END=53.0;rng=np.random.default_rng(3)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def env(n,a,r):t=np.arange(n)/SR;e=np.minimum(1,t/max(a,1e-4));return e*np.exp(-np.maximum(0,t-a)/r)
def whoosh(d=.9,lo=500,hi=6000,amp=1.):
    n=int(d*SR);t=np.arange(n)/SR;x=rng.standard_normal(n)
    f=np.geomspace(lo,hi,8);out=np.zeros(n)
    w=np.sin(np.pi*np.clip(t/d,0,1))**2
    for i in range(len(f)-1):  # moving band: crossfade bands over time
        seg=bp(x,f[i],f[i+1]);c=np.exp(-((t/d-(i+.5)/(len(f)-1))**2)/.03);out+=seg*c
    return out*w*amp
def riser(d=2.6):
    n=int(d*SR);t=np.arange(n)/SR;x=rng.standard_normal(n);out=np.zeros(n)
    for k,(lo,hi) in enumerate([(300,900),(900,2500),(2500,7000)]):
        out+=bp(x,lo,hi)*np.clip((t/d)*3-k,0,1)
    return out*(t/d)**2.2*np.sin(np.pi*np.clip(t/d,0,1)*.5+0)
def impact(amp=1.):
    n=int(2.2*SR);t=np.arange(n)/SR;f=48*np.exp(-t*1.2)+34
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.03,.55)
    nz=lp(rng.standard_normal(n),900)*env(n,.01,.18)*.25
    return (s+nz)*amp
def shimmer(d=2.4,base=1318.5):
    n=int(d*SR);t=np.arange(n)/SR;out=np.zeros(n)
    for k,fr in enumerate([base,base*1.5,base*2,base*2.997]):
        out+=np.sin(2*np.pi*fr*t+k)*env(n,.08+.03*k,.7-.1*k)/(1+k*.6)
    return out*(1+.3*np.sin(2*np.pi*5*t))
def tick(f=2400,amp=1.):
    n=int(.06*SR);t=np.arange(n)/SR
    return (np.sin(2*np.pi*f*t)*np.exp(-t/.012)+.4*bp(rng.standard_normal(n),3000,9000)*np.exp(-t/.004))*amp
N=int(END*SR)+SR;S=np.zeros(N)
def put(x,at,g):i=int(at*SR);S[i:i+len(x)]+=x[:max(0,N-i)]*g
for at in [27.9,30.0,31.65,33.35,35.1,36.5,38.15,39.7,41.1]:
    put(whoosh(.5,700,5000),at-.12,.38)
for at,d,g in [(3.55,.6,.5),(8.95,.6,.55),(10.95,.5,.45),(12.7,.5,.45),(14.55,.5,.45),(17.45,.7,.45)]:
    put(whoosh(d,600,5500),at,g)
put(whoosh(.9),45.45,.6);put(whoosh(.8),48.95,.5)
put(riser(1.9),23.6,.4);put(impact(.7),25.55,.8);put(shimmer(2.6,1174.7),25.65,.15)
put(shimmer(3.0,1318.5),45.7,.18);put(shimmer(2.4,1568),49.25,.14)
def pop(f=900,amp=1.):
    n=int(.12*SR);t=np.arange(n)/SR;fr=f*(1+1.2*np.exp(-t/.02))
    return np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-t/.035)*amp
for at,f,g in [(0.3,1100,.3),(2.25,900,.3),(2.55,1000,.3),(2.85,1100,.3),(3.1,1200,.3),(5.12,800,.5),(6.44,950,.5),(7.88,1100,.5),(9.5,900,.35),(11.3,1000,.35),(13.05,1100,.35),(14.9,1200,.35),(17.75,900,.3)]:
    put(pop(f),at,g)
for i in range(10): put(pop(1400+i*40),4.0+i*.09,.12)
for at,f,g in [(10.24,2200,.35),(13.3,2000,.25),(16.5,2600,.4),(23.96,2400,.35),(28.84,2600,.5),(36.7,2400,.35),(38.84,2300,.45),(39.78,2600,.45),(50.3,2800,.35)]:
    put(tick(f),at,g)
# short room reverb
ir=rng.standard_normal(int(.9*SR))*np.exp(-np.arange(int(.9*SR))/SR/.25);ir=lp(ir,6000);ir/=np.abs(ir).sum()**.5*8
S=S+fftconvolve(S,ir)[:N]*.6
sf.write('work/sfx4.wav',S.astype('float32'),SR)
