#!/usr/bin/env python3
"""Bundle every SFX the project has into one zip with a readable index.

python3 -I video/sfx/build_pack.py <uploads_dir> <out_dir>

Sources (all local; user files stay gitignored, the zip goes to out/ which is gitignored too):
  aqm / tsbte / refcue : the user's uploaded zips (<uploads_dir>/*AQM_SFX*, *Thesoundbehindtheedit*, *Reference_SFX_Cue*)
  engine               : video/sfx/user/*.wav (trimmed copies the engine mixes)
  lib                  : video/sfx/library (Pixabay licence, licensed)
  synth                : video/sfx/*.wav (original, synthesised)
Output: <out_dir>/ResearchQ_SFX_Pack/<category>/<src>_<name>.<ext> + INDEX.md/.csv/.json + BACA_DULU.txt, and the zip.
"""
import csv, glob, hashlib, json, os, re, shutil, subprocess, sys, zipfile

SFX = os.path.dirname(os.path.abspath(__file__))
UP, OUT = sys.argv[1], sys.argv[2]
PACK = os.path.join(OUT, 'ResearchQ_SFX_Pack')
TMP = os.path.join(OUT, '_unz')
shutil.rmtree(PACK, ignore_errors=True); shutil.rmtree(TMP, ignore_errors=True)
os.makedirs(PACK); os.makedirs(TMP)

CATS = [  # (folder, label, keywords) first match = primary folder
    ('musik-mix-panjang', 'Musik / mix panjang (bukan SFX pendek)', ['minute mix', '30 sec', 'paro', 'motivation', 'neon blade', 'long suspense']),
    ('suspense-horor', 'Suspense / horor / jumpscare', ['horor', 'jumpscare', 'suspense', 'empact']),
    ('komedi-reaksi', 'Komedi / reaksi / meme', ['fart', 'hmmm', 'huh', 'party horn', 'anime', 'wrong answer', 'correct', 'yeet', 'awww', 'yeyy', 'kartun', 'fail_1', 'fail 1', 'comedy', 'cartoon', 'flexatone', 'tuwiwi', 'arcade', 'bonus']),
    ('ledakan-api-listrik', 'Ledakan / api / listrik / angin', ['explosion', 'fire', 'electric', 'listrik', 'lighting', 'lightning', 'wind', 'teleport', 'liquid', 'splat', 'glass']),
    ('kertas', 'Kertas (sobek / balik halaman)', ['paper', 'kertas', 'page flip', 'crumble', 'rip', 'rustle']),
    ('kamera', 'Kamera / shutter / flash', ['camera', 'flash', 'shutter', 'focusing', 'screenshot']),
    ('glitch',        'Glitch / error',            ['glitch', 'buzz', 'error', 'static', 'noise']),
    ('bel-notifikasi', 'Notifikasi / bel / ding',  ['notification', 'notif', 'ping', 'ding', 'chime', 'bling', 'chirp', 'bell', 'beep', 'alarm', 'iphone']),
    ('riser',         'Riser (naik sebelum reveal)', ['riser', 'rising', 'buildup', 'deep breath']),
    ('transisi',      'Transisi (whoosh / swipe)', ['whoosh', 'woosh', 'swish', 'swipe', 'swoosh', 'zip', 'streak', 'scrub', 'suction', 'sweep', 'zhwoop', 'whip', 'stinger', 'transisi']),
    ('benturan',      'Benturan / thud / impact',  ['thud', 'thump', 'impact', 'clunk', 'crunch', 'clink', 'landing', 'clack', 'crash', 'hit', 'slam', 'drop', 'boom', 'scrape', 'punch', 'pukul', 'logam']),
    ('pop',           'Pop / bubble',              ['pop', 'bubble', 'watery']),
    ('kilau',         'Kilau / shimmer',           ['shimmer', 'sparkle', 'tinkle', 'crystalline', 'kilau', 'magic']),
    ('klik-ketik',    'Klik / tap / ketik',        ['click', 'tap', 'tick', 'key', 'typing', 'button', 'stutter', 'ratchet', 'wheel', 'ui', 'menu', 'digit', 'count', 'speech bubble', 'cable', 'tape', 'tombol', 'spidol', 'stempel', 'text readout']),
    ('ambient-lain',  'Ambient / mesin / lain',    ['engine', 'tire', 'screech', 'wave', 'spray', 'snow', 'icy', 'splash', 'hum', 'drifting', 'alam', 'ambience', 'kendaraan', 'lift', 'langkah', 'benda', 'elektronik', 'miscellaneous', 'alien', 'rustle']),
]
LABEL = {c[0]: c[1] for c in CATS}; LABEL['lain'] = 'Lain-lain'


def classify(text):
    t = text.lower(); hits = [c[0] for c in CATS if any(k in t for k in c[2])]
    return (hits[0] if hits else 'lain'), hits


def probe(path):
    d = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout.strip()
    v = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    mx = re.search(r'max_volume: (-?[\d.]+) dB', v); mn = re.search(r'mean_volume: (-?[\d.]+) dB', v)
    return round(float(d), 2), (float(mx.group(1)) if mx else None), (float(mn.group(1)) if mn else None)


def md5(p):
    return hashlib.md5(open(p, 'rb').read()).hexdigest()


items = []  # dict: src, srcname, orig, path, desc, note

def add_zip(pattern, src, srcname, note):
    zs = sorted(glob.glob(os.path.join(UP, '**', pattern), recursive=True))
    if not zs: print('missing', pattern); return
    d = os.path.join(TMP, src); os.makedirs(d); zipfile.ZipFile(zs[0]).extractall(d)
    desc = {}
    for rd in glob.glob(d + '/**/README.txt', recursive=True):
        for ln in open(rd, encoding='utf-8'):
            m = re.match(r'^(\S+\.wav) — (.+)$', ln.strip())
            if m: desc[m.group(1)] = m.group(2)
    for ij in glob.glob(d + '/**/*.json', recursive=True):
        j = json.load(open(ij)); rows = j.get('effects') or j.get('cues') or []
        for r in rows:
            if r.get('file') and r.get('description'): desc.setdefault(r['file'], r['description'])
    for f in sorted(glob.glob(d + '/**/*.wav', recursive=True)):
        n = os.path.basename(f); items.append(dict(src=src, srcname=srcname, orig=n, path=f, desc=desc.get(n, n[:-4].replace('_', ' ')), note=note))

add_zip('*AQM_SFX*.zip', 'aqm', 'Video 9:16 yang lo upload (AQM)', 'Potongan dari mix video; bisa ada sisa suara lain')
add_zip('*Thesoundbehindtheedit*.zip', 'tsbte', 'Video "The sound behind the edit"', 'Potongan dari mix video; ada musik pelan di bawahnya, bisa terdengar')
add_zip('*Reference_SFX_Cue_Clips*.zip', 'refcue', 'Video referensi 26 detik (VO + SFX)', 'Potongan kasar dari mix penuh, label kurang pasti; buat dengar karakter dan timing, bukan stem bersih')

# engine copies (trimmed by sfxprep); skip identical files already in zips
have = {md5(i['path']) for i in items}
eng_desc = {'click': 'Klik UI singkat', 'tick': 'Tick kecil', 'ticks': 'Beberapa tick berurutan', 'keys': 'Ketikan keyboard', 'pop': 'Pop', 'ding': 'Ding / bel',
            'notif': 'Notifikasi', 'ping': 'Ping tinggi', 'shimmer': 'Kilau shimmer', 'whoosh': 'Whoosh', 'swoosh': 'Swoosh', 'streak': 'Streak / sapuan cepat',
            'thump': 'Thump rendah', 'impact': 'Benturan', 'clunk': 'Clunk berat', 'glitch': 'Glitch', 'riser': 'Riser naik'}
for f in sorted(glob.glob(os.path.join(SFX, 'user', '*.wav'))):
    if md5(f) in have: continue
    n = os.path.basename(f); items.append(dict(src='engine', srcname='Klip yang dipakai engine video', orig=n, path=f, desc=eng_desc.get(n[:-4], n[:-4]), note='Salinan terpotong dari upload lo (dipakai mixer)'))

man = json.load(open(os.path.join(SFX, 'library', 'manifest.json')))
for k, v in man.items():
    items.append(dict(src='lib', srcname='Library berlisensi (Pixabay)', orig=v['file'], path=os.path.join(SFX, 'library', v['file']), desc=v['description'].split(' — ')[0] + ' — ' + (v['description'].split(' — ')[1] if ' — ' in v['description'] else ''), note='Lisensi Pixabay: boleh dipakai komersial, jangan dijual atau dibagikan sebagai file lepas'))

synth = {'whoosh_short': 'Whoosh pendek terang', 'whoosh_long': 'Whoosh panjang', 'swipe_soft': 'Swipe lembut gelap', 'pop': 'Pop bubble', 'tick': 'Tick kecil', 'thump_soft': 'Thump lembut',
         'riser': 'Riser 1.2 detik', 'ding': 'Ding dua nada', 'click': 'Klik UI'}
for n, d in synth.items():
    f = os.path.join(SFX, n + '.wav')
    if os.path.exists(f): items.append(dict(src='synth', srcname='Buatan sendiri (disintesis, bebas pakai)', orig=n + '.wav', path=f, desc=d, note='Sintetis, agak berdesis'))


# ---- pack2: the user's big "SOUND EFFECTS" upload, extracted to video/sfx/user/pack2 (local, gitignored)
P2 = os.path.join(SFX, 'user', 'pack2')
SKIP_DIRS = ('NO COPYRIGHT MUSIC',)  # full songs, not SFX
if os.path.isdir(P2):
    have = {md5(i['path']) for i in items}
    for f in sorted(glob.glob(P2 + '/**/*', recursive=True)):
        if not os.path.isfile(f) or os.path.splitext(f)[1].lower() not in ('.wav', '.mp3'): continue
        rel = os.path.relpath(f, P2)
        if any(d in rel for d in SKIP_DIRS): continue
        h = md5(f)
        if h in have: continue
        have.add(h)
        base = re.sub(r'^(Copy of |y2mate\.com - )', '', os.path.splitext(os.path.basename(f))[0])
        folder = os.path.dirname(rel).replace('MY PACK/', '').replace('Essential Sound Pack/', '').replace('drive-download-20250624T042404Z-1-001', 'drive')
        items.append(dict(src='pack2', srcname='Upload besar "SOUND EFFECTS" (folder: %s)' % (folder or '-'), orig=os.path.basename(f), path=f, desc=base + ((' [' + folder + ']') if folder else ''), note='Bukan stem dari video; nama dari file asli, level belum disamakan'))

rows = []
for it in items:
    prim, tags = classify(it['orig'] + ' ' + it['desc'])
    ext = os.path.splitext(it['orig'])[1]
    name = f"{it['src']}_" + re.sub(r'[^A-Za-z0-9._-]+', '_', it['orig'])
    dst = os.path.join(PACK, prim); os.makedirs(dst, exist_ok=True)
    shutil.copy2(it['path'], os.path.join(dst, name))
    dur, mx, mn = probe(it['path'])
    rows.append(dict(file=f'{prim}/{name}', category=prim, tags=','.join(tags), source=it['srcname'], duration_s=dur, peak_db=mx, mean_db=mn, description=it['desc'], note=it['note']))

rows.sort(key=lambda r: (r['category'], r['file']))
json.dump(rows, open(os.path.join(PACK, 'INDEX.json'), 'w'), ensure_ascii=False, indent=1)
with open(os.path.join(PACK, 'INDEX.csv'), 'w', newline='', encoding='utf-8') as fh:
    w = csv.DictWriter(fh, fieldnames=list(rows[0].keys())); w.writeheader(); w.writerows(rows)

md = ['# Indeks SFX ResearchQ', '', f'Total {len(rows)} file. Durasi dan level (peak/mean, dB) diukur pakai ffmpeg, **bukan didengar**. Kolom "Catatan" penting: sebagian file adalah potongan dari mix video, bukan stem bersih.', '']
md += ['## Cari cepat', '',
       '| Kebutuhan | Folder | Coba file |', '|---|---|---|',
       '| Klik tombol Subscribe | `klik-ketik/` | `engine_click.wav`, `synth_click.wav`, `aqm_02_button_clicks.wav` |',
       '| Bunyi lonceng / notifikasi | `bel-notifikasi/` | `engine_ding.wav`, `engine_notif.wav`, `aqm_01_notification_ping.wav` |',
       '| Pergantian adegan | `transisi/` | `engine_whoosh.wav`, `engine_swoosh.wav` |',
       '| Angka naik / hitung | `klik-ketik/` | `engine_ticks.wav` |',
       '| Ngetik prompt | `klik-ketik/` | `engine_keys.wav`, `aqm_03_keyboard_clicks.wav` |',
       '| Kartu mendarat | `benturan/` | `engine_thump.wav`, `synth_thump_soft.wav` |',
       '| Teks / ikon muncul | `pop/` | `engine_pop.wav`, `aqm_08_watery_pops.wav` |', '']
cur = None
for r in rows:
    if r['category'] != cur:
        cur = r['category']; n = sum(1 for x in rows if x['category'] == cur)
        md += ['', f"## {LABEL[cur]} ({n})", '', '| File | Detik | Peak dB | Deskripsi | Sumber | Catatan |', '|---|---|---|---|---|---|']
    md.append(f"| `{r['file'].split('/',1)[1]}` | {r['duration_s']} | {r['peak_db']} | {r['description']} | {r['source']} | {r['note']} |")
open(os.path.join(PACK, 'INDEX.md'), 'w', encoding='utf-8').write('\n'.join(md) + '\n')

open(os.path.join(PACK, 'BACA_DULU.txt'), 'w', encoding='utf-8').write(
"""PAKET SFX RESEARCHQ
===================
Isi: semua SFX yang ada di proyek, dikelompokkan per JENIS (folder), bukan per sumber.
Nama file diawali kode sumber:
  aqm_    potongan dari video 9:16 yang lo upload
  tsbte_  potongan dari video "The sound behind the edit"
  refcue_ potongan dari video referensi 26 detik
  engine_ klip yang dipakai mixer video (salinan terpotong dari upload lo)
  lib_    library berlisensi Pixabay
  synth_  buatan sendiri (disintesis)
  pack2_  upload besar "SOUND EFFECTS" (nama asli dirapikan)

Baca INDEX.md (tabel, ada durasi dan level) atau INDEX.csv / INDEX.json (buat dibaca program).

Catatan jujur:
- Potongan aqm_, tsbte_, refcue_ diambil dari mix video, bukan stem terisolasi. Bisa ada sisa musik atau suara lain.
- Durasi dan level diukur mesin, belum didengar.
- Semua file dari upload lo hanya untuk dipakai sendiri. Jangan dibagikan atau dijual lagi.
- File lib_ berlisensi Pixabay: aman buat konten komersial, tapi jangan dibagikan sebagai file lepas.
""")

zp = os.path.join(OUT, 'ResearchQ_SFX_Pack.zip')
if os.path.exists(zp): os.remove(zp)
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, _, fs in os.walk(PACK):
        for f in sorted(fs): z.write(os.path.join(root, f), os.path.relpath(os.path.join(root, f), OUT))
shutil.rmtree(TMP)
print(len(rows), 'files ->', zp, round(os.path.getsize(zp) / 1e6, 1), 'MB')
from collections import Counter
print(Counter(r['category'] for r in rows))
