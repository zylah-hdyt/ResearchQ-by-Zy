# Aset yang perlu diunduh untuk memperkaya video

Video revisi 2 sudah memakai logo Claude, logo pixel CLAUDE CODE, ikon app Claude Duet (assets.claude.com),
logo YouTube gambaran sendiri, dan foto Unsplash yang diolah jadi kolase halftone. Bagian di bawah ini yang **belum bisa saya
buat sendiri** karena harus berupa rekaman atau aset resmi. Taruh file di `source/remotion/public/` (atau kirim di chat)
dan saya pasang di scene yang tertulis.

## Prioritas 1 — paling menaikkan kualitas informasi

| # | Aset | Format | Dipakai di | Kenapa |
|---|------|--------|-----------|--------|
| 1 | Rekaman layar **claude.ai**: ketik pertanyaan, jawaban muncul (10–15 dtk) | MP4 1080p+ | 0:35 Claude (ganti ilustrasi chat) | Penonton lihat produk aslinya, bukan ilustrasi |
| 2 | Rekaman **Claude Code di terminal**: kasih tugas, lihat langkahnya jalan (15–20 dtk) | MP4 | 1:47 Agentic coding | Momen "wow" paling penting di video |
| 3 | Rekaman **Claude Code di VS Code** dan **tab Code di aplikasi desktop** (5–8 dtk masing-masing) | MP4 | 2:00 Surfaces | Bukti nyata "bisa dipakai di mana saja" |
| 4 | **Ikon app resmi Claude Code** (PNG transparan atau SVG), kalau ada | SVG/PNG | semua scene Claude Code (sekarang tile pixel `>_` buatan saya) | Logo pixel CLAUDE CODE sudah dipakai di 1:17; ikon kecilnya masih gambaran sendiri |
| 5 | Screenshot / rekaman **aplikasi Duet**: ringkasan pagi, permintaan konfirmasi, tugas terjadwal | PNG/MP4 | 2:49 Sehari dengan Duet, 3:21 Kendali | Menggantikan ilustrasi antarmuka |
| 6 | Screenshot **halaman harga Claude** (paket Free, Pro, Max, Ultra, Team) dari akun lo | PNG | 3:42–4:08 Ketersediaan & kuota | Angka dan nama paket langsung dari sumbernya |
| 7 | Screenshot **pengumuman Duet keluar dari uji coba** (blog/newsroom Anthropic) | PNG | 3:42 "Per Desember 2026" | Jadi bukti visual untuk klaim tanggal |

## Prioritas 2 — memperkaya visual

| # | Aset | Sumber resmi | Dipakai di |
|---|------|-------------|-----------|
| 8 | Logo **Anthropic** (wordmark) | anthropic.com, bagian press/brand | 0:00 "sama-sama dari Anthropic" |
| 9 | Ikon **VS Code** dan **JetBrains** | brand guidelines masing-masing | 2:00 Surfaces |
| 10 | Ikon **Gmail / Google Calendar** atau **Outlook** (sesuai yang benar-benar didukung Duet) | Google / Microsoft brand pages | 2:38 Hubungkan tools |
| 11 | Badge **App Store** dan **Google Play** resmi | developer.apple.com, play.google.com/intl/…/badges | 3:42 iOS & Android |
| 12 | Rekaman **notifikasi Duet di HP** (5 dtk) | rekaman layar HP sendiri | 3:09 "laptop mati, Duet tetap jalan" |
| 13 | **Foto/avatar channel NotYourLecture** resolusi tinggi (min. 800×800) | punya lo sendiri | watermark, popup subscribe, end screen (sekarang monogram "NYL") |

## Opsional

- **Stock video** (bukan foto): orang mengetik di laptop, mahasiswa di perpustakaan, meeting kantor — misalnya dari Pexels Videos
  (bisa saya unduh sendiri kalau lo setuju sumbernya).
- **Musik berlisensi** (YouTube Audio Library / Epidemic Sound) kalau mau menggantikan musik ambient sintetis buatan saya.
- **Paket SFX** (whoosh, pop, klik) berlisensi untuk transisi yang lebih "mahal" bunyinya.

## Catatan lisensi & skill

- Skill **onetake** berlisensi *PolyForm Noncommercial* — gratis hanya untuk penggunaan non-komersial. Kalau channel
  lo dimonetisasi atau untuk klien, perlu lisensi komersial (onetake Pro). Di video ini saya hanya menerapkan prinsip
  geraknya di Remotion; tidak ada kode onetake yang ikut di render.
- Skill **gbro-collage-broll** (MIT) butuh `GEMINI_API_KEY` dan generator gambar bawaan Codex untuk membuat kolase
  dan video AI. Di sesi ini B-roll kolase dibuat langsung di Remotion dari foto Unsplash yang dijadikan halftone.
  Kalau mau kolase hasil AI, kirim API key lewat form kredensial (jangan di chat).
