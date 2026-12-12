"""Reference-style SFX, synthesized: airy high swish on scene changes, soft short tick on key reveals. No low end."""
import numpy as np, soundfile as sf, json
SR=48000; E=json.load(open('work/events.json')); END=E['END']
OUT=np.zeros((int((END+1)*SR),2)); rs=np.random.default_rng(11)
def bandnoise(n,lo,hi):
    X=np.fft.rfft(rs.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR)
    X*=np.clip((f-lo)/400,0,1)*np.clip((hi-f)/1500,0,1); return np.fft.irfft(X,n)
def swish(d=.30,lo=3000,hi=11000):
    n=int(d*SR); t=np.arange(n)/SR; x=bandnoise(n,lo,hi)
    env=np.sin(np.pi*np.clip(t/d,0,1))**1.6*np.exp(-t*2.5); return x*env
def tick():
    n=int(.035*SR); t=np.arange(n)/SR
    click=bandnoise(n,2500,12000)*np.exp(-t/.0018)
    tone=np.sin(2*np.pi*3200*t)*np.exp(-t/.006)*.5+np.sin(2*np.pi*1900*t)*np.exp(-t/.009)*.35
    return click+tone
def put(t,y,g,pan=0.):
    y=y/(np.abs(y).max()+1e-9)*10**(g/20); i=int(max(0,t)*SR); j=min(len(OUT),i+len(y)); y=y[:j-i]
    OUT[i:j,0]+=y*np.sqrt((1-pan)/2)*1.414; OUT[i:j,1]+=y*np.sqrt((1+pan)/2)*1.414
for k,t in E['ev']:
    p=rs.uniform(-.25,.25)
    if k=='swish': put(t,swish(rs.uniform(.26,.34)),-27,p)
    elif k=='swishs': put(t,swish(.18,4000,12000),-29,p)
    elif k=='tick': put(t,tick(),-26,p)
sf.write('work/sfx.wav',OUT,SR,subtype='FLOAT'); print('events',len(E['ev']),'peak %.1f dB'%(20*np.log10(np.abs(OUT).max())))
