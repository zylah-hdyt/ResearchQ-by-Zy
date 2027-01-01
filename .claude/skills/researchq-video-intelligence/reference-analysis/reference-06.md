# RQ style: six references combined into one ResearchQ vertical style (2027-01-01)

The user sent six vertical Shorts and wrote: "Ini lu pelajari semuanya! Jadikan ini style kita". Before that they had said the style must be our own, must not be monotonous and must not copy an earlier reference. This file is the combined style, profile `short_rq` in `../dna.json`. It replaces `short_flow` and `short_node` as the default for new @researchq.id Shorts. **Status: proposed, waiting for the user's approval of the example frames.**

Tags: [M] measured, [O] observed on frames (1 fps sheets of all six, 10 fps strips at eight moves), [E] estimate. Audio was measured with earshot and `analyze_media.py`, never listened to. The video files are not in the repo.

## 1. The six

| | topic | length | scene changes/min [M] | shot median / max s [M] | motion/s [M] | background [M] | what only this one has [O] |
|---|---|---|---|---|---|---|---|
| V7 | 5 Claude Code plugins | 101 s | 17.8 | 3.2 / 8.7 | 0.72 | #FFFFFF | giant chapter numeral that fades at its foot, name typed over it; shape growing from the corners |
| V8 | website launcher | 87 s | 19.4 | 2.6 / 9.0 | 0.62 | #E6E6E6 | vertical trunk with items left and right; mascot in costume doing the action; before/after of the same address |
| V9 | 9Router | 74 s | 16.9 | 3.8 / 6.1 | 0.36 | #F6F6F6 | caption above AND below the object; dashed tree; icon wall 3x2 |
| V10 | Claude vs ChatGPT | 37 s, 60 fps | 40.1 | 1.3 / 3.5 | 1.26 | about #F4F4F4 | flip scoreboard, bars that grow with a counter, ranking that reorders, progress line with a "?" that gets answered, one full colour flood at the turn |
| V5 | voice AI | 105 s | 20.7 | 2.5 / 7.1 | 0.49 | #F2F2F2 | same file as in `reference-05.md` |
| V6 | 5 GitHub tools | 90 s | 21.9 | 2.4 / 6.4 | 0.98 | #F2F2F2 | same file as in `reference-05.md` |

V5-V9 carry the same channel mark, V10 another one. So this is mostly one studio's language plus one faster variant, not six independent opinions.

**Shared by all six [O]:** plain light stage; one object at a time; light from the upper left with a long soft shadow; words arrive pale and slightly low, then darken; small words regular, key words bold and bigger; one accent colour; handle small below the caption; last card = brand sign.

**Where the variety comes from [O]:** the stage never changes, the *object* does. V10 changes the kind of scene nearly every sentence and is the only one with no long hold.

## 2. Sound [M]

- Music detected in 95-100 % of every video; voice on top. Loudness -16.2 to -12.6 LUFS, median -14.0; LRA median 1.5.
- Non-voice sounds outside words: 0.21-0.42 per s (lower bound).
- 78-97 % of picture changes have some onset within 100 ms; 35-75 % have a strong one. Music and voice also make onsets, so this is not a count of effects.
- Labels from earshot (guesses, not listening): message pops, soft sweeps before a cut, a few low drops, one ding near the end.

**ResearchQ rule stays the user's:** no whoosh on transitions, no knocks, no clicks under a counting number, few sounds. No music bed unless the user says yes. The references fill the silence with music, ours does not; that is the biggest remaining difference in feel.

## 3. User rule (2027-01-01): same colour tone, a new style every video

The user: "Tone warna boleh sama, tapi style setiap generate video harus beda! Aturannya ini". This replaces the earlier draft of this section, which fixed dots, mascot, type and a set of scene families.

**May stay the same:** colour tone (navy #1D1F3F, orange #F0641E, near white #FBFBFA / #F1F3F8) and the handle @researchq.id.

**Must be new in every generated video (a re-render of an approved video is not a new video):**

| part | what "new" means |
|---|---|
| concept | the one visual idea that carries the video (paper, crowd, chart, screen...), taken from the topic |
| layout | where text and object sit, how a scene is built |
| type treatment | how words are sized, placed and arrive; the font may change too |
| movement | how things enter, move and hand over to the next scene |
| decoration and characters | dots, connectors, mascot: none of them is a default; use only when the concept needs it |

The user's standing rules still hold in every style: bright stage, upright text, no disclaimer label, no transition SFX, safe area, real screenshots for real products.

## 4. How to pick the style of the next video

1. Read `video/style-rq/STYLE_LOG.md`.
2. Pick a concept, layout, type treatment and movement that are not in the log.
3. Take techniques from the references (section 1) as ingredients; do not rebuild one reference's look.
4. Describe the style to the user and show 2-3 stills before a full build.
5. After delivery add one row to the log.

Technique pool [O]: giant fading numeral (V7), trunk or branching diagram (V5, V8), costumed actor (V8), text above and below (V9), dashed tree and icon wall (V9), flip board, growing bars, reordering rank, progress line with "?", one colour flood (V10), arriving rows and real screenshot cards (V5-V9). The pool grows with each new reference.

## 5. Movement seen in the references (ingredients, not a fixed recipe)

- Connectors draw first, then the child appears at the end of the line (V8 4.0-5.5 s: line about 0.4 s, child about 0.3 s [E, 10 fps]).
- A screenshot enters from the right with blur and lands in about 0.3 s (V7 4.4, 21.5 s).
- The numeral rises out of its own faded foot in about 0.4 s while the name types (V7 21.6 s).
- Bars reach the value in about 0.5 s, fast then soft; the number counts with them (V10 13.5 s).
- Between scenes, mix: hard cut (default), fast slide, blur-out. Carry something across where possible: dots become people, people become a bar.
- Something changes at least every 1.5 s. No hold over 5 s (V7 and V8 hold 8-9 s; do not copy that).

## 6. Sound map (user's files; sparse)

| event | sound |
|---|---|
| items that pop in one by one | soft note, one step higher each |
| number rising to its value | one rising tone that ends on the value |
| result or done | `correct sfx.mp3` |
| a real button pressed on screen | `mouse click.mp3` |
| the turning point (J) or the big number (C) | one low hit, at most twice per video |
| cut, slide, blur between scenes | nothing |

Check every sample with `earshot describe`, and the finished mix with `earshot timeline`.

## 7. Not copied
Channel names, their crown/7 sign, the Claude mascot and sunburst, their copy, italics, tilted stickers, dark screens, stock people.

## 8. Example frames
`video/style-rq/contoh.html` (six frames from the sampel kecil script; `node shot.js <folder>`). They show one possible style, not a template.

## 9. Our last Short against the six [M]
`earshot critique` on sampel kecil v1: no music (the six: 95-100 %), pauses of up to 0.7 s with nothing (theirs up to 0.24 s), sound near 48 % of picture changes (theirs 78-97 %). The picture numbers of that Short pass `short_rq`, so the checker does not see monotony: the style log in section 4 has to be checked by hand.

## 10. Limits
Two studios, six videos: bands in `short_rq` are these numbers plus the user's wish for more movement [E]. Fonts and easing curves of the references were not identified. earshot's sound names are guesses.
