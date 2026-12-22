# Claude Skills vs Prompt: style (gate G2, preview approved by the user 2026-12-22)

Look: NotYourLecture Style DNA (`.claude/skills/nyl-style-dna`), the approved opus56 build. One language: hard-cut kinetic UI.

| reference | taken | not taken |
|---|---|---|
| opus56 approved build (NYL DNA) | engine, Inter type, backgrounds, mask-reveal words, about 25 scene changes a minute, watermark | its footage and kinetic jokes (tied to that script) |
| Official Claude demo videos (assets.claude.com) | composer layout, tool rows, large zoom on the UI, window floating on a colour field | the clips themselves |
| claude.com skills article screenshot | Settings > Capabilities layout, toggle, type hierarchy | the old Skills list inside Settings |
| V1 to V3 short references (DNA) | cursor clicks, typewriter, push-in on panels, hard cuts | 9:16 layout, pace band for shorts |
| y1 to y3 YouTube references | row-by-row build of lists and tables, count-ups and growing bars | isometric tiles (user rejected) |

## Screens
- No video clip from an earlier video (list: `video/footage-used.json`). The preview frames contain no video footage.
- No screen recording (user decision): the Claude UI is recreated in code, `film/claude.js`.
- The Plugins upload page follows the Help Center menu names; its layout is approximated (no official screenshot found).
- Demo answers and the sample report are written for the video. They are not a recorded Claude run.
- GitHub and ResearchQ are real captures: `node film/shots.js` (kept local).
- `film/scenes.js` is the preview (one slot per key frame). Timing is rebuilt on the VO words.
