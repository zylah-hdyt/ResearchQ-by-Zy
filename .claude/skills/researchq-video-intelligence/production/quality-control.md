# Quality control checklist

Run in this order. Automatic items come from `check_standard.py` (numbers from `dna.json`); visual items need a human or a contact sheet. State what was NOT checked.

## A. Automatic (`check_standard.py render.mp4 --profile ... --words words.json [--footage footage.json]`)
| check | short | long | fail means |
|---|---|---|---|
| scene changes per min | 22-44 warn / <16 fail | 10-26 / <6 or >36 | too slow (monotone) or too frantic |
| shot median | 1.0-2.4 s | 2.0-5.5 s | |
| longest shot | <= 6.6 warn, > 8 fail | <= 10 warn, > 20 fail | unplanned static stretch |
| motion events per s | >= 1.0 | >= 0.6 | not enough going on |
| longest gap without motion | <= 3.6 warn, > 5 fail | <= 5, > 9 fail | |
| 1 s windows with motion | >= 65 % | >= 50 % | |
| edge p99 (720 px) | >= 50 | >= 50 | soft image (check post filters) |
| loudness | -14 +-0.8 warn, +-1.5 fail | same | master loop failed |
| true peak | <= -1.2 warn, > -1.0 fail | same | clipping on platform re-encode |
| LRA | <= 4.5 | <= 6 | voice/bed too dynamic |
| first audible | <= 0.3 s | n/a | slow start |
| non-voice cues per s | 0.2-0.55 | 0.12-0.55 | too few / too many SFX |
| high-band share of cues | >= 0.45 | n/a | wrong kind of SFX |
| audio track present | required (FAIL otherwise; `--silent-ok` for previews) | | |
| footage reuse | n/a | FAIL if a source repeats in a video > 5 min | |

## B. Frame checks (contact sheet: every shot start and +0.5 s; 15 fps strip over 2-3 transitions)
- Frame count = total x fps; video and audio the same length.
- Text: nothing overlaps text or UI; hero is unambiguous; text inside platform safe zones; contrast >= 4.5:1; no text still half-animated at a shot's last frame unless intended; the first frame (thumbnail of the feed) already shows the hook.
- Real things are real: product screens and logos are captures/official assets; illustrated UI carries the "Ilustrasi" label; no reference-creator branding; models named correctly (Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2; Mythos 5.2 only as limited).
- Watermark: YouTube = logo + NotYourLecture, short = @researchq.id; mascot rules (<= 3 scenes, bottom-right, mouth moves).
- Transitions: only catalogue ones, no dissolve/whip, specials <= 1 per 10 s, outgoing frame settled.
- Camera: every UI shot > 1 s moves (push/follow) unless `hold`.
- Colour: lavender-grey or near-black base, one accent family per scene, no stray gradients/glows.
- Footage: no frame of a clip repeated in > 5 min videos; clips are sharp at 100 %; credits kept in `footage/sources.json`.

## C. Audio checks without listening
- Cue sheet vs cues in the mix: `check_standard` cue density; look at the spectrogram around each cue (`ffmpeg -lavfi showspectrumpic`).
- Voice intelligibility: bed ducks under the voice (level difference 14-20 dB), no cue inside a stressed word.
- Honest statement in the report: "audio measured, not listened to" unless a human listened.

## D. Verdict format
```
Standard check: <file> (profile short, 31.0 s)
FAIL: ...   (measured value, band, why it matters, concrete fix)
WARN: ...
PASS: n items
Not checked: audio by ear, <others>
Next: <the single most valuable fix>
```
Never write "matches the reference" because it looks similar: report the measured numbers against the bands.
