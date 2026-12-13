# yt-viral run: AI & tech for Indonesian viewers (2026-12-13)

## Data

- **Source:** public YouTube listings, read through Firecrawl's `youtube-com` provider (no login).
  - `channel_videos`: the last ~30 uploads of each of 10 channels.
  - `search_videos`: 7 searches with `gl=ID`, `hl=id`, past year, sorted by views.
- **Channels:** @NotYourLecture, @FitriMarisa, @StudentPrompt, @williamjakfar, @AgusleoHalim, @edutektif, @JoshRafG, @RaymondChins, @KokBisa, @sandhikagalihWPU.
- **Filter:** videos under a week old were dropped (their views haven't settled). That leaves 262 videos in `collected.json`.
- **Ranking:** `.claude/skills/yt-viral/swipe.py collected.json --min 2.0` (output in `swipe_output.txt`).

## Caveats

- YouTube returned some Indonesian titles auto-translated to English. swipe.py's formula labels match English patterns, so many show as "Unclassified".
- Older videos have had more time to collect views. A multiple says the video beat its channel; it doesn't say why.

## Signal from search (past month)

A cluster of "Claude gratis + bikin video animasi" tutorials from Indonesian channels, each with 164K–432K views within weeks:

- RANAsVFX: "Claude Code Kini 100% GRATIS" (432K, 3 weeks)
- Nalarka: "Ternyata Claude Gratis Bisa Bikin Video Animasi…" (286K, 3 weeks)
- RidwanTamami: "Cara Bikin Video Animasi Pakai Claude AI Gratis" (212K, 4 weeks)
- ChandEze: "VIRAL!! Cara Bikin Video Animasi Pakai Claude AI Gratis" (164K, 2 weeks)
