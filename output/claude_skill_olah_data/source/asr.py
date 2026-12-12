import soundfile as sf, json
from faster_whisper import WhisperModel
a,sr=sf.read('in/vo16.wav',dtype='float32')
m=WhisperModel('medium',device='cpu',compute_type='int8')
segs,_=m.transcribe(a,language='id',word_timestamps=True,beam_size=5,initial_prompt="SPSS Doctor, SmartPLS Doctor, BAB 4 Writer, AI Detection Reducer, Claude Skill, ResearchQ, Cronbach Alpha, PROCESS Macro, AVE, HTMT, outer model, inner model, Hair.")
out=[]
for s in segs:
  for w in s.words: out.append([round(w.start,2),round(w.end,2),w.word.strip()])
json.dump(out,open('asr.json','w'),ensure_ascii=False)
print(' '.join(f"{w[2]}@{w[0]}" for w in out))
