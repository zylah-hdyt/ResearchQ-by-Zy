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
