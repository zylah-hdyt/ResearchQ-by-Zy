# Storyboard — SEM-PLS GUIDE: From Zero to Proper Analysis!

NotYourLecture · 16:9 · 1920×1080 · 30 FPS · Durasi **10:58** (mengikuti voiceover asli)
Status: **diproduksi** (atas instruksi owner: owner hanya menyediakan VO dan bahan, sisanya dikerjakan Claude)

## Dub dan subtitle English (13 Des 2026)

- **Naskah**: `source/scripts/en_script.py`, 128 kalimat, satu per kalimat VO Indonesia, dipadatkan supaya muat di slot
  waktunya. Nama file "Template Interpretasi" diganti "interpretation guide". BAB 4 = Chapter 4.
- **Suara**: Kokoro-82M (open-source, Apache 2.0), voice `am_michael` (pria, VO asli median ±130 Hz), kecepatan dasar 1,08×,
  maksimal 1,18× (hanya 2 kalimat di atas 1,15×). Angka dibaca gaya statistik ("point seven oh eight").
- **Sinkron**: tiap kalimat mulai di waktu kalimat Indonesia-nya (paling cepat 0,25 detik lebih awal), selisih maksimal
  0,1 detik, jadi visual dan doc peek tetap pas.
- **Mix**: VO English + musik + SFX yang sama dengan versi Indonesia, −14,1 LUFS, peak −1,3 dBFS, 10:58,06, AAC 48 kHz stereo
  (`final/SEM-PLS_GUIDE_EN_dub.m4a`, untuk "Add audio track" di YouTube Studio).
- **Subtitle**: `subtitles_en.srt`, 269 cue, satu baris, maksimal 42 karakter, mengikuti waktu dub.
- **QC**: transkrip Whisper large-v3-turbo dari VO English cocok 92,8% kata dengan naskah; selisihnya hanya
  penulisan angka/singkatan dan homofon (Hair/hare). Decode bersih.
- Catatan: subtitle Indonesia dan teks layar tetap ter-burn di video.

## Revisi v3 (13 Des 2026, permintaan owner)

Kata "Template Interpretasi" tidak lagi muncul di visual isi file. Semua cuplikan halaman diberi keterangan
**SEM-PLS Playbook**: chip di 16 doc peek, daftar file di scene 30, label tabel two-tailed (scene 40), dan footer
halaman ("Template Interpretasi Output SmartPLS" diganti "SEM-PLS Playbook" saat halaman dirender). Kartu cover
TI di scene 30 diganti halaman 12 (template kalimat). Subtitle tetap mengikuti ucapan VO.

## Revisi v2 (13 Des 2026, permintaan owner)

Owner secara eksplisit mengganti arah visual standar untuk video ini:

1. **Latar terang**: navy gelap diganti palet putih/abu muda, teks hitam (#111827), aksen biru (#1463F3)
   dan kuning sorotan (#FFD21F), mengikuti gaya gambar promo Playbook.
2. **Subtitle satu baris**, tanpa bold, tanpa sorotan kata: maksimal 46 karakter, dipotong di koma bila bisa.
3. **Konstruk dan model bergaya SmartPLS 4**: lingkaran biru #3196FF (nama di bawah, R²/AVE di dalam),
   indikator persegi kuning #FFF36B, panah gelap tipis, nilai di label putih. Gambar konstruk yang pernah
   di-upload owner tidak ada di sesi ini, jadi acuannya tampilan resmi SmartPLS 4.
4. **Latar bervariasi**: 9 jenis permukaan (paper, mist, sun, sky, grid, yellow, mint, split, blush), masing-masing
   dengan motif bergerak sendiri. Scene bersebelahan tidak memakai jenis yang sama.
5. **Ikon dari Google**: Google Material Symbols (rounded) dan logo merek dari Simple Icons
   (YouTube, Google Scholar, Google Sheets, Google Forms, Google Drive, OpenAI, WhatsApp).
6. **Bukan cuma buku Hair**: 16 "doc peek" (±3,2 detik) menampilkan halaman Template Interpretasi dan
   Playbook di momen yang dibahas, dengan chip sumber dan label "Ada di file-nya":
   0:52 TI3 · 1:18 TI5 · 2:17 TI11 · 2:42 TI12 · 3:08 TI13 · 3:32 TI16 · 3:50 TI18 · 4:13 PB9 · 4:37 TI22 ·
   4:50 TI23 · 5:36 TI25 · 5:51 PB14 · 7:47 TI27 · 8:38 TI30 · 8:51 PB18 · 9:13 TI32.
7. **Segmen promo Playbook** (scene 30, 31, 45): tablet 3D dengan cover, kilau dan sparkle; daftar file yang
   menyala sesuai narasi; halaman yang keluar dari tablet; baris fitur ala gambar promo; tombol
   "lynk.id/resq" dengan klik kursor. Fitur ke-4 memakai "Berbasis Hair et al. (2022)" sebagai ganti
   "Anti AI Plagiarism", karena Bagian K (Turnitin) memang tidak ditampilkan di video.
8. **Transisi bervariasi**: zoom, diag, slide, slideUp, blur, iris, wipe (panel bermerek NYL), panels (garis
   kuning/putih/biru), cube 3D, fade. Tidak ada jenis yang sama dua kali berturut-turut; tiap jenis punya
   whoosh sendiri (cut/fade tanpa whoosh).

B-roll scene 29 diganti foto meja kerja terang (Unsplash, Jakub Żerdzicki), karena versi malam terlalu gelap
untuk palet baru.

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

**Ditangani saat produksi:**

1. **3:03 — VO mengucapkan "Rho Underscore A".** Diperbaiki tanpa rekam ulang: potongan
   "Rho Underscore A" (3:03,83–3:04,90) diganti dengan "Rho A" yang terucap benar di 3:11,39–3:11,94,
   dari VO yang sama (`source/scripts/fix_rho.py`). VO jadi 0,44 detik lebih pendek; semua timestamp
   kata sesudahnya ikut digeser, jadi durasi final **10:58,06**.
2. **"Hair"** terdengar agak seperti "Hire" di beberapa tempat (0:30, 5:43, 6:23, 6:53, 7:13, 9:07).
   Dibiarkan apa adanya; subtitle dan kartu sitasi menulis "Hair et al. (2022)" dengan benar.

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

- Palet v2 (override owner): latar putih/abu muda bervariasi, kartu putih, teks hitam, Electric Blue (aksen utama),
  kuning (sorotan). Hijau/kuning/merah hanya untuk zona ambang (lolos / perhatikan / gagal).
- Struktur 6 bagian bernomor (01 Data & Model … 06 Mediasi & Moderasi). Roadmap 5 kotak muncul di
  awal, dipakai lagi sebagai penanda bagian, lalu dicentang di penutup.
- Angka ambang selalu tampil persis seperti diucapkan, dengan koma desimal (0,708; 0,85; 1,96).
- Semua angka contoh (loading, R², tabel bootstrap) adalah **data fiktif** dan diberi label kecil "contoh".

## Scene

| # | Waktu | Bagian | Narasi (inti) | Visual | Tipe | Audio |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0:00–0:07 | Hook | bukan sekadar buka SmartPLS, masukkan data, tekan Calculate | B-roll mahasiswa di depan laptop malam hari → cut ke ilustrasi UI SmartPLS 4 (data fiktif); kursor menekan Calculate, layar membeku, tanda tanya muncul | BR + UI | Musik masuk pelan; klik halus di Calculate |
| 2 | 0:07–0:16 | Hook | ada tahapan… berurutan… tujuan berbeda | Tiga baris kinetic muncul satu per satu: Tahapan · Urutan · Tujuan | KT | 3 tick halus |
| 3 | 0:16–0:23 | Hook | menguji tanpa paham apa yang diuji | Satu kalimat besar, kata "apa yang diuji" disorot cyan | KT | — |
| 4 | 0:23–0:40 | Hook | alur dari awal sampai hipotesis, mengacu Hair dkk. 2022 | Kartu judul "SEM-PLS GUIDE: From Zero to Proper Analysis!"; sampul Primer edisi ke-3 masuk dari kanan (2 dtk) dengan label "Hair et al. (2022)" | KT + MG | Whoosh judul |
| 5 | 0:40–0:59 | Alur besar | alur SEM-PLS secara keseluruhan | Roadmap 5 kotak dibangun kiri→kanan, tiap kotak menyala saat disebut: Data & Model → PLS Algorithm → Outer Model → Inner Model → Bootstrapping | MG | Tick per kotak |
| 6 | 0:59–1:04 | Alur besar | mediasi/moderasi di tahap yang sesuai | Cabang kecil "Mediasi / Moderasi" tumbuh dari kotak Bootstrapping, garis putus-putus (opsional) | MG | — |
| 7 | 1:04–1:13 | Alur besar | tidak bisa lompat ke hipotesis | Panah mencoba melompat dari Data langsung ke Bootstrapping, tertahan gembok di Outer Model. Pojok: potongan Exhibit 4.1 Primer (p144) | MG + 📖 | Bunyi "lock" halus |
| 8 | 1:13–1:23 | 01 Data & Model | data bersih, tidak ada salah input, indikator sesuai instrumen | Judul bagian "01 · Data & Model". Ilustrasi spreadsheet (data fiktif), 3 checklist tercentang | MG + KT | Transisi bagian |
| 9 | 1:23–1:39 | 01 Data & Model | langsung? mediasi? moderasi? | Tiga mini-diagram muncul sinkron: X→Y, X→M→Y, X→Y dengan Z menembak panah | MG | — |
| 10 | 1:39–1:51 | 02 PLS Algorithm | jalankan PLS Algorithm → estimasi awal | Judul bagian "02 · PLS Algorithm". Ilustrasi dialog PLS Algorithm SmartPLS 4, model jalur mendapat angka loading & koefisien | UI + MG | Transisi bagian |
| 11 | 1:51–1:59 | 02 PLS Algorithm | path weighting, iterasi biarkan bawaan | Zoom ke pengaturan: Weighting scheme = Path · Max iterations = 3000. Potongan Primer p127 "at least 300" (3 dtk) | UI + 📖 | — |
| 12 | 1:59–2:13 | 03 Outer Model | Outer Model: indikator mengukur konstruk? | Judul bagian "03 · Outer Model". Diagram satu konstruk (lingkaran) dengan 4 indikator (kotak), panah reflektif keluar | MG | Transisi bagian |
| 13 | 2:13–2:22 | 03 Outer Model | indicator reliability lewat outer loading | Angka loading muncul di tiap panah (fiktif): 0,82 · 0,77 · 0,64 · 0,35; ketebalan panah mengikuti nilai | MG | — |
| 14 | 2:22–2:32 | 03 Outer Model | 0,708 karena 0,708² = 0,50; 0,70 cukup dekat | Kinetic: 0,708² = 0,50 (persamaan terbentuk). Potongan Primer p150, sorot "0.708 or higher… close enough" | KT + 📖 | — |
| 15 | 2:32–2:53 | 03 Outer Model | 0,40–0,70 hapus hanya jika reliabilitas/AVE naik; <0,40 hapus | Decision tree digambar ulang dari Exhibit 4.5 (≥0,708 pertahankan / 0,40–0,70 evaluasi / <0,40 hapus); indikator 0,35 memudar. Split-screen sebentar dengan TI hlm 11 | MG + 📘 | — |
| 16 | 2:53–3:14 | 03 Outer Model | α, rho_A, CR; α terlalu rendah, CR terlalu tinggi | Tiga gauge berjajar: Cronbach's α (rendah) · rho_A (tengah) · CR (tinggi), panah "di antaranya" ke rho_A | MG | — |
| 17 | 3:14–3:28 | 03 Outer Model | 0,70–0,90 memuaskan; 0,60–0,70 eksploratori; >0,95 tidak diharapkan | Skala horizontal berzona: 0,60 kuning · 0,70–0,90 hijau · >0,95 merah "item redundan". Potongan Primer p152 | MG + 📖 | — |
| 18 | 3:28–3:42 | 03 Outer Model | AVE ≥ 0,50 = ≥50% varians | Lingkaran konstruk terisi 50%+, label "AVE ≥ 0,50". Potongan Primer p154 | MG + 📖 | — |
| 19 | 3:42–4:03 | 03 Outer Model | konstruk berbeda; HTMT 0,90 mirip / 0,85 berbeda | Dua lingkaran konstruk awalnya bertumpuk lalu bergeser terpisah; dua garis batas HTMT 0,85 & 0,90. Potongan Primer p156 | MG + 📖 | — |
| 20 | 4:03–4:19 | 03 Outer Model | lalu lanjut… formatif dievaluasi berbeda | Perbandingan arah panah: Reflektif (konstruk → indikator) vs Formatif (indikator → konstruk), label "Bab 5 Hair: kriteria berbeda" | MG | — |
| 21 | 4:19–4:33 | 04 Inner Model | Inner Model = hubungan antarvariabel | Judul bagian "04 · Inner Model". Kamera mundur dari konstruk ke model struktural penuh (3 konstruk, panah jalur menyala) | MG | Transisi bagian |
| 22 | 4:33–4:46 | 04 Inner Model | VIF < 5, idealnya < 3 | Meter VIF: hijau < 3, kuning 3–5, merah ≥ 5; jarum di 1,8. Potongan Primer p217 | MG + 📖 | — |
| 23 | 4:46–4:55 | 04 Inner Model | R² = varians endogen yang dijelaskan | Konstruk endogen terisi seperti bar sampai R² = 0,48 (fiktif) | MG | — |
| 24 | 4:55–5:08 | 04 Inner Model | pertimbangkan konteks; terlalu tinggi = overfit | Tiga kartu konteks: Return saham (0,10 bisa memuaskan) · Kepuasan pelanggan ACSI (> 0,65) · R² 0,95 sikap/persepsi → label "overfit?". Potongan Primer p221 | MG + 📖 | — |
| 25 | 5:08–5:27 | 04 Inner Model | f² = kontribusi prediktor; 0,02/0,15/0,35 | Satu panah prediktor dicabut, bar R² turun; skala f² kecil/sedang/besar | MG | — |
| 26 | 5:27–5:41 | 04 Inner Model | PLSpredict: Q²predict > 0, RMSE/MAE vs regresi linear | Ilustrasi tabel PLSpredict (fiktif): kolom Q²predict > 0 dicentang; bar RMSE PLS vs LM, PLS lebih rendah | UI + MG | — |
| 27 | 5:41–5:57 | 04 Inner Model | Hair tidak menyarankan SRMR; 0,08 dari CB-SEM | Kartu "SRMR < 0,08" dengan label "dari CB-SEM" → dicoret. Potongan Primer p216, kalimat "we advise against" disorot (momen terkuat) | KT + 📖 | Bunyi "strike" halus |
| 28 | 5:57–6:04 | 04 Inner Model | jangan cuma dicatat tanpa paham maknanya | Grid rekap Inner Model: VIF · R² · f² · PLSpredict, masing-masing dengan satu kata fungsi | MG | — |
| 29 | 6:04–6:16 | Playbook | patokan, pengecualian, sumber… BAB 4 lama | B-roll meja penuh catatan / mahasiswa begadang; angka-angka patokan dari bagian sebelumnya melayang di atasnya | BR + KT | Musik sedikit naik |
| 30 | 6:16–6:39 | Playbook | Template Interpretasi (urutan Hair 2022), Workflow, contoh BAB 4, outline, prompt AI | 5 kartu file muncul sinkron dengan ucapan. Cuplikan statis: TI hlm 1 (struktur 8 BAB) → TI hlm 11 berdampingan Exhibit 4.5 → PB hlm 28 (contoh BAB 4) → WF hlm 1. JANGAN tampilkan PB hlm 24 & Bagian K | 📘 + MG | — |
| 31 | 6:39–6:47 | Playbook | link di deskripsi; lanjut ke hipotesis | Lower third "SEM-PLS Playbook · lynk.id/resq"; teaser "Berikutnya: Pengujian Hipotesis" | KT | — |
| 32 | 6:47–7:03 | 05 Bootstrapping | bootstrapping; di Hair: langkah ke-2 Inner Model | Judul bagian "05 · Bootstrapping & Hipotesis". Catatan kecil: "Hair 2022: Stage 6 · Step 2" | KT + MG | Transisi bagian |
| 33 | 7:03–7:14 | 05 Bootstrapping | resampling → SE, t, p, CI | Animasi: dataset → banyak subsample kecil → histogram distribusi koefisien terbentuk | MG | — |
| 34 | 7:14–7:22 | 05 Bootstrapping | minimal 10.000, bawaan SmartPLS 4 | Penghitung 0 → 10.000. Ilustrasi dialog Bootstrapping, Subsamples = 10000. Potongan Primer p185 | MG + UI + 📖 | — |
| 35 | 7:22–7:54 | 05 Bootstrapping | path coefficient, t, p | Ilustrasi tabel Path Coefficients (fiktif); sorotan bergeser kolom demi kolom: β (arah & besar) → t → p | UI + MG | Tick per kolom |
| 36 | 7:54–8:02 | 05 Bootstrapping | CI tidak melewati nol = signifikan | Dua bar CI pada sumbu dengan garis nol: satu tidak melewati nol (✓), satu melewati (✕) | MG | — |
| 37 | 8:02–8:24 | 05 Bootstrapping | one-tailed vs two-tailed; 1,96 vs 1,65 | Kurva distribusi: dua ekor (±1,96) → satu ekor (1,65). Sekilas TI hlm 27 | MG + 📘 | — |
| 38 | 8:24–8:30 | 05 Bootstrapping | jangan satu batas untuk semua | Kinetic statement satu baris | KT | — |
| 39 | 8:30–8:43 | 06 Mediasi & Moderasi | mediasi = indirect effect, Specific Indirect Effects | Judul bagian "06 · Mediasi & Moderasi". Diagram X → M → Y, jalur tidak langsung menyala; ilustrasi tabel Specific Indirect Effects | MG + UI | Transisi bagian |
| 40 | 8:43–8:56 | 06 Mediasi & Moderasi | jenis mediasi pakai Zhao, bukan Baron & Kenny | Pohon tipologi Zhao et al. (2010) digambar ulang: complementary · competitive · indirect-only · direct-only · no-effect; label "Baron & Kenny" memudar. Potongan Primer p257 | MG + 📖 | — |
| 41 | 8:56–9:18 | 06 Mediasi & Moderasi | moderasi = interaction term; two-stage approach | Diagram X → Y dengan Z; 2 langkah two-stage approach; simple slope plot (fiktif). Potongan Primer p274 | MG + 📖 | — |
| 42 | 9:18–9:29 | 06 Mediasi & Moderasi | tidak wajib, sesuai hipotesis | Label "Opsional · hanya jika sesuai hipotesis" di atas cabang roadmap | KT | — |
| 43 | 9:29–10:10 | Kesalahan | lima kesalahan yang perlu dihindari | Lima kartu bernomor dengan ikon ✕ muncul satu per satu sinkron "Pertama… kelima"; label halaman Primer kecil di pojok tiap kartu | KT + MG | Tick per kartu |
| 44 | 10:10–10:38 | Penutup | pahami alur, tujuan, kriteria, keputusan | Roadmap 5 kotak kembali, dicentang satu per satu | MG | Musik naik pelan |
| 45 | 10:38–10:47 | Penutup | SEM-PLS Playbook di link deskripsi | Kartu CTA: SEM-PLS Playbook + lynk.id/resq | KT + 📘 | — |
| 46 | 10:47–10:58 | Penutup | bukan sekadar ikut langkah… sampai jumpa | End screen NotYourLecture (2 slot video + subscribe) | KT + MG | Musik fade out |

Scene 35 (path coefficient → t → p) dan scene 43 (lima kesalahan) punya sub-ketukan. Tiap elemen muncul
tepat di kata "Pertama/Kedua/…" sesuai timestamp per kata, jadi layarnya tidak diam selama 30–40 detik.

## Subtitle

Bahasa Indonesia, mengikuti narasi apa adanya, dengan koreksi istilah di atas. Satu baris, paling panjang
46 karakter, tanpa bold (v2). Di-burn-in di MP4 dan juga dikirim sebagai `subtitles_id.srt`.

## Audio

- Voiceover asli dinaikkan ke −14 LUFS dengan true peak −1 dBTP, tanpa memotong narasi.
  Satu-satunya pengecualian: sambungan "Rho A" di 3:03 (lihat di atas).
- Musik latar ambient elektronik pelan, original, di-duck sekitar −20 dB di bawah suara.
- SFX halus hanya di pergantian bagian, sorotan langkah, dan coretan SRMR (lihat kolom Audio).

## Aset

- Potongan Primer: p127, p144, p150, p152, p154, p156, p185, p216, p217, p221, p257, p274.
  Dirender dari PDF owner, tidak di-commit.
- Cuplikan Playbook: TI hlm 1, 3, 5, 11, 12, 13, 16, 18, 22, 23, 25, 27, 29, 30, 32, 35;
  PB hlm 1, 5, 6, 9, 14, 18, 28, 30; WF hlm 1. Dirender dari file owner, tidak di-commit.
- B-roll: mahasiswa di laptop malam hari (scene 1) dan meja kerja terang (scene 29, v2).
- Ikon: Google Material Symbols 0.27.0 (Apache 2.0) dan Simple Icons 13.21.0 (CC0), dibakukan di `src/icons.ts`.

## Hasil render v2 (QC 13 Des 2026)

| Cek | Hasil |
| --- | --- |
| File | `final/SEM-PLS_GUIDE_NotYourLecture.mp4` (205 MB, tidak di-commit) |
| Video | H.264 High, 1920×1080, 30 fps, yuv420p BT.709 (tv range), 19.742 frame |
| Audio | AAC LC 192 kbps, 48 kHz stereo |
| Durasi | 10:58,07 (video) / 10:58,06 (audio), keduanya mulai di 0 |
| Loudness | −14,1 LUFS terintegrasi, LRA 2,8 LU |
| Decode | Bersih, tanpa error |
| Sambungan chunk | Frame 164,5 / 329,0 / 493,6 detik dicek dari MP4 final, tidak ada loncatan |
| Frame transisi | zoom, diag, slide, slideUp, wipe, panels, cube, fade dicek di tengah transisi, tanpa frame kosong |

## Hasil render v1 (QC 13 Des 2026, sudah diganti v2)

| Cek | Hasil |
| --- | --- |
| File | `final/SEM-PLS_GUIDE_NotYourLecture.mp4` (162 MB, tidak di-commit) |
| Video | H.264 High, 1920×1080, 30 fps, yuv420p BT.709, 19.742 frame |
| Audio | AAC LC 192 kbps, 48 kHz stereo |
| Durasi | 10:58,07 (video) / 10:58,06 (audio), keduanya mulai di 0 |
| Loudness | −14,1 LUFS terintegrasi, LRA 2,8 LU, peak −2,1 dBFS |
| Decode | Bersih, tanpa error |
| Sambungan chunk | Frame 164,5 / 329,0 / 493,6 detik dicek, tidak ada loncatan |
