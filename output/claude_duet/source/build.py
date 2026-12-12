import base64,json
PK='../ResearchQ_Studio_Pack'
b=lambda p:base64.b64encode(open(p,'rb').read()).decode()
h=open('template.html').read()
for k,f in {'I500':'inter-latin-500-normal','I600':'inter-latin-600-normal','I700':'inter-latin-700-normal','I800':'inter-latin-800-normal','JBM':'jetbrains-mono-latin-500-normal'}.items():
    h=h.replace('{{'+k+'}}',b(f'assets/{f}.woff2'))
POS=['m_open','m_thumb','m_think','m_point','m_warn','n_present','n_idea','n_shrug','n_wink']
M=f'{PK}/assets/mascot'
h=h.replace('{{MASCOT}}',json.dumps({n:'data:image/png;base64,'+b(f'{M}/poses/b_{n}.png') for n in POS}))
h=h.replace('{{MOUTHS}}',json.dumps({n:'data:image/png;base64,'+b(f'{M}/mouths/mo_{n}.png') for n in POS}))
h=h.replace('{{MOUTHINFO}}',open(f'{M}/mouth.json').read()).replace('{{LIP}}',open('lip/lip.json').read())
h=h.replace('{{CUES}}',open('cues.json').read())
h=h.replace('{{ICON}}','data:image/png;base64,'+b('assets/duet_icon.png')).replace('{{TIKTOK}}','data:image/png;base64,'+b('assets/tiktok.png'))
fr=lambda t:int(round(t*15))+1
REC={'a':[f'rec/r_{n:04d}.jpg' for n in range(fr(3.0),fr(8.9)+1)],'a0':3.0,'b':[f'rec/r_{n:04d}.jpg' for n in range(fr(10.6),fr(13.3)+1)],'b0':10.6}
h=h.replace('{{REC}}',json.dumps(REC))
open('video.html','w').write(h);print('built',len(h)//1024,'KB')
