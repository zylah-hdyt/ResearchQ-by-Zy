# Outline: "Claude Opus 5.6 and Sonnet 5.6 in 7 Minutes" (draft untuk disetujui)

Judul kerja (EN): Claude Opus 5.6 and Sonnet 5.6 in 7 Minutes
Target: 7:00 pas. Sekitar 1.000 kata VO English (150 kata per menit). Penonton umum. Semua fakta dari research.md (Anthropic dulu).

| # | Waktu | Bagian | Isi | Fakta sumber |
|---|---|---|---|---|
| 1 | 0:00 to 0:30 | Hook | Dua model baru, satu tabel harga, satu hal yang tidak diceritakan iklan: Anthropic menahan rilis Opus 5.6 supaya pengamannya diperkuat. Janji: 7 menit, kamu tahu mana yang kamu pakai. | Rilis 21 Des; "held back the general release" |
| 2 | 0:30 to 1:15 | Siapa mereka | Opus 5.6 = model besar untuk kerja sulit. Sonnet 5.6 = model harian yang lebih murah dan cepat. Harga $4/$20 vs $2/$10, konteks 1M untuk keduanya, harga sama dengan versi 5.5. Sonnet jadi default untuk pengguna Free. | Docs, halaman rilis |
| 3 | 1:15 to 2:25 | Angkanya | Tiga benchmark yang gampang dipahami orang awam: coding (57.6 vs 52.1 vs GPT-6.3 Astra 44.1), skor kecerdasan umum (65 vs 59), kerja bisnis otomatis (63 vs 50, tapi Gemini 4 Neon 71). Catatan jujur: sebagian tes dijalankan Anthropic sendiri. | Tabel Anthropic, The New Stack, VentureBeat |
| 4 | 2:25 to 4:00 | Opus 5.6 bisa apa | Empat demo resmi, satu kalimat tiap demo: Linux di tab browser (3 dari 5 vs gagal), desain papan sirkuit yang jadi motor, puzzle jigsaw lewat mouse (5 dari 5 vs 0 dari 5), animasi Golden Gate di Blender. Lalu "gambar dan video lewat kode": zoom hutan sampai atom, iklan sirup. | Halaman rilis (demo + catatan simulasi) |
| 5 | 4:00 to 4:50 | Sonnet 5.6 bisa apa | Kerja harian yang membosankan tapi penting: audit 540 halaman dokumen (94% error ketemu vs 65%), 1.048 edit slide benar semua, mencocokkan app dengan desain (34% lebih banyak bug terbaiki), email dokter yang sudah pindah praktik. | Halaman rilis |
| 6 | 4:50 to 5:20 | Fitur baru: 3D Builds | Deskripsikan benda, Claude buat model 3D, tes fisika, file siap 3D print. Beta untuk Pro/Max/Ultra, pemakaian lebih besar. | claude.com artikel 3D Builds |
| 7 | 5:20 to 6:10 | Sisi yang tidak diiklankan | Pengaman lebih ketat: permintaan di area siber, biologi, kriptografi, riset pretraining dialihkan ke model lama. Anthropic bilang <0,5% sesi, tapi di Hacker News banyak yang mengeluh terlalu agresif. Juga: sebagian pengguna bilang Opus 5.6 terasa lambat (satu opini, bukan angka resmi). | Halaman rilis; HN dan X dilabel "kata pengguna" |
| 8 | 6:10 to 6:45 | Pilih yang mana | Dua kolom: Sonnet untuk email, dokumen, spreadsheet, volume besar, dan gratis. Opus untuk masalah sulit, coding berjam-jam, desain dan teknik. Tips: mulai dari Sonnet, naik ke Opus kalau macet. | Halaman rilis, docs, VentureBeat |
| 9 | 6:45 to 7:00 | Penutup | Limit pemakaian 2x sampai 3 Januari untuk paket berbayar. CTA kecil: subscribe NotYourLecture. | Halaman rilis |

## Yang sengaja tidak dimasukkan
- Detail breaking change API (retensi 30 hari, structured output, dll): terlalu teknis untuk penonton umum. Bisa jadi satu video terpisah untuk developer.
- Konstitusi Claude versi baru: menarik tapi butuh waktu sendiri.
- Rumor ("Model 8", system prompt bocor): tidak terverifikasi.
- Contoh skripsi atau riset akademik.

## Tentang ketelitian
- System card belum dibaca. Jadi naskah hanya memakai klaim dari halaman rilis, docs, dan dua media independen.
- Angka pesaing (Astra, Neon) diambil dari tabel Anthropic; diberi catatan "Anthropic's own chart".

## Setelah disetujui
Naskah Indonesia (dibaca user), lalu English, VO, storyboard, G2 pratinjau, build. Bahasa visual default: hard-cut kinetic (rekomendasi, belum dijawab user).
