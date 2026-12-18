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
