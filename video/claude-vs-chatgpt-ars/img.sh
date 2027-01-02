# potongan screenshot asli -> img/ (dipakai build.py)
cd "$(dirname "$0")"; mkdir -p img; F=~/.local/ffmpeg/ffmpeg; S=../claude-vs-chatgpt/film/shots
$F -y -v error -i $S/an.png -filter_complex "[0]split=6[a][b][c][d][e][f];[a]crop=203:37:130:3035[h1];[b]crop=126:37:333:3035[h2];[c]crop=126:37:587:3035[h3];[h1][h2][h3]hstack=3[h];[d]crop=203:336:130:3122[b1];[e]crop=126:336:333:3122[b2];[f]crop=126:336:587:3122[b3];[b1][b2][b3]hstack=3[body];[h][body]vstack" -frames:v 1 img/table.png
$F -y -v error -i $S/aa.png -vf "crop=900:176:100:60" -frames:v 1 img/aa_head.png
$F -y -v error -i $S/aa.png -vf "crop=280:30:116:2531" -frames:v 1 img/aa_a.png
$F -y -v error -i $S/aa.png -vf "crop=206:30:652:2531" -frames:v 1 img/aa_b.png
