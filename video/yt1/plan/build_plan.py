import json,os,re,sys
d=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,d);from scenes import S,RECORDINGS
V=json.loads(re.sub(r'^window\.VO=|;?\s*$','',open(os.path.join(d,'..','vo_words.js')).read().split('\n')[0]))
se=V['sents'];out=[]
H="# yt1 v9 · Production plan (NotYourLecture cinematic editorial)\n\n"
H+="VO tetap (807 s, 173 kalimat). Narasi dan durasi diambil otomatis dari timing VO. Kode aset: UI = klip demo resmi Anthropic (sudah ada), R# = rekaman layar dari lo (daftar di bawah), PX = footage Pexels (existing = sudah diunduh, new = shot spesifik yang akan dicari), MG = motion graphic editorial, TY = tipografi.\n\n"
H+="""## Arah keseluruhan

- **Hierarki visual:** demo produk asli, lalu footage dokumenter, lalu motion graphic editorial, lalu tipografi. Tipografi dipakai untuk kartu bab, angka, dan satu pernyataan per bab, bukan untuk menuliskan ulang narasi.
- **Palet:** ivory #F7F2EA, cream #EFE3D6, terracotta #C8643E, burnt orange #D97757, charcoal #1F1E1C. Tidak ada kartu UI mengambang, ikon generik, grid, atau background kosong.
- **Kamera:** gerakan hanya kalau ada alasan (push-in ke detail yang sedang dibahas, tracking untuk kontinuitas, dolly-out untuk penutup). Kebanyakan shot static.
- **Edit:** hard cut sebagai default; match cut di titik yang punya alasan (tangan ke tangan, kertas ke PDF, rak ke baris teks, laptop ke HP); J-cut dan L-cut lewat ambience dan musik; speed ramp hanya untuk proses panjang (Research, scroll); transisi grafis hanya di pembuka bab. Tanpa glitch, shake, atau multi-cam buatan.
- **Suara:** musik ambient/dokumenter yang berubah per bab (hook: pulse; bab 1-2: pad tenang; bab 3: minimal electronic; bab 4: groove ringan; bab 5: piano tenang; bab 6: drone tegang lalu lega; penutup: swell). SFX hanya foley yang ada sumbernya di gambar (keyboard, klik UI, kertas, stempel) plus satu impact rendah di tiap kartu bab, sekitar 3-5 per menit, bukan 25+ seperti v7/v8. VO tetap -14 LUFS, musik di bawah VO sekitar -18 sampai -22 dB saat ada narasi.
- **Footage:** setiap shot Pexels dicari sebagai shot spesifik (lihat kolom Asset), dicek komposisi dan arah gerakannya setelah diunduh, ditolak kalau generik.

## Batasan yang perlu lo tahu

1. **Rekaman layar:** klip resmi Anthropic hanya ada untuk home, desktop, mobile, effort, skills, artifact, connector, Slack, Sheets, Chrome, deck, dan Code. Upload file, Web Search, Projects, Memory, Research, pemilih model, Settings > Usage, dan halaman paket harus direkam dari akun lo (daftar R di bawah). Saya tidak akan menggambar UI palsu.
2. **Musik:** belum ada musik di repo, dan saya tidak bisa mengunduh dari YouTube Audio Library. Lo perlu kirim 1-3 track berlisensi (mis. dari YouTube Audio Library atau library yang lo langganan).
3. **Pexels:** pratinjau gambar Pexels diblokir jaringan di sini, tapi file video bisa diunduh. Jadi saya memilih dari judul klip, mengunduh, lalu mengecek frame-nya sebelum dipakai.

## Scene by scene

"""
H+=f"Total {len(S)} scene, rata-rata {807.23/len(S):.1f} s per scene; di dalam scene panjang ada beberapa shot (lihat kolom Shot type).\n\n"
H+="| Scene | Waktu | Durasi | Narasi | Visual concept | Shot type | Camera angle | Camera movement | Asset | Editing | Sound |\n|---|---|---|---|---|---|---|---|---|---|---|\n"
prev=-1
for n,(a,b,vis,shot,ang,mov,asset,edit,snd) in enumerate(S,1):
  assert a==prev+1,(a,prev);prev=b
  t0=0 if a==0 else se[a]['t0'];t1=se[b+1]['t0'] if b+1<len(se) else V['dur']
  nar=' '.join(x['text'] for x in se[a:b+1]).replace('|','/')
  mm=lambda t:f"{int(t//60)}:{t%60:04.1f}"
  H+=f"| {n} | {mm(t0)}-{mm(t1)} | {t1-t0:.1f} s | {nar} | {vis} | {shot} | {ang} | {mov} | {asset} | {edit} | {snd} |\n"
assert prev==len(se)-1
H+="\n## Rekaman layar yang dibutuhkan dari lo\n\nRekam di claude.ai, 1920x1080, light mode, tanpa data pribadi (nama, email, chat lain di sidebar). Kalau ada yang tidak bisa direkam, scene itu pakai fallback di tabel.\n\n| Kode | Isi | Durasi kira-kira |\n|---|---|---|\n"
for c,x,du in RECORDINGS:H+=f"| {c} | {x} | {du} |\n"
open(os.path.join(d,'..','production_plan.md'),'w').write(H);print(len(S),'scenes ok')
