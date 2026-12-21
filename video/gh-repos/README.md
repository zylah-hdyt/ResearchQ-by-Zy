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

## English kinetic subtitles and mascot
English only, no box. `en.js` (one line per VO sentence, `word@sec` pins a word to the VO) -> `python3 -I video/gh-repos/encaps.py` -> `encaps.js`
(chunks of 1-3 words). Rendered by `kinetic()` in `index.html`: 7 forms (row/stack/stair) x 7 entrances (pop, rise, slide, drop, tracking, mask) x
3 alignments rotate per chunk, key word bigger + coloured + underline sweep, vertical position varies (sparser scenes allow a higher band).
Mascot (lip-synced from `assets/mouth_env.js`, made by `video/engine/shorts/vo.py` from `assets/vo/vo_full.wav`): hook 0-4.85 s,
"Cara install" 56.5-59.75 s, "Nggak ngerti?" 73.5-75.6 s, CTA 85.3 s-end; text moves left while it is on screen.

## Audio
SFX: `sfx.json` (clean pack `video/sfx/user`). Star/number reveal is kept minimal on purpose (user found it excessive): one soft ding when the count lands.
Other cues are >= 0.22 s apart. Star window measured ~21 dB under the VO. `mix.py` accepts a 5th cue field = playback rate.
QC: `qc.md` (check_standard, short profile).
