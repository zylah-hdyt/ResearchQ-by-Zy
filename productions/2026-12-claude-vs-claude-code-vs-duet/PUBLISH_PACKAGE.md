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

### Query test (for the Duet-first title)

| Query this video should win | In the title | In description lines 1–2 |
|---|---|---|
| apa itu claude duet | "Claude Duet Itu Apa?" | "Claude Duet itu apa" |
| perbedaan claude dan claude code | "Beda dari Claude & Claude Code" | "perbedaan Claude, Claude Code, dan Claude Duet" |
| claude duet vs claude code | "Claude Duet … Claude Code" | "bedanya dari Claude dan Claude Code" |

### Description (copy everything inside the block)

```
Claude Duet itu apa, dan apa bedanya dari Claude dan Claude Code? Duet adalah agen kerja proaktif dari Anthropic yang nggak harus selalu nunggu perintah lo.
Kita bedah perbedaan Claude, Claude Code, dan Claude Duet satu per satu: mana yang buat ngobrol, mana yang buat ngoding, dan apakah lo perlu berlangganan semuanya.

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

#ClaudeDuet #Claude #ClaudeCode
```

### Tags (15, comma-separated for YouTube Studio)

```
Claude Duet, apa itu Claude Duet, Claude Duet Indonesia, Claude Code, Claude, Anthropic, Claude vs Claude Code, perbedaan Claude dan Claude Code, Claude AI, AI agent, proactive agent, coding agent, agentic coding, Claude Pro, NotYourLecture
```

### Studio settings

- Video language: Indonesian.
- Captions (Studio → Subtitles):
  - Indonesian: `subtitles_id.srt`. The subtitles are also burned into the video; the uploaded track makes the transcript searchable.
  - English: `subtitles_en.srt`. Same timings, translated.
  - Upload both with "With timing".
- Overlap: the Indonesian subtitles are burned in at the bottom of the frame. A viewer who turns on English CC sees the English captions on top of them. On desktop, viewers can drag the caption box elsewhere.
- Category: Science & Technology (or Education).
- Altered or synthetic content: no. The visuals are motion graphics; no realistic person or event is generated.
- End screen: 5:44–5:54. Put the subscribe element and one video element over the outro end card.
- Before publishing, check that https://claude.com/pricing is still the right pricing link.

## 4. English (Studio → Translations)

Add English as a translation language, then paste the title and description below. Viewers whose YouTube is set to English see these instead of the Indonesian versions. The thumbnail stays Indonesian.

Title (title.py 98/100, 53 chars):

```
Claude Duet Explained: vs Claude & Claude Code (2026)
```

Description:

```
What is Claude Duet, and how is it different from Claude and Claude Code? Duet is Anthropic's proactive work agent that doesn't always wait for your instructions.
We break down the difference between Claude, Claude Code, and Claude Duet: which one is for chatting, which one is for coding, and whether you need to subscribe to all of them. (Video in Indonesian, English subtitles available.)

Check pricing and availability in your country before you subscribe: https://claude.com/pricing

0:00 Similar names, different jobs
0:35 Claude: your thinking partner
1:17 Claude Code: coding in your project
2:24 Claude Duet: the proactive agent
3:42 Duet: who can use it
4:08 Recap: the simple version
4:53 Which one fits you?
5:35 Wrap-up

What's covered:
• Claude — thinking partner. For learning, writing, analyzing documents, and brainstorming. Has a free plan. Available in the browser, desktop apps for Mac & Windows, and iOS & Android apps.
• Claude Code — coding agent. Works directly in your project: reads the folder structure, edits code, runs commands, and helps with Git commits. Available in the terminal, VS Code, JetBrains, the Code tab in the Claude desktop app, and the browser. Requires a paid Claude plan that includes Claude Code, or an Anthropic Console developer account.
• Claude Duet — proactive work agent. Connects to work tools like email and calendar, has its own computer and browser in the cloud, and asks for confirmation before important actions. As of December 2026, available to Pro, Max, Ultra, and Team subscribers in more than 150 countries, depending on your account's billing country. It draws from the same usage as Claude and Claude Code.

Prices and usage limits can change, so always check Claude's official pages.

Which one do you use most, and for what? Tell us in the comments.

B-roll photos: Unsplash — Zoshua Colah, Gustavo Tambani, LinkedIn Sales Solutions, Christin Hume, Chris Ried, Compagnons, Dastan Eraliev, Windows.

#ClaudeDuet #Claude #ClaudeCode
```

## 5. English dub audio track (Studio → Languages → Add language → English → Dub)

The video is not re-rendered. The dub is one audio file that replaces the whole soundtrack when a viewer picks
English, so it carries the same music and SFX as the original.

| File (in `final/`, not in git) | Voice | Fit |
|---|---|---|
| `NotYourLecture_Claude-Duet_dub-EN_af_heart.wav` / `.m4a` | Kokoro `af_heart` (US female) | 12 of 72 sentences sped up, max ×1.23; max drift 0.36 s |
| `NotYourLecture_Claude-Duet_dub-EN_am_michael.wav` / `.m4a` | Kokoro `am_michael` (US male) | 31 of 72 sentences sped up, max ×1.35; max drift 0.25 s |

- **Length:** both files are exactly 354.4 s, the same as the video.
- **Loudness:** the English VO is matched to the Indonesian VO's level. The mixes measure −14.4 LUFS (female) and −15.3 LUFS (male); the Indonesian mix is −13.9.
- **Speech check:** each track was transcribed with Whisper large-v3-turbo and compared with `subtitles_en.srt`. Word error rate was about 1% for both, and the only differences were spellings ("app's" heard as "apps", "NotYourLecture" heard as "Not Your Lecture").
- **Timing:** sentences start at the same moments as the Indonesian VO, so the on-screen animation still lines up. Per-sentence logs are in `dub_en/`.
- **Rebuild:**
  1. `source/scripts/dub_build.py subtitles_en.srt <kokoro dir> <voice> vo_en.wav`
  2. `source/scripts/mix_dub_en.sh <audio dir> vo_en.wav out.wav`
- **TTS model:** Kokoro-82M (Apache-2.0) via kokoro-onnx, run locally, with no API key.
- **Disclosure:** the voice is synthetic. If YouTube asks during the dub upload, label it as AI-generated audio.
