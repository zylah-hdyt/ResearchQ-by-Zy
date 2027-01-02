# potongan rekaman layar user + thumbnail -> img/ (tanpa email, nama, Organization ID)
cd "$(dirname "$0")"; mkdir -p img; F=~/.local/ffmpeg/ffmpeg; R=src/rekaman.mp4
$F -y -v error -ss 1.6 -i $R -frames:v 1 -vf "crop=308:218:8:812" img/menu.png
$F -y -v error -ss 6 -i $R -frames:v 1 -vf "crop=255:530:385:205" img/side.png
$F -y -v error -ss 12 -i $R -frames:v 1 -vf "crop=870:330:640:262" img/inst.png
$F -y -v error -ss 0.3 -i $R -frames:v 1 -vf "crop=740:118:754:564" img/chat.png
cp src/thumb.jpg img/thumb.jpg
