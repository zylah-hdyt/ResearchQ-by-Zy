# YouTube reference style spec ("ref-yt")

Full per-element detail (30 icons/elements, 28 YT-A transitions, 15 YT-B moves, frame timings): `youtube-motion-catalog.md`.

Measured from 3 uploaded references (`Reference Youtube.zip`, not stored in repo). Duration ignored on purpose (user request).
Measured = pixels/frames. Est = visual estimate. Unknown = not measured. Reference creator branding is NOT copied
(name, logo, watermark text, mascot, the specific products shown): use ResearchQ slots and ResearchQ topics.
Reference palette/fonts are placeholders until the user's colour/visual references arrive; keep layout, motion, timing.
Output target 1920x1080 30 fps. Refs y1,y2 are 1280x640 (2:1 crop), y3 is 1280x720: all values below are % of frame.

## Style YT-A "iso explainer" (y1, y2): calm, clean, one hero object
**Frame**
- Background soft radial: corners ~`#E4E3E8` (228,227,232), centre ~`#F4F3F6` (244,243,246). Never flat white, never dark.
- Caption bottom-centre, 2 lines max: line 1 y 78.9-83.6 %, line 2 y 86.3-90 % of height, cap height ~3.9 % of H.
- Watermark slot: y 93.8-95.8 %, x 45.6-54.4 %, light grey ~`#BFBFBF`, tiny. Slot = YouTube logo + channel name "NotYourLecture" (no ResearchQ handle on YouTube).
- Content sits in the upper 75 %. Left or right anchored composition, hero object on one side, labels on the other.
**Hero object (object constancy)**
- One isometric tile/diamond (~30 deg, 3D render, soft shadow) persists across beats and CHANGES content:
  brand tile -> AI tile -> stacked layers (6 numbered layers 01-06 with grey bars) -> chip. Do not cut to unrelated visuals.
- Surfaces: white glass layers, glossy black tile with white icon, iridescent gradient tile (blue-violet-pink-orange).
- Accent colour: indigo ~`#5D5BE4` (measured centre sample 93,91,228) for key words, icons, chat bubble; warm orange only for one brand word.
**UI parts**
- White rounded cards with soft shadow holding logo + label; logo cards in a row with 11 px grey labels beneath.
- Black pill tags ("Wrapper", "A model = the AI brain"), amber pill ("For rent"), blue chat bubble, check/cross table.
- Leader lines with dot ends from label to layer; dashed dotted connectors for flows; micro-label "LAYER 02" over a bold
  section title top-left (~3.9 % H, 700). Title enters letter-spaced wide then tracks in.
**Captions**
- Whole sentence block per 2.9-3.3 s, word by word: a new word every ~6 frames (0.2 s), ~3.4 words/s.
- Key words bold + dark, filler words regular + mid grey, accent words in indigo/orange. Latest word starts light grey.
- Between sentences the block clears for ~3 frames (0.1 s), then the next sentence starts.
**Motion**
- Scene change = swipe: old elements slide out horizontally with directional motion blur and fade, new elements slide in
  with blur, caption cross-fades. Duration 0.3-0.57 s. Events every ~1.5-3 s (y1). Only 2 hard cuts in 58 s (chapter change).
- y2 is slower: additive build inside one scene (add logo, add line, add card) with 8 build events in 37 s, 0.1-1.3 s each.
- Elements enter with slight scale-up + fade; layers explode apart / stack with ease-out.
**Audio (measured)** -20 LUFS (y1, y2), LRA 1.9-2.4, TP -1.1 / -1.7 dBFS. Quiet: master to -14 LUFS for YouTube.

## Style YT-B "3D promo collage" (y3): loud, dense, many palettes
- Hard cuts ~every 2.6-4 s (18 cut frames in 47 s; runs of 3-4 frames = cut plus whip/flash). A cut is: 3-4 frames of the old
  scene blurred/zoomed, 1 black rim-lit frame, then the new scene already moving (camera pan/dolly with motion blur).
- Scenes = rendered 3D sets: cream/terracotta desk with monitor and clock; deep navy radial; cyan-lavender gradient with
  grid crosshairs; pale blue grid. Each scene own palette, same caption style.
- Real screen recording plays inside the 3D monitor mockup (real UI visible, cursor moving). Poster triptych (3 portrait
  cards, centre larger, editorial collage with 3D props and serif/condensed headlines) with social logos flying in.
- Glossy navy rounded tiles with caps text ("NO COMPLICATED SOFTWARE"), glass icon chips with labels (STYLE, WORLD, SCRIPT,
  VISUAL SYSTEM), connector lines to a timer badge ("1h"), kinetic caps title ("THE HARD WAY").
- Captions: bottom-centre y 90.8-93.2 % of H, cap height ~2.6 % H, 2-4 word chunks, yellow ~`#F8E354` (248,227,84), heavy
  slab/rounded serif with black outline and shadow. Different from YT-A: no grey tiers.
- Audio -16.5 LUFS, LRA 2.7, TP -1.0 dBFS.

## Real-image note
YT-A is designed 3D/isometric graphics plus official logos (no screenshots). YT-B mixes 3D sets with real screen recordings.
The user's "real images, not animated frames" requirement was stated for Shorts: confirm with the user whether it also applies here.

## Unknown / not measured
Exact fonts (caption looks Inter/SF-like, YT-B slab unknown), shadow/blur params, easing curves, narration text, 3D engine. Music/SFX: none detected (see `audio-spec.md`).
Validate similarity by rendering the same beats and comparing frames at equal timestamps (layout boxes + SSIM); do not claim a percentage unmeasured.
