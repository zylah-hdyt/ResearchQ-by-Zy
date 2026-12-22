// TikTok cut, 1080x1920. Cue times are the word times of the user's VO (words.js).
// Safe area: text stays inside x 60..1020, y 180..1560.
const T=(txt,y,size,a='',st='',x=0,w_=1080,al='center')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;text-align:${al};font:600 ${size}px/1.02 IN;letter-spacing:-.04em;${st}" ${a}>${txt}</div>`;
const M=(t,d=.55)=>`a="mask ${(t-.08).toFixed(2)} ${d}"`;
const src=(txt,y=1500,col='inherit')=>T(txt,y,30,'',`font-weight:500;letter-spacing:0;opacity:.72;color:${col}`);
const half=(y,n,dx,t0,at)=>box(0,y,1080,960,'overflow:hidden',at,clip(n,t0,{x:dx,y:-127,w_:2160,h:1215}));
const GREEN='#7CF5C6',BLUE='#8FD0FF';
const swing=(x,k=3.2,f=9)=>x<=0?0:Math.exp(-k*x)*Math.sin(f*x);

// 0 hook
S(0,2.75,{bg:'black',cam:[1,1.05],html:box(0,0,1080,960,'','class="to" a="down 0 .6 960"')+box(0,960,1080,960,'','class="ts" a="up 0 .6 960"')+box(0,0,1080,1920,'background:rgba(0,0,0,.28)')+
  box(455,330,170,170,'','a="pop .05 .5 .3"',ic('claude-icon',170))+T('2',540,560,'a="big .05 .45 1.6"','line-height:1','0',1080)+T('model AI baru',1100,148,M(.45),'',0,1080)+T('dari Anthropic',1290,100,M(1.34),'opacity:.8')+T('akhirnya hadir',1430,100,M(1.76)),
  sfx:[[0,'impact',-5],[1.34,'tick',-7],[1.76,'thump',-6]]});
// 1 official release title, one half per model
S(2.75,5.72,{bg:'#04070A',tr:['zoom',.4],cam:[1,1.04],html:box(0,960,1080,960,'','class="ts"')+half(0,'title',0,2.75,'a="left 2.82 .5 1080"')+half(960,'title',-1080,2.75,'a="right 4.25 .5 1080"'),sfx:[[2.82,'whoosh',-5],[4.27,'whoosh',-5]]});
// 2 does more expensive mean better
S(5.72,9.6,{bg:'ink',tr:['push',.42],cam:[1,1.05],html:T('Tapi,',330,110,M(5.86),'color:#86868B')+T('yang lebih',560,150,M(7.48))+`<div class="mh" style="position:absolute;left:0;top:760px;width:1080px;text-align:center;font:600 270px/1 IN;letter-spacing:-.05em" ${M(7.78)}>mahal</div>`+T('selalu lebih',1100,140,M(8.1),'color:#a1a1a6')+`<div class="ug" style="position:absolute;left:0;top:1270px;width:1080px;text-align:center;font:600 250px/1.1 IN;letter-spacing:-.04em;overflow:hidden">${[...'unggul?'].map(c=>`<span style="display:inline-block">${c}</span>`).join('')}</div>`,
  init(el){this.tl=gsap.timeline({paused:true}).from(el.querySelectorAll('.ug span'),{yPercent:115,rotation:14,duration:.55,ease:'back.out(2)',stagger:.05})},
  tick(t,el){this.tl.seek(Math.max(0,t-8.75),false);$('.mh',el).style.scale=L(.72,1.08,E(t,7.8,.5,io))},sfx:[[5.72,'swoosh',-7],[7.82,'thump',-3],[8.8,'pop',-5]]});
// 3 release pop-up from the user's screen recording (chat sidebar cropped out)
S(9.6,15.1,{bg:'green',tr:['up',.45],cam:[1,1.03],html:T('Opus 5.6',240,180,M(9.82))+clip('popup',9.6,{x:40,y:520,w_:1000,h:698,st:'border-radius:30px;box-shadow:0 40px 90px rgba(0,10,6,.55)',at:'a="up 9.7 .6 500"'})+
  T('hadir dengan',1290,110,M(10.84)+' x="up 11.55 .25"','color:rgba(255,255,255,.7)')+T('kemampuan',1420,160,M(11.3)+' x="up 11.55 .25"')+T('reasoning',1270,150,M(11.72)+' x="up 13.6 .3"')+T('problem solving',1430,128,M(12.38)+' x="up 13.6 .3"')+T('untuk pekerjaan',1290,110,M(13.74),'color:rgba(255,255,255,.7)')+T('kompleks',1420,210,M(14.52)),
  sfx:[[9.6,'whoosh',-6],[11.72,'tick',-6],[12.4,'tick',-6],[14.52,'thump',-4]]});
// 4 Anthropic showed
S(15.1,16.7,{bg:'warm',tr:['left',.4],cam:[1,1.06],html:box(440,520,200,200,'','a="pop 15.15 .5 .3"',ic('anthropic-icon',200))+T('Anthropic',800,210,M(15.24))+T('nunjukin Opus',1050,130,M(16.02),'color:#86868B'),sfx:[[15.1,'swoosh',-7],[16.05,'tick',-6]]});
// 5 Linux in a browser tab (recreated in code, as in the long video)
S(16.7,18.62,{bg:'sky',tr:['wipe',.4],cam:[1,1.04],html:T('komputer Linux',250,140,M(16.78),'class="sh"')+T('di dalam browser',420,110,M(17.72))+
  box(60,640,960,820,'','class="win" a="up 16.75 .55 700"',box(0,0,960,96,'background:#E7E5DF','',box(30,20,420,76,'background:#fff;border-radius:22px 22px 0 0;font:500 32px/76px IN;padding-left:30px','','Linux in one tab'))+box(0,96,960,724,'background:#10151b','',`<div class="m" style="position:absolute;left:44px;top:48px;font-size:44px;line-height:1.75;color:#d6f5e4;white-space:pre">${typ('$ uname\nLinux\n$ ls\nDesktop  Documents\n$ python3 hello.py\nHello from a tab',16.9,55)}</div>`)+ic('linux-tux',230,'position:absolute;right:40px;bottom:36px','a="up 17.45 .5 200"'))+src('Demo Anthropic · tampilan dibuat ulang'),
  sfx:[[16.7,'whoosh',-6],[16.95,'keys',-8],[17.5,'pop',-6]]});
// 6 circuit board
S(18.62,19.78,{bg:'paper',nogrid:1,tr:['up',.35],html:clip('pcb2',18.62,{x:0,y:570,w_:1080,h:1080,rate:2})+T('merancang',230,160,M(18.72,.4))+T('sirkuit',400,200,M(19.08,.4))+src('Demo Anthropic · diuji lewat simulasi',1710),sfx:[[18.62,'swoosh',-6],[19.1,'tick',-6]]});
// 7 jigsaw
S(19.78,21.9,{bg:'#262424',tr:['left',.35],cam:[1,1.05],html:clip('jig1',19.78,{x:0,y:620,w_:1080,h:1080,rate:2,at:'x="fade 21.05 .2"'})+box(0,620,1080,1080,'','a="fade 21.05 .2"',clip('jig3',21.05,{x:0,y:0,w_:1080,h:1080}))+
  T(cnt(0,144,19.86,1.2),230,330,'a="big 19.82 .4 1.4"','font-variant-numeric:tabular-nums')+T('keping puzzle, disusun sendiri',580,66,M(20.82),'opacity:.85')+src('Demo Anthropic',1760,'#fff'),
  sfx:[[19.78,'whoosh',-6],[19.9,'ticks',-9],[21.1,'thump',-4]]});
// 8 Golden Gate: Blender first, then four times of day
S(21.9,24.4,{bg:'#04070A',tr:['zoom',.35],html:box(0,0,1080,1920,'','x="fade 22.9 .25"',clip('gbl',21.9,{x:0,y:520,w_:1080,h:1080,rate:2,pos:'0 0'})+ic('blender',170,'position:absolute;left:455px;top:250px','a="pop 22.0 .4 .3"')+T('di Blender',1660,90,M(22.3)))+
  [['gdawn',22.96],['gday',23.2],['gsun',23.44],['gnight',23.66]].map((g,i)=>clip(g[0],22.9,{x:0,y:i*480,w_:1080,h:481,pos:i==1?'50% 60%':'50% 45%',at:`a="${i%2?'right':'left'} ${(g[1]-.1).toFixed(2)} .45 1080"`})).join('')+
  T('Golden Gate',870,190,M(23.44),'text-shadow:0 4px 40px rgba(0,0,0,.85)'),sfx:[[21.9,'swoosh',-7],[22.96,'whoosh',-7],[23.5,'impact',-7]]});
// 9 Sonnet: three things kept in balance
S(24.4,29.15,{bg:'#04070A',tr:['cover',.45],cam:[1,1.04],html:box(0,0,1080,1920,'','class="ts"')+box(0,0,1080,1920,'background:rgba(0,10,30,.35)')+T('Claude',330,120,M(24.6),'color:rgba(255,255,255,.75)')+T('Sonnet 5.6',480,200,M(25.36))+T('keseimbangan',820,130,M(26.66))+
  `<div class="beam" style="position:absolute;left:40px;top:1130px;width:1000px;height:14px;border-radius:7px;background:#fff;transform-origin:50% 50%">${[['performa',27.52,0],['kecepatan',28.24,335],['biaya',28.88,740]].map(r=>`<span style="position:absolute;left:${r[2]}px;bottom:34px;font:600 ${66}px IN;letter-spacing:-.03em;white-space:nowrap" ${M(r[1])}>${r[0]}</span>`).join('')}</div>`+box(490,1150,100,90,'background:#fff;clip-path:polygon(50% 0,100% 100%,0 100%)'),
  tick(t,el){const a=t<27.5?0:t<28.24?-9*E(t,27.5,.35,io):t<28.88?L(-9,6,E(t,28.24,.4,io)):6*(1-E(t,28.88,.3))+6*swing(t-28.88,4,11);$('.beam',el).style.transform=`rotate(${a}deg)`},
  sfx:[[24.4,'whoosh',-5],[27.55,'tick',-5],[28.26,'tick',-5],[28.9,'thump',-5]]});
// 10 everyday work
const winT=(y,title,body,at)=>box(60,y,960,370,'',`class="win" a="${at}"`,box(0,0,960,80,'background:#EFEDE6;font:600 34px/80px IN;padding-left:36px','',title)+body);
S(29.15,35.0,{bg:'white',wm:t=>t<31.9?'dk':'lt',tr:['up',.42],html:[['#1F62B0',31.65],['#12477F',32.3],['#0B2F57',34.02]].map(c=>box(0,0,1080,1920,`background:${c[0]};transform-origin:50% 100%`,`a="growy ${c[1]} .4"`)).join('')+T('cocok untuk',250,90,M(29.2)+' x="up 29.95 .25"','color:#86868B')+'<div class="kh">'+T('kerja sehari-hari',220,120,M(30.12))+'</div>'+
  winT(420,'coding',`<div class="m" style="position:absolute;left:40px;top:108px;font-size:40px;line-height:1.6;color:#1b1a17;white-space:pre">${typ('def total(items):\n    return sum(items)\n$ tests passed',31.75,60)}</div>`,'left 30.35 .55 1080')+
  winT(820,'analisis dokumen',[0,1,2,3,4].map(i=>box(40,118+i*46,[800,860,720,840,520][i],22,'border-radius:11px;background:#d8d5cb;transform-origin:0 50%',i==2?'class="hl"':'')).join(''),'right 32.25 .5 1080')+
  winT(1220,'presentasi',[0,1,2].map(i=>box(40+i*300,116,270,200,'border-radius:18px;background:#F4F2EC;box-shadow:0 0 0 1.5px rgba(0,0,0,.08)',`a="up ${(34.08+i*.14).toFixed(2)} .45 120"`,box(28,30,150,22,'border-radius:11px;background:#1b1a17')+[0,1,2].map(k=>box(30+k*66,170-[50,80,110][k],48,[50,80,110][k],'border-radius:8px;background:#1F62B0')).join(''))).join(''),'left 33.55 .5 1080'),
  tick(t,el){$('.hl',el).style.background=t>32.9?'#1F62B0':'#d8d5cb';$('.kh',el).style.color=t>31.9?'#fff':'#1D1D1F';$$('.win',el).forEach((q,i)=>{const at=[31.72,32.36,34.08][i],nx=[32.36,34.08,99][i];q.style.scale=1+.07*E(t,at,.35,io)-.07*E(t,nx,.35,io)})},sfx:[[29.15,'swoosh',-7],[31.65,'pop',-5],[31.8,'keys',-9],[32.3,'pop',-6],[33.6,'pop',-6],[34.1,'tick',-6]]});
// 11 the 540 page audit
S(35.0,41.2,{bg:'paper',tr:['left',.42],html:`<canvas width="1080" height="1920" style="position:absolute;inset:0"></canvas>`+box(60,300,960,700,'',`class="win" a="up 35.05 .5 600"`,T(cnt(0,540,35.7,.9),70,330,'',`color:#1F62B0;font-variant-numeric:tabular-nums`,0,960)+T('halaman dokumen',440,86,M(36.8),'',0,960)+T('satu tes audit',570,46,'','color:#77756c;font-weight:500',0,960))+
  box(60,1040,960,520,'',`class="win" a="up 37.95 .5 700"`,T(cnt(0,94,38.16,.6,{suf:'%'}),40,300,'','',0,960)+T('kesalahan ditemukan',350,70,M(39.26),'',0,960)+T('yang sengaja ditanam',430,48,M(39.84),'color:#77756c',0,960))+box(150,1590,780,70,'border-radius:35px;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.14)')+src('Tes penguji eksternal, dipublikasikan Anthropic',1607,'#1D1D1F'),
  tick(t,el){const c=$('canvas',el).getContext('2d');c.clearRect(0,0,1080,1920);for(let r=0;r<17;r++)for(let k=0;k<10;k++){const x=20+k*108,y=((r*128-(t-35)*190)%2176+2176)%2176-128;c.fillStyle='#fff';c.strokeStyle='#d6d2c6';c.lineWidth=2;c.beginPath();c.roundRect(x,y,88,112,9);c.fill();c.stroke();const bad=rnd(r*17+k)>.82&&t>38.1;for(let l=0;l<5;l++){c.fillStyle=bad&&l==2?'#E2503A':'#d8d5cb';c.fillRect(x+12,y+18+l*17,(.5+rnd(r*k+l)*.45)*62,bad&&l==2?10:6)}}},
  sfx:[[35.0,'whoosh',-6],[35.75,'ticks',-9],[38.2,'impact',-6],[39.85,'tick',-7]]});
// 12 price: one bar is exactly twice the other
const bar=(x,h,col,at,n,v,tn)=>box(x,1460-h,380,h,`border-radius:34px 34px 0 0;background:${col};transform-origin:50% 100%`,`a="growy ${at} .6"`)+T(n,1490,66,`a="fade ${at} .3"`,'',x,380)+T(v,1460-h-190,170,M(tn),'',x,380);
S(41.2,44.65,{bg:'black',tr:['up',.4],html:T('harga API',280,190,M(42.16))+bar(120,330,BLUE,41.35,'Sonnet','1x',41.5)+bar(580,660,GREEN,42.6,'Opus','2x',43.1)+src('Sumber: harga API Anthropic',1640,'#fff'),sfx:[[41.2,'whoosh',-6],[41.4,'tick',-6],[43.12,'thump',-2]]});
// 13 worth it
S(44.65,47.15,{bg:'terra',tr:['wipe',.4],cam:[1,1.08],html:T('Jadi,',420,130,M(44.76),'opacity:.8')+T('mana yang',640,160,M(45.36))+T('lebih',860,160,M(46.22))+T('worth it?',1060,260,M(46.4,.45)),sfx:[[44.65,'swoosh',-6],[46.42,'impact',-7]]});
// 14 Opus or Sonnet: the screen gives more room to the one being said
S(47.15,51.05,{bg:'#04070A',tr:['zoom',.4],html:`<div class="to top" style="position:absolute;left:0;top:0;width:1080px"></div><div class="ts bot" style="position:absolute;left:0;bottom:0;width:1080px"></div>`+T('butuh',300,100,M(48.28)+' x="up 49.6 .3"','class="sh"')+T('Opus?',430,260,M(48.44),'text-shadow:0 4px 40px rgba(0,0,0,.8)')+T('atau Sonnet',1190,170,M(49.28),'text-shadow:0 4px 40px rgba(0,0,0,.8)')+T('sudah lebih dari cukup?',1400,84,M(49.78),'text-shadow:0 4px 30px rgba(0,0,0,.8)')+T('Apakah kamu benar-benar',220,66,M(47.24)+' x="up 49.6 .3"','text-shadow:0 4px 30px rgba(0,0,0,.8)'),
  tick(t,el){const h=t<49.28?L(960,1150,E(t,48.44,.4,io)):L(1150,720,E(t,49.28,.45,io));$('.top',el).style.height=h+'px';$('.bot',el).style.height=(1920-h)+'px'},sfx:[[47.15,'whoosh',-6],[48.46,'thump',-5],[49.3,'thump',-4]]});
// 15 call to action with the user's thumbnail
S(51.05,55.76,{bg:'white',tr:['cover',.45],html:T('Jawabannya di',260,120,M(51.52))+T('video terbaru',400,150,M(52.46))+
  box(40,650,1000,563,'border-radius:30px;box-shadow:0 40px 90px rgba(20,14,8,.35);overflow:hidden','a="tilt 51.1 .8 34"','<img src="footage/thumb.webp" style="width:100%;height:100%;object-fit:cover">')+
  box(0,1265,1080,110,'display:flex;justify-content:center;align-items:center;gap:22px;font:600 66px IN;letter-spacing:-.03em','a="up 53.2 .5 80"','<img src="ico/youtube-icon.svg" style="width:88px">NotYourLecture')+
  box(280,1410,520,140,'border-radius:70px;background:#1D1D1F;color:#fff;font:600 66px/140px IN;text-align:center','a="pop 54.36 .5 .4;punch 54.72 .35 .1"','Link di bio')+cur([[53.9,900,1760],[54.6,660,1490],[55.7,660,1490]],[54.72],90),
  sfx:[[51.05,'swoosh',-6],[53.25,'pop',-5],[54.38,'pop',-5],[54.74,'click',0],[54.9,'ding',-7]]});
