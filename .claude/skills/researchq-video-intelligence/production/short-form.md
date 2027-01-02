# Short form: YouTube Shorts, TikTok, Instagram Reels

Profile `short` in `dna.json`: <= 90 s, 1080x1920, 30 fps. Pace bands: 22-44 scene changes/min, median shot 1.0-2.4 s, longest shot <= 6.6 s, motion events >= 1.0/s, 1 s windows with motion >= 65 %.

## Steps
1. **Brief** (max 3 questions): topic, length 30/60/90 s, CTA. Platform: Shorts, TikTok and Reels share the file; check each platform's safe zone (right 14 %, bottom 18 %, top 8 % clear of text).
2. **Script (G1)** with `researchq-script-intelligence`, `rq-script-konten`, `hook-viral-researchq`. Order (user, 2026-12-27; detail in `rq-shorts-video` "Script format"): hook claim < 2 s, ask to save + follow, value beats, how-to if a tool, end CTA follow + comment, handle. List every factual claim to verify. Ask once: SFX yes/no.
3. **VO**: the user's VO file. Words: `whisper_words.py vo.wav --lang id|en --format objects --out words.json`. For our own VO `video/engine/shorts/vo.py` spans stay the caption-timing reference.
4. **Cut plan**: `cuts_from_vo.py words.json --profile short --total <s>`; adjust by hand where the beat needs it.
5. **Storyboard (G2)**: `storyboard-template.md`; `storyboard.py validate`, `build`. Show the user: storyboard.md, animation_spec.md, transition_spec.md, cue_sheet.md and 4-8 preview frames (`render.js ... shot`).
6. **Build** in the clean engine: copy `spec_skeleton.js` to `video/<slug>/spec.js`, add `vo_phr.js`, assets, then `bash video/engine/clean/build.sh video/<slug>`.
7. **QC**: `check_standard.py out/<slug>/<slug>.mp4 --profile short --words words.json`; visual checklist in `quality-control.md`; contact sheet at every shot start +0.5 s.
8. **Export (G3)**: MP4 H.264 + AAC, caption/hashtags, claims to verify, thumbnail frame. Commit code/spec; never commit VO, recordings or user SFX.

## Short-form specifics
- Hook is on screen and spoken at 0.0-0.3 s (refs: VO from 0.0 s). No logo sting, no intro.
- One idea. A beat = one VO phrase = one hero. 5-9 beats per 30 s.
- Kinetic type is the caption; no bottom caption bar (if the account needs one for accessibility, put it above the safe zone and keep it out of the hero's area).
- CTA: small, calm line held 3-4.5 s ("Comment X for the link" / the user's CTA). End card may blur a tile wall behind the logo (`blurwall`).
- Mascot (account rule): at most 3 scenes, bottom-right, lip-synced from the VO (`mouth_env.js`), never overlapping the CTA.
- Watermark `@researchq.id` bottom centre (widen when the mascot is visible, engine does it).
- Look: this DNA language (hard cuts, lavender-grey/near-black, one accent). The earlier `rq-shorts-video` look v2 (ARS) and the New_Style promo look are other languages; choose one per video and say which in the storyboard `meta`.

## Typical 30 s skeleton (timings are a starting point)
| t | beat | pattern |
|---|---|---|
| 0.0-2.2 | hook | `pullout` of the key word + small line |
| 2.2-4.4 | save + follow line, chips over the claim | `iconhead` (word -> icon) + cursor click, `mosaic` in |
| 4.4-8 | how, step 1 | `scramble` + `typecam` prompt |
| 8-14 | how, step 2-3 | `build` cards, `ncursor` clicks, push-in |
| 14-20 | proof | `tilt` panel or real screen capture with push-in |
| 20-26 | payoff | big number / result, flash on the biggest change |
| 26-30 | CTA | `blurwall` end card, hold 3-4 s |
