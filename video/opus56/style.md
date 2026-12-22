# Style and reference ledger: opus56 (YouTube 16:9, 418 s, 100 shots)

Engine: `film/` (deterministic `render(t)`; every cue is bound to a spoken word through `words.js`).
Scenes: `sc1.js` ch 1-3, `sc2.js` ch 4-5, `sc3.js` ch 6-9. Shared UI pieces in `ui.js`.
Build: `bash film/clips.sh` (cuts official clips) > `bash film/frames.sh` > `node film/render.js info` > `bash film/build.sh ["chunk ids"]` > `python3 film/mix.py silent.mp4 out.mp4` > `python3 film/srt.py out.srt`.

| taken from | what |
|---|---|
| V1/V2/V3 Reference DNA | word-synced kinetic type, real UI on stage, hard change of palette between beats, SFX on builds |
| style-lab sample (approved direction) | fonts, moving gradients, Claude window, subscribe and bell sequence, watermark |
| yt-newfeat feedback | animated Claude spark openers, big icons, no pop without easing, no long static holds |
| Anthropic release page | title card, beetle and leaf textures for Opus and Sonnet, all demo clips, safeguards table |

Colour code: Opus = beetle green, Sonnet = leaf blue, Claude = terracotta. Backgrounds alternate white, black, green, sky, warm, terracotta, amber.
Mascot: 4 scenes (0:23, 2:37, 5:58, 6:53), always on a desk line or the frame bottom.
On-screen corrections versus the VO: FrontierCode effort is shown as "Xhigh", the 540-page audit is labelled as run by an external tester.
Recreated in code: Claude interface, Linux browser tab, slide with red pen marks. Everything else that moves in chapters 4 to 6 is official Anthropic footage; no clip range is used twice.
