#!/usr/bin/env python3
"""python3 mix.py silent.mp4 out.mp4 : user's VO + thinned SFX cues (info.json) -> -14 LUFS, TP <= -1.5."""
import subprocess, sys, json, re, os
import numpy as np
H=os.path.dirname(os.path.abspath(__file__)); FF=os.path.expanduser('~/.local/ffmpeg/ffmpeg'); SR=48000
S=os.path.join(H,'../../sfx/user/'); VO=os.path.join(H,'../vo/vo_full.wav'); W=os.path.join(os.environ.get('TMPDIR','/tmp'),'rqfilm/ch/'); os.makedirs(W,exist_ok=True)
def load(p,af='anull'):
    r=subprocess.run([FF,'-v','error','-i',p,'-af',af,'-ar',str(SR),'-ac','2','-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(r,np.float32).reshape(-1,2).copy()
info=json.load(open(H+'/info.json')); D=info['total']; N=int(D*SR)
db=lambda x:10**(x/20)
vo=load(VO,'highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140,alimiter=limit=0.8:level=false')
out=np.zeros((N,2),np.float32); out[:len(vo)]+=vo[:N]
T={'whoosh':-4,'thump':-2,'impact':-3,'click':1,'tick':0,'clunk':-2,'swoosh':-1}
cues=sorted(info['sfx'],key=lambda c:c[0]); keep=[]
for c in cues:                                   # quiet cues never crowd a louder neighbour
    if c[2]<=-8 and c[1]!='shimmer' : continue
    if keep and c[0]-keep[-1][0]<.5:
        if c[2]>keep[-1][2]+1 and not(c[1]=='ding'): keep[-1]=c
        elif c[1] in('click','ding','thump','impact'): keep.append(c)
        continue
    keep.append(c)
cache={}; sfx=np.zeros_like(out); sil=[]
for t,n,g in keep:
    if n not in cache: cache[n]=load(S+n+'.wav')
    a=cache[n]*db(g-5.5+T.get(n,0)); i=int(t*SR); a=a[:N-i]; sfx[i:i+len(a)]+=a
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
v=rms(vo[int(5*SR):int(60*SR)]); rel=[]
for t,n,g in keep:
    i=int(t*SR); rel.append(rms(sfx[i:i+int(.12*SR)])-v)
print('cues',len(keep),'per s %.2f'%(len(keep)/D),'| cue level vs voice dB: median %.1f, p10 %.1f, p90 %.1f'%tuple(np.percentile(rel,[50,10,90])))
out+=sfx
f=int(1.2*SR); out[-f:]*=np.linspace(1,0,f)[:,None]
raw=W+'mix.f32'; out.tofile(raw); I=['-f','f32le','-ar',str(SR),'-ac','2','-i',raw]
p=subprocess.run([FF,'-nostats']+I+['-af','loudnorm=I=-14:TP=-1.6:LRA=7:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
m=json.loads(p[p.rfind('{'):p.rfind('}')+1]); gain=-14-float(m['input_i']); print('pre',m['input_i'],m['input_tp'],'gain %.1f'%gain)
af=f"volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=60:level=false,aresample=48000"
subprocess.run([FF,'-y','-v','error']+I+['-af',af,W+'master.wav'],check=True)
def meas(x):
    r=subprocess.run([FF,'-nostats','-i',x,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr;r=r[r.rfind('Integrated'):]
    return [float(re.search(k+r':\s+(-?[\d.]+)',r).group(1)) for k in('I','LRA','Peak')]
q=meas(W+'master.wav'); af=af.replace(f'volume={gain:.2f}',f'volume={gain-14-q[0]:.2f}')
subprocess.run([FF,'-y','-v','error']+I+['-af',af,W+'master.wav'],check=True)
print('master I/LRA/TP',meas(W+'master.wav'))
if len(sys.argv)>2:
    subprocess.run([FF,'-y','-v','error','-i',sys.argv[1],'-i',W+'master.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart','-t',str(D),sys.argv[2]],check=True); print('file',meas(sys.argv[2]))
