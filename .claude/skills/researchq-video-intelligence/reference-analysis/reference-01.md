# V1: "This motion graphic took only one prompt" (Claude Motion x a video editor)

Format: tutorial-promo; one idea: one prompt makes an editable motion graphic. File: 1276x718, 18.0 fps, 31.646 s, 0.577 Mbps (an Instagram re-encode; fine detail, grain and exact blur radii are lost). The file is local only and is not in the repo. Tags: [M] measured, [O] observed, [E] estimate, [?] unverifiable. Measured with `scripts/analyze_media.py`; voice words with Whisper `--lang en`.

## Arc
hook line (0-4.4) -> pain "Tired of AI videos you have to regenerate" (4.5-8.8) -> how: typed prompt in Claude (9-15) -> result in an editor (15-26) -> "You fine-tune" + phone mockup (26-30) -> CTA hold "I'll send you the connector" (30-31.6, ~3.1 s)

## Measured
| metric | value |
|---|---|
| hard cuts [M] | 22 (41.7/min), scene changes 41.7/min |
| shot median / mean / max [M] | 1.222 / 1.37 / 3.167 s |
| motion events [M] | 39 (1.23/s), longest gap 1.72 s, 1 s windows with an event 0.84 |
| sharpness [M] | edge p99 62.0, Laplacian variance 180.4, contrast 46.6 (720 px short side) |
| loudness [M] | -14.2 LUFS, LRA 1.8, first audible 0.0 s, level p5/p50/p95 [-22.4, -15.3, -9.7] dBFS |
| true peak [M] | 2.9 dBTP (re-encode artefact: not a target, we use <= -1) |
| non-voice cues [M, lower bound] | 13 (0.41/s), high-band share 0.62, near a visual event 0.62, median lag -65 ms (negative = audio first) |
| voice words [M] | 81 words, first at 0.0 s |
| palette [M] | #DDDADE 39 %, #1D1A1E 30 %, #09070B 17 %, #B5B0A3 4 %, #66595F 4 %, accents #E33190 magenta and #16A1EC blue (chart colours) |

Cut times [M]: 1.333, 2.5, 3.389, 4.444, 5.222, 7.167, 8.056, 8.833, 9.611, 10.889, 12.611, 14.0, 14.889, 15.667, 16.333, 17.278, 19.0, 22.167, 24.778, 26.0, 28.5, 29.944.

## Signature techniques (reuse these, see `../catalog.json`)
- Scale pull-out: giant blurred "Tired" shrinks while photo thumbnails pop in (4.56-5.2), see catalog `pullout`
- Word replaced by an icon + cursor click ("motion" -> file icon, 0-1.0), see `iconhead`
- Typewriter whose view follows the caret (12.9-13.9), see `typecam`
- Pixel-mosaic reveal, 3 frames (1.333), see `mosaic`
- Starburst with letter-by-letter reveal and a ghost letter (26-29)
- Phone mockup rises from the bottom (28.4)

## Timeline
| t | event | tag |
|---|---|---|
| 0.00–1.0 | tiny typed "This motion"; the word "motion" is replaced by a file icon + cursor click → "This [icon] graphic" | O |
| 1.333 | cut (frames 24–26, 3-frame pixel-mosaic reveal, change 35) | M |
| 1.25–2.3 | black chart card scales in between the split words "This" / "graphic"; bars grow | O |
| 2.5 | hard cut, change 125.6 | M |
| 3.389 | cut | M |
| 4.556 | hard cut, change 182.7, into huge grey blurred "Tired" | M/O |
| 4.6–5.1 | "Tired" scales down while photo thumbnails pop in; ends as small line "Tired of AI videos you have to regenerate" with a photo collage | O |
| 7.167, 8.833, 10.833 | cuts | M |
| 9–12.3 | desktop crop with push-in to the Claude menu | O |
| 12.611 | cut (196.5, second hardest) | M |
| 12.9–13.9 | typewriter text "Creat a 10 second mo|", the view scrolls/zooms horizontally to keep the caret centred | O |
| 14.07 | light composer card with orange send arrow | O |
| 14.889, 16.167, 17.278, 19.0 | cuts | M |
| 19–25 | dark editor UI; camera push into the program monitor (title ~22.5, bar edit ~24.5) | O |
| 26–29 | starburst "Claude", letters appear one by one (ghost letter fades in), "You fine-tune." | O |
| 28.4 | phone mockup rises from the bottom | O |
| 30.0–31.6 | "I'll send you the connector." + phone, hold ~3.15 s | O/M |
Not-cuts (fast moves, no scene change) [M]: 8.056, 9.611, 29.889.

## Caveats specific to this video
18 fps source: motion timing is quantised to 55.6 ms and some elements update at 6 fps (identical frames at 4.56-4.72). The cut detector over-counts a few fast UI moves (22 found vs 16 by hyperframes).

## What to take and what not to
- Take: the techniques above, the pace and sound bands in `../dna.json`, the colour family.
- Do not take: the creator's brand, product names, copy or exact layouts. Do not copy a signature technique more than once per 10 s unless the storyboard says why.
