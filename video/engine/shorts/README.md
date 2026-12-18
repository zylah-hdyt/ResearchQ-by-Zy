# Shorts engine (ResearchQ, look v2)

One HTML template renders every Short deterministically from that Short's folder `video/<slug>/`:
`window.render(t)` draws the frame at time t; Playwright screenshots 30 frames per second.
The look and its numbers are in `video/references/shorts-style-spec.md`. The reference build is `video/ars-skills/`.

## Files of a Short (`video/<slug>/`)
| File | What |
|---|---|
| `vo_phr.js` | `window.PHR = [[start, end, "phrase"], ...]`: the VO phrases in absolute seconds. `|` splits a phrase into caption chunks, `*word*` = key word (big + bold). |
| `spec.js` | `window.SPEC = { total, watermark, cropTop, phoneW, scenes:[...], clips:{id:[[src,start,end],...]} }`. May call `wt('word', after)` = spoken time of a word. |
| `assets/vo/vo_full.wav` | the user's VO (local only, gitignored). `assets/rec/` = user's screen recordings (local only). |
| `assets/*.png` | real captures and crops (GitHub screenshots etc.), with sources in `assets/SOURCES.md`. |

## Commands (from the repo root)
```
python3 video/engine/shorts/vo.py video/<slug>                  # loudness, speech spans for PHR, mouth_env.js (lip-sync)
node video/engine/shorts/render.js video/<slug> shot 2.5 /tmp/a.png 9 /tmp/b.png   # preview frames (G2)
bash video/engine/shorts/build.sh video/<slug> [--no-sfx]       # prep clips, SFX cues, mix, render, encode, loudness
```
Output `out/<slug>/<slug>.mp4` (H.264 + AAC, limiter at -1.5 dBFS). `sfx_events.json` is regenerated from the spec each build.

## Scene and element types
A scene: `{ start, end, bg: 'grid'|'dots'?, glow: '#hex'|['#hex','#hex']?, out: 'blur'?, els: [...] }`. Hard cut by default; `out:'blur'` = blur + zoom exit in the
last 0.24 s. The whole scene pushes in 3 % over its length. Element times (`at`) are absolute seconds.

| type | fields | motion |
|---|---|---|
| `cap` | `chunks:[ids]`, `y` (block centre = y+70), `size` 58, `big` 84, `maxW` 900 | only spoken words laid out; lines re-centre, old words glide (0.26 s); word rises 22 px grey→ink |
| `title` | `text` (`\n` lines), `at`, `y`, `size`, `weight`, `lh`, `x`, `anim:'track'`, `noanim` | default rise 30 px + grey→ink; `track` = wide letter-spacing collapses (product names) |
| `label` | `text`, `at`, `y`, `size` | black box, white bold text, back-out pop |
| `chip` | `icon` (octicon name) or `img`, `x`,`y` centre, `d`, `k` icon scale, `fly:[dx,dy]` | back-out pop, or fly in from off-screen with spin |
| `line` / `seg` | vertical connector / dotted segment | grows 0.4 s |
| `img` | `src`, `x` centre, `y` top, `w`, `rx`,`ry` tilt deg, `from:'left'|'right'` | drops in from small above, or slides from the side with motion blur; tilt settles to 45 %; slow push |
| `phone` | `id` (key in `clips`), `x`,`y`,`w`,`ry` | phone bezel, the recording plays inside |
| `list` | `x`,`y`,`gap`,`size`,`chip`, `items:[{at,icon,text,sub,bold,cross}]` | icon pops, text rises grey→ink; `cross` = grey + red strike |
| `search` | `y`,`w`,`query`,`t0`,`t1` typing window | pill pops, text types between t0 and t1 |
| `count` | `to`, `suffix`, `decimals`, `text` (final), `at`, `dur`, `x`, `y`, `size` | counts up with ease-out, grey→ink, pulse on landing; ping SFX |
| `star` | `x`,`y`,`size`,`at`,`burstAt`,`color`,`n`,`r` | gold star spins in, pulses at burstAt, ring of mini stars; whoosh + sparkle |
| `mascot` | `pose`, `at` | ResearchQ mascot bottom-right, bob, mouth from `mouth_env.js` |

Any element may set `sfx:'name'` (+ `sfxGain`, `sfxAt`) or `sfx:false` to override its automatic cue.

## Shared assets
`video/assets/fonts` (Inter 400-800), `video/assets/icons` (Primer Octicons, MIT), `video/assets/mascot` (+ `mascot.js`),
`video/assets/logos`, `video/sfx/library` (Pixabay licence, see CREDITS.md).
