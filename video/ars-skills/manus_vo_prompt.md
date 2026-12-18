# Prompt Manus: Voice Over (copy semua di bawah garis)

---
Buat voice over (VO) bahasa Indonesia untuk video TikTok vertikal 60 detik. Hanya narasi: tanpa musik, tanpa efek suara.

SUARA & GAYA
- Suara [CEWEK / COWOK: isi], Indonesia natural, hangat, percaya diri, seperti kreator edukasi riset menjelaskan ke teman. Bukan suara iklan, bukan terlalu formal.
- Kecepatan sedang-cepat (sekitar 2,7 kata/detik), energi naik sedikit di kalimat pembuka dan CTA. Jeda napas pendek (0,2-0,3 dtk) antar kalimat, jangan ada hening lebih dari 0,4 dtk.
- Kata pertama mulai di bawah 0,3 detik dari awal file.

NASKAH (bacakan persis, per segmen)
[S1] Skill AI gratis buat riset ini udah dibintangin 61 ribu orang di GitHub.
[S2] Namanya Academic Research Skills. Alurnya lengkap: riset, nulis, review, revisi, sampai finalisasi.
[S3] Isinya lima skill. Deep Research buat cari literatur, Academic Paper buat nulis, Reviewer yang mensimulasikan peer review, Pipeline sepuluh tahap, dan SR-Screener buat systematic review.
[S4] Tapi ini bukan autopilot. AI-nya copilot, di tiap tahap dia berhenti minta konfirmasi kamu. Ada juga pengecekan integritas buat nangkep referensi yang halu.
[S5] Cara install-nya cuma dua baris perintah di Claude Code. Persis seperti di layar: tambah marketplace-nya, lalu install pluginnya. Setelah itu coba ketik slash ars-plan.
[S6] Catatan jujurnya: skill-nya gratis, tapi kamu tetap butuh Claude Code dan API key. Pemakaian Claude-nya yang bayar.
[S7] Save video ini dan follow akun ini biar kamu dapat update menarik soal AI research lainnya.

PELAFALAN
- GitHub = "git-hab". Claude = "klod". Claude Code = "klod kod". API key = "ei-pi-ai ki". Copilot = "ko-pailot". Autopilot = "oto-pailot".
- "Academic Research Skills", "Deep Research", "Academic Paper", "Reviewer", "Pipeline", "SR-Screener" dibaca aksen Inggris natural.
- "slash ars-plan" = "slash ars plan" (ars dibaca "ars", seperti "ars" huruf A-R-S satu kata).
- "61 ribu" = "enam puluh satu ribu". "peer review" = "pir review".

OUTPUT YANG SAYA BUTUHKAN
1. Satu file utuh: vo_full.wav (48 kHz, mono/stereo, 16-bit) dan vo_full.mp3 (192 kbps).
2. Per segmen: vo_S1.wav ... vo_S7.wav (tanpa hening di awal/akhir lebih dari 0,15 dtk).
3. Timing kata: vo_words.json berisi [{"word","start_s","end_s"}] untuk tiap kata, dan vo_segments.json berisi start_s/end_s tiap segmen S1-S7. Kalau tidak bisa akurat, tulis jelas "estimasi".
4. Loudness: -14 LUFS terintegrasi, true peak maksimal -1 dBTP, tanpa clipping.
5. Total durasi 52-58 detik. Jika lebih dari 58 detik, percepat sedikit, jangan potong kata.
6. Laporkan: durasi total, durasi tiap segmen, dan jumlah kata.

Jangan tambah kata, jangan ubah naskah, jangan beri musik latar.
---
