# Quality checklist

Answer each with pass, fixed or not verified.

**Story**
- Each scene teaches or makes felt something the narration alone does not.
- The hook shows the subject within the first seconds.
- Claims, numbers and sources match the script and are not invented.

**Variety**
- The direction would not fit a different topic unchanged.
- At least four elements differ from the recent manifests (or no manifests exist, stated).
- No layout runs for more than two scenes in a row; no background treatment dominates by habit.
- No background unrelated to what is being said.

**UI**
- Layouts and features are real; text is readable at phone size; recreations are marked in the manifest.

**Motion**
- One main movement at a time; readable holds; no long frozen stretch.
- Nothing important is cut off at the frame edge at any camera position, or covered by the watermark.

**Continuity**
- Palette, light, objects and screen data agree between neighbouring frames.

**After rendering** (only if a video exists)
- Inspect frames across the whole duration, not just the changed ones.
- Run `researchq-video-intelligence` `check_standard.py`; report audio as measured, not heard.
