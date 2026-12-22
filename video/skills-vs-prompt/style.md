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

## Full build (2026-12-22, on the user's VO)
- The VO is the source of truth (11:40, wording differs from `naskah.md`). `words.py` turns `vo/words.json`
  (`whisper_words.py --lang id`) into `film/words.js` and the Indonesian `.srt`; mishearings go in `FIX`.
- `film/story.js`: one `cue(phrase, scene)` per shot, in VO order. `film/lib.js`: scene builders.
- Build: `python3 words.py && cd film && bash build.sh && python3 -I mix.py silent.mp4 out.mp4`.
- Checks: `node render.js info` (no gap, no shot over 9 s), `node check_layout.js`.
- `thumb.html` + `node thumb.js`: thumbnails. `publish.md`: title, description, chapters, tags.
