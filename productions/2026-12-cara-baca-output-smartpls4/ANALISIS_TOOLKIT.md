# Analisis SEM-PLS Toolkit (ResearchQ.id) — bahan video NotYourLecture

Dianalisis 13 Desember 2026. File toolkit tidak disimpan di repo karena merupakan produk berbayar;
salinan kerja ada di scratchpad sesi.

## Isi toolkit (5 file)

| File | Isi | Catatan |
|---|---|---|
| SmartPLS Playbook.pdf (43 hlm) | A.0 kenalan SmartPLS · A outer model · B inner model · C direct effect · D mediasi · E moderasi · F moderated mediation · G prompt AI · H contoh BAB 4 (KL, KP → KEP → MBU, n = 116) · jadwal BAB 4 dalam 1 hari · J.0 tiga menu SmartPLS 4 · J data sekunder · K anti AI plagiarism | Format "kondisi → template kalimat" yang praktis. Mengacu Hair et al. (2019). |
| Template Interpretasi.pdf (37 hlm) | Edisi 2, mengacu Hair et al. (2022): BAB 0 prasyarat data, BAB 1–4 outer model, BAB 5 inner model (VIF, R², f², PLSpredict), BAB 6 hipotesis, BAB 7 mediasi, BAB 8 moderasi, dengan "decision gate" di tiap tahap | Paling mutakhir dari kelima file. |
| SEM-PLS Workflow.pdf (3 hlm) | Diagram alur 5 langkah + tabel kondisi → template (A–F) | Judul di dalam file: "SmartPLS Practical Playbook — Quick Start Guide". |
| Prompt ChatGPT.docx | Prompt interpretasi output: konteks variabel, 3 versi per tabel (ringkas/standar/detail), larangan pola kalimat berulang | Sama dengan Playbook Bagian G. |
| Outline BAB 4.docx | Contoh BAB 4: 8 konstruk, n = 350, data primer 2024, tabel demografi → deskriptif → outer → fit → inner → hipotesis (H1–H7) | Contoh paling lengkap, tapi ada salah judul/nomor tabel (lihat di bawah). |

## Kekuatan yang dipakai di video

- Formatnya "angka di output → kondisi → kalimat BAB 4". Ini sama dengan pola video yang terbukti di channel: tool tertentu + satu tindakan praktis.
- Contoh di Playbook Bagian H konsisten secara hitungan:
  - indirect KL = 0,316 × 0,312 = 0,099;
  - indirect KP = 0,565 × 0,312 = 0,176;
  - VAF 21,5% dan 43,3% sesuai.
  
  Karena itu contoh ini dipakai sebagai contoh berjalan di video.
- Urutan bertahap dengan "gerbang" (outer harus lolos sebelum hipotesis) mudah divisualkan sebagai roadmap.

## Temuan yang perlu diperbaiki (di produk, dan dihindari di video)

### 1. Dua dokumen dalam satu paket memakai aturan yang berbeda

Playbook dan Workflow memakai aturan era Hair 2019. Template Interpretasi Edisi 2 memakai Hair 2022. Pembeli mendapat dua patokan yang saling bertentangan:

| Aspek | Playbook / Workflow | Template Edisi 2 / dokumentasi SmartPLS |
|---|---|---|
| Cronbach's Alpha | > 0,60 | ≥ 0,70 (0,60–0,70 hanya untuk riset eksploratori) |
| Patokan R² | 0,67 / 0,33 / 0,19, disitasi "Hair et al., 2019" | 0,75 / 0,50 / 0,25 (Hair). Angka 0,67/0,33/0,19 berasal dari Chin (1998), jadi sitasinya tidak cocok. |
| Q² | Blindfolding (SSO/SSE) | PLSpredict (Q²predict). Blindfolding sudah tidak ada di SmartPLS 4. |
| Validitas diskriminan | HTMT dan Fornell-Larcker wajib keduanya; HTMT 0,85–0,90 "dapat diterima" | HTMT metode utama; 0,90 hanya untuk konsep yang mirip; Fornell-Larcker pendukung |
| Mediasi | VAF | Zhao et al. (2010); VAF hanya catatan |
| VIF inner model | Tidak ada | Wajib dicek (< 3 ideal, ≥ 5 bermasalah) |

### 2. Setting SmartPLS 4 di Playbook J.0 tidak sesuai software

Dicek ke smartpls.com pada 13 Des 2026:

- **PLSpredict.** Playbook menulis "Omission Distance: isi 7". Itu setting blindfolding. Setting PLSpredict yang benar adalah Number of folds = 10 dan Number of repetitions = 10 (default). Sumber: smartpls.com/documentation, halaman PLSpredict.
- **Blindfolding.** Prosedur ini tidak ada di SmartPLS 4. SmartPLS menyebutnya "legacy procedure… superseded by PLSpredict and CVPAT". Sumber: halaman Algorithms and Techniques, dan forum.smartpls.com t=30485.
- **PLS Algorithm.** Playbook menulis "Maximum Iterations = 300 (biarkan default)". Default SmartPLS 4 adalah 3.000; angka 300 adalah default SmartPLS 3. Sumber: case study Primer 3e Bab 4 di smartpls.com.
- **Bootstrapping.** Playbook menulis "5000 standar minimum". Default SmartPLS 4 adalah 10.000, dan dokumentasinya menyarankan 10.000 untuk hasil final. Sumber: halaman Bootstrapping.

### 3. One-tailed vs two-tailed tidak disebut di contoh

P-value contoh di Playbook dan Outline BAB 4 adalah p one-tailed, tetapi kalimat contohnya tidak menyebut "one-tailed":
- T 2,755 → p 0,003; versi two-tailed ≈ 0,006.
- Di Outline: H1 T 1,979, p 0,026; versi two-tailed ≈ 0,049.

Sebaiknya jenis uji ditulis di kalimat metode dan di tabel.

### 4. Outline BAB 4: kesalahan editorial

- Tabel AVE (4.16) tidak memuat Information Quantity.
- "Tabel 4.21 Hasil Uji F Square" sebenarnya tabel Q² (SSO/SSE, yaitu cara blindfolding SmartPLS 3, padahal sumbernya ditulis "SmartPLS 4").
- Nomor Tabel 4.22 dipakai dua kali (HTMT dan Hipotesis), dan penomoran melompat dari 4.9 ke 4.14.
- SRMR estimated model 0,091 (> 0,08) tidak diinterpretasikan.
- HTMT ATI–NOI 0,845 tepat di bawah 0,85 dan layak diberi catatan.
- Nama variabel tidak konsisten: "Information Adaption" vs "adoption", "Need" vs "Needs of Information".
- Datanya tampak data penelitian nyata (2024). Pastikan ada izin sebelum ditampilkan di video atau dijual. Video ini tidak memakai data tersebut.

### 5. Bagian K (Anti AI Plagiarism)

- Menyarankan Undetectable.ai yang disebut "khusus bypass AI detector".
- Menulis ambang "aman" per detektor (misalnya "ZeroGPT < 10% aman") tanpa sumber.

Ini berisiko secara integritas akademik dan bertentangan dengan voice.md ("no numbers that the official source does not state"). Bagian ini tidak dipakai di video. Disarankan ditulis ulang ke sudut yang jujur: cara detektor bekerja, kenapa bisa salah tandai, dan cara memakai AI yang aman.

### 6. Link order tidak konsisten, dan satu link mati

Dicek 13 Des 2026:
- `lynk.id/resq` (dipakai di Template Interpretasi) aktif dan berisi katalog produk ResearchQ.
- `Lynk.id/researchq` (dipakai di Playbook hlm. 31, di tabel "Produk Digital Lain") menampilkan "account does not exist". Pembeli yang mengklik tidak akan sampai ke toko, dan nama itu bisa diklaim orang lain.

Perbaiki ke `lynk.id/resq`, atau daftarkan `researchq`. Di profil Lynk ada juga salah ketik: deskripsinya tertulis "Question • Anayle • Resolve".

### 7. Gaya bahasa

- Toolkit memakai "kamu"; channel memakai "lo". Video memakai "lo".
- Judul Bagian G "SHORTCUT RAHASIA" memakai kata yang dihindari channel ("rahasia"). Video tidak memakainya.

## Keputusan konten (v3, arahan: edukasi dulu, soft selling, tanpa demo, Playbook di menit ke-5)

- **Judul:** "Cara Interpretasi Output SmartPLS untuk BAB 4 (Hair 2022)", skor 98. Pola tool + tindakan; judul "X Kesalahan…" dihindari karena video "7 Kesalahan PLS-SEM" di channel ini hanya 0,1× median.
- **Thumbnail:** "ATURAN LAMA" (patokan lama dicoret vs patokan Hair 2022).
- **Isi:** prasyarat data, lalu 9 kesalahan interpretasi berbasis Template Interpretasi Edisi 2 (Hair et al., 2022), urut dari outer model sampai moderasi.
- **Playbook:** jembatan di ±5:15 (soft sell, cuplikan halaman statis, bukan demo), dan disebut lagi di penutup.
- **Syarat sebelum tayang:** Playbook masih memuat patokan lama yang dikoreksi di video. Daftar perubahannya ada di script.md.
- **Tidak dipakai:** Bagian K, data Outline BAB 4, dan klaim "90+ template" (belum dihitung ulang).

## Keputusan final (13 Des 2026, naskah dari owner)

- Keputusan v3 di atas **digantikan**. Owner menulis naskah sendiri dengan judul final **"SEM-PLS GUIDE: From Zero to Proper Analysis!"**. Gaya bahasanya "kita/kalian", sesuai pilihan owner.
- Naskah dicek baris per baris terhadap Hair et al. (2022), Primer edisi ke-3. Tabel verifikasinya ada di `script.md`.
- Dua klaim bertentangan dengan Hair 2022 dan sudah direvisi:
  - SRMR sebagai "ukuran model fit yang relevan" (Primer: "we advise against").
  - "5.000 subsamples" (Primer: minimal 10.000).
- Template Interpretasi ternyata juga punya klaim yang tidak ada di Primer 3e:
  - R² "0.75/0.50/0.25 = update Hair 2022".
  - Tabel kekuatan β 0,50/0,30/0,10.
  - "minimum 5.000".
  - Daftar lengkapnya ada di `script.md`, bagian "Syarat sebelum tayang".
- Klaim "berdasarkan Hair 2022" di video hanya ditempelkan ke Template Interpretasi, sampai SmartPLS Playbook dan Workflow direvisi.
