"""video.src.html -> video.html (satu file: font, gambar, ikon ditanam). python3 build.py"""
import array, base64, json, pathlib, re, subprocess
H = pathlib.Path(__file__).parent
MIME = {'.woff2': 'font/woff2', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml'}
def data(rel):
    p = (H / rel).resolve()
    return f"data:{MIME[p.suffix]};base64," + base64.b64encode(p.read_bytes()).decode()
src = (H / 'video.src.html').read_text()
# tingkat bukaan mulut maskot (0-3) per frame dari voiceover
pcm = array.array('h', subprocess.run([str(pathlib.Path.home() / '.local/ffmpeg/ffmpeg'), '-v', 'error', '-i', str(H / 'src/vo.wav'), '-f', 's16le', '-ac', '1', '-ar', '12000', '-'], capture_output=True, check=True).stdout)
rms = [(sum(v * v for v in pcm[i:i+400]) / 400) ** .5 for i in range(0, len(pcm) - 399, 400)]
ref = sorted(rms)[int(len(rms) * .9)]
src = src.replace('{{ENV}}', json.dumps([0 if r < ref * .08 else 1 if r < ref * .3 else 2 if r < ref * .6 else 3 for r in rms]))
src = re.sub(r'\{\{URI:([^}]+)\}\}', lambda m: data(m[1]), src)
src = re.sub(r'\{\{SVG:([^}]+)\}\}', lambda m: json.dumps((H / m[1]).resolve().read_text()), src)
(H / 'video.html').write_text(src)
print('video.html', len(src) // 1024, 'KB')
