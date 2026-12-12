# Claude vs Claude Code vs Claude Duet — NotYourLecture

Produced under `docs/notyourlecture/PRODUCTION_STANDARD.md`.

| Deliverable | File |
| --- | --- |
| **Final video v2 — Claude-style look** (1920×1080, 30 FPS, H.264 High + AAC, 5:54) | `final/NotYourLecture_Claude-vs-ClaudeCode-vs-ClaudeDuet_1080p30_v2-claude.mp4` (not in git, 178 MB) |
| Final video v1 — dark navy (superseded) | `final/NotYourLecture_Claude-vs-ClaudeCode-vs-ClaudeDuet_1080p30.mp4` (not in git, 53.6 MB) |
| Assets to download to enrich the video | `DOWNLOAD_LIST.md` |
| Indonesian subtitles | `subtitles_id.srt` (also burned into the video) |
| English subtitles | `subtitles_en.srt` (same timings, CC upload only) |
| English dub | `final/NotYourLecture_Claude-Duet_dub-EN_*.wav` (Kokoro TTS + original music/SFX, 354.4 s); build logs in `dub_en/`, scripts `dub_build.py`, `mix_dub_en.sh`, `dub_qc.py` |
| Storyboard with timestamps | `STORYBOARD.md`, `style-frames/` (v2: `style-frames/v2-claude-look/`) |
| Transcript | `transcript.txt` |
| Production source | `source/remotion` (Remotion 4), `source/scripts` (transcription, subtitles, music, SFX, chunked render) |
| B-roll credits | `CREDITS_broll.txt` (Unsplash License) |

## QC (12 December 2026)

- Video 10,632 frames, 354.4 s; audio 354.36 s; both streams start at 0.000 s.
- Loudness −13.9 LUFS, LRA 2.8 LU, peak −1.8 dBFS.
- No black frames. All 25 storyboard scenes present in order, checked frame by frame from the final file.
- 125 subtitle cues, no overlaps, product names verified (Claude, Claude Code, Claude Duet, Anthropic).
- Product UI scenes are labelled "Ilustrasi antarmuka" (owner-approved illustrations, no official logos).

## Revision 2 — Claude-style look (owner override, 12 December 2026)

The owner overrode the standard palette for this video (standard §10): no dark backgrounds; Claude-like cream, white,
black and orange surfaces. Added: Claude logo, pixel CLAUDE CODE logo, Claude Duet app icon (assets.claude.com),
YouTube logo, NotYourLecture watermark and chapter indicator, subscribe pop-ups at 0:29 and 3:14 plus an animated
like/subscribe/bell end screen, halftone paper-collage B-roll (gbro-collage-broll style, built in Remotion), spring
entrances and five transition types (iris, stripes, wipe, push, zoom) following onetake's motion principles.
Claude Code's small app tile is an own drawing (orange pixel `>_` on black) in the style of the pixel logo. Audio: `source/scripts/mix_v2.sh`.

QC of the v2 file:
- Video 10,632 frames, 354.4 s; audio 354.4 s; both streams start at 0.000 s.
- Loudness −13.9 LUFS, LRA 2.8 LU, peak −1.5 dBFS. No black frames.
- 25 scenes present in order and transitions checked on frames taken from the final file.
