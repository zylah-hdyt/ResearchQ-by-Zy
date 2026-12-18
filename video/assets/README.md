# ResearchQ brand assets for video

- `mascot/poses/*.png` : the ResearchQ mascot, 9 poses, transparent PNG ~900 px. Contact sheet: `mascot/MASCOT_SHEET_9_poses.png`.
- `mascot/mouths/mo_<pose>.png` + `mascot/mouth.json` : 9 mouth shapes and, per pose, the mouth box (x, y, w, h in pose pixels, `s` = scale) for lip-sync overlays.
- `logos/` : TikTok, YouTube and Instagram marks for the closing slide.
- `fonts/` : woff2 files (Plus Jakarta Sans 800, Inter 400/500/600/700/800 + 400 italic, Instrument Serif italic, JetBrains Mono 500, Anton). Inter licence in `fonts/LICENSE_inter.txt`.
- `icons/` : Primer Octicons 24 px SVGs (MIT, `icons/LICENSE_octicons`) for chips and lists in the Shorts engine.
- `mascot/mascot.js` : pose sizes, display widths and mouth boxes for `video/engine/shorts` (generated from `mouth.json`).

## Mascot poses

| Pose file | Use for |
|---|---|
| `m_open` | general / default |
| `m_thumb` | approve, "do this" |
| `m_think` | question, "hmm" |
| `m_point` | point at the content |
| `m_warn` | warning, myth, common mistake |
| `n_present` | present / explain |
| `n_idea` | idea, tip |
| `n_shrug` | "it depends", unsure |
| `n_wink` | CTA, soft sell |

Poses prefixed `m_` sit behind a desk line; `n_` poses are cut at the chest. Use of the mascot in a video is governed by
`.claude/skills/rq-shorts-video/SKILL.md` (Shorts only). The 10 reference videos the mascot kit shipped with are NOT stored here.
