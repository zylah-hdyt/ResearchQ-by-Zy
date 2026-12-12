# Publish package: Claude vs Claude Code vs Claude Duet

Written with yt-package → yt-chapters → yt-seo, in the voice of `.claude/youtube/voice.md`.
Nothing here is published. Copy the blocks into YouTube Studio.

## 1. Title + thumbnail (yt-package)

Scored with `.claude/skills/yt-package/title.py` against thumbnail text `NGOBROL NGODING PROAKTIF`.

| # | Title | Score | Chars | Issue |
|---|-------|-------|-------|-------|
| 1 | **Claude vs Claude Code vs Duet (2026): Bedanya Apa?** | 100 | 50 | Mobile cuts after "(2026):", but the three product names stay visible |
| 2 | 3 Produk Claude, 3 Fungsi Beda: Pilih yang Mana? | 100 | 48 | No product names beyond "Claude", so it is weaker in search |
| 3 | Claude vs Claude Code vs Duet (2026) | 100 | 36 | Fully mobile-safe, but it has no question or hook |

The winner is #1. Use #2 as the A/B test (YouTube Studio → Test & compare) if you want to test it.

Thumbnail: `thumbnail.png` (1280×720). The source is the `Thumbnail` composition in `source/remotion/src/Thumbnail.tsx`.

- **Expression and framing:** no face, because the channel is faceless. Three equal columns, each with one product icon above one word.
- **Three words:** NGOBROL / NGODING / PROAKTIF. They don't repeat the title: the title names the products, the thumbnail names what each one does.
- **Contrast:** ivory, black and orange columns, with dark text on light and light text on dark. The Claude Code tile on black has an ivory ring so it doesn't vanish. At feed size (246×138) all three words are still readable.
- **Safe area:** the bottom-right corner is left empty for the duration stamp.

## 2. Chapters (yt-chapters)

Boundaries come from the VO timeline (section cuts in the edit). They were checked against YouTube's rules: the list starts at 0:00, has at least 3 chapters, and every chapter is at least 10 s (the shortest is 19.4 s).

```
0:00 Namanya mirip, fungsinya beda
0:35 Claude: teman diskusi lo
1:17 Claude Code: ngoding di proyek
2:24 Claude Duet: agen proaktif
3:42 Duet: siapa yang bisa pakai
4:08 Rangkuman: gampangnya begini
4:53 Mana yang cocok buat lo?
5:35 Penutup
```

## 3. Description, tags (yt-seo)

### Query test

| Query this video should win | In the title | In description lines 1–2 |
|---|---|---|
| perbedaan claude dan claude code | "Claude vs Claude Code … Bedanya" | "Perbedaan Claude, Claude Code, dan Claude Duet" |
| apa itu claude duet | "Duet" | "Claude Duet itu apa" |
| claude vs claude code | exact match | yes |

### Description (copy everything inside the block)

```
Perbedaan Claude, Claude Code, dan Claude Duet: mana yang buat ngobrol, mana yang buat ngoding, dan mana yang kerja proaktif.
Claude Duet itu apa, Claude Code itu apa, dan apakah lo perlu berlangganan semuanya? Kita bedah satu per satu.

Cek harga dan ketersediaan di negara lo sebelum berlangganan: https://claude.com/pricing

0:00 Namanya mirip, fungsinya beda
0:35 Claude: teman diskusi lo
1:17 Claude Code: ngoding di proyek
2:24 Claude Duet: agen proaktif
3:42 Duet: siapa yang bisa pakai
4:08 Rangkuman: gampangnya begini
4:53 Mana yang cocok buat lo?
5:35 Penutup

Yang dibahas:
• Claude — thinking partner. Teman diskusi buat belajar, nulis, analisis dokumen, sampai brainstorming ide. Ada paket gratis. Tersedia di browser, aplikasi desktop Mac & Windows, dan aplikasi iOS & Android.
• Claude Code — coding agent. Kerja langsung di proyek lo: baca struktur folder, edit kode, jalankan perintah, sampai bantu commit di Git. Bisa lewat terminal, VS Code, JetBrains, tab Code di aplikasi desktop Claude, dan browser. Butuh paket Claude berbayar yang mendukung Claude Code atau akun Anthropic Console.
• Claude Duet — proactive work agent. Terhubung ke tools kerja seperti email dan kalender, punya komputer dan browser sendiri di cloud, dan minta konfirmasi dulu untuk tindakan penting. Per Desember 2026 bisa dipakai pelanggan Pro, Max, Ultra, dan Team di lebih dari 150 negara, tergantung negara penagihan akun lo. Kuotanya sama dengan Claude dan Claude Code.

Video ini buat lo yang lagi ngerjain skripsi, kerja kantoran, atau ngoding, dan bingung harus pilih yang mana. Lo nggak harus pakai ketiganya sekaligus: pilih berdasarkan pekerjaan yang mau lo selesaikan.

Harga dan batas pemakaian bisa berubah, jadi selalu cek halaman resmi Claude.

Lo paling sering pakai yang mana, dan buat apa? Cerita dong di kolom komentar.

Foto B-roll: Unsplash — Zoshua Colah, Gustavo Tambani, LinkedIn Sales Solutions, Christin Hume, Chris Ried, Compagnons, Dastan Eraliev, Windows.

#Claude #ClaudeCode #ClaudeDuet
```

### Tags (15, comma-separated for YouTube Studio)

```
Claude, Claude Code, Claude Duet, Anthropic, Claude AI, Claude vs Claude Code, perbedaan Claude dan Claude Code, apa itu Claude Duet, Claude Code bahasa Indonesia, agentic coding, coding agent, AI agent, Claude Pro, Claude Max, NotYourLecture
```

### Studio settings

- Language and caption language: Indonesian. Upload `subtitles_id.srt` as the Indonesian caption track (the subtitles are also burned in; the uploaded track makes the transcript searchable).
- Category: Science & Technology (or Education).
- Altered or synthetic content: no. The visuals are motion graphics; no realistic person or event is generated.
- End screen: 5:44–5:54. Put the subscribe element and one video element over the outro end card.
- Before publishing, check that https://claude.com/pricing is still the right pricing link.
