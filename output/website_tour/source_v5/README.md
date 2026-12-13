# Brand film v5 (gaya iklan)

- Latar cream brand (#F2EFE9) dengan aksen oranye (#EE6A1F). Judul Plus Jakarta Sans 800, kata kunci Instrument Serif italic oranye. Watermark "ResearchQ" + titik oranye di kiri bawah sepanjang video.
- 0–25.6 dtk: cerita dengan ikon 3D (Microsoft Fluent Emoji 3D, lisensi MIT, folder `ico/`). Satu kamera bergerak terus (pan/zoom + motion blur), tanpa cut.
- 23.3–46 dtk: rekaman website asli tampil di dalam mockup HP. Pergantian halaman memakai crossfade di dalam layar, HP bergerak halus, ikon 3D melayang di sekitar, dan callout pembesar untuk detail (template, konsultasi, mentoring).
- 45.5 dtk ke akhir: logo, "ResearchQ", tagline, CTA, dan pill URL.
- Judul di layar = kalimat VO, muncul kata per kata sesuai waktu ucapan dan tetap di tengah.
- Render: `VH=video5.html FD=frames5 node recp.js 0 1590` (frame rekaman `rec/<clip>/NNNN.jpg` dibuat dengan `node screc.js <clip>`).
- Audio: `python3 audio5.py` (SFX dari Studio Pack), dimix sekitar 16 dB di bawah VO, lalu loudnorm, hasilnya -14.4 LUFS dan puncak -1.0 dBFS.
