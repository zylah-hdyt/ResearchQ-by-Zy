import json,sys,subprocess,os,numpy as np,soundfile as sf
pre=sys.argv[1]; outwav=sys.argv[2]
FF=os.path.expanduser('~/.local/ffmpeg/ffmpeg')
vo=open('/home/user/ResearchQ-by-Zy/video/yt-newfeat/vo_words.js').read()
V=json.loads(vo[vo.index('{'):vo.rindex('}')+1]);S=V['sents'];dur=V['dur']
SR=24000;pend=0.0;buf=np.zeros(int((dur+1)*SR));st=[]
for i,s in enumerate(S):
    a,sr=sf.read(f'{pre}_{i:02d}.wav');assert sr==SR
    nxt=S[i+1]['t0'] if i+1<len(S) else dur
    allow=nxt-s['t0']-0.12;d=len(a)/SR
    if d>allow:
        r=min(d/allow,1.2)
        p=f'/tmp/_t{i}.wav';sf.write(p,a,SR)
        a=np.frombuffer(subprocess.run([FF,'-v','error','-i',p,'-af',f'atempo={r:.4f}','-f','f32le','-ar',str(SR),'-ac','1','-'],capture_output=True,check=True).stdout,np.float32).astype(np.float64)
        st.append((i,round(d,2),round(allow,2),round(r,3),round(len(a)/SR,2)))
    # tiny fades
    f=int(0.01*SR);a=a.copy();a[:f]*=np.linspace(0,1,f);a[-f:]*=np.linspace(1,0,f)
    start=max(s['t0'],pend);pend=start+len(a)/SR+0.08;p0=int(start*SR);k=min(len(a),len(buf)-p0);buf[p0:p0+k]+=a[:k]
print('stretched',len(st));print('max drift')
sf.write(outwav,buf,SR)
