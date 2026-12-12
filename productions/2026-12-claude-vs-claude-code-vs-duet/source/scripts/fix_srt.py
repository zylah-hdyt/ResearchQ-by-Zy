import json, re, sys
src, outj, outsrt, outtxt = sys.argv[1:5]
d = json.load(open(src))
segs = [s for s in d["segments"] if s["text"].strip() and not (s["start"] > 353.9 and "menikmati" in s["text"])]
rules = [
 (r"\bdi cloud\b", "di §CLOUD§"),            # cloud computing, keep
 (r"\b[Cc]loud [Cc]ode\b", "Claude Code"),
 (r"\b[Cc]loud [Dd]uet\b", "Claude Duet"),
 (r"\b[Cc]loud\b", "Claude"),
 (r"§CLOUD§", "cloud"),
 (r"\b[Aa]ntropi[ck]\b", "Anthropic"),
 (r"\bduet\b", "Duet"),
 (r"\bkomit\b", "commit"),
 (r"\bmedesak\b", "mendesak"),
 (r"\bsekedar\b", "sekadar"),
 (r"Not Your Lecturer", "NotYourLecture"),
 (r"\bpro,", "Pro,"), (r"^max,", "Max,"), (r"^ultra,", "Ultra,"), (r"^dan tim$", "dan Team"),
 (r"agentic coding", "agentic coding"),
 (r"ditindak lanjuti", "ditindaklanjuti"),
]
for s in segs:
    t = s["text"]
    for a, b in rules: t = re.sub(a, b, t)
    s["text"] = t
# join split word across segments: "menemukan hal yang perlu" + "ditindak lanjuti,"
for i in range(len(segs)-1):
    if segs[i+1]["text"].startswith("ditindak lanjuti"):
        segs[i+1]["text"] = segs[i+1]["text"].replace("ditindak lanjuti", "ditindaklanjuti")
json.dump({"duration": d["duration"], "segments": segs}, open(outj, "w"), ensure_ascii=False, indent=1)
# subtitles: merge short fragments into readable cues (<= 2 lines, <= 84 chars, <= 6 s)
cues = []
for s in segs:
    if cues:
        c = cues[-1]
        merged = c["text"] + " " + s["text"]
        short = (c["end"] - c["start"]) < 1.6 or (s["end"] - s["start"]) < 1.0
        if short and len(merged) <= 84 and (s["end"] - c["start"]) <= 6.0 and s["start"] - c["end"] < 0.8 \
           and not re.search(r"[.?!]$", c["text"]):
            c["text"], c["end"] = merged, s["end"]; continue
    cues.append({"start": s["start"], "end": s["end"], "text": s["text"]})
def wrap(t, n=42):
    if len(t) <= n: return t
    words = t.split(); best = None
    for i in range(1, len(words)):
        a, b = " ".join(words[:i]), " ".join(words[i:])
        sc = max(len(a), len(b))
        if best is None or sc < best[0]: best = (sc, a + "\n" + b)
    return best[1]
def ts(x):
    ms = int(round(x * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02},{ms:03}"
with open(outsrt, "w") as f:
    for i, c in enumerate(cues, 1):
        end = max(c["end"], c["start"] + 0.9)
        if i < len(cues): end = min(end + 0.25, cues[i]["start"] - 0.02)
        f.write(f"{i}\n{ts(c['start'])} --> {ts(end)}\n{wrap(c['text'])}\n\n")
with open(outtxt, "w") as f:
    for s in segs: f.write(f"[{ts(s['start'])[3:8]}] {s['text']}\n")
print(len(segs), "segments,", len(cues), "subtitle cues")
