# Install and use

## Claude Code (this repo, already active)
The skill lives in `.claude/skills/researchq-video-intelligence/`. Claude Code loads it automatically; it triggers on video requests, or invoke it by name: `/researchq-video-intelligence` (or `Skill researchq-video-intelligence`). `CLAUDE.md` routes every video task to it first.
Dependencies (installed each session by `.claude/hooks/video-tools-setup.sh`): ffmpeg + ffprobe in `~/.local/ffmpeg`, Python 3 with numpy, faster-whisper (word times), Node + Playwright (HTML engine), Remotion/HyperFrames in `video/tools`.
Check: `bash .claude/skills/researchq-video-intelligence/scripts/selftest.sh` -> "selftest passed".

## Another Claude Code project
Unzip `ResearchQ-Video-Intelligence.zip` into `<project>/.claude/skills/` (the zip's root folder is `researchq-video-intelligence/`), or into `~/.claude/skills/` for all projects. Needs python3 + numpy + ffmpeg/ffprobe on PATH (or `~/.local/ffmpeg`). `whisper_words.py` additionally needs `faster-whisper`. The HTML-engine commands in the docs refer to this repo's `video/engine/clean`; outside this repo use the Remotion path or the standard tools only (`analyze_media.py`, `check_standard.py`, `storyboard.py`, `plan_sfx.py`, `cuts_from_vo.py`).

## claude.ai (chat / Cowork)
Settings > Capabilities (or Customize) > Skills > upload the zip. Enable it, then start a chat with a video task ("bikin storyboard untuk Short 30 detik ...", "audit render ini terhadap standar"). In claude.ai the scripts only run if code execution is on; the documents and the standard work in any case.

## Using it
| you say | it does |
|---|---|
| "Bikin video Short 30 detik tentang X" | brief -> script gate -> cut plan -> storyboard + specs -> your approval -> build -> check |
| "Audit render ini" + file | `analyze_media` + `check_standard`, mismatch list with fixes, visual checklist |
| "Analisis referensi baru ini" + file | `workflows/reference-analysis.md`: measurements + frames + new catalog entries |
| "Kenapa videonya kurang tajam / monoton?" | `workflows/render-audit.md` sections 1-4 with the numbers |
| "Bikin SFX cue sheet" | `plan_sfx.py` (or storyboard build) with the reference sound rules |

Always: gates G1/G2/G3, nothing is uploaded or published, audio is reported as "measured, not listened to".
