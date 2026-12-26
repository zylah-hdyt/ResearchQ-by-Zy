# Short "Claude vs ChatGPT" (TikTok/Reels, @researchq.id)
9:16, 1080x1920, 30 fps, 83.2 s, VO user (v3 expressive), tanpa maskot.
Output: `out/claude-vs-chatgpt/claude_vs_chatgpt_tiktok.mp4` + `_id.srt` (tidak di git). Belum diupload.
Build: taruh VO di `film/vo.wav`, `bash film/build.sh`, lalu `python3 film/mix.py <silent.mp4> <out.mp4>`.

## Caption
ChatGPT kalah 8-0? Tapi cek dulu siapa yang bikin tabelnya. Kamu tim Claude atau ChatGPT?

#claude #chatgpt #ai #belajarai #researchq

## Sumber (taruh di deskripsi)
- Anthropic, rilis Claude Opus 5.6 (21 Des 2026): tabel 8 tes, AutomationBench 1.5 (Gemini 4 Neon 71).
- Artificial Analysis: Intelligence Index v5.1 (65 / 62 / 61), Terminal-Bench-Science 0.1 (artikel 78 vs 83).
- Video dibuat dengan bantuan Claude.

Label sumber tampil di layar pada adegan berangka. SFX: sedikit bunyi yang konsisten per jenis kejadian (lihat `film/sfx_used.txt`).

## Catatan akurasi
- VO menyebut Claude 77,6% di Terminal-Bench-Science (AA). Artikel AA menulis 78%; halaman evaluasi AA yang dicek
  26 Des 2026 menampilkan 80,0% untuk "Opus 5.6 (Max, Default Fallback)". 82,9% untuk GPT-6.3 Astra cocok.
