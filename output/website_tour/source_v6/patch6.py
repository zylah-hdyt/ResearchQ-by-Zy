f='video6.html';s=open(f).read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:70],s.count(a));s=s.replace(a,b)
# ---------- palette: cool white + site blue, orange only for the brand dot
for a,b in [('#F2EFE9','#F5F7FC'),('#FBFAF7','#FFFFFF'),('#1B1A18','#0F172A'),('#8C877E','#64748B'),('#CBC5BA','#CBD5E1'),('#E3DED5','#E2E8F0'),
            ('#EE6A1F','#2453E8'),('#F6C9AE','#BFD0FF'),('#FAF6EF 48%,#EFE7DA 100%','#F6F8FD 48%,#E4EAF6 100%'),('rgba(110,80,40,.14)','rgba(30,50,110,.13)'),
            ('rgba(92,64,28,','rgba(20,35,80,'),('rgba(70,45,15,','rgba(20,35,80,'),('rgba(60,40,15,','rgba(20,35,80,'),('#D9D1C3','#C9D3E6'),('#D2C9BA','#C9D3E6'),('#E3DBCD','#DCE3F0'),
            ('rgba(238,106,31,.07)','rgba(36,83,232,.09)'),('rgba(238,106,31,.05)','rgba(36,83,232,.07)'),('rgba(238,106,31,0)','rgba(36,83,232,0)'),('rgba(27,26,24,.11)','rgba(15,23,42,.10)'),
            ('rgba(238,106,31,.18)','rgba(36,83,232,.20)'),('rgba(238,106,31,.20)','rgba(36,83,232,.16)'),('rgba(251,250,247,.86)','rgba(255,255,255,.9)'),
            ('[242,239,233]','[245,247,252]'),('[27,26,24]','[15,23,42]'),('[140,135,126]','[100,116,139]')]:
    s=s.replace(a,b)
R(".dot{display:inline-block;width:.16em;height:.16em;border-radius:50%;background:var(--acc);",".dot{display:inline-block;width:.16em;height:.16em;border-radius:50%;background:#EE6A1F;")
R("#wm i{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--acc);","#wm i{display:inline-block;width:10px;height:10px;border-radius:50%;background:#EE6A1F;")
R('<div class="ab mono" id="hudl" style="right:64px;top:1840px;font-size:20px;color:rgba(27,26,24,.42)">researchqofficial</div>','')
# S0: the student is the hero now, drop the page icon
s=s.replace("</style>","""#p0,#r0,#sh0,#i0{display:none}
.mt{position:absolute;left:0;top:0;transform-origin:50% 100%;will-change:transform}.mt img{position:absolute;left:0;bottom:0;width:100%}
#vig{background:radial-gradient(ellipse 75% 60% at 50% 52%,rgba(15,23,42,0) 55%,rgba(15,23,42,.42) 100%);pointer-events:none}
#bok i{position:absolute;border-radius:50%;background:radial-gradient(circle,rgba(36,83,232,.20),rgba(36,83,232,0) 70%)}
#bio{position:absolute;left:160px;top:480px;width:760px;height:1172px;border-radius:46px;overflow:hidden;box-shadow:0 0 0 1px rgba(15,23,42,.06),0 60px 110px rgba(20,35,80,.28),0 18px 36px rgba(20,35,80,.14);transform-origin:50% 100%}
#bio img{width:760px;display:block}
#bring{position:absolute;left:18px;top:582px;width:724px;height:126px;border-radius:70px;box-shadow:0 0 0 6px #EE6A1F,0 0 0 18px rgba(238,106,31,.22),0 0 50px rgba(238,106,31,.5);opacity:0}
#rip{position:absolute;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.75);left:0;top:0;opacity:0}
#fing{position:absolute;width:84px;height:84px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 0 0 5px #2453E8,0 14px 30px rgba(20,35,80,.35);opacity:0}
</style>""",1)
# ---------- DOM: mascot layers, rays, bokeh, vignette
R(' <div id="web" class="full"',''' <div id="vig" class="full"></div>
 <div id="bok" class="full"></div>
 <svg id="rays" class="full" width="1080" height="1920" style="position:absolute;left:0;top:0;opacity:0"><g id="raysg" transform="translate(540 1230)">${Array.from({length:18},(_,i)=>`<path d="M0 0 L ${(Math.cos(i/18*6.283-.06)*1500).toFixed(0)} ${(Math.sin(i/18*6.283-.06)*1500).toFixed(0)} L ${(Math.cos(i/18*6.283+.06)*1500).toFixed(0)} ${(Math.sin(i/18*6.283+.06)*1500).toFixed(0)} Z" fill="${i%2?'rgba(36,83,232,.10)':'rgba(255,255,255,.55)'}"/>`).join('')}</g></svg>
 <div id="mascA" class="full"></div>
 <div id="web" class="full"''')
R(' <div id="hud" class="full">',' <div id="mascB" class="full"></div>\n <div id="hud" class="full">')
s=s.replace('${Array.from','RAYS_PLACEHOLDER',1)
i=s.index('RAYS_PLACEHOLDER');j=s.index('</g></svg>',i)
s=s[:i]+s[j:]   # rays filled by JS below
# rows of S1 a bit higher so the student fits under them
R("const y=640+i*330;","const y=560+i*280;")
# ---------- closing: drop the URL, add link-in-bio card
R("""head(LK,[{y:1290,s:54,w:[['Kunjungi',49.3,'m'],['ResearchQ',49.76],['Official',50.3,'k'],['sekarang.',50.74,'m']]}],49.2,99);
LK.insertAdjacentHTML('beforeend',`<div id="pill" style="top:1430px"><div><b></b><span id="put"></span></div></div>`);
const URLT='researchqofficial.netlify.app';""",
"""LK.insertAdjacentHTML('beforeend',`<div id="bio"><img src="img/linktree.jpg"><div id="bring"></div><div id="rip"></div><div id="fing"></div></div>`);
head(LK,[{y:200,s:100,w:[['Klik',49.35],['link',49.55],['di',49.75],['bio',49.95,'k']]},{y:0,s:74,w:[['Pilih',50.35,'m'],['Product',50.6,'k'],['&amp;',50.75,'k'],['Service',50.9,'k']]}],49.2,99);""")
NEWEND=""" const up=io3(P(t,48.9,49.55));LKel.style.transform=`translateY(${(-320*up).toFixed(1)}px) scale(${L(1,.78,up).toFixed(4)})`;LKel.style.opacity=(1-up).toFixed(3);LKel.style.filter=up>.02?`blur(${(up*12).toFixed(1)}px)`:'none';
 const bp=o5(P(t,49.1,50.0)),bio=$('#bio');bio.style.display=t>49.05?'block':'none';
 bio.style.transform=`perspective(1500px) translateY(${((1-bp)*1350).toFixed(1)}px) rotateX(${L(22,0,bp).toFixed(2)}deg) scale(${(L(.9,1,bp)*L(1,1.03,P(t,50,53))).toFixed(4)})`;
 const tx=470,ty=645,fa=o5(P(t,50.45,50.9)),press=Math.sin(Math.PI*P(t,50.9,51.15));const fg=$('#fing');fg.style.opacity=(fa*(1-P(t,51.6,51.9))).toFixed(3);
 fg.style.transform=`translate(${(L(tx+180,tx,fa)-42).toFixed(1)}px,${(L(ty+260,ty,fa)-42).toFixed(1)}px) scale(${(1-.22*press).toFixed(3)})`;
 const rp=o3(P(t,50.95,51.7)),ri=$('#rip');ri.style.opacity=(rp>0?(1-rp)*.9:0).toFixed(3);ri.style.transform=`translate(${tx-20}px,${ty-20}px) scale(${(1+rp*22).toFixed(2)})`;
 const rg=$('#bring');rg.style.opacity=o3(P(t,50.95,51.3)).toFixed(3);rg.style.transform=`scale(${(L(1.08,1,o5(P(t,50.95,51.5)))+.012*Math.sin(t*6)*P(t,51.3,51.6)).toFixed(4)})`}"""
i=s.index(" const up=io3(P(t,48.95,49.7))");j=s.index("\n",s.index("const n=Math.round(URLT.length",i));s=s[:i]+NEWEND+s[j:]

# ---------- mascot, mood, shake, rays, bokeh
R("function render(t){world(t);",r"""// ---------------- story: the student (ResearchQ mascot, untouched art), mood + camera shake
const TR6=[
 {L:'A',poses:[[0.25,'m_think'],[2.62,'m_warn']],a:0.25,b:3.3,x:540,y:1660,h:800,in:'pop',out:'up'},
 {L:'A',poses:[[3.9,'n_shrug']],a:3.9,b:9.0,x:850,y:1990,h:640,in:'b',out:'l'},
 {L:'A',poses:[[9.35,'n_idea'],[11.28,'m_point'],[13.02,'m_open'],[14.84,'m_think']],a:9.35,b:17.3,x:875,y:1990,h:560,in:'b',out:'l'},
 {L:'A',poses:[[17.84,'m_think'],[21.96,'m_open'],[23.58,'n_idea']],a:17.9,b:24.95,x:540,y:1500,h:540,in:'pop',out:'shrink'},
 {L:'B',poses:[[43.95,'m_thumb']],a:43.95,b:45.05,x:900,y:1150,h:470,in:'r',out:'r'},
 {L:'B',poses:[[49.7,'n_wink']],a:49.7,b:99,x:880,y:1990,h:600,in:'b',out:'d'}];
const PR={m_open:[900,876],m_point:[900,872],m_think:[900,873],m_thumb:[900,876],m_warn:[900,881],n_idea:[951,1180],n_present:[1198,1177],n_shrug:[1233,1179],n_wink:[858,1182]};
TR6.forEach((k,i)=>{const w=Math.max(...k.poses.map(p=>PR[p[1]][0]/PR[p[1]][1]*k.h));k.w=w;
 $(k.L==='A'?'#mascA':'#mascB').insertAdjacentHTML('beforeend',`<div class="mt" id="mt${i}" style="width:${w.toFixed(0)}px;height:${k.h}px;filter:drop-shadow(0 30px 40px rgba(20,35,80,.18))">${k.poses.map((p,j)=>`<img id="mt${i}_${j}" src="mascot/b_${p[1]}.png" style="height:${k.h}px;width:auto;left:50%;transform:translateX(-50%)">`).join('')}</div>`)});
$('#rays').innerHTML=`<g id="raysg">${Array.from({length:18},(_,i)=>{const a=i/18*6.2832;const p=(d)=>`${(Math.cos(a+d)*1600).toFixed(0)} ${(Math.sin(a+d)*1600).toFixed(0)}`;return `<path d="M0 0 L ${p(-.07)} L ${p(.07)} Z" fill="${i%2?'rgba(36,83,232,.09)':'rgba(255,255,255,.6)'}"/>`}).join('')}</g>`;
$('#bok').innerHTML=Array.from({length:14},(_,i)=>`<i id="bk${i}"></i>`).join('');
const SHK=[[2.66,18],[7.88,11],[25.0,8]];
function shake(t){let x=0,y=0;for(const [a,m] of SHK)if(t>a&&t<a+.8){const d=t-a,e=m*Math.exp(-d*6);x+=e*Math.sin(d*61);y+=e*Math.cos(d*47)}return [x,y]}
function story(t){const [sx,sy]=shake(t);
 TR6.forEach((k,i)=>{const e=$('#mt'+i);const vis=t>=k.a-.05&&t<k.b+.6;e.style.display=vis?'block':'none';if(!vis)return;
  const p=ob(P(t,k.a,k.a+.6)),q=io3(P(t,k.b,k.b+.5));let tx=0,ty=0,sc=1,op=1,bl=0;
  if(k.in==='pop'){sc*=L(.6,1,p);op*=cl(p*2)}else if(k.in==='b')ty+=(1-p)*k.h*1.1;else if(k.in==='r')tx+=(1-p)*700;
  if(k.out==='up'){ty-=q*1100;bl=q*14}else if(k.out==='l'){tx-=q*1200;bl=q*16}else if(k.out==='shrink'){sc*=L(1,.4,q);op*=1-q}else if(k.out==='r'){tx+=q*700}else if(k.out==='d'){ty+=q*900}
  // pose swaps with a little squash
  let cur=0;k.poses.forEach((pp,j)=>{if(t>=pp[0])cur=j});const ls=k.poses[cur][0];const sq=cur>0?Math.exp(-(t-ls)*7)*Math.sin((t-ls)*18)*.06:0;
  k.poses.forEach((pp,j)=>{const im=$(`#mt${i}_${j}`);const on=j===cur?cl((t-pp[0])/.1+(j===0?1:0)):(j===cur-1?1-cl((t-k.poses[cur][0])/.1):0);im.style.opacity=on.toFixed(3)});
  const br=1+.012*Math.sin(t*2.4+i);const ro=Math.sin(t*1.3+i)*.8;const sh=k.L==='A'?[sx,sy]:[0,0];
  e.style.transform=`translate(${(k.x-k.w/2+tx+sh[0]).toFixed(1)}px,${(k.y-k.h+ty+sh[1]).toFixed(1)}px) rotate(${ro.toFixed(2)}deg) scale(${(sc*(1+sq)).toFixed(4)},${(sc*br*(1-sq)).toFixed(4)})`;
  e.style.opacity=op.toFixed(3);e.style.filter=`drop-shadow(0 30px 40px rgba(20,35,80,.18))${bl>.3?` blur(${bl.toFixed(1)}px)`:''}${k.L==='A'?` saturate(${mood(t).toFixed(3)})`:''}`});
 // mood: muted + vignette while the problem is told, color and light come back on the idea
 $('#vig').style.opacity=(.95*(1-io2(P(t,17.8,24.2)))).toFixed(3);
 const ra=o5(P(t,23.9,24.6))*(1-P(t,25.0,25.6));const rs=$('#rays');rs.style.opacity=ra.toFixed(3);$('#raysg').setAttribute('transform',`translate(540 1230) rotate(${(t*6).toFixed(1)}) scale(${L(.6,1.1,o5(P(t,23.9,25.4))).toFixed(3)})`);
 const bo=(1-P(t,25.0,25.6));$('#bok').style.opacity=bo.toFixed(3);if(bo>0)for(let i=0;i<14;i++){const e=$('#bk'+i);const z=40+((i*53)%110);const x=((i*211)%1080),y0=((i*397)%1920);const y=(y0-t*(18+i*3))%2100;
  e.style.width=e.style.height=z+'px';e.style.transform=`translate(${(x+Math.sin(t*.7+i)*30).toFixed(1)}px,${(y<-100?y+2100:y).toFixed(1)}px)`}
 return [sx,sy]}
const mood=t=>L(.62,1,io2(P(t,17.8,24.2)));
function render(t){const SXY=story(t);world(t,SXY);""")
R("function world(t){","function world(t,SXY=[0,0]){")
R("W.style.transform=`translate(${(540-c.x*c.z).toFixed(2)}px,${(960-c.y*c.z).toFixed(2)}px) scale(${c.z.toFixed(5)})`;",
  "W.style.transform=`translate(${(540-c.x*c.z+SXY[0]).toFixed(2)}px,${(960-c.y*c.z+SXY[1]).toFixed(2)}px) scale(${c.z.toFixed(5)})`;")
R("W.style.filter='url(#mb)'}else W.style.filter='none';","W.style.filter=`saturate(${mood(t).toFixed(3)}) url(#mb)`}else W.style.filter=`saturate(${mood(t).toFixed(3)})`;")
R("const hid=[W,LK,...HG.map(g=>g.el)]","const hid=[W,LK,...HG.map(g=>g.el)]")
s=s.replace('<title>ResearchQ brand film v5</title>','<title>ResearchQ brand film v6</title>')
open(f,'w').write(s)
print('ok')
