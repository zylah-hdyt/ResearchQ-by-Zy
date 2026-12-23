#!/usr/bin/env python3
"""python3 -I footage.py <dir with the downloaded clips> : film/footage/f/<name>/0001.jpg.. + footage/frames.js
Sources are listed in footage.json; the frames stay local (gitignored)."""
import json, os, pathlib, subprocess, sys
here = pathlib.Path(__file__).resolve().parent; src = pathlib.Path(sys.argv[1])
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg'); counts = {}
for f in json.load(open(here / 'footage.json')):
    out = here / 'footage' / 'f' / f['name']; out.mkdir(parents=True, exist_ok=True)
    for x in out.glob('*.jpg'): x.unlink()
    vf = (f['crop'] + ',' if f.get('crop') else '') + 'fps=30,scale=1920:1080:force_original_aspect_ratio=increase:flags=lanczos,crop=1920:1080'
    subprocess.run([FF, '-v', 'error', '-y', '-ss', str(f['start']), '-t', str(f['dur']), '-i', str(src / f['file']), '-vf', vf, '-q:v', '3', str(out / '%04d.jpg')], check=True)
    counts[f['name']] = len(list(out.glob('*.jpg')))
(here / 'footage' / 'frames.js').write_text('window.FRAMES=' + json.dumps(counts) + ';\n')
print(counts)
