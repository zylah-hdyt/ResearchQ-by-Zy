# ResearchQ SFX pack (original, synthesised)

Generated with numpy (noise sweeps, sine pitch drops, exponential decays). They are NOT extracted from any reference video
(the references contain narration only, see `../references/audio-spec.md`). Free to use in ResearchQ content.
44.1 kHz, mono, 16-bit WAV, peak about -3 dBFS (normalise to taste, mix 18-24 dB under narration).

| File | Length | Character | Use |
|---|---|---|---|
| `whoosh_short.wav` | 0.35 s | bright noise sweep up | hard cut, element in |
| `whoosh_long.wav` | 0.80 s | longer sweep | YT-B cut with whip |
| `swipe_soft.wav` | 0.45 s | darker, softer sweep | YT-A swipe transition |
| `pop.wav` | 0.12 s | pitch-dropping bubble | chip/logo appears |
| `tick.wav` | 0.04 s | tiny click | caption word (stylised only) |
| `thump_soft.wav` | 0.28 s | low soft thud | card settles |
| `riser.wav` | 1.20 s | rising noise + sine | before a reveal |
| `ding.wav` | 0.90 s | two-tone bell | CTA keyword, number lands |
| `click.wav` | 0.02 s | UI click | bullet star, check |

Honest note: synthetic and slightly hissy (whooshes have most energy above 4 kHz). Tune with a lowpass if too bright.
Regenerate with `python3 mksfx.py` (numpy only). Replace any file with a licensed library sound if you prefer.

## Library (licensed, 19 sounds)
`library/` holds the HyperFrames sound library (Pixabay Content License: commercial use OK, no attribution needed, do not resell
or share the files standalone). Cue mapping is in `../references/audio-spec.md` (Option B).
