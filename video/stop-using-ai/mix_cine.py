"""python3 mix_cine.py OUT.wav FX_ONLY.wav : VO + cinematic explainer sound: places, low impacts, big moves. No music."""
import numpy as np,subprocess as sp,sys,re
from functools import lru_cache
OUT,FXO=sys.argv[1:];SR=48000;END=461.0;N=int(END*SR);U='../sfx/user/pack2/';D='drive-download-20250624T042404Z-1-001/';rng=np.random.default_rng(7)
db=lambda v:10**(v/20)
@lru_cache(None)
def load(p,ss=0,d=None):
    b=sp.run(['ffmpeg','-v','quiet','-ss',str(ss)]+(['-t',str(d)] if d else [])+['-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).copy()
def band(x,lo=0,hi=0):   # smooth FFT filter
    F=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/SR);g=np.ones_like(f)
    if lo:g*=1/np.sqrt(1+(lo/np.maximum(f,1))**6)
    if hi:g*=1/np.sqrt(1+(f/hi)**4)
    return np.fft.irfft(F*g[:,None],len(x),axis=0)
n=int(2.6*SR);ir=band(rng.standard_normal((n,2))*np.exp(-np.arange(n)/SR*2.3)[:,None],60,700);ir/=np.sqrt((ir**2).sum(0))
def verb(x,w):           # dark hall tail
    m=len(x)+n;k=1<<int(np.ceil(np.log2(m)));y=np.fft.irfft(np.fft.rfft(x,k,axis=0)*np.fft.rfft(ir,k,axis=0),k,axis=0)[:m];y*=.45*np.abs(x).max()/np.abs(y).max();o=np.zeros((m,2));o[:len(x)]=x;return o+y*w
fx=np.zeros((N,2));bed=np.zeros((N,2));log=[]
def put(b,x,t,g):
    i=int(t*SR);s=max(0,-i);x=x[s:];i=max(0,i);x=x[:max(0,N-i)];b[i:i+len(x)]+=x*db(g)
def hit(t,f,g,at='peak',w=0,lo=0,hi=0,d=None,fi=.005,fo=.3,ss=0):
    x=load(U+f,ss,d).astype(float);x=band(x,lo,hi) if lo or hi else x.copy();x/=np.abs(x).max();a=int(fi*SR);x[:a]*=np.linspace(0,1,a)[:,None];o=min(len(x),int(fo*SR));x[-o:]*=np.linspace(1,0,o)[:,None]
    e=np.abs(x).max(1);k={'peak':int(e.argmax()),'on':int((e>.03).argmax()),'end':len(x)}[at]
    put(fx,verb(x,w) if w else x,t-k/SR,g);log.append(f'{t:.2f} {f} {g}')
def place(t0,t1,g,f=None,ss=0,lo=0,hi=0,fi=.35,fo=.5):   # sound of the location, under the voice
    m=int((t1-t0+fo)*SR)
    if f:
        x=load(U+f,ss,t1-t0+fo).astype(float);x=np.tile(x,(m//len(x)+1,1))[:m]
    else:
        x=np.cumsum(rng.standard_normal((m,2)),0);lo=lo or 70;hi=hi or 420
    x=band(x,lo,hi) if lo or hi else x;x/=np.sqrt((x**2).mean());a,b=int(fi*SR),int(fo*SR);x[:a]*=np.linspace(0,1,a)[:,None]**.7;x[-b:]*=np.linspace(1,0,b)[:,None];put(bed,x,t0,g);log.append(f'{t0:.2f}-{t1:.2f} {f or "low air (filtered noise)"} {g}')
def boom(t,g=-13,w=.5):  # one impact, three sizes
    hit(t,'MY PACK/Hit/Hit 3.mp3',g,w=w,d=3,fo=1.6);hit(t,'SFX/HIT/Mountain Audio - Hit/Mountain Audio - Hit.mp3',g-3,w=w,hi=1800,d=4,fo=2.5)
rise=lambda t,g=-21,d=3.4:hit(t,D+'Sound Effects - Deep riser Sound (1).mp3',g,'end',ss=5.15-d,d=d,fi=d*.5,fo=.06)
move=lambda t,g=-19:hit(t,D+'Deep Swoosh Sound Effect ( By Ashish Editz )_01.mp3',g,w=.25,fi=.2,fo=1)
dark=lambda t,g=-21:hit(t,'SFX 2/Transisi - Whoosh Gelap Sinematik Bernada.mp3',g,w=.3,fo=1.5)
soft=lambda t,g=-25:hit(t,'SFX 2/Transisi - Whoosh Lembut Halus.mp3',g,'on',fo=.8,hi=5000)
tap=lambda t:hit(t,'SFX 2/UI - Tombol UI Sentuh Kaca Halus.wav',-21,'on')
page=lambda t,g=-21:hit(t,'SFX 2/Kertas - Membalik Halaman Kertas Tebal.mp3',g,'on')
wind=lambda t,g,d:hit(t,'SFX/Wind/SFX- Wind2.mp3',g,'on',d=d,fi=.5,fo=1.2,w=.4,hi=1800)
CAR='SFX 2/Lift - Suara Dalam Lift Berjalan.mp3';ROOM='SFX 2/Ambience - Ruang Kuliah Sunyi.mp3'
place(0,461,-49,hi=260,fi=1.5,fo=1.5)   # thin air under everything, so places do not switch on and off
# opening
move(.8,-17);boom(1.55,-12,.7);tap(7.86);page(9.05);place(9,16.4,-41,ROOM,ss=8,hi=900)
place(22,26,-31,CAR,ss=6,hi=700);move(26.3,-21);rise(34.72);boom(34.85,-12)
place(41.5,44.62,-41,ROOM,ss=30,hi=900);place(48.95,59.8,-36);rise(54.8,-23,2.6);boom(54.88,-11,.7);boom(65.2,-19);move(71.2,-22)
# education
place(78.1,81.05,-37);dark(78.2,-23);soft(81.05);move(101.7,-19);boom(105.4,-16);wind(126,-23,3.5);place(126,130.2,-37);dark(135.95,-22)
tap(148.62);tap(161.32);boom(163.3,-13,.7);place(167.75,175.05,-37,CAR,ss=12,hi=500);soft(180.5);tap(186.7);boom(186.8,-18);rise(189.4,-23,2.2);boom(189.5,-12,.7)
# three shifts
for t in (194.6,229.6,273.9):dark(t,-20);boom(t+.1,-17)
tap(206.3);boom(208.8,-18);place(224.35,227,-41,ROOM,ss=50,hi=900);soft(242.75,-24);hit(253.0,'SFX 2/UI - Notifikasi Pesan Terkirim Klasik.mp3',-26,'on');soft(262.7);move(269.3,-22)
tap(281.2);soft(289.7)
# the cost
place(292.75,299.4,-41,ROOM,ss=70,hi=900);place(305.45,310.45,-32,CAR,ss=3,hi=600);soft(310.5);place(314.35,317.35,-31,CAR,ss=15,hi=900);boom(314.6,-14)
rise(320.0,-24,2.6);boom(320.05,-15);boom(323.7,-17)
for t,g in ((344.8,-22),(346.65,-20),(349.4,-17)):boom(t,g)
place(352.3,357.8,-39,ROOM,ss=20,hi=900);boom(358.05,-16);place(360.65,366.95,-32,CAR,ss=8,hi=600)
# the real advantage
rise(371.05,-23,2.8);hit(371.1,D+'Clock Ticking.mp3',-21,'on',d=3.7,fo=.4,w=.3);move(376.7,-19);place(384.6,386.85,-39,ROOM,ss=40,hi=900);wind(386.9,-20,3.5);place(386.85,391.3,-35)
rise(398.95,-20,3.2);boom(399.05,-11,.8);soft(403.4);soft(412.7,-24)
hit(413.7,'SFX/Essential Sound Pack/Explosion/SFX- Explosion11.mp3',-14,'on',d=5,fi=.3,fo=1.6,hi=1500,w=.3);boom(415.05,-16);page(417.8,-23);tap(430.45)
# close
place(432.25,438.35,-46,'SFX 2/Alam - Kodok dan Jangkrik Malam Tropis.mp3',ss=5,hi=6000,fi=1,fo=1);boom(433.9,-16,.7);place(438.35,442.6,-36);move(443.0,-19)
rise(445.55,-21,2.4);boom(445.65,-10,.9);boom(449.0,-18);move(457.0,-18);boom(457.95,-12,1)
open('sfx_used.txt','w').write('\n'.join(log))
vo=load('vo_edit.wav',0,END).astype(float);vo=np.pad(vo,((0,max(0,N-len(vo))),(0,0)))[:N]
h=SR//100;e=np.sqrt((vo[:N//h*h].reshape(-1,h*2)**2).mean(1));on=(e>db(-40)).astype(float);k=np.exp(-np.arange(60)/14);k/=k.sum();on=np.convolve(on,k)[:len(on)];on=np.interp(np.arange(N),np.arange(len(on))*h,on)
fx=fx*db(-3.5*on)[:,None]+bed*db(-2*on)[:,None]
side=band(fx,300,4000);fx=fx-side*(.35*on)[:,None]      # keep the voice band clear
def lufs(x):
    p=sp.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128=peak=true','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode();return float(re.findall(r'I:\s+(-?[\d.]+)',p)[-1])
def out(x,p,f='anull'):sp.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f,'-ar',str(SR),'-c:a','pcm_s24le',p],input=x.astype(np.float32).tobytes(),check=True)
r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9);sp_on=on>.6
print('cues',len(log),'vo',lufs(vo),'fx',lufs(fx),'| voice band while speaking: vo %.1f fx %.1f dB'%(r(band(vo,300,4000)[sp_on]),r(band(fx,300,4000)[sp_on])))
mix=vo+fx;fo=int(.6*SR);mix[-fo:]*=np.linspace(1,0,fo)[:,None];g=db(-14.2-lufs(mix))
out(mix*g,OUT,'aresample=192000,alimiter=limit=0.82:attack=2:release=80:level=0');out(fx*g,FXO)
