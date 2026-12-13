# Build STORYBOARD.md from aligned scenes.
# Usage: python3 build_storyboard.py scenes_aligned.json header.md STORYBOARD.md
import json, sys

scenes = json.load(open(sys.argv[1]))
header = open(sys.argv[2]).read()
f = lambda s: "%d:%02d" % divmod(int(round(s)), 60)
lines = [header.rstrip(), "", "## Scene", "",
         "| # | Waktu | Bagian | Narasi (inti) | Visual | Tipe | Audio |",
         "| --- | --- | --- | --- | --- | --- | --- |"]
for i, s in enumerate(scenes, 1):
    cells = [str(i), f"{f(s['start'])}–{f(s['end'])}", s["section"], s["narasi"], s["visual"], s["tipe"], s["audio"]]
    lines.append("| " + " | ".join(c.replace("|", "/") for c in cells) + " |")
open(sys.argv[3], "w").write("\n".join(lines) + "\n")
print(len(scenes), "scenes")
