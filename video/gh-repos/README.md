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
Synthesised (labelled "Ilustrasi"): messy table, note graph, BAB 2 map, search pill, prompt box, install steps, guide steps.

## Audio
SFX: `sfx.json` (126 cues, clean pack `video/sfx/user`), each peak set to VO peak -8 dB + gain (-4..+4 dB),
so cue peaks sit about 4-12 dB under the voice peak. Music: `video/engine/ed/music.py` at -13 dB, ducked by the VO.
QC: `qc.md` (check_standard, short profile).
