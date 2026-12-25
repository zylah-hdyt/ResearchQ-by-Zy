# Templates

## Creative direction
Concept (one sentence) · Why it fits this topic · Visual identity · Palette with roles (hex) · Type direction · Dominant techniques · Storytelling approach · Opening · Ending · Not repeating (from earlier manifests)

## Scene (storyboard)
| Field | Content |
|---|---|
| Scene | number |
| Narration | exact lines from the script |
| Duration | seconds, from voice-over timing if it exists, else about 2.3 words per second (say it is an estimate) |
| Visual purpose | what the picture teaches or makes felt |
| Category | A, B, C, D or a combination |
| Composition | layout and focal point |
| Camera angle | |
| Camera movement | |
| Animation | what moves, in what order |
| Lighting | |
| Transition | into the next scene, and why |
| Sound | effect or silence, and music intent |

For long scripts show one compact row per scene and expand the hero scenes.

## Keyframe prompt
```
[Scene N, keyframe K] 16:9
CONTINUITY: <project palette, material, light, recurring object; identical in every prompt>
SUBJECT: ...
COMPOSITION: <placement, negative space for text>
CAMERA: <angle, lens, distance>
ENVIRONMENT: ...
LIGHTING: ...
MATERIALS / COLOUR: ...
AVOID: unreadable or invented interface text, extra logos, ...
```

## Animation prompt (image to video)
```
[Scene N, shot K] duration: Xs
START: <matches keyframe K>
SUBJECT MOTION: ...
CAMERA MOTION: ...
TIMING: 0-1s ..., 1-3s ..., hold ...
END: <state the next shot starts from>
KEEP UNCHANGED: <identity, geometry, text, colours>
```
