# Panduan Penggunaan RQ Video Kit

Panduan ini menjelaskan cara meminta Claude Code membuat konten video ResearchQ.id (Shorts/TikTok/Reels dan YouTube)
dengan tiga skill: **RQ Shorts Video**, **RQ YT Video**, dan **RQ Video Pipeline**.

## 1. Cara kerjanya

Kamu tidak perlu memanggil skill. Tulis topik atau ide, Claude memilih skill dari kata-katanya:

| Kamu menulis | Skill yang jalan | Hasil |
|---|---|---|
| Short, TikTok, Reels, video pendek, konten 30/60 detik | `rq-shorts-video` | 1080x1920, kartu screenshot asli, caption kata per kata |
| Video YouTube, penjelasan, tutorial, promo, video panjang | `rq-yt-video` | 1920x1080, gaya YT-A (iso explainer) atau YT-B (3D promo) |
| Format lain, naskah/hook saja, animasi, 3D, render | `rq-video-pipeline` | Alur umum dengan 97 skill pendukung |

Tiap video melewati **3 gerbang persetujuan**. Claude berhenti dan menunggu kamu di setiap gerbang:

1. **G1 Naskah**: naskah, tabel beat, dan daftar klaim yang perlu diverifikasi.
2. **G2 Style**: satu frame pertama (palet, font, tata letak) sebelum apa pun dirender.
3. **G3 Render akhir**: MP4, tabel timing, judul/deskripsi/tag, dan brief thumbnail.

Claude tidak merender sebelum G2 disetujui dan tidak mengunggah apa pun ke platform mana pun.

## 2. Alur satu video

| Langkah | Yang Claude lakukan | Yang kamu lakukan |
|---|---|---|
| Brief | Bertanya maksimal 3 hal yang belum jelas (topik, durasi, kata kunci CTA) | Jawab singkat |
| Naskah (G1) | Menulis hook, poin, CTA, tabel `# / detik / VO / caption / aset` | Baca, revisi, tulis "OK G1" |
| Rencana aset (Shorts) | Mengambil screenshot/logo/foto yang bisa diambil, mencatat sumbernya | Kirim aset yang tidak bisa diambil Claude |
| Style (G2) | Menulis `style.md`, menampilkan satu frame pertama | Pilih atau revisi, tulis "OK G2" |
| Build | Membuat `spec.json` dan merender | Tunggu |
| QA | Memeriksa frame di tiap beat, maksimal 3 putaran perbaikan | – |
| Ekspor (G3) | Menyerahkan MP4 dan paket publikasi | Cek hasil, tulis "OK G3" atau minta revisi |

## 3. Contoh permintaan (siap salin)

**Short paling sederhana**
> Buatkan Short TikTok 60 detik tentang 5 kesalahan umum saat menulis latar belakang skripsi. CTA: comment "BAB1".

**Short dengan aset sendiri**
> Buat Short 45 detik: 4 tools gratis untuk mengelola referensi (Zotero, Mendeley, dll). Screenshot tiap tools ada di
> folder yang saya kirim. CTA comment "TOOLS". Pakai gaya referensi Shorts.

**Video YouTube penjelasan**
> Buat video YouTube tentang perbedaan SmartPLS dan SPSS untuk mahasiswa semester akhir. Gaya YT-A. Naskah dulu.

**Video YouTube promo/tutorial**
> Buat video YouTube promo untuk ebook "Dasar Metodologi Penelitian". Gaya YT-B, ada screen recording isi ebook.

**Mulai dari naskah sendiri**
> Ini naskah saya: [tempel naskah]. Rapikan hook-nya, lanjut ke style, jangan ubah faktanya.

**Hanya naskah atau hook**
> Beri 5 pilihan hook untuk topik "cara memilih judul skripsi". Belum perlu video.

**Merevisi**
> Di G1, beat 3 terlalu panjang dan CTA kurang kuat. Revisi dua itu saja.
> Di G2, ganti ke gaya YT-B dan tampilkan frame pertama lagi.
> Hasil render: caption di detik 12–15 menimpa gambar. Perbaiki beat itu saja.

**Cek kemiripan dengan referensi**
> Bandingkan render ini dengan video referensi di timestamp yang sama dan laporkan angka kemiripannya.
> (Claude melaporkan angka yang diukur, tidak menebak persentase.)

**Mengganti brand**
> Bangun `video/brand.md` dari token ResearchQ (krem #F2EFE9, aksen #EE6A1F), lalu pakai untuk semua video berikutnya.

**Serial**
> Buat 5 Short berurutan dari topik "tahapan skripsi", pakai style yang sama dengan Short kemarin.

## 4. Yang perlu kamu siapkan

- **Aset asli untuk subjek video**: screenshot, screen recording, atau logo dari situs/alat yang dibahas. Claude hanya bisa mengambil
  dari github.com, logo resmi lewat paket `simple-icons`, dan foto/video dari Pexels atau Unsplash. Situs lain diblokir di
  lingkungan cloud, jadi kirim sendiri dalam bentuk file zip (folder tidak bisa ditambahkan ke sesi cloud).
- **Suara**: rekaman narasi sendiri, atau izinkan Claude mengunduh model suara lokal (sekitar 1 GB). Claude akan bertanya dulu.
- **Kunci API** (hanya jika memakai ElevenLabs): Claude meminta lewat formulir aman, jangan menempel kunci di chat.
- **Referensi baru**: unggah dalam zip. Claude memperbarui `video/references/*.md`.

## 5. Aturan gaya yang selalu dipakai

- **Shorts**: bg `#F2F2F2` polos, caption kata per kata di atas visual, hard cut, kartu screenshot nyata, hook dalam 2 detik, CTA 8–10 detik terakhir.
- **YT-A**: bg radial abu lembut, satu objek isometrik yang berubah isi, caption 2 baris di bawah, transisi swipe dengan blur.
- **YT-B**: hard cut tiap 2,6–4 detik, set 3D berbeda palet, caption kuning berbingkai.
- **Audio**: hanya narasi (referensi tidak memakai musik maupun SFX, hasil pengukuran di `video/references/audio-spec.md`), -14 LUFS, true peak maksimal -1 dB.
- **Branding**: tanpa nama, logo, atau watermark pembuat referensi. Slot watermark diisi handle ResearchQ.
- Angka dan sumber tidak pernah dikarang. Setiap klaim masuk daftar verifikasi.

Detail angka ada di `video/references/shorts-style-spec.md` dan `video/references/youtube-style-spec.md`.

## 5b. Efek suara (SFX)

Video referensi hanya berisi narasi: tidak ada musik latar dan tidak ada SFX yang terdeteksi. Maka bawaan Claude adalah narasi saja.
Jika kamu mau SFX, minta secara eksplisit. Ada dua sumber: paket SFX orisinal buatan sendiri di `video/sfx/` (9 file WAV) dan pustaka berlisensi Pixabay berisi 19 suara
(whoosh, glitch, pop, click, impact, riser, ketikan, dll.) di `video/sfx/library/`, bebas dipakai komersial tetapi tidak boleh dijual atau dibagikan sendiri-sendiri.
Tabel kapan memakai suara yang mana ada di `video/references/audio-spec.md`.

> Buat Short ini dengan SFX: whoosh di tiap pergantian adegan, pop saat logo muncul, ding di CTA.

## 6. Batasan yang jujur

- Skill belum diuji dengan satu video penuh dari topik sampai MP4. Perkirakan perlu beberapa putaran penyesuaian di video pertama.
- Kemiripan "90%" dengan referensi belum terbukti. Hanya bisa diklaim setelah diukur (posisi elemen dan SSIM).
- Isi narasi referensi tidak dianalisis (tidak ada speech-to-text). Audio dianalisis dari sinyal, bukan didengar: SFX yang sangat pelan di bawah suara tidak bisa dipastikan tidak ada. Font persis dan parameter shadow/blur masih perkiraan.
- Remotion punya lisensi khusus yang bisa butuh lisensi perusahaan. Claude akan menyebutnya sekali bila dipakai.
- Memori claude-mem tersimpan di komputer/kontainer tempat sesi berjalan. Di cloud, memori hilang saat kontainer dihapus.

## 7. Jika ada masalah

| Gejala | Tindakan |
|---|---|
| Claude tidak memakai skill video | Sebut jenisnya: "pakai RQ Shorts Video" atau "pakai RQ YT Video" |
| Jawaban terlalu singkat/aneh | Mode hemat token (caveman) aktif. Ketik "stop caveman" untuk jawaban normal |
| Aset tidak bisa diambil | Kirim aset dalam zip |
| Render tidak sesuai | Sebut detik atau beat yang salah, Claude memperbaiki beat itu saja |
| Skill tidak muncul di sesi baru | Pastikan folder `.claude/` ada di repo yang dibuka (lihat `README_KIT.md`) |
