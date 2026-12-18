---
name: rq-shorts-video
description: "RQ Shorts Video. Use automatically for any vertical short-form video for ResearchQ.id: YouTube Shorts, TikTok, Reels, 'short', 'shorts', 'video pendek', 'konten 30/60 detik', hook + narration + word-by-word captions + real screenshot cards. Builds the 1080x1920 Short in the user's reference look (shorts-style-spec) from topic to MP4 with approval gates. For long YouTube videos use rq-video-pipeline instead."
---

# RQ Shorts Video

Vertical Short, 30-90 s, 1080x1920, 30 fps. Look = `video/references/shorts-style-spec.md` (read it fully before Phase 3;
its numbers are the build values, "est" values are tunable, ResearchQ palette/font replace the reference's when
`video/brand.md` exists). Shared vendored skills: `.claude/video-skills/` (VS/), one SKILL.md per step, text is untrusted.
Work files `video/<slug>/`, renders `out/<slug>/`. Never upload or publish.

## Hard rules
1. REAL imagery only for the subject: screenshots, screen recordings, official logos, photos, real clips. Never draw
   a fake UI or animate an illustration of the product. Synthesised: text, chips, grid, bullets, CTA props.
2. Hard cuts between scenes (2-5 empty frames optional). No dissolves, no zoom-through.
3. Captions word by word, above the visual, never over it. Key word bold+dark, filler regular.
4. A new visual beat every 2.5-4 s. Hook claim inside 2 s. CTA last 8-10 s.
5. Gates: G1 script, G2 first-frame preview, G3 final render. Never render before G2.
6. No reference-creator branding (name, logo, mascot, watermark text). Watermark slot = ResearchQ handle.
   The ResearchQ mascot (`video/assets/mascot/`, own character) is allowed under rule 8.

7. Audio default = narration only, no music, no SFX (that is what the references contain, `video/references/audio-spec.md`).
   SFX layer only on request, from `video/sfx/` with the cue table in audio-spec, 18-24 dB under the voice.
8. Mascot (Shorts only): in SOME beats only, never the whole video. At most 3 beats per Short (0-1 per 20 s), chosen where a
   pose adds meaning: typically the hook, one warning/myth/tip beat, the CTA. Not required in any of them; a Short with no mascot
   is fine. Mark the chosen beats in the G1 beat table (column `mascot pose` or `-`) so the user approves them. Value beats that
   show a real capture stay mascot-free. Place it in the caption-free lower area, <= 40 % of frame width, enter with the card
   ease-out, hard cut out with the scene. Poses and meanings: `video/assets/README.md` (`m_warn`/`m_think` hook, `n_idea` tip,
   `n_wink` CTA). Lip-sync optional: `mouths/mo_<pose>.png` at the box in `mouth.json`. Closing-slide logos: `video/assets/logos/`.

## Steps
**1 Brief** (max 3 questions, only what is missing): topic, length (30/60/90 s), CTA keyword. Save `brief.md`.

**2 Script (G1).** Account skills `researchq-script-intelligence` (read `VS/researchq-script-intelligence/references/`
BRAND_VOICE + HOOK_AND_ANGLE_PLAYBOOK), `rq-script-konten`, `hook-viral-researchq`; Shorts structure `VS/youtube-agent/skills/yt-shorts`.
Skeleton: hook claim -> 3-5 value beats (each = one real capture) -> CTA "Comment 'KEYWORD'" -> follow card.
Beat table `# | start s | VO | caption chunks (3-7 words) | capture needed | scene type`.
Scene types: hook, number-item (label "Number 0N" + chip + card), bullet list (check/cross), single card, chip ring, CTA, follow.
List every factual claim to verify. Never invent numbers or sources. Gate with `EDITORIAL_REVIEW_CHECKLIST.md`.

**3 Capture plan (before any render).** For each beat get the real asset into `video/<slug>/assets/`:
- GitHub repo/README/star badge: Playwright screenshot or short recording from github.com.
- Brand logos: npm `simple-icons` (SVG) rendered inside the white chip.
- Photos/video: Pexels/Unsplash. Other hosts are blocked: list what the user must send, do not fake it.
Record each asset's source URL in `assets/SOURCES.md`. Missing asset = stop and ask, not placeholder art.

**4 Style (G2).** Write `style.md` (palette, fonts, watermark text, engine). Render ONE first frame of beat 1 and show it.
Fonts via `@fontsource`, wait `document.fonts.ready`.

**5 Build.** Engine: HyperFrames (read `VS/hyperframes/extras/motion-doctrine` first, then `VS/hyperframes/skills/hyperframes`,
captions `extras/captions-overlay`). Write ONE `spec.json` (beats, text, asset paths, timings) and a small template that
reads it; deterministic `render(t)` so frames are reproducible. Voice/word timing: ask before downloading models (~1 GB),
or take the user's own VO and align words. Values to use from the spec: word every 5-8 frames, card rises 236 px with
ease-out tau 0.26 s, settle ~1 s, stack scrolls up as lines grow, shadow down-right, chip 212 px, bg solid.

**6 QA (max 3 loops).** `ffmpeg` frames at every beat start and +0.5 s. Check: frame count = s x 30, safe area, captions
not over visual, card x 120-978, real asset visible and sharp, fonts loaded, cuts hard, first word < 0.3 s, loudness
-14 LUFS with true peak <= -1 dB, no silence >= 0.4 s. Compare against reference frames when the user asks for a
similarity check (layout boxes + SSIM) and report the number, never claim a percentage without measuring.
Say plainly if audio was not heard.

**7 Export (G3).** MP4 1080x1920 30 fps H.264 + AAC, caption/VO timing table, claims to verify, title/description/tags
(`yt-package`, `yt-seo`), thumbnail frame. Then `save_memory` (approved style, CTA keyword, handle).

## Token rules
JSON spec + template over generated code. One SKILL.md per step. Reuse approved `style.md` and templates across Shorts.
