# Shorts reference style spec ("ref-shorts")

Measured from 7 uploaded reference Shorts (`Reference Shorts Video.zip`, not stored in repo).
Template family A = v3,v4,v5,v6,v7 (light, same creator template). B = v2 (dark promo). C = v1 (carousel).
Measured = from pixels/frames. Est = visual estimate. Unknown = not measured.
Brand identity of the reference creator (name, logo, mascot, watermark text) is NOT copied: use ResearchQ slots.
Palette/font below are the reference's. Swap in ResearchQ tokens when the colour/visual references arrive; keep every
layout/timing/motion value.

## Canvas
- 1080x1920, 30 fps, H.264 ~1.0-1.3 Mbps, AAC 128k. Length 45-105 s (median ~74 s).
- Background solid `#F2F2F2` (measured 242; 244-247 in some videos). No gradient, no vignette.
- Persistent watermark slot: centered, y 1615-1675 (centre 85.8%), x 305-775, bold ~64 px, light grey est `#C8C8C8`, whole video.
- Content zone y 120-1500. Nothing below the watermark.

## Real imagery rule (user requirement)
Product visuals are REAL captures, never drawn/animated illustrations of the product:
- screenshots and screen recordings of the actual tool/site (played inside the card, e.g. a loading UI then the result)
- official brand logos (white circle chips), real photos, real generated video clips (v4), real GitHub star badge / README
- Synthesised only: text, chips, dashed ring, grid, bullets, 3D CTA props (book), mascot (3D render).
Sandbox sources: github.com pages via Playwright, npm `simple-icons` (brand SVG), Pexels/Unsplash (images/videos).
Other sites are blocked: ask user for screenshots/recordings, or `request_credential`/allow host.

## Type
- Neo-grotesk, Inter / SF Pro look (v7). CTA scene of v3 uses Roboto-like. Fonts in kit: Inter, Inter Tight.
- Ink `#262626` (key words), lead words same colour weight 400. Tracking tight (est -2%).
- Lead line ~76 px / 400. Key line ~100 px / 700 (v5 up to ~125 px). Tail line ~76 px / 400.
- Line pitch ~95-100 px. Block x 183-897 (margins 183 = 17%), first lines left-aligned, LAST line right-aligned to x 897.
- Other scenes: centred. CTA: "Comment" 76 px over bold quoted keyword ~130 px, centred at y ~330-550.
- Caption block sits ABOVE the visual (y 170-450), never over it.

## Word reveal
- One word at a time. Each word enters grey (est `#B5B5B5`) and darkens to ink while rising ~8-12 px (est) with slight blur.
- Cadence measured v7 hook: new word every 5 frames (0.167 s) at frames 3, 8, 13, 18. Slower scenes 6-8 frames (0.2-0.27 s).
- Key word of a line is bold and dark, filler words regular. Words are never removed mid-scene; the block grows.

## Scene changes
- HARD CUT. No cross-dissolve. Old scene disappears in one frame, new scene animates in.
- Optional empty-background gap between scenes: measured 1-13 frames (v3 avg 5, v4 3, v5 7, v6 3.7, v7 2). Use 2-5 frames.
- Beats: a new visual/scene every ~2.5-4 s. Entry animations last 0.2-0.9 s (motion events measured per video).
- Hook scene (v7): graphic starts zoomed ~1.4x and eases to 1.0 in ~0.4 s, first word at ~0.1 s, 4 words by 0.6 s,
  dark pill ("GitHub") ramps in over 0.5 s from t=1.1 s, scene ends at 1.63 s with a hard cut.
- Stack scroll: the vertical stack (label, chip, card, caption) scrolls up as lines are added.

## Card (screenshot / recording)
- Width 858 px (x 120-978), desktop recording aspect ~2.07:1 (height ~410). Rounded est 16-20 px, thin white edge.
- Shadow est: offset down-right (+25,+35), blur ~50, black 20-28%. Heavy and soft.
- Entry (measured v7 7.27 s): card top starts +236 px below its rest y (523 -> 287), width constant, no scale.
  Ease-out exponential, remaining distance x0.77 every 2 frames (tau ~0.26 s), settles in ~0.9-1.1 s.
  Samples (top y by 2-frame step): 523,462,421,394,371,353,338,324,314,305,298,294,290,288,287.
- Inside: real screen recording keeps playing while it settles.

## Chips, grid, bullets
- Logo chip: white circle diameter ~212 px, same shadow direction. 5 chips on a dashed circle (radius ~330, centre y ~920).
- Grid behind chips: dashed lines pitch ~96 px with dot at intersections, light grey est `#CFCFCF`, region x 165-915, y 545-1300.
- CTA background: plus-grid 9 cols x 8 rows, pitch ~99 px, very light est `#E0E0E0`, x 144-936, y 563-1357.
- Bullets: black four-point star ~66 px, text ~52 px. Negation lists use a round X icon: "No usage limits / No paywalls".
- List label: "Number 0N" ~52 px, then bold product name, then chip, then thin connector line.

## Story skeleton (all 5 of family A)
1. Hook 0-2 s: one bold claim ("5 free tools on GitHub", "someone just open sourced ...").
2. Value points: ✦ bullets or "No ..." negations, or "Number 01..05" items, one real capture each.
3. CTA last 8-10 s: "Comment 'KEYWORD'" + 3D prop + "I'll send you ...".
4. Closing card: "make sure you Follow X / the system only sends it to FOLLOWERS" + logo.
ResearchQ slot: CTA closing with TikTok, YouTube, Instagram logos (brand rule).

## Audio (measured)
- Integrated -14.0 LUFS (v4/v5 -16). LRA 1.2-4.4 LU (heavily compressed voice). Silence >=0.4 s: 0-1 per video.
- True peak reaches 0 to +0.4 dBFS in v3-v6: do NOT copy, keep <= -1 dBTP.
- Music and SFX: none detected, narration only. See `audio-spec.md`. Narration text unknown (no speech-to-text here).

## Variant B (v2, dark promo) / C (v1 carousel)
- B: bg `#000`/`#080808` alternating with light; amber/gold accent; serif UI headings; stage light cone; count-up numbers
  (6x, 3.1M, 1,341, 100x), gauge, funnel; ~3.4 s per scene; 13 hard-ish cuts in 45 s.
- C: label pill top-left, counter "03/30", coloured progress dots, one repo card centred, sections "01/05"; ~0.23 s card transitions.

## Unknown / not measured
Exact font names, exact blur radii, shadow params, easing of word fades, music, narration text.
"90% similar" is not proven by this spec. Validate: render the same beat list, extract frames at the same timestamps,
compare layout boxes and SSIM against the reference frames, then adjust.
