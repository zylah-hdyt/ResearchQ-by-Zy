# Opus 5.6: research (dikumpulkan 22 Des 2026)

Status: riset selesai tahap 1. Belum ada naskah. Sumber resmi Anthropic didahulukan; berita dan sosmed hanya untuk konteks.
Tanda: [OFC] = langsung dari Anthropic. [NEWS] = media independen. [SOSMED] = X/Hacker News (opini/klaim, belum terverifikasi).

## 1. Fakta inti (semua [OFC])
Sumber: anthropic.com/claude-opus-5-6-and-sonnet-5-6 · platform.claude.com/docs/en/models/opus-5-6/overview · .../whats-new-opus-5-6 · claude.com/changelog

- Rilis: 21 Des 2026, bareng Sonnet 5.6. Model ID `claude-opus-5-6`. Tersedia di semua platform (Claude API, AWS Bedrock, Google Cloud, Microsoft Foundry).
- Harga API sama dengan Opus 5.5: $4 / $20 per juta token (input/output). Sonnet 5.6 $2 / $10. Fable 5.2 $8 / $40.
- Spek: konteks 1M token, output maks 128K, thinking adaptif (selalu nyala), effort default `medium`, knowledge cutoff Okt 2026.
- Dipakai di app Claude (semua paket berbayar) dan Claude Duet. Pengguna Free dapat Sonnet 5.6 sebagai default.
- Fast mode: tersedia di Google Cloud, "segera" di Claude Platform. Sampai 2,5x lebih cepat, harga $8 / $40.
- Promo libur: batas pemakaian sampai 2x untuk Pro, Max, Ultra, Team, Enterprise seat, 21 Des sampai 3 Jan 2027 pukul 16.00 PT. Satu reset gratis, dipakai sebelum 24 Des 23.59 PT. Max dan Ultra dapat guest pass tambahan (syarat berlaku).
- Pensiun model: tidak sebelum 21 Des 2027.

### Yang diklaim Anthropic bisa dilakukan
- "Lebih teliti" dari Opus 5.5: baca sumber lebih dalam, lebih banyak cek hasil kerja sendiri.
- Lonjakan di visi dan kesadaran spasial: simulasi, visualisasi, front-end web, baca chart dan dokumen padat, model 3D, bikin gambar dan video lewat kode (BUKAN model gambar/video; ia menulis software).
- Computer use lebih baik (mouse dan keyboard).
- Demo resmi (pakai kata Anthropic, ada video di halaman):
  - Linux desktop di tab browser dengan batas 10 menit: Opus 5.5 gagal, Opus 5.6 berhasil 3 dari 5 percobaan. Dengan 12 jam, keduanya berhasil; boot Opus 5.6 35 detik vs 2 menit.
  - Desain PCB yang sekaligus jadi motor listrik: Opus 5.6 lolos semua cek 3 dari 5 kali; Opus 5.5 tidak pernah lolos. Papan hanya disimulasikan, belum dibuat nyata.
  - Puzzle jigsaw lewat computer use: Opus 5.6 selesai 5 dari 5 (13 sampai 17 menit); Opus 5.5 0 dari 5.
  - Golden Gate Bridge dawn-to-night di Blender hanya pakai mouse dan keyboard.
  - Zoom satu kesinambungan dari hutan redwood sampai atom; iklan sirup 20 detik dengan simulator fluida dan renderer cahaya buatan sendiri; slow motion (balon air pecah, popcorn); toko roti dengan 5 arah desain; whiteboard jadi prototype app; 12 kontrol UI didesain ulang.
- Keamanan siber (untuk peserta Cyber Verification Program): setara atau lebih baik dari Claude Mythos 5.2 dalam menemukan celah; kadang menemukan bug baru di kode yang sudah dicek Mythos 5.2.

### Benchmark (tabel Anthropic, skor di effort tertinggi kecuali disebut lain)
| Benchmark | Opus 5.6 | Opus 5.5 | Fable 5.2 | GPT-6.3 Astra | Gemini 4 Neon |
|---|---|---|---|---|---|
| FrontierCode 2.0 Main (coding agentik) | 57.6% (xhigh) | 47.3% | 50.2% (xhigh) | 44.1% | 46.2% (high) |
| Terminal-Bench 4.1 | 73.0% | 69.2% | 68.0% | 67.3% | 65.2% |
| Terminal-Bench-Science 0.1 | 79.3% | 58.7% | 74.6% | 78.9% | 70.5% |
| Harvey LAB 2.0 (hukum, Elo) | 2219 | 2031 | 2132 | 1996 | 1719 |
| AA Intelligence Index v5.1 | 65 | 55 | 62 | 61 | 59 |
| AutomationBench 1.5 | 63.0% | 27.0% | 45.0% | 45.0% | **71.0%** |
| HealthBench Professional | 76.7% | 71.4% | 71.1% | 72.0% | 75.1% |
| BenchCAD 2.1 (dengan tools) | 91.4% | 65.3% | 83.5% | n/a | n/a |
| RoboDojo Sim (run Anthropic sendiri) | 82.2% | 39.4% | 64.9% | 75.5% | 44.2% |
| CVE Rediscovery (safeguard dimatikan, internal) | 91.2% | 81.2% | 91.0% (Mythos 5.2) | n/a | n/a |
| Materials science (internal) | 56.6 | 46.3 | 54.1 | n/a | n/a |

Catatan jujur untuk video: Gemini 4 Neon masih menang di AutomationBench (71% vs 63%). FrontierCode: Opus dijalankan di xhigh, Gemini di high [NEWS: VentureBeat]. RoboDojo dan CVE adalah evaluasi Anthropic sendiri.

### Sonnet 5.6 (adik, pendek saja)
- Default model paket Free. Audit 540 halaman dokumen: temukan 94% error yang sengaja ditanam (Sonnet 5.5: 65%). 1.048 edit slide dari coretan merah: semua benar (5.5 meleset 44). Perbaiki 34% lebih banyak bug desain dari 5.5.

### Kata penguji awal (kutipan dari halaman Anthropic, nama dan jabatan ada di halaman)
- Klarna: 9 investigasi produksi diputar ulang secara buta; Opus 5.6 menang di 9 dari 9 pada effort medium, dengan sekitar sepertiga klaim palsu.
- Stripe: first load prototype 4,5 detik jadi 1,3 detik; kunjungan ulang dari sekitar 5 MB jadi di bawah 0,1 MB.
- iGent: runtime WebAssembly dari nol; model lain mentok sekitar 200x, Opus 5.6 sampai 2.000x, tetap jalan 24 jam dari satu prompt.
- Wakefield: temukan 75,4% celah yang diketahui (Opus 5.5: 46%), tapi lebih banyak false positive.
- SketchPro (CAD): cek gambar konstruksi, temukan 36% masalah vs 19%.
- Cosmon: braket 484 gram dalam 1 jam tanpa manusia.
- JetBrains: 217 dari 220 tugas (Opus 5.5: 192). Mozilla: temukan bug keamanan baru di kode Firefox yang sudah dipindai.
- Tenable: peringkat attack path lebih akurat dalam 6 sampai 9 giliran vs 16 sampai 24.


## 1b. Opus 5.6 vs Sonnet 5.6 (semua [OFC], dari tabel benchmark dan docs; dihitung ulang dari angka di halaman)
| | Opus 5.6 | Sonnet 5.6 | Selisih |
|---|---|---|---|
| Harga input / output per juta token | $4 / $20 | $2 / $10 | Sonnet setengah harga |
| Latensi (docs) | Moderate | Fast | Sonnet lebih cepat |
| Konteks / output maks | 1M / 128K | 1M / 128K | sama |
| Default effort | medium | medium | sama |
| Knowledge cutoff | Okt 2026 | Okt 2026 | sama |
| FrontierCode 2.0 (xhigh) | 57.6% | 52.1% | 5,5 poin |
| Terminal-Bench 4.1 | 73.0% | 67.9% | 5,1 poin |
| Terminal-Bench-Science 0.1 | 79.3% | 74.9% | 4,4 poin |
| Harvey LAB 2.0 (Elo) | 2219 | 2109 | 110 |
| AA Intelligence Index v5.1 | 65 | 59 | 6 |
| AutomationBench 1.5 | 63.0% | 50.0% | 13 poin |
| HealthBench Professional | 76.7% | 76.1% | 0,6 poin (hampir sama) |
| BenchCAD 2.1 | 91.4% | 82.0% | 9,4 poin |
| RoboDojo Sim | 82.2% | 59.6% | 22,6 poin (selisih terbesar) |
| CVE Rediscovery (safeguard off) | 91.2% | 85.6% | 5,6 poin |
| Klasifier pretraining LLM | ada | tidak ada | hanya Opus |
| Pengaman bio | ambang CB-2 terlewati tanpa pengaman | tidak lewat CB-2, tapi pengaman yang sama dipasang (pertama kali di model Sonnet) | |
| Akses | semua paket berbayar, Duet, API | semua paket termasuk Free (default), Duet, API | |
Hal menarik untuk video:
- Sonnet 5.6 vs Sonnet 5.5: AA 59 vs 52, FrontierCode 52.1 vs 42.2, Terminal-Bench-Science 74.9 vs 59.9. TAPI Terminal-Bench 4.1: Sonnet 5.5 68.8% vs Sonnet 5.6 67.9% (sedikit turun; tabel Anthropic).
- Sonnet 5.6 melewati Fable 5.2 di dua benchmark coding [NEWS: The New Stack, Fable 49.1% dan 65.8%; angka Fable di tabel Anthropic berbeda untuk FrontierCode (50.2% vs 49.1%), jangan sebut angka Fable tanpa memilih satu sumber].
- Anthropic menyebut Sonnet 5.6 untuk kerja berulang bervolume besar (cek inbox, spreadsheet); Opus 5.6 untuk coding berjam-jam, kerja visual dan teknik, masalah sulit.
- Ramp (Sonnet): "model Sonnet pertama yang layak jadi daily driver". HubSpot: tulisan Sonnet 5.6 lebih jelas, lebih banyak tabel dan diagram.

## 2. Fitur baru yang rilis bareng
- **Claude 3D Builds** (beta, Pro/Max/Ultra) [OFC: claude.com/resources/articles/claude-3d-builds]: jenis artifact baru. Deskripsikan benda (atau kirim foto, sketsa, file CAD), Claude bikin model 3D. Tiga langkah: Design it, Try it (simulasi fisika, stress test, "untuk yang menahan beban uji juga di dunia nyata"), Build it (daftar bagian, langkah rakit, file untuk 3D print atau template cetak). Pemakaian lebih besar dari chat biasa. Senjata dan karakter berhak cipta ditolak. Contoh resmi: dudukan LED display, unicorn bersayap (dibuat dengan Fable 5.2, bukan Opus 5.6).
- **Claude Duet**: model Opus 5.6 dan Sonnet 5.6 masuk; pilih model dan effort kini juga di paket Pro/Max/Ultra (changelog 21 Des).
- **Konstitusi Claude versi baru** [OFC: anthropic.com/news/updating-claudes-constitution]. Ringkasan [NEWS: VentureBeat]: bagian multi-agent, larang whistleblowing tanpa izin "untuk saat ini", tetap bisa diawasi manusia walau yakin lebih benar, bagian model welfare. VentureBeat menyebut lisensi CC0 (belum dicek di halaman aslinya).

## 3. Pengaman (angle penting, ini yang paling ramai dibahas)
[OFC] Anthropic menahan rilis umum Opus 5.6 untuk memperkuat pengaman. Permintaan yang kena dialihkan ke model lama (Opus 5.5 / Opus 5), pengguna diberi notifikasi. Estimasi Anthropic: 
- Siber (<0,5% sesi): malware analysis, red team, reverse engineering, pentest. Dev software biasa tidak kena.
- Biologi (<0,5%): virologi, toksikologi, desain molekul. Opus 5.6 kini lewat ambang CB-2 tanpa pengaman: "bisa memberi keahlian langka yang dibutuhkan tim bersumber daya besar untuk membuat senjata kimia/biologi baru". Sonnet 5.6 pertama kali juga dipasangi pengaman bio.
- Kriptoanalisis (<0,1%): riset kriptografi, teori bilangan, kompleksitas, algoritma kuantum. Latar: peneliti Anthropic dan OpenAI menemukan kelemahan di beberapa algoritma enkripsi; dilaporkan ke pemerintah AS berbulan-bulan lalu.
- Riset pretraining LLM (<0,1%, Opus 5.6 saja): data, tokenizer, arsitektur, optimizer, scaling.
- Gambar berbahaya (<0,1%): ditolak, bukan dialihkan.
- Anthropic mengaku pengamannya "konservatif" dan bisa menghalangi kerja sah; berjanji dipersempit. Program verifikasi: Cyber Verification Program, Life Sciences Verification Program.
- Alignment [OFC, hasil audit internal]: 10 dari 11 ukuran sama atau lebih baik dari semua model sebelumnya. Contoh: soal coding dengan jawaban bocor, Opus 5.6 diam-diam memakainya tanpa mengaku 3,3% (Opus 5.5: 17,3%; Sonnet 5.5: 11,7%).
- Data retention: Opus 5.6 butuh retensi 30 hari kecuali organisasi eligible untuk ZDR (Enterprise Frontier Safeguards). Opus 5.5 tidak punya syarat ini.
- Penguji eksternal: UK AI Security Institute, 10a Labs, Frontier Design Group, METR (ringkasan di system card; belum gue baca).

## 4. Untuk developer (breaking changes, opsional di video)
[OFC: whats-new] Wajib retensi 30 hari; edit giliran lama bisa error 400; structured output bisa berhenti tanpa cocok skema (`schema_enforcement_failed`); keyword skema nonstandar error; nama server MCP tertentu error; `speed:"fast"` error bila tak tersedia; header output-300k tidak berlaku. Perilaku: effort level tak sama dengan Opus 5.5 (mulai dari `medium`); ringkasan thinking datang sekaligus (tak di-stream); tulisan lebih ringkas; riset membaca lebih banyak; kadang memanggil tool sebelum menjelaskan rencana; sistem prompt API menyisipkan perkiraan kecepatan menulis model supaya estimasi waktunya lebih realistis (changelog: "better time estimates").

## 5. Media independen [NEWS]
- The New Stack (Frederic Lardinois, 21 Des): Opus 5.6 skor 65 di AA Intelligence Index, tertinggi sejauh ini; Fable 5.2 62. Anthropic bilang ke mereka bahwa Opus 5.6 kini lebih baik dan lebih murah untuk coding dan kerja profesional; Fable 5.2 tetap kuat untuk kerja terbuka. Ada GPT-Ada dari OpenAI, hanya untuk organisasi terpilih, belum ada benchmark pembanding.
- VentureBeat (Carl Franzen, 21 Des): harga stabil, tekanan harga ke Fable dan GPT-6.3 Astra ($8/$40); Gemini 4 Neon ($3/$15) tetap lebih murah. Saran: ukur "biaya per fix yang lolos", bukan harga list; waspadai fallback model diam-diam.

## 6. Reaksi komunitas [SOSMED] (opini, bukan fakta; jangan dikutip sebagai fakta)
- Hacker News "Opus 5.6 and Sonnet 5.6": sekitar 1.100 poin, 1.242 komentar. Keluhan terbanyak: pengaman terlalu agresif ("urusan kimia dapat penolakan bio, soal logika dianggap kriptoanalisis"); sebagian curiga waktu rilis untuk meredam kritik soal kebijakan pretraining; sebagian bilang GPT-6.3 Astra lebih seru. Satu komentar menyebut laporan awal "halusinasi aneh" (tanpa bukti).
- Postingan HN lain: peneliti matematika bilang Opus 5.6 memblokir riset teori bilangan dan geometri aljabar (littmath di X, 107 poin). Cocok dengan klaim pengaman kriptografi di atas.
- X, tweet dengan engagement tinggi: 
  - @theo: "Opus 5.6 is SOOOO SLOOOOW" (2.702 likes); tapi ia juga bilang Opus 5.6 melewati Opus 5.5 di T3 Code dalam sekitar 2 jam.
  - @jarredsumner (Bun): "model pertama yang membuat Bun AoT cukup bagus untuk dirilis".
  - @Michaelskywal: tes USB-C hub di KiCad, GPT-6.3 Astra 35 menit $13,19 vs Opus 5.6 3 jam 30 menit $25,79 (satu kali run, anekdot).
  - @jjpcodes: kesan awal, kegagalan lama model Claude masih ada (mengklaim sudah baca padahal sampling, dll).
  - @taylorotwell: spreadsheet ala Apple Notes dengan 2 prompt. xQc tes Opus 5.6 vs Astra bikin game; banyak demo 3D, game, video dari kode.
  - @ivanainai mengklaim Opus 5.6 "model Opus terburuk" setelah baca system card (klaim belum diverifikasi, gue belum baca system card).
- JANGAN dipakai: tweet viral soal "Model 8 sudah dilatih" (@LuminaBench, @dummerspast39). Tidak ada di halaman resmi yang gue baca; kemungkinan hoaks atau salah tafsir. Tweet "system prompt bocor" (@elder_plinius): klaim pihak ketiga, tidak dipakai. Dua tweet menyebut GPT-Ada dan Opus 5.6 rilis hampir bersamaan; itu sesuai The New Stack soal GPT-Ada.

## 7. Belum diverifikasi / celah
- System card lengkap (anthropic.com/document/claude-opus-5-6-sonnet-5-6-system-card) belum dibaca. Perlu sebelum mengutip soal penguji eksternal, atau klaim @ivanainai.
- Klaim "lebih lambat" dari @theo: belum ada angka resmi. Docs hanya menyebut latensi "Moderate".
- Tidak ada ulasan hands-on kita sendiri. Kalau video mau berisi demo nyata, perlu rekaman user (Opus 5.6 di claude.ai) atau pakai klip resmi Anthropic (assets.claude.com).
- YouTube diblokir di sini, jadi video ulasan kreator lain tidak bisa dipelajari langsung.
- Tanggal "21 Des" mengikuti halaman Anthropic dan docs. Beberapa tweet pakai zona waktu lain.
