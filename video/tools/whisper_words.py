#!/usr/bin/env python3
"""Word timestamps from a VO with faster-whisper (model 'small' is cached in the image; offline).
usage: python3 -I video/tools/whisper_words.py <audio> [lang=id]  -> prints JSON [[word, start, end], ...]
Audio is decoded with ffmpeg and passed as an array: the installed PyAV 19 breaks faster-whisper's own decoder.
Accuracy is about +-0.2 s; vo.py speech spans stay the reference for caption timing."""
import json,os,subprocess,sys,numpy as np
os.environ.setdefault('HF_HUB_OFFLINE','1')
from faster_whisper import WhisperModel
ff=os.path.expanduser('~/.local/ffmpeg/ffmpeg'); ff=ff if os.path.exists(ff) else 'ffmpeg'
x=np.frombuffer(subprocess.run([ff,'-v','error','-i',sys.argv[1],'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32)
seg,_=WhisperModel('small',device='cpu',compute_type='int8').transcribe(x,language=(sys.argv[2] if len(sys.argv)>2 else 'id'),word_timestamps=True)
print(json.dumps([[w.word.strip(),round(float(w.start),2),round(float(w.end),2)] for s in seg for w in s.words],ensure_ascii=False))
