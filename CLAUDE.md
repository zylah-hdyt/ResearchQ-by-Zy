# MyFi (ResearchQ-by-Zy)

Bilingual (ID/EN) personal-finance web app: React + Vite + TypeScript in `app/`, Supabase (Postgres + Auth + RLS)
in `supabase/`, deployed on Netlify (`netlify.toml`). Product/architecture docs live in `docs/`
(PRD, DATABASE_SCHEMA, COMPONENT_ARCHITECTURE, ROADMAP, AUDIT, BRAND); start with `README.md`.
Run: `cd app && npm install && npm run dev` · tests: `npm test` · build: `npm run build`.

The knowledge graph (`graphify-out/`) is rebuilt automatically at every session start by
`.claude/hooks/graphify-setup.sh` (installs the `graphifyy` CLI if missing). Use it before grepping.

Session memory: the `claude-mem` plugin is enabled for this project (`.claude/settings.json`) and installed by
`.claude/hooks/claude-mem-setup.sh` (local-only, cloud sync and telemetry off). Past-session context is injected
automatically; search it with the claude-mem MCP tools or `npx claude-mem search <query>` before re-deriving things.

Token saving: the `caveman` plugin (skill/voice only, NOT the caveman CLI proxy) is enabled in `.claude/settings.json`.
Replies stay short; code, commands, paths and errors stay exact. User can say `stop caveman` / `/caveman` to toggle.

## Skill routing (use automatically, do not wait to be asked)
- Codebase questions / "where is X" / architecture -> graphify first (see below), never blind grep.
- UI polish, animation, motion, gestures, mobile feel -> `emil-design-eng`, `animate`, `animation-performance`, `gestures`, `mobile-native`; review UI -> `review-animations`, `break-ui`; visual design/system -> `ui-ux-pro-max`.
- Anything about past work, "did we do this before", decisions -> claude-mem `mem-search` before re-deriving.
- ANY 16:9 YouTube video, thumbnail or revision for NotYourLecture -> read `nyl-style-dna` FIRST (the user's approved look), then the skills below. GSAP animation -> `gsap-*` skills.
- ANY video (Short, TikTok, Reels, YouTube long form, promo, audit of a render, new reference video) -> invoke `researchq-video-intelligence` FIRST: it holds the approved production standard (Reference DNA from 3 measured references, `dna.json`), the storyboard/spec generator and `check_standard.py`. Then the format skill below builds it; its checker must pass before a render is handed over.
- Vertical Shorts / TikTok / Reels (<= 90 s) -> invoke `rq-shorts-video` FIRST (RQ Shorts Video; look v2 in `video/references/shorts-style-spec.md`, engine `video/engine/shorts/`).
- 16:9 YouTube video -> invoke `rq-yt-video` FIRST (RQ YT Video; look spec in `video/references/youtube-style-spec.md`). Also read `.claude/skills/researchq-video-intelligence/production/long-form-visual-standard.md` (anti-slideshow rules, reference ledger from ALL references approved at G2, measured acceptance). Never base a look on one reference; audience is general, not skripsi-only.
- Any other video/content topic or idea (script, hook, animation, 3D, render) -> invoke `rq-video-pipeline` FIRST. It runs the ordered pipeline and reads vendored third-party skills from `.claude/video-skills/` (not auto-listed; look up with `grep -i <word> .claude/video-skills/INDEX.md`, read one SKILL.md per stage). Static ResearchQ copy/carousel work -> `researchq-*`, `rq-*`, `carousel-instagram-content-creator` account skills.
- YouTube channel craft (script/hook, title+thumbnail, retention, chapters, SEO, Shorts cutting, comments, plan, audit) -> vendored `yt-*` skills (`/yt-script`, `/yt-package`, `/yt-retention`, `/yt-chapters`, `/yt-seo`, `/yt-shorts`, `/yt-edit`, `/yt-comment`, `/yt-plan`, `/yt-viral`, `/yt-audit`; source in `.claude/skills/_yt-agent/SOURCE.md`). They only write; never upload. Video building stays `rq-yt-video`.
- Thesis/skripsi help (BAB 1-4, SmartPLS, SPSS, abstrak, sidang) -> the matching account skills (`problem-master`, `theory-master`, `method-master`, `bab4-writer`, `smartpls-doctor`, ...).
- Any UI, page, slide or video frame design, and on-screen copy -> also apply the vendored `antislop*` skills (`.claude/skills/antislop*`, MIT, source in `antislop/SOURCE.md`).
- Ignore `trader-*`, `gmgn-*`, `write-swift`, `animate-expo` unless the user explicitly asks for trading, crypto, Swift or Expo work.
- ANY on-screen text or subtitle (title, caption, kinetic type, text card, SRT) -> also invoke `cinetic-studio` and follow "Text and subtitles" below. Remotion / React films or the ready-made type moves -> `cinetic`.
- Keep replies short (caveman plugin); full sentences only for warnings and irreversible actions.

## Text and subtitles (user rule, 2026-12-29)
Whenever a piece has on-screen text or subtitles, use `cinetic-studio` (vendored in `.claude/skills/`, MIT).
Read before designing the text: `.claude/skills/cinetic/references/type.md`, `.claude/skills/cinetic/references/motion/text.md`,
`.claude/skills/cinetic-studio/references/motion-design.md` ("Put the words inside the action").
It guides how words are sized, broken, placed and animated. The user's own rules win wherever cinetic differs:
- No music bed unless the user asks (cinetic asks for one); no marker-scrawl or paper-rip SFX. Success dings stay.
- Shorts: title >= 72 px, body >= 44, label >= 32, one focus >= 110, <= 8 words a screen, x 80-920 and y 220-1470, upright.
- Shorts: no SRT file and no burned-in subtitles (user rule, 2026-12-29).
- Approved ResearchQ / NotYourLecture looks, brand fonts and colours stay, including heavy headlines on covers and thumbnails.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, use the graph before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. For a precise structural lookup, run a terse `file:line` command — `graphify def NAME`, `graphify callers NAME` / `graphify callees NAME` (add `--depth 3` for callers of callers), `graphify chain FROM TO`, `graphify importers FILE`, `graphify tests NAME`, or `graphify outline FILE`; `callers` already cross-checks with rg, so do not grep again to confirm. Use `graphify query "<question>"` for a broad question about how a feature spans files. Read raw files only for the lines these commands point to. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.

## Video tools (installed every session by `.claude/hooks/video-tools-setup.sh`)
FFmpeg (`~/.local/ffmpeg`), yt-dlp, Remotion + HyperFrames CLI (`video/tools`, run with `cd video/tools && npx remotion|hyperframes ...`), faster-whisper (`python3 -I video/tools/whisper_words.py <audio> --lang en|id|auto`; `--lang` is required, no silent default).
Use the Chromium in `/opt/pw-browsers` (the hook exports `PUPPETEER_EXECUTABLE_PATH`); Remotion needs `--browser-executable`, `--gl=swangle`. YouTube is blocked by the network policy, so yt-dlp cannot fetch it here. HyperFrames sends usage telemetry (blocked hosts, harmless): do not run its `events`/feedback commands without the user's OK.
