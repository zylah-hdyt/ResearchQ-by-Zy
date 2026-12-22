"""Word timing for a verbatim script (script.md with '## BLOK n' headers) against the user's VO.
Text = the user's script (never the ASR text). Timing = ASR word timestamps (assets/vo/asr_words.json from
faster-whisper), matched to script words with difflib; unmatched script words are interpolated between anchors.
usage: python3 align.py video/<slug>  -> vo_words.js + align_report.txt"""
import sys,re,json,difflib,subprocess
d=sys.argv[1].rstrip('/')
asr=json.load(open(f'{d}/assets/vo/asr_words.json'))
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{d}/assets/vo/vo.wav'],capture_output=True,text=True).stdout)
sents=[];b=0
for line in open(f'{d}/script.md'):
    line=line.strip();m=re.match(r'## BLOK (\d+)',line)
    if m:b=int(m.group(1));continue
    if not line or line.startswith('#'):continue
    for s in re.split(r'(?<=[.?!])\s+',line):
        if s.strip():sents.append({'text':s.strip(),'b':b})
words=[]
for i,s in enumerate(sents):
    for w in s['text'].split():words.append({'w':w,'s':i,'b':s['b']})
def n(w):
    w=w.lower().replace('-',' ').split()[0] if '-' in w else w.lower()
    return re.sub(r'[^a-z0-9]','',w)
A=[n(x['w']) for x in words];B=[n(x[0]) for x in asr]
sm=difflib.SequenceMatcher(None,A,B,autojunk=False)
t0=[None]*len(words);t1=[None]*len(words);matched=0
for a,bb,size in sm.get_matching_blocks():
    for k in range(size):t0[a+k]=asr[bb+k][1];t1[a+k]=asr[bb+k][2];matched+=1
# fuzzy pass inside replace opcodes: equal-length replaces map 1:1
for tag,i1,i2,j1,j2 in sm.get_opcodes():
    if tag=='replace':
        for k in range(i2-i1):
            j=j1+round(k*(j2-j1)/(i2-i1))
            if j<j2 and t0[i1+k] is None:t0[i1+k]=asr[j][1];t1[i1+k]=asr[min(j2-1,j1+round((k+1)*(j2-j1)/(i2-i1))-1 if (k+1)*(j2-j1)/(i2-i1)>=1 else j)][2]
# interpolate remaining gaps
idx=[i for i in range(len(words)) if t0[i] is not None]
for i in range(len(words)):
    if t0[i] is None:
        p=max([k for k in idx if k<i],default=None);q=min([k for k in idx if k>i],default=None)
        a=t1[p] if p is not None else 0;bq=t0[q] if q is not None else dur
        cnt=(q if q is not None else len(words))-(p if p is not None else -1)
        f=(i-(p if p is not None else -1))/cnt;t0[i]=a+(bq-a)*(f-0.5/cnt);t1[i]=a+(bq-a)*(f+0.4/cnt)
for i,w in enumerate(words):
    w['t0']=round(t0[i],3);w['t1']=round(max(t1[i],t0[i]+0.08),3)
# monotonic fix
for i in range(1,len(words)):
    if words[i]['t0']<words[i-1]['t0']:words[i]['t0']=words[i-1]['t0']+0.01
for i,s in enumerate(sents):
    ws=[w for w in words if w['s']==i];s['t0']=ws[0]['t0'];s['t1']=ws[-1]['t1']
open(f'{d}/vo_words.js','w').write('window.VO='+json.dumps({'dur':dur,'sents':sents,'words':words},ensure_ascii=False)+';\n')
rep=[f'matched {matched}/{len(words)} script words to {len(asr)} ASR words']+[f"{i:3d} b{s['b']} {s['t0']:7.2f}-{s['t1']:7.2f} | {s['text'][:80]}" for i,s in enumerate(sents)]
open(f'{d}/align_report.txt','w').write('\n'.join(rep)+'\n');print(rep[0])
