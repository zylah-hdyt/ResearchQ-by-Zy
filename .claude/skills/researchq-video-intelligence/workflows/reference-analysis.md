# Workflow: analyse a new reference video

Goal: add a reference to the DNA with the same instruments, without inventing detail. Never publish or commit the video file (third-party content stays local; commit only the analysis).

## Start here: teardown
`python3 -I scripts/teardown.py ref.mp4 --out out/teardown/<name> --lang id|en|auto` writes `report.md` (shots, every transition, large on-screen text, speech, sound), `overview.jpg` and one frame-by-frame sheet per transition (`tr_NN.jpg`). About 4 minutes for a 40 s short. Read the sheets: transition and sound names are guesses, and detection can miss or add one. Show the user the report and take corrections before copying anything.

## Steps
1. **Put the file in its own scratch folder** (untrusted download). Run Python with `-I`. YouTube is blocked in this environment; users provide the file.
2. **Probe + measure**: `python3 -I scripts/analyze_media.py ref.mp4 --out ref.json` (after step 3 add `--words`). Record resolution, fps (an 18 fps source quantises motion), bitrate (re-encodes lose grain/detail).
3. **Voice words**: `python3 -I scripts/whisper_words.py ref.mp4 --lang auto --format objects --out words.json`, read the detected language, rerun with the explicit code if it is wrong. Then `analyze_media.py ... --words words.json` for the cue metrics.
4. **Check against the standard** as a sanity test of the instruments: `check_standard.py ref.mp4 --profile short --reference --report ref.json` (`--reference` ignores true peak; re-encodes read above 0 dBTP).
5. **Look at frames** (analysis needs eyes, not only numbers): 1 fps contact sheet for the arc; 3 fps filmstrips (12 frames, `drawtext` timestamps) around every cut and every non-trivial motion; screenshots at 2 fps around text builds. Note each technique with time, then try to name it in `catalog.json` terms.
6. **Camera**: optical flow tracks only the dominant plane; confirm every claimed move on frames. Reject implausible scales (element animation).
7. **Easing/duration**: measure by tracking one element's size/position per frame at native fps (bounding box on a flat background); fit ease-out power 2-4 or in-out; say [M] only for the element you measured, [E] for the rest.
8. **Sound**: classify non-voice onsets by band (high / low), map to the nearest visual event, report median lag and the share of cuts with a cue. Never describe how it sounds.
9. **Write** a new reference file (next number, e.g. reference-04.md in `reference-analysis/`, same layout as `reference-analysis/reference-03.md`) (arc, measured table, techniques, timeline, caveats), add its row to `VIDEO_REFERENCE_DNA.md`, and add new techniques to `catalog.json` with `ref` and `tag`.
10. **Update bands only when the evidence supports it**: widen `dna.json` bands to include the new measurement when the new reference is the same language; if it is a different language, create a separate profile instead of mixing.
11. **Report**: observed vs estimated vs unverifiable lists, plus a self-evaluation of what is weak (as in `protocol-A-K.md` section L).

## Questions the analysis must answer for each reference
Pace (cuts/min, shot lengths) / motion density / type behaviour / transitions / camera / colour / sound-to-picture / end card / how each effect was likely built and how to rebuild it. Every answer carries a tag.

## Forbidden
Inventing fonts, easing curves or software; calling a guess "measured"; copying a creator's brand, copy or layout; treating three videos as a population.
