> Superseded in depth by `reverse-engineering-3-refs.md` (protocol A-K) and the skill `.claude/skills/researchq-video-intelligence/`. Numbers here are the first pass; where they differ, the skill's `dna.json` is current.

# Video Reference Intelligence: 3 referensi pilihan user (AI-tool promo, 26-35 dtk)

Tag data: **[M]** terukur (ffmpeg, `hyperframes measure`, faster-whisper), **[E]** estimasi dari contact sheet 1 fps dan filmstrip 15 fps, **[?]** belum bisa diverifikasi.
File sumber (diunduh user lewat snapgram, jangan di-commit): V1 `25f584a3-…bh1xxavmx3ru.mp4`, V2 `a2ed656e-…pwaam7apcswj.mp4`, V3 `10f90bb5-Your_idea_doesn_t_need_a_dev_team…mp4`. Sheet dan JSON ukur ada di scratchpad sesi, bukan di repo.

## 0. Data teknis [M]

| | V1 (Claude Motion x InVideo) | V2 (InVideo MCP) | V3 (Blink) |
|---|---|---|---|
| Durasi / frame rate | 31.6 s / 18 fps | 34.6 s / 30 fps | 26.4 s / 30 fps |
| Resolusi / bitrate video | 1276x718 / 0.58 Mbps | 1276x718 / 0.70 Mbps | 1276x718 / 0.51 Mbps |
| Loudness / LRA | -14.2 LUFS / 1.8 LU | -14.3 LUFS / 2.2 LU | -14.2 LUFS / 3.9 LU |
| Suara | VO Inggris kontinu + musik | VO + musik | VO + musik |
| Hard cut | 16 (30.3/menit) | 16 (27.7/menit) | 14 (31.8/menit) |
| Shot rata-rata / median / min / maks | 1.86 / 1.72 / 0.89 / 3.15 s | 2.04 / 1.50 / 0.07 / 6.60 s | 1.76 / 1.33 / 0.10 / 4.64 s |
| Cut berdampak besar (change ≥ 60) | 7 | 6 | 4 |
| Onset audio kuat | 37 (1.17/dtk) | 28 (0.81/dtk) | 27 (1.02/dtk) |
| Lantai level p5 / p50 | -22.4 / -15.3 dBFS | -25.8 / -16.0 dBFS | -34.9 / -15.2 dBFS |
| Luma / warmth | 125 / 0.6 | 211 / 4.5 | 167 / 1.4 |

Catatan: ketiganya sudah kena kompresi Instagram (true peak hasil decode +0.8 sampai +2.9 dBFS, itu artefak AAC). Standar kita tetap true peak ≤ -1 dB.

## 1. Analisis per video

### V1: "This motion graphic took only one prompt" (31.6 s)
Timeline [M untuk cut, E untuk isi]:
- 0.00-1.33: latar abu terang berbintik. Teks "This" dan "graphic" terpisah ke kiri-kanan, kartu chart hitam muncul di tengah. Teks dan VO sinkron ("This@0.0 motion@0.2 graphic@0.5").
- 1.33, 2.50 (change 125.6), 4.56 (182.7): tiga cut cepat ke UI chart gelap yang di-zoom penuh, batang chart tumbuh, kursor panah.
- 4.5-9.0: "Tired of AI videos" muncul kata per kata, foto stok berhamburan muncul satu per satu di sekitar teks (collage). Cut di 7.17 dan 8.83. Ada dua "fast move" (8.06, 9.61) yang bukan cut.
- 9.0-12.6: rekaman layar Claude (menu Connectors), zoom ke area UI. Cut 10.83 dan 12.61 (196.5).
- 13-14: teks super besar diketik dengan caret ("…nd mot|"), hold 0.89 s di 14.0. Cut 14.89.
- 14-16: kotak composer Claude mengetik prompt, tombol kirim oranye diklik.
- 16.17-25: UI editor video gelap, kamera maju dan mundur ke chart yang sedang diedit (zoom ke bar 19-22, ke judul 24-25). Cut 16.17, 17.28, 19.0.
- 26-29: bg terang, ikon Claude, teks "You fine-t…" muncul huruf per huruf. 29: mockup HP naik dari bawah (fast move 29.89).
- 30-31.6: teks "I'll send you the connector." di kiri, mockup HP di kanan (CTA, tahan 3.15 s).

### V2: "Your AI doesn't just think anymore" (34.6 s)
- 0-2.1: bg putih berpetak tipis. "Your AI" dengan logo ChatGPT, "doesn't just think" dengan huruf diganti ikon (lampu menggantikan "i", ikon menggantikan "o") [E]. Cut 2.13, 2.90, 3.67 (tiga potongan 0.77 s).
- 3-4: kolom ketik "It can edit too" dengan efek scramble: karakter berikutnya berputar sebagai glyph sebelum jadi huruf [E, dari filmstrip].
- 4-7: mockup monitor di meja pink, kamera maju pelan (virtual push) [E]. Cut 6.30. Di 6-7 panel prompt hitam masuk dari kiri dengan pill merah "instead of telling you how?".
- 7.80 (change 229.5, cut terkeras di semua referensi): ke "invideo Remote Agents": pill di tengah, label kursor ber-nama (Claude, Codex, Cursor, You) melayang di sekitarnya, baris logo di bawah bergeser ke kiri (pan) [E].
- 11: tombol oranye "Connect invideo", kursor "You" mengeklik. 12: spinner loading (hold 0.97 s). 13: teks "completely".
- 14.4-23.4: UI timeline editor: klip warna-warni, kursor "Claude/Cursor/Codex" menyeret dan memotong klip, kotak seleksi, foto masuk dengan duotone merah-pink lalu normal. Satu shot panjang 6.6 s (7.8-14.4) berisi 37 perubahan internal.
- 23.37: dock Mac di atas wallpaper rumput, ikon Pr/Ae membesar saat kursor lewat. 25-26: "to edit op" jadi "to edit manually." 27: gradien merah-koral dengan teks "invideo was". 28-29: "invideo was built for a [ikon orang] and [Claude][ChatGPT] to edit together" dengan ikon sebaris di dalam kalimat.
- 30-31: "Comment INVIDEO". 32-34.6: end card dengan latar produk yang diburamkan bertahap, logo dan "I'll send you the MCP link for free." (hold 2.9 s).

### V3: "Your idea doesn't need a dev team anymore" (26.4 s)
- 0-3.7: bola gradien biru-hijau buram, mengecil jadi titik kuning. Muncul bubble chat "What can I get done for you today?" lalu bubble prompt abu, "Thinking…" di 3.0.
- 3.73: cut ke mockup website mengambang, kamera maju pelan 4-7 [E]. Di 5-6 layar terbelah: panel chat kiri, website kanan.
- 7-11: kotak prompt, status "Generating |" lalu "Adding the u|" diketik, kartu UI (foto, widget cuaca, review) terbang masuk dan menyusun halaman, makin cepat (8→10), berakhir di dashboard penuh (11).
- 12.30 (change 108): cut ke foto hangat pria di laptop + panel gelap "Core Systems". 13-15: panel miring 3D dengan perspektif lalu membesar, daftar Authentication/Payment/Security/User Flow dengan ikon warna-warni, tombol biru ber-panah ditekan di 15.0.
- 16.27: layar hitam, ikon panah hijau →| lalu "When something breaks" (kata "breaks" disorot kuning), teks diketik "push" dan ".collap". 19-20: kode muncul.
- 20.60: foto hangat perempuan di laptop dengan teks "Make Ideas Real." di atas foto.
- 22-26.4: bg terang, tombol hitam "Publish" diklik kursor, jadi pill "Build it with", lalu "Build it with blink.", lalu "Comment BLINK to get the link" kecil di tengah. Shot 4.33 s ('Publish' sampai 'Build it with blink.') dan shot terakhir 4.64 s ('Comment BLINK') ditahan sebagai CTA.

## 2. Motion dan transisi [M/E]
- **Cut:** hampir semuanya hard cut, bukan blur-fade. Cut terkeras (change 108-229) dipakai untuk pindah dunia visual (UI→UI beda konteks), cut kecil (14-35) dipakai untuk "ganti tampilan di tempat yang sama".
- **Di antara cut selalu ada gerakan:** push-in pelan di mockup, zoom ke area UI, kartu terbang masuk, teks diketik, kursor bergerak. Shot statis hampir tidak ada kecuali CTA akhir.
- **Whip/geser** hanya muncul sebagai "fast move" di dalam shot (V1 8.06, 9.61, 29.89), bukan pengganti cut.
- **Flash-frame:** V2 punya shot 0.07 s dan 0.17 s (18.4 dan 18.5 / 19.9 / 20.1), V3 shot 0.10 s: transisi satu-dua frame.
- **Easing:** [?] belum diukur. Dari filmstrip: masuk dengan ease-out cepat tanpa overshoot besar, panel 3D V3 ease-in-out lambat. `hyperframes measure curve` belum dijalankan.

## 3. Tipografi dan komposisi [E]
- Satu kalimat pendek (2-5 kata) per layar, di tengah, ukuran besar, kata muncul sinkron dengan VO. Teks yang bergerak **menggantikan caption** (tidak ada pill caption terpisah).
- Variasi bahasa teks: kata terpisah kiri-kanan memberi ruang kartu (V1 0-2), huruf diganti ikon (V2), scramble glyph saat mengetik (V2), caret mengetik besar (V1, V3), highlight kata kunci (V3 "breaks"), ikon sebaris di kalimat (V2 28-29), teks di atas foto (V3).
- Palet per video konsisten dan tidak dicampur: V1 abu terang + UI gelap + chart magenta/cyan/ungu; V2 putih + pink/koral + merah; V3 abu terang + biru + foto hangat + hitam.
- CTA: perintah komentar/link, teks kecil, ditahan 3-4.6 s.

## 4. Sound design [M untuk onset, E untuk jenis]
- Onset kuat sekitar 0.8-1.2/dtk, seluruh onset 240-300 (termasuk fonem VO). Densitas transien pita tinggi (SFX) ≈ 0.57-0.61/dtk, hampir sama dengan promo v3 kita (0.58/dtk).
- Ada musik bed terus-menerus di V1 dan V2 (p5 -22 dan -26 dBFS) dan lebih dinamis di V3 (p5 -35, LRA 3.9).
- VO dikompres tebal, masternya -14.2 LUFS.
- Jenis tiap SFX per timestamp [?]: belum diklasifikasi, hanya posisi onset.

## 5. Sintesis lintas referensi (Visual Language Spec, usulan)
Universal di ketiganya (aman jadi standar):
1. Durasi shot median 1.3-1.7 s, rata-rata 1.8-2.0 s, 28-32 cut/menit, 4-7 cut berdampak tinggi per 30 dtk.
2. Satu shot panjang (3-6.6 s) dibolehkan kalau isinya animasi UI yang terus berubah (≥ 30 perubahan).
3. Teks = caption = visual, sinkron ke VO per kata. Tidak ada pill caption bawah.
4. Gerakan di dalam shot di setiap saat (push-in, zoom ke UI, ketikan, kursor).
5. Dunia UI dibangun dari komponen asli/tiruan yang bergerak (bukan screenshot diam), dengan kursor sebagai alat bercerita.
6. Foto stok hangat dipakai singkat (1-2 s) sebagai jeda emosi, bukan konten utama.
7. CTA tahan 3-4.6 s, teks kecil, aksi satu kata ("Comment X", "link").
8. Master -14.2 LUFS, musik bed tetap ada, SFX ≈ 0.6/dtk.

Khusus per konteks (jangan dicampur):
- Chart/data gelap dengan zoom (V1), kursor multiplayer ber-nama (V2), panel 3D miring dan status "Generating" (V3).
- Gaya New_Style (cut lembut, sedikit hard cut) bertentangan dengan ketiga ini. Pilih satu bahasa per video.

## 6. Perbandingan dengan produksi kita [M]
| | 3 referensi | promo v3 | yt1 (klip 40 s dari 5:00) |
|---|---|---|---|
| Hard cut/menit | 28-32 | 1.9 (transisi kita whip/blur, tidak terhitung cut) | 10.5 |
| Shot rata-rata | 1.8-2.0 s | 15.5 s (hanya 2 hard-cut shot) | 5.0 s |
| Edge p99 (ketajaman, dinormalisasi ke sisi pendek 720) | 54-62 | 105.7 | 67.1 |
| Bitrate bits/piksel/frame | 0.019-0.035 | n/a | 0.046 |
| Filter lembutkan | tidak ada yang terdeteksi | blur transisi | `tmix=3 frames 1-2-1` + `noise` di `post.sh` |

Kesimpulan [M]: ketajaman piksel kita **tidak** lebih rendah dari referensi (edge p99 setara atau lebih tinggi, bitrate per piksel lebih tinggi). Keluhan "kurang tajam" kemungkinan besar persepsi gerak: `tmix` rata-rata 3 frame mengaburkan semua objek yang bergerak, dan shot kita 2.5-3x lebih panjang dengan gerakan lebih sedikit. [?] Perlu A/B: render 5 detik sama dengan dan tanpa `tmix`, bandingkan edge p99 di frame yang bergerak.

## 7. Batas dan hal yang belum diverifikasi [?]
- Kurva easing sebenarnya, jenis tiap SFX, dan tipe font tidak diukur.
- Resolusi referensi hanya 1276x718 hasil unduhan Instagram, jadi detail tipografi kecil tidak bisa dibaca akurat.
- Referensi berumur 26-35 dtk (promo). Pola ritme untuk video 5-15 menit adalah ekstrapolasi, bukan terukur.
- Belum ada pengukuran camera move per shot (skala/pergeseran) yang numerik.
