---
name: nyl-style-dna
description: NotYourLecture Style DNA, the look the user approved for their 16:9 YouTube videos and thumbnails (after the antislop pass on the Opus 5.6 vs Sonnet 5.6 video). Use for every new YouTube video, thumbnail or video revision for NotYourLecture, including "pakai style DNA", "kayak video kemarin", "style yang gue suka". Apply together with antislop.
---

# NotYourLecture Style DNA

Source of truth: `video/opus56/film/` (the approved build, revision 2) and `video/opus56/style.md`.
The user's words on it: they like this style, and it got better after the anti AI slop pass.
Run antislop in "during" mode while building. Where `rq-yt-video` or an older style spec disagrees, this file wins.

## Variety rules (user, 2026-12-24)
- Videos do not all have to look the same. The Mac desktop concept is liked, but it is one option, not the default for everything.
- Do not use video wallpaper all the time: mix video, animated and plain backgrounds, different from one explanation to the next.
- "Realistic UI" means Claude's interface must look like the real one. Check it against current official demo footage (claude.com pages, assets.claude.com) before building.

## Design read
Explainer for a general international or Indonesian audience. Quiet product-film typography. ENERGY 2 / RHYTHM 3 / MOTION 3.

## Tokens
- Type: Inter variable with the optical-size axis (`fonts/inter-variable-opsz.woff2`), weight 600, tracking -0.035 to -0.045em. JetBrains Mono for code only. Source Serif 4 only inside recreated Claude UI or Anthropic documents.
- Sizes at 1920x1080: hero word 300 to 400 px, headline 140 to 220 px, label 62 to 84 px, source line 30 to 44 px.
- Emphasis: full ink against grey. Never a single coloured word. Colour is for data.
- Ink: #F5F5F7 on dark, #1D1D1F on light.
- Backgrounds (`bgCSS` in engine.js), all slowly moving, alternate them: white, black, green, sky, warm, terracotta, amber, paper.
- One colour per compared thing, kept for the whole video (opus56: Opus beetle green, Sonnet leaf blue, Claude terracotta).
- Watermark: round channel avatar + "NotYourLecture", top right, 60 px.

## Cutting and motion
Measured on the approved render (418 s): about 25 scene changes a minute, median shot 2.1 s, none over 9 s.
- Every cue is bound to a spoken word (`words.js`, helper `w()`).
- Word entrance default: mask reveal (`mask`), 0.5 to 0.6 s, ease-out. Not fade-up.
- Transitions, mixed: zoom, push, wipe, cover, left, right, up, iris. No dissolves.
- Slow camera move on every scene (`cam`).

## Kinetic typography (the part the user singled out)
The movement carries the meaning of the word, or it is not used. Examples in `kin.js`:
- "short" is stretched, then snaps to its real width
- $4 grows to exactly twice the size of $2
- "My own tests" is struck through when the VO says these are not my tests
- the camera goes into the word "attention"; "trade-off" tips on its hyphen
- names trade weight in "which one"; tasks turn on a wheel; a shutter closes over limited topics
No icons or tiles inside a kinetic scene. Invent new moves from the new script; do not replay these.

## What is on screen
- Real material first: official product footage, real logos, real screenshots. Recreated UI only for Claude's interface or a simple tool view, never as a claim of a real recording.
- Numbers only from a cited source, with a source line. Where the VO is wrong, show the correct fact and tell the user.
- No footage range used twice, and **no footage clip that an earlier video already used** (user, 2026-12-22: the same raw video feels monotonous). Check every new source against `video/footage-used.json` and add the new ones to it after the build.
- Every video: subscribe + bell moment when the VO says subscribe, end card with avatar.

## Never
Mascot (static mouth, floats). Isometric tiles. Grid or dot backgrounds. Floating background icons. Glass cards. Coloured accent words. Burned-in subtitles. Stock people. Em dashes in on-screen copy. Long static holds.

## Audio
User's VO, master -14 LUFS, true peak at or below -1 dB. Report audio as measured, not heard.

**SFX must vary** (user feedback: the same few sounds every time). Search the whole of `video/sfx/user/` (local, not in git, about 280 files incl. `pack2/`), not only the top-level picks. One sample per moment, chosen for what is on screen (paper for documents, shutter for photos, electric for circuits, typing for terminals), no sample twice in a short and no more than twice in a long video. Level each sample against the voice; skip memes, voices and music unless asked. Under 1 cue a second. Model: `video/opus56-short/film/mix.py` (writes `sfx_used.txt`). **Never use `sfx/user/pool/` or `reference_cues/`**: they are cut from reference videos and carry people talking. Check the SFX-only track with a speech detector before delivering.

**Look the user picked for vertical shorts** (2026-12-22): the colourful version (a different background per idea, cards, big kinetic type) over a stripped-down calm one. Keep it, and draw objects as real icons (`video/voice-short/film/icons/`, a balance scale that actually tips), not as plain shapes. Do not restyle a whole video in answer to "too much" or "too AI" without showing a few frames first.

## Thumbnail DNA (approved)
1280x720, light cream #f6f1ec, faded and slightly blurred wall of real UI screenshots, two rounded-square tiles with the real logos on the left (black pill label under each, "VS" disc between), two-line headline on the right: line 1 black #1c1917, line 2 orange #f26419 italic, Inter 800. Two words. The headline must not repeat the title. Bottom right stays clear for the duration badge. Template: `video/thumb-sem/logos.js`.
The user wants real icons and tidy layout, not drawn or cartoon ones.

## GSAP (optional, for moves the engine lacks)
Installed in `video/tools` (`gsap`), usage guides in the `gsap-*` skills. The render is frame by frame, so GSAP must be seeked, never played:
- add `<script src="../../../tools/node_modules/gsap/dist/gsap.min.js"></script>` before `engine.js`
- build in the scene's `init(el)`: `this.tl = gsap.timeline({paused:true})`
- drive in `tick(t, el, lt)`: `this.tl.seek(lt, false)`
- no ScrollTrigger, no `repeat:-1`, no `Math.random` inside tweens

## Starting the next video
1. Script and VO approved (`rq-yt-video` gates; `yt-script`, `yt-package` as needed).
2. Copy `video/opus56/film/` to `video/<slug>/film/` without `footage/` and `frames.js`. Keep engine.js, ui.js, kin.js (as reference), index.html, render.js, build.sh, mix.py, srt.py, check_layout.js, sheet.sh, fonts, ico. Write new sc*.js, footage.json and words.js; set the VO path and watermark.
3. Stills first and show the user before the full render.
4. Gates before handing over: `node check_layout.js`; `check_standard.py --profile long` (researchq-video-intelligence) with 0 FAIL; loudness; antislop Delivery Gate.
5. Deliver: MP4, `en.srt` plus translations when asked (same timestamps), description with official links and chapters (`yt-seo`), tags, thumbnail. Never upload.
