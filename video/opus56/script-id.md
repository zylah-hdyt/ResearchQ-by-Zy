# Naskah Indonesia (G1, menunggu persetujuan): "Claude Opus 5.6 and Sonnet 5.6 in 7 Minutes"

Status: DRAFT 1. Dibaca user dulu. Setelah disetujui: versi English, VO, storyboard, G2 pratinjau satu frame, build.
Sapaan: "kamu" untuk penonton, "gue" untuk narator (sama seperti naskah promo yang sudah disetujui).
Sumber: semua angka dari `research.md` (Anthropic dulu). Tanda [OFC] = halaman resmi Anthropic, [NEWS] = media, [SOSMED] = pendapat pengguna.
Perkiraan durasi: 950 kata. Pada 150 kata per menit = 6:20, pada bicara santai 140 kata per menit = sekitar 6:45. Sisa waktu sampai 7:00 untuk jeda visual (demo, animasi subscribe). Dihitung dari jumlah kata, bukan dari rekaman; dihitung ulang setelah VO.

## Hook (dua pilihan)
Skor `hookscore.py` hanya bisa membaca bahasa Inggris, jadi skor di bawah dari terjemahan Inggrisnya. Itu petunjuk kasar, bukan hukum.
- **A (dipakai):** "Kamu mau pilih Opus 5.6 atau Sonnet 5.6? Jawabannya bukan yang lebih mahal." Skor 56, WORKABLE. Formula: pertanyaan langsung yang membalik asumsi.
- **B:** "Anthropic sengaja menahan rilis Opus 5.6, dan kamu nggak akan nemu alasannya di iklan." Skor 49, WEAK. Formula: The Origin.
Kandidat lain yang tidak dipakai: puzzle jigsaw 5 dari 5 (39), Claude gratis ngalahin yang berbayar (40), harga beda dua kali lipat (37).

## Naskah (baca ini)

**1. Hook**
Kamu mau pilih Opus 5.6 atau Sonnet 5.6? Jawabannya bukan yang lebih mahal.
Dua model Claude baru ini keluar 21 Desember. Harganya beda dua kali lipat, dan dari luar keduanya kelihatan sama-sama jago.
Tapi ada satu hal yang jarang dibahas: Anthropic menahan rilis umum Opus 5.6 supaya pengamannya diperkuat, dan itu mengubah siapa yang cocok memakainya.
Di video ini gue rangkum semuanya dalam tujuh menit: angkanya, kerjanya, sisi yang nggak diiklankan, dan satu jawaban yang jelas buat kamu.

**2. Siapa mereka**
Singkatnya begini. Opus 5.6 itu model besar untuk kerjaan sulit. Sonnet 5.6 itu model harian yang lebih murah dan lebih cepat.
Lewat API, Opus 5.6 harganya 4 dolar per sejuta token masuk dan 20 dolar per sejuta token keluar. Sonnet 5.6 setengahnya: 2 dolar dan 10 dolar. Harga Opus sama dengan Opus 5.5, jadi nggak naik.
Keduanya bisa membaca bahan yang sangat panjang, sampai satu juta token, dan menulis sampai 128 ribu token sekali jawab.
Dan kalau kamu pakai Claude gratis, ada kabar baik: Sonnet 5.6 sekarang jadi model bawaan paket Free. Opus 5.6 ada di semua paket berbayar.

**3. Angkanya**
Sekarang angkanya. Peringatan dulu: semua angka ini dari tabel Anthropic sendiri, dan sebagian tesnya mereka jalankan sendiri. Anggap ini petunjuk, bukan vonis.
Pertama, coding. Di tes FrontierCode 2.0, Opus 5.6 dapat 57,6 persen, Sonnet 5.6 dapat 52,1 persen, dan GPT-6.3 Astra dari OpenAI 44,1 persen. Opus dijalankan di pengaturan usaha tertinggi.
Kedua, skor kecerdasan umum. Opus 5.6 dapat 65, Sonnet 5.6 dapat 59. Sebagai pembanding, Fable 5.2, model Anthropic yang harganya 8 dan 40 dolar, dapat 62.
Ketiga, kerjaan bisnis otomatis, namanya AutomationBench. Opus 5.6 dapat 63 persen, naik jauh dari 27 persen di Opus 5.5. Sonnet 5.6 dapat 50 persen. Dan di tes ini Opus justru kalah: Gemini 4 Neon dari Google dapat 71 persen. Gue sebut ini karena nggak adil kalau cuma yang menang yang dibahas.

**4. Opus 5.6 bisa apa**
Terus, Opus 5.6 sebenarnya bisa ngapain? Anthropic menunjukkan beberapa demo di halaman rilisnya. Semuanya klaim mereka, belum gue tes sendiri.
Pertama: bikin komputer Linux yang jalan di dalam satu tab browser, dengan batas waktu 10 menit. Opus 5.5 gagal. Opus 5.6 berhasil tiga dari lima percobaan.
Kedua: mendesain papan sirkuit yang sekaligus berfungsi sebagai motor listrik. Opus 5.6 lolos semua pengecekan tiga dari lima kali. Opus 5.5 nggak pernah lolos. Tapi papannya cuma disimulasikan, belum dibuat sungguhan.
Ketiga, yang paling gampang dibayangin: menyelesaikan puzzle jigsaw lewat computer use, artinya Claude menggerakkan mouse dan keyboard sendiri. Opus 5.6 selesai lima dari lima, 13 sampai 17 menit tiap percobaan. Opus 5.5: nol dari lima.
Keempat: animasi Golden Gate Bridge dari fajar sampai malam di Blender, hanya pakai mouse dan keyboard.
Satu hal biar nggak salah paham: Opus nggak punya model gambar atau video. Zoom dari hutan redwood sampai ke atom, atau iklan sirup dua puluh detik, dibuat dengan menulis kode yang menggambar dan merender. Hasilnya video, tapi caranya software.

**5. Sonnet 5.6 bisa apa**
Sekarang Sonnet 5.6. Kerjaannya kurang glamor, tapi justru yang dibutuhkan kebanyakan orang tiap hari.
Menurut Anthropic, di tes audit dokumen 540 halaman, Sonnet 5.6 menemukan 94 persen kesalahan yang sengaja ditanam. Sonnet 5.5 cuma 65 persen.
Di tes lain, ia mengerjakan 1.048 edit slide dari coretan merah, dan semuanya benar. Sonnet 5.5 meleset 44.
Saat mencocokkan aplikasi dengan desain, ia memperbaiki 34 persen lebih banyak bug dibanding Sonnet 5.5.
Satu catatan jujur dari tabel yang sama: di Terminal-Bench 4.1, Sonnet 5.6 dapat 67,9 persen, sedikit di bawah Sonnet 5.5 yang 68,8. Jadi nggak semua angka naik.

**6. Fitur baru: 3D Builds**
Satu fitur baru rilis bareng mereka: Claude 3D Builds, masih beta untuk paket Pro, Max, dan Ultra.
Kamu deskripsikan benda yang mau dibuat, atau kirim foto, sketsa, atau file CAD, lalu Claude membuat model 3D-nya. Ada tiga langkah: Design it, Try it, di mana bendanya disimulasikan dan di-stress test, dan Build it, yang memberi daftar bagian, langkah rakit, dan file untuk 3D print.
Pemakaiannya lebih besar dari chat biasa, dan permintaan senjata atau karakter berhak cipta ditolak.

**7. Sisi yang nggak diiklankan**
Sekarang bagian yang gue janjiin di awal. Anthropic menahan rilis umum Opus 5.6 supaya pengamannya diperkuat. Hasilnya: permintaan di area tertentu, yaitu keamanan siber, biologi, kriptografi, dan riset pelatihan model bahasa, bisa dialihkan ke model yang lebih lama, dan kamu diberi tahu.
Anthropic memperkirakan itu kena kurang dari setengah persen sesi untuk siber dan biologi, dan kurang dari 0,1 persen untuk kriptografi dan riset pelatihan.
Tapi mereka sendiri mengaku pengamannya konservatif dan bisa menghalangi kerja yang sah, dan berjanji mempersempitnya. Di Hacker News, utasnya sampai sekitar 1.100 poin dan banyak komentarnya soal ini: pengguna bilang terlalu agresif. Itu pendapat pengguna, bukan data resmi.
Soal kecepatan, ada pengguna populer di X yang bilang Opus 5.6 lambat. Anthropic nggak memberi angka, cuma menulis latensi Opus "moderate" dan Sonnet "fast".
Dan gue jujur: gue belum baca system card lengkapnya. Jadi bagian ini dari halaman resmi dan komentar pengguna.

**8. Pilih yang mana**
Jadi, pilih yang mana? Ini saran gue, bukan klaim Anthropic.
Mulai dari Sonnet 5.6 untuk kerjaan harian: email, dokumen, spreadsheet, kerjaan berulang dalam jumlah banyak. Setengah harga, lebih cepat, dan gratis di Claude.
Naik ke Opus 5.6 kalau kerjaannya sulit: coding berjam-jam, desain dan teknik, atau tugas yang bikin Sonnet macet.
Dan kalau kerjaanmu menyentuh siber, biologi, atau kriptografi, cek dulu apakah pengamannya bakal menghalangi.

**9. Penutup**
Satu info terakhir: sampai 3 Januari, batas pemakaian untuk paket berbayar dinaikkan sampai dua kali lipat.
Kalau video ini membantu, subscribe NotYourLecture. Di sini kita belajar AI, riset, dan statistik dengan bahasa yang gampang. Sampai ketemu di video berikutnya.

## Beat table (G1)
Tiap bagian punya latar sendiri yang bergerak. Logo selalu logo asli. UI Claude dibuat ulang dengan kode. Watermark: avatar bulat + NotYourLecture.
| # | Waktu | VO (inti) | Di layar | Latar | Maskot | SFX |
|---|---|---|---|---|---|---|
| 1 | 0:00-0:30 | Pilih Opus atau Sonnet? Bukan yang mahal | Teks besar mengecil: "Opus 5.6 or Sonnet 5.6?", lalu dua kartu harga miring | Hitam, cahaya hijau dan biru, grid bergerak | Ya, kanan bawah, duduk di garis bawah layar (m_open) | whoosh, pop, thump |
| 2 | 0:30-1:15 | Siapa mereka, harga, 1M token, Free | Dua kartu kaca, angka $4/$20 dan $2/$10 naik hitung; logo Claude; label "Free: Sonnet 5.6" | Gradient hijau | Tidak | pop, ticks |
| 3 | 1:15-2:25 | Tiga benchmark + catatan jujur | Grafik batang tumbuh satu per satu: FrontierCode, AA Index, AutomationBench (Gemini 4 Neon menang, ditandai) | Putih bersih, titik bergerak | Tidak | pop per batang, tick |
| 4 | 2:25-4:00 | Empat demo + "bukan model gambar" | Klip resmi Anthropic layar penuh (bila ada) atau UI tiruan; label kecil "3 of 5 vs fail", "5 of 5 vs 0 of 5"; catatan "simulated only" | Hitam/hijau penuh layar | Ya, sekali (m_warn) di bagian "bukan model gambar" | swoosh antar demo, click |
| 5 | 4:00-4:50 | Sonnet: audit, slide, bug | Kolom yang terisi satu per satu, angka 94% vs 65% naik hitung, baris kecil "Terminal-Bench turun" | Krem hangat | Tidak | pop, ding kecil |
| 6 | 4:50-5:20 | 3D Builds | UI tiruan 3D Builds, tab Design it, Try it, Build it; benda berputar | Hijau gradient + lantai grid | Tidak | click, whoosh |
| 7 | 5:20-6:10 | Pengaman, HN, kecepatan, system card | Empat chip area (siber, biologi, kriptografi, riset pelatihan) masuk satu-satu; label "kata pengguna" beda warna dari "kata Anthropic" | Hitam redup | Tidak | riser, thump |
| 8 | 6:10-6:45 | Pilih yang mana | Dua kolom Sonnet vs Opus, chip masuk bergantian; ujungnya "mulai dari Sonnet" | Terakota gradient | Ya, tengah-kanan, duduk di tepi kartu (m_thumb) | pop, click |
| 9 | 6:45-7:00 | Limit 2x, subscribe | Teks "2x sampai 3 Jan"; kartu subscribe: klik Subscribe, klik lonceng | Putih bersih | Ya, kanan bawah (n_wink) | click saat Subscribe, ding di lonceng |

## Klaim yang harus dicek ulang sebelum VO
1. Semua angka benchmark di bagian 3 dan 5: salin dari tabel di halaman rilis, jangan dari ingatan. Terutama 63% vs 27% AutomationBench, Terminal-Bench 67,9 vs 68,8.
2. "Opus ada di semua paket berbayar" dan "Sonnet 5.6 default paket Free": cek changelog.
3. Batas 2x sampai 3 Januari: cek jam dan paket yang dapat (Pro, Max, Ultra, Team, Enterprise seat).
4. Hacker News "sekitar 1.100 poin": angka itu dari saat riset; cek ulang sebelum render.
5. Pernyataan latensi "moderate" dan "fast": cek docs sekali lagi.
6. Klip demo resmi: hanya satu URL mp4 ditemukan; cek apakah demo lain bisa diambil. Kalau tidak, pakai UI tiruan dan label "Anthropic's demo".
7. System card belum dibaca. Naskah sudah bilang itu terang-terangan di bagian 7.
8. Nama "GPT-6.3 Astra" dan "Gemini 4 Neon" dari tabel Anthropic. Tampilkan "Anthropic's own chart" di layar.

## Sengaja tidak dimasukkan
Breaking change API, konstitusi Claude baru, rumor "Model 8" dan system prompt bocor, contoh skripsi.
