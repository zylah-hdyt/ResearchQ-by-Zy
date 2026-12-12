# Audio mix (as rendered)

1. Voiceover: two-pass `loudnorm` (I=-14, TP=-1.5, linear) then +1.9 dB → -14 LUFS, peak about -2.5 dBFS, 48 kHz stereo.
2. Music (`music.py`, original synthesis, 356.5 s): -17.7 dB (about -32 LUFS), trimmed to 354.4 s, 3 s fade-out.
3. SFX (`sfx.py`): whoosh -20 dB at 35.25 / 77.25 / 144.05 / 248.15 / 334.85 s; tick -26 dB at
   0.0, 1.1, 2.4, 29.1, 29.9, 31.2, 96.7, 100.4, 101.6, 103.5, 104.6, 106.5, 235.0 s; click -22 dB at 210.2 s.
4. `amix` (no normalisation) → `alimiter` limit 0.84.
Result: -13.9 LUFS integrated, LRA 2.8 LU, peak -1.8 dBFS. Muxed as AAC-LC 256 kbps 48 kHz.
