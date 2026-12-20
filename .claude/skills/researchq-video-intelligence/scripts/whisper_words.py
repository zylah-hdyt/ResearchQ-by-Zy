#!/usr/bin/env python3
"""Word timestamps with faster-whisper. The language is ALWAYS explicit.

usage:
  python3 -I whisper_words.py <audio|video> --lang en|id|<iso code>|auto [--model small] [--out words.json] [--format pairs|objects]

--lang is required. 'auto' lets Whisper detect the language and prints the detected one to stderr
(never used silently: an earlier default of 'id' garbled English audio).
Output (stdout or --out):  pairs   -> [[word, start, end], ...]            (default, what old callers expect)
                           objects -> [{"w":..,"start":..,"end":..}, ...]   (what check_standard / cuts_from_vo read)
Audio is decoded with ffmpeg and passed as an array (PyAV 19 breaks faster-whisper's own decoder).
Accuracy is about +-0.2 s. For our own VO, vo.py speech spans stay the reference for caption timing.
Whisper writes 'Claude' as 'cloud' in some accents: fix proper nouns by hand before using the words as text.
"""
import argparse, json, os, subprocess, sys
import numpy as np

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("audio")
    ap.add_argument("--lang", required=True, help="en, id, ... or auto")
    ap.add_argument("--model", default="small")
    ap.add_argument("--out")
    ap.add_argument("--format", choices=["pairs", "objects"], default="pairs")
    a = ap.parse_args()
    os.environ.setdefault("HF_HUB_OFFLINE", "1")
    from faster_whisper import WhisperModel
    ff = os.path.expanduser("~/.local/ffmpeg/ffmpeg")
    ff = ff if os.path.exists(ff) else "ffmpeg"
    x = np.frombuffer(subprocess.run([ff, "-v", "error", "-i", a.audio, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                                     capture_output=True, check=True).stdout, np.float32)
    lang = None if a.lang == "auto" else a.lang
    seg, info = WhisperModel(a.model, device="cpu", compute_type="int8").transcribe(x, language=lang, word_timestamps=True)
    words = [(w.word.strip(), round(float(w.start), 2), round(float(w.end), 2)) for s in seg for w in s.words]
    print(f"whisper language: {info.language} (p={info.language_probability:.2f}, {'forced' if lang else 'detected'})", file=sys.stderr)
    out = [[w, s, e] for w, s, e in words] if a.format == "pairs" else [{"w": w, "start": s, "end": e} for w, s, e in words]
    txt = json.dumps(out, ensure_ascii=False)
    if a.out:
        open(a.out, "w").write(txt)
    else:
        print(txt)

if __name__ == "__main__":
    main()
