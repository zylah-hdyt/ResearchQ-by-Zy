# style.md (ars-skills, G2)
- Canvas 1080x1920, 30 fps, bg solid #F2F2F2 (shorts-style-spec). No video/brand.md yet: reference palette until ResearchQ tokens exist.
- Ink #262626; font family confirmed as Inter (reference headline matches); fonts Inter 500 (lead, spec says 400, only 500 in kit) / 700 (key words), tracking -2%.
- Watermark (measured from user reference video 2026-12-18, 1080x1920): "@researchq.id", Inter 600 28 px, #98989E, LEFT-aligned, glyph box x 92-288, y 1586-1613, whole video. Replaces the earlier centred 64 px mark.
- Caption block above visual: x 183-897, lead 76 px, key 100 px (bold), last line right-aligned; word reveal every 5 frames, grey -> ink, +10 px rise, slight blur.
- Card x 120-978 (858 px), real GitHub captures, radius 18, shadow +25/+35 blur 50 @24%, white 2 px edge.
- Hook: card zooms 1.4 -> 1.0 in ~0.4 s, ring on Star button (synthesised annotation) at 0.9 s, dark "GitHub" pill at 1.1 s.
- Mascot (3 beats: 1 n_present, 4 n_idea, 10 n_wink; n_ poses only): bottom-RIGHT, flush with the frame bottom (chest cut by the edge), head top ~y 1380, right edge x 1066 (14 px margin), width ~590 px for n_present/n_shrug and ~520 px for n_idea/n_wink; enters from below with ease-out. Measured from the reference; only layout, watermark and font taken from it, not its look.
- Hard cuts only, 2-5 empty frames optional. Audio: narration only, -14 LUFS, TP <= -1 dB.
- Engine: deterministic HTML template (template.html + spec.js, render(t)) captured with Playwright, frames -> ffmpeg. Chosen over the HyperFrames CLI because it posts a usage event before first use.
- Preview: `node shot.js <seconds> <out.png>`.

## v3 (18 Des 2026): dibangun ulang mengikuti 4 Shorts referensi user
Caption tengah per frasa (kata kunci besar 800, filler kecil 500, muncul abu ke hitam per kata sesuai VO); headline raksasa + label hitam;
kartu screenshot asli dimiringkan 3D yang mendatar + push pelan; chip ikon putih + garis penghubung ke logo GitHub; list ikon yang
bertambah per kata (silang merah untuk "bukan"); grid tipis di latar; maskot ResearchQ kanan bawah dengan mulut lip-sync.
Branding kreator referensi tidak dipakai. Engine: `template2.html` + `spec2.js` + `vo_phr.js`, `node prep2.js && node render2.js 4 58.7`.
Ikon: Primer Octicons (MIT, `assets/icons/LICENSE_octicons`). Font tambahan: Inter 400/800 (OFL).
