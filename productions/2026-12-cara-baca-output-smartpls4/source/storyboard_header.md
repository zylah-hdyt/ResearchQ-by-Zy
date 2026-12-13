# Storyboard — SEM-PLS GUIDE: From Zero to Proper Analysis!

NotYourLecture · 16:9 · 1920×1080 · 30 FPS · Durasi **10:58** (mengikuti voiceover asli)
Status: **menunggu persetujuan** pemilik channel

## Ringkasan analisis audio

| Item | Hasil |
| --- | --- |
| File | `SEM-PLS Guide.wav` (dari Google Drive owner, 13 Des 2026) |
| Durasi | 658,5 detik (10:58) |
| Format | WAV PCM 16-bit, mono, 48 kHz |
| Loudness | −16,7 LUFS terintegrasi, LRA 2,8 LU |
| True peak | −1,0 dBTP. Aman; tinggal dinaikkan ke −14 LUFS dengan limiter −1 dBTP |
| Tempo | 1.432 kata dalam 10:58, sekitar 130 kata/menit |
| Jeda panjang | Hanya 1 jeda di atas 1,2 detik (1:57, sebelum "Outer Model"); jeda ±0,9 detik di tiap pergantian bagian |
| Transkrip | 127 segmen dengan timestamp per kata (`transcript.txt`) |

## Cek VO terhadap naskah final

Semua kalimat di `naskah_vo_manus.txt` terucap lengkap dan berurutan. Revisi Hair 2022 juga terucap semua
(SRMR, 10.000 subsamples, Predictive Power, 0,708, HTMT 0,85/0,90, Zhao, two-stage).

**Perlu tindakan:**

1. **3:00–3:06 — VO mengucapkan "Rho Underscore A".** Dua kali transkripsi memberi hasil yang sama
   dengan keyakinan 0,8–0,85, jadi ini memang terucap, bukan salah dengar. Di kalimat sesudahnya (3:06),
   suaranya sudah benar ("Rho A").
   - **Saran:** generate ulang di Manus, dengan suara yang sama, satu kalimat ini saja:
     "Beberapa ukuran yang umum digunakan adalah Cronbach's Alpha, rho A, dan Composite Reliability."
     Tulis "rho A" tanpa garis bawah. Gw sambung ke VO utama di jeda sebelum dan sesudahnya
     (3:00,4 dan 3:06,0). Kalau durasi kalimat barunya berbeda, scene sesudahnya digeser otomatis
     mengikuti timestamp per kata.
2. **"Hair" — tolong dengarkan sendiri.** Transkripsi mendengarnya sebagai "Hair", "Hire", dan "Herr",
   dengan keyakinan rendah (0,2–0,5). Kalau terdengar seperti "hai-er" atau "hayer", masih wajar.
   Kalau jelas "Hire", sebaiknya diperbaiki. Lokasinya: 0:30, 5:43, 6:23, 6:53, 7:13, 9:07.

Koreksi transkrip untuk subtitle (salah dengar ASR, bukan salah ucap):
- PLS algoritm → PLS Algorithm; Smart PLS → SmartPLS; SEM PLS → SEM-PLS
- variable → variabel; AV → AVE; Cronbox → Cronbach's; Diskriminan → Discriminant
- Heterothreat Monothreat → Heterotrait-Monotrait; autor model evaluasi → Outer Model dievaluasi
- FX Size → Effect Size; MAI → MAE; Hire/Herr → Hair; BAP4 → BAB 4; Zao → Zhao; potokan → patokan

## Kode visual

- **UI** = ilustrasi antarmuka SmartPLS 4 (§3 A, E). Digambar ulang dengan gaya channel dan data fiktif,
  bukan screenshot proyek orang lain.
- **MG** = motion graphics / diagram (§3 B)
- **BR** = B-roll sinematik (§3 C). Sumber Pexels/Unsplash; kredit dicatat di `CREDITS_broll.txt`.
- **KT** = kinetic typography (§3 D)
- **📖** = potongan Primer Hair et al. (2022): satu kalimat atau satu tabel, di-crop dan disorot, ±3 detik,
  dengan sitasi di layar. Diagram dari buku digambar ulang, diberi label "diadaptasi dari Hair et al. (2022)".
- **📘** = cuplikan statis halaman SEM-PLS Playbook (TI = Template Interpretasi, PB = SmartPLS Playbook,
  WF = SEM-PLS Workflow). Tidak menampilkan PB hlm 24 ("SHORTCUT RAHASIA") atau Bagian K.

## Gaya

- Palet standar: Dark Navy (latar), Charcoal (kartu), Electric Blue (aksen utama), Cyan (sorotan angka/ambang),
  putih dan abu terang untuk teks. Hijau/kuning/merah hanya untuk zona ambang (lolos / perhatikan / gagal).
- Struktur 6 bagian bernomor (01 Data & Model … 06 Mediasi & Moderasi). Roadmap 5 kotak muncul di
  awal, dipakai lagi sebagai penanda bagian, lalu dicentang di penutup.
- Angka ambang selalu tampil persis seperti diucapkan, dengan koma desimal (0,708; 0,85; 1,96).
- Semua angka contoh (loading, R², tabel bootstrap) adalah **data fiktif** dan diberi label kecil "contoh".
