#!/usr/bin/env python3
"""Measure a video (a reference OR our own render) with the same instruments, so the two can be compared number to number.

usage: python3 -I analyze_media.py <video> [--words words.json] [--out report.json] [--no-palette] [--no-sharp]

Needs: ffmpeg/ffprobe (~/.local/ffmpeg or PATH), numpy. Optional: --words from whisper_words.py --format objects|pairs
(enables the non-voice cue density). Everything printed is MEASURED; nothing is guessed. Fields:

  probe        width, height, fps, duration, video bitrate, bits/pixel/frame
  cuts         hard cuts (frame-difference spike on the 30 fps resampled signal), cuts/min, shot mean/median/min/max/p90
  motion       motion events (local peaks of frame difference), longest gap, p90 gap, share of 1 s windows with an event
  sharpness    edge_p99, laplacian_var, contrast on a 720 px short side (same as the 3 references)
  audio        integrated LUFS, LRA, true peak, first audible time (>-35 dBFS, 20 ms), level percentiles
  cues         (with --words) non-voice onsets per second, share that is high-band, share within 0.25 s of a visual event,
               median audio-minus-visual lag in ms
  palette      7 dominant colours of mid-shot frames + corner background per shot

Hard-cut detector: calibrated against `hyperframes measure cuts` on the 3 references (46 cuts): recall ~93 %, precision ~84 %.
It over-counts a few very fast UI moves, so treat cuts/min as +-15 %.
"""
import argparse, json, os, re, subprocess, sys
import numpy as np

FF = os.path.expanduser("~/.local/ffmpeg/ffmpeg")
FP = os.path.expanduser("~/.local/ffmpeg/ffprobe")
FF = FF if os.path.exists(FF) else "ffmpeg"
FP = FP if os.path.exists(FP) else "ffprobe"


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, **kw)


def probe(v):
    j = json.loads(run([FP, "-v", "error", "-print_format", "json", "-show_streams", "-show_format", v], text=True).stdout)
    vs = next(s for s in j["streams"] if s["codec_type"] == "video")
    num, den = (vs.get("avg_frame_rate") or "30/1").split("/")
    fps = float(num) / float(den or 1) if float(den or 1) else 30.0
    dur = float(j["format"].get("duration") or vs.get("duration") or 0)
    br = float(vs.get("bit_rate") or 0) or float(j["format"].get("bit_rate") or 0)
    w, h = int(vs["width"]), int(vs["height"])
    return dict(width=w, height=h, fps=round(fps, 3), duration=round(dur, 3), video_bitrate_mbps=round(br / 1e6, 3),
                bits_per_pixel_frame=round(br / (w * h * fps), 4) if fps and br else None,
                has_audio=any(s["codec_type"] == "audio" for s in j["streams"]))


_PROBE = {}


def probe_c(v):
    if v not in _PROBE:
        _PROBE[v] = probe(v)
    return _PROBE[v]


def stream_gray(v, fps, W, H, scaler="area"):
    """Yield grayscale uint8 frames one at a time (memory stays flat for long videos)."""
    pr = subprocess.Popen([FF, "-v", "error", "-i", v, "-vf", f"fps={fps},scale={W}:{H}:flags={scaler},format=gray", "-f", "rawvideo", "-"],
                          stdout=subprocess.PIPE)
    n = W * H
    while True:
        b = pr.stdout.read(n)
        if len(b) < n:
            break
        yield np.frombuffer(b, np.uint8).reshape(H, W)
    pr.stdout.close()
    pr.wait()


def small_size(v, short=90):
    p = probe_c(v)
    if p["width"] >= p["height"]:
        return int(round(short * p["width"] / p["height"] / 2) * 2), short
    return short, int(round(short * p["height"] / p["width"] / 2) * 2)


def stats(xs):
    xs = list(xs)
    if not xs:
        return {}
    a = np.array(xs)
    return dict(mean=round(float(a.mean()), 3), median=round(float(np.median(a)), 3), min=round(float(a.min()), 3),
                max=round(float(a.max()), 3), p90=round(float(np.percentile(a, 90)), 3))


def cuts_and_motion(v, dur):
    FPS = min(30, max(1, int(round(probe_c(v)["fps"]))))  # native rate (cap 30): resampling an 18 fps source to 30 duplicates frames
    W, H = small_size(v)
    L = max(2, int(round(0.3 * FPS)))
    d, far, ring, prev = [], [], [], None
    for fr in stream_gray(v, FPS, W, H):
        f = fr.astype(np.int16)
        if prev is not None:
            d.append(float(np.abs(f - prev).mean()))
        prev = f
        ring.append(f)
        if len(ring) > L:
            far.append(float(np.abs(ring[-1] - ring[0]).mean()))
            ring.pop(0)
    d = np.array(d)
    far = np.array(far)
    n = len(d)
    cuts = []
    for i in range(n):
        lo, hi = max(0, i - 4), min(n, i + 5)
        nb = np.concatenate([d[lo:i], d[i + 1:hi]])
        base = float(np.median(nb)) if len(nb) else 0.0
        # hard cut: big absolute change AND a spike relative to its neighbourhood (screen-UI animation is smooth, cuts are not).
        # Calibrated on the 3 references vs `hyperframes measure cuts`: 43 of 46 found, 8 extra (precision ~84 %, recall ~93 %).
        if d[i] >= 14 and d[i] >= 1.8 * max(base, 1.0) and (not cuts or (i + 1) / FPS - cuts[-1]["t"] > 0.2):
            cuts.append(dict(t=round((i + 1) / FPS, 3), change=round(float(d[i]), 1)))
    # soft scene changes (whip, slide, zoom-blur): the picture differs a lot over 0.3 s although no single frame jumps
    soft = []
    for i in range(len(far)):
        t = (i + L // 2 + 1) / FPS
        ctx = float(np.median(far[max(0, i - 2 * FPS):i + 2 * FPS + 1]))
        if far[i] >= 9 and far[i] >= 2.4 * max(ctx, 1.0) and far[i] == far[max(0, i - L):i + L + 1].max() \
                and all(abs(t - c["t"]) > 0.5 for c in cuts) and (not soft or t - soft[-1] > 0.6):
            soft.append(round(t, 3))
    # motion events: local peaks of change
    pk = []
    for i in range(1, n - 1):
        if d[i] > 2.5 and d[i] >= d[i - 1] and d[i] >= d[i + 1] and (not pk or i - pk[-1] > 5):
            pk.append(i)
    ev = [round((i + 1) / FPS, 3) for i in pk]
    changes = sorted([c["t"] for c in cuts] + soft)
    edges = [0.0] + changes + [round(n / FPS, 3)]
    shots = [round(edges[i + 1] - edges[i], 3) for i in range(len(edges) - 1) if edges[i + 1] - edges[i] > 0.05]
    pts = [0.0] + ev + [n / FPS]
    gaps = [pts[i + 1] - pts[i] for i in range(len(pts) - 1)]
    wins = int(dur)
    covered = sum(1 for s in range(wins) if any(s <= e < s + 1 for e in ev))
    return (dict(count=len(cuts), per_min=round(len(cuts) / (dur / 60), 1) if dur else 0, list=cuts,
                 soft_changes=soft, scene_changes=len(changes), scene_changes_per_min=round(len(changes) / (dur / 60), 1) if dur else 0,
                 shots=stats(shots), shot_lengths=shots, note="shots are split by hard cuts AND soft scene changes"),
            dict(events=len(ev), per_s=round(len(ev) / dur, 2) if dur else 0, longest_gap_s=round(max(gaps), 2) if gaps else None,
                 gap_p90_s=round(float(np.percentile(gaps, 90)), 2) if gaps else None,
                 window_1s_coverage=round(covered / wins, 2) if wins else None, mean_change=round(float(d.mean()), 3),
                 event_times=ev))


def sharpness(v, short=720):
    p = probe_c(v)
    w, h = p["width"], p["height"]
    s = short / min(w, h)
    W, H = int(w * s) // 2 * 2, int(h * s) // 2 * 2
    e99, lv, ct = [], [], []
    for i, fr in enumerate(stream_gray(v, 2, W, H, "lanczos")):
        if i % max(1, int(p["duration"] // 240)):  # at most ~240 sampled frames
            continue
        a = fr.astype(np.float32)
        gx = np.abs(np.diff(a, axis=1))[:-1, :]
        gy = np.abs(np.diff(a, axis=0))[:, :-1]
        g = np.hypot(gx, gy)
        lap = a[1:-1, 1:-1] * 4 - a[:-2, 1:-1] - a[2:, 1:-1] - a[1:-1, :-2] - a[1:-1, 2:]
        e99.append(g.ravel()[::3])  # pooled p99 over frames, as measured on the references
        lv.append(lap.var())
        ct.append(a.std())
    return dict(normalised_short_side=short, edge_p99=round(float(np.percentile(np.concatenate(e99), 99)), 1), laplacian_var=round(float(np.mean(lv)), 1),
                contrast=round(float(np.mean(ct)), 1), frames_sampled=len(e99))


def audio_metrics(v):
    r = run([FF, "-hide_banner", "-i", v, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], text=True).stderr
    fin = r[r.rfind("Summary:"):] if "Summary:" in r else r
    g = lambda pat: (lambda m: float(m.group(1)) if m else None)(re.search(pat, fin))
    sr = 16000
    x = np.frombuffer(run([FF, "-v", "error", "-i", v, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"]).stdout, np.float32)
    out = dict(integrated_lufs=g(r"I:\s+(-?[\d.]+)\s+LUFS"), lra=g(r"LRA:\s+(-?[\d.]+)\s+LU"), true_peak_dbtp=g(r"Peak:\s+(-?[\d.]+)\s+dBFS"))
    if len(x):
        hop = int(sr * 0.02)
        rms = np.sqrt(np.convolve(x ** 2, np.ones(hop) / hop, "same"))[::hop]
        db = 20 * np.log10(rms + 1e-9)
        idx = np.where(db > -35)[0]
        out["first_audible_s"] = round(float(idx[0] * 0.02), 2) if len(idx) else None
        r100 = np.sqrt(np.convolve(x ** 2, np.ones(sr // 10) / (sr // 10), "same"))[::sr // 10]
        d100 = 20 * np.log10(r100 + 1e-9)
        out["level_dbfs_p5_p50_p95"] = [round(float(q), 1) for q in np.percentile(d100, [5, 50, 95])]
    return out, x, sr


def load_words(p):
    d = json.load(open(p))
    return [(w[1] if isinstance(w, list) else w["start"]) for w in d]


def cue_metrics(x, sr, words, visual, dur):
    n, h = 1024, 256
    win = np.hanning(n)
    S = np.abs(np.array([np.fft.rfft(x[i:i + n] * win) for i in range(0, len(x) - n, h)]))
    f = np.fft.rfftfreq(n, 1 / sr)
    dt = h / sr
    fl = np.convolve(np.maximum(0, np.diff(np.log1p(S), axis=0)).sum(1), np.ones(3) / 3, "same")
    thr = fl.mean() + 2.2 * fl.std()
    ons, last = [], -1.0
    for i in range(1, len(fl) - 1):
        if fl[i] > thr and fl[i] >= fl[i - 1] and fl[i] >= fl[i + 1] and i * dt - last > 0.12:
            ons.append(i)
            last = i * dt
    rows = []
    for i in ons:
        t = i * dt
        if words and min(abs(t - w) for w in words) <= 0.12:
            continue  # onset caused by a spoken word
        a, b = max(0, i - 2), min(len(S), i + 6)
        seg = S[a:b]
        tot = seg.sum() + 1e-9
        rows.append(dict(t=round(t, 3), hi=float(seg[:, f >= 4000].sum() / tot), lo=float(seg[:, f < 200].sum() / tot)))
    lags = []
    for r in rows:
        nv = min(visual, key=lambda q: abs(q - r["t"])) if visual else None
        if nv is not None and abs(r["t"] - nv) <= 0.25:
            lags.append(r["t"] - nv)
    return dict(onsets_all=len(ons), non_voice=len(rows), non_voice_per_s=round(len(rows) / dur, 2),
                high_band_share=round(sum(1 for r in rows if r["hi"] > 0.25) / len(rows), 2) if rows else None,
                low_heavy=sum(1 for r in rows if r["lo"] > 0.35),
                near_visual_share=round(len(lags) / len(rows), 2) if rows else None,
                median_lag_ms=int(np.median(lags) * 1000) if lags else None,
                note="onsets inside a spoken word are excluded; SFX hidden under speech are not counted (lower bound)")


def kmeans(px, k=7, it=12, seed=0):
    rng = np.random.default_rng(seed)
    c = px[rng.choice(len(px), k, replace=False)].astype(np.float32)
    for _ in range(it):
        lab = ((px[:, None, :] - c[None]) ** 2).sum(2).argmin(1)
        for j in range(k):
            if (lab == j).any():
                c[j] = px[lab == j].mean(0)
    cnt = np.bincount(lab, minlength=k)
    o = np.argsort(-cnt)
    return [("#%02X%02X%02X" % tuple(int(q) for q in c[j]), int(100 * cnt[j] / cnt.sum())) for j in o]


def palette(v, shots_edges):
    px, bg = [], []
    for a, b in zip(shots_edges[:-1], shots_edges[1:]):
        if b - a < 0.15:
            continue
        t = (a + b) / 2
        r = run([FF, "-v", "error", "-ss", str(t), "-i", v, "-frames:v", "1", "-vf", "scale=160:-2", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]).stdout
        pr = probe_c(v)
        W = 160
        H = int(round(pr["height"] * 160 / pr["width"] / 2) * 2)
        if len(r) < W * H * 3:
            continue
        im = np.frombuffer(r[:W * H * 3], np.uint8).reshape(H, W, 3)
        px.append(im.reshape(-1, 3)[::7])
        bg.append("#%02X%02X%02X" % tuple(int(q) for q in im[:6, :6].reshape(-1, 3).mean(0)))
    if not px:
        return {}
    return dict(dominant=kmeans(np.vstack(px)), corner_bg_per_shot=bg)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--words")
    ap.add_argument("--out")
    ap.add_argument("--no-palette", action="store_true")
    ap.add_argument("--no-sharp", action="store_true")
    a = ap.parse_args()
    pr = probe(a.video)
    dur = pr["duration"]
    cuts, motion = cuts_and_motion(a.video, dur)
    rep = dict(file=os.path.basename(a.video), probe=pr, cuts=cuts, motion=motion)
    if not a.no_sharp:
        rep["sharpness"] = sharpness(a.video)
    if pr["has_audio"]:
        au, x, sr = audio_metrics(a.video)
        rep["audio"] = au
        if a.words:
            vis = sorted(set([c["t"] for c in cuts["list"]] + motion["event_times"]))
            sr2 = 22050  # same sample rate as the first-pass reference measurement, so numbers stay comparable
            x2 = np.frombuffer(run([FF, "-v", "error", "-i", a.video, "-ac", "1", "-ar", str(sr2), "-f", "f32le", "-"]).stdout, np.float32)
            rep["cues"] = cue_metrics(x2, sr2, load_words(a.words), vis, dur)
    if not a.no_palette:
        edges = [0.0] + sorted([c["t"] for c in cuts["list"]] + cuts["soft_changes"]) + [dur]
        rep["palette"] = palette(a.video, edges)
    txt = json.dumps(rep, indent=1)
    if a.out:
        open(a.out, "w").write(txt)
    s = rep
    print(f"{s['file']}: {pr['width']}x{pr['height']} {pr['fps']}fps {dur}s {pr['video_bitrate_mbps']}Mbps")
    print(f"  cuts {cuts['count']} ({cuts['per_min']}/min) + soft {len(cuts['soft_changes'])} -> scene changes {cuts['scene_changes_per_min']}/min; shots median {cuts['shots'].get('median')} max {cuts['shots'].get('max')}")
    print(f"  motion events {motion['events']} ({motion['per_s']}/s) longest gap {motion['longest_gap_s']} s, 1 s windows covered {motion['window_1s_coverage']}")
    if "sharpness" in s:
        print(f"  sharpness edge_p99 {s['sharpness']['edge_p99']} lap_var {s['sharpness']['laplacian_var']}")
    if "audio" in s:
        print(f"  audio {s['audio']['integrated_lufs']} LUFS, LRA {s['audio']['lra']}, TP {s['audio']['true_peak_dbtp']}, first audible {s['audio'].get('first_audible_s')} s")
    if "cues" in s:
        print(f"  cues non-voice {s['cues']['non_voice_per_s']}/s, hi-band share {s['cues']['high_band_share']}, near visual {s['cues']['near_visual_share']}")
    if not a.out:
        print(txt)


if __name__ == "__main__":
    main()
