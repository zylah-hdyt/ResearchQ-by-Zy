import base64, json
PK='../ResearchQ_Studio_Pack'
b=lambda p: base64.b64encode(open(p,'rb').read()).decode()
h=open('template.html').read()
F=f'{PK}/assets/fonts'
for k,f in {'INTER500':f'{F}/inter-latin-500-normal.woff2','INTER600':f'{F}/inter-latin-600-normal.woff2','INTER700':f'{F}/inter-latin-700-normal.woff2','INTER800':'assets/inter-latin-800-normal.woff2','INTER900':'assets/inter-latin-900-normal.woff2','JBM500':f'{F}/jetbrains-mono-latin-500-normal.woff2'}.items():
    h=h.replace('{{'+k+'}}',b(f))
IMG={'rq_logo':'data:image/png;base64,'+b('assets/rq_logo.png'),'linktree':'data:image/jpeg;base64,'+b('assets/linktree.jpg'),'tiktok':'data:image/png;base64,'+b('assets/tiktok.png')}
h=h.replace('{{IMG}}',json.dumps(IMG)).replace('{{WORDS}}',open('work/words.json').read())
open('video.html','w').write(h);print('built',len(h)//1024,'KB')
