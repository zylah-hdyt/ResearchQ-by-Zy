"""words.json + baris naskah -> SRT terpisah (tidak dibakar ke video). python3 -I srt.py <out.srt>"""
import sys
L = [(0.0, 1.3, 'Claude cepet banget kena limit.'), (1.74, 4.6, 'Ternyata satu instruksi bisa bikin limit nggak cepet abis.'),
     (5.08, 7.3, 'Save video ini dan follow akun ini ya.'), (7.78, 11.5, 'Biasanya limit cepet abis karena jawabannya kepanjangan dan tugasnya berat.'),
     (11.76, 13.9, 'Instruksi ini nyuruh AI langsung ke inti.'), (14.12, 18.1, 'Jawaban dulu, alasan singkat sesudahnya, tanpa pembuka dan basa-basi.'),
     (18.34, 20.1, 'Trik ini bisa dipakai di AI lain juga.'), (20.46, 21.4, 'Cara pasangnya gampang.'),
     (21.76, 24.5, 'Buka Claude, pilih Settings, lalu Your Claude.'), (24.82, 27.5, 'Tempel teksnya di kolom Instructions, klik Save changes.'),
     (27.6, 30.2, 'Buka chat baru dan tes satu pertanyaan.'), (30.52, 31.9, 'Setup instruksinya gratis.'),
     (32.18, 35.0, 'Ada di deskripsi video Tutorial Claude dari Nol untuk Pemula.'), (35.32, 36.9, 'Dan kamu bisa sekalian belajar juga.'),
     (37.2, 40.3, 'Follow biar kamu dapat update menarik soal AI dan riset lainnya.')]
ts = lambda s: f'{int(s // 3600):02d}:{int(s % 3600 // 60):02d}:{int(s % 60):02d},{int(round(s % 1 * 1000)):03d}'
open(sys.argv[1], 'w').write(''.join(f'{i}\n{ts(a)} --> {ts(b)}\n{t}\n\n' for i, (a, b, t) in enumerate(L, 1)))
