# Transition library

Language: **hard cuts**. 46 cuts measured across 3 references; 0 dissolves, 0 whips. Transition length 0-3 frames [M]. Do not use whips or dissolves in this language (they belong to the New_Style look, a different language).

| id | what | frames | where observed | how to build | sound |
|---|---|---|---|---|---|
| `cut` | straight cut | 0 | everywhere (most of the 46) | concatenate; end the outgoing shot on a settled frame | silent (0 of 16, 0 of 16, 3 of 14 cuts had a cue) |
| `buildcut` | hero scaled 3-5x and blurred on the last frame, then cut to the rest-size shot | 0 | V1 4.556, V2 0.33 | last frames of the outgoing shot: `pullout` run backwards (scale up, blur up) | whoosh optional |
| `mosaic` | 3-frame pixel-mosaic reveal | 3 | V1 1.333 [M: hyperframes cuts, frames 3] | SVG filter (feFlood+feTile+feMorphology) with block sizes 36 -> 16 -> 6 px, then clean; engine `SPEC.fx` | `reveal` (glitch) |
| `flash` | 2 single-frame shots between segments | 2 | V2 18.400 / 18.467 [M, 0.07 s shot] | full-frame colour/white frame for 2 frames; engine `SPEC.fx` | thud if the scene change is big (change >= 100) |
| `gradwipe` | gradient plane sweeps across, content swaps under it | 6-14 | V2 3.5-4.25 | skewed linear-gradient plane translateX -1300 -> 1300 px, inOut3; swap the scene at the midpoint | whoosh |
| `slide` | side panel slides in over the shot | 8-15 | V2 ~6-7 | translateX -100 % -> 0, out3 | swoosh |
| `matchcut` | the same element stays at the same place and size across the cut | 0 | V3 22.0 (Publish button), V3 5.3, V1 14.07 | keep the element's screen position/size identical in both shots; change only what is around it | none |

## Rules
1. Default is `cut`. At most one special transition per ~10 s (the storyboard validator warns).
2. Never two different specials in a row.
3. The outgoing shot ends on a finished motion (settled), the incoming shot starts moving within 3 frames.
4. Cut placement relative to speech: references are at chance level in 2 of 3 videos (V1 50 % vs 47 % chance within +-100 ms of a word start, V2 86 % vs 53 %, V3 54 % vs 54 %); there is no evidence for word-synchronised cutting. Our convention (a convention, not DNA): `cuts_from_vo.py` puts a cut 2 frames before a word start, preferring starts after a pause or after punctuation, so no cut slices a word.
5. Light/dark alternation counts as pacing: a dark shot after a light shot reads as a cut even when the content is alike [E].
6. Colour-matched backgrounds hide soft transitions from the automatic detector (promo v3: 6 of ~11 found); use hard cuts and the checker stays honest.
7. Engine scene `tr` values `up|down|zoom` and the whip-style transitions of `video/engine/clean` are the New_Style look. In a DNA video set every scene to `tr:'cut'` and use `SPEC.fx` for the specials.

## Flow language (V4, profile `short_flow` only)
Rules 1-4 above are for V1-V3. In `short_flow` the hidden seam is the default: `shrinkin`, `flyin`, `iris`, `sheet`, `pillgrow`, `strips`, `blurpush`, `suck`, `winscroll`, `bgrise` (details in `../catalog.json`, timings in `../reference-analysis/reference-04.md`). Pick the one the voice or the click motivates; vary them; 0.3-0.65 s; the next caption starts during the move.
