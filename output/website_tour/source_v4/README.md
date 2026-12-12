# Brand film v4

- 0–25.7 detik: motion graphic bercerita (latar terang, tanpa website). Kalimat VO muncul kata per kata sesuai waktu ucapan.
- 25.7 detik ke akhir: rekaman website asli full layar, dengan caption VO kata per kata. Tiap kalimat VO dipasangkan dengan halaman web yang isinya sama.
- Render: `VH=video4.html FD=frames4 node recp.js 0 1590` (frame rekaman `rec/<clip>/NNNN.jpg` dibuat dengan `node screc.js <clip>`, lihat `../recordings`).
- Audio: `python3 audio4.py`, lalu SFX dimix -18 dB di bawah VO, sekitar -14.8 LUFS.
