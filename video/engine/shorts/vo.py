# python3 video/engine/shorts/vo.py video/<slug>  (needs <slug>/assets/vo/vo_full.wav)
# 1) prints loudness + speech spans between pauses (fill PHR in vo_phr.js with them, one script phrase per span)
# 2) writes <slug>/assets/mouth_env.js (4-level mouth openness per 30 fps frame for the mascot lip-sync)
import subprocess,sys,os,re,json,numpy as np
d=sys.argv[1]; w=os.path.join(d,'assets/vo/vo_full.wav')
r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',w,'-af','ebur128=peak=true,silencedetect=noise=-38dB:d=0.25','-f','null','-'],capture_output=True,text=True).stderr
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',w],capture_output=True,text=True).stdout)
print('duration %.2f s'%dur, re.findall(r'I:\s+(-?[\d.]+) LUFS',r)[-1:], 'LUFS, true peak', re.findall(r'Peak:\s+(-?[\d.]+)',r)[-1:])
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
spans=[]; c=0.0
for a,b in zip(st,en):
    if a>c+0.05: spans.append((c,a))
    c=b
if dur>c+0.05: spans.append((c,dur))
for i,(a,b) in enumerate(spans): print(f' [{a:6.2f}, {b:6.2f}, ""],  // span {i}')
raw=subprocess.run(['ffmpeg','-v','error','-i',w,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
x=np.frombuffer(raw,np.int16).astype(float)/32768; hop=16000//30; n=len(x)//hop
rms=np.sqrt((x[:n*hop].reshape(n,hop)**2).mean(1)); lv=np.digitize(rms,[0.03,0.10,0.19]).tolist()
for i in range(1,len(lv)): lv[i]=max(lv[i],lv[i-1]-1)
open(os.path.join(d,'assets/mouth_env.js'),'w').write('window.MOUTH_ENV='+json.dumps(lv)+';')
print('mouth_env frames',len(lv))
