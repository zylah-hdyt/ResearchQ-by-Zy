# V3: "Your idea doesn't need a dev team anymore" (AI website builder)

Format: product-promo; one idea: idea to app without developers. File: 1276x718, 30.0 fps, 26.445 s, 0.512 Mbps (an Instagram re-encode; fine detail, grain and exact blur radii are lost). The file is local only and is not in the repo. Tags: [M] measured, [O] observed, [E] estimate, [?] unverifiable. Measured with `scripts/analyze_media.py`; voice words with Whisper `--lang en`.

## Arc
orb -> chat prompt (0-3.7) -> floating website mockup (3.73-7) -> prompt box + cards assemble into a dashboard (7-12.3) -> warm photo + "Core Systems" 3D panel (12.3-16.27) -> black code scene (16.27-20.6) -> warm photo "Make Ideas Real." (20.6-22) -> Publish button, "Build it with blink." (22-26.4)

## Measured
| metric | value |
|---|---|
| hard cuts [M] | 13 (29.5/min), scene changes 29.5/min |
| shot median / mean / max [M] | 1.35 / 1.881 / 4.533 s |
| motion events [M] | 30 (1.13/s), longest gap 3.27 s, 1 s windows with an event 0.69 |
| sharpness [M] | edge p99 58.0, Laplacian variance 220.8, contrast 38.1 (720 px short side) |
| loudness [M] | -14.2 LUFS, LRA 3.9, first audible 0.0 s, level p5/p50/p95 [-34.9, -15.2, -9.6] dBFS |
| true peak [M] | 2.6 dBTP (re-encode artefact: not a target, we use <= -1) |
| non-voice cues [M, lower bound] | 11 (0.42/s), high-band share 0.64, near a visual event 0.55, median lag -30 ms (negative = audio first) |
| voice words [M] | 76 words, first at 0.0 s |
| palette [M] | #EAE8EB 56 %, #191417 20 %, #709CCB 5 %, #855A3A 5 %, #B0A499 5 %, #503728 4 %, #DA9145 1 % |

Cut times [M]: 3.733, 5.3, 6.667, 8.167, 9.2, 9.867, 10.967, 12.3, 13.4, 14.967, 16.267, 20.6, 21.8.

## Signature techniques (reuse these, see `../catalog.json`)
- Blurred gradient orb sharpens into a dot (0-1.5), see `orb`
- Cards fly in and assemble with accelerating stagger (7-11), see `build`
- Dark panel tilts in 3D and grows, rows appear one by one (13-15.2), see `tilt`
- One word highlighted with a yellow bar ("breaks"), typed code (16.3-20)
- Match cut on the Publish button + label morph Publish -> Build -> Build it with blink (22-24)
- Two warm stock photos (man / woman at a laptop) as contrast to the cool UI

## Timeline
| t | event | tag |
|---|---|---|
| 0.0–1.5 | blurred gradient orb sharpens and turns into a yellow dot | O |
| 1.5–3.4 | chat bubbles: "What can I get done for you today?" then grey prompt bubble; "Thinking…" at 3.0 | O |
| 3.733 | cut → floating website mockup, slow push | M/O |
| 5.3 | cut; layout splits into chat panel + website | M/O |
| 6.667, 8.167, 9.2, 9.867, 10.967 | cuts | M |
| 7.0–11.1 | prompt box; status text typed ("Generating |", "Adding the u|"); cards (photo, weather, reviews) fly in and assemble, accelerating, into a full dashboard | O |
| 12.3 | cut (108) → warm photo of a man at a laptop + dark "Core Systems" panel | M/O |
| 13–15.2 | panel tilts in 3D perspective and grows; Authentication / Payment / Security / User Flow rows with colored icons; blue arrow button pressed ~15.0 | O |
| 16.267 | cut (66.7) → black, green "→|" icon | M/O |
| 16.3–18.1 | "When something breaks" typed, "breaks" highlighted yellow | O |
| 18.1–20.6 | "push" ".collap" typed; code block fades in | O |
| 20.6 | cut → warm photo of a woman at a laptop, overlay "Make Ideas Real." | M/O |
| 22.0 | cut → light bg, black "Publish" button | M/O |
| 22.0–23.0 | cursor moves to Publish, press state (button turns navy) | O |
| 23.0–24 | label morphs "Publish" → "Build" → "Build it" → "Build it with blink." | O |
| 24–26.4 | small centred "Comment BLINK to get the link", hold ~4.6 s | O |

---

## Caveats specific to this video
Only V3 has measurable low-band hits (12.37, 13.38: the cut to the warm photo and the panel tilt). Camera estimates (x1.12 push 3.73-5.3, x1.26 + roll -5 deg 8.17-9.2, x1.10-1.22 push with pan 12.3-15) come from optical flow on the dominant plane: plausible, not certain.

## What to take and what not to
- Take: the techniques above, the pace and sound bands in `../dna.json`, the colour family.
- Do not take: the creator's brand, product names, copy or exact layouts. Do not copy a signature technique more than once per 10 s unless the storyboard says why.
