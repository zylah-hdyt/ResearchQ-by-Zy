# ResearchQ 16:9 ad (from researchqofficial.netlify.app)

1920x1080, 30 fps, 39.52 s = the user's English VO, unchanged (`assets/vo/vo.wav`, local only).
Brief: the user's prompt (2026-12-20). Reference for direction only: the Blink-style SaaS promo (not copied: no brand, text or UI).
Standard: `researchq-video-intelligence` (hard-cut kinetic UI language, pale seamless bg; slides only where the brief asks for card slides).

## Build
```
python3 -I video/tools/whisper_words.py video/ad-rq/assets/vo/vo.wav --lang en --format objects --out video/ad-rq/words.json
node video/ad-rq/render.js shot 6.0 /tmp/a.png          # preview frames
python3 -I video/ad-rq/mix.py                            # VO + SFX (sfx.json, clean pack video/sfx/user)
cp out/ad-rq/mix_vo_sfx.wav out/ad-rq/vo_master.wav && python3 -I video/engine/ed/music.py video/ad-rq 112
bash video/ad-rq/build.sh                                 # music duck + frames + encode + -14 LUFS / TP <= -1 dB
```

## Timeline (VO word times from words.json)
| s | VO | visual | cut in |
|---|---|---|---|
| 0.00-3.36 | Research is about more than analyzing data | headline words on the VO, blurred blue/teal orb, push-in | - |
| 3.36-5.04 | There's a lot to understand | headline + 4 stage dots | hard cut |
| 5.04-11.38 | from finding an idea ... final work | Idea, Method, Analysis, Final work cards; camera slides card to card, zooms out | hard cut |
| 11.38-15.92 | At ResearchQ ... one ecosystem | cards gather round the ResearchQ logo, links draw, "One ecosystem" | hard cut (riser + chime) |
| 15.92-28.10 | Explore 44 Claude Skills ... academic guidance | five offering scenes, one per phrase, progress chips | slides |
| 28.10-34.56 | Whatever stage ... more focused | paper-stack footage, research path, real site recording with focus pull on "focused" | cut / slides |
| 34.56-37.90 | ResearchQ. Your Research Journey, Simplified. | brand end-card | hard cut |
| 37.90-39.52 | Click the link in bio. | CTA button, cursor click, fade out | hard cut |

## Sources
- Posters, path model and outer-loading table: ResearchQ's own site images (`assets/site/`, downloaded from researchqofficial.netlify.app, local only).
- Footage (no people, user feedback 2026-12-20): Pexels 7054942 paper stack (Pexels License) and a scripted screen recording of researchqofficial.netlify.app (About section); see `footage.json`; frames are gitignored.
- Drawn (labelled "Ilustrasi"): the Idea note, the Final work document, the 1:1 call card.
- Music: original, synthesized by `video/engine/ed/music.py` (no samples). SFX: the user's clean pack `video/sfx/user`.
  The reference cue crops (`video/sfx/user/reference_cues`) are not used: they are full-mix excerpts.
- Claims on screen only repeat the VO; "44 Claude Skills" matches the site ("44 Claude Skill khusus").

## TikTok 9:16 version
`tiktok.html` (1080x1920) re-lays out the same scenes, times and audio; word-by-word caption pill (y 1330) only for
5.0-15.9 s, where the VO is not already on screen; main visuals stay in y 200-1260 (bottom ~25 % is TikTok UI).
Build: `bash video/ad-rq/build_tiktok.sh` (needs `out/ad-rq/mix_full.wav` from `build.sh`). QC: `qc_tiktok.md`.
