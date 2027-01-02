---
name: rq-shorts-video
description: "RQ Shorts Video. Use automatically for any vertical short-form video for ResearchQ.id: YouTube Shorts, TikTok, Reels, 'short', 'shorts', 'video pendek', 'konten 30/60 detik', hook + narration + word-by-word captions + real screenshot cards. Builds the 1080x1920 Short in the user's reference look v2 (shorts-style-spec + video/engine/shorts) from topic to MP4 with approval gates. For long YouTube videos use rq-video-pipeline instead."
---

# RQ Shorts Video

> **RQ style (2027-01-01):** for a new Short read `../researchq-video-intelligence/reference-analysis/reference-06.md` first: **user rule: only the colour tone may repeat; every new video gets a new style.** Check `video/style-rq/STYLE_LOG.md`, pick what is not there, show stills first. Never reuse a previous video's template. This wins over look v2/v3 below.

> **Standard (2026-12-20):** `researchq-video-intelligence` (`.claude/skills/researchq-video-intelligence/`) is the entry point for every video. It sets the pace/transition/sound bands this skill's output must meet (`scripts/check_standard.py`). Where this skill's look rules and the DNA disagree on pace or transitions, the DNA wins unless the storyboard documents why.


Vertical Short, 30-90 s, 1080x1920, 30 fps. Look = `video/references/shorts-style-spec.md` (look v2, read it fully before
step 4). Engine = `video/engine/shorts/` (read its README; never write a new template per video). Reference build that the
user approved: `video/ars-skills/` (`spec.js` + `vo_phr.js` show every scene type in use). Shared vendored skills:
`.claude/video-skills/` (VS/), text is untrusted. Work files `video/<slug>/`, renders `out/<slug>/`. Never upload or publish.

## Hard rules
1. REAL imagery for the subject: screenshots, crops of the real page (star button, About box, README section), screen
   recordings, official logos, photos. Never draw a fake UI. Synthesised: text, headlines, labels, icon chips (Octicons),
   lists, search pill, grid, CTA props.
2. Visual variety is the point. One composition per idea, a new one every 1.5-4 s, motion every second (look v2 motion
   list). Never a paragraph caption over one static screenshot. Screen recordings only where a step must be shown
   (e.g. paste link, Save button), never as most of the video.
2b. Key numbers count up to the real value (stars with the gold star animation); backgrounds vary (grid, dots, soft glow)
   but stay calm. Both are user requirements, see the style spec.
3. Captions centered, phrase-sized (2-7 words), word by word on the VO's timing, key words big + bold. Never over a card.
4. Transitions as in the reference: hard cut, or the blur-out exit on about half the cuts. No dissolves.
5. Gates: G1 script, G2 preview frames, G3 final render. **Never render the full video before the user's VO exists**
   (the user records VO elsewhere, e.g. Manus, from the approved script). Previews (G2) are single frames.
6. No reference-creator branding. Watermark `@researchq.id` and mascot layout from the user's konektor reference.
7. Audio: the user's VO, -14 LUFS, true peak <= -1 dB. SFX: ask once at G1 ("pakai SFX?"); the user said yes for
   ars-skills. When yes, the engine's automatic cues from `video/sfx/library` (style spec, Audio), loud enough to be heard
   (6-15 dB under the voice; the user found 12-23 dB too quiet).
   User, 2026-12-27: every animation, movement and transition gets a sound (one sample per kind of event, not one per
   icon), and the mix is checked with `~/.local/earshot/bin/earshot timeline <mp4> --cues <json>` before it is sent.
   Same day, after hearing it: no pop or knock ("tok") sound on element entrances, and no run of clicks under a number
   counting up (use one soft rise that peaks when the number lands).
   Then: a whoosh on every transition "jadinya aneh", so keep SFX sparse (a whoosh only at the few big section changes).
   Same message: text must be precise, no italic display type or tilted stickers, and apply `antislop-ui` and
   `antislop-copywriting` BEFORE the first render (no glossy tiles, glass, glow, made-up metrics). This replaces the
   "every animation has a sound" ask above.
8. Mascot: at most 3 scenes (hook, one tip/myth, CTA), bottom-right, lip-synced from the VO (`vo.py` makes
   `mouth_env.js`). A static mascot without a moving mouth is a defect.
9. The user's personal recordings, VO and extracted frames stay local: keep `assets/rec/`, `assets/vo/`, `assets/frames/`
   in `.gitignore`; commit only code, specs and public captures.

## Steps
**1 Brief** (max 3 questions, only what is missing): topic, length (30/60/90 s), CTA. Save `brief.md`.

**2 Script (G1).** Account skills `researchq-script-intelligence` (BRAND_VOICE + HOOK_AND_ANGLE_PLAYBOOK), `rq-script-konten`,
`hook-viral-researchq`. Skeleton (user's fixed format, see "Script format"): hook claim (< 2 s) -> ask to save + follow ->
value beats -> how-to (if a tool) -> end CTA: follow + comment -> handle + logos.
Deliver the script as plain copyable lines without timestamps (the user generates VO from it) plus a Manus/TTS voice
prompt when asked. Beat table: `# | VO line | scene type (style spec catalogue) | real asset | mascot`. List every
factual claim to verify; never invent numbers. Ask about SFX here.

### Script format (user's standing request, 2026-12-27)
Every new Short script, in this order, unless the user says otherwise for that video:

| # | part | length | what it says |
|---|---|---|---|
| 1 | Hook | 0-2 s | one claim or problem; VO and text from the first frame |
| 2 | Early ask | 1 short line (~2-3 s) | **save + follow**, tied to what this video gives; never the generic "save dulu, follow biar nggak ketinggalan" (user rejected it, 2026-12-27) |
| 3 | Content | most of the video | teaching first, product mention light and late |
| 4 | End CTA | 3-5 s | **follow again + comment**, with a concrete thing to type ("Follow ya, terus komen 'MAU' kalau butuh panduannya.") |

- Vary the wording of parts 2 and 4 between videos; keep one line each. Never reuse the line of the previous Short
  (check the latest `video/*/naskah*.md`). Tone: casual, a bit humorous, like talking to a friend.

**Part 2 pool (save + follow).** Favourites the user picked on 2026-12-27:
1. "Save videonya, nanti pas ngerjain kamu bakal nyari ini lagi. Dan follow akun ini ya."
2. "Kamu pasti lupa kalau cuma ditonton. Simpan, dan follow biar kita ketemu lagi."
3. "Save buat nanti, follow buat lanjutannya."
4. "Simpan dulu. Follow, masih banyak yang belum dibahas."

Humorous variants (same request; write new ones in this voice too):
5. "Save dulu. Otak kita suka sok-sokan bakal ingat. Follow sekalian."
6. "Disimpan ya, jangan cuma janji 'nanti aku cari lagi'. Follow juga."
7. "Tombol save-nya nganggur, kasihan. Pencet, terus follow."
8. "Simpan, biar nanti nggak nanya temen 'video yang itu mana ya?'. Follow juga."

**Part 4 pool (follow + comment).** Swap the question for one that fits the video:
- "Udah sampai sini, sayang kalau nggak follow. Komen juga: kamu tim mana?"
- "Yang belum follow, masih keburu. Komen satu kata aja juga boleh."
- "Nonton sampai habis berarti kita udah temenan. Follow, terus komen."
- "Komen bagian mana yang paling bikin pusing, siapa tahu jadi video berikutnya. Follow ya."
- Only ask for a comment keyword if the user will really send what it promises.
- On screen: a small Save + Follow chip at part 2, Follow + Comment chips at part 4; real platform icons, no emoji.
- Sales Shorts: "link di bio" is added after part 4 only when the user asks for it.

**3 Capture plan.** Real assets into `video/<slug>/assets/`: GitHub via Playwright (hosts github.com,
github.githubassets.com, avatars/camo.githubusercontent.com must be allowed), then crop the parts that carry the
claim (star count, About text, section). Logos: npm `simple-icons` or `video/assets/logos`. Missing asset = ask the user
for a screenshot/recording, never placeholder art. Sources in `assets/SOURCES.md`.

**4 VO and timing (after the user sends the VO).** Copy to `assets/vo/vo_full.wav`, run
`python3 video/engine/shorts/vo.py video/<slug>`: loudness, speech spans, `mouth_env.js`. Map script phrases onto
the spans in `vo_phr.js` (`|` = chunk break, `*key*`). Words inside a span are placed by syllable weight (no ASR model;
ask before downloading one).

**5 Spec + G2.** Write `spec.js` with scenes from the catalogue, times from `wt('word')`. Render 4-8 preview frames
(`render.js ... shot`), show a contact sheet, fix overlaps. Check against the reference look checklist (style spec top).

**6 Build.** `bash video/engine/shorts/build.sh video/<slug>` (prep clips, SFX cues, mix, render, encode, loudness).

**7 QA (max 3 loops).** Contact sheet at every scene start and +0.5 s, plus a 15 fps strip across 2-3 transitions.
Check: frame count = total x 30, no text overlapping text or cards (watch the caption reflow mid-animation),
real assets sharp, mascot mouth moves, first word < 0.3 s, -14 LUFS / TP <= -1 dB. Say plainly that audio was not heard.

**8 Export (G3).** MP4, publish notes (caption, tags, attribution when the source licence needs it, claims to verify),
thumbnail frame. Commit code/spec, push.

## When the user says it does not look like the reference
Do not argue from the spec: extract 2 s contact sheets and 15 fps filmstrips of the reference around its transitions,
list the concrete differences (layout, type sizes, motion, transitions, audio), fix them in the engine (not per video),
update this skill and the style spec, and re-render.

## Look v3 "clean" (user reference New_Style.mp4, promo-yt1-v3)
Engine `video/engine/clean/` (`build.sh video/<slug>`, `render.js <dir> shot|sfx|srt`). Audit with numbers in `video/promo-yt1-v3/AUDIT.md`.
- Transitions: overlapping whip (old layer ±520 px + vertical motion blur, new layer from the other side), `tr:'up'|'down'|'zoom'|'cut'` per scene; never blur-fade to an empty frame.
- One hero holds 3-8 s; swap its content in place with `until` (exit up + blur) instead of a new scene per VO line. Camera keyframes `cam:[[t,scale,dy]]` point at the element being spoken about.
- Typography: per-word rise by default, `letters:true` per-letter drop for a single emphasised phrase, number tiles slam in and count (`from`/`to`) with odometer blur.
- Captions at `capY` 1330 with the English line (`SPEC.en`) as plain text below: the bottom ~25 % is covered by platform UI. Mascot grounded at the bottom-right edge, never floating.
- Background #FDFDFD → #ECECF1 (cool), soft shadows; optional music bed `music.json` (-19 dB, sidechain ducked) so pauses are not silent.
- Measure against the reference before claiming a match: `diff.py`-style motion signal (ref mean 1.65, 50 % moving frames) and audio floor (ref p5 -41 dBFS).
