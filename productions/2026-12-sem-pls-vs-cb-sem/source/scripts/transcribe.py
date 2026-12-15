# Transcribe the VO with word timestamps (faster-whisper large-v3-turbo, CPU int8).
# Usage: python3 transcribe.py <audio> <out.json>
import json, sys, time, subprocess
import numpy as np
from faster_whisper import WhisperModel

src, out = sys.argv[1], sys.argv[2]
PROMPT = ("SEM-PLS, SmartPLS 4, PLS Algorithm, Outer Model, Inner Model, Bootstrapping, outer loading, "
          "Cronbach's Alpha, rho_A, Composite Reliability, AVE, HTMT, VIF, R-Square, F-Square, PLSpredict, "
          "Q-Square predict, RMSE, MAE, SRMR, CB-SEM, subsamples, t-statistic, p-value, confidence interval, "
          "one-tailed, two-tailed, Specific Indirect Effects, Zhao, Baron dan Kenny, two-stage approach, "
          "interaction term, Hair dan kawan-kawan, SEM-PLS Playbook, BAB 4.")
t = time.time()
m = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8", cpu_threads=4)
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-f', 's16le', '-ac', '1', '-ar', '16000', '-'],
                     capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0
segs, info = m.transcribe(audio, language="id", word_timestamps=True, vad_filter=True, beam_size=5,
                          condition_on_previous_text=True, initial_prompt=PROMPT)
res = {"language": info.language, "prob": info.language_probability, "duration": info.duration, "segments": []}
for s in segs:
    res["segments"].append({"start": s.start, "end": s.end, "text": s.text.strip(),
                            "words": [{"s": w.start, "e": w.end, "w": w.word} for w in s.words]})
    print(f"[{s.start:7.2f}-{s.end:7.2f}] {s.text.strip()}", flush=True)
json.dump(res, open(out, "w"), ensure_ascii=False, indent=1)
print("done in", round(time.time() - t), "s", flush=True)
