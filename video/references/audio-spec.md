# Audio spec (reference audio analysis)

Analysed: 7 Shorts references (v1-v7) and 3 YouTube references (y1-y3). Method: mono 44.1 kHz extraction, STFT (2048 / 10 ms hop),
spectrogram inspection, band energies, spectral flatness, and energy inside speech gaps at every detected visual event.
I cannot listen to audio here; everything below is measured from the signal.

## What the references contain (measured)
- **One dry narration track.** Formant structure of speech only. No continuous music bed: energy falls to the noise floor between
  words (floor 12-25 dB vs median 32-41 dB, 4-21 % of frames at the floor).
- **No detectable SFX.** No wideband noise sweeps (whoosh), risers, or transient pops at visual transitions. Of ~270 visual events,
  only 6 fell inside speech gaps; those showed 5-15 dB above the floor with low spectral centroids (457-1646 Hz) = breath / voice
  tails, not designed sounds. A real whoosh would be 30+ dB above the floor.
- **Limit:** a very quiet SFX fully masked by speech cannot be ruled out. Narration is continuous, so most events sit under speech.
- Loudness: Shorts -14.0 to -16.8 LUFS (LRA 1.2-4.4), YouTube -16.5 to -20.1 LUFS (LRA 1.9-2.7). True peak up to +0.4 dBFS
  (Shorts v3-v6): do not copy. AAC 128 kbps, mono-compatible.
- Silence >= 0.4 s: 0-1 per video. Narration is edited tight.

## Default for ResearchQ builds
To match the references: **voice only, no music, no SFX.** Master -14 LUFS, true peak <= -1 dB.

## Optional SFX layer (original sounds, NOT from the references)
Only when the user asks ("pakai sfx"). Sounds are in `video/sfx/` (synthesised, free to use). Levels are a design suggestion,
not measured: keep every SFX 18-24 dB below the narration RMS, never over a stressed word, remove if narration becomes unclear.

| Visual event | Sound | Notes |
|---|---|---|
| Shorts hard cut to new scene | `whoosh_short` | start 2 frames before the cut |
| Card rises in (screenshot) | `thump_soft` at settle + `whoosh_short` at start | settle ~1 s after start |
| Chip / logo appears | `pop` | one per chip, 80-120 ms apart |
| Word-by-word caption | none by default (`tick` only for a stylised variant) | `tick` at -30 dB |
| Bullet star / check appears | `click` | |
| YT-A swipe transition | `swipe_soft` | 0.3-0.57 s, matches blur swipe |
| YT-B hard cut + whip | `whoosh_long` | |
| Count-up number lands, CTA keyword | `ding` | max once per beat |
| Before a reveal (hook) | `riser` | 0.8-1.2 s, ends on the cut |

## Option B: licensed ready-made library (19 sounds)
`video/sfx/library/` (from the HyperFrames `media-use` skill, Pixabay Content License: free commercial use, no attribution,
no resale or standalone redistribution; see `library/CREDITS.md`, durations/descriptions in `library/manifest.json`).
These are not from the reference videos. They are higher quality than the synthesised pack; prefer them when SFX is requested.

| Visual event | Library file |
|---|---|
| Hard cut, fast reveal | `whoosh.mp3` or `whoosh-short.mp3` (0.57 s) |
| Hard-cut accent, glitchy reveal (YT-B) | `glitch-1.mp3`, subtle: `glitch-3.mp3` |
| Big scene transition, YT-B whip | `whoosh-cinematic.mp3` (5.5 s, peak on the cut) |
| Chip / tag / logo appears | `pop.mp3` |
| Bullet star, check, UI tap | `click.mp3`, quieter `click-soft.mp3` |
| Chat bubble / toast enters | `notification.mp3` |
| Key data point, CTA keyword | `ping.mp3`, softer `chime.mp3` |
| Hero logo or headline slam | `impact-bass-1.mp3`, with swell `impact-bass-2.mp3` |
| Highlight shine | `sparkle.mp3` |
| Typed text / terminal | `typing.mp3`, single key `key-press.mp3` |
| Long build to a climax (long-form only) | `riser.mp3` (10 s, start at climax - 10.03 s) |
| Wrong / failure beat | `error.mp3` |
Mix 18-24 dB under narration (suggestion, not measured). Heavy files (impact, riser, cinematic) never during a stressed word.

## User override (yt1 v7, Dec 2026)
The user asked for clearly audible SFX ("pastikan sfx di video jelas"). For this channel the 18-24 dB rule is replaced by:
SFX RMS about 8-10 dB under the speech RMS (measured per cue over 250 ms), transitions and impacts loudest, ticks quietest.
Pipeline: `sfxprep.py` trims the user's clips to `video/sfx/user/` (gitignored), `render.js <dir> sfx` writes `sfx_events.json`
from the spec (`window.sfxCues`), `mix.py <dir> video/sfx/user 3` mixes and re-masters to -14 LUFS / TP <= -1 dB.
