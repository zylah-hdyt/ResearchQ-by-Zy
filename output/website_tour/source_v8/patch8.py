s=open('video7.html').read()
def R(a,b):
    global s
    assert s.count(a)==1,(a[:70],s.count(a));s=s.replace(a,b)
# no character at all
L=s.split('\n');a=next(i for i,l in enumerate(L) if l.startswith('const TR6=['));b=next(i for i in range(a,len(L)) if L[i].startswith('const PR='))
L[a:b]=['const TR6=[];'];s='\n'.join(L)
R("#p0,#r0,#sh0,#i0{display:none}","[id^=sp],[id^=sr],[id^=ssh]{display:none}\n.wp{position:absolute;overflow:hidden;border-radius:34px;background:#fff;box-shadow:0 0 0 1px rgba(15,23,42,.06),0 50px 100px rgba(20,35,80,.20),0 14px 30px rgba(20,35,80,.10)}\n.wp .bar{position:absolute;left:0;top:0;right:0;height:46px;background:#F1F4FA;border-bottom:1px solid #E2E8F0}.wp .bar i{position:absolute;top:17px;width:12px;height:12px;border-radius:50%;background:#CBD5E1}\n.wp .vw{position:absolute;left:0;top:46px;right:0;bottom:0;overflow:hidden}.wp .vw img{position:absolute;left:0;top:0;width:1080px;height:1920px;transform-origin:0 0}")
# step stations: web panel in the middle, 3D icons become corner accents
R("${img(s.ic,540,1060,460,'si'+i)}${img(s.ic2,850,790,190,'sj'+i)}","${wpanel('wp'+i,160,690,760,WP[i].r)}${img(s.ic,880,730,230,'si'+i)}${img(s.ic2,170,1390,170,'sj'+i)}")
R("const STEPS=[","""// real web footage for each step (scene 3 onward)
const WP=[{k:'folders',segs:[[9.4,11.05,185,245]],r:[0,720,1080,1620]},{k:'folders',segs:[[11.3,12.8,315,380]],r:[0,720,1080,1620]},
 {k:'olah',segs:[[13.05,14.6,1,60]],r:[0,200,1080,1100]},{k:'home',segs:[[14.9,17.4,790,836]],r:[0,640,1080,1540]},
 {k:'home',segs:[[21.9,25.3,468,471]],r:[0,800,1080,1400],ring:1}];
function wpanel(id,x,y,w,r){const h=w*(r[3]-r[1])/r[2];return `<div class="wp" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${(h+46).toFixed(0)}px"><div class="bar"><i style="left:22px"></i><i style="left:42px;background:#DCE3EE"></i><i style="left:62px;background:#E5EAF2"></i></div><div class="vw"><img id="${id}i"></div></div>`}
const STEPS=[""")
R(" ${RING.map((k,i)=>`<div class=\"ab\" id=\"ro${i}\""," ${wpanel('wp4',220,1230-210,640,WP[4].r)}\n ${RING.map((k,i)=>`<div class=\"ab\" id=\"ro${i}\"")
R("function render(t){const SXY=story(t);world(t,SXY);const r=shotT(t);const ps=r.ps;","""function panels(t){const ps=[];if(t>26)return ps;WP.forEach((w,i)=>{const e=$('#wp'+i);const a=w.segs[0][0];const p=o5(P(t,a+.05,a+.75));
  e.style.opacity=cl(p*1.5).toFixed(3);e.style.transform=`translateY(${((1-p)*140+Math.sin(t*1.2+i)*5).toFixed(1)}px) scale(${L(.88,1,p).toFixed(4)})`;
  const im=$('#wp'+i+'i');const vw=e.querySelector('.vw');const sc=vw.clientWidth/w.r[2]||(+e.style.width.replace('px',''))/w.r[2];
  im.style.transform=`translate(${(-w.r[0]*sc).toFixed(1)}px,${(-(w.r[1]+P(t,a,a+3)*40)*sc).toFixed(1)}px) scale(${sc.toFixed(4)})`;
  if(t>a-1.2&&t<a+4.2){const src=fpath(w.k,frameOf(w.segs,t));if(im.dataset.s!==src){im.dataset.s=src;im.src=src;ps.push(im.decode().catch(()=>{}))}}});return ps}
function render(t){const SXY=story(t);world(t,SXY);const r=shotT(t);const ps=r.ps.concat(panels(t));""")
R("const SRC={intro:['rec/intro/',1080,1920,921],","const SRC={intro:['rec/intro/',1080,1920,921],folders:['rec/folders/',1080,1920,428],home:['rec/home/',1080,1920,1415],")
s=s.replace('<title>ResearchQ brand film v7</title>','<title>ResearchQ brand film v8</title>')
open('video8.html','w').write(s);print('ok')
