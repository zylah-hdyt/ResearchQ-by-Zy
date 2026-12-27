#!/usr/bin/env python3
"""Break a reference video into what can be copied: shots, every transition frame by frame, on-screen text, sound.

usage: python3 -I teardown.py <video> --out <dir> [--lang id|en|auto] [--no-audio]

Writes <dir>/report.md, overview.jpg (2 frames a second), tr_NN.jpg (the frames around each transition), data.json.
Needs: ffmpeg, numpy, opencv, `pip install scenedetect rapidocr onnxruntime`; audio also needs earshot and faster-whisper.
Honest limits: cuts and motion are measured, the transition name is a guess from optical flow, OCR can misread stylised
type, sound names are a model's guess. Read the tr_NN.jpg sheets before believing the table.
The reference video and everything made from it stay local (third-party content): write under out/, never commit.
"""
import argparse, difflib, json, os, shutil, subprocess, sys
import cv2
import numpy as np
from scenedetect import detect, AdaptiveDetector, ContentDetector, ThresholdDetector

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '../../../..'))
FF = os.path.expanduser('~/.local/ffmpeg/ffmpeg')
FF = FF if os.path.exists(FF) else 'ffmpeg'


def frames(path, times, height):
    """{time: BGR frame scaled to `height`} for sorted times, read in one pass."""
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    want = sorted({max(0, int(round(t * fps))) for t in times})
    out, i, k = {}, 0, 0
    while k < len(want) and cap.grab():
        if i == want[k]:
            f = cap.retrieve()[1]
            out[want[k]] = cv2.resize(f, (round(f.shape[1] * height / f.shape[0]), height), interpolation=cv2.INTER_AREA)
            k += 1
        i += 1
    cap.release()
    return {t: out[max(0, int(round(t * fps)))] for t in times if max(0, int(round(t * fps))) in out}


def sheet(items, cols, path):
    h, w = items[0][1].shape[:2]
    rows = (len(items) + cols - 1) // cols
    canvas = np.zeros((rows * (h + 26), cols * (w + 4), 3), np.uint8)
    for n, (t, f) in enumerate(items):
        y, x = (n // cols) * (h + 26), (n % cols) * (w + 4)
        canvas[y + 26:y + 26 + h, x:x + w] = f
        cv2.putText(canvas, f'{t:.2f}s', (x + 4, y + 19), cv2.FONT_HERSHEY_SIMPLEX, .55, (255, 255, 255), 1, cv2.LINE_AA)
    cv2.imwrite(path, canvas, [cv2.IMWRITE_JPEG_QUALITY, 88])


def cuts(path, dur):
    """Union of PySceneDetect (two cut detectors plus fades) and analyze_media.py (cuts plus soft changes such as whips
    and zooms, calibrated on the approved references), merged within 0.6 s: [(time, how it was found)]."""
    sys.path.insert(0, HERE)  # -I keeps the script folder off the path
    from analyze_media import cuts_and_motion
    m = cuts_and_motion(path, dur)[0]
    found = [(c['t'], 'potong') for c in m['list']] + [(t, 'halus') for t in m['soft_changes']]
    for name, det in (('content', ContentDetector(min_scene_len=8)), ('adaptive', AdaptiveDetector(min_scene_len=8)),
                      ('fade', ThresholdDetector(min_scene_len=8))):
        found += [(s[0].seconds, name) for s in detect(path, det)[1:]]
    merged = []
    for t, name in sorted(found):
        if merged and t - merged[-1][0] < .6:
            merged[-1][1].add(name)
        else:
            merged.append([t, {name}])
    return [(t, '+'.join(sorted(n))) for t, n in merged]


def motion(seq):
    """Guess what the frames around a cut do, from optical flow and brightness. seq: [(t, frame)]."""
    g = [cv2.resize(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY), (160, round(160 * f.shape[0] / f.shape[1]))) for _, f in seq]
    h, w = g[0].shape
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    rx, ry = xx - w / 2, yy - h / 2
    dx = dy = zoom = 0.0
    moving, diffs = 0, []
    for a, b in zip(g, g[1:]):
        d = float(cv2.absdiff(a, b).mean())
        diffs.append(d)
        if d < 2 or d > 45:  # still, or a jump too big for flow to mean anything
            continue
        fl = cv2.calcOpticalFlowFarneback(a, b, None, .5, 3, 15, 3, 5, 1.2, 0)
        mx, my = float(np.median(fl[..., 0])), float(np.median(fl[..., 1]))
        dx, dy = dx + mx, dy + my
        zoom += float(((fl[..., 0] - mx) * rx + (fl[..., 1] - my) * ry).sum() / (rx ** 2 + ry ** 2).sum())
        moving += 1
    changed = sum(d > 6 for d in diffs)
    bright = [float(x.mean()) for x in g]
    if min(bright) < 12 and max(bright) > 40:
        name = 'lewat hitam (fade)'
    elif max(bright) > 235 and np.median(bright) < 200:
        name = 'kilat putih (flash)'
    elif abs(dx) > w * .18 and abs(dx) > abs(dy):
        name = 'geser ke ' + ('kanan' if dx > 0 else 'kiri')
    elif abs(dy) > h * .12:
        name = 'geser ke ' + ('bawah' if dy > 0 else 'atas')
    elif abs(zoom) > .12:
        name = 'zoom ' + ('masuk' if zoom > 0 else 'keluar')
    elif changed <= 2:
        name = 'potong langsung (hard cut)'
    else:
        name = 'transisi lain / gerak elemen, cek lembar frame'
    return {'guess': name, 'frames_changing': int(changed), 'dx': round(dx / w, 2), 'dy': round(dy / h, 2), 'zoom': round(zoom, 2)}


def texts(path, dur, step=.25):
    """On-screen text as events: when it appears and leaves, where, and how tall (% of frame height)."""
    from rapidocr import RapidOCR
    ocr = RapidOCR(params={'Global.log_level': 'error'})
    H = 720
    got = frames(path, [round(i * step, 2) for i in range(int(dur / step))], H)
    events, live = [], []
    for t, f in sorted(got.items()):
        r = ocr(f)
        now = []
        for box, txt, score in zip(r.boxes if r.boxes is not None else [], r.txts or [], r.scores or []):
            if score < .7 or len(txt.strip()) < 2:
                continue
            y = float(box[:, 1].mean()) / H
            size = float(box[:, 1].max() - box[:, 1].min()) / H
            same = next((e for e in live if abs(e['y'] - y) < .06 and (e['text'] in txt or txt in e['text'] or
                         difflib.SequenceMatcher(None, e['text'], txt).ratio() > .75)), None)
            if same:
                if len(txt) > len(same['text']):
                    same['text'], same['builds'] = txt, same['builds'] + 1
                same['end'], same['y_end'] = t + step, y
                same['sizes'].append(size)
                now.append(same)
            else:
                e = {'text': txt, 'start': t, 'end': t + step, 'y': y, 'y_end': y, 'sizes': [size], 'builds': 0}
                events.append(e)
                now.append(e)
        live = now
    for e in events:
        s = e.pop('sizes')
        e['size_pct'] = round(100 * float(np.median(s)), 1)
        notes = []
        if e['builds']:
            notes.append('muncul bertahap')
        if len(s) > 1 and s[-1] > s[0] * 1.15:
            notes.append('membesar')
        if abs(e['y_end'] - e['y']) > .03:
            notes.append('bergerak ' + ('naik' if e['y_end'] < e['y'] else 'turun'))
        e['notes'] = ', '.join(notes)
        e['y_pct'] = round(100 * e.pop('y'))
        del e['y_end'], e['builds']
    return events


def audio(path, out, lang):
    wav = os.path.join(out, 'audio.wav')
    subprocess.run([FF, '-y', '-v', 'error', '-i', path, '-vn', '-ac', '2', '-ar', '48000', wav], check=True)
    res = {}
    if shutil.which('earshot'):
        r = subprocess.run(['earshot', 'timeline', wav], capture_output=True, text=True, cwd=out)
        res['sound'] = r.stdout or r.stderr
    r = subprocess.run([sys.executable, '-I', os.path.join(REPO, 'video/tools/whisper_words.py'), wav, '--lang', lang],
                       capture_output=True, text=True)
    try:
        res['speech'] = ' '.join(w[0] for w in json.loads(r.stdout))
    except ValueError:
        res['speech'] = '(transcription failed: ' + r.stderr.strip()[-200:] + ')'
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('--out', required=True)
    ap.add_argument('--lang', default='auto', choices=['id', 'en', 'auto'])
    ap.add_argument('--no-audio', action='store_true')
    a = ap.parse_args()
    path, out = os.path.abspath(a.video), os.path.abspath(a.out)
    os.makedirs(out, exist_ok=True)
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    dur = cap.get(cv2.CAP_PROP_FRAME_COUNT) / fps
    W, H = int(cap.get(3)), int(cap.get(4))
    cap.release()
    if not dur > 0:
        sys.exit('cannot read ' + path)
    thumb = 320 if H > W else 180

    over = frames(path, [i * .5 for i in range(int(dur * 2))], thumb)
    sheet(sorted(over.items()), 8, os.path.join(out, 'overview.jpg'))

    cs = cuts(path, dur)
    trs = []
    step = max(1, round(fps / 30)) / fps
    for n, (t, how) in enumerate(cs, 1):
        ts = [t + i * step for i in range(int(-.3 / step), int(.45 / step)) if 0 <= t + i * step < dur]
        seq = sorted(frames(path, ts, thumb).items())
        sheet(seq, 6, os.path.join(out, f'tr_{n:02d}.jpg'))
        trs.append({'n': n, 't': round(t, 2), 'found_by': how, **motion(seq)})

    tx = texts(path, dur)
    au = {} if a.no_audio else audio(path, out, a.lang)

    edges = [0] + [t for t, _ in cs] + [dur]
    lens = np.diff(edges)
    md = [f'# Bedah referensi: {os.path.basename(path)}', '',
          f'{W}x{H}, {fps:.0f} fps, {dur:.1f} s. {len(lens)} shot, median {np.median(lens):.2f} s, terpanjang {lens.max():.2f} s.',
          'Waktu dan gerak diukur (deteksi bisa melewatkan atau menambah transisi; bandingkan dengan overview.jpg); nama transisi dan nama bunyi adalah tebakan. Cek lembar `tr_NN.jpg`.', '',
          '## Transisi', '', '| # | detik | tebakan | frame berubah | dx / dy / zoom | lembar |', '|---|---|---|---|---|---|']
    md += [f"| {x['n']} | {x['t']:.2f} | {x['guess']} | {x['frames_changing']} | {x['dx']} / {x['dy']} / {x['zoom']} | tr_{x['n']:02d}.jpg |" for x in trs]
    big = [e for e in tx if e['size_pct'] >= 2.2]  # smaller type is mostly interface inside the shot
    md += ['', f'## Teks di layar (OCR): {len(big)} teks besar; {len(tx) - len(big)} teks kecil ada di data.json', '', '| mulai | selesai | posisi y % | tinggi % | catatan | teks |', '|---|---|---|---|---|---|']
    md += [f"| {e['start']:.2f} | {e['end']:.2f} | {e['y_pct']} | {e['size_pct']} | {e['notes']} | {e['text'].replace('|', '/')} |" for e in big]
    if au:
        md += ['', '## Suara yang diucapkan (Whisper)', '', au.get('speech', ''), '',
               '## Musik dan efek (earshot, tebakan model)', '', '```', au.get('sound', 'earshot tidak terpasang').strip(), '```']
    open(os.path.join(out, 'report.md'), 'w').write('\n'.join(md) + '\n')
    json.dump({'probe': [W, H, fps, dur], 'transitions': trs, 'text': tx, **au},
              open(os.path.join(out, 'data.json'), 'w'), ensure_ascii=False, indent=1)
    print(f'{len(trs)} transitions, {len(tx)} text events -> {out}/report.md')


if __name__ == '__main__':
    main()
