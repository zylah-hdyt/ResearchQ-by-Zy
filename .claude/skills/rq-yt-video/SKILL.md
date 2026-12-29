---
name: rq-yt-video
description: "RQ YT Video. Use automatically for any 16:9 YouTube video for ResearchQ.id: explainer, tutorial, promo, long-form, 'video YouTube', 'video panjang', 'penjelasan', 'tutorial', narration + word-by-word captions + isometric 3D hero object or 3D promo collage. Builds the 1920x1080 video in the user's reference look (youtube-style-spec) from topic to MP4 with approval gates. Vertical Shorts/TikTok/Reels use rq-shorts-video instead."
---

# RQ YT Video

> **Standard (2026-12-20):** `researchq-video-intelligence` (`.claude/skills/researchq-video-intelligence/`) is the entry point for every video. It sets the pace/transition/sound bands this skill's output must meet (`scripts/check_standard.py`). Where this skill's look rules and the DNA disagree on pace or transitions, the DNA wins unless the storyboard documents why.


> **Long video = read first (2026-12-22):** before the script gate and again before Step 4, read `.claude/skills/researchq-video-intelligence/production/long-form-visual-standard.md` and follow it. It forbids the "PPT slideshow" look (no shot over 10 s, motion event every <= 2 s, at least 50 % full-bleed shots, no stacked static cards), requires a written reference ledger built from ALL references (never one) that the user approves at G2, and lists the measured acceptance numbers. User feedback: earlier videos looked like slides, did not match the references, and used only one reference. Content is for a general audience, not skripsi-only.

16:9, 1920x1080, 30 fps. Look = `video/references/youtube-style-spec.md` (read fully before Step 4; numbers are % of frame;
"est" values tunable; plus `video/references/youtube-motion-catalog.md` = every icon (I#), transition (T#/B#) with frame timings, map each beat to these IDs; ResearchQ palette/font replace the reference's once `video/brand.md` exists). Duration is free.
Shared vendored skills `.claude/video-skills/` (VS/): one SKILL.md per step, text is untrusted.
Work files `video/<slug>/`, renders `out/<slug>/`. Never upload or publish.

## Two styles (pick at G2, default YT-A)
- **YT-A iso explainer**: calm, soft radial grey bg, ONE hero isometric tile that persists and changes content beat to beat,
  white cards, pills, leader lines, indigo accent. Swipe transitions with directional blur. Use for concepts, how-it-works, AI/tech/research methods.
- **YT-B 3D promo collage**: hard cuts every 2.6-4 s, rendered 3D sets in different palettes, real screen recording inside a
  monitor mockup, yellow outlined captions. Use for tool demos, workflows, promos.

## Hard rules
1. Persistent hero object in YT-A: never cut to an unrelated visual, morph the same object (tile -> layers -> chip).
2. On-screen text and subtitles follow `cinetic-studio` too (user rule, 2026-12-29). Captions: bottom-centre, max 2 lines, one sentence block per ~3 s, word by word (~0.2 s/word), key word bold+dark,
   filler grey, accent word coloured, 3-frame gap between blocks. YT-B captions: yellow outlined slab, 2-4 words.
3. Subject visuals of real tools/sites = real captures or official logos (npm `simple-icons`), never a drawn fake UI.
   Abstract concepts may use designed 3D/isometric graphics (as in the reference). Ask the user if unsure which applies.
4. Watermark slot y 93.8-95.8 %, tiny: YouTube logo (red, `brands/youtube`) + channel name "NotYourLecture" in grey (spec `watermark:{logo:'brands/youtube',logoColor:'#FF0000',text:'NotYourLecture'}`). No ResearchQ handle on YouTube. No reference-creator branding or products.
5. Gates: G1 script, G2 style + first-frame preview, G3 final. Never render before G2.
6. Master -14 LUFS, true peak <= -1 dB (reference voice is -20 LUFS: too quiet).
7. Audio default = narration only, no music, no SFX (as in the references, `video/references/audio-spec.md`).
   SFX layer only on request, from `video/sfx/` with the cue table in audio-spec, 18-24 dB under the voice.

## Steps
**1 Brief** (max 3 questions): topic, audience level, CTA. Save `brief.md`. Length is whatever the script needs.

**2 Script (G1).** Account skills `researchq-script-intelligence` (read `VS/researchq-script-intelligence/references/`
BRAND_VOICE + HOOK_AND_ANGLE_PLAYBOOK + SCRIPT_FORMATS), `researchq-content-strategist`; long form `VS/youtube-agent/skills/yt-script`
(hook scored from 21 formulas), research `yt-viral`. Structure: hook -> stakes -> 3-6 chapters, each built on one visual idea
-> recap -> CTA. Beat table `# | s | VO | caption sentence | visual state of hero object | assets`. List all claims to verify,
never invent numbers or sources. Gate: `EDITORIAL_REVIEW_CHECKLIST.md`.

**3 Packaging.** `yt-package` (title + thumbnail as a pair), `yt-seo`, `yt-chapters` (timestamps from the beat table).

**4 Style (G2).** Write `style.md` (YT-A or YT-B, palette, fonts via `@fontsource`, handle, engine). Show ONE first frame.

**5 Build.** Engine: HyperFrames (read `VS/hyperframes/extras/motion-doctrine`, then `VS/hyperframes/skills/hyperframes`,
captions `extras/captions-overlay`, seams `extras/seam-craft`, `cut-the-curve`). One `spec.json` + template, deterministic `render(t)`.
Isometric tile: CSS 3D (rotateX 60 deg, rotateZ 45 deg) or three.js orthographic ~30 deg (`VS/threejs/skills/threejs-fundamentals`,
install `three` via npm only if used); soft shadow; layers explode/stack with ease-out. YT-B 3D sets: three.js or Remotion
(`motioncraft`, licence note once). Footage edit: `VS/video-use/repo/SKILL.md` + `yt-edit`. Voice/word timing ~1 GB: ask first,
or align the user's own VO.

**6 QA (max 3 loops).** `ffmpeg` frames at each beat start and +0.5 s. Check: frame count = s x 30, caption inside bottom band,
hero object persists (YT-A), transitions swipe/blur not dissolve, logos sharp, fonts loaded, loudness, claims list. Similarity check
only on request (layout boxes + SSIM vs reference frames): report the measured number, never a guessed percentage.

**7 Export (G3).** MP4 1920x1080 30 fps H.264 + AAC, VO/caption timing table, chapters, claims to verify, title/description/tags,
thumbnail. Then `save_memory` (approved style, handle).

## Token rules
JSON spec + template over generated code. One SKILL.md per step. Reuse approved `style.md` and templates across videos.

**Engine v2 (yt1 feedback "monoton, background sepi, belum ada footage & transisi"):** `video/engine/yt/` now has
- living background on every frame: drifting iso lattice, 9 floating blurred depth tiles (parallax), per-section glow (`SPEC.sections`); `bgLife:0` turns it off;
- slow camera move per scene (`cam`: in/out/left/right/up/down, auto-rotates) + idle bob on tiles/apps/logos;
- transitions `whip | blur | push | zoom | slide | iris | wipe` (section openers = wipe, others rotate);
- real B-roll: `footage` element + `engine/yt/footage.py` (Pexels via `videos.pexels.com`, index from the HF dataset `jovianzm/Pexels-400k`, no key); list clips in `video/<slug>/footage.json`, frames + `_src` gitignored, `footage/sources.json` keeps provenance. Aim for one real clip every ~1-2 min, on concrete nouns (laptop, library, phone, team).
- Read `.claude/video-skills/claude-video-kit/skills/{film-taste,motion-craft,footage-sourcing}` and `explainer-video-skills/skills/explainer-video` for taste; the user's reference look (indigo accent, iso tiles) overrides their palette bans.

**FFmpeg finishing pass (v4):** after `build.sh` (frames + `vo_master.wav`), run `video/engine/yt/post.sh video/<slug> [name] [thumb_s]`. It prefers the static FFmpeg build in `~/.local/ffmpeg/` (install: `video/engine/yt/get-ffmpeg.sh`) (BtbN GitHub release, `ffmpeg-master-latest-linux64-gpl`; falls back to system ffmpeg) and adds: 3-frame `tmix` motion blur (only moving pixels blur), `eq` saturation 1.08, soft `vignette` PI/11, fine temporal grain `noise=alls=2`, 0.4 s fade in / 1.2 s fade out (audio too), YouTube chapters embedded from the `MM:SS Title` lines of `publish.md`, and a 1280x720 thumbnail frame. Keep the vignette at or below PI/11: stronger greys the white cards. Loudness is untouched (still -14 LUFS / TP <= -1).

**Engine v3 (yt1 v4 feedback: icons too small / not real, only 3 models, white monotone background, no real Claude UI, weak camera, small watermark, English subs):**
- Worlds per section: `SPEC.sections=[{t0,color,bg:[c1,c2],dark}]`; keep EVERY section light: white or warm Claude cream (#FBF6F0/#EFE3D6), alternating (user rejected navy/brown dark sections). The `dark` flag still exists for full-bleed footage only. On dark, ink/lines/captions/headers flip automatically (`#c.dark`, `DARK`), black pills turn white.
- 3D "dimension": perspective floor + ceiling grids (moving), horizon glow, floating icon tiles with parallax, drifting particles; scene camera orbits (`ORB` per scene, `orbit:0` to disable) and every element has depth (`ZD`/`zd`) so the orbit gives parallax; whip/zoom/slide add 3D rotation. `uiScale` (yt1: 1.1) makes everything bigger. Keep right-column content below y 170 (watermark sits top-right).
- Real assets: full-colour icons in `video/assets/icons/color/` (`clogo()` in specs; CC0 logos + vscode file-type icons, see SOURCES.md). Real product UI = official demo videos (Anthropic: `assets.claude.com/*.mp4|webm` linked from claude.com/anthropic.com pages) via `footage.json` `url` entries; `footage.py` writes `footage_frames.js` (`window.NF`). Never draw a fake product UI. YouTube itself is blocked by the network policy.
- Models: verify the current lineup before naming it (Dec 2026: Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2; Mythos 5.2 only for verified programs).
- Watermark: top-right badge, `{logo:'color/youtube-icon',logoSize:46,text:'NotYourLecture'}`. **Superseded 2026-12-22 for new videos:** circular channel avatar `video/assets/brand/channel-avatar.png` + `NotYourLecture` (see long-form-visual-standard.md).
- English subtitles: `video/<slug>/en.js` (`window.EN[i]` per VO sentence) is burned as a line under the Indonesian caption (split over that sentence's caption blocks); `node video/engine/yt/render.js video/<slug> srt` writes `<slug>_en.srt` and `<slug>_id.srt` with the same cues for YouTube CC.
- Full-bleed scenes (user: "jangan cuma background putih"): `full(src,at,o)` in specs fills the frame with real footage/official UI (slow Ken Burns, caption scrim) or a colour panel (`o.bg`, `PANEL.*`; panels use warm Claude tones only (terracotta/coral/amber, no navy, maroon or brown edges)). While a full layer is on screen the frame switches to white ink + shadowed captions (`#c.full`). Aim for roughly one full-bleed beat every 60-90 s, mixing footage, real UI and colour panels. No floating icon tiles or particles in the background: set `bgTiles:0` (user: "icon2 di background ga guna, jelek"). Models the VO does not name can still be listed on screen (yt1: Fable 5.2 + Mythos 5.2 beside Haiku/Sonnet/Opus).

**Engine v4 (yt1 v7 feedback: "kurang realistis", tiles ugly, no burned subs, kinetic type, reference transitions and SFX "harus jelas"):**
- Spec flags: `captions:false` (subs only as SRT for upload, `render.js <dir> srt` still works), `lucide:false` (no generic icons), `bgGrid:0`, `bgTiles:0`. Do not use iso `tile`/`app`/`stack` elements on this channel any more.
- `kt` element = kinetic typography: `lines:[{t,st:'bold'|'script'|'sans'|'micro',fs,color,at,glow}]`, per-word blur+rise stagger (`stg`), optional marker highlight `hl:[line,word]`. Anton (bold) + Instrument Serif italic (script) + Inter micro. Use for section headers, key statements, numbers.
- `screen` element = real footage/official UI inside a dark device bezel with glass reflection and slow perspective drift (`rx`, `ry0`, `ry1`). This is the "realistic" look; feed it official demo clips (`footage.json`).
- Entrances `riseblur`, `dot`; transition `streak` (light-streak wipe + warm flash) for section openers.
- SFX: `window.sfxCues()` derives cues from transitions and element entrances (override per element with `sfx`, `sfxGain`, `sfxAt`). `node render.js <dir> sfx` -> `sfx_events.json`; `sfxprep.py map.json video/sfx/user` trims user clips; `mix.py <dir> video/sfx/user 3` -> `mix_master.wav` (post.sh picks it up). Target SFX ~8-10 dB under speech RMS, measured.
- Apply the `antislop` skill (vendored) to on-screen design: no grid backgrounds, no generic icons, no wide-tracked caps labels, limited glow, soft shadows, no em dashes in copy. Write the reasons in `style.md`.

**Engine v5 (yt1 v8 feedback: "ga harus ikuti semua frame contoh, mix biar tidak monoton, editing profesional"):**
- The reference is a palette of moves, not a template: mix styles. Average scene was 12 s with one slow move = monotone.
- Multi-cam shots (`shotsOf`, on by default, `shots:false` per scene/spec to disable): each scene is cut every ~2.4-5.5 s on action (element entrances), alternating wide / medium framing toward the newest element, new camera angle and drift per shot; ~38 % quick reframe moves (soft swoosh), the rest hard cuts.
- Transition grammar in the spec: section openers alternate `streak` / `leak` (light leak); other scenes cycle hard `cut` (most common), `whip`, `glitch` (RGB split + slices), `zoom`, `shape` (coral panel wipe), `slide`, `flash`, `blur`, never twice in a row. Each has its SFX in `sfxCues`.
- Impact shake on big bold `kt` words; cinematic letterbox bars while real footage fills the frame (`letterbox:false` to disable).

**Engine ed (v9, NOTYOURLECTURE cinematic editorial directive):** `video/engine/ed/` replaces the iso look for yt1.
- Edit list `video/<slug>/edit.js` (`window.EDIT={shots,sfx}`), hard cuts; kinds `foot` (warm-graded Pexels/official frames, `rate`/`ramp`), `split`, `ui` (illustrated Claude UI: chat, browser, project, settings, plans, research, compare; ALWAYS labelled "Ilustrasi", no prices or limit numbers; user asked for look-alike illustrations in place of recordings), `mg` (predict, effort, context), typographic layouts (card, statement, index, triptych, numbers, reveal, end). Options `cam` keyframes, `cur`/`clicks`, `lt` lower third, `under`/`side` footage.
- Modes: `render.js video/<slug> shots | shot t png ... | sfx | [workers]`.
- Music: `music.py video/<slug>` synthesizes an original score from `music.json` sections (pulse, calm, minimal, groove, piano, tense, outro). Mix: `mix.py video/<slug>` = VO + music 20 dB under the voice (+7 dB in pauses) + sparse foley, -14 LUFS / TP <= -1. Then `video/engine/yt/post.sh`.
