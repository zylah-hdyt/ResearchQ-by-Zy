import json, sys, time, subprocess
import numpy as np
from faster_whisper import WhisperModel
src, out = sys.argv[1], sys.argv[2]
t=time.time()
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True,check=True).stdout
audio=np.frombuffer(raw,np.int16).astype(np.float32)/32768.0
segs, info = m.transcribe(audio, language="id", word_timestamps=True, vad_filter=True, beam_size=5,
                          condition_on_previous_text=True)
res={"language":info.language,"prob":info.language_probability,"duration":info.duration,"segments":[]}
for s in segs:
    res["segments"].append({"start":s.start,"end":s.end,"text":s.text.strip(),
        "words":[{"s":w.start,"e":w.end,"w":w.word} for w in s.words]})
    print(f"[{s.start:7.2f}-{s.end:7.2f}] {s.text.strip()}", flush=True)
json.dump(res, open(out,"w"), ensure_ascii=False, indent=1)
print("done in", round(time.time()-t), "s", flush=True)
