# Workflow: audit a render against the DNA

Use after every build and whenever the user says "kurang tajam / monoton / transisi kurang / tidak mirip referensi". Output: numbers, not opinions.

## 1. Measure
```
python3 -I scripts/analyze_media.py out/<slug>/<slug>.mp4 --words words.json --out out/<slug>/report.json
python3 -I scripts/check_standard.py out/<slug>/<slug>.mp4 --profile short|long --words words.json [--footage footage.json] --md out/<slug>/standard.md
```
Compare with the reference table in `../VIDEO_REFERENCE_DNA.md`. For a head-to-head against a specific reference, run the same two commands on the reference (`--reference`) and diff the JSONs.

## 2. For every mismatch give five things
1. Timestamp in the render. 2. Timestamp of the comparable technique in the reference. 3. The measured difference. 4. Why it differs (root cause in the spec/engine/post chain). 5. A specific fix (file and value). Prioritise fixing mismatches over adding effects.

## 3. Look
Contact sheet (shot start and +0.5 s), 15 fps strips across 2-3 transitions:
```
ffmpeg -ss <t> -t 2 -i render.mp4 -vf "fps=15,scale=360:-2,tile=8x2" -frames:v 1 strip.png
```
Check items in `../production/quality-control.md` section B.

## 4. Sharpness investigation (when the complaint is "not sharp")
1. `analyze_media.py` edge p99 / Laplacian variance vs the bands (refs 54-62 edge p99, 180-221 Laplacian var at 720 px).
2. Check the post chain (`video/engine/yt/post.sh`): `tmix`, `noise`, `vignette`. A/B on the same frames (the measured example is in `../production/youtube-long-form.md`):
```
ffmpeg -framerate 30 -start_number 9000 -i out/<slug>/frames/f_%05d.jpg -frames:v 600 -vf "<chain A>" -c:v libx264 -preset medium -crf 18 /tmp/A.mp4
ffmpeg ... -vf "<chain B>" ... /tmp/B.mp4
python3 -I scripts/analyze_media.py /tmp/A.mp4 --no-palette   # repeat for B
```
3. Bitrate: grain multiplies bits at constant CRF (yt1 sample 1.46 vs 0.37 Mbps); platforms re-encode, so remove grain on UI content.
4. Scale: render at the final size (no upscaling), encode CRF 16-18 `-preset slow`, yuv420p, `-movflags +faststart`.
5. Pace: if sharpness passes, the cause is perceptual (long shots, low motion density): look at `motion.longest_gap_s` and `window_1s_coverage`.

## 5. Report
Use the verdict format in `quality-control.md` section D. Include: what was measured, tags, what was not verified (audio by ear, viewer perception), the single most valuable fix.

## Known blind spots of the instruments
Hard-cut recall ~93 % / precision ~84 %; same-colour soft transitions under-detected; slow drifts not counted as motion; cue counts are lower bounds; `edge_p99` depends on content (flat UI is lower than footage); 5-minute analysis takes ~2 minutes.
