# Shorts style spec, look v2 (default since 18 Des 2026)

Source: 4 reference Shorts the user uploaded on 18 Des 2026 (same creator template; not stored in the repo), studied as
2 s contact sheets and 15 fps filmstrips around every transition. The user approved the result as build `video/ars-skills/`
(v4). Engine: `video/engine/shorts/` (README there lists every element and its motion values).
Measured = from reference pixels/frames. Matched = value tuned in the engine until frames looked like the reference.
The reference creator's brand (name, logo, mascot, watermark text, 3D brand props) is never copied.

## What makes the look (the checklist the user holds us to)
1. Centered, phrase-sized captions that build word by word in sync with the VO; key words big + bold, filler small.
2. Constant motion: something enters, moves or settles in every second; the scene itself pushes in slowly.
3. Each idea gets its own composition (headline, icon list, chip + connector, tilted real card, phone recording, search bar).
   A new composition every 1.5-4 s. Never a static screenshot under a paragraph.
4. Real imagery for the subject (screenshots, crops of the real page, screen recordings, official logos).
   Screen recordings only for the steps that need them (install, click path), not as the main visual.
5. ResearchQ slots: watermark `@researchq.id` and mascot from the user's own konektor reference (see Layout).

## Canvas and layout
- 1080x1920, 30 fps. Background `#F2F2F2` solid (measured 242). Optional faint grid (lines `#E2E2E2`, pitch 90 px,
  radial mask) behind hooks, headline and list scenes.
- Background variety (user, 18 Des): not always plain, never loud. Per scene pick plain, `grid`, `dots` (2 px dots,
  44 px pitch, radial mask) and/or a soft colour `glow` (radial, 20 % alpha, drifts slowly). About 2 of 3 scenes get one;
  max 2 glows; colours from the scene's subject (gold for stars, green for free, orange/blue brand).
- Content block centered horizontally, upper 75 % of the frame (y 150-1450). Nothing important below y 1500.
- Watermark (ResearchQ, measured from the user's konektor reference): `@researchq.id` Inter 600 28 px `#98989E`,
  left x 92, y 1580. Mascot: bottom-right, right edge x 1066, top y 1380, width 520-590 px.

## Type
- Inter (400/500/600/700/800). Ink `#262626`. Tight tracking: bold -0.035 to -0.045 em, regular -0.02 em.
- Caption: filler 58 px / 500, key word 84-96 px / 800, lines centered, max width 900 px.
- Headline: 200-240 px / 800 (one or two words: "Riset", "61 ribu+", "5 Skill", "Gampang", "Akun Gratis").
- Black label under a headline: `#262626` box, white 64-72 px / 700 ("dan ini GRATIS!", "juga bisa!").
- Product / section names 72-124 px / 800 with the tracking reveal.

## Motion (matched to the filmstrips)
- Caption reflow: only spoken words are laid out. Each new word lands grey (168) 22 px low, rises and darkens in
  0.24-0.45 s; the line re-centres and earlier words glide to their new place in 0.26 s; a new line pushes the block up
  (block centred on its y). New chunk = hard replace. Chunk = 2-7 words (split VO phrases with `|`).
- Tracking reveal (measured on "Upscayl", "AppFlowy"): letter-spacing starts very wide (up to 0.55 em, capped so the line
  fits 1010 px) and collapses in 0.6 s while grey 190 → ink.
- Headline: rises 30 px, scale 0.95 → 1, grey → ink in 0.5 s, lands on the spoken word.
- Real card: enters small from above (scale 0.72, -160 px) and drops into place (0.5 s), or slides in from a side
  900 px with motion blur 14 px (0.42 s). 3D tilt rx/ry 10-22° that settles to 45 %. Then slow push +5 %.
- Chips: back-out pop 0.38 s; hook satellites fly in from off-screen corners with -120° spin (0.55 s).
  Connector lines/dotted segments grow in 0.4 s.
- Icon list: one item per spoken word; icon pops, text rises 24 px grey → ink; negations grey with a red strike drawn
  across in 0.35 s.
- Search bar: pill pops, query types in sync with the words being said.
- Scene push: whole scene scales 1 → 1.03 over its length.
- Transitions: hard cut by default; about half the cuts use the reference blur-out (last 0.24 s: blur to 36 px,
  zoom +7 %) into an empty grey frame where the next words appear.
- Numbers that matter (stars, users, price) COUNT UP to the real value (`count`, ~1 s, ease-out, lands on the spoken
  number with a small pulse). Stars get the gold `star` element: spins in, pulses and throws a ring of mini stars on landing.
- Mascot: rises 70 px in 0.16 s, gentle 3 px bob, mouth opens with the VO (4 levels from the VO envelope).

## Scene catalogue (pick per beat)
| Scene | Build |
|---|---|
| Hook | small caption line + headline + black label, GitHub chip with 4 flying satellite chips, mascot |
| Name | small line ("Namanya") + tracking product name + icon chip + connector line + large GitHub circle at the bottom |
| Big number | small line + gold star + 230 px count-up (0 → 61.1K) + caption + real crop (Star button) sliding in |
| Flow / list | real crop card at top + section title + icon list built per word |
| Skill list | header + list with white icon chips and grey sub-lines |
| Myth vs fact | caption + list with ✕ crossed item then ✓ bold item, mascot |
| Quote card | tilted real card + 2-line caption below |
| How-to | search bar typing, device list, phone recording(s) with caption chunks above |
| CTA | caption, Save + Follow chips, caption, `@researchq.id` tracking + TikTok/YouTube/Instagram chips, mascot n_wink |

## Audio
- References: one dry narration track; no clear SFX found (levels at transitions equal speech fricatives). Do not copy
  their true peak (up to +0.4 dBFS).
- ResearchQ build: the user's VO at -14 LUFS, true peak <= -1 dB. SFX layer from `video/sfx/library` (Pixabay licence),
  cues generated from the spec: whoosh-short (blur cuts, card/phone entry), pop (chips, labels), click-soft (list items),
  typing (search), ping (count-up landing, handle), sparkle (star burst), impact-bass-1 on the hook headline.
  User feedback 18 Des: v4 SFX (12-23 dB under) were too quiet; engine gains now 6-15 dB under the voice, limiter keeps TP <= -1.

## Legacy look v1 (before 18 Des 2026)
Left-aligned paragraph captions above one static card, last line right-aligned, card rises 236 px: replaced by v2.
Use only if the user asks for the old look.
