# mouth openness per 30 fps frame from the voice-over, for the lip sync
import subprocess, os, json, numpy as np
r = subprocess.run([os.path.expanduser('~/.local/ffmpeg/ffmpeg'), '-v', 'error', '-i', 'vo.wav', '-ar', '24000', '-ac', '1', '-f', 'f32le', '-'], capture_output=True).stdout
x = np.frombuffer(r, np.float32); n = 800
e = np.array([np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, len(x) - n, n)])
e = np.clip((e - .012) / (np.percentile(e, 82) - .012), 0, 1)
o, p = [], 0.
for v in e:
    p = max(v, p * .55); o.append(round(float(p if p > .04 else 0), 2))
open('mouth.js', 'w').write('window.MOUTH=' + json.dumps(o) + ';')
