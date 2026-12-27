"""python mix.py END OUT.wav : VO + a few matched effects, no music, -14 LUFS / TP <= -1"""
import numpy as np,subprocess as sp,sys,re,os
END,OUT=float(sys.argv[1]),sys.argv[2];SR=48000;N=int(END*SR);U='../sfx/user/pack2/'
def load(p,ss=0,d=None):
    b=sp.run(['ffmpeg','-v','error','-ss',str(ss)]+(['-t',str(d)] if d else [])+['-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(b,np.float32).reshape(-1,2).copy()
db=lambda v:10**(v/20)
def put(b,x,t,g,pan=0):
    i=int(t*SR);x=x[:max(0,N-i)]*g;x=x*[min(1,1-pan),min(1,1+pan)]
    if i>=0:b[i:i+len(x)]+=x
vo=load('vo_edit.wav',0,END);vo=np.pad(vo,((0,max(0,N-len(vo))),(0,0)))[:N]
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
W1,W2,WM,G='SFX 2/Transisi - Whoosh Lembut Halus.mp3','SFX 2/Transisi - Whoosh Lembut Singkat.mp3','SFX 2/Transisi - Whoosh Sedang.mp3','SFX 2/UI - Tombol UI Sentuh Kaca Halus.wav'
cue(65.2,'MY PACK/Hit/Hit 2.mp3',-24,d=2.5,fo=1.2)      # 6% bar
cue(81.05,W2,-24)                                        # report slides in
cue(86.75,W1,-24,fo=.8)                                  # report moves aside
cue(101.4,WM,-24,fo=.8)                                  # zoom to Indonesia
cue(126.0,'SFX/Wind/SFX- Wind2.mp3',-25,d=4,fo=1.2)      # over the rooftops
cue(148.62,G,-20);cue(161.32,G,-20)                      # send, paste
cue(163.3,'MY PACK/Hit/Hit 3.mp3',-24,d=2.5,fo=1.3)      # is that wrong
cue(180.5,W2,-24)                                        # second panel slides in
cue(189.4,'MY PACK/Hit/Hit 2.mp3',-23,d=2.5,fo=1.2)      # three shifts
if END>193:
 for t in (194.5,229.5,273.45):cue(t,W1,-24,fo=.8)          # the three chapter cards
 for t in (206.3,281.2,430.45):cue(t,G,-20)                 # send, send, review
 cue(186.7,G,-19)                                           # the switch
 cue(442.5,W2,-24)                                          # push in on one phone
 cue(242.75,WM,-24,fo=.8)                                   # pile tidies itself
 cue(253.0,'SFX 2/UI - Notifikasi Pesan Terkirim Klasik.mp3',-25)  # waiting for you
 cue(289.7,W2,-24)                                          # source slides in
 cue(310.5,W1,-25,fo=.8)                                    # paper rises
 cue(314.5,'MY PACK/Hit/Hit 2.mp3',-24,d=2.5,fo=1.2)
 cue(387.0,'SFX/Wind/SFX- Wind2.mp3',-25,d=4,fo=1.2)        # snow slope
 cue(445.6,'MY PACK/Hit/Hit 3.mp3',-23,d=3,fo=1.5)          # it's who knows
 cue(456.15,W1,-23,fo=.8)                                   # globe returns
open('sfx_used.txt','w').write('\n'.join(log))
def lufs(x):
    p=sp.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','ebur128=peak=true','-f','null','-'],input=x.astype(np.float32).tobytes(),capture_output=True).stderr.decode();return float(re.findall(r'I:\s+(-?[\d.]+)',p)[-1])
print('vo',lufs(vo),'fx',lufs(fx))
mix=vo+fx;fo=int(.5*SR);mix[-fo:]*=np.linspace(1,0,fo)[:,None];mix*=db(-14.2-lufs(mix))
sp.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','aresample=192000,alimiter=limit=0.82:attack=2:release=60:level=0,aresample=48000','-c:a','pcm_s24le',OUT],input=mix.astype(np.float32).tobytes(),check=True)
