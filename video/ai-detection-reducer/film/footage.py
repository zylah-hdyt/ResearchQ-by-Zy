"""Cut the user's screen recordings into frame folders (local only, gitignored).
Every clip is cropped so the menu bar, bookmarks, ads and file lists never appear."""
import subprocess, os, json

H = os.path.expanduser("~")
F = H + "/.local/ffmpeg/ffmpeg"
U = "/mnt/user-data/uploads/"
V = {1: U + "ecca2f6a-2a18-4592-a8db-37e10c0b0e22/Video 1.mp4",
     2: U + "10990a90-200d-4a4b-816e-68b9faed1901/Video 2 Pengecekan Zero GPT.mp4",
     3: U + "401a083e-0b86-477a-a291-ccd6108db48f/Video 3 Penurunan Ai.mp4"}
CHAT = "1100:960:410:80"
ZG = "1040:820:440:250"
# name: (video, start s, end s, crop, speed)
CLIPS = {
    "menu": (1, 3, 12, CHAT, 1), "type": (1, 30, 52, CHAT, 1), "search": (1, 56, 80, CHAT, 4),
    "titles": (1, 82, 118, CHAT, 1.6), "bab": (1, 118, 134, CHAT, 1.4), "gen": (1, 144, 172, CHAT, 2),
    "list": (2, 0, 10, "900:800:480:150", 1), "doc": (2, 12, 20, "890:860:985:190", 1),
    "scan": (2, 42, 50, ZG, 1), "r67": (2, 51, 64, ZG, 1),
    "cmd": (3, 16, 34, "980:930:470:90", 1.5), "diff": (3, 34, 39, "980:930:470:90", 1),
    "scan2": (3, 56, 66, ZG, 1.5), "r56": (3, 67, 80, ZG, 1),
}
counts = {}
for name, (v, a, b, crop, sp) in CLIPS.items():
    d = f"footage/f/{name}"
    os.makedirs(d, exist_ok=True)
    subprocess.run([F, "-y", "-v", "error", "-ss", str(a), "-t", str(b - a), "-i", V[v], "-vf",
                    f"crop={crop},setpts=PTS/{sp},fps=30", "-q:v", "3", d + "/%04d.jpg"], check=True)
    counts[name] = len(os.listdir(d))
os.makedirs("assets", exist_ok=True)
for name, t, crop in [("chan1", 20, "1460:262:250:408"), ("chan2", 20, "1460:246:250:830")]:
    subprocess.run([F, "-y", "-v", "error", "-ss", str(t), "-i", V[1], "-frames:v", "1", "-vf",
                    f"crop={crop}", "-q:v", "2", f"assets/{name}.jpg"], check=True)
open("frames.js", "w").write("window.FRAMES=" + json.dumps(counts) + ";\n")
print(counts)
