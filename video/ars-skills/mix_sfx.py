# python3 mix_sfx.py -> assets/vo/mix.wav : VO + SFX cues from sfx_events.json (Pixabay-licensed library), 58.7 s
import json,subprocess,numpy as np
SR=48000;L=int(58.7*SR)
def dec(p):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    return np.frombuffer(raw,np.float32).astype(np.float64)
vo=dec('assets/vo/vo_full.wav'); out=np.zeros(L); out[:len(vo)]=vo
cache={}
for e in json.load(open('sfx_events.json')):
    if e['n'] not in cache:
        a=dec(f"../sfx/library/{e['n']}.mp3"); cache[e['n']]=a/np.max(np.abs(a))*10**(-1/20)
    a=cache[e['n']]*10**(e['g']/20)
    if e['n']=='typing': m=min(len(a),int(1.7*SR)); a=a[:m]*np.linspace(1,0.5,m)
    s=max(0,int(e['t']*SR)); n=min(len(a),L-s); out[s:s+n]+=a[:n]
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_s24le','assets/vo/mix.wav'],input=out.tobytes(),check=True)
print('peak dBFS',20*np.log10(np.max(np.abs(out))))
