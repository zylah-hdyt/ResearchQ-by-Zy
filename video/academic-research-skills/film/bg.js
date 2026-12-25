// Backgrounds: drawn motion that shows what is being explained. Keyed by scene start; the number picks the colour.
const BGMAP={0:'m:cite:0',10.6:'m:write:1',19.5:'m:check:2',23.75:'m:link:3',31.5:'m:flow:4',45.75:'m:check:5',52.4:'m:cite:6',61.95:'m:cite:7',66.75:'m:check:8',73.3:'m:flow:9',85.1:'m:link:10',87.2:'m:cite:11',97.1:'m:link:12',102.4:'m:link:13',112.2:'m:check:14',124.9:'m:check:15',130.3:'m:code:16',136.5:'m:code:17',147.5:'m:flow:18',151.6:'m:search:19',160.25:'m:write:20',173.2:'m:review:21',183.3:'m:flow:22',192.7:'m:screen:23',202.45:'m:flow:24',206.2:'m:flow:25',222:'m:flow:26',227.2:'m:search:27',233.85:'m:flow:28',244:'m:duo:29',247.9:'m:review:30',251.6:'m:review:31',259.4:'m:review:32',270.7:'m:check:33',277:'m:review:34',286.4:'m:review:35',292.2:'m:search:36',297.4:'m:search:37',306.6:'m:write:38',313.4:'m:check:39',321.1:'m:review:40',330.4:'m:screen:41',346.4:'m:screen:42',351.05:'m:code:43',354.95:'m:code:44',374.35:'m:code:45',382.3:'m:code:46',389.45:'m:code:47',401.4:'m:write:48',412.8:'m:cost:49',419.1:'m:cost:50',434.2:'m:cost:51',443.55:'m:cost:52',454.1:'m:cost:53',467:'m:check:54',469:'m:check:55',483.7:'m:review:56',490.45:'m:flow:57',497.35:'m:check:58',505:'m:cite:59',521.3:'m:cite:60',530.35:'m:check:61',534.5:'m:link:62',543:'m:link:63',547.85:'m:link:64',556.35:'m:link:65',560.3:'m:write:66',565.6:'m:write:67',582:'m:write:68',595.85:'m:search:69',599.65:'m:write:70',609.1:'m:search:71',619.2:'m:flow:72',626.75:'m:duo:73',637.75:'m:code:74',640.05:'m:duo:75'};
const paintBg=(()=>{
const HUE=['#14213D','#3A1F1A','#0E3B2E','#2C1B47','#1F2A33','#101014','#123A63'];
const R=(x,y,w,h,f,r=8,o=1)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${r}" fill="${f}" opacity="${o}"/>`;
const C=(x,y,r,f,o=1)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${f}" opacity="${o}"/>`;
const P=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const cl=v=>Math.max(0,Math.min(1,v)),rnd=i=>{const v=Math.sin(i*91.7+3.1)*43758.5;return v-Math.floor(v)};
const OK='#4CD08A',NO='#FF6B5E',HI='#FFC857',LN='rgba(255,255,255,.34)',PG='rgba(255,255,255,.10)';
const tick=(x,y,k)=>P(`M${x} ${y}l${14} ${14}l${26} ${-30}`,OK,9,`stroke-dasharray="70" stroke-dashoffset="${(70*(1-cl(k))).toFixed(1)}"`);
const cross=(x,y,k)=>k>0?P(`M${x} ${y}l30 30M${x+30} ${y}l-30 30`,NO,9,`opacity="${cl(k)}"`):'';
// text drawn as bars: k = how much of the block is written
const lines=(x,y,w,n,gap,seed,k=1,c=LN)=>[...Array(n)].map((_,i)=>{const f=cl(k*n-i);return f?R(x,y+i*gap,w*(.55+.45*rnd(seed+i))*f,12,c,6):''}).join('');
const ART={
 cite(t){let s='';for(let c=0;c<3;c++){const x=70+c*640;for(let i=0;i<7;i++){const y=((i*210-t*(34+c*9))%1470+1470)%1470-190,bad=rnd(i*7+c)>.62,a=cl((900-y)/160);
   s+=R(x,y,520,170,PG,18)+R(x+28,y+28,60,14,HI,7,.8)+lines(x+28,y+64,430,3,34,i+c*13)+(bad?R(x+20,y+66,460*a,6,NO,3)+cross(x+450,y+22,a):'')}}return s},
 check(t){let s='';for(let c=0;c<3;c++){const x=90+c*620,y=90+(c%2)*70,p=((t*.16+c*.33)%1);s+=R(x,y,500,860,PG,22)+lines(x+44,y+60,330,15,52,c*31);
   for(let i=0;i<15;i++){const k=(p*17-i);if(k>0)s+=rnd(c*31+i)>.8?R(x+32,y+52+i*52,400,28,HI,8,.30*cl(k)):tick(x+426,y+58+i*52,k)}
   s+=R(x-14,y+40+p*800,528,56,OK,28,.16)+R(x-14,y+92+p*800,528,4,OK,2,.9)}return s},
 link(t){let s='';for(let i=0;i<4;i++){const y=90+i*245,p=((t*.22+i*.27)%1),ok=(i+Math.floor(t*.22+i*.27))%3!==0,k=cl(p*1.6);
   s+=R(80,y,520,170,PG,18)+lines(112,y+36,440,3,38,i*5)+R(1320,y,520,170,PG,18)+lines(1352,y+36,440,3,38,i*11)+R(1352,y+72,440*cl(p*2),28,ok?OK:NO,8,.35);
   const d=`M600 ${y+85}C860 ${y+85} 1060 ${y+85+(i%2?70:-70)} 1320 ${y+85}`;s+=P(d,ok?OK:NO,6,ok?`stroke-dasharray="820" stroke-dashoffset="${(820*(1-k)).toFixed(1)}"`:`stroke-dasharray="18 22" opacity="${k}"`)+(ok?(k>=1?C(960,y+85+(i%2?52:-52),14,OK):''):cross(945,y+70+(i%2?52:-52),p*3-1.4))}return s},
 search(t){const cx=300,cy=900;let s='';for(let r=0;r<3;r++){const k=(t*.33+r/3)%1;s+=`<circle cx="${cx}" cy="${cy}" r="${60+k*420}" fill="none" stroke="${HI}" stroke-width="5" opacity="${(.5*(1-k)).toFixed(3)}"/>`}
   for(let i=0;i<9;i++){const col=i%3,x=850+col*360+(i%2)*40,y=70+Math.floor(i/3)*340+col*45,p=(t*.3+rnd(i))%1,d=`M${cx} ${cy}C${cx+380} ${cy} ${x-300} ${y+80} ${x} ${y+80}`;
     s+=P(d,'rgba(255,255,255,.14)',4)+P(d,HI,7,`stroke-dasharray="90 2000" stroke-dashoffset="${(-p*1500+90).toFixed(1)}"`)+R(x,y+Math.sin(t+i)*8,270,170,PG,18)+lines(x+24,y+34+Math.sin(t+i)*8,220,3,36,i*3)}
   return s+C(cx,cy,66,HI,.95)+`<circle cx="${cx-8}" cy="${cy-8}" r="24" fill="none" stroke="#14213D" stroke-width="11"/>`+P(`M${cx+10} ${cy+10}l22 22`,'#14213D',11)},
 write(t){let s='';for(let c=0;c<3;c++){const x=80+c*630,y=70+((c+1)%2)*80,k=(t*.11+c*.31)%1.15;s+=R(x,y,520,900,PG,22)+R(x+110,y+54,300,26,'rgba(255,255,255,.6)',13)+lines(x+52,y+130,416,14,52,c*17,cl(k));
   const n=Math.min(13,Math.floor(cl(k)*14)),f=cl(k)*14-n;s+=R(x+52+416*(.55+.45*rnd(c*17+n))*cl(f)+6,y+122+n*52,5,30,HI,2,Math.sin(t*9)>0?1:.2)}return s},
 review(t){let s='';for(let c=0;c<2;c++){const x=110+c*1240;s+=R(x,70,460,940,PG,22)+lines(x+40,130,380,16,54,c*23);for(let i=0;i<4;i++){const p=cl(((t*.2+i*.21+c*.4)%1)*3),y=126+(i*4+1)*54;
     s+=R(x+32,y,390*p,22,i%2?NO:HI,8,.45);const bx=c?x-250:x+500,a=cl(p*2-1);s+=`<g opacity="${a}">`+R(bx,y-34+(1-a)*24,210,96,'rgba(255,255,255,.92)',24)+C(bx+36,y-2,15,i%2?NO:HI)+lines(bx+62,y-12,120,2,28,i,1,'rgba(20,20,30,.35)')+'</g>'+P(`M${c?x-40:x+430} ${y+11}H${c?x+30:x+498}`,'rgba(255,255,255,.3)',3)}}return s},
 flow(t){const pt=[[520,100],[1000,150],[1450,100],[1810,330],[1770,800],[1300,990],[640,990]],d='M'+pt.map(p=>p.join(' ')).join('L'),p=(t*.11)%1,q=p*6,j=Math.min(5,Math.floor(q)),f=q-j;
   let s=P(d,'rgba(255,255,255,.18)',8,'stroke-dasharray="4 26"')+P(d,HI,9,`pathLength="100" stroke-dasharray="${(p*100).toFixed(2)} 100"`);
   pt.forEach((a,i)=>{const on=q>=i-.05;s+=C(a[0],a[1],on?62:50,on?HI:'#3B4356')+C(a[0],a[1],on?26:20,on?'#FFF':'rgba(255,255,255,.3)');if(on&&q<i+.8)s+=`<circle cx="${a[0]}" cy="${a[1]}" r="${62+(q-i)*80}" fill="none" stroke="${HI}" stroke-width="5" opacity="${cl(1-(q-i)/.8)}"/>`});
   return s+C(pt[j][0]+(pt[j+1][0]-pt[j][0])*f,pt[j][1]+(pt[j+1][1]-pt[j][1])*f,18,'#FFF')},
 screen(t){let s=R(930,40,16,1000,'rgba(255,255,255,.35)',8)+tick(1760,90,1)+cross(1765,960,1);for(let i=0;i<14;i++){const p=((t*.09+i/14)%1),x=-260+p*2300,ok=rnd(i)>.45,k=cl((x-940)/420),y=455+(rnd(i+40)-.5)*220+(ok?-330:350)*k*k*(3-2*k);
     s+=R(x,y,200,140,x<940?'rgba(255,255,255,.16)':ok?'rgba(76,208,138,.35)':'rgba(255,107,94,.22)',16)+lines(x+20,y+30,160,3,32,i)}return s},
 code(t){let s='';for(let c=0;c<3;c++){const x=90+c*640,off=(t*(42+c*12))%62;for(let i=-1;i<18;i++){const n=Math.floor((t*(42+c*12))/62)+i+c*50,y=i*62-off+20,ind=Math.floor(rnd(n)*3)*40,col=[LN,LN,'rgba(120,200,255,.55)','rgba(255,200,87,.6)',  'rgba(76,208,138,.55)'][Math.floor(rnd(n+9)*5)];
     if(rnd(n+4)>.15)s+=R(x+ind,y,70+rnd(n+1)*110,18,col,9)+R(x+ind+90+rnd(n+1)*110,y,60+rnd(n+2)*220,18,LN,9,.7)}}return s},
 cost(t){let s='';for(let i=0;i<14;i++){const h=110+i*34+Math.sin(t*1.4+i*.8)*46,x=70+i*132;s+=R(x,1010-h,92,h,i%3===2?HI:'rgba(255,255,255,.16)',16,i%3===2?.75:1)}
   for(let i=0;i<10;i++){const p=(t*.14+rnd(i))%1,x=100+rnd(i+5)*1720,y=-60+p*640;s+=C(x,y,30,HI,.8*(1-p*.6))+C(x,y,17,'none',1)+`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="none" stroke="#8A6A1F" stroke-width="5" opacity=".7"/>`}
   return s+P('M70 760 C500 720 760 610 1060 520 S1600 260 1860 170','#FFF',7,`pathLength="100" stroke-dasharray="${((t*.14)%1.2*100).toFixed(1)} 200" opacity=".8"`)},
 duo(t){let s='';[['#E6794F',0,'M-80 900C420 900 700 1000 1100 930S1700 700 2000 560'],['#FFF',.08,'M-80 1010C480 1010 800 1070 1200 1020S1760 850 2000 720']].forEach(([c,o,d],i)=>{s+=P(d,c,6,'stroke-dasharray="4 30" opacity=".55"');
     const q=document.createElementNS('http://www.w3.org/2000/svg','path');q.setAttribute('d',d);const L=q.getTotalLength(),p=(t*.075+o)%1,a=q.getPointAtLength(p*L),b=q.getPointAtLength(Math.min(L,p*L+6)),g=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
     s+=P(d,c,10,`pathLength="100" stroke-dasharray="0 ${Math.max(0,p*100-16).toFixed(1)} 16 200"`)+`<g transform="translate(${a.x} ${a.y}) rotate(${g})"><path d="M46 0L-34 -34L-16 0L-34 34Z" fill="${c}"/></g>`});
   for(let i=0;i<40;i++)s+=C((rnd(i)*2100-t*(10+rnd(i+1)*22))%2000<0?((rnd(i)*2100-t*(10+rnd(i+1)*22))%2000)+2000:(rnd(i)*2100-t*(10+rnd(i+1)*22))%2000,rnd(i+2)*1080,2+rnd(i+3)*3,'#FFF',.5);return s}};
return function(el,t){const[,n,i]=el.dataset.k.split(':');el.style.background=HUE[i%HUE.length];
 el.innerHTML=`<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"><g${i%2&&n!=='flow'&&n!=='screen'&&n!=='search'?' transform="translate(1920 0) scale(-1 1)"':''}>${ART[n](t)}</g><radialGradient id="dim"><stop offset="0" stop-color="${HUE[i%HUE.length]}" stop-opacity=".92"/><stop offset=".6" stop-color="${HUE[i%HUE.length]}" stop-opacity=".75"/><stop offset="1" stop-color="${HUE[i%HUE.length]}" stop-opacity="0"/></radialGradient><ellipse cx="960" cy="540" rx="900" ry="430" fill="url(#dim)"/></svg>`}
})();
// scene number -> how much of the camera move to keep (see mac.js)
const CALM={0:.1,1:.1,11:0,13:.3,19:0,20:0,23:0,27:0,37:0,38:0,47:.1,48:0,52:0,55:0,64:0,73:0};
