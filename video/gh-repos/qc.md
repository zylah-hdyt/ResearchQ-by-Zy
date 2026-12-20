# Standard check: gh-repos.mp4  (profile short, 89.6 s)

| check | status | measured | band | why |
|---|---|---|---|---|
| pace.scene_changes_per_min | PASS | 35.5 /min | ok 22..44 | refs 26-42 |
| pace.shot_median_s | PASS | 1.399 s | ok 1.0..2.4 | refs 1.2-1.7 |
| pace.shot_max_s | PASS | 5.834 s | ok -..6.6 | longest ref shot 6.6 s (CTA / push-in hold) |
| motion.events_per_s | WARN | 0.97 /s | ok 1.0..- | refs 1.13-1.3 |
| motion.longest_gap_s | PASS | 2.9 s | ok -..3.6 | refs 1.7-3.4 (hold) |
| motion.window_coverage | PASS | 0.72 | ok 0.65..- | refs 0.69-0.84 of 1 s windows contain a motion event |
| image.edge_p99 | PASS | 120.0 | ok 50..- | refs 54-62 at 720 px short side |
| audio.lufs | PASS | -14.2 LUFS | ok -14.8..-13.2 | master -14 |
| audio.true_peak | PASS | -1.3 dBTP | ok -..-1.2 | standard TP <= -1 (the Instagram re-encodes of the refs read above 0: not a target) |
| audio.lra | PASS | 3.1 LU | ok -..4.5 | refs 1.8-3.9 |
| audio.first_audible_s | PASS | 0.02 s | ok -..0.3 | refs: VO from 0.0 s |
| audio.non_voice_cues_per_s | SKIP | n/a | needs --words | refs 0.26-0.42 (lower bound, masked by VO); needs --words |
| audio.high_band_share | SKIP | n/a | needs --words | refs 0.62-1.0 of non-voice cues are high-band clicks/ticks |

**0 FAIL, 1 WARN**, 10 pass, 2 skipped.
Cut detector accuracy: recall ~93 %, precision ~84 % on the references; cuts/min is +-15 %.
Audio was measured, not listened to. Visual items in production/quality-control.md still need a human look.
