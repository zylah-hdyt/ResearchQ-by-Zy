# Audio language

Everything here was MEASURED from the audio signal; **nobody listened to these files**. Cue "types" are spectral classes (high-band click/tick/sparkle vs low-band thud), not heard sounds. Tags as elsewhere.

## What the 3 references do [M]
| | V1 | V2 | V3 |
|---|---|---|---|
| Integrated loudness / LRA | -14.2 LUFS / 1.8 | -14.3 / 2.2 | -14.2 / 3.9 |
| Level p5 / p50 / p95 (dBFS, 100 ms) | -22.4 / -15.3 / -9.7 | -25.8 / -16.0 / -9.5 | -34.9 / -15.2 / -9.6 |
| Non-voice cues (>= 0.12 s from any word start) | 13 = 0.41/s | 9 = 0.26/s | 11 = 0.42/s |
| High-band share of those cues | 62 % | 100 % | 64 % |
| Low-heavy cues | 0 | 0 | 1 (12.37; 13.38 in the first pass) |
| Cues within 0.25 s of a visual event | 62 % | 33 % | 55 % |
| Median audio-minus-visual lag | -65 ms | -89 ms | -30 ms |
| Hard cuts that have a cue within +-0.25 s | 0 of 16 | 0 of 16 | 3 of 14 |
Cue counts are lower bounds: cues under speech are hidden.

## The language (J6)
1. **Voice first**: starts at 0.0 s, -14 LUFS master, true peak <= -1 dBTP (the references read above 0 dBTP after Instagram re-encoding: not a target), LRA <= 4.5 (short).
2. **Bed** under the voice: a continuous low-frequency bed exists in all three spectrograms [O]. Music vs room tone: [?]. Rule: 14-20 dB under the voice, side-chain ducked by the voice (engine default `MUSIC_DB -19`, sidechaincompress threshold 0.03, ratio 6, attack 15 ms, release 350 ms).
3. **Cues**: 0.3-0.4 per second overall, mostly high-band: `ui_click` on every cursor click, `type_tick` on typewriter/scramble, `reveal` (sparkle/glitch) on mosaic and end card, `pop` on icon/tile pops, `whoosh` on wipe/slide/pull-out, `thud` only on the single strongest scene change.
4. **Hard cuts are silent** unless the visual change is >= 100 (frame-difference units of `analyze_media.py`) or the storyboard flags `big`.
5. **Lead**: cue starts 25-125 ms before its visual (default 40 ms) [E, from median lags -30...-89 ms].
6. **Gain**: cues sit 6-15 dB under the voice (user: 12-23 dB was too quiet). Defaults in `dna.json` sfx_planner (click -10, tick -15, pop -13, whoosh -13, thud -12 dB relative to the engine's normalised cue).
7. **Density cap** 0.4/s overall, minimum gap 0.5 s; the planner drops the lowest priority first (thud 5 > whoosh 4 > click 3 > pop/tick/reveal 2).
8. Never the same cue file twice in a row; vary within a family (the user's pack has click, clunk, ding, glitch, whoosh, thump, tick, pop...).

## Tools
- `scripts/plan_sfx.py events.json --duration S --out-dir plan/` -> `cue_sheet.md/.csv/.json` and `sfx_events.json` in the format `video/engine/shorts/mix.py` reads ({t, n, g}).
- `scripts/storyboard.py build` generates the same cue sheet from the shot list (cuts, `sfx` entries, special transitions).
- Mix + master: `bash video/engine/clean/build.sh video/<slug>` (VO + cues + optional bed, loop to -14 LUFS / TP <= -1) with `SFX_LIB=user` (user's own pack, local only, gitignored). For long form use `video/engine/yt/post.sh`.
- Check: `check_standard.py ... --words words.json` reports cue density and high-band share; target 0.2-0.55 cues/s, high-band share >= 0.45.

## Cue sheet columns (what the sound editor gets)
`time_s | visual_s | lead_ms | kind | engine name | band | gain dB | label` (see `production/storyboard-template.md` for the full document set).

## Sound-to-picture rules
- Same event, same cue family every time (click = click) so the viewer learns the language.
- A cue never masks a word: skip a cue that starts inside a stressed word unless it is the one strongest cue of the shot.
- Silence is a tool: the hard cut itself is the sound of V1/V2.
- Honesty: say "audio measured, not listened to" in every audit unless a human has listened.
