# 15 fps Cycles frames -> 30 fps 1080p jpgs, and the frame-count table
cd "$(dirname "$0")"; export PATH=$HOME/.local/ffmpeg:$PATH; export RUN=${1:-r1}
for s in blocks use wide six; do [ -d shots/a/$s ] || continue
 python3 - $s <<'P'
import os,sys,json
s=sys.argv[1];d=f'shots/a/{s}';n={'blocks':61,'use':47,'wide':62,'six':103}[s];h=sorted(int(f[:4]) for f in os.listdir(d) if f.endswith('.jpg'))
os.makedirs(f'shots/al/{s}',exist_ok=True)
even=all(x%2==0 for x in h);json.dump(even,open(f'shots/al/{s}.even','w'))
full=[x for x in range(n) if x in h];print(s,len(h),'of',n,'max gap',max([b-a for a,b in zip(h,h[1:])] or [0]))
# concat list with real durations so uneven sampling interpolates correctly
L=[]
for a,b in zip(h,h[1:]+[h[-1]+1]):L.append(f"file '../../a/{s}/{a:04d}.jpg'\nduration {(b-a)/15:.5f}")
L.append(f"file '../../a/{s}/{h[-1]:04d}.jpg'");open(f'shots/al/{s}/list.txt','w').write('\n'.join(L))
P
 mkdir -p shots/a30/$RUN/$s
 ffmpeg -y -v error -f concat -safe 0 -i shots/al/$s/list.txt -vf "settb=1/30000,minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none,scale=1920:1080:flags=lanczos,unsharp=5:5:0.5" -q:v 2 shots/a30/$RUN/$s/%04d.jpg
 [ -d shots/a_30fps/$s ] && ls shots/a_30fps/$s | xargs -P4 -I{} sh -c 'f={}; n=$(expr ${f%.jpg} + 1); ffmpeg -y -v error -threads 1 -i shots/a_30fps/'$s'/$f -vf "scale=1920:1080:flags=lanczos,unsharp=5:5:0.5" -q:v 2 shots/a30/'$RUN'/'$s'/$(printf %04d $n).jpg'
done
python3 - <<'P'
import os,json
N={d:len(os.listdir('footage/'+d)) for d in os.listdir('footage') if d!='_src' and os.path.isdir('footage/'+d)}
for s in ('blocks','use','wide','six'):
    N['a_'+s]=len(os.listdir(f"shots/a30/{os.environ['RUN']}/{s}")) if os.path.isdir(f"shots/a30/{os.environ['RUN']}/{s}") else 1
open('film/n.js','w').write('const N='+json.dumps(N)+',RUN='+json.dumps(os.environ['RUN'])+';');print(N)
P
