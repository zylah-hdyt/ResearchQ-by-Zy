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
for at,d,g in [(3.45,1.0,1),(5.0,.45,.35),(6.32,.45,.35),(7.76,.45,.35),(8.95,1.1,1),(10.9,.7,.6),(12.6,.7,.6),(14.4,.7,.6),(17.45,1.1,.85),(27.6,.9,.9),(29.45,.9,.8),(31.35,.9,.85),(33.3,.5,.4),(34.85,.8,.8),(36.35,.6,.6),(37.85,.9,.85),(39.42,.5,.4),(40.8,1.3,1),(49.0,1.0,.7)]:
    put(whoosh(d),at,g)
put(riser(2.7),22.65,.55);put(impact(),25.3,.9);put(shimmer(2.6,1174.7),25.4,.18)
put(impact(.75),45.35,.9);put(shimmer(3.0,1318.5),45.45,.2)
for at,f,g in [(5.12,2200,.45),(6.44,2400,.45),(7.88,2600,.45),(10.1,1800,.5),(11.67,1900,.5),(18.45,2000,.25),(18.75,2150,.25),(19.05,2300,.25),(19.35,2450,.25),(19.65,2600,.25),(19.95,2750,.25),(28.84,2600,.55),(32.42,2300,.5),(33.52,2600,.5),(36.95,2400,.45),(38.84,2300,.5),(39.78,2600,.5),(40.05,2800,.4),(50.7,2800,.4)]:
    put(tick(f),at,g)
# short room reverb
ir=rng.standard_normal(int(.9*SR))*np.exp(-np.arange(int(.9*SR))/SR/.25);ir=lp(ir,6000);ir/=np.abs(ir).sum()**.5*8
S=S+fftconvolve(S,ir)[:N]*.6
sf.write('work/sfx2.wav',S.astype('float32'),SR)
