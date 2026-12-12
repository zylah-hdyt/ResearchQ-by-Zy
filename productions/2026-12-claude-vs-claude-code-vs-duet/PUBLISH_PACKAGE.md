# Publish package: Claude vs Claude Code vs Claude Duet

Written with yt-package → yt-chapters → yt-seo, in the voice of `.claude/youtube/voice.md`.
Nothing here is published. Copy the blocks into YouTube Studio.

## 1. Title + thumbnail (yt-package)

The thumbnail focuses on Claude Duet (owner's direction). It was scored with `.claude/skills/yt-package/title.py`
against both thumbnail texts below; every pairing passes "thumbnail and title carry different words".

| # | Title | Score | Chars | Issue |
|---|-------|-------|-------|-------|
| 1 | **Claude Duet Itu Apa? Beda dari Claude & Claude Code (2026)** | 98 | 58 | Mobile shows "Claude Duet Itu Apa? Beda dari Claude &…"; Duet, the subject, survives. Matches the Duet thumbnail |
| 2 | Claude vs Claude Code vs Duet (2026): Bedanya Apa? | 100 | 50 | Higher score, but it leads with the comparison while the thumbnail shows only Duet |
| 3 | 3 Produk Claude, 3 Fungsi Beda: Pilih yang Mana? | 100 | 48 | No product names beyond "Claude", so it is weaker in search |

The winner is #1, because the title and the thumbnail should make one promise and the thumbnail is now about Duet.
#2 still works if you'd rather keep the comparison in the title.

### Thumbnail

- **Main:** `thumbnail.png`. Orange background, KERJA / TANPA / DISURUH.
- **A/B variant:** `thumbnail_b.png`. Black background, NGGAK / NUNGGU / PERINTAH. Test both in YouTube Studio → Test & compare.
- **Source:** the `Thumbnail` composition in `source/remotion/src/Thumbnail.tsx`. Render a variant with `--props='{"variant":"a"}'` or `'{"variant":"b"}'`.

Brief:

- **Expression and framing:** no face, because the channel is faceless. A large Claude Duet icon on the left, with the work it handles orbiting it: email, calendar, browser, and a green check. The words sit on the right.
- **Three words:** they name what sets Duet apart, being proactive, and do not repeat any title word. Variant B ("nggak nunggu perintah") is closer to the VO line "tanpa harus selalu menunggu perintah". Variant A is punchier but sounds a little more absolute.
- **Contrast:** dark text on orange, with the last word in ivory (A), or ivory on black with the last word in orange (B). The Duet tile is white, so it stays visible on both. All three words still read at feed size (246×138).
- **Safe area:** the text block ends above y≈530, leaving the bottom-right corner clear for the duration stamp.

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
| apa itu claude duet | "Claude Duet Itu Apa?" | "Claude Duet itu apa" |
| claude vs claude code | "Claude & Claude Code" (exact match in title #2) | yes |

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
