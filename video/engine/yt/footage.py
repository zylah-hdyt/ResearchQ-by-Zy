#!/usr/bin/env python3
"""Fetch Pexels B-roll for a YT video and pre-extract frames for the 'footage' element.
usage: python3 video/engine/yt/footage.py video/<slug>
reads  video/<slug>/footage.json  [{"name","pexels"|"url","start","dur","why",("page","licence","vf")}]
       "wd" = frame width (default 1280; 1920 for full-frame documentary shots), "q" = jpeg q:v; "url" = any direct mp4/webm (e.g. official Claude product demos on assets.claude.com); "vf" = extra ffmpeg filter (crop...)
writes video/<slug>/footage/<name>/f_0001.jpg.. (30 fps, 1280 wide; gitignored) and footage/sources.json
Pexels licence: free to use, no attribution required (credit kept anyway). Files come from videos.pexels.com."""
import json, os, subprocess, sys, urllib.request
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg') if os.path.exists(os.path.expanduser('~/.local/ffmpeg/ffmpeg')) else 'ffmpeg'
d = sys.argv[1]; spec = json.load(open(os.path.join(d, 'footage.json')))
out = os.path.join(d, 'footage'); cache = os.path.join(out, '_src'); os.makedirs(cache, exist_ok=True)
def url_for(i):
    for res, tag in (('1920_1080', 'hd'), ('2560_1440', 'uhd'), ('3840_2160', 'uhd'), ('1280_720', 'hd')):
        for fps in ('25', '30', '24', '60', '50', '29.97', '23.98'):
            u = f'https://videos.pexels.com/video-files/{i}/{i}-{tag}_{res}_{fps}fps.mp4'
            r = subprocess.run(['curl', '-s', '-o', '/dev/null', '-w', '%{http_code}', '-r', '0-10', u], capture_output=True, text=True)
            if r.stdout.strip() in ('200', '206'): return u   # curl uses the proxy CA bundle; urllib may not
    raise SystemExit(f'no file for pexels {i}')
src = {}
for f in spec:
    if 'url' in f:
        i = os.path.basename(f['url']); mp4 = os.path.join(cache, i)
        if not os.path.exists(mp4): urllib.request.urlretrieve(f['url'], mp4)
    else:
        i = str(f['pexels']); mp4 = os.path.join(cache, i + '.mp4')
        if not os.path.exists(mp4):
            u = url_for(i); subprocess.run(['curl', '-s', '-L', '-o', mp4, u], check=True); f['file_url'] = u
    fd = os.path.join(out, f['name']); os.makedirs(fd, exist_ok=True)
    for x in os.listdir(fd): os.remove(os.path.join(fd, x))
    subprocess.run([FF, '-v', 'error', '-y', '-ss', str(f.get('start', 0)), '-t', str(f.get('dur', 12)), '-i', mp4,
                    '-vf', (f['vf'] + ',' if f.get('vf') else '') + f"scale={f.get('wd',1280)}:-2,fps=30", '-q:v', str(f.get('q',3)), os.path.join(fd, 'f_%04d.jpg')], check=True)
    n = len(os.listdir(fd))
    if 'url' in f: src[f['name']] = dict(url=f['url'], page=f.get('page', ''), frames=n, start=f.get('start', 0), licence=f.get('licence', ''), why=f.get('why', ''))
    else: src[f['name']] = dict(pexels_id=i, page=f'https://www.pexels.com/video/{i}/', frames=n,
        start=f.get('start', 0), licence='Pexels License (free, no attribution required)', why=f.get('why', ''))
    print(f['name'], i, n, 'frames')
json.dump(src, open(os.path.join(out, 'sources.json'), 'w'), indent=1)
open(os.path.join(d, 'footage_frames.js'), 'w').write('window.NF=' + json.dumps({k: v['frames'] for k, v in src.items()}) + ';\n')
