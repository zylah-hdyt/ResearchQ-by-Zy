"""python mix.py END OUT.wav PIANO_DIR : VO + piano bed + a few matched effects, -14 LUFS / TP <= -1"""
import numpy as np,subprocess as sp,sys,re,os
END,OUT,PD=float(sys.argv[1]),sys.argv[2],sys.argv[3];SR=48000;N=int(END*SR);U='../sfx/user/pack2/'
def load(p,ss=0,d=None):
    b=sp.run(['ffmpeg','-v','error','-ss',str(ss)]+(['-t',str(d)] if d else [])+['-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).copy()
def lp(x,f):
    X=np.fft.rfft(x,axis=0);w=np.fft.rfftfreq(len(x),1/SR);return np.fft.irfft(X/np.sqrt(1+(w/f)**6)[:,None],len(x),axis=0).astype(np.float32)
db=lambda v:10**(v/20);C={}
def note(n):
    if n not in C:
        x=load(f'{PD}/{n}.mp3',0,6);k=np.argmax(np.abs(x).max(1)>.01);x=lp(x[max(0,k-200):],2600);C[n]=x/np.abs(x).max()
    return C[n]
def put(b,x,t,g,pan=0):
    i=int(t*SR);x=x[:max(0,N-i)]*g;x=x*[min(1,1-pan),min(1,1+pan)]
    if i>=0:b[i:i+len(x)]+=x
vo=load('vo_edit.wav',0,END);vo=np.pad(vo,((0,max(0,N-len(vo))),(0,0)))[:N]
mu=np.zeros((N,2),np.float32)
def pl(t,n,g,p=0):put(mu,note(n),t,g,p)
# curiosity: single notes over the scattered blocks
for t,n,g in ((0,'D3',.55),(0.02,'A3',.3),(1.5,'F4',.34),(2.6,'E4',.28)):pl(t,n,g)
B=1.1;ch=[('D3','A3','F4','A4'),('As2','F3','D4','F4'),('F2','C3','A3','C4'),('C3','G3','E4','G4')]
t=4.0;k=0
while t<25.2:
    c=ch[(k//4)%4];j=k%4;pl(t,c[j],(.42 if j==0 else .24)*(1 if t<16 else 1.12),(-.15,.1,-.05,.18)[j])
    if t>16.4 and j==0:pl(t+B/2,c[2],.16,.2)
    if t>22 :pl(t+B/2,c[3],.2,.2)
    t+=B;k+=1
# 26.0 black, then a steadier pulse for the numbers
t=26.35;k=0
while t<48.2:
    c=ch[(k//8)%4];j=k%8;pl(t,c[(0,2,1,2,3,2,1,2)[j]],.34 if j==0 else .17,(-.2,.15)[j%2]);t+=B/2;k+=1
# hundred blocks rise row by row: rising notes; quarter-tone free, same scale
for i,n in enumerate(('F4','G4','A4','C5','D5','F5')):pl(35.34+i*.12,n,.2,-.3+i*.1)
for i,n in enumerate(('A5','C6')):pl(36.22+i*.13,n,.15,.25)
t=48.95;k=0
while t<53.8:pl(t,ch[1][(0,2,1,3)[k%4]],.3 if k%4==0 else .17);t+=B/2;k+=1
pl(54.88,'D2',.6);pl(54.9,'D3',.4);pl(57.2,'A3',.2);pl(58.5,'E4',.18)
r=np.random.default_rng(3);L=int(2.6*SR);ir=r.normal(size=(L,2))*np.exp(-np.arange(L)/SR*2.4)[:,None];ir=lp(ir.astype(np.float32),3000);ir/=np.sqrt((ir**2).sum(0))
M=N+L;wet=np.fft.irfft(np.fft.rfft(mu,M,axis=0)*np.fft.rfft(ir,M,axis=0),M,axis=0)[:N];mu=(mu+.55*wet).astype(np.float32)
g=np.ones(N);a=lambda t:int(t*SR);g[a(25.9):a(26.25)]=np.linspace(1,.12,a(26.25)-a(25.9));g[a(26.25):a(26.6)]=np.linspace(.12,1,a(26.6)-a(26.25));mu*=g[:,None]
# duck under speech
e=np.abs(vo).max(1);h=int(.02*SR);en=np.array([e[i:i+h].max() for i in range(0,N,h)]);act=np.convolve((en>.03).astype(float),np.ones(18)/18,'same').clip(0,1);du=np.interp(np.arange(N),np.arange(len(act))*h,1-.42*act);mu*=du[:,None]
fx=np.zeros((N,2),np.float32);log=[]
def cue(t,f,g,ss=0,d=None,fo=.25,end=False):
    x=load(U+f,ss,d);k=np.argmax(np.abs(x).max(1)>.01);x=x[k:];x/=np.abs(x).max();n=min(len(x),int(fo*SR));x[-n:]*=np.linspace(1,0,n)[:,None]
    if end:t-=len(x)/SR
    put(fx,x,t,db(g));log.append(f'{t:.2f} {f} {g} dB')
cue(.05,'SFX 2/Transisi - Whoosh Lembut Halus.mp3',-22,fo=.8)
cue(7.86,'SFX 2/UI - Tombol UI Sentuh Kaca Halus.wav',-20)
cue(9.05,'SFX 2/Kertas - Membalik Halaman Kertas Tebal.mp3',-19)
cue(16.62,'SFX 2/Transisi - Whoosh Lembut Singkat.mp3',-24)
cue(22.0,'SFX/Wind/SFX- Wind2.mp3',-23,fo=1.2)
cue(32.9,'MY PACK/Riser/Copy of Riser Short 01.wav',-25,fo=.12,end=True)
cue(47.62,'SFX 2/UI - Tombol UI Sentuh Kaca Halus.wav',-21)
cue(54.86,'MY PACK/Hit/Hit 3.mp3',-22,d=3,fo=1.5)
open('sfx_used.txt','w').write('\n'.join(log))
def lufs(x):
    p=sp.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128=peak=true','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode();return float(re.findall(r'I:\s+(-?[\d.]+)',p)[-1])
v=lufs(vo);mu*=db(v-17.5-lufs(mu));print('vo',v,'music',lufs(mu),'fx',lufs(fx))
mix=vo+mu+fx;fo=int(.5*SR);mix[-fo:]*=np.linspace(1,0,fo)[:,None];mix*=db(-14.2-lufs(mix))
sp.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','aresample=192000,alimiter=limit=0.82:attack=2:release=60:level=0,aresample=48000','-c:a','pcm_s24le',OUT],input=mix.astype(np.float32).tobytes(),check=True)
