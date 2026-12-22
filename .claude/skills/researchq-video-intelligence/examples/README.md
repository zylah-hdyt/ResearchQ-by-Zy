# Examples

- `../templates/storyboard.example.json`: complete storyboard (6 shots) using every primitive once.
- `../templates/words.example.json`: voice word times for it (synthetic; stands in for `whisper_words.py` output).
- `dna-demo/`: the same storyboard as an executable clean-engine project (`spec.js`, `vo_phr.js`), copied from `video/dna-demo` by `scripts/package.sh`. In the repo: `node video/engine/clean/render.js video/dna-demo 3`, encode with ffmpeg, then `check_standard.py ... --silent-ok`.
- `../templates/remotion/`: the Remotion project (`Root.tsx`, `Demo.tsx`, `Primitives.tsx`).
Measured result of the demo render (2026-12-20, no audio): scene changes 23.8/min, shot median 2.0 s, motion events 1.11/s, longest gap 2.2 s, coverage 83 %, edge p99 52.2: all pace checks PASS.
