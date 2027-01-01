# Video Reference DNA

The production standard, derived from 3 approved reference videos. Numbers are in `dna.json` (the scripts read it); vocabulary is in `catalog.json`. Evidence tags: **[M]** measured, **[O]** observed on frames, **[E]** estimate, **[?]** unverifiable. Full evidence: `reference-analysis/`.

## 1. The three references in one table
| | V1 Claude Motion x editor | V2 editor + agent connect | V3 AI site builder |
|---|---|---|---|
| Length / fps | 31.6 s / 18 | 34.6 s / 30 | 26.4 s / 30 |
| Scene changes per min [M] | 41.7 (over-counts some fast UI moves) | 26.0 | 29.5 |
| Shot median / max [M] | 1.22 / 3.17 s | 1.68 / 6.60 s | 1.35 / 4.53 s |
| Motion events per s [M] | 1.23 | 1.30 | 1.13 |
| Longest gap without a motion event [M] | 1.72 s | 3.43 s | 3.27 s |
| 1 s windows containing a motion event [M] | 84 % | 74 % | 69 % |
| Non-voice audio cues per s [M, lower bound] | 0.41 | 0.26 | 0.42 |
| Loudness / LRA [M] | -14.2 LUFS / 1.8 | -14.3 / 2.2 | -14.2 / 3.9 |
| Edge sharpness p99 at 720 px [M] | 62 | 54 | 58 |
| Background | light lavender grey ~#DDDADE + near-black | near-white #FBFBFB + lavender #E0D9E1 | light grey #EAE8EB + near-black + warm photos |

## 2. The DNA (what every video must have)
**Pace [M]** 26-42 scene changes/min (short). Median shot 1.2-1.7 s. Longest shot 3-6.6 s (CTA hold or slow push). A motion event about every 0.8 s. Voice-over starts at 0.0 s; the hook is spoken before anything else loads.

**Cuts [M/O]** Hard cuts. No dissolves, no whips (0 of 46). Specials, used sparingly: scale+blur build-up then cut (V1, V2), 3-frame mosaic (V1 1.333), 2-frame flash (V2 18.40), gradient wipe (V2 3.5), side-panel slide (V2 ~6), match cut on a persistent element (V3 22.0, V1 14.07). Cut position relative to the voice is NOT a reference property: chance level in 2 of 3 videos. Our convention: never slice a spoken word.

**Type [O]** One hero line at a time, 1-4 words, bold sans, sentence case, centred. Enters large and soft, settles by shrinking (pull-out). Words/letters appear in step with the voice. A word or glyph is replaced by an icon at least once (V1, V2). No caption bar: the kinetic text is the caption. One highlighted word at most (V3 yellow bar on "breaks").

**Motion [O+E]** Everything decelerates: ease-out power 3-4, 0.25-0.6 s. Build sequences accelerate (stagger 0.4 s to 0.1 s). Every UI action has a cursor, a click and a 3-frame press state. Typewriter 0.05 s/char with a caret; the view follows the caret. Scramble 2-4 frames per character. Durations are estimates (+-30-50 %).

**Camera [O]** Virtual camera on flat UI: slow push-in 8-25 % over the shot (ease in-out), or a caret-follow pan. 3D tilt panels: perspective ~1200 px, rotateY 12-18 deg [E]. Photos: warm practical light against dark surround, slow push < 6 %. Static only for CTA/end holds.

**Colour [M]** Cool lavender-grey base (corner pixels #E7E3E8 .. #EFEDEE) or near-black with a violet cast (#191417 .. #1D1A1E). Text near-black or white. One accent family per scene (coral, blue, magenta, amber). Warm photos as contrast. No grain, no vignette.

**Sound [M]** Voice first, -14 LUFS, LRA 1.8-3.9. Bed under the voice. About 0.3-0.4 non-voice cues per second, mostly high-band (clicks, ticks, sparkle: 62-100 % of cues). Hard cuts are silent (0 of 16, 0 of 16, 3 of 14 had a cue). One low thud/whoosh on the strongest scene change (V3 12.37, 13.38). Cues land 25-125 ms before the visual [E from median lag -30...-89 ms].

**End [M]** CTA small and calm, held 3-4.6 s, "Comment X / I'll send you the link".

## 3. What the DNA does NOT say
- Fonts, exact easing curves, exact blur radii, bed music genre [?].
- Whether any bed is music or room tone [?]. Audio was measured, not heard.
- Anything about long-form pacing [?]: `long` bands are extrapolated [E].
- Why the references work (audience results): not analysed.

## 4. How to apply the DNA to a new project (operating rules)
1. Pick the profile (`short` <= 90 s or `long`). Load `dna.json` bands.
2. Plan the shot rhythm from the voice with `scripts/cuts_from_vo.py`; every shot gets one hero, one entrance, one motion event per second.
3. Choose entrances/specials from `catalog.json`; at most one special transition per 10 s (storyboard validator warns).
4. Plan SFX with `scripts/plan_sfx.py` (cap 0.4/s, hard cuts silent).
5. Build; measure with `scripts/check_standard.py`; compare to the table above, not to "looks good".
6. Differences from the DNA are allowed only with a written reason in the storyboard `notes` and an evidence tag.

## 5. Where this differs from our own earlier work (measured)
| | ours | DNA | note |
|---|---|---|---|
| promo yt1 v3 | 11.6 scene changes/min, median shot 3.3 s, motion events 0.81/s, coverage 48 % | 26-42, 1.2-1.7 s, >= 1.0/s, >= 65 % | built in the soft New_Style language; passes loudness/TP; fails pace under the DNA standard |
| yt1 final v9b (long) | 12.1 scene changes/min, median 3.2 s; longest shot 32 s, longest motion gap 23.8 s, coverage 29 % | long band: 10-26/min, 2-5.5 s, max 10 s, gap <= 5 s, coverage >= 50 % | pace averages fine; long static stretches are the failure (measured 2026-12-20) |
| yt1 post filter | tmix + noise + vignette: edge p99 89.1, Laplacian var 512, 1.46 Mbps on a 20 s sample | same frames without them: 94.0, 562, 0.37 Mbps | filters cost 5 % edge / 9 % Laplacian and 4x the bitrate [M, one 20 s sample]; the effect after YouTube's re-encode is [E] |

Open measurement: whether viewers perceive the 5-9 % difference as "not sharp" is [?]. The cut-rate gap is the larger lever [E].

## 6. V4, a second language for vertical video (`short_flow`)
Sent by the user on 2026-12-26 as "style baru". Full study: `reference-analysis/reference-04.md`. Sections 1-5 describe V1-V3 only.
| | V4 "I'm not real" |
|---|---|
| Length / fps | 40.6 s / 30, vertical |
| Scene changes per min, shot median / max [M] | 28.1, 1.8 / 3.97 s |
| Motion events per s, coverage [M] | 1.4, 78 % |
| Loudness / LRA [M] | -13.7 LUFS / 2.3 |
| Seams [O] | hidden: the scene shrinks into UI, the camera flies into a card or phone, a circle opens from the click, a sheet slides up (0.3-0.65 s [M]) |
| Look [O] | one object per scene, three rotating blue backgrounds, small word-by-word text, glass pills |

Use the `lang: flow` entries of `catalog.json` only with profile `short_flow`. The bands come from one reference plus margin [E].

## 7. V5 + V6, the node language (`short_node`), combined into the ResearchQ vertical style
Sent together by the user on 2026-12-27 with the instruction to combine both into our own style, SFX included. Full study: `reference-analysis/reference-05.md`.
| | V5 voice AI | V6 5 GitHub tools |
|---|---|---|
| Length / fps | 104.5 s / 30, vertical | 90.3 s / 30, vertical |
| Scene changes per min, shot median / max [M] | 20.7, 2.5 / 7.13 s | 21.9, 2.42 / 6.43 s |
| Motion events per s, coverage [M] | 0.49, 39 % | 0.98, 60 % |
| Loudness / LRA [M] | -14.0 LUFS / 4.4 | -14.0 LUFS / 1.2 |
| Look [O] | flat light grey stage; white round icon tiles with soft shadows joined by thin stems into small diagrams; two-weight word-by-word captions that arrive grey and turn black; black pill payoff word; real screenshot cards; 01/02/03 dark pills | same, plus a "Number 0N" chapter marker with a node rising from the bottom edge and a tracked-in product name |
| Sound [M] | music bed under the whole voice; tonal notes on pops and rows, dings on payoffs, swells landing on cuts, sub drops on reveals | same |

The ResearchQ version (warm #F2EFE9 stage, one #EE6A1F accent, user SFX map, music only on request) is section 5 of reference-05.md. The bands come from two references plus margin [E].

## 8. RQ style (`short_rq`): V5-V10 combined, 2027-01-01
Six Shorts sent by the user to become "style kita". Full table, scene families, no-repeat rule and sound map: `reference-analysis/reference-06.md`. Fixed: near-white stage, navy and orange, data dots, one person = one respondent, our mascot, upright type. Variable: 12 scene families (at least 6 per video), lead object, text position. Status: proposed.
