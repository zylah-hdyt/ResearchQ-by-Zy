"""Gabungkan SFX MILIK SENDIRI jadi satu track.
  python3 sfx.py daftar <folder_sfx>                      -> lihat file yang dikenali per kategori
  python3 sfx.py mix cues.json <durasi> audio.wav <folder_sfx>
cues.json: [{"t": 0.2, "sfx": "pop"}, {"t": 1.4, "sfx": "nama-file-tanpa-ekstensi", "vol": 0.3}]
Kategori WAJIB ada di setiap video: tap, pop, ding (bell), klik. Jumlah SFX tidak dibatasi."""
import sys, json, wave, subprocess, pathlib
import numpy as np
SR = 48000
# urutan = prioritas: file yang biasa dipakai user di depan
WAJIB = {'tap': ['sentuh kaca', 'tap', 'tab'], 'pop': ['pop bubble', 'pop'],
         'ding': ['correct sfx', 'notification bell', 'ding', 'bell'], 'klik': ['mouse click', 'klik', 'click']}
def library(folder):
    files = sorted(p for p in pathlib.Path(folder).rglob('*') if p.suffix.lower() in ('.wav', '.mp3', '.m4a', '.ogg', '.aac', '.flac'))
    if not files: sys.exit(f'GAGAL: tidak ada file suara di {folder}. Minta user upload SFX-nya.')
    cat = {k: list(dict.fromkeys(p for w in keys for p in files if w in p.stem.lower())) for k, keys in WAJIB.items()}
    return files, cat
def load(path, vol):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype='<f4').astype(float)
    return x / (np.max(np.abs(x)) or 1) * vol          # puncak diseragamkan, suara voiceover tetap di depan
def mix(cue_file, dur, out, folder):
    cues = json.load(open(cue_file)); dur = float(dur); files, cat = library(folder)
    stem = {p.stem.lower(): p for p in files}; used, err = set(), []
    y = np.zeros(int(dur * SR))
    for c in cues:
        name = c['sfx'].lower()
        p = stem.get(name) or (cat.get(name) or [None])[0]
        if p is None: err.append(f"SFX '{c['sfx']}' tidak ada di folder"); continue
        if not 0 <= c['t'] < dur: err.append(f"detik {c['t']} di luar durasi"); continue
        used |= {k for k, v in cat.items() if p in v}
        i = int(c['t'] * SR); x = load(p, c.get('vol', 0.2))[:y.size - i]; y[i:i+x.size] += x
    err += [f"SFX wajib '{k}' belum dipakai" + ('' if cat[k] else ' (filenya juga tidak ditemukan, tanya user)') for k in WAJIB if k not in used]
    if err: sys.exit('GAGAL:\n- ' + '\n- '.join(err))
    y *= min(1, 0.9 / (np.max(np.abs(y)) or 1))        # cegah pecah kalau bunyi bertumpuk
    with wave.open(out, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y * 32767).astype('<i2').tobytes())
    print(f'OK: {len(cues)} SFX -> {out}')
if __name__ == '__main__':
    if sys.argv[1] == 'daftar':
        files, cat = library(sys.argv[2])
        for k, v in cat.items(): print(f'{k}:', ', '.join(p.name for p in v) or 'TIDAK ADA')
        print('lainnya:', ', '.join(p.name for p in files if not any(p in v for v in cat.values())))
    elif sys.argv[1] == 'mix': mix(*sys.argv[2:6])
