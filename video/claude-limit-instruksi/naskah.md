# Claude cepat kena limit: satu instruksi (Short 9:16, 40,5 detik)

VO user (achird), ditranskrip faster-whisper, nama "Claude" dibetulkan manual.

| detik | VO |
|---|---|
| 0,0-1,3 | Claude cepet banget kena limit. |
| 1,7-4,6 | Ternyata satu instruksi bisa bikin limit nggak cepet abis. |
| 5,1-7,3 | Save video ini dan follow akun ini ya. |
| 7,8-11,5 | Biasanya limit cepet abis karena jawabannya kepanjangan dan tugasnya berat. |
| 11,8-13,9 | Instruksi ini nyuruh AI langsung ke inti. |
| 14,1-18,1 | Jawaban dulu, alasan singkat sesudahnya, tanpa pembuka dan basa-basi. |
| 18,3-20,1 | Trik ini bisa dipakai di AI lain juga. |
| 20,5-21,4 | Cara pasangnya gampang. |
| 21,8-24,5 | Buka Claude, pilih Settings, lalu Your Claude. |
| 24,8-27,5 | Tempel teksnya di kolom Instructions, klik Save changes. |
| 27,6-30,2 | Buka chat baru dan tes satu pertanyaan. |
| 30,5-31,9 | Setup instruksinya gratis. |
| 32,2-35,0 | Ada di deskripsi video Tutorial Claude dari Nol untuk Pemula. |
| 35,3-36,9 | Dan kamu bisa sekalian belajar juga. |
| 37,2-40,2 | Follow biar kamu dapat update menarik soal AI Research lainnya. |

Gaya: video ARS (paket-video-rq), mesin sama dengan `../claude-vs-chatgpt-ars/`.
Rekaman layar user: hanya potongan Settings > Your Claude > Instructions > Save changes. Tidak dipakai:
halaman Account (nama, Organization ID, perangkat login), dialog Turn off memory, layar beranda yang menyapa nama.

## Build
`bash render.sh` -> `out/claude-limit-instruksi/` (mp4, cover png, SRT terpisah). Butuh `src/` (VO, rekaman layar,
thumbnail YouTube user) dan `../sfx/user`, keduanya di luar git. Cek: `node cek_layout.js video.html 40.5` harus `LOLOS`.
