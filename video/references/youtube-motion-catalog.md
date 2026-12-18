# YouTube reference motion catalogue (icons, transitions, animations)

Measured on 18 Dec 2026 from the 3 uploaded reference videos (same set as `youtube-style-spec.md`), frame by frame:
1 fps contact sheets for the whole video plus 6-10 fps filmstrips around every motion event (frame-difference peaks).
Files stay local (not in repo). R1 = iso explainer 57.9 s (1280x640), R3 = iso explainer part 2 37.1 s (1280x640),
R2 = 3D promo collage 47 s (1280x720). Times are seconds in the reference; durations in frames at 30 fps (f).
Reference creator branding, watermark text and their specific companies are NOT copied: the pattern is copied,
the content becomes ResearchQ's topic with official logos of that topic.

## A. Icon and element inventory (YT-A, R1 + R3)

| # | Element | Look | Used for |
|---|---------|------|----------|
| I1 | App icon tile (front view) | Rounded square 1:1, radius ~22 %, solid fill (indigo `#5D5BE4` or near-black `#151515`), white glyph (letter or line icon such as sparkle), soft drop shadow below | Introducing a subject ("Stripe", "AI startup") |
| I2 | Icon label | 2 words under the tile, ~1.8 % H, bold first word + grey second word; words appear in sync with the VO | Name of the subject |
| I3 | Context toast | Small white card attached to an icon corner: green check + "Payment received +$49.00"; blue pill "Write my investor update"; red dot + "Service shut down" | One-line proof/story beside an icon |
| I4 | Venn circles | Two circles centred on the icons, left lavender fill + indigo stroke, right grey stroke; black dot with white "?" in the overlap | "What do A and B have in common?" |
| I5 | Isometric hero tile | Same icon turned iso (rotateX ~55 deg, rotateZ -45 deg) with thickness and shadow | Persistent hero object |
| I6 | Base plate | Larger iso plate under the hero tile. Materials: white glass, iridescent gradient (blue to violet to pink to orange), matte black with PCB traces | "Built on top of ..." |
| I7 | Decals on plates | Official logos lying flat on the plate (card networks, AI model logos) | What the plate stands for |
| I8 | Ring pulse | 1-2 indigo ellipse rings in the iso plane growing out from the base, fading | Winner / emphasis |
| I9 | Feed card stack | White rounded cards (source icon + micro source line + one sentence) with the key word replaced by a blurred grey or lavender redaction pill | "A word you hear constantly" |
| I10 | Black pill tag | Near-black capsule, white bold text ("Wrapper", "A model = the AI brain"); small version used as a sticker rotated ~8 deg on an icon corner | Naming a concept |
| I11 | Leader line + label | Thin dark line with dot end from a label to a layer; label = bold line + tiny grey sub line | Exploded diagram callouts |
| I12 | Exploded stack | Hero tile on top, blue capsule connector in the middle, gradient tile below, 2-6 layers separated vertically | "How it is built" |
| I13 | Badge | Green circle with white check (or grey circle with X), on an icon corner | Yes / no verdict |
| I14 | Comparison table card | White panel, column header icons, rows with label + check/X per column; done rows get grey + strikethrough; the active row gets a lavender background; empty answer = dashed pill that becomes a black pill "?" | Comparison and "the real problem" |
| I15 | Layer stack | 6 white glass layers stacked, layer 02 iridescent; left index "01-06" in grey with grey bars; right bracket + label "Every X is built on these six" | Chapter map |
| I16 | "New game" pill | Black pill with play triangle, top right | Starting an interactive thought experiment |
| I17 | Selection outline | Indigo stroked diamond in the iso plane travelling layer by layer | "Pick any layer" |
| I18 | Logo grid | 2x3 (or rows of 4) small white rounded tiles with official logos, tiny grey name below | Listing companies/tools |
| I19 | Section header | Micro label "LAYER 01" (tiny grey caps) + big bold title (~6 % H); before the title, grey skeleton bars hold its place | Chapter start |
| I20 | Chip on board | Black PCB plate, silver die with gold pins, traces; cores grid lights up indigo cell by cell | Hardware / compute |
| I21 | Math bubbles | Small white pills with tiny formulas ("0.82 x 0.13") popping around the chip | "Billions of tiny problems" |
| I22 | Big counter | Bold number (~3.5 % H) with tiny grey caption, last digits roll with vertical motion blur, ends on "2,400,000,000+" | Scale |
| I23 | Dark info pill | Black rounded card with indigo round icon + 2 lines ("First made for / video game graphics") | Side fact |
| I24 | Chat card | White card: blue user bubble at top right, answer line with "..." dots then text, app icon at left | "Every time you ask an AI" |
| I25 | Input cards | White cards with coloured round icons (Text blue, Code violet, Images green), dotted curved connectors in matching colours into the tile; tile shows a thin neural mesh overlay | Training data |
| I26 | Amber pill | Yellow-amber pill with a dark icon ("For rent") above the hero | Business model tag |
| I27 | Option cards | White cards joined to the hero by dotted elbow connectors; skeleton text first, then "API" in indigo with key icon, small black round icon at right | Branches / options |
| I28 | Flow diagram | App icon (indigo, car glyph) -> blue request bubble travels -> "The model" card (white, indigo header bar, gradient brain icon) -> white answer bubble returns | Request/response |
| I29 | Token chips | White panel "You pay per ____": each word of a sentence becomes a small grey chip, rows "IT READS" / "IT WRITES" | Tokens / pricing |
| I30 | Watermark | Tiny grey text centred at y ~94.8 % | Channel handle (ResearchQ slot) |

## B. Transition catalogue (YT-A)

| # | Name | Exact behaviour | Timing |
|---|------|-----------------|--------|
| T1 | Pop-in | Element scales 0.3 -> 1.12 -> 1.0 with motion blur on the way in, opacity 0 -> 1 | 6-9 f, ease-out back |
| T2 | Fly-in from side | Element enters from the right (or left) edge with horizontal motion blur, slight overshoot, then settles | 6-9 f |
| T3 | Flat to iso morph | Front-view icon rotates into the iso pose while its label fades out; shadow moves under it | 12-15 f |
| T4 | Plate rise | Base plate fades in and rises ~4 % H under a tile, scale 0.9 -> 1 | 9-12 f |
| T5 | Winner / loser | Winner grows 1.3x and moves to centre; loser desaturates to grey, shrinks ~0.6x and moves back | 12-15 f, then ring pulse (I8) 24 f |
| T6 | Whip pan | The whole composition slides left (or right) ~60 % W with strong horizontal blur (40-60 px), the next composition slides in from the other side; the hero may appear twice (ghost) mid-move. Caption block goes grey 3 f before | 6-9 f |
| T7 | Card push stack | New card slides in from the top of a stack with blur; older cards shift down one slot | 6-9 f per card |
| T8 | Morph to pill | Cards blur and fade while a black capsule grows out of their centre; its text then tracks in (wide spacing -> normal, grey -> white) | 9 f + 12 f |
| T9 | Pill to tag | Big pill shrinks and flies up to become the small tag above or on a corner of the next icon; the icon grows from a dot with overshoot | 9-12 f |
| T10 | Explode | Tag detaches to the left and a leader line draws towards the tile; layers slide out below the tile one by one, each with its leader line and label | 6 f stagger |
| T11 | Badge pop | Green check scales 0 -> 1.2 -> 1 on an icon corner | 6 f |
| T12 | Table build | Panel slides in from the left with blur; row label types in, check marks pop per spoken word; a done row turns grey and gets a strikethrough; a new row slides in with a lavender highlight | 6-9 f per step |
| T13 | Push-in to detail | Camera zooms 1.0 -> 2.2 on one element ("?" pill, chip) with zoom blur, then cuts or blurs to the next scene | 12-15 f |
| T14 | Stack build | Layers appear under the hero one by one from below with fade (3 f stagger); index numbers and bars fade in staggered on the left; the bracket draws on the right | 18-24 f total |
| T15 | Layer scan | Indigo outline travels up the stack one layer per 4-5 f, then fills the top layer lavender | 24-30 f |
| T16 | Blur dissolve to chapter | Camera pushes in on the bottom of the stack while blur grows to ~30 px; scene resolves from blur into a single white tile + section header skeleton | 15-18 f |
| T17 | Skeleton to title | Grey skeleton bars fade; title letters appear scattered and grey with wide spacing, then settle into the bold black word left to right | 12-15 f per line |
| T18 | Material swap | White tile spins (fast rotate with motion blur) into a black tile; the chip scales in on top and its traces draw on | 6 f + 9 f |
| T19 | Header dock | Big section title shrinks to ~45 % and moves up-left with a short blur when new content arrives | 9 f |
| T20 | Card grow + type | Chat card grows from a point; blue bubble grows in width as if typed; answer shows "..." then text | 9 f + 12 f |
| T21 | Counter roll | Number counts up; the last 3-4 digits roll with vertical motion blur; ends on a rounded final value with "+" | 60-75 f |
| T22 | Drop on top | AI tile drops from above onto the chip, small bounce, chip cores light up indigo | 9 f |
| T23 | Logo per word | Each company logo tile pops (T1) on the frame its name is spoken; the row wraps to a second line | 6 f each |
| T24 | Group exit by push | The logo group and header blur and fade while the camera pushes in slightly; the hero stays | 9 f |
| T25 | Connector draw | Dotted curved connectors draw from the input cards into the tile, each in its card's colour; mesh overlay fades in on the tile | 12-15 f |
| T26 | Hard cut to new diagram | Used only at a new chapter idea (2 in R1, 2 in R3): cut on a caption gap | 0 f |
| T27 | Travel bubble | Request bubble starts as a thin blue line next to the app and grows into a pill near the model; answer bubble pops back near the app | 9 f + 9 f |
| T28 | Token chips | Every spoken word adds one chip in the panel, in reading order | 3-6 f each |

Captions (all YT-A scenes): sentence block, a new word every ~6 f, newest word starts light grey then darkens over 4-6 f,
key words bold, accent words indigo (or one brand word orange). The block fades to 50 % grey about 3 f before a transition and is gone at the cut.

## C. YT-B extras (R2, 3D promo collage)

| # | Name | Behaviour | Timing |
|---|------|-----------|--------|
| B1 | Opening dolly | Camera dollies in over a grid-paper background with blurred peach bokeh; 3 portrait posters rise from below one after another with motion blur and settle side by side | 3 f stagger, 30-45 f |
| B2 | Living posters | Inside each poster a small loop plays (ball rolls, brain zooms, puzzle piece pushed, headline letters wipe in) | continuous |
| B3 | Social logo drop | Glossy 3D app logos drop from the top onto the posters, bounce, staggered | 3 f stagger, 9 f |
| B4 | Fly-through | Camera flies into the hole/eye of the centre poster (match cut into the next shot) | 15 f |
| B5 | Defocus cut | Frame defocuses to ~25 px blur, new 3D scene (falling money bills, green ribbon) resolves from blur; script title (dark) + yellow 3D bold word | 9 f out + 9 f in |
| B6 | Silhouette desk scene | Rim-lit silhouette at a monitor showing a real screen recording, clock with fast-spinning hands (time passing), slow push and pans between monitor close-up and wide | 2.6-4 s per shot |
| B7 | Screen flash | Monitor flashes white, collapses to a lens-flare dot, then script text types on the black screen with one gold word | 6 f + 12 f |
| B8 | Neon script | Glowing cyan script phrase on deep navy radial bg; exits by blur | 30-45 f |
| B9 | UI window swarm | Bold white caps title drops from the top; dark UI windows fly in from all edges with parallax, slow push | 30 f |
| B10 | Light-bar wipe | Vertical cyan neon bars sweep horizontally across the frame and reveal the next (pale blue grid) scene | 9 f |
| B11 | Tiles from dots | Three navy glossy tiles grow from dots (scale 0 -> 1, centre tile bigger), caps text fades in per word, one word cyan | 3 f stagger, 12 f |
| B12 | Tile to poster morph | Tiles cross-dissolve into 3 new posters of the same size | 9 f |
| B13 | Pull-back reveal | Starts in a close-up of a frosted-glass card ("master prompt"), camera pulls back until it is a small card on a gradient grid | 18 f |
| B14 | Icon workflow | Blue pill title, glossy 3D icon chips pop in staggered (STYLE, WORLD, SCRIPT, VISUAL SYSTEM), purple curved connectors draw down to a round blue "1h" badge | 3 f stagger |
| B15 | YT-B captions | Yellow bold outlined small text, 2-3 words, bottom centre, changes per phrase (no grey tiers) | per phrase |

## D. Audio
No music and no SFX detected in any of the 3 (see `audio-spec.md`). Voice only.

## E. How to rebuild these
- Engine: HyperFrames/HTML `render(t)` like the Shorts engine (`video/engine/shorts/`), 1920x1080. Iso = CSS 3D
  (`rotateX(55deg) rotateZ(-45deg)`) on layered divs with `translateZ` for thickness; blur = CSS `filter: blur()` driven by velocity;
  whip pan = translateX of a scene wrapper + `blur(x)`; push-in = scale of the scene wrapper with blur.
- Logos: npm `simple-icons` (official marks), app glyphs: Octicons/Lucide. Never draw fake versions of real logos.
- Materials: white glass = white gradient + inner highlight + soft shadow; iridescent = linear gradient `#7AA7FF -> #A77BF3 -> #F49DB5 -> #F7B38A`
  with a 20 % white sheen; black = `#141414` top, `#000` side.
- Fidelity check: render the same beat and compare frames at equal timestamps (layout + SSIM); report the measured number only.
