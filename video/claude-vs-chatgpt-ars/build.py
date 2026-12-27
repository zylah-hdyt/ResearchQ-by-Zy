"""video.src.html -> video.html (satu file: font, gambar, ikon ditanam). python3 build.py"""
import base64, json, pathlib, re
H = pathlib.Path(__file__).parent
MIME = {'.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml'}
def data(rel):
    p = (H / rel).resolve()
    return f"data:{MIME[p.suffix]};base64," + base64.b64encode(p.read_bytes()).decode()
src = (H / 'video.src.html').read_text()
src = re.sub(r'\{\{URI:([^}]+)\}\}', lambda m: data(m[1]), src)
src = re.sub(r'\{\{SVG:([^}]+)\}\}', lambda m: json.dumps((H / m[1]).resolve().read_text()), src)
(H / 'video.html').write_text(src)
print('video.html', len(src) // 1024, 'KB')
