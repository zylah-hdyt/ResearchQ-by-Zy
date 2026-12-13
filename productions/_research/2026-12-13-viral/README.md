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

## Second pass: NotYourLecture's own niche (skripsi, SEM-PLS/SPSS, AI for research)

Six searches with `gl=ID`, `hl=id`, past year, sorted by views.

| Search | What the top results show |
|---|---|
| SmartPLS | **NotYourLecture ranks #1**: "Installing SmartPLS 4 … 2025" (18.6K). Next is hafsyahtami's full tutorial (15K). Install and tutorial videos lead. |
| SPSS skripsi | Biggest demand in the niche: "Cara Download dan Install SPSS GRATIS dan Legal" (435K), then an install video (49K). One crack video appears; never copy that. |
| turnitin AI detector skripsi | High demand: 50K–285K per video (Andy Stapleton, ProofreadingByaUKPhD). Most videos sell "bypass" tricks; the honest explainer "Nulis Sendiri Tapi Kena AI Detector?" has 15K. |
| uji validitas reliabilitas | Low demand: at most 2.4K views. |
| VOSviewer research gap | Low demand in Indonesia: at most 1K. Drop the VOSviewer idea from the first pass. |
| skripsi pakai AI | Results are mostly general AI content, not skripsi. |

How NotYourLecture's own videos do against its median of 913 views:

- **Strong:**
  - Claude Pro upgrade: 19.7×
  - SmartPLS 4 install: 19.7×
  - SEM-PLS mediation: 9.3×
  - Title → Chapter 1 with Claude: 8.3×
  - SPSS 32: 3.4×
  - Old SPSS versions: 3.1×
  - Chapter 2 with Claude: 3.1×
  - Outer loading: 2.8×
- **Weak:**
  - History of SEM: 0.1×
  - 7 PLS-SEM mistakes: 0.1×
  - "Belum punya judul": 0.13×
  - Research gap concept: 0.3×
  - Scopus tricks: 0.3×
