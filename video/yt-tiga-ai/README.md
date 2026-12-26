# Claude vs ChatGPT vs Gemini (NotYourLecture, 16:9)
1920x1080, 30 fps, 506,5 s, VO user. Tanpa footage stock, tanpa subtitle burn-in. Belum diupload.
Output: `out/yt-tiga-ai/claude_vs_chatgpt_vs_gemini.mp4` + `_id.srt` (tidak di git).

Tidak di git: `film/vo.wav` (VO) dan `film/shots/` (potongan halaman resmi).
Build: `bash film/build.sh` (render, 4 proses), `python3 film/mix.py silent.mp4 out.mp4` (VO + SFX, -14 LUFS), `python3 film/srt.py out.srt`.
Cek: `node film/lint_words.js` (cue terikat ke kata), `node film/check_layout.js` (teks keluar layar / tertimpa), `bash film/sheet.sh out.jpg t1 t2 ...` (contact sheet).
Scene: `film/f1.js` sampai `f4.js`; pustaka tampilan `film/ui.js`, `film/mac.js`. Judul, deskripsi, chapter: `publish.md`.
