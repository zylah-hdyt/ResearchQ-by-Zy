# V4: "I'm not real" (flow UI, vertical, user's NEW STYLE, 2026-12-26)

The user sent this with "pelajari ini secara detail. ini style baru". Format: vertical product promo; one idea: Claude can edit video if you give it the editor's rules. File: 720x1280, 30 fps, 40.6 s, 2.05 Mbps, English voice. The file is local only and is not in the repo. Tags: [M] measured, [O] observed, [E] estimate, [?] unverifiable. Transition times read from 15 fps strips (+-0.07 s). Audio was measured, never listened to.

**This is a different language from V1-V3.** V1-V3 cut hard between scenes. V4 hides the seam: something on screen turns into the next scene. Profile `short_flow` in `../dna.json`. Never mix the two in one video.

## Arc
| t | beat | voice |
|---|---|---|
| 0-3.5 | shock claim | "I'm not real and no editor touched this video." |
| 3.5-8.8 | list of proof, one scene per item | "Claude did all of it. My face, my voice, every cut, every graphic." |
| 8.8-14.2 | viewer tries it, fails | "Now you try. Ask Claude for a video. You'll get a slideshow. It's not lazy." |
| 14.2-17.7 | why | "Nobody ever showed it what good looks like. So I did." |
| 17.7-21.2 | the product as a number | "Four years of editing written into 11 files." |
| 21.2-25.9 | three question/answer proofs | "This ad? Claude. This talking head? Claude. This animation? Claude." |
| 25.9-30.2 | how to use, 2 steps | "Drop in the folder. Say what you want. And it edits like it's done this for years." |
| 30.2-31.9 | name | |
| 31.9-34.9 | CTA acted out on screen | "Comment STUDIO and I'll send you the link." |
| 34.9-36.6 | callback to the first line | "Still not real, by the way." |
| 36.6-40.6 | frozen frame dimmed, handle | |

## Measured
| metric | value |
|---|---|
| scene changes [M] | 19 (28.1/min): 9 detected as hard, 10 as soft. On the strips almost none is a plain cut |
| shot median / max / min [M] | 1.8 / 3.97 (end card) / 0.93 s |
| motion events [M] | 57 (1.4/s), 1 s coverage 0.78, longest gap 3.97 s (end card) |
| sharpness [M] | edge p99 67 |
| loudness [M] | -13.7 LUFS, LRA 2.3, true peak +0.2 (not a target, we use <= -1), first audible 0.0 s |
| non-voice cues [M, lower bound] | 0.22/s, high-band share 0.67 |
| level between words [M] | about -11 to -14 dBFS in most gaps before 20 s, about -20 to -23 in most gaps after 21 s; end card -8.5. Voice passages -12.5 |
| palette [M] | #1F222F, #EDEFF6, #4A70B2, #6C9FEC, #D3E0F8, #ADBFD8, #FBFAFB; button blue #0D6DFE. Only warm accents: the Claude tile and the brown chair |

## The transitions (the heart of the style)
| what happens | at | length [M] |
|---|---|---|
| whole scene shrinks and becomes the preview inside an app window | 1.4 | 0.5 s |
| camera flies into one card, whose thumbnail already plays the next scene | 4.7 | 0.45 s |
| sideways push with directional blur | 5.75 | 0.3 s |
| next scene arrives as vertical strips from above and below, then locks | 6.7 | 0.65 s |
| the caption pill itself grows into the next full-screen card | 7.65 | 0.35 s |
| rounded sheet slides up, old scene scales back behind it | 8.75 | 0.4 s |
| blurred-edge circle opens from the button that was just clicked | 11.7, 34.9 | 0.4 s |
| vertical push with blur | 14.1, 24.1 | 0.4 s |
| scene shrinks into a card that takes its place in the next layout | 17.7, 30.2 | 0.35 s |
| items get sucked into a folder, white circle opens from the folder | 20.7-21.3 | 0.6 s |
| camera flies into a phone screen that already plays the next scene | 22.35 | 0.45 s |
| content scrolls inside a window that stays put | 27.95 | 0.35 s |
| wallpaper goes from light to dark, rising from the bottom | 31.95 | 0.3 s |

Rules behind them [O]:
1. The next scene is already visible (small, inside something) before the move starts.
2. The move starts where the viewer looks: the click, the named card, the folder.
3. The new caption's first word appears during the move, so the voice never waits.
4. 0.3-0.65 s, fast in the middle, soft landing. No plain dissolve anywhere.

## Text
- Bold sans, sentence case, tight tracking, black on light and white on blue/dark; font identity [?].
- Word by word on the voice. Measured on "Ask Claude for a video.": a word rises about 12 px (at 720 wide) and goes from faint to full in about 0.25 s, ease-out: remaining distance per frame 12, 8, 4, 3, 2, 1, 1, 0. Colour is full after about 0.17 s [M].
- The caption line is laid out in full from the start: words never shift when the next one comes in [M].
- Each word starts within about 0.07 s of the spoken word [M, one line; Whisper times].
- One short line, never a box, sits next to the picture (above or below), not at one fixed height.
- Key words sit in a glass pill under the picture ("My face."), or as a headline typed with a caret whose newest letters are blue (first and callback line only).
- Large words appear once only (28.7-30), behind the presenter.

## Picture vocabulary
- **Backgrounds, three only:** pale blue-white with thin concentric circles; blue wave shapes; the same waves in near-black. The Claude screen is the one warm exception. They rotate, so no background stays longer than about two scenes in a row.
- **One object per scene**, centred, large soft shadow, wide empty space above and below.
- Objects: app window with menu bar and dock, node map (Claude tile in the middle, 4 cards with ticks), circle portrait with tick ring, waveform, bento widgets that count up, Claude home screen, slide cube with thumbnails, tilted wall of images, two curved carousels with a rolling year, ring of file cards with a counter, folder, phone fan, coverflow, phone exploded into layers, drop zone, orbiting app icons, comment box with glass keyboard, notification that opens into a preview.
- Something counts, fills, types or turns in every scene.
- The voice is taken literally: "11 files" = 11 cards, "comment STUDIO" = the word typed, "I'll send you the link" = the notification arrives.

## What to take and what not to
- **Take:** hidden-seam transitions, one object per scene, literal visuals, counters, three rotating backgrounds, small word-by-word text, glass pills, the callback ending, CTA acted out on screen.
- **Replace:** the presenter (user rule: no stock people) with the real product, the real result or, at most 3 scenes, the mascot with a moving mouth; the comment CTA with link in bio -> Official Website; their blue waves with our own drawn background; their logo and handle with ours.
- **Do not take:** creator brand, names, copy, faces, clips, exact layouts, the frozen 4 s end card (ours stays under the 3.6 s gap band).
- **Open conflict, ask the user:** on the ARS 16:9 video the user said "jangan selalu video wallpaper". V4 uses a wallpaper in more than half of its scenes.

## Caveats
Whether there is music, and what the sounds are, is [?]. Easing curves other than the caption word are not tracked [E]. One reference only, so the `short_flow` bands are V4 plus margin, not an overlap of several.
