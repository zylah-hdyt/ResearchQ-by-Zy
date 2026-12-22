# YouTube long form (16:9, > 90 s)

**Read `long-form-visual-standard.md` first** (anti-slideshow rules, reference ledger from ALL references, acceptance numbers). It overrides the softer wording below where they differ.

Profile `long` in `dna.json`. **Extrapolated [E]** from the short references: no long-form reference was analysed. Bands: 10-26 scene changes/min (target 12-20), median shot 2.0-5.5 s (target 3-5), longest shot <= 10 s unless a deliberate hold, motion events >= 0.6/s, longest gap <= 5 s, 1 s windows with motion >= 50 %. After the first long video made under this standard, re-measure and update `dna.json`.

## Measured baseline: yt1 final v9b (our last long video, 2026-12-20)
12.1 scene changes/min PASS, median shot 3.2 s PASS, sharpness edge p99 64.1 PASS, -14.0 LUFS / TP -1.7 PASS; **FAIL**: longest shot 32.2 s, longest motion gap 23.8 s, 1 s windows with a motion event 29 %; motion events 0.52/s WARN. Reading: the average pace is right, the long static stretches are the problem ("monoton"). Caveat: slow camera drift does not register as a motion event, so some of those stretches move slowly; the viewer still perceives them as static.

## Steps
1. **Brief, script (G1)**: `yt-script` (hook scored from 21 formulas), `researchq-script-intelligence`. Hook -> stakes -> chapters (one visual idea each) -> recap -> CTA. List all claims to verify.
2. **Packaging**: `yt-package` (title + thumbnail as a pair), `yt-seo`, `yt-chapters` (timestamps from the shot list).
3. **Style (G2)**: pick ONE language per video and write it in `style.md`. Existing long-form looks: YT-A iso explainer / YT-B 3D collage (`rq-yt-video`), or the DNA hard-cut kinetic-UI language. State which; the checker bands apply to all.
4. **Storyboard**: chapters become sections; each section gets its own storyboard.json (<= 90 s each is easiest to review) merged into the shot list. `cuts_from_vo.py words.json --profile long`.
5. **Footage plan**: every real clip gets a source ID in `footage.json` (`pexels` id or `url`). **A video over 5 minutes must not reuse a source** (`check_standard.py --footage`; also overlapping windows of one source). Aim for one real clip every 1-2 min on concrete nouns; real product UI comes from official demos, never a drawn fake UI.
6. **Build**: engines `video/engine/yt` (YT-A/B) or `video/engine/ed`; primitives from `templates/` can be used as overlays. Finish with `video/engine/yt/post.sh`, but read the sharpness note below first.
7. **QC**: `check_standard.py video.mp4 --profile long --words words.json --footage footage.json` (~2 min for 5+ min video), then `quality-control.md`.
8. **Export (G3)**: MP4 1920x1080 30 fps H.264 + AAC, SRT (id + en) as sidecar, chapters, description/tags, claims list, thumbnail.

## Long-form rules
- A motion event at least every ~2 s; no shot longer than 10 s unless it is a planned hold (storyboard `hold:true`). Replace static explaining with: push-ins, build sequences, `tilt` panels, cursor demos, B-roll cut-ins.
- Chapter openers: one special transition (mosaic or buildcut) and a big title (`pullout`), then back to cuts.
- SFX 0.12-0.55 cues/s (checker), quieter than shorts; bed -19 dB under the voice with ducking.
- Watermark: YouTube logo + `NotYourLecture`, no ResearchQ handle.
- No burned-in subtitles on yt1 (user decision); keep SRT sidecars. Kinetic typography only where it adds meaning.
- Footage: never the same clip twice (> 5 min); vary scale (wide/close) between consecutive clips.

## Sharpness (user: "kurang tajam")
Measured on a 20 s yt1 sample re-encoded two ways from the same frames (CRF 18, x264 medium): with the `post.sh` chain (`tmix` 3-frame blend + noise 2 + vignette PI/11 + saturation 1.08) edge p99 89.1, Laplacian variance 512, 1.46 Mbps; without tmix/noise/vignette 94.0, 562, 0.37 Mbps [M]. So the chain costs ~5 % edge and ~9 % Laplacian sharpness and 4x the bitrate; after YouTube's own re-encode the grain competes with real detail for bits [E]. Recommended for UI-heavy long form: drop `tmix`, `noise` and the vignette; keep `eq`; fades only. Keep grain/tmix only for footage-only sections. The larger lever is probably pace (cuts) [E]. Not yet measured: viewer perception.
