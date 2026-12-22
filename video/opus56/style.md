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
Mascot: none (user: static mouth, floats). The round channel avatar stays as watermark, subscribe card and end card.

## Revision 2 (user: Apple-style font, no mascot, kinetic type that does not look AI-made, antislop)
Design read: explainer for a general audience, quiet product-film typography, dial ENERGY 2 / RHYTHM 3 / MOTION 3.
- Typeface: Inter variable with its optical-size axis, 600, tight tracking. Reason: closest freely licensed match to SF Pro, which may not be used here. JetBrains Mono only for code, Source Serif only inside the recreated Claude window and Anthropic documents.
- Emphasis: full ink against grey, never one coloured word. Colour is kept for data (Opus green, Sonnet blue).
- Removed: grid and dot backgrounds, coloured accent words, glass cards and icon tiles in the kinetic scenes, fade-up as default. Default word entrance is a mask reveal.
- Kinetic scenes live in `kin.js`; each movement means something: "short" gets shorter, $4 grows to twice $2, "My own tests" is struck out, the camera goes into "attention", "trade-off" tips on its hyphen, the names trade weight in "which one", tasks turn on a wheel, Sonnet rolls up to Opus, a shutter closes over the limited topics.
- `node film/check_layout.js` lists text that leaves the frame, sits under the watermark or overlaps.
On-screen corrections versus the VO: FrontierCode effort is shown as "Xhigh", the 540-page audit is labelled as run by an external tester.
Recreated in code: Claude interface, Linux browser tab, slide with red pen marks. Everything else that moves in chapters 4 to 6 is official Anthropic footage; no clip range is used twice.
