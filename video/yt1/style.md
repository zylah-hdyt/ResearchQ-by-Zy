# yt1 style — YT-A iso explainer
- Format 1920x1080, 30 fps, length follows the VO (807.23 s = 13:27).
- Look: `video/references/youtube-style-spec.md` YT-A + `youtube-motion-catalog.md` (I#/T#/B# ids).
- Engine: `video/engine/yt/` (template.html, render.js, align.py). Spec: `video/yt1/spec.js`.
- Palette: bg soft radial grey; ink #1C1C1E; accent indigo #5D5BE4; hero Claude orange #D97757 (tile gradient #E08A6C to #C96A4B).
- Type: Inter 400/700/800; captions 50px, y 877/941, max width 1000, max 2 lines, word-by-word fade from grey.
- Hero: persistent Claude app tile (official logo, simple-icons CC0). Real tools only as official logos; no fake UI of real products.
- Transitions: whip pan / blur dissolve / push-in (T-ids from the catalog).
- Audio: narration only, mastered to -14 LUFS, TP <= -1 dB. No music or SFX unless asked.
- Watermark: YouTube logo (simple-icons, red #FF0000) + channel name "NotYourLecture" in tiny grey, y ~94.8 %. No ResearchQ branding.

## v7 (user feedback Dec 19: "kurang realistis", no tiles, no burned subs, kinetic type, reference transitions + SFX)
Supersedes the hero/caption/audio lines above.
- No isometric tiles, no app tile, no generic icons (`lucide:false`). Reason: user marked them as unwanted; antislop R-04 (generic AI icons).
- No burned subtitles (`captions:false`). English goes up as a separate SRT (`yt1_en.srt`).
- Kinetic typography (`kt`): Anton bold condensed for statements, Instrument Serif italic coral for one key word, Inter micro label in sentence case. Reason: the reference uses big blur-in words; serif italic adds contrast without a third weight. No uppercase wide-tracked labels (antislop R-06).
- Real product UI only inside a dark device bezel (`screen`) with a slow perspective drift, from the official Claude demo clips. Reason: "realistis"; never a drawn fake UI.
- Entrances: `riseblur` (rise from below with blur, staggered) and `dot` (dot scales into a card), both from the reference.
- Section openers: light-streak wipe (`streak`) with a short warm flash, as in the reference.
- No background grid or floor planes (`bgGrid:0`, antislop R-07); glow only on script words (R-13); card shadows soft (R-12); no colour stripes on cards; no em dashes in on-screen copy.
- Audio: user's own SFX packs (local, gitignored), cues generated from the spec, about 9 dB under the voice so they are clearly heard. Master -14 LUFS, TP <= -1 dB.
