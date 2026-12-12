import sys, re, json, difflib
from faster_whisper import WhisperModel
S=sys.argv[1]; srt=sys.argv[2]
ref=" ".join(l for b in open(srt).read().strip().split("\n\n") for l in b.split("\n")[2:])
norm=lambda s: re.sub(r"[^a-z0-9 ]"," ",s.lower()).split()
m=WhisperModel("mobiuslabsgmbh/faster-whisper-large-v3-turbo", device="cpu", compute_type="int8")
for v in sys.argv[3:]:
    import subprocess, numpy as np
    x=np.frombuffer(subprocess.run(["ffmpeg","-loglevel","error","-i",f"{S}/dub/vo_en_{v}.wav","-ac","1","-ar","16000","-f","f32le","-"],capture_output=True).stdout,np.float32)
    segs,_=m.transcribe(x, language="en", beam_size=1, vad_filter=True)
    hyp=" ".join(s.text for s in segs)
    open(f"{S}/dub/asr_{v}.txt","w").write(hyp)
    r,h=norm(ref),norm(hyp); sm=difflib.SequenceMatcher(a=r,b=h,autojunk=False)
    errs=sum(max(i2-i1,j2-j1) for op,i1,i2,j1,j2 in sm.get_opcodes() if op!="equal")
    print(f"{v}: WER≈{errs/len(r):.1%}  ({len(r)} ref words)")
    for op,i1,i2,j1,j2 in sm.get_opcodes():
        if op!="equal" and max(i2-i1,j2-j1)>=1:
            print(f"   {op:7} script: {' '.join(r[i1:i2])!r:40} heard: {' '.join(h[j1:j2])!r}")
