# V5 + V6: the "node" language, combined into the ResearchQ vertical style (2026-12-27)

The user sent two vertical Shorts together and said: "Kalau w kasih 2 bukan berarti u malah pake 1 doang! U bisa combine dan buat dna style kita! Sfxnya juga bisa combine beberapa dari video itu." So this file reads them as ONE language. Every technique below says where it comes from (V5, V6 or both), and section 5 says which parts become the ResearchQ style. Neither video is copied: no creator name, mascot, copy or end card.

- **V5** "You can now use Claude to build a voice AI that talks to your real customers": 1080x1920, 30 fps, 104.5 s, 1.05 Mbps, English voice.
- **V6** "5 free GitHub tools that replace expensive paid software": 1080x1920, 30 fps, 90.3 s, 1.32 Mbps, English voice.

Both files are local only and are not in the repo. Tags: [M] measured by script, [O] observed on frames (1 fps sheets for the whole of both videos, and 6 fps strips at V5 2.6 / 9.4 / 16.8 s and V6 5.4 / 18.6 / 81.0 s), [E] estimate, [?] unverifiable. Audio was measured with `analyze_media.py` and earshot, never listened to.

**Language.** It is a third language, profile `short_node` in `../dna.json`. It is calmer than V1-V3 (hard cut every 1.2-1.7 s), and it does not use V4's hidden seams. Instead it keeps one light grey stage and builds a small **node diagram** on it, one element at a time, timed to the voice. Do not mix it with `short` or `short_flow` in one video.

## 1. Arc

| | V5 (one product, explained) | V6 (listicle of 5) |
|---|---|---|
| hook | 0-3 s: mascot icon + 3-line caption, last line a black pill "to your real customers" | 0-2 s: icon network around a center node + "5 free tools on" + black GitHub pill |
| promise | 3-10 s: person node, dotted stem, mascot node: what it does | 2-6 s: 5 product icons in a ring: "that replace expensive paid services" |
| body | how-to (URL types itself, API key, paste into Claude Code), then "3 layers" as 01/02/03 dark pills, each opened into its own diagram | five blocks "Number 0N / Name" with the item icon on a stem over the GitHub node, then a real screenshot card plus a checklist of benefits |
| proof | real dashboard screenshots, one stock photo of a call center, a robot photo | real product screenshots, a price card ($90/yr) to show the cost it replaces |
| CTA | "Comment VOICE and I will send you the direct link" | "Comment HUMAN", product mockup |
| end | logo + "make sure you follow ..." + "the system only sends it to FOLLOWERS" | same end card |

## 2. Measured

| metric | V5 | V6 |
|---|---|---|
| hard cuts / soft changes [M] | 22 / 14, scene changes 20.7 per min | 19 / 14, scene changes 21.9 per min |
| shot median / max [M] | 2.5 / 7.13 s | 2.42 / 6.43 s |
| motion events [M] | 0.49 per s, 1 s windows covered 0.39, longest gap 7.13 s (a slow push on one icon, 60-69 s) | 0.98 per s, coverage 0.60, longest gap 4.73 s |
| sharpness edge p99 [M] | 71.8 | 97.6 |
| loudness [M] | -14.0 LUFS, LRA 4.4, TP +0.4 (re-encode, not a target) | -14.0 LUFS, LRA 1.2, TP -1.1 |
| non-voice cues [M, lower bound] | 0.42 per s, high-band share 0.64 | 0.38 per s, high-band share 0.71 |
| background [M] | #EFEFEF dominant (82 %), corner colour #F0F0F0 in every shot | same stage |
| music bed [M, earshot] | music under the voice from 0.0 s to the end (house, glitch hop, funk sections) | same (future bass, house, glitch hop) |

Motion events are under-read for both: word-by-word captions and slow pushes are small changes for the detector [E].

## 3. Techniques [O] unless tagged

**Stage and objects**
- One flat light grey stage, #EFEFEF to #F0F0F0 [M]. No gradient, no texture, no background motion. Both.
- **Node tile**: a round white tile with a soft drop shadow, holding one icon or logo. Shadow below and to the right, blur about 30-40 px [E]. Both: V5's person and AI chip, V6's tool icons and the GitHub node.
- **Stem**: a thin dark grey line, 3-4 px [E], that joins two nodes vertically. It draws downward while the child node pops in. V5 0:03-0:09 uses a dotted variant (three dots) between the caller and the agent. Both.
- **Branching tree**: one node with 2-3 children on diagonal stems. V5 0:45-0:49: settings gear, agent, then three model logos, then a globe.
- **Ring**: 5 icons on a circle with a faint dotted ring. V6 0:02-0:05.
- **Network**: a center node with small blurred, coloured satellite dots on lines. V6 0:00-0:01, the hook.
- **Rising anchor**: a large node (the GitHub cat in V6) sits half below the bottom edge and rises about 80 px [E] when each "Number 0N" block starts (V6 5.6-7.1 s), carrying the item icon on a stem. It works as a repeated chapter marker.
- **Dark pill stack**: black rounded bars "01 02 03", stacked with about 24 px gaps [E]. They come in one by one. Then the stack collapses to the active bar ("01"), and a stem drops from it into that layer's diagram. V5 0:30-0:51.
- **Screenshot card**: a real app screenshot, dark or light, with rounded corners and a big soft shadow, on the grey stage, upper half of the frame. Both.
- **Phone row**: three phone mockups side by side, each with a different clip. V6 1:04-1:12.

**Type**
- **Caption block** under the object, centered, 2-4 lines, black on grey.
- **Two weights in one sentence**: filler words regular and small, key words bold and larger (about 1.3x [E]): "you can now use **Claude** to build an **AI** that talks". Both.
- **Word arrives grey, then turns black**: each new word appears light grey and a little lower, then darkens and settles as the next word comes (strips V5 2.6 s, 16.8 s). Both.
- **Black pill word**: the payoff phrase sits in a black pill with white text ("to your real customers", "GitHub"). Both.
- **Tracked-in name**: a product name appears letter-spaced wide and pale, then the tracking closes and it goes bold over about 0.5 s ("U p s c a y l" to "Upscayl", V6 6.0-6.6 s [O, 6 fps strip]).
- **Italic line**: a whole line in italic for a turn in the story ("for your service based business", "and it is here right now"). V5.
- **Checklist rows**: a small icon (✦ sparkle, ✕ circle, a platform logo) plus a label, added one row per spoken item. A row arrives grey, then turns black. Both: V5 "Emotion / Style / Age / Accent", V6 "No subscription needed" and "Windows / Mac / Linux / Android / iOS".
- **Typed URL**: a search bar zooms up to full width, and the URL types itself letter by letter (V5 9.6-11.9 s).

**Transitions**
- **Hard cut** on the grey stage is the default (22 / 19 cuts [M]). The stage stays the same, so a cut reads as "the next diagram".
- **Blur dissolve** for a section turn: the whole frame blurs out and the next text sharpens in, about 0.3 s [O, 6 fps]. V5 18.2 s ("and the whole thing is running" to "Simple"), V6 82.3 s (ebook to the next page).
- **Stack collapse**: the 01/02/03 stack becomes one bar (V5 0:33).
- **Slow push on one icon**: a 6-9 s hold on one big node while the caption builds (V5 60-69 s). It is the one long hold in the language.

**End**
- The CTA keyword is shown huge in quotes ("VOICE", "HUMAN"), with the offer in small text under it.
- The end card is the brand logo plus a follow line.

## 4. Sound [M, earshot; descriptions are earshot's labels, not listening]

- **Music bed under the whole voice** in both videos, at the same loudness as the voice section (V5 -14 LUFS for the house section, V6 -14 LUFS for every section). The music changes style at chapter turns (V5 48.0 s, 65.4 s, 70.5 s, 75.7 s; V6 13.3 s, 56.3 s, 63.6 s, 76.7 s).
- **Tonal notes** (glockenspiel, celesta, plucked string) on pops and list rows. V5 19.58, 63.0, 97.1; V6 18.95, 38.2, 65.4, 66.5, 76.7.
- **Notification ding** on a payoff. V5 56.96; V6 68.6, 74.9.
- **Swell into the cut**: a level peak 93-123 ms BEFORE the cut, rising 22-26 dB (V5 26.2, 29.6, 36.0, 44.9 s). This is a riser or whoosh timed to land on the cut.
- **Sub drop** on a big reveal. V5 19.58 (the "Simple" blur reveal), V6 7.35 (the first tool screenshot after "Number 01").
- **Bubble pop and mouse click**, rarely: V6 34.15 (click), V6 85.4 (pop).
- 23 to 41 % of the cuts carry a cue close to them (`near visual` 0.23 / 0.38 [M]). So not every cut has a sound; the sound goes to reveals and list rows.

## 5. ResearchQ style = V5 + V6 combined (what we take, what stays ours)

| element | from | ResearchQ version |
|---|---|---|
| stage | both | flat #F2EFE9 warm grey (the brand paper tone, `ATURAN-VIDEO` palette) in place of the cold #EFEFEF, so it stays ours and stays bright |
| node tile + stem | both | white round tile, soft shadow, 3 px #1B1A18 stem drawn top-down; dotted stem for "talks to" relations (V5) |
| tree / ring / network | V5 tree, V6 ring and network | the hook uses a network or ring (V6); explanations use trees (V5) |
| rising anchor | V6 | our mascot or a brand node rises from the bottom edge at each numbered step |
| numbered blocks | V6 "Number 0N" + V5 dark pill stack | "01 02 03" black pills in a stack; the active one drops a stem into its diagram |
| captions | both | two weights, grey-to-black word arrival, black pill for the payoff word, accent #EE6A1F for one word per screen at most (our one accent) |
| product names | V6 | tracked-in name |
| checklists | both | icon + label rows, one per spoken item, each with a tonal note rising in pitch |
| proof | both | real screenshot cards with big soft shadows; never a drawn UI |
| cuts | both | hard cut by default; blur dissolve only at a section turn (at most 2 per Short) |
| CTA | V5 + V6 | keyword in big quotes plus the offer line; the end card is `@researchq.id`, not a creator logo |
| sound | V5 + V6 | music bed only if the user asks (current rule `ATURAN-VIDEO` section 5: no music unless asked); SFX map below |

**SFX map (user's library only; one file per kind of event)**

| event (reference source) | user file |
|---|---|
| node, row or list item pops (tonal notes, V5 + V6) | `SFX 2/UI - Nada Notifikasi HP 02.mp3` (earshot: kalimba note, Bb3), pitched up a step per item |
| payoff or "ok" (ding, V5 + V6) | `correct sfx.mp3`; `Notification Bell Sound Effect` as an alternative |
| swell into a cut, landing ON the cut (V5) | `SFX/Music/mixkit-fast-small-sweep-transition-166.wav` (uplifter sweep, 0.78 s), starting 0.7 s before the cut |
| big reveal (sub drop, V5 + V6) | `MY PACK/Random Mix/Sub Drop.mp3` |
| card or screenshot enters | `UI - Tombol UI Sentuh Kaca Halus.wav` (tap) |
| button or pill | `Pop Bubble Sound Effect.mp3` |
| cursor click (V6) | `mouse click.mp3` |
| typed URL | no keyboard sound (rule); a soft tap when the bar lands |
| music bed, if asked (V5 + V6) | `SFX/NO COPYRIGHT MUSIC/Tropic Fuse - French Fuse.mp3`, about 18-20 dB under the voice [E] |

## 6. Caveats
- Two videos from one creator family are one sample of this language, not a population. The bands in `short_node` are those two plus margin [E].
- Easing was not measured per element. Durations come from 6 fps strips (+-0.08 s).
- The music style labels are earshot guesses ("house music?"). Only "there is music under the voice throughout" is solid.
- V5's longest motion gap (7.13 s) is a deliberate hold. The profile warns from 5 s so our Shorts stay denser, which the user asked for on 2026-12-27.
