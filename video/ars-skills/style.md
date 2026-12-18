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

## v4 (18 Des 2026): motion + SFX disamakan dengan referensi
Dari filmstrip 15 fps 4 video referensi: caption hanya menata kata yang sudah diucapkan, tiap baris di-center ulang dan kata lama
bergeser (lerp 0.26 s); nama produk muncul dengan letter-spacing lebar yang merapat sambil abu ke hitam; transisi blur-out + zoom
(0.24 s) di sebagian pergantian scene, sisanya hard cut; kartu masuk dari kecil di atas lalu turun membesar, atau meluncur dari samping
dengan motion blur; chip hook terbang masuk dari pojok sambil berputar; ikon list pop.
SFX: analisis audio referensi tidak menemukan SFX yang jelas (level di transisi setara desis suara). Atas permintaan user dipakai
library Pixabay (`video/sfx/library`): whoosh-short (transisi/kartu), pop (chip/label), click-soft (item list), typing (pencarian),
impact-bass-1 (headline hook), ping (61 ribu+, handle). Cue otomatis: `node sfx.js`, mix: `python3 mix_sfx.py`, 18-23 dB di bawah VO.
