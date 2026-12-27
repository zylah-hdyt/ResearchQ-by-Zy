# cut.sh name pexelsId start seconds [grade] : 1080p30 JPG frames into footage/name
mkdir -p footage/$1; ffmpeg -y -v error -threads 2 -ss $3 -i footage/_src/$2.mp4 -vf "fps=30,scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,${5:-hue=s=.85,eq=contrast=1.03:brightness=-.03}" -t $4 -q:v 3 footage/$1/%04d.jpg; echo $1 $(ls footage/$1 | wc -l)
