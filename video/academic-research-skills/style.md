# Style: Academic Research Skills
- Mac desktop look from `claude-limits` (`film/`), 1920x1080, 30 fps, hard and camera transitions, no dissolves, no burned subtitles.
- Every scene follows a spoken phrase from `film/words.js`. Scenes: `film/a1.js` to `a4.js`; helpers: `film/kit2.js`.
- Real captures: GitHub README (Indonesian), licence, ARS audit and review PDFs. App windows are recreated and disclosed in the description.
- 29 new Pexels wallpapers (`film/footage.json`). SFX from `sfx/user/pack2`, each used at most twice (`film/cues.json`).
- Build: `WORK=rqars bash film/build.sh`, then `python3 -I film/mix.py $TMPDIR/rqars/silent.mp4 <out.mp4>`.
