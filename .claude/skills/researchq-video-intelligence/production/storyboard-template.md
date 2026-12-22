# Storyboard template and document set

One file drives everything: `storyboard.json` (full example `../templates/storyboard.example.json`, which renders in the clean engine as `video/dna-demo`). `scripts/storyboard.py build` turns it into the document set below. Edit the JSON, never the generated files.

## Fields
```
meta   { title, profile: short|long, fps, total_s, aspect, language, watermark, vo: words.json }
shot   { id, t0, t1,                     # seconds, contiguous; the first starts at 0
         beat,                           # the VO line this shot carries (required)
         visual,                         # what is on screen, in one sentence
         hero,                           # THE one big element (required: one hero at a time)
         camera { move: static|push|follow, from, to, dy, ease },   # push ratio 1.05-1.3
         transition_in { type, frames, at, ... }                    # catalog.json transitions
         animations [ { type, t, dur, ease, params, note } ],       # catalog.json animations
         sfx [ { t, kind, label } ],     # visual events that want a cue (plan_sfx applies the rules)
         assets [ { id, source, start, dur } ],   # source: pexels:<id> | url | own:<file>
         text, text_y, text_size,        # optional headline (engine `head`)
         hold: true,                     # allowed long shot (CTA/end card)
         notes }                         # reasons for deviations, with evidence tags
```

## Generated documents
| file | for | content |
|---|---|---|
| `storyboard.md` | director / user approval (G2) | warnings, shot table, per-shot cards |
| `shotlist.csv` | editor | id, time, frames, beat, hero, camera, transition, assets |
| `animation_spec.md` | motion designer | per animation: time, frame, type, duration, ease, params, After Effects recipe, Remotion component, engine element; easings used with their cubic-bezier |
| `transition_spec.md` | editor | per shot: transition, frames, how, evidence |
| `cue_sheet.md/.csv/.json` | sound designer | time, visual time, lead, kind, band, gain, label; dropped cues listed |
| `sfx_events.json` | engine | `{t, n, g}` list read by `mix.py` |
| `remotion_props.json` | Remotion | fps, durationInFrames, shots (from, duration, camera, transition, animations), sfx frames |
| `ae_markers.csv` | After Effects | time, frame, marker name, comment (import as layer markers) |
| `spec_skeleton.js` | clean HTML engine | executable `window.SPEC` (scenes, `tr:'cut'`, `cam`, `fx`) |

## Validation (what `storyboard.py validate` enforces)
Errors: no gaps/overlaps, known transition/animation/ease/sfx kinds, animation inside its shot, transitions that are NOT part of the language (dissolve, whip), repeated footage source in videos > 5 min.
Warnings: shot shorter/longer than the profile's band (long needs `hold:true`), missing beat or hero, > 1 s shot with no animation and a static camera, push ratio outside 1.05-1.3, more than one special transition per ~10 s, duration not fitting the profile.

## Workflow
1. Draft shots from `cuts_from_vo.py` (shot boundaries) and the script beats.
2. Fill hero, animations, camera; run `validate`; fix until 0 errors, explain warnings in `notes`.
3. `build --out-dir video/<slug>/plan`; show `storyboard.md` + `animation_spec.md` + `cue_sheet.md` + preview frames to the user (gate G2).
4. After approval copy `spec_skeleton.js` to `spec.js`, fill copy/assets, build.
