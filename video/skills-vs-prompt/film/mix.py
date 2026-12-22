#!/usr/bin/env python3
"""python3 -I mix.py silent.mp4 out.mp4 : user's VO + SFX (user library, each sample at most twice) -> -14 LUFS, TP <= -1."""
import sys, os, json, re, subprocess
import numpy as np

H = os.path.dirname(os.path.abspath(__file__)); FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg'); SR = 48000
S = os.path.join(H, '../../sfx/user/'); VO = os.path.join(H, '../vo/vo_full.wav')
W = os.path.join(os.environ.get('TMPDIR', '/tmp'), 'rqskills/'); os.makedirs(W, exist_ok=True)

M = 'pack2/MY PACK/'; D = 'pack2/drive-download-20250624T042404Z-1-001/'; E = 'pack2/SFX/Essential Sound Pack/'
I = 'pack2/SFX 2/'; R = 'pack2/Riser Khusus/Ping Boom Major_Minor/Ping Boom Major_Minor '
POOL = {
    'whoosh': ['whoosh.wav', 'swoosh.wav', 'streak.wav', M + 'Whoosh/Copy of Reverse Suction Whoosh 03.wav',
               M + 'Whoosh/Copy of Reverse Suction Whoosh 04.wav', M + 'Whoosh/Copy of Reverse Suction Whoosh 08.wav',
               M + 'Whoosh/Copy of Reverse Suction Whoosh 10.wav', M + 'Whoosh/Copy of Whoosh Airy Suction 01.wav',
               M + 'Whoosh/Copy of Whoosh Flange 03.wav', M + 'Whoosh/Copy of SFX Whoosh Magical 01.wav',
               'pack2/SFX/Woosh Sound Effects/Sound Effect 5.wav', 'pack2/SFX/Music/mixkit-fast-small-sweep-transition-166.wav',
               E + 'Swoosh/SFX- Swoosh01.mp3', E + 'Swoosh/SFX- Swoosh12.mp3', E + 'Swoosh/SFX- Swoosh14.mp3',
               D + 'SFX- Swoosh03.mp3', D + 'Trail Swoosh.mp3', D + 'Short Swoosh Sound Effect ( By Ashish Editz )_01.mp3',
               D + 'Side Swoosh Sound Effect By Techno.mp3', D + 'Flash Swoosh Sound Effect ( By Ashish Editz )_01.mp3',
               D + 'Deep Swoosh Sound Effect ( By Ashish Editz )_01.mp3', I + 'Transisi - Whoosh Sedang.mp3',
               I + 'Transisi - Whoosh Lembut Halus.mp3', I + 'Transisi - Whoosh Lembut Singkat.mp3',
               M + 'Reverse Suction/Copy of Reverse Suction 22.wav', M + 'Reverse Suction/Copy of Reverse Suction 01.wav',
               'pack2/SFX/random/Whoosh Sound Effect HD _ No Copyright.mp3', D + 'Whip Low Sound Effect ( By Ashish Editz )_01.mp3'],
    'hit': ['impact.wav', 'thump.wav', M + 'Hit/Hit 3.mp3', R + 'A.wav', R + 'D#_Eb.wav', R + 'G.wav',
            M + 'Hit/Hit 2.mp3', D + 'Punch With Bass Sound Effect By Techno.mp3'],
    'pop': ['pop.wav', M + 'Pops/Pop Bubble Sound Effect.mp3', M + 'Pops/MA_Jaras72_Cute_Little_Pops_4.wav',
            M + 'Speech Bubble/MA_ThreeStateAudio_SpeechBubbles_01.wav', 'pack2/SFX/Menu/gta-menu.mp3',
            M + 'Beep/Beep.mp3', I + 'UI - Tombol UI Sentuh Kaca Halus.wav', E + 'Ui Sound/SFX- Ui01.mp3',
            E + 'Ui Sound/SFX- Ui05.mp3', E + 'Ui Sound/SFX- Ui07.mp3', E + 'Ui Sound/SFX- Ui08.mp3',
            D + 'SFX- Ui09.mp3', 'pack2/SFX/Ui Sound/SFX- Ui03.mp3', 'clunk.wav', I + 'UI - Nada Notifikasi HP 02.mp3',
            'pack2/SFX/Swoosh/SFX- Swoosh18.mp3'],
    'click': ['click.wav', M + 'Random Mix/mouse click.mp3', I + 'Elektronik - Tombol Senter Klik Nyala Mati.mp3',
              M + 'Safety Cable/Safety Cable Fasteners 1.mp3', D + 'Shutter.mp3',
              M + 'Shutter/Shutter Click sound effect (no copyright ).mp3', M + 'Safety Cable/Safety Cable Fasteners 3.wav',
              M + 'Camera/Camera Shutter_01.wav', D + 'Screenshot Sound Effects ( By Ashish Editz ) .mp3',
              D + 'Camera Shutter 3.mp3', 'tick.wav'],
    'keys': ['keys.wav', D + 'Text Readout Sound Effect ( By Ashish Editz )_01.mp3', M + 'Digital Caunt/Digital counting.mp3',
             'ticks.wav', M + 'Display Digit/Display Digits 4.wav', 'glitch.wav'],
    'ding': ['ding.wav', 'notif.wav', 'ping.wav', M + 'Random Mix/correct sfx.mp3', M + 'iPhone/iPhone Notification Sound Effect.mp3',
             I + 'UI - Notifikasi Pesan Terkirim Klasik.mp3', D + 'Notification Bell Sound Effect ( By Ashish Editz )_01.mp3',
             M + 'MA_Floraphonic_Arcade_Bonus_Sequence/MA_Floraphonic_Arcade_Bonus_Sequence_4.wav'],
    'error': [M + 'Random Mix/wrong answer.mp3', 'pack2/SFX/error/error-126627.mp3'],
    'paper': ['pack2/SFX/random/Page Flip Sound Effect  No copyrhgt ...sound effect LNC.mp3',
              I + 'Kertas - Membalik Halaman Kertas Tebal.mp3', I + 'Kertas - Stempel Karet Dokumen Tunggal.mp3',
              I + 'Kertas - Spidol Mencoret Kardus Singkat.mp3'],
    'shimmer': ['shimmer.wav', 'pack2/SFX/Lighting/Shimmering Light 02.mp3', I + 'Magic - Kilau Mantra Penyembuhan Surgawi 01.mp3',
                D + 'Magic Spell Sound Effect ( By Ashish Editz )_01.mp3'],
    'riser': [M + 'Riser/Copy of Riser Short 01.wav', M + 'Riser/ES_Riser Suction 5 - SFX Producer.mp3'],
}
# level of the loudest 250 ms of each cue against the voice, dB
LEVEL = {'whoosh': -6, 'hit': -3, 'pop': -6, 'click': -4, 'keys': -8, 'ding': -6, 'error': -7, 'paper': -6, 'shimmer': -8, 'riser': -8}
CUT = {'whoosh': 1.5, 'hit': 2.4, 'pop': .9, 'click': .7, 'keys': 1.5, 'ding': 1.4, 'error': 1.0, 'paper': 1.3, 'shimmer': 1.8, 'riser': 1.8}
RANK = ['hit', 'error', 'ding', 'riser', 'click', 'paper', 'shimmer', 'whoosh', 'keys', 'pop']


def load(p, af='anull'):
    r = subprocess.run([FF, '-v', 'error', '-i', p, '-af', af, '-ar', str(SR), '-ac', '2', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).reshape(-1, 2).copy()


info = json.load(open(H + '/info.json')); DUR = info['total']; N = int(DUR * SR)
words = json.loads(open(H + '/words.js').read().split('=', 1)[1].rstrip(';\n'))
norm = lambda s: re.sub(r'[^a-z0-9]', '', s.lower())


def said(phrase, after=0):
    k = [norm(x) for x in phrase.split()]
    for i in range(len(words)):
        if words[i][1] >= after and [norm(w[0]) for w in words[i:i + len(k)]] == k:
            return words[i][1]
    sys.exit('not said: ' + phrase)


# ---- cue list: (time, kind, align_on_peak)
cues = []
story = [c for c in info['sfx']]
for i, (t0, t1, bg, tr) in enumerate(info['sc']):
    own = [c for c in story if t0 - .01 <= c[0] < t1 - .12]
    if any(c[1] == 'whoosh' for c in own):
        cues.append((t0 + .15, 'hit', True))
    elif tr:
        cues.append((t0 + (tr[1] or .5) * .5, 'whoosh', True))
    elif not own and i % 2:
        cues.append((t0 + .2, 'pop', False))
for t, name, _ in story:
    if name in ('click', 'keys', 'pop', 'ding', 'tick'):
        cues.append((t, 'keys' if name == 'tick' else name, False))
for phrase, kind, off in [
        ('Claude skills, bedanya', 'shimmer', 0), ('satu kalimat, rangkum', 'ding', .9), ('Lupa menuliskan satu', 'error', 1.6),
        ('Aku punya laporan', 'paper', .2), ('Kamu berikan satu', 'paper', .3), ('buku panduan', 'paper', 0), ('Menemukan yang relevan', 'ding', .1),
        ('Sebelum membandingkan', 'riser', -1.3), ('Totalnya sekitar', 'ding', .4), ('Tapi ingat, tidak', 'error', .1),
        ('isi, kompatibilitas', 'ding', .3), ('relevansinya', 'ding', .4), ('Claude bisa membantu', 'shimmer', 0),
        ('Ketiga, menggunakan skill', 'shimmer', .1), ('Didalamnya tersedia', 'riser', -1.3), ('Judul generator,', 'pop', 0),
        ('SPSS doctor,', 'pop', 0), ('tugasnya sering diulang', 'ding', .2), ('format hasilnya harus', 'ding', .3),
        ('instruksinya cukup panjang', 'ding', .3), ('dua hal yang saling', 'error', .2), ('Jangan menambahkan angka', 'paper', .1),
        ('Kuncinya adalah', 'shimmer', .2), ('Dan menariknya', 'shimmer', .1), ('Jangan lupa subscribe', 'riser', -1.4)]:
    cues.append((said(phrase) + off, kind, kind == 'riser'))

keep = []
for c in sorted(cues, key=lambda c: (RANK.index(c[1]), c[0])):
    if all(abs(c[0] - k[0]) >= .45 for k in keep):
        keep.append(c)
keep.sort()

vo = load(VO, 'highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140,alimiter=limit=0.7:level=false')
out = np.zeros((N, 2), np.float32); out[:min(N, len(vo))] += vo[:N]
speech = vo[np.abs(vo[:, 0]) > .02]
voice = 20 * np.log10(np.sqrt((speech ** 2).mean()))
cache, used, sfx, rel, skipped, missing = {}, {}, np.zeros_like(out), [], 0, {}
for t, kind, on_peak in keep:
    free = [p for p in POOL[kind] if used.get(p, 0) < 2]
    if not free:
        skipped += 1
        missing[kind] = missing.get(kind, 0) + 1
        continue
    name = min(free, key=lambda p: (used.get(p, 0), POOL[kind].index(p)))
    used[name] = used.get(name, 0) + 1
    if (name, kind) not in cache:
        a = load(S + name)
        loud = np.nonzero(np.abs(a).max(1) > np.abs(a).max() * .08)[0]
        a = a[loud[0]:][:int(CUT[kind] * SR)].copy()
        f = min(len(a), int(.15 * SR)); a[-f:] *= np.linspace(1, 0, f)[:, None]
        win = int(.25 * SR)
        p = np.convolve((a ** 2).mean(1), np.ones(win) / win, 'same') if len(a) > win else np.array([(a ** 2).sum() / 2 / win])
        g = 10 ** ((voice + LEVEL[kind] - 10 * np.log10(p.max() + 1e-12)) / 20)
        a *= min(g, .75 / np.abs(a).max())
        cache[(name, kind)] = (a, int(np.argmax(p)) / SR if len(a) > win else 0)
    a, peak = cache[(name, kind)]
    i = max(0, int((t - (min(peak, 1.5 if kind == 'riser' else .5) if on_peak else 0)) * SR))
    a = a[:N - i]; sfx[i:i + len(a)] += a
    rel.append(20 * np.log10(np.abs(a).max() + 1e-9) - 20 * np.log10(np.abs(speech).max()))
out += sfx
print('sfx cues %d (%.2f/s), samples used %d, max uses %d, skipped %d' % (len(rel), len(rel) / DUR, len(used), max(used.values()), skipped),
      '| cue peak vs voice peak dB: median %.1f' % np.median(rel))
json.dump(sorted(used.items()), open(W + 'sfx_used.json', 'w'), indent=1)
f = int(1.0 * SR); out[-f:] *= np.linspace(1, 0, f)[:, None]
raw = W + 'mix.f32'; out.tofile(raw); IN = ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw]


def meas(x):
    r = subprocess.run([FF, '-nostats', '-i', x, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    r = r[r.rfind('Integrated'):]
    return [float(re.search(k + r':\s+(-?[\d.]+)', r).group(1)) for k in ('I', 'LRA', 'Peak')]


p = subprocess.run([FF, '-nostats'] + IN + ['-af', 'loudnorm=I=-14:TP=-1.6:LRA=7:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
m = json.loads(p[p.rfind('{'):p.rfind('}') + 1]); gain = -14 - float(m['input_i'])
for _ in range(3):
    af = f'volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.80:attack=4:release=60:level=false,aresample=48000'
    subprocess.run([FF, '-y', '-v', 'error'] + IN + ['-af', af, W + 'master.wav'], check=True)
    q = meas(W + 'master.wav'); gain += -14 - q[0]
    if abs(q[0] + 14) < .25:
        break
print('master I/LRA/TP', q, '| left silent (pool used up):', missing)
if len(sys.argv) > 2:
    subprocess.run([FF, '-y', '-v', 'error', '-i', sys.argv[1], '-i', W + 'master.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                    '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', '-t', str(DUR), sys.argv[2]], check=True)
    print('file I/LRA/TP', meas(sys.argv[2]))
