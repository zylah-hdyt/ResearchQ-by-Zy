# English dub (local Kokoro TTS). usage: python3 gen.py <voice> <prefix>; python3 asm.py <prefix> <out.wav>
# needs kokoro-v1.0.onnx + voices-v1.0.bin in cwd (github.com/thewh1teagle/kokoro-onnx releases, model-files-v1.0)
import sys,json,re,time,soundfile as sf,numpy as np
from kokoro_onnx import Kokoro
voice=sys.argv[1]; out=sys.argv[2]
k=Kokoro('kokoro-v1.0.onnx','voices-v1.0.bin')
src=open('/home/user/ResearchQ-by-Zy/video/yt-newfeat/en.js').read()
en=json.loads(src[src.index('['):src.rindex(']')+1])
vo=open('/home/user/ResearchQ-by-Zy/video/yt-newfeat/vo_words.js').read()
S=json.loads(vo[vo.index('{'):vo.rindex('}')+1])['sents']
meta=[];t0=time.time()
for i,t in enumerate(en):
    a,sr=k.create(t,voice=voice,speed=1.0,lang='en-us')
    sf.write(f'{out}_{i:02d}.wav',a,sr)
    meta.append((i,len(a)/sr,S[i]['t1']-S[i]['t0']))
    print(i,round(len(a)/sr,2),round(S[i]['t1']-S[i]['t0'],2),round(time.time()-t0),flush=True)
json.dump(meta,open(out+'_meta.json','w'))
