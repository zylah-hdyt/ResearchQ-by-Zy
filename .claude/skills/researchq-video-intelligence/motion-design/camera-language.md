# Camera language

The references are screen/UI motion graphics: "camera" means a virtual camera on a flat or 2.5D scene (scale + translate + small roll) plus 3D tilt on panels. Real photography appears only in V3 (two warm stock photos).

## Observed moves
| move | where | size | tag |
|---|---|---|---|
| push-in on a UI shot | V3 3.73-5.3 (x1.12), V3 8.17-9.2 (x1.26 with roll -5 deg), V3 12.3-15 (x1.10 then x1.22 + pan left), V2 4.0-6.1, V1 9-12.3 and 19-25 | 8-25 % over the shot | O; scale numbers M by optical flow on the dominant plane (plausible, not certain) |
| caret-follow pan + zoom | V1 12.9-13.9, V3 16.3-19 | zoom ~1.15 per line | O |
| 3D tilt that grows | V3 13-15.2 | rotateY 12-18 deg, scale 0.9 -> 1.15, perspective ~1200 px | O; angles E |
| photo with slow push | V3 12.3, 20.6 | < 6 % | E (shots only partly visible) |
| static | CTA / end card holds | 3-4.6 s | M |
Rejected: V2 optical-flow "zooms" x0.4-0.6: element scale, not camera.

## Rules
1. Every UI shot longer than ~1 s gets a push-in (scale 1 -> 1.08..1.25, ease inOut3) or a caret-follow; static only on holds. The storyboard validator warns on a >1 s shot with no animation and a static camera.
2. Push ratio 1.05-1.3 (validator warns outside).
3. Anchor the push on the hero: transform-origin at the hero's centre (engine uses `540px 800px`; set per scene if the hero is elsewhere).
4. Roll only with a push and at most -5..5 deg.
5. 3D panels: set `perspective` on the parent, rotate the child; do not rotate the whole scene.
6. Photos (when used): warm practical light against a dark surround, shallow depth of field, slow push; keep the grade warm so it contrasts with the cool UI.
7. No handheld shake, no rack focus, no dolly-zoom (none observed). Blur is used only as a reveal (`pullout`, `blurwall`, `orb`).

## Build
- HTML engine: scene `cam:[[t,scale,dy],...]` (inOut3 between keys, already in `video/engine/clean`).
- Remotion: `CameraPush` wrapper around the scene (`from`, `to`, `durationInFrames`).
- After Effects: parent all scene layers to a null "CAM"; Scale 100 -> 112 % with Easy Ease; for roll add Rotation -5 deg.
- Measure: `analyze_media.py` reports motion events but not camera paths; verify pushes by eye on 15 fps filmstrips (`workflows/render-audit.md`).
