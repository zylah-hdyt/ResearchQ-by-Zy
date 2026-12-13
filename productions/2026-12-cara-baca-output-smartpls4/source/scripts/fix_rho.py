# Replace the mispronounced "Rho Underscore A" (3:03.83-3:04.90) with the correctly spoken "Rho A" from 3:11.39-3:11.94.
# Writes final/vo_fixed.wav and final/words_fixed.json (word timestamps shifted by the length difference).
import json, subprocess, numpy as np
SR = 48000
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', 'final/vo_master.wav', '-f', 's16le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
CUT_A, CUT_B = 183.83, 184.90      # remove: "Rho Underscore A,"
SRC_A, SRC_B = 191.39, 191.94      # source: "Rho A" (before "berada")
GAP = 0.08                          # short breath before "dan"
i = lambda t: int(round(t * SR))
def fade(seg, n_in, n_out):
    seg = seg.copy()
    if n_in: seg[:n_in] *= np.linspace(0, 1, n_in)
    if n_out: seg[-n_out:] *= np.linspace(1, 0, n_out)
    return seg
head = fade(x[:i(CUT_A)], 0, i(0.01))
rep = fade(x[i(SRC_A):i(SRC_B)], i(0.008), i(0.025))
tail = fade(x[i(CUT_B):], i(0.01), 0)
y = np.concatenate([head, rep, np.zeros(i(GAP), np.float32), tail])
delta = (len(rep) + i(GAP) - (i(CUT_B) - i(CUT_A))) / SR
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', 'final/vo_fixed.wav'],
               input=(np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes(), check=True)
d = json.load(open('final/words_raw.json'))
words = []
for s in d['segments']:
    for w in s['words']:
        if w['s'] >= CUT_B - 0.05:
            words.append({'s': w['s'] + delta, 'e': w['e'] + delta, 'w': w['w']})
        elif w['s'] >= CUT_A - 0.05:
            continue
        else:
            words.append(w)
        if CUT_A - 0.05 <= w['s'] < CUT_B - 0.05: pass
# insert the replacement words
words.append({'s': CUT_A, 'e': CUT_A + 0.3, 'w': ' Rho'})
words.append({'s': CUT_A + 0.3, 'e': CUT_A + 0.55, 'w': ' A,'})
words.sort(key=lambda w: w['s'])
json.dump({'duration': len(y) / SR, 'delta': delta, 'words': words}, open('final/words_fixed.json', 'w'), ensure_ascii=False)
print('delta', round(delta, 3), 'new duration', round(len(y) / SR, 2))
