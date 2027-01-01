"""python3 mix_cine.py OUT.wav FX_ONLY.wav : VO + cinematic explainer sound: places, low impacts, big moves. No music."""
import os,numpy as np,subprocess as sp,sys,re
from functools import lru_cache
OUT,FXO=sys.argv[1:3];VOO=sys.argv[3] if len(sys.argv)>3 else None;BED=os.environ.get('BED','1')=='1';SR=48000;VOF=os.environ.get('VO','vo_edit.wav');WARP=os.environ.get('WARP');END=float(os.environ.get('END','461.0'));N=int(END*SR);U='../sfx/user/pack2/';D='drive-download-20250624T042404Z-1-001/';rng=np.random.default_rng(7)
db=lambda v:10**(v/20)
@lru_cache(None)
def load(p,ss=0,d=None):
    b=sp.run(['ffmpeg','-v','quiet','-ss',str(ss)]+(['-t',str(d)] if d else [])+['-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).copy()
def band(x,lo=0,hi=0):   # smooth FFT filter
    k=1<<int(np.ceil(np.log2(len(x)+SR//10)));F=np.fft.rfft(x,k,axis=0);f=np.fft.rfftfreq(k,1/SR);g=np.ones_like(f)
    if lo:g*=1/np.sqrt(1+(lo/np.maximum(f,1))**6)
    if hi:g*=1/np.sqrt(1+(f/hi)**4)
    return np.fft.irfft(F*g[:,None],k,axis=0)[:len(x)]
n=int(2.6*SR);ir=band(rng.standard_normal((n,2))*np.exp(-np.arange(n)/SR*2.3)[:,None],60,700);ir/=np.sqrt((ir**2).sum(0))
def verb(x,w):           # dark hall tail
    m=len(x)+n;k=1<<int(np.ceil(np.log2(m)));y=np.fft.irfft(np.fft.rfft(x,k,axis=0)*np.fft.rfft(ir,k,axis=0),k,axis=0)[:m];y*=.45*np.abs(x).max()/np.abs(y).max();o=np.zeros((m,2));o[:len(x)]=x;return o+y*w
def rms(x,w=.12):          # loudest 120 ms
    k=int(w*SR);m=len(x)//k*k;return np.sqrt((x[:m].reshape(-1,k*2)**2).mean(1)).max()+1e-9 if m else np.sqrt((x**2).mean())+1e-9
def small(x,g,low=-21):    # level is set on what a phone speaker plays (300 Hz up); the bass under it is capped
    mid=band(x,300);lo=x-mid;mid=mid*db(g)/rms(mid);k=db(g)/rms(band(x,300));return mid+lo*min(k,db(low)/rms(lo))
fx=np.zeros((N,2));bed=np.zeros((N,2));log=[]
# WARP: cue times are written on the old VO clock (vo_edit.wav); a warp file (old time per 10 ms of the new VO) moves them onto the new VO
if WARP:_old=np.load(WARP);_new=np.arange(len(_old))*.01
tw=(lambda t:float(np.interp(t,_old,_new))) if WARP else (lambda t:t)
def put(b,x,t,g):
    i=int(tw(t)*SR);s=max(0,-i);x=x[s:];i=max(0,i);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*db(g)
def hit(t,f,g,at='peak',w=0,lo=0,hi=0,d=None,fi=.005,fo=.3,ss=0,low=-21):
    x=load(U+f,ss,d).astype(float);x=band(x,lo,hi) if lo or hi else x.copy();x/=np.abs(x).max();a=int(fi*SR);x[:a]*=np.linspace(0,1,a)[:,None];o=min(len(x),int(fo*SR));x[-o:]*=np.linspace(1,0,o)[:,None]
    e=np.abs(x).max(1);k={'peak':int(e.argmax()),'on':int((e>.03).argmax()),'end':len(x)}[at]
    x=small(verb(x,w) if w else x,g,low);put(fx,x,t-k/SR,0);log.append(f'{t:.2f} {f} {g}')
def place(t0,t1,g,f=None,ss=0,lo=0,hi=0,fi=.6,fo=1.2):   # sound of the location, under the voice
    if not BED:return      # BED=0: no location beds (user, 2026-12-28: edits the background in CapCut)
    m=int((t1-t0+fo)*SR)
    if f:
        x=load(U+f,ss,t1-t0+fo).astype(float);x=np.tile(x,(m//len(x)+1,1))[:m]
    else:
        x=np.cumsum(rng.standard_normal((m,2)),0);lo=lo or 70;hi=hi or 420
    x=band(x,lo,hi) if lo or hi else x;x/=np.sqrt((band(x,300)**2).mean());y=band(x,300);l=x-y;x=y+l*min(1,db(-27-g)/np.sqrt((l**2).mean()));a,b=int(fi*SR),int(fo*SR);x[:a]*=np.linspace(0,1,a)[:,None]**.7;x[-b:]*=np.linspace(1,0,b)[:,None];put(bed,x,t0,g);log.append(f'{t0:.2f}-{t1:.2f} {f or "low air (filtered noise)"} {g}')
# g = level above 300 Hz in dB RMS; the voice sits near -23
def boom(t,g=-26,w=.5):
    g-=5
    hit(t,'SFX/HIT/Mountain Audio - Hit/Mountain Audio - Hit.mp3',g,w=w,d=4,fo=2.5);hit(t,'MY PACK/Hit/Hit 2.mp3',g-3,w=w,d=3,fo=1.8);hit(t,'MY PACK/Hit/Hit 3.mp3',g-8,w=w,d=3,fo=1.6)
def rise(t,g=-30,d=2.8):
    hit(t,'MY PACK/Riser/ES_Riser Suction 5 - SFX Producer.mp3',g,'end',ss=2.85-min(d,1.9),d=min(d,1.9),fi=.5,fo=.06);hit(t,D+'Sound Effects - Deep riser Sound (1).mp3',g-6,'end',ss=5.15-d,d=d,fi=d*.5,fo=.06)
def move(t,g=-28):
    g-=2
    hit(t,'SFX 2/Transisi - Whoosh Sedang.mp3',g,w=.2,fo=.8);hit(t,D+'Deep Swoosh Sound Effect ( By Ashish Editz )_01.mp3',g-8,w=.25,fi=.2,fo=1)
def dark(t,g=-29):
    hit(t,'SFX 2/Transisi - Whoosh Gelap Sinematik Bernada.mp3',g,w=.3,fo=1.5);hit(t,'SFX 2/Transisi - Whoosh Lembut Halus.mp3',g-3,w=.2,fo=.8)
soft=lambda t,g=-30:hit(t,'SFX 2/Transisi - Whoosh Lembut Halus.mp3',g+8,w=.15,fo=.8)
tap=lambda t:hit(t,'SFX 2/UI - Tombol UI Sentuh Kaca Halus.wav',-29,'on',low=-40)
page=lambda t,g=-29:hit(t,'SFX 2/Kertas - Membalik Halaman Kertas Tebal.mp3',g-3,'on',low=-40)
wind=lambda t,g,d:hit(t,'SFX/Wind/SFX- Wind2.mp3',-26,'on',d=d,fi=.5,fo=1.2,w=.4)
CAR='SFX 2/Lift - Suara Dalam Lift Berjalan.mp3';ROOM='SFX 2/Ambience - Ruang Kuliah Sunyi.mp3'
place(0,461,-49,hi=260,fi=1.5,fo=1.5)   # thin air under everything, so places do not switch on and off
# opening
move(.8,-27);boom(1.55,-26,.7);tap(7.86);page(9.05);place(9,16.4,-45,ROOM,ss=8,hi=900)
place(22,26,-36,CAR,ss=6,hi=700);move(26.3,-29);rise(34.72);boom(34.85,-26)
place(41.5,44.62,-45,ROOM,ss=30,hi=900);place(48.95,59.8,-39,hi=1400);rise(54.8,-31,2.6);boom(54.88,-25,.7);boom(65.2,-31);move(71.2,-29)
# education
place(78.1,81.05,-39,hi=1400);dark(78.2,-29);soft(81.05);move(101.7,-29);boom(105.4,-28);wind(126,-23,3.5);place(126,130.2,-39,hi=1400);dark(135.95,-29)
tap(148.62);tap(161.32);boom(163.3,-26,.7);place(167.75,175.05,-36,CAR,ss=12,hi=500);soft(180.5);tap(186.7);boom(186.8,-30);rise(189.4,-31,2.2);boom(189.5,-26,.7)
# three shifts
for t in (194.6,229.6,273.9):dark(t,-29);boom(t+.1,-29)
tap(206.3);boom(208.8,-30);place(224.35,227,-45,ROOM,ss=50,hi=900);soft(242.75,-30);hit(253.0,'SFX 2/UI - Notifikasi Pesan Terkirim Klasik.mp3',-30,'on');soft(262.7);move(269.3,-29)
tap(281.2);soft(289.7)
# the cost
place(292.75,299.4,-45,ROOM,ss=70,hi=900);place(305.45,310.45,-36,CAR,ss=3,hi=600);soft(310.5);place(314.35,317.35,-36,CAR,ss=15,hi=900);boom(314.6,-27)
rise(320.0,-31,2.6);boom(320.05,-28);boom(323.7,-29)
for t,g in ((344.8,-30),(346.65,-29),(349.4,-27)):boom(t,g)
place(352.3,357.8,-45,ROOM,ss=20,hi=900);boom(358.05,-28);place(360.65,366.95,-36,CAR,ss=8,hi=600)
# the real advantage
rise(371.05,-31,2.8);hit(371.1,D+'Clock Ticking.mp3',-28,'on',d=3.7,fo=.4,w=.3);move(376.7,-29);place(384.6,386.85,-45,ROOM,ss=40,hi=900);wind(386.9,-20,3.5);place(386.85,391.3,-39,hi=1400)
rise(398.95,-29,3.2);boom(399.05,-25,.8);soft(403.4);soft(412.7,-30)
hit(413.7,'SFX/Essential Sound Pack/Explosion/SFX- Explosion11.mp3',-26,'on',d=5,fi=.3,fo=1.6,hi=4000,w=.3);boom(415.05,-28);page(417.8,-29);tap(430.45)
# close
place(432.25,438.35,-39,'SFX 2/Alam - Kodok dan Jangkrik Malam Tropis.mp3',ss=5,hi=6000,fi=1,fo=1);boom(433.9,-28,.7);place(438.35,442.6,-39,hi=1400);move(443.0,-29)
rise(445.55,-29,2.4);boom(445.65,-24,.9);boom(449.0,-30);move(457.0,-27);boom(457.95,-26,1)
# graphics that move on their own
for t in (62.3,97.7,299.9,357.95,374.8,400.7):soft(t)
for t in (234.35,236.1,238.0):page(t,-31)
# a soft air sound on some headlines (text_cues.json, about one every 30 s), a glass tap as each flag appears
import json
V=load(VOF,0,END);ve=np.sqrt((V[:len(V)//4800*4800].reshape(-1,4800)**2).mean(1))
def talk(t):                # False when the voice is silent for 0.25 s or more around the cue
    t=tw(t);q=ve[int(t*20)-2:int(t*20)+12]<db(-42);run=best=0
    for z in q:run=run+1 if z else 0;best=max(best,run)
    return best<5
for m in json.load(open('text_cues.json')):
    if talk(m+.15):hit(m+.15,'SFX 2/Transisi - Whoosh Lembut Singkat.mp3',-30,fo=.4,low=-40)
    else:log.append(f'{m:.2f} text cue skipped: voice pauses here')
for t in (103.45,107.35,108.63,110.55,114.51,115.47):hit(t+.05,'SFX 2/UI - Tombol UI Sentuh Kaca Halus.wav',-30,'on',low=-40)
open('sfx_used.txt','w').write('\n'.join(log))
vo=load(VOF,0,END).astype(float);vo=np.pad(vo,((0,max(0,N-len(vo))),(0,0)))[:N]
h=SR//100;e=np.sqrt((vo[:N//h*h].reshape(-1,h*2)**2).mean(1));on=(e>db(-40)).astype(float);k=np.exp(-np.arange(60)/14);k/=k.sum();on=np.convolve(on,k)[:len(on)];on=np.interp(np.arange(N),np.arange(len(on))*h,on)
fx=fx*db(-1.5*on)[:,None]+bed*db(-2*on)[:,None]

def lufs(x):
    p=sp.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128=peak=true','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode();return float(re.findall(r'I:\s+(-?[\d.]+)',p)[-1])
def out(x,p,f='anull'):sp.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f,'-ar',str(SR),'-c:a','pcm_s24le',p],input=x.astype(np.float32).tobytes(),check=True)
r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);sp_on=on>.6
print('cues',len(log),'vo',lufs(vo),'fx',lufs(fx),'| voice band while speaking: vo %.1f fx %.1f dB'%(r(band(vo,300,4000)[sp_on]),r(band(fx,300,4000)[sp_on])))
mix=vo+fx;fo=int(.6*SR);mix[-fo:]*=np.linspace(1,0,fo)[:,None];g=db(-14.2-lufs(mix))
out(mix*g,OUT,'aresample=192000,alimiter=limit=0.82:attack=2:release=80:level=0');out(fx*g,FXO)
if VOO:out(vo*g,VOO)
