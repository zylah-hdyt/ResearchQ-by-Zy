"""naskah.md -> PDF (script + visual), plain VO text for TTS, and the demo skill zip."""
import html, pathlib, re, subprocess, zipfile
here = pathlib.Path(__file__).parent
out = here.parents[1] / 'out' / 'skills-vs-prompt'
out.mkdir(parents=True, exist_ok=True)
src = (here / 'naskah.md').read_text()
head, *blocks = re.split(r'^## ', src, flags=re.M)
title, sub = [l for l in head.splitlines() if l.strip()][:2]
body, vo, words = [], [], []
for b in blocks:
    name, _, rest = b.partition('\n')
    if '|' in name:
        time, seg = [x.strip() for x in name.split('|')]
        visual = re.search(r'VISUAL:(.*)', rest).group(1).strip()
        lines = [l.strip() for l in rest.split('VO:\n', 1)[1].splitlines() if l.strip()]
        vo.append('\n'.join(lines))
        n = sum(len(l.split()) for l in lines)
        words.append((time, n))
        body.append(f'<h2><span>{time}</span> {html.escape(seg)}</h2><p class="v"><b>Visual:</b> {html.escape(visual)}</p>'
                    + ''.join(f'<p>{html.escape(l)}</p>' for l in lines))
    else:
        lines = [l for l in rest.splitlines() if l.strip()]
        body.append(f'<h2>{html.escape(name)}</h2>' + ''.join(f'<p>{html.escape(l)}</p>' for l in lines))
page = ('<!doctype html><meta charset="utf-8"><style>body{font:11.5pt/1.55 Arial,sans-serif;color:#1b1b1b}'
        'h1{font-size:19pt;margin:0 0 4px}h2{font-size:13pt;margin:20px 0 6px;border-bottom:1px solid #ccc;padding-bottom:3px}'
        'h2 span{color:#b4532f;margin-right:8px}p{margin:5px 0}.v{color:#555;font-size:10pt;background:#f4f1ea;padding:6px 9px}</style>'
        f'<h1>{html.escape(title.lstrip("# "))}</h1><p>{html.escape(sub)}</p>' + ''.join(body))
(out / 'naskah.html').write_text(page)
subprocess.run(['node', '-e', "const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const g=await b.newPage();"
                "await g.goto('file://'+process.argv[1]);await g.pdf({path:process.argv[2],format:'A4',margin:{top:'16mm',bottom:'16mm',left:'16mm',right:'16mm'}});await b.close()})()",
                str((out / 'naskah.html').resolve()), str(out / 'Naskah_Skills_vs_Prompt.pdf')], check=True)
(out / 'VO_Skills_vs_Prompt.txt').write_text('\n\n'.join(vo) + '\n')
with zipfile.ZipFile(out / 'ringkas-dokumen.zip', 'w') as z:
    z.write(here / 'ringkas-dokumen' / 'SKILL.md', 'ringkas-dokumen/SKILL.md')
total = sum(n for _, n in words)
print(words, total, 'words', round(total / 139, 2), 'min at 139 wpm')
assert chr(8212) not in src, 'em dash in script'
