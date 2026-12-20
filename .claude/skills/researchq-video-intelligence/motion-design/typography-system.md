# Typography system

Evidence: V1/V2/V3 frames [O], sizes by bounding box of binarised frames [M, some contaminated by neighbours]. Font family is NOT identifiable from 1276 px re-encodes [?]; the references look like a neutral geometric/grotesque sans [E]. Our engine uses Inter 500-800 (+ Instrument Serif italic accent from the New_Style look; drop the serif accent in the DNA language unless the storyboard justifies it).

## Rules
| rule | value | evidence |
|---|---|---|
| Hero lines at a time | 1 | O (never two competing headlines) |
| Words per beat | 1-4; a full sentence only for the pain line (small) or the CTA | O |
| Entry size | 24-88 % of frame height, then settles smaller by a pull-out | M (V2 first element 88 % of H; V1 "Tired" 72 % then ~25 %) |
| Resting size, headline | 10-25 % of frame height for 1080x1920 short: 96-160 px | E (derived from the proportions above) |
| Resting size, UI text | 4-8 % of frame height | O (V3) |
| Weight | bold / semi-bold, sentence case | O |
| Alignment | centred on the vertical axis; optical centre 45-50 % of frame height | O |
| Colour | near-black on light, white on dark; ONE highlighted word max (chip/bar), colour from the scene accent | O |
| Caption bar | none: kinetic text IS the caption. For long form keep a sidecar SRT (user rule: no burned-in subs on yt1) | O + user |
| Sync | each word appears within ~0.2 s of its spoken time | M (Whisper vs on-screen words, +-0.2 s accuracy) |
| Icon substitution | at least once per 30 s: a word or glyph replaced by an SVG at cap height | O (V1 "motion" -> file icon; V2 o, i -> icons) |
| Safe zones (9:16) | keep text out of the right 14 % and bottom 18 % (platform UI) and top 8 %; watermark `@researchq.id` bottom centre | our rule, from the engine spec |

## Entrance recipes (see catalog.json for numbers)
- Word rise: translateY 40-50 px, opacity 0->1 in 0.1-0.15 s, blur 8-10 px -> 0, ease out3, 0.09-0.14 s between words (engine `head`, `iconhead`).
- Letter drop: per letter, 0.035-0.06 s apart, slight rotation, ease spring (engine `head` with `letters:true`).
- Pull-out: scale 3.5 -> 1, blur 40 -> 0 px, 0.3-0.6 s, out4 (`pullout`).
- Typewriter: 0.05 s/char, caret blink 2.2 Hz while idle, view follows the caret, zoom 1 -> 1.5 (`typecam`).
- Scramble: character resolves left to right at ~13 chars/s, the next two cycle through random glyphs every 2 frames (`scramble`).

## Implementation notes
- HTML engine: `R.head`, `R.iconhead`, `R.pullout`, `R.scramble`, `R.typecam`. Remotion: `IconHead`, `Pullout`, `Scramble`. After Effects: text layer + Animator (Range Selector) for per-character, Source Text expression for scramble; replace a word with a vector layer on the same baseline.
- Text measured at runtime (`measure()` in primitives.js) so the caret follow works for any string; fonts must be loaded before the first frame (`document.fonts.load`), otherwise frame 0 renders with a fallback font.
- Never stack text on a busy photo without a scrim; check contrast in `quality-control.md` (WCAG AA 4.5:1 for body text).
