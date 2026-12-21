# Standard check: yt-newfeat_final.mp4  (profile long, 359.0 s)

| check | status | measured | band | why |
|---|---|---|---|---|
| pace.scene_changes_per_min | PASS | 18.1 /min | ok 10..26 | [E] 12-20 target |
| pace.shot_median_s | PASS | 2.966 s | ok 2.0..5.5 | [E] 3-5 target |
| pace.shot_max_s | WARN | 13.533 s | ok -..10 | [E] only a deliberate hold |
| motion.events_per_s | WARN | 0.38 /s | ok 0.6..- | [E] still motion about every 1-2 s |
| motion.longest_gap_s | FAIL | 10.43 s | ok -..5.0 | [E] |
| motion.window_coverage | FAIL | 0.34 | ok 0.5..- | [E] |
| image.edge_p99 | PASS | 67.2 | ok 50..- | refs 54-62; yt1 final 67 |
| audio.lufs | PASS | -14.0 LUFS | ok -14.8..-13.2 | master -14 |
| audio.true_peak | PASS | -4.4 dBTP | ok -..-1.2 | standard |
| audio.lra | PASS | 1.9 LU | ok -..6.0 | [E] longer form allows more range |
| audio.non_voice_cues_per_s | SKIP | n/a | needs --words | [E] |

**2 FAIL, 2 WARN**, 6 pass, 1 skipped.
Cut detector accuracy: recall ~93 %, precision ~84 % on the references; cuts/min is +-15 %.
Audio was measured, not listened to. Visual items in production/quality-control.md still need a human look.
