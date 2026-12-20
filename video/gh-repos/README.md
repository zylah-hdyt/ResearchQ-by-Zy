# gh-repos: "4 repo GitHub gratis buat riset" (TikTok/Shorts 9:16)

1080x1920, 30 fps, 89.64 s. VO: the user's Indonesian male VO (`assets/vo/vo.wav`, local, gitignored).

Build: `bash video/gh-repos/build.sh` (VO+SFX mix -> music ducked by the VO -> frames -> -14 LUFS master) -> `out/gh-repos/gh-repos.mp4`.
Captions: `python3 -I video/gh-repos/caps.py` (words.json -> caps.js, on-screen spelling fixes: riset, FGD, MinerU, Logseq, BAB 2, Claude, salin link).

## Real assets (captured 2026-12-20 with Playwright, `assets/cap/`)
| Repo | Stars | Captures |
|---|---|---|
| openai/whisper | 115k | title row, Star button, About, README "Approach" |
| opendatalab/MinerU | 85.5k | title row, Star button, About, README overview banner |
| K-Dense-AI/scientific-agent-skills | 61.1k | title row, Star button, About, README skill list |
| logseq/logseq | 46k | title row, Star button, About, README header |

Logos: GitHub mark (Octicons `mark-github-24`), Google G, Claude and Claude Code marks (`video/assets/icons`).
Shown each time the VO says "GitHub" (1.46 s, 8.9/20.1/33.2/46.1 s repo names, 62.5 s) and "Google"/"Claude" (59.8, 65.9, 66.8 s).
Synthesised (no "Ilustrasi" label: the user asked to remove it): messy table, note graph, BAB 2 map, search pill, prompt box, install steps, guide steps.

## English subtitles and mascot
`en.js`: one English line per VO sentence, burned under the Indonesian caption.
Mascot (lip-synced from `assets/mouth_env.js`, made by `video/engine/shorts/vo.py` from `assets/vo/vo_full.wav`):
hook 0-4.85 s, "Cara install" 56.5-59.75 s, "Nggak ngerti?" 73.5-75.6 s, CTA 85.3 s-end. Captions move left while it is on screen.

## Audio
SFX: `sfx.json` (clean pack `video/sfx/user`). Hero cue = star count-up: soft riser + rolling counter + 12 pitched ticks on the on-screen count curve,
impact + ding + sparkle when the number lands, no other cue in that window (measured ~2-3 dB RMS under the VO). Other cues are >= 0.22 s
apart (no stacking) and sit ~10 dB under the VO (median, measured). `mix.py` accepts a 5th cue field = playback rate. Music: `video/engine/ed/music.py` at -13 dB, ducked by the VO.
QC: `qc.md` (check_standard, short profile).
