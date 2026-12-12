# Brand film v2 (tampilan web asli)

- `screc.js` merekam website asli (researchqofficial.netlify.app) dengan Playwright + CDP screencast, 1080x1920, scroll dan tap sungguhan. Hasilnya ada di `../recordings/web_*.mp4`.
- `video2.html` menyusun film dari rekaman itu plus screen record lama (rec1–rec4) dan merender frame per frame (`VH=video2.html FD=frames2 node recp.js 0 1590`).
- `audio2.py` membuat SFX; dimix di bawah VO sekitar -17 dB, lalu dinormalisasi ke kira-kira -14.8 LUFS.
- Frame JPG rekaman (sekitar 1.3 GB) tidak di-commit; buat ulang dengan `node screc.js <clip>` lalu path di `video2.html` menunjuk ke `rec/<clip>/NNNN.jpg`.
