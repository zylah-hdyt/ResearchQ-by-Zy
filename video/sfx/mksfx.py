import numpy as np, wave, os
SR=44100; OUT=os.path.dirname(os.path.abspath(__file__))
rng=np.random.default_rng(7)
def t(d): return np.arange(int(d*SR))/SR
def env_ar(n,a,r_pow=2.0):
    x=np.zeros(n); na=max(int(a*n),1); x[:na]=np.linspace(0,1,na)**1.5; x[na:]=np.linspace(1,0,n-na)**r_pow; return x
def lp_sweep(x,f0,f1):
    n=len(x); fc=np.geomspace(f0,f1,n); a=1-np.exp(-2*np.pi*fc/SR); y=np.zeros(n); s=0.0
    for i in range(n): s+=a[i]*(x[i]-s); y[i]=s
    return y
def hp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.zeros(len(x)); p=0.0; px=0.0
    for i in range(len(x)): p=a*(p+x[i]-px); px=x[i]; y[i]=p
    return y
def norm(x,peak=0.7): return x/np.max(np.abs(x))*peak
def fade(x,ms=4):
    k=int(ms/1000*SR); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); return x
def save(name,x):
    x=fade(norm(x)); pcm=(x*32767).astype(np.int16)
    w=wave.open(f"{OUT}/{name}.wav","wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes()); w.close()
    print(f"{name}.wav {len(x)/SR:.2f}s peak {20*np.log10(np.max(np.abs(x))):.1f} dBFS rms {20*np.log10(np.sqrt((x**2).mean())):.1f} dBFS")
def whoosh(d,f0,f1,a=0.4):
    n=int(d*SR); x=rng.standard_normal(n); y=lp_sweep(x,f0,f1); return hp(y,120)*env_ar(n,a)
save("whoosh_short",whoosh(0.35,400,7000,0.45))
save("whoosh_long",whoosh(0.8,250,8000,0.5))
save("swipe_soft",whoosh(0.45,200,2600,0.5)*0.9)
tt=t(0.12); f=600*np.exp(-tt*28)+140; ph=2*np.pi*np.cumsum(f)/SR
save("pop",np.sin(ph)*np.exp(-tt*38)+0.12*np.sin(2*np.pi*1800*tt)*np.exp(-tt*120))
tt=t(0.04); save("tick",(0.6*np.sin(2*np.pi*2600*tt)+0.4*hp(rng.standard_normal(len(tt)),3000))*np.exp(-tt*140))
tt=t(0.28); f=95*np.exp(-tt*5)+42; ph=2*np.pi*np.cumsum(f)/SR; save("thump_soft",np.sin(ph)*np.exp(-tt*16))
n=int(1.2*SR); tt=t(1.2); r=lp_sweep(rng.standard_normal(n),300,9000)*np.linspace(0,1,n)**2
sw=np.sin(2*np.pi*np.cumsum(200*np.exp(tt*1.8))/SR)*np.linspace(0,1,n)**2*0.4; save("riser",hp(r,200)+sw)
tt=t(0.9); save("ding",(np.sin(2*np.pi*1318*tt)+0.5*np.sin(2*np.pi*1976*tt)+0.2*np.sin(2*np.pi*2637*tt))*np.exp(-tt*6))
tt=t(0.02); save("click",np.sin(2*np.pi*1500*tt)*np.exp(-tt*300))
