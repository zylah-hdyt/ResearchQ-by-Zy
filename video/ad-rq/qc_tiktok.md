# Standard check: ad-rq-tiktok.mp4  (profile short, 39.5 s)

| check | status | measured | band | why |
|---|---|---|---|---|
| pace.scene_changes_per_min | PASS | 25.8 /min | ok 22..44 | refs 26-42 |
| pace.shot_median_s | PASS | 1.866 s | ok 1.0..2.4 | refs 1.2-1.7 |
| pace.shot_max_s | PASS | 4.7 s | ok -..6.6 | longest ref shot 6.6 s (CTA / push-in hold) |
| motion.events_per_s | PASS | 1.14 /s | ok 1.0..- | refs 1.13-1.3 |
| motion.longest_gap_s | PASS | 3.37 s | ok -..3.6 | refs 1.7-3.4 (hold) |
| motion.window_coverage | PASS | 0.67 | ok 0.65..- | refs 0.69-0.84 of 1 s windows contain a motion event |
| image.edge_p99 | PASS | 78.8 | ok 50..- | refs 54-62 at 720 px short side |
| audio.lufs | PASS | -14.1 LUFS | ok -14.8..-13.2 | master -14 |
| audio.true_peak | PASS | -1.5 dBTP | ok -..-1.2 | standard TP <= -1 (the Instagram re-encodes of the refs read above 0: not a target) |
| audio.lra | PASS | 2.6 LU | ok -..4.5 | refs 1.8-3.9 |
| audio.first_audible_s | PASS | 0.06 s | ok -..0.3 | refs: VO from 0.0 s |
| audio.non_voice_cues_per_s | WARN | 0.76 /s | ok 0.2..0.55 | refs 0.26-0.42 (lower bound, masked by VO); needs --words |
| audio.high_band_share | PASS | 0.97 | ok 0.45..- | refs 0.62-1.0 of non-voice cues are high-band clicks/ticks |

**0 FAIL, 1 WARN**, 12 pass, 0 skipped.
Cut detector accuracy: recall ~93 %, precision ~84 % on the references; cuts/min is +-15 %.
Audio was measured, not listened to. Visual items in production/quality-control.md still need a human look.
