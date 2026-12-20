<!-- Snapshot of video/references/reverse-engineering-3-refs.md (synced by scripts/package.sh). Edit the original, not this copy. -->
# Reverse engineering: 3 reference videos (protocol A–K)

Status: ANALYSIS ONLY. No video is built from this. Waiting for the user's audit.
Videos are local only (Instagram downloads, not in the repo, never committed). Creator branding is not reused.
First-pass numbers live in `reference-intelligence-3.md`; this file is the deep protocol and supersedes it where they differ.

Evidence tags used on every claim:
- **[M]** measured by a script on the file (frame diff, optical flow, audio FFT, Whisper, pixel stats). Numbers are exact for this file.
- **[O]** observed by eye on extracted frames (filmstrips every 1/3 s, 1 fps contact sheets). True for the frames I saw, not for frames between them.
- **[E]** estimated: an inference from [M]/[O] about how it was made or what the intent was. Can be wrong.
- **[?]** cannot be verified from a 1276x718 re-encoded Instagram download. Listed, not guessed.

Hard limits that apply to everything below:
1. Files are 1276x718 re-encodes at 0.51–0.70 Mbps. Fine detail, grain, exact blur radii and exact font are lost.
2. V1 is 18 fps, V2/V3 30 fps. V1 frame timing is quantised to 55.6 ms.
3. I analysed audio as numbers and spectrograms. **I did not hear it.** "Whoosh", "click" below are spectral classes (hi-band vs low-band transients), not heard sounds.
4. Voice-over is continuous in all three, so it masks quiet SFX. SFX counts below are lower bounds.
5. Source tools (After Effects, Remotion, Blink, a screen recorder) are not stated in any file. All "how it was made" lines are [E].

Videos:
- **V1** "This motion graphic took only one prompt" (Claude Motion x video-editor tool, 31.6 s, 18 fps)
- **V2** "Your AI doesn't just think anymore" (editor with MCP/agent connect, 34.6 s, 30 fps)
- **V3** "Your idea doesn't need a dev team anymore" (AI website builder, 26.4 s, 30 fps)

---

## A. Individual reference analysis

### V1 (31.6 s, 18 fps, 16 hard cuts)
- Format: tutorial-promo, one idea (one prompt makes an editable motion graphic), VO in English from 0.0 s, no pause before the hook [M: first word @0.0].
- Structure [O/M]: hook line (0–4.4) → pain "Tired of AI videos you have to regenerate" (4.5–8.8) → how (typed prompt in Claude, 9–15) → result in an editor (15–26) → "You fine-tune" + phone mockup (26–30) → CTA hold "I'll send you the connector" (30–31.6, ~3.1 s hold).
- Language: kinetic text carries the narration word by word; UI recordings carry the proof. No separate caption bar [M: Whisper word times match on-screen words, e.g. "Tired"@4.46].
- Cut stats [M]: 16 hard cuts (30.3/min), shots mean 1.86 / median 1.72 / min 0.89 / max 3.15 s. 7 "big" cuts (change ≥ 60).
- Look [M]: avg luma 124.7 (mixes a light grey ~#DDDADE 39% and near-black ~#1D1A1E+#09070B 47% of pixels). Palette is binary: light grey or black, with small chart accents (magenta #E33190, blue #16A1EC).

### V2 (34.6 s, 30 fps, 16 hard cuts)
- Format: announcement-promo, connect-an-agent-to-an-editor. VO from 0.0 s.
- Structure [O/M]: hook (0–3.4) → "Ever wished…" setup + monitor/desk scene (3.5–8) → connection UI with named cursors (8–13) → timeline editing with named cursors (14–23) → Mac dock (23–24.5) → value line (24.8–31) → CTA "Comment INVIDEO" (30.3–32) → end card (32–34.6).
- Cut stats [M]: 16 cuts (27.7/min), shots mean 2.04 / median 1.50 / min 0.07 / max 6.60 s. The 0.07 s "shot" is a 2-frame flash (18.400 and 18.467), see F. Hardest cut 229.5 @7.8 (white UI → black).
- Look [M]: luma 210.5 (very bright), saturation 0.114, palette #FBFBFB 45% + #E0D9E1 25% = 70% near-white; accents coral #F45F49, pink #DC9C94, blue #4D90DC; one dark-olive wallpaper shot #4E663A (Mac dock) and one black shot.

### V3 (26.4 s, 30 fps, 14 hard cuts)
- Format: product-promo, idea → app without developers. VO from 0.0 s.
- Structure [O/M]: orb → chat prompt (0–3.7) → floating website mockup (3.73–7) → prompt box + UI cards assemble into a dashboard (7–12.3) → warm photo + "Core Systems" 3D panel (12.3–16.27) → black code scene (16.27–20.6) → warm photo + "Make Ideas Real." (20.6–22) → light bg, Publish button, "Build it with blink." (22–26.4).
- Cut stats [M]: 14 cuts (31.8/min), shots mean 1.76 / median 1.33 / min 0.10 / max 4.64 s. Only 4 big cuts. Two final shots 4.33 s and 4.64 s are CTA holds.
- Look [M]: luma 166.6, palette #EAE8EB 56% light grey, #191417 20% near-black, warm photos #855A3A / #503728 / #DA9145, cool accent #709CCB.

---

## B. Timestamp-based breakdown

Times are seconds in each file. Source of each line: cut times [M], content [O].

### V1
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

### V2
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

### V3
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

## C. Typography & layout system

All [O] unless marked. Font family cannot be identified from 1276 px recompressed frames [?]; all three look like a neutral geometric/grotesque sans (Inter / SF-like) [E].

| rule | V1 | V2 | V3 |
|---|---|---|---|
| Text role | big kinetic headline + small UI text | big kinetic headline, inline icons, UI text | small UI text, short overlay titles |
| Hero text size at largest | ~72% of frame height ("Tired" after cut) [M, bbox contaminated by collage] | first frame element spans 88% of height [M] | not large; titles ≤ ~10% height |
| Hero text size at rest | ~24% height after pull-out [M, same caveat] | ~40% height ("Your AI…") [M] | ~4–8% height |
| Weight | semi-bold/bold | bold | medium/semi-bold |
| Case | sentence case | sentence case | sentence case; one highlighted word |
| Alignment | centre | centre | centre / left inside panels |
| Colour | near-black on light grey; white on black | near-black on white | near-black on light grey; white on black panels |
| Emphasis technique | word replaced by an icon; scale contrast; colour chips in charts | glyph replaced by an icon (o, i); inline logos; coloured pills | one word with a yellow highlight bar |
| Caption bar | none | none | none |
| Margins | content centred, ≥ 10% side margins on text lines | same | UI cards float with ≥ 5% margin |

Layout facts:
- Everything is centred on a single vertical axis; the optical centre is about 45–50% of frame height [O].
- Text is the narration. Words appear in sync with the VO [M: Whisper times vs on-screen words match within ~0.2 s].
- Lines are short: 1–4 words per beat, a full sentence only when it is the CTA or the pain line (small size).
- Icons substitute letters or words (V1 "motion" → file icon; V2 "o"/"i" → icons; V2 "[avatar] and [logo][logo]") [O]. This is the strongest typographic signature shared by V1 and V2.
- UI is shown as real-looking product UI, cropped tight; cursors are visible and animated (V1, V2, V3 all use a cursor click as an event).
- Hierarchy: one thing is large at a time. Never two competing headlines.

How to rebuild [E]: DOM/SVG text per word with transform-origin at the word centre; swap a word for an inline SVG icon of the same cap height; measure target sizes as % of frame height and keep them in a table (see J).

---

## D. Motion graphics & animation system

### D1 Measured motion energy [M]
Frame-difference mean (0–255 scale, 90x160 grayscale): V1 and V2 and V3 are all high. Frames with change > 0.5: see `reference-intelligence-3.md`. The key point for the standard: **a new motion event every ~0.5–1 s** in all three. Promo v3 (ours) was 0.62 → 1.19 after fixes vs the New_Style reference 1.65 (earlier audit).

### D2 Element behaviour catalogue
| # | behaviour | where | how it was likely made [E] | duration / easing |
|---|---|---|---|---|
| D1 | Scale pull-out: huge blurred word shrinks to its resting size while new elements pop in around it | V1 4.56–5.2, V2 0.33–1.1 | one text layer with scale keyframes 3–5x → 1x and gaussian blur 40 px → 0; siblings staggered in on top | [M] V2 width growth 8 frames; ~0.3–0.6 s total [O]; ease-out (power3–4) [M: 451→923→1031→1088… decelerating] |
| D2 | Icon-for-glyph swap | V1 0–1.0, V2 0.3–2.0 | text split per character; one character span replaced by an SVG at the same baseline; cursor sprite moves, click scales to 0.9 → 1 | click 3–4 frames [E] |
| D3 | Typewriter with live caret and horizontal camera tracking | V1 12.9–13.9, V3 16.3–19 | per-character reveal; container translateX so caret stays centred; scale grows as text grows | ~0.05 s/char [E] |
| D4 | Glyph scramble type-on | V2 2.6–3.35, V2 24.8–26.7 | each new char cycles through 3–6 random glyphs for 2–4 frames before settling | ≈ 0.1 s per char [E] |
| D5 | Cards fly in and assemble (accelerating) | V3 7.0–11.1 | staggered cards, each with translate + scale + rotate from off-frame to grid; stagger delay shrinks over the sequence (accelerating build) | each card ~0.35–0.5 s [E], stagger 0.4 s → 0.1 s [O] |
| D6 | 3D tilted panel that grows | V3 13–15.2 | CSS/AE 3D: rotateY ≈ −12…−18°, perspective ≈ 1000–1500 px; scale 0.9 → 1.15 [E]; rows reveal one by one with coloured icons | ~2 s [O] |
| D7 | Named cursors dragging clips / clicking buttons | V2 8–23, V1, V3 | cursor sprite along a bezier path, label pill follows; click = scale + ripple | each drag 0.5–1.0 s [E] |
| D8 | Button press feedback | V3 22–23, V2 8–11, V1 14 | colour change + scale 0.96 for 2–3 frames, label morphs after | 3 frames [O] |
| D9 | Progressive blur of a background tile wall | V2 32–34.6 | stacked layers with increasing blur; logo on top | ~1.5 s [O] |
| D10 | Orb → dot morph | V3 0–1.5 | blurred gradient circle, blur 40 → 0, shrink to a dot, colour shift teal → yellow | ~1.5 s [O] |
| D11 | Starburst with letter-by-letter reveal and ghost letter | V1 26–29 | 12–16 radial rays rotating slowly; text letters each with fade+scale and a ghost trail | letters ~0.04 s apart [E] |
| D12 | Phone mockup rising from bottom | V1 28.4 | translateY 120% → 0 with ease-out and slight overshoot [?] | ~0.5 s [E] |
| D13 | Pixel-mosaic reveal | V1 1.333 | 3 frames of block-quantised image (mosaic filter) then real image | 3 frames [M: cuts json "frames: 3"] |
| D14 | Spinner hold | V2 ~12 | small loader icon, ~0.97 s hold, no other motion | [O] |

### D3 Rhythm [M]
- Hard cuts about every 1.5–2 s (27–32/min). Between cuts, something moves nearly every second.
- Holds: a CTA hold of 3–4.6 s at the end of each video is the longest static moment (V1 3.15 s, V3 4.33 + 4.64 s, V2 end card 2.6 s).
- Easing: nearly all observed motion decelerates (fast start, slow settle). Linear motion appears only for background drift [E].
- Acceleration: build sequences (V3 cards) speed up as they go [O].

Rules distilled (full list in J): one hero object per beat; every beat has an entrance and an exit by cut, not by dissolve; text and icon never move in the same direction as the camera unless intended.

---

## E. Camera & cinematography system

Important: these videos are screen/UI motion graphics. "Camera" = a virtual camera on a flat 2D/2.5D scene (scale + translate + small rotate), plus 3D tilt on panels. The only real photography is two stock photos in V3 (man/woman at laptop, warm, shallow DoF) [O].

Method: LK optical flow + affine fit per shot (`cam.py`), saved in scratchpad `ref3/out/cam{1,2,3}.json`. **It tracks the dominant plane, so it cannot separate virtual camera from element animation. Treat as low confidence.** Plausible moves only:

| t | what [M/E] | tag |
|---|---|---|
| V3 3.73–5.3 | push-in ≈ x1.12 on the website mockup | M, plausible |
| V3 8.17–9.2 | push ≈ x1.26 with roll ≈ −5° | M, plausible |
| V3 12.3–15 | push-ins x1.10 then x1.22 with pan left (panel 3D tilt) | M, plausible |
| V1 9–12.3 | push into the menu on a desktop crop | O |
| V1 12.9–13.9 | caret-follow horizontal pan + zoom | O |
| V1 19–25 | push into the program monitor | O |
| V2 4.0–6.1 | slow push-in on the monitor | O |
| V2 shots with x0.4–0.6 "zooms" | not camera, element scale (D1) | M, discarded |

Framing facts [O]:
- Subjects centred; UI crops are tight (UI fills 60–90% of frame width).
- Light direction in the two photos: warm lamp from screen-left, orange practical, dark surround (V3 12.3, 20.6) [O]. Grade is warm/teal-orange [E].
- No handheld shake, no rack focus except the blur-based reveals. No dolly in the photo shots beyond a slow push (< 6% over a shot) [E, shot only partly visible].
- Rule: a UI/screen shot almost always has a slow push-in (≈ 8–25% scale over its duration). Static shots exist only for end-card/CTA holds.

Reconstruct [E]: scene is a flat DOM; a wrapper `transform: translate(x,y) scale(s) rotate(r)`; keyframes per shot, ease-in-out for pushes, ease-out for reveals; 3D panels use `perspective` on the parent and `rotateY` on the child.

---

## F. Transition engineering

All timings from `hyperframes measure cuts` and my frame-difference [M].

| type | where | evidence | how reproduced [E] |
|---|---|---|---|
| Hard cut, no effect | most of the 46 cuts; V2 7.8 (229.5), V1 4.556 (182.7), V1 2.5 (125.6), V1 12.611 (196.5), V3 12.3 (108) | frame t-1 → t full change, no intermediate frames | simple concatenation; cut position vs the VO is NOT consistent (see timing note) |
| Cut after a scale/blur build-up | V1 4.556, V2 0.33 | huge blurred element on the last frame before cut | last frame of the outgoing shot has the hero scaled 3–5x and blurred; incoming shot starts at final size |
| Mosaic reveal (3 frames) | V1 1.333 | cuts json `frames: 3` | block-quantise pass, 3 frames |
| 2-frame flash cut | V2 18.400 / 18.467 | min shot 0.07 s | two single-frame shots between segments |
| Gradient wipe | V2 3.5–4.25 | purple/pink gradient sweeping across | a gradient-coloured plane moves over the frame, content swaps under it |
| Slide-in panel from the side | V2 ~6–7 | black panel enters from the left | translateX −100% → 0, ease-out |
| Element-led transition (the UI object becomes the next scene) | V3 5.3, V3 22.0 (button), V1 14.07 | the same element persists across the cut | match-cut: element at the same screen position and size before/after |
| Fade/dissolve | none observed | no intermediate blends in cuts data | n/a |
| Whip pan | none observed | no motion-blur frames at cut boundaries | n/a |

Timing: transition length = 0–3 frames [M]. CORRECTION (measured later, `scripts/analyze_media.py` + Whisper `en`): cuts are NOT reliably on phrase boundaries. Share of cuts within ±100 ms of a word start: V1 50 % (chance 47 %), V2 86 % (chance 53 %), V3 54 % (chance 54 %); cuts that fall inside a spoken word: V1 14 of 22, V2 7 of 14, V3 8 of 13. Only V2 is above chance. Whisper timing is ±0.2 s, so this is a weak test, but there is no evidence for word-synchronised cutting. An earlier version of this file said ±3 frames of a phrase boundary; that was an unmeasured guess and is withdrawn. The outgoing shot's last frame is usually a settled animation [O]. This is a **cut-driven** language, not the soft/whip language of the New_Style reference we used for promo v3. Do not mix the two.

---

## G. Sound design & audio engineering

### G1 Measured [M]
| | V1 | V2 | V3 |
|---|---|---|---|
| Integrated loudness | −14.2 LUFS | −14.3 | −14.2 |
| Loudness range | 1.8 LU | 2.2 LU | 3.9 LU |
| Level p5 / p50 (dBFS) | −22.4 / −15.3 | −25.8 / −16.0 | −34.9 / −15.2 |
| Strong audio onsets (all, flux) | 46 | 43 | 36 |
| Onsets ≥ 0.12 s from any VO word start ("non-VO") | 13 | 9 | 10 |
| Non-VO onsets per second | 0.41 | 0.26 | 0.42 (re-measured with scripts/analyze_media.py; first pass 0.38) |
| Non-VO onsets that are high-band (hi-band energy > 25%) | 9 | 9 | 7 |
| Non-VO onsets low-heavy (low-band > 35%) | 0 | 0 | 2 (12.37, 13.38) |
| Mean spectral centroid of non-VO onsets | 3.4 kHz | 4.5 kHz | 2.9 kHz |
| Non-VO onsets within 0.25 s of any visual event | 12 of 13 | 4 of 9 | 6 of 10 |
| Median lag audio vs visual event | −32 ms | −124 ms | −30 ms (first pass; `analyze_media.py` re-measure: −65 / −89 / −30 ms) |
| Hard cuts with an onset within ±0.25 s | 0 of 16 | 0 of 16 | 3 of 14 (lags +180, −52, −25 ms) |

Reading [E]:
- SFX are **sparse and mostly light** (≈ one every 2.5–4 s), hi-band (clicks, ticks, sparkle). Hard cuts are mostly **silent**: the cut itself carries the energy, the VO continues across it.
- Negative lag (audio slightly before the visual) of 25–125 ms matches normal practice of placing a cue a frame or three ahead [E].
- Only V3 has low-band hits, at 12.37 and 13.38 (the cut to the warm photo + panel tilt): the single place where a thud/whoosh-like cue is measurable.
- Caveat [M/?]: my onset detector fires inside speech; I excluded onsets within 0.12 s of a word start, so cues that overlap a word are hidden. Real SFX count is higher.

### G2 Listed non-VO onsets (t, lag to nearest visual, type) [M]
- V1: 2.08, 2.86, 3.20, 6.62, 10.04, 12.57, 13.49, 14.58, 15.13, 21.30, 21.95, 22.43, 26.88. Majority hi-band (0.46–0.70 hi share), consistent with UI clicks/typing ticks at the typewriter (12.9–13.9) and button click (14.07) [E].
- V2: 0.64, 4.31, 4.54, 4.81, 6.44, 8.93, 29.23, 30.98, 32.87. The 4.3–4.8 cluster sits in the monitor push-in and panel entry; 32.87 in the end card (hi 0.78) [E].
- V3: 3.91, 7.63, 8.12, 12.37, 13.38, 14.15, 14.28, 21.00, 21.35, 22.66. 12.37/13.38 low-heavy at the photo cut and panel tilt; 22.66 hi-band at the Publish click [E].

### G3 Bed
- Level p5 of −22…−35 dBFS means silences between words exist in the VO. A continuous low-frequency bed is visible in the spectrograms (`sp1–3.png`) [O]. Whether it is music or room tone is [?]. I cannot tell its genre or whether it ducks; sidechain ducking against the VO is a standard choice [E].
- All three finish at −14 LUFS: matches the platform loudness target. Our standard master is also −14 LUFS, TP ≤ −1 dB.

### G4 How to reconstruct [E]
VO at the front; a bed 14–20 dB under; ≈ 10 cues in 30 s, hi-band clicks on UI actions, one low whoosh/thud on the biggest scene change; place each cue 25–125 ms before the visual event.

---

## H. Color & visual treatment

Measured [M] with k-means (7 clusters) over mid-shot frames; corner pixels per shot as the background.

| | V1 | V2 | V3 |
|---|---|---|---|
| Dominant light bg | #DDDADE (39%), corners #E7E3E8, #DFDCE0, #D2CECE | #FBFBFB (45%), #E0D9E1 (25%), corners #FFFFFF, #E6E3E7 | #EAE8EB (56%), corners #E7E4EA, #EFEDEE |
| Dominant dark | #1D1A1E (30%), #09070B (17%) | #0F100F (6%) | #191417 (20%) |
| Accents | #E33190 magenta, #16A1EC blue (chart colours) | #F45F49 coral, #DC9C94 pink, #4D90DC blue, #4E663A olive (wallpaper) | #709CCB blue, #DA9145 amber, #855A3A / #503728 brown (photos) |
| Luma / saturation / warmth | 124.7 / 0.125 / 0.6 | 210.5 / 0.114 / 4.5 | 166.6 / 0.136 / 1.4 |
| Contrast (std) | 44 | 44.2 | 35.4 |

Observations [O]:
- Backgrounds are **slightly cool/lavender-tinted greys** (R,B a few points above G: #E7E3E8, #EFEDEE), not neutral white. Same hint in all three [M].
- Dark scenes are near-black with a slight magenta/violet cast (#1D1A1E, #191417).
- Colour is spent on UI chips and one hero accent per scene; text is near-black or white.
- Photo scenes (V3) use a warm orange practical against a dark room: deliberate contrast against the cool-grey graphics [E].
- Texture: no visible grain, no vignette [O/M]. Edge sharpness (edge p99 62 / 54 / 58; Laplacian variance 180 / 214 / 221) is normal for flat UI; none of it is grain-based sharpness.
- Light/dark alternation inside one video (V1, V3) is used as a pace device: a dark shot after a light shot reads as a cut even when the content is similar [E].

---

## I. Cross-reference comparison

### I1 Shared across all three [M unless marked]
- Hard-cut grammar, 27–32 cuts/min; median shot 1.3–1.7 s.
- English VO from 0.0 s; the hook is spoken before anything else loads.
- On-screen text is kinetic and mirrors the VO word by word; no caption bar.
- Light lavender-grey bg + near-black; one accent family per scene.
- Final CTA holds 3–4.6 s with a small line "Comment X / I'll send you the link".
- UI is shown with named, animated cursors and a visible click.
- Loudness −14 LUFS, LRA 1.8–3.9.
- SFX sparse (0.26–0.41/s non-VO onsets), cuts mostly silent.

### I2 Where they differ
| axis | V1 | V2 | V3 |
|---|---|---|---|
| Frame rate | 18 fps (timing quantised) | 30 | 30 |
| Brightness | dark-heavy (luma 125) | very bright (211) | mid (167) |
| Signature move | scale pull-out + typewriter-follow | glyph/icon swap + scramble | accelerating card build + 3D panel |
| Real photography | none | one wallpaper | two warm stock photos |
| Longest shot | 3.15 s | 6.60 s (push-in monitor) | 4.64 s (CTA) |
| Colour | cool accents | coral/pink | blue + warm amber |

### I3 Weight of evidence
Shared items (I1) are measured on 3 of 3 videos and form the **standard**. Differences (I2) are style choices and become options, not rules.

### I4 Compared with our production [M]
| | ours: yt1 (40 s clip at 5:00) | ours: promo v3 | references |
|---|---|---|---|
| Hard cuts/min | 10.5 | 2 (whip transitions) | 27–32 |
| Mean shot | 5.0 s | ~7 s | 1.8–2.0 s |
| Edge p99 | 67 | 105.7 | 54–62 |
| Resolution / bitrate | 1920x1080, 2.84 Mbps (0.046 b/px/frame) | 1080x1920 | 1276x718, 0.51–0.70 Mbps (0.019–0.035) |
| Post filter | tmix 3-frame blend + noise + vignette | none | none visible |
- Pixel sharpness is **not lower** than the references. The "kurang tajam" feeling is likely perceptual: fewer cuts, longer shots, tmix blur on moving content, vignette and grain over flat UI [E]. The `tmix` A/B on yt1 is **not run yet** [?].
- Promo v3 follows the New_Style reference (soft whips) which is a different language from these three (hard cuts). Both are valid; not mixable inside one video.

---

## J. Consolidated visual language specification (proposal for the standard)

Everything here is derived from I1 (3 of 3). Values are targets, with the tag for how sure I am.

### J1 Pace
- Hard cuts: 24–32 per minute for Shorts/promos; for a long YT explainer 12–20 per minute (shots 3–5 s) with a new motion event every ≤ 1 s [E: scaled down from measured, not measured on long form].
- Shot length: median 1.3–1.8 s (Shorts), max 6 s except the CTA hold.
- CTA hold: 3–4.5 s with one small line.
- First word at 0.0–0.3 s.

### J2 Type
- One hero line at a time, 1–4 words, 24–88% of frame height at entry (via scale pull-out), resting 10–25%.
- Weight bold/semi-bold, sentence case, near-black on light, white on dark, single highlight chip for one keyword.
- Icon-for-glyph swap at least once per 30 s.
- No caption bar: kinetic text is the caption (for YT long form, keep an accessible burned or sidecar caption; the user earlier asked to remove burn-in subs on yt1, follow that).

### J3 Motion
- Entrance: ease-out power3–4, 0.25–0.6 s. Exit: cut, not fade.
- Build sequences accelerate: stagger 0.4 s → 0.1 s.
- Every UI beat has a cursor, a click, a press state (3 frames).
- Text type-on 0.05 s/char; scramble 2–4 frames per char.
- Backgrounds: lavender-grey #E7E3E8…#EFEDEE or near-black #191417…#1D1A1E, no texture.

### J4 Camera
- UI shots: push-in 8–25% over the shot, ease-in-out, or caret-follow pan. Static only on holds.
- 3D panels: perspective 1000–1500 px, rotateY 12–18°.
- Photos: warm practical, slow push < 6%.

### J5 Transitions
- Default hard cut. Placement relative to the VO is a free choice (refs: chance level in 2 of 3); our planner prefers a word start so a cut never slices a word [convention, not a reference property].
- Allowed specials, at most one per 10 s: scale/blur build-up → cut, 3-frame mosaic, 2-frame flash, gradient wipe, side panel slide, match-cut on a persistent element.
- No dissolves. No whip pans in this language.

### J6 Sound
- VO at front, −14 LUFS master, TP ≤ −1 dB, LRA ≤ 4.
- Bed 14–20 dB below VO, sidechain-ducked.
- ≈ 0.3–0.4 non-VO cues/s: hi-band clicks on UI actions, ticks on typewriter, one low whoosh/thud on the strongest scene change; cuts mostly silent.
- Each cue 25–125 ms before the visual.

### J7 Colour
- One accent family per scene; text near-black/white; cool lavender-grey base; warm photos as contrast.

### J8 Production rules (user requirements, not from references)
- No same footage reused in videos over 5 min (source IDs tracked per clip).
- No reference-creator branding; watermark: YouTube = YT logo + NotYourLecture; Shorts/TikTok = @researchq.id.
- Never publish.

---

## K. Technical implementation recommendations

Not implemented. Options for the user to choose from after the audit.

1. **Engine**: keep one deterministic renderer: `render(t)` per frame at 30 fps. Candidates: HyperFrames (HTML/CSS/GSAP, installed), Remotion (React, installed), or the existing `video/engine/clean`. The references' tricks (per-word text, icon swap, scramble, cursor paths, 3D CSS panels, blur-to-sharp) are all DOM/CSS/SVG work; all three engines can do them. Recommendation: extend `video/engine/clean` first (already has head/letters/cam/whip) with the missing primitives (below), because it already ships a mixing and loudness pipeline. Switch to HyperFrames only if timeline authoring becomes the bottleneck [E].
2. **Missing primitives to add** (from D2): icon-for-glyph swap, glyph scramble, caret-follow camera, accelerating stagger builds, named cursor with click ripple, mosaic 3-frame reveal, 2-frame flash, side-panel slide, 3D tilt panel, progressive blur wall.
3. **Cuts as a first-class event list** in `spec.js` (`cut:[t,...]` generated from VO word times) so cuts can be planned from the VO (preferring word starts; convention, see the timing correction in F).
4. **SFX planner**: from the event list emit cues by class (click, tick, whoosh, thud) at `t − 40 ms`, density cap 0.4/s, cuts silent unless "big" (change ≥ 100); sidechain a bed.
5. **Standard checker** (`video/tools/check_standard.py`): reads the render + spec and reports cuts/min, shot median/max, motion-event gap, non-VO cue density, loudness, TP, reused source IDs (> 5 min), and fails on violations.
6. **Sharpness**: run the `tmix` A/B on yt1; if it confirms, drop tmix/grain/vignette for UI-heavy scenes and keep them only for footage; encode at 1080p with CRF 16–18, `-preset slow`, `yuv420p`, `-tune animation` is not recommended for mixed footage [E].
7. **Measuring loop**: run the same scripts (`diff.py`, `aud.py`, `sharp.py`, `cam.py`, `corr.py`) on our renders and compare to I1 bands. They live in the session scratchpad now; they should be moved to `video/tools/analysis/` if the user approves the standard.
8. Time source: `vo.py` spans for our own VO; Whisper only as a check. Whisper must be given the right language (`en`/`id`); I found a default of `id` in `whisper_words.py` that silently garbled English audio, so this analysis passed `en` explicitly.

---

## L. Self-evaluation of completeness

Covered well:
- Cut timings, shot statistics, loudness, onset density, sharpness, palette: measured on all 3 files. [M]
- Structure, text behaviour, element animation catalogue, transition types: observed on 1/3 s filmstrips. [O]
- Cross-reference and a proposed standard with numbers. [E from M]

Weak or missing (be sceptical here):
1. **Easing and duration** are measured only for one element (V2 0.00–0.30 s width growth) and eyeballed elsewhere. `hyperframes measure curve` (GSAP ease fit) was **not** run. Most durations in D2 are [E] with ±30–50% uncertainty.
2. **Camera moves**: the optical-flow estimate cannot separate camera from element animation. Only moves I could see on frames are listed; no numeric camera path is trustworthy. V2's x0.4–0.6 "zooms" were rejected.
3. **Sound**: no listening. SFX classes are spectral guesses. Music vs room tone is unknown. SFX hidden under the VO are not counted. V2's A/V match rate (4 of 9 within 0.25 s) is weak, so my visual-event list or detector missed events.
4. **Typography**: no font identification. Sizes are bbox measures on a binarised frame; some are contaminated by neighbouring elements (flagged).
5. **Colour grade**: no LUT or curve analysis, only k-means and corner pixels. The "lavender tint" is measured but small (±5 levels) and could be a re-encode artifact [?].
6. **Frames between my 1/3 s samples** (about 8 frames each) were not viewed; short effects (e.g. 2–4 frame press states) are inferred from cut data, not seen.
7. V1 being 18 fps means its motion timing cannot be matched to a 30 fps build one-to-one.
8. Three videos is a small sample: "standard" values are the overlap of three, not a population.
9. Long-form numbers in J1 are extrapolated from short promos [E].
10. **Not checked**: win3-style filmstrips for V3 beyond what I viewed; whether any "hard cut" is actually a masked match-cut; thumbnails; any text I misread at small size.

Confidence: high for pace/loudness/palette; medium for transition and motion vocabulary; low for easing numbers, camera paths, sound design intent.
