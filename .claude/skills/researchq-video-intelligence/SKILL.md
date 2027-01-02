---
name: researchq-video-intelligence
description: "ResearchQ Video Production Intelligence. Use for ANY video production or video-quality task for ResearchQ.id / NotYourLecture: YouTube long form, YouTube Shorts, TikTok, Instagram Reels, promo, tutorial, explainer; also 'bikin video', 'storyboard', 'shot list', 'transisi', 'SFX cue sheet', 'audit render', 'analisis video referensi', 'video kurang tajam / monoton / transisi kurang'. Turns the measured Reference DNA of 3 approved reference videos into a production standard: storyboard, shot breakdown, animation + transition spec, sound cue sheet, executable Remotion / HTML-engine / After Effects instructions, and an automatic render checker. Reads a new reference video and extracts its DNA with the same instruments."
---

# ResearchQ Video Production Intelligence

One entry point for every video. It does not replace the account skills (`rq-shorts-video`, `rq-yt-video`, `rq-video-pipeline`, `yt-*`, `researchq-*`); it sets the **standard** they must meet and gives them tools to plan, build and check against it.

## What this skill knows (and how sure it is)
- **Reference DNA** = measured behaviour of 3 reference videos (V1 Claude Motion x video-editor, V2 editor + agent connect, V3 AI site builder). Every claim carries a tag: **[M]** measured by script, **[O]** observed on frames, **[E]** estimate, **[?]** not verifiable. Never promote a tag.
- Numeric bands live in `dna.json` (single source of truth for the scripts). Animation and transition vocabulary lives in `catalog.json`.
- Long-form bands are extrapolated [E] from the short references. No long-form reference was analysed.
- Audio was measured, never listened to. Say so in every report.

## Read order (do not skip, do not read everything)
1. `VIDEO_REFERENCE_DNA.md` (always): the standard in one page, with evidence tags.
2. By task:
   | task | read |
   |---|---|
   | new video (any format) | `workflows/video-production.md`, then `production/short-form.md` **or** `production/youtube-long-form.md` |
   | any 16:9 YouTube video | `production/long-form-visual-standard.md` (mandatory, anti-slideshow, reference ledger) |
   | storyboard / shot list / specs | `production/storyboard-template.md`, `templates/storyboard.example.json` |
   | on-screen type | `motion-design/typography-system.md` |
   | motion, easing, build sequences | `motion-design/animation-principles.md`, `catalog.json` |
   | cuts and transitions | `motion-design/transition-library.md` |
   | camera / push-ins / 3D panels | `motion-design/camera-language.md` |
   | sound, SFX, mix | `sound-design/audio-language.md` |
   | checking a render | `workflows/render-audit.md`, `production/quality-control.md` |
   | a new reference video | `workflows/reference-analysis.md`; the 3 existing ones: `reference-analysis/reference-01.md` (V1), `reference-analysis/reference-02.md` (V2), `reference-analysis/reference-03.md` (V3); **V4 = the user's new vertical style (2026-12-26), own language `short_flow`: `reference-analysis/reference-04.md`**; **V5 + V6 = node language combined into the ResearchQ vertical style (2026-12-27), profile `short_node`: `reference-analysis/reference-05.md`**; **RQ style = six references combined (2027-01-01), profile `short_rq`, default for new Shorts once the user approves it: `reference-analysis/reference-06.md`** |
3. Deep evidence only on demand: `reference-analysis/protocol-A-K.md`.

## Hard rules (user decisions, never relax)
1. **Gates**: analysis/spec first; never build before the user approves the spec; never render the full video before the user's VO exists (Shorts). Never upload or publish anything.
2. **One language per video**: the DNA "hard-cut kinetic UI" language. The soft/whip look of `New_Style.mp4` (promo v3) and the isometric look of yt1 are different languages; do not mix inside one video. Whips and dissolves do not exist in the DNA (0 observed in 46 cuts).
3. **Do not change the references' characteristics without a stated reason** and an evidence tag for the reason.
4. **No reused footage in videos over 5 minutes** (`check_standard.py --footage` enforces it).
5. Master -14 LUFS, true peak <= -1 dB. Watermark: YouTube = YouTube logo + NotYourLecture (no ResearchQ handle); Shorts/TikTok/Reels = `@researchq.id`.
6. Real imagery for real products (screens, logos); illustrated UI keeps the "Ilustrasi" label. No reference-creator branding. Personal/third-party files (VO, recordings, user SFX, the reference videos) stay local and gitignored.
7. Never invent technical facts: if a number is not in `dna.json`/the analysis, measure it or mark it [E]/[?].
8. On-screen copy and design go through the `antislop*` skills before the spec is approved.
9. Models named on screen: Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2 (Mythos 5.2 limited access). Verify before naming.

## Operating procedure (summary; full version `workflows/video-production.md`)
1. **Brief**: format (long / short), length, goal, CTA, language of VO, assets that exist. Ask at most 3 questions.
2. **Profile**: `short` (<= 90 s, 9:16) or `long` (> 90 s, 16:9). The profile selects the bands in `dna.json`.
3. **Script and VO** with the account skills (`researchq-script-intelligence`, `yt-script`). Get the VO. Get word times: `python3 -I scripts/whisper_words.py vo.wav --lang en|id --format objects --out words.json` (`--lang` is required).
4. **Plan cuts**: `python3 -I scripts/cuts_from_vo.py words.json --profile short` gives cut times that land in the profile's shot band.
5. **Storyboard**: write `storyboard.json` (see template), then `python3 -I scripts/storyboard.py validate storyboard.json` and `build --out-dir <project>/plan`. Output: storyboard, shot list, animation spec, transition spec, SFX cue sheet, Remotion props, After Effects markers, `spec_skeleton.js`. **Show the user this plan (gate G2).**
6. **Build** with the engine that fits (table below). Primitives from the references exist in `templates/primitives.js` (HTML engine) and `templates/remotion/Primitives.tsx` (Remotion).
7. **Check**: `python3 -I scripts/check_standard.py render.mp4 --profile short --words words.json [--footage footage.json]`. Fix every FAIL, explain every WARN. Then the visual checklist in `production/quality-control.md`.
8. **Report** with measured numbers, the tags, what was not verified (audio not heard), then wait for approval.

## Which tool builds it
| need | tool | how |
|---|---|---|
| Short / promo, quick, deterministic | clean HTML engine `video/engine/clean` | `spec.js` from `spec_skeleton.js`, `bash video/engine/clean/build.sh video/<slug>` (VO + SFX mix + -14 LUFS) |
| React-based, reusable components, 16:9 or 9:16 | Remotion in `video/tools` | copy `templates/remotion/`, `npx remotion render ... --browser-executable=/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome --gl=swangle` |
| HTML/GSAP timelines | HyperFrames (`video/tools`) | same primitives re-expressed as GSAP tweens with the `catalog.json` eases |
| Motion designer in After Effects | `animation_spec.md` + `ae_markers.csv` | each animation row has an AE recipe; import the markers as layer markers |
| Final encode / mix | ffmpeg (`~/.local/ffmpeg`) | `build.sh` or `video/engine/yt/post.sh`; see the sharpness note in `workflows/render-audit.md` |

## Commands cheat sheet
```
python3 -I scripts/analyze_media.py <video> [--words words.json] [--out r.json]   # measure any video
python3 -I scripts/check_standard.py <video> --profile short|long [--words ..] [--footage ..] [--reference] [--silent-ok]
python3 -I scripts/whisper_words.py <audio> --lang en|id|auto --format objects --out words.json
python3 -I scripts/cuts_from_vo.py words.json --profile short|long [--total S]
python3 -I scripts/plan_sfx.py events.json --duration S --out-dir plan/
python3 -I scripts/storyboard.py validate|build storyboard.json [--out-dir plan/]
bash scripts/package.sh            # builds ResearchQ-Video-Intelligence.zip for claude.ai upload
```
Run them from this skill folder (they find `dna.json` relative to themselves). `-I` keeps Python from importing from the current directory.

## Known limits (tell the user when relevant)
- The hard-cut detector has recall ~93 % / precision ~84 % on the references; cuts/min is +-15 %.
- Soft transitions between two similar light backgrounds are under-detected (promo v3: 6 of ~11 found).
- Slow camera drifts do not register as "motion events"; a static-looking long shot can still be fine.
- Non-voice SFX counts are lower bounds (hidden under speech).
- `check_standard.py` on a 5+ minute video takes about 2 minutes.
- Whisper writes "Claude" as "cloud"; fix proper nouns by hand.
