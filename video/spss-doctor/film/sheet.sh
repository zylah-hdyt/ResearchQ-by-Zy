# sh sheet.sh name t1,t2,... : stills in 4 browsers, one contact sheet
export PATH=$HOME/.local/ffmpeg:$PATH; O=${TMPDIR:-/tmp}/rqshort/$1; mkdir -p $O; find $O -name '*.jpg' -delete
echo $2 | tr ',' '\n' | awk '{a[NR%4]=a[NR%4](a[NR%4]?",":"")$1}END{for(i in a)print a[i]}' | xargs -P 4 -I{} node render.js stills {} $O
ffmpeg -y -v error -pattern_type glob -i "$O/*.jpg" -vf "scale=360:-1,tile=${3:-7}x${4:-3}:padding=6:color=red" -frames:v 1 $O.jpg; echo $O.jpg
