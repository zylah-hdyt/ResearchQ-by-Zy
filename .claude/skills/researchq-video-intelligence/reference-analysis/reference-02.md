# V2: "Your AI doesn't just think anymore" (editor with agent/MCP connect)

Format: announcement-promo; one idea: your AI can now edit video. File: 1276x718, 30.0 fps, 34.641 s, 0.699 Mbps (an Instagram re-encode; fine detail, grain and exact blur radii are lost). The file is local only and is not in the repo. Tags: [M] measured, [O] observed, [E] estimate, [?] unverifiable. Measured with `scripts/analyze_media.py`; voice words with Whisper `--lang en`.

## Arc
hook (0-3.4) -> "Ever wished..." setup + monitor scene (3.5-8) -> connect UI with named cursors (8-13) -> timeline editing with named cursors (14-23) -> Mac dock (23-24.5) -> value line (24.8-31) -> CTA "Comment INVIDEO" (30.3-32) -> end card on a blurring tile wall (32-34.6)

## Measured
| metric | value |
|---|---|
| hard cuts [M] | 14 (24.2/min), scene changes 26.0/min |
| shot median / mean / max [M] | 1.683 / 2.158 / 6.6 s |
| motion events [M] | 45 (1.3/s), longest gap 3.43 s, 1 s windows with an event 0.74 |
| sharpness [M] | edge p99 54.1, Laplacian variance 214.5, contrast 46.6 (720 px short side) |
| loudness [M] | -14.3 LUFS, LRA 2.2, first audible 0.02 s, level p5/p50/p95 [-25.8, -16.0, -9.5] dBFS |
| true peak [M] | 0.8 dBTP (re-encode artefact: not a target, we use <= -1) |
| non-voice cues [M, lower bound] | 9 (0.26/s), high-band share 1.0, near a visual event 0.33, median lag -89 ms (negative = audio first) |
| voice words [M] | 97 words, first at 0.0 s |
| palette [M] | #FBFBFB 45 %, #E0D9E1 25 %, #0F100F 6 %, #4E663A 6 % (wallpaper), #DC9C94 6 %, #F45F49 5 %, #4D90DC 3 % |

Cut times [M]: 2.133, 2.9, 3.533, 6.3, 7.8, 14.4, 15.633, 18.4, 19.933, 23.367, 24.933, 27.0, 28.133, 31.767.

## Signature techniques (reuse these, see `../catalog.json`)
- Glyph/word replaced by icons (o -> slashed circle, i -> bulb), ChatGPT logo inline (0.3-2.0), see `iconhead`
- Glyph-scramble type-on inside a search bar (2.6-3.35, 24.8-26.7), see `scramble`
- Gradient colour wipe (3.5-4.25), see `gradwipe`
- Named cursors (Claude / Codex / Cursor / You) that drag clips (8-23), see `ncursor`
- 2-frame flash cut (18.400/18.467), see `flash`
- Progressive-blur tile wall behind the logo on the end card (32-34.6), see `blurwall`
- Spinner hold ~0.97 s (~12)

## Timeline
| t | event | tag |
|---|---|---|
| 0.00–0.30 | first element widens 451→1186 px in 8 frames, decelerating (451, 923, 1031, 1088, 1130, 1157, 1175, 1186) | M |
| 0.33–2.0 | very large "Your" shrinks into "Your AI [logo]"; "doesn't just think" with glyph swaps (o → slashed-circle icon, i → lightbulb), cursor icon, faint grid | O |
| 2.133, 2.9, 3.667 | cuts | M |
| 2.6–3.35 | "It can edit too" typed with scramble (next glyph cycles through shapes) inside a search bar | O |
| 3.5–4.25 | purple/pink gradient wipe → monitor on a pink desk | O |
| 4.0–6.1 | slow push-in on the monitor | O |
| 6.3 | cut | M |
| ~6–7 | black prompt panel slides in from the left, red pill | O |
| 7.8 | hardest cut (229.5), white → black | M |
| 8–11.2 | agent pill + named cursors (Claude / Codex / Cursor / You) float; logo row pans left; orange "Connect" button clicked by "You" | O |
| ~12 | spinner hold ~0.97 s | O |
| 13 | word "completely" | O |
| 14.4 | cut into timeline editor | M |
| 14.4–18.6 | timeline, colored clips, named cursors drag clips, selection box, photo duotone → normal | O |
| 15.633, 18.4, 18.467, 19.933, 20.1, 23.367 | cuts (18.4/18.467 = 2-frame flash) | M |
| 23.3–24.5 | Mac dock over grass wallpaper with hover magnification | O |
| 24.8–26.7 | "to edit opera… → manually" word scramble/typing | O |
| 27–27.7 | red-coral gradient, words appear one at a time | O |
| 28–30.7 | sentence with inline icons (avatar, two product icons) | O |
| 30.3 | "Comment INVIDEO" | O |
| 32–34.6 | end card: product-tile background progressively blurred, logo, small CTA line | O |

## Caveats specific to this video
The first element grows 451 -> 1186 px in 8 frames with deceleration [M] but its identity is not certain. Optical-flow "zooms" of x0.4-0.6 were rejected as element scale, not camera. 3 of 9 non-voice audio onsets match a visual event: weakest A/V correlation of the three.

## What to take and what not to
- Take: the techniques above, the pace and sound bands in `../dna.json`, the colour family.
- Do not take: the creator's brand, product names, copy or exact layouts. Do not copy a signature technique more than once per 10 s unless the storyboard says why.
