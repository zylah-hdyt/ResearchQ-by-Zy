# python3 video/engine/shorts/mix.py video/<slug> <total_s> [--no-sfx] -> <slug>/assets/vo/mix.wav (VO + SFX cues, 48 kHz mono)
import json,subprocess,sys,os,numpy as np
d=sys.argv[1]; T=float(sys.argv[2]); SR=48000; L=int(T*SR); lib=os.path.join(os.path.dirname(__file__),'../../sfx/library')
# SFX_LIB=user -> the user's own pack video/sfx/user/*.wav, library cue names mapped onto it
USER=os.environ.get('SFX_LIB')=='user'; UMAP={'whoosh-short':'whoosh','whoosh':'whoosh','whoosh-cinematic':'streak','click-soft':'click','click':'click','pop':'pop','ping':'ping','sparkle':'shimmer','typing':'keys','key-press':'keys','impact-bass-1':'impact','impact-bass-2':'thump','riser':'riser','chime':'ding','notification':'notif','glitch-1':'glitch'}
def sfxpath(n): return os.path.join(os.path.dirname(__file__),'../../sfx/user',UMAP.get(n,n)+'.wav') if USER else os.path.join(lib,n+'.mp3')
def dec(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).astype(np.float64)
vo=dec(os.path.join(d,'assets/vo/vo_full.wav'))[:L]; out=np.zeros(L); out[:len(vo)]=vo; cache={}
if '--no-sfx' not in sys.argv and os.path.exists(os.path.join(d,'sfx_events.json')):
    for e in json.load(open(os.path.join(d,'sfx_events.json'))):
        if e['n'] not in cache: a=dec(sfxpath(e['n'])); cache[e['n']]=a/np.max(np.abs(a))*10**(-1/20)
        a=cache[e['n']]*10**(e['g']/20)
        if e['n']=='typing': m=min(len(a),int(1.7*SR)); a=a[:m]*np.linspace(1,0.5,m)
        s=max(0,int(e['t']*SR)); n=min(len(a),L-s); out[s:s+n]+=a[:n]
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','1','-i','-','-c:a','pcm_s24le',os.path.join(d,'assets/vo/mix.wav')],input=out.tobytes(),check=True)
print('mix peak dBFS %.1f'%(20*np.log10(np.max(np.abs(out)))))
