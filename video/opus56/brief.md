# Brief: "Claude Opus 5.6 vs Sonnet 5.6" (YouTube 16:9, English, NotYourLecture)

Keputusan user (22 Des): SATU video berisi Opus 5.6 dan Sonnet 5.6, dengan bab perbedaan keduanya. Penonton umum (kerja, kuliah, bisnis kecil, coding, desain, hobi), BUKAN khusus riset dan skripsi. Contoh, istilah, dan kata di layar tidak boleh condong ke skripsi.

Status: DRAFT untuk disetujui user (gate G1/G2). Belum ada naskah, belum ada build.
Riset: `research.md` (sumber Anthropic dulu). Standar: `.claude/skills/researchq-video-intelligence/` (DNA dari 3 referensi terukur) + `video/references/youtube-style-spec.md` (3 referensi YouTube).
Tag bukti: [M] terukur, [O] terlihat di frame, [E] perkiraan, [?] tidak bisa diverifikasi.

## 1. Tujuan dan penonton
- Penonton: luar negeri, orang umum yang pakai atau mau pakai AI untuk kerja, belajar, bisnis, coding, desain, hobi. Bukan peneliti dan bukan mahasiswa saja. Bahasa video: English (VO + teks layar). Naskah Indonesia dibaca user dulu sebelum English dibuat.
- Contoh penggunaan di layar (semua dari sumber resmi): audit dokumen dan edit slide (Sonnet), spreadsheet rencana kebun, website toko roti, prototype app dari sketsa whiteboard, desain benda untuk 3D print, debugging dan coding, desain UI. Tidak ada contoh skripsi, SPSS, atau riset akademik kecuali sumber resmi menyebutnya.
- Janji video: "Opus 5.6 atau Sonnet 5.6: mana yang kamu pakai, dan apa bedanya buat kerjaanmu". Nilai lebih dari video lain: sisi jujur (Gemini masih menang di satu benchmark, pengaman agresif, laporan lambat), bukan cuma brosur.
- Brand: konten ini luas. Jangan pakai maskot atau kata ResearchQ yang bernuansa skripsi. Channel tetap NotYourLecture.
- CTA kecil dan tenang (DNA: hold 3 sampai 4,6 s): subscribe NotYourLecture + link video Claude lain. Tanpa "like and subscribe" panjang.
- Durasi usulan: 7:00 sampai 7:30 (angle A). Belum dikonfirmasi user.

## 2. Kenapa video lama terasa seperti slideshow PPT (terukur)
| | yt1 final v9b [M] | standar long [E] |
|---|---|---|
| Shot terpanjang | 32,2 s | <= 10 s |
| Jeda terpanjang tanpa gerakan | 23,8 s | <= 5 s |
| Jendela 1 s yang ada gerakannya | 29 % | >= 50 % |
| Motion event per detik | 0,52 | >= 0,6 (referensi short 1,1 sampai 1,3) |
| Scene change per menit | 12,1 (cukup) | 10 sampai 26, target 12 sampai 20 |
Bacaan: rata-rata pace sudah oke, tapi ada bagian panjang yang diam. Satu layar putih, satu kartu, satu kalimat, lalu lama baru ganti. Itu yang terbaca sebagai PPT. Catatan: kamera drift pelan tidak terdeteksi sebagai gerakan, jadi sebagian "diam" itu sebenarnya bergerak pelan, tapi penonton tetap merasa statis [E].
Penyebab lain [O]: hampir semua scene = kartu putih di tengah + caption bawah. Tidak ada scene yang mengisi seluruh layar.

## 3. Ledger referensi: apa yang diambil dari tiap satu
Aturan skill: satu bahasa visual per video. Jadi referensi dipakai per KOMPONEN, bukan dicampur gayanya.
| Referensi | Jenis | Diambil | Tidak diambil |
|---|---|---|---|
| V1 Claude Motion x editor (31,6 s) [M] | short | Teks kinetik = caption (tanpa bar caption). Typewriter 0,05 s/char dengan kamera mengikuti caret. Kata diganti ikon. Tombol hold CTA 3,1 s. Palet biner abu muda / hitam. | 18 fps, durasi short |
| V2 editor + agent connect (34,6 s) [M] | short | Kata raksasa mengecil (pull-out) dari 88 % tinggi layar. Glyph jadi ikon. Flash 2 frame sebelum segmen baru. Kursor bernama dengan klik dan press state 3 frame. Gradient wipe untuk pembuka bab. | Palet putih-lavender penuh |
| V3 AI site builder (26,4 s) [M] | short | Match cut pada elemen yang tetap (tombol Publish). Panel 3D miring (perspective ~1200 px, rotateY 12 sampai 18 derajat [E]). Foto hangat berkontras dengan UI gelap. Satu thud rendah hanya di pergantian scene terkuat. | Merek, produk |
| y1, y2 YT-A "iso explainer" [M/O] | YouTube | Objek hero persisten yang berubah isi (object constancy). Build bertahap dalam satu scene (tambah logo, garis, kartu). Leader line berujung titik. Aksen satu warna. | Swipe blur sebagai transisi utama (bahasa lain), caption bawah per kalimat, latar radial abu |
| y3 YT-B "3D promo collage" [M/O] | YouTube | Potongan keras tiap 2,6 sampai 4 s. Screen recording asli di dalam mockup. Kata kunci kapital kinetik. Set dengan palet berbeda per bab. | Caption kuning slab, kapital tracking lebar (antislop) |
| Output sendiri v9b dan promo-newfeat [M] | kita | Pelajaran: apa yang gagal (bagian 2). promo-newfeat: cue SFX yang diselaraskan ke kata, kartu `shot` dan `badge` bisa dipakai ulang. | Latar putih statis, tile ikon melayang di background (ditolak user) |
| Demo resmi Anthropic (halaman rilis) [O] | footage | Klip asli: Linux di browser, PCB-motor, puzzle jigsaw, Golden Gate di Blender, simulasi (lihat research.md bagian 1). Dipakai FULL SCREEN. | Dipakai ulang di bab lain (dilarang > 5 menit) |

Celah (jujur): tidak ada satu pun referensi long-form yang dianalisis; band long itu hasil ekstrapolasi [E]. Referensi "orang-orang yang kelihatan bagus" yang user lihat belum ada di repo. Yang paling berguna: user kirim 2 sampai 3 file video long-form itu (YouTube diblokir di sini, jadi harus upload file). Lalu gue ukur pakai instrumen yang sama (`analyze_media.py`) dan band long diperbarui dari data nyata. Sampai itu ada, brief ini jalan dengan band [E].

## 4. Keputusan bahasa visual (butuh jawaban user)
User minta "tajam" DAN "transisi mulus". DNA mengukur 0 whip dan 0 dissolve dari 46 potongan: kesan "mulus" di referensi datang dari gerak ease-out, match cut, dan kamera, bukan dari transisi lembut.
- **Opsi 1 (rekomendasi): DNA hard-cut kinetic.** Potongan keras, setiap shot punya gerak masuk ease-out (0,25 sampai 0,6 s), push-in kamera, match cut antar shot, pull-out teks, footage resmi full screen. Mulus karena setiap elemen melambat halus. Cocok dengan "tajam".
- **Opsi 2: YT-A swipe.** Geser blur 0,3 sampai 0,57 s antar scene. Terasa lembut, tapi lebih dekat ke "slide yang berpindah" dan sudah dipakai di video lama.
Gue rekomendasikan opsi 1. Opsi 2 tidak dicampur di video yang sama.

## 5. Timing: struktur 7:10 (usulan, angka [E])
Target 15 scene change per menit, sekitar 105 shot. Median shot 3 sampai 4 s, tidak ada shot > 10 s tanpa tanda `hold`. Motion event minimal tiap 2 s. Bab dibuka dengan SATU transisi khusus + judul `pullout`.
| t | Bab | Isi (fakta dari research.md) | Visual utama | Full screen? |
|---|---|---|---|---|
| 0:00 to 0:35 | Hook | Satu klaim kuat, diucapkan di detik 0. Kandidat: "Anthropic delayed this model because it got too good at biology. Here is what they shipped." (cek ulang kata, bukan final) | Kata raksasa pull-out, lalu footage demo | Ya |
| 0:35 to 1:20 | Dua model, satu rilis | 21 Des, Opus 5.6 $4/$20, Sonnet 5.6 $2/$10 (setengah harga), keduanya 1M konteks, Sonnet jadi default paket Free | Dua kartu model bersebelahan, angka harga count-up, Fable $8/$40 sebagai pembanding | Teks dan angka mengisi layar |
| 1:20 to 2:30 | Benchmark | Opus vs Sonnet vs pesaing: AA index 65 / 59 / 61 (Astra), FrontierCode 57.6 / 52.1 / 44.1, AutomationBench 63 / 50 tapi Neon 71 | Bar race, satu metrik per shot, Opus dan Sonnet masuk dulu, pesaing menyusul | Ya |
| 2:30 to 4:10 | Demo Opus 5.6 | Linux di browser, PCB-motor, jigsaw, Blender, simulasi sirup, website toko roti, prototype dari sketsa | Klip resmi full screen, overlay kinetic kecil (3 dari 5 vs 0 dari 5) | Ya (inti video) |
| 4:10 to 5:00 | Demo Sonnet 5.6 | Audit 540 halaman (94% vs 65%), 1.048 edit slide benar semua, 34% lebih banyak bug desain terbaiki, email dokter yang pindah | Klip resmi + kartu `shot` hasil, angka count-up | Ya |
| 5:00 to 5:35 | 3D Builds | Design it, Try it, Build it | Screen asli bila ada; jika tidak, klip resmi + panel miring | Ya |
| 5:35 to 6:30 | Pengaman | Kena apa saja, ambang CB-2, keluhan Hacker News, janji dipersempit. Opus punya satu klasifier ekstra (pretraining LLM), Sonnet tidak | Peta lima area, ikon pengganti kata, kutipan komunitas sebagai kartu `shot` | Sebagian |
| 6:30 to 7:25 | Bedanya + pilih mana + CTA | Tabel keputusan: kerjaan harian, volume besar, gratis = Sonnet; masalah sulit, coding agent berjam-jam, visual dan teknik = Opus. Limit 2x sampai 3 Jan. CTA tenang 3 sampai 4 s | Dua kolom animasi (bukan tabel statis), lalu CTA | Sebagian |
Catatan: angka kasar, akan dipecah per kalimat setelah VO ada (`cuts_from_vo.py --profile long`). Durasi sekarang 7:25; boleh turun ke 7:00 kalau naskah padat.

## 6. Teks dan kinetic typography (aturan, dari typography-system.md)
- Satu hero line pada satu waktu, 1 sampai 4 kata, bold sans, sentence case, di tengah. Tidak ada bar caption; teks kinetik adalah caption. Kalimat penuh hanya untuk kutipan.
- Masuk besar dan lembut, selesai dengan mengecil (`pullout`: skala 3,5 ke 1, blur 40 ke 0 px, 0,3 sampai 0,6 s). Kata muncul dalam 0,2 s dari ucapan.
- Minimal satu penggantian kata atau huruf dengan ikon tiap 30 s. Satu kata sorot per layar paling banyak.
- Typewriter 0,05 s/char dengan caret untuk prompt dan kode. Scramble 2 sampai 4 frame/char untuk angka sebelum "mendarat" di nilai asli.
- Angka penting selalu count-up ke nilai asli (harga, skor, persen). Tidak ada angka karangan.
- Antislop: tanpa em dash di layar, tanpa ikon AI generik atau sparkles, tanpa label kapital tracking lebar, tanpa garis warna di tepi kartu.
- Subtitle: file SRT terpisah (en, id, dan bahasa lain bila perlu), tidak dibakar di video (keputusan user untuk yt1; konfirmasi untuk video ini).

## 7. Transisi dan animasi
- Default `cut`. Maksimal satu transisi khusus per 10 s, tidak dua khusus berturut-turut. Daftar: `buildcut` (kata membesar dan blur lalu potong), `mosaic` (3 frame), `flash` (2 frame, untuk perubahan besar), `gradwipe` (pembuka bab), `slide`, `matchcut` (elemen tetap di posisi sama).
- Setiap elemen melambat (ease out power 3 sampai 4, 0,25 sampai 0,6 s). Build sequence mempercepat (stagger 0,4 s turun ke 0,1 s).
- Kamera virtual: push-in 8 sampai 25 % selama shot pada UI datar; panel miring untuk kartu; tidak ada shot statis kecuali CTA.
- Footage full screen: Ken Burns pelan di bawah 6 %, selalu ada elemen kinetic di atasnya (angka, label, kursor) supaya tiap detik ada event.
- Warna: satu keluarga aksen per bab (terakota/koral Claude), latar terang hangat atau hampir hitam; bab demo boleh gelap penuh. Bukan putih datar terus.

## 8. SFX dan audio
- Suara dulu, -14 LUFS, true peak <= -1 dB (ukur, bukan didengar; akan ditulis begitu).
- Bed musik asli (sintesis sendiri) 14 sampai 20 dB di bawah suara, ducking oleh suara. Tanpa musik berhak cipta.
- Cue 0,2 sampai 0,55 per detik, sebagian besar frekuensi tinggi: click tiap klik kursor, tick untuk typewriter dan scramble, pop untuk ikon, whoosh untuk pull-out dan wipe, SATU thump di pergantian scene terkuat. Potongan keras diam kecuali perubahan besar.
- Pakai pack SFX user di `video/sfx/user/` (lokal, tidak di-commit). Cue mendahului visual 25 sampai 125 ms. Tidak ada cue yang menutup kata penting.

## 9. Rencana footage dan aset
- Klip resmi Anthropic dari halaman rilis (host `assets.claude.com`). Baru satu URL mp4 yang ketemu dari HTML halaman; demo lain mungkin dimuat dinamis [?]. Perlu dicek sebelum G2. Kalau kurang, fallback: capture layar user di claude.ai, atau animasi desain sendiri (data viz, bukan UI palsu).
- Keputusan user (22 Des): belum pakai screen recording. UI Claude (chat, kotak ketik, pilihan model, artifact, editor 3D Builds) dibuat ulang dengan kode, harus realistis dan meniru UI asli dari gambar resmi Anthropic. Hanya fitur yang memang ada, tidak mengarang tombol atau hasil. Nanti user mungkin menambah screen recording asli, jadi scene tiruan dibuat mudah diganti. Contoh di `style-menu/menu.png` panel 7 dan 8. Logo asli. Tanpa stok orang.
- Video > 5 menit: tidak boleh memakai sumber klip yang sama dua kali (`check_standard.py --footage`).
- Atribusi: sebutkan sumber Anthropic di deskripsi. Klip resmi dipakai sebagai ulasan berita; user memutuskan soal izin sebelum publish.
- Watermark: `{logo:'color/youtube-icon',logoSize:46,text:'NotYourLecture'}`. Nama model yang disebut di layar diverifikasi: Opus 5.6, Sonnet 5.6, Fable 5.2, Opus 5.5, Mythos 5.2 (akses terbatas).

## 10. Akurasi dan sikap
- Semua klaim punya sumber di research.md. Klaim komunitas diberi label "kata pengguna", bukan fakta. Hoaks "Model 8" dan "system prompt bocor" tidak dipakai.
- Tabel benchmark: sebut bahwa sebagian dijalankan Anthropic sendiri (RoboDojo, CVE) dan FrontierCode memakai effort berbeda antar model.
- Sebelum naskah final: baca system card (belum dibaca).

## 11. Kriteria lulus (diukur, bukan "kelihatan bagus")
`check_standard.py video.mp4 --profile long --words words.json --footage footage.json`:
- Scene change 12 sampai 20/menit, median shot 3 sampai 5 s, tidak ada shot > 10 s (kecuali `hold`), jeda gerak <= 5 s, jendela 1 s bergerak >= 50 %, motion event >= 0,6/s.
- -14 LUFS, TP <= -1 dB, cue 0,2 sampai 0,55/s, tidak ada footage berulang.
- Lalu contact sheet tiap awal scene dan +0,5 s. Laporan menyebut "audio diukur, tidak didengar".
- Finishing: tanpa `tmix`, noise, vignette (mengurangi ketajaman, terukur 5 sampai 9 %); hanya fade dan `eq`.

## 12. Urutan kerja dan gate
1. User jawab bagian 4 (bahasa visual) dan durasi. Opsional: kirim 2 sampai 3 file referensi long-form.
2. Baca system card, cek ketersediaan footage resmi.
3. Naskah Indonesia (`yt-script`), user baca dan setujui (G1). Lalu naskah English, VO.
4. Packaging: judul + thumbnail (`yt-package`), SEO, chapter.
5. `storyboard.json` + validasi, ringkasan gaya dari semua referensi disetujui, satu frame pratinjau (G2).
6. Build, ukur, perbaiki maksimal 3 putaran, kirim (G3). Tidak ada upload.
