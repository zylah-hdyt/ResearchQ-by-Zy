# Workflow: video production (new project, any format)

Gates: **G1 script**, **G2 storyboard + preview frames**, **G3 final render**. Never skip a gate, never upload or publish.

| # | step | who/what | output | done when |
|---|---|---|---|---|
| 0 | Read `../VIDEO_REFERENCE_DNA.md`, choose profile | you | profile short/long | profile named in `meta` |
| 1 | Brief (<= 3 questions) | user | `brief.md` | topic, length, CTA, VO language, existing assets known |
| 2 | Script (G1) | `researchq-script-intelligence`, `rq-script-konten`, `hook-viral-researchq` (short); `yt-script` (long) | script + claims-to-verify list | user approves |
| 3 | Voice-over | user's file (never synthesise without being asked) | `assets/vo/vo_full.wav` | file present, loudness measured |
| 4 | Word times | `python3 -I scripts/whisper_words.py vo.wav --lang <id|en> --format objects --out words.json` (language is required, check the printed "whisper language" line) | `words.json` | proper nouns fixed by hand |
| 5 | Cut plan | `python3 -I scripts/cuts_from_vo.py words.json --profile <p> --total <s>` | cut times, shot lengths | median shot inside the band |
| 6 | Storyboard | write `storyboard.json` (`../production/storyboard-template.md`); `validate`; `build --out-dir video/<slug>/plan` | storyboard.md, animation_spec.md, transition_spec.md, cue_sheet.md, spec_skeleton.js, ... | 0 errors, warnings explained |
| 7 | Copy and design pass | `antislop*` skills on all on-screen text | final copy | no AI-slop phrasing, contrast ok |
| 8 | G2 preview | `node video/engine/clean/render.js video/<slug> shot <t> <png> ...` (4-8 frames) + the plan documents | contact sheet | user approves |
| 9 | Build | engine per `../SKILL.md` table | `out/<slug>/<slug>.mp4` | encode ok |
| 10 | Audit | `workflows/render-audit.md` | verdict | 0 FAIL |
| 11 | G3 export | MP4 + captions/SRT + chapters + claims list + thumbnail frame | files | user approves; commit code/spec only |

## Choosing the engine
- Short with real VO, mascot, SFX mix: `video/engine/clean` (look v3 base) with the DNA primitives; `build.sh` does mix, bed, loudness.
- Reusable React components or 16:9 compositions: Remotion (`templates/remotion/Primitives.tsx` + `Demo.tsx`). Render needs `--browser-executable=/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome --gl=swangle`. Mix audio with ffmpeg afterwards (use `build.sh`'s loop or `video/engine/yt/post.sh`).
- GSAP timeline authoring: HyperFrames; re-express the primitives with the `catalog.json` eases (cubic-bezier strings are given).
- After Effects: hand `animation_spec.md` + `ae_markers.csv` to the designer; each row has the AE recipe.

## Executable instructions (what to actually type)
```
# 1) words + cuts
python3 -I .claude/skills/researchq-video-intelligence/scripts/whisper_words.py video/<slug>/assets/vo/vo_full.wav --lang id --format objects --out video/<slug>/words.json
python3 -I .claude/skills/researchq-video-intelligence/scripts/cuts_from_vo.py video/<slug>/words.json --profile short --out video/<slug>/cuts.json
# 2) plan
python3 -I .claude/skills/researchq-video-intelligence/scripts/storyboard.py validate video/<slug>/storyboard.json
python3 -I .claude/skills/researchq-video-intelligence/scripts/storyboard.py build video/<slug>/storyboard.json --out-dir video/<slug>/plan
# 3) build (HTML engine)
cp video/<slug>/plan/spec_skeleton.js video/<slug>/spec.js   # then fill copy and assets
bash video/engine/clean/build.sh video/<slug>
# 4) audit
python3 -I .claude/skills/researchq-video-intelligence/scripts/check_standard.py out/<slug>/<slug>.mp4 --profile short --words video/<slug>/words.json
```
Remotion variant of step 3: `cd video/tools && npx --no-install remotion render <entry.ts> <CompId> ../../out/<slug>/v.mp4 --browser-executable=/opt/pw-browsers/chromium-1243/real/chrome-linux64/chrome --gl=swangle --props=../<slug>/plan/remotion_props.json`.

## Rules for revisions
When the user says it does not match the reference: do not argue. Run `check_standard.py` on the render and on the reference, list the differing metrics, extract 15 fps filmstrips of the relevant moments (`render-audit.md`), fix in the engine/primitives (not per video), re-render, and report numbers.
