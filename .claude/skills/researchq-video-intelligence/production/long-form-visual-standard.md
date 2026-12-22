# Long-form visual standard (anti-slideshow)

Mandatory for every 16:9 YouTube video. Written 2026-12-22 after the user's complaint that earlier long videos "cuma kayak PPT dibuat slideshow", that the look did not match the references, and that only ONE of the many uploaded references was used. Numbers marked [E] are extrapolated until a long-form reference has been measured; replace them in `dna.json` after the user sends long-form reference files.

## 0. Read order for a long video (do not skip)
1. `VIDEO_REFERENCE_DNA.md`, this file, `youtube-long-form.md`.
2. `video/references/youtube-style-spec.md` and `youtube-motion-catalog.md` (the 3 YouTube references y1 y2 y3).
3. `reference-analysis/reference-01.md` to `reference-03.md` (the 3 short references V1 V2 V3).
4. `typography-system.md`, `transition-library.md`, `camera-language.md`, `audio-language.md`.
5. Any newer reference the user uploaded (analyse it with `workflows/reference-analysis.md` first).

## 1. Reference ledger (gate G2, written, user approves BEFORE any build)
Write `video/<slug>/style.md` with a table: `reference | what is taken (pace, type, camera, colour, sound, hold) | what is NOT taken and why`. Rules:
- Use ALL references listed in section 0, not the first or the easiest one. A reference may contribute one component only.
- One visual language per video (hard-cut kinetic OR YT-A swipe OR YT-B collage). Components are borrowed, the languages are not mixed. State the chosen language and the reason.
- Never say "follow the reference". Name the component and the measured number (cuts per minute, median shot, ease, durations).
- Show the user the ledger plus ONE first frame. Wait for approval.

## 2. Anti-slideshow rules (measured, each has a check)
A slideshow = a white or grey card in the middle, a caption below, nothing moving for 5 s or more. Banned patterns and the replacement:
| Banned | Replace with |
|---|---|
| Shot longer than 10 s (unless `hold:true`) | Cut to a new hero, or push-in plus a build sequence on the same hero |
| 5 s or more with no motion event | A count-up, cursor click, typewriter, scramble, camera push or element build every <= 2 s |
| Two or more consecutive "card on blank background" shots | Alternate with full-bleed footage, kinetic hero text, or a data animation that fills the frame |
| A table or bullet list shown whole | Build it row by row with a stagger (0,4 s down to 0,1 s), or split it into one hero per shot |
| Bar chart or number shown static | Bars grow from zero, numbers count up to the real value, competitor bars enter one by one |
| Caption as a block at the bottom for the whole video | Kinetic text IS the caption (1 to 4 words, pull-out); keep SRT sidecar |
| White background for every section | Vary the background colour per chapter and use full-bleed scenes. Colour palette is a user decision per video (last feedback: no navy/brown dark sections, no cream on yt-newfeat); confirm at G2 |
| Floating icon tiles or particles as background | Nothing (user rejected). Use real footage, grid, or a flat colour field |

Quantities per video [E]:
- Full-bleed shots (footage, animation or kinetic type that fills the frame): at least 50 % of the runtime. Count them in the contact sheet and report the number.
- Scene changes 12 to 20 per minute, median shot 3 to 5 s, longest shot <= 10 s, longest motion gap <= 5 s, 1 s windows with motion >= 50 %, motion events >= 0,6 per second.
- Each chapter opens with ONE special transition (`buildcut`, `mosaic`, `flash` or `gradwipe`) and a `pullout` title. At most one special per 10 s, never two different specials in a row.

## 3. Smoothness without whips (hard-cut kinetic language)
References show 0 whips and 0 dissolves in 46 cuts. "Smooth" comes from:
- every entrance ease-out power 3 to 4 over 0,25 to 0,6 s (nothing appears linearly);
- build sequences that accelerate;
- slow virtual camera push-in 8 to 25 % over the shot, or caret-follow pan;
- match cuts (same element, same position and size across the cut);
- outgoing shot ends settled, incoming shot starts moving within 3 frames;
- tilt panels with perspective ~1200 px for cards (never a flat slide).

## 4. Footage and real imagery
- Real products appear as real captures, official demos or official logos. User decision 2026-12-22: no screen recordings for now; the Claude UI (chat, composer, model picker, artifacts, 3D Builds editor) is RECREATED IN CODE, built by Claude, and must look realistic: copy layout, colours, type and controls from official screenshots (e.g. assets.claude.com images on claude.com and anthropic.com pages) and the earlier real captures. Only show features that exist (never invent buttons or outputs); recreated screens must be interactive in the video (cursor, click, typing, scroll). User may add real screen recordings later; the recreated scenes are then swappable.
- Official demo videos (e.g. on anthropic.com) fill the frame with a slow push; add one kinetic overlay (a number, label or cursor) so every second has an event.
- Videos over 5 minutes: no source used twice (`check_standard.py --footage`). Vary scale between consecutive clips.
- Keep third-party and personal files local and gitignored; cite sources in the description.

## 5. Sound
- Voice first, -14 LUFS, true peak <= -1 dB. Bed 14 to 20 dB under the voice, ducked.
- Cues 0,2 to 0,55 per second, mostly high band (click, tick, pop), whoosh on pull-out and wipes, one thump for the strongest scene change. Hard cuts silent. Audio is measured, never "heard"; say so.

## 6. Finishing
- Drop `tmix`, `noise` and `vignette` from `post.sh` for UI-heavy video (measured -5 % edge, -9 % Laplacian, 4x bitrate on yt1). Keep `eq`, fades and chapters. Grain only on footage-only sections.

## 7. Acceptance (all measured, reported with numbers)
1. `check_standard.py video.mp4 --profile long --words words.json --footage footage.json`: every FAIL fixed, every WARN explained.
2. Contact sheet at every scene start and +0,5 s; count full-bleed shots; confirm no banned pattern from section 2.
3. Report: scene changes per minute, median and longest shot, longest motion gap, motion coverage, full-bleed share, LUFS and true peak, cue density, footage reuse. State "audio measured, not heard".

## 8. Content scope
Videos for NotYourLecture target a general audience. Do not default to thesis, skripsi or academic examples; use work, study, small business, coding, design and everyday examples unless the topic is about research.


## Look decisions from the user, 2026-12-22 (Opus 5.6 / Sonnet 5.6 video)
The first sample board (flat cream cards, Inter only) was rejected as "blurry, ordinary, not cool". Reference sample that was built in answer: `video/opus56/style-lab/` (`index.html` + `render.js` + `mix.py`, 29.6 s, six looks).
- **Backgrounds vary per chapter and always move**: black with green/blue aurora and a drifting grid; green gradient; clean white with soft colour blobs and slow dot grid; warm cream; terracotta gradient. Never one background for the whole video. Warm Claude cream is one option, not the default.
- **Type**: Space Grotesk 700 for headlines (tight tracking, one word in a gradient or accent colour), Inter for body, JetBrains Mono for small labels and numbers. Fonts via `@fontsource` files, loaded with `@font-face`, never system fallbacks.
- **Sharp**: render at 1920x1080 from vector/HTML, no blur on settled text, glass cards with real depth (tilt, shadow, bob).
- **Logos are real**: brand logos come only from real logo sets (`video/assets/icons/color/`, iconify `logos` CC0, `simple-icons`). Never icons drawn or generated by a tool (HyperFrames etc.). GitHub, Claude, Gmail, Drive, Slack, Notion, Figma, VS Code, WhatsApp, Telegram, LinkedIn, Instagram, TikTok exist there.
- **Watermark** (replaces the YouTube-logo badge): the user's channel avatar `video/assets/brand/channel-avatar.png` as a circle with a white ring, then `NotYourLecture`, top-right.
- **Subscribe moment**: when the VO says subscribe, play the button animation (card enters, cursor clicks Subscribe, it turns Subscribed, cursor clicks the bell, bell rings with ripples). Sound: a click on each press and a ding/notification on the bell (`video/sfx/user/click.wav`, `ding.wav`). Reference: scene s8 in `style-lab/index.html`.
- **SFX**: all the user's SFX are bundled and indexed by `python3 -I video/sfx/build_pack.py <uploads_dir> out/sfx` (zip in `out/`, gitignored). The big 2026-12-22 upload (`SOUND EFFECTS.zip`, 214 files: whoosh, risers, hits, paper, camera, UI, glitch, comedy, horror, ambience) is extracted to `video/sfx/user/pack2/` (local, gitignored) and included by the script; after a fresh session, re-extract the zip there first. Many files are mp3 with uneven levels: normalise when mixing.
- First measured result of the sample with `check_standard.py --profile long`: pace PASS (19.3 cuts/min, median 3.3 s, longest 4.6 s); motion events 0.39/s WARN and window coverage 0.32 FAIL (the sample has settled holds after each build; a real video driven by VO must keep building). Do not hand over a render that fails this.
- **Channel line (subscribe card, description, any tagline)**: NotYourLecture is a place to learn AI, research and statistics (Claude and other AI tools, research methods, statistics). Never describe it as only "new Claude videos". Sample text: `Learn AI, research and statistics`.
- **Mascot** (`video/assets/mascot/`): made for Shorts. In 16:9 YouTube use it only in a few scenes, never all. Place it bottom-right or centre depending on the beat; never cropped by the frame edge. The poses are half-body, so it must sit on something (a desk line, a card edge, the bottom of the frame with the cut hidden) and never float mid-air. The round channel avatar (yellow background) is NOT the mascot; it is only the watermark.
