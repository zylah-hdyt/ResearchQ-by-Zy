// "Claude Voice Mode" short, 1080x1920. Cue times are the word times of the user's VO (words.js).
// Safe area: text stays inside x 60..1020, y 180..1560. hp/pc = the user's own screen recordings.
const T=(txt,y,size,a='',st='',x=0,w_=1080,al='center')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;text-align:${al};font:600 ${size}px/1.04 IN;letter-spacing:-.04em;${st}" ${a}>${txt}</div>`;
const M=(t,d=.5)=>`a="mask ${(t-.08).toFixed(2)} ${d}"`;
const TERRA='#D97757',BLUE='#6FA8FF',INK='#1D1D1F',GREY='#86868B';
// phone: hp recording from `off` seconds, outer width w_
const phone=(x,y,w_,t0,off,at='')=>{const h=Math.round((w_-28)*1468/720)+28;return box(x,y,w_,h,`border-radius:${w_*.13}px;background:#0b0b0c;box-shadow:0 40px 90px rgba(0,0,0,.5),0 0 0 2px #3a3a3e`,at,clip('hp',(t0-off).toFixed(2),{x:14,y:14,w_:w_-28,h:h-28,st:`border-radius:${w_*.11}px;background:#181818`}))};
// laptop: desktop recording from `off` seconds
const laptop=(x,y,w_,t0,off,at='')=>{const sh=Math.round((w_-28)*396/880);return box(x,y,w_,sh+90,'',at,
  box(0,0,w_,sh+62,'border-radius:30px;background:#0b0b0c;box-shadow:0 40px 90px rgba(0,0,0,.45),0 0 0 2px #3a3a3e')+
  [0,1,2].map(i=>box(28+i*30,17,16,16,`border-radius:8px;background:${['#ff5f57','#febc2e','#28c840'][i]}`)).join('')+
  clip('pc',(t0-off).toFixed(2),{x:14,y:48,w_:w_-28,h:sh,st:'border-radius:18px;background:#181818'})+
  box(-30,sh+62,w_+60,28,'border-radius:0 0 40px 40px;background:#3a3a3e'))};
const glow=(y,col)=>box(-200,y,1480,900,`background:radial-gradient(closest-side,${col},transparent)`,'f="24 1.6"');
const chip=(txt,x,y,at,st='',a='pop')=>box(x,y,0,0,'',`a="${a} ${at} .45 .4"`,`<div style="position:absolute;transform:translate(-50%,-50%);white-space:nowrap;padding:26px 44px;border-radius:60px;font:600 52px IN;letter-spacing:-.03em;background:#fff;color:${INK};box-shadow:0 16px 40px rgba(0,0,0,.22);${st}">${txt}</div>`);
const bars=(x,y,n,col,cls)=>box(x,y,n*34,200,'',`class="${cls}"`,Array.from({length:n},(_,i)=>box(i*34,90,18,20,`border-radius:9px;background:${col}`,'class="b"')).join(''));
// sound bars: amp(t) in 0..1
const wave=(el,sel,t,amp)=>$$(sel+' .b',el).forEach((b,i)=>{const h=20+170*amp*Math.abs(Math.sin(t*(7+rnd(i)*6)+i*.9))*(.45+.55*Math.sin((i+1)/($$(sel+' .b',el).length+1)*Math.PI));b.style.height=h+'px';b.style.top=(100-h/2)+'px'});
const on=(t,a,b)=>cl((t-a)/.12)*cl((b-t)/.12);
const line=(x1,y1,x2,y2,col,at,th=8)=>{const d=Math.hypot(x2-x1,y2-y1),an=Math.atan2(y2-y1,x2-x1)*180/Math.PI;return box(x1,y1-th/2,d,th,`transform:rotate(${an}deg);transform-origin:0 50%`,'',box(0,0,d,th,`border-radius:${th}px;background:${col};transform-origin:0 50%`,`a="growx ${at} .35"`))};
const plan='Pro, Max, Ultra, dan Team';
// Phosphor icon centred on (cx,cy)
const I=(n,cx,cy,sz,col,at='')=>box(cx-sz/2,cy-sz/2,sz,sz,`color:${col};filter:drop-shadow(0 30px 40px rgba(0,20,40,.28))`,'',box(0,0,sz,sz,'',at,window.PI[n].replace('<svg ',`<svg width="${sz}" height="${sz}" `)));

// 0 hands busy
S(0,0.84,{bg:'ink',cam:[1.06,1],html:box(440,520,200,200,'','a="pop 0 .4 .5"',ic('k_hand',200,'filter:invert(1)'))+T('Tangan',820,230,'a="big -.02 .35 1.35"')+T('lagi sibuk,',1060,150,M(.38,.35),`color:${GREY}`)});
// 1 head full of ideas
S(0.84,2.15,{bg:'warm',cam:[1,1.07],html:T('tapi otak lagi',760,110,M(.86,.35),`color:${GREY}`)+T('penuh ide.',900,200,M(1.6,.35))+
  [['topik riset',290,330,.9],['konten',800,420,1.05],['presentasi',260,570,1.2],['kerjaan',790,640,1.35],['belajar',300,1260,1.45],['judul',760,1330,1.6],['rencana',520,1480,1.75]].map(c=>chip(c[0],c[1],c[2],c[3])).join('')});
// 2 both devices
S(2.15,4.25,{bg:'#181818',ink:'lt',tr:['zoom',.3],cam:[1,1.04],html:glow(900,'rgba(217,119,87,.35)')+T('Ajak Claude',230,150,M(2.22,.4))+T('ngobrol aja.',400,150,M(2.72,.4),`color:${TERRA}`)+
  laptop(60,720,800,2.15,4.3,'a="right 2.2 .55 700"')+phone(620,940,400,2.15,.8,'a="up 2.5 .55 700"')+T('Di laptop',640,44,'a="fade 2.7 .3"',`color:${GREY}`,60,800,'left')+T('Di HP',1800,44,'a="fade 2.95 .3"',`color:${GREY}`,620,400)});
// 3 name
S(4.25,5.6,{bg:'black',tr:['up',.3],cam:[1,1.08],html:box(430,420,220,220,'','a="pop 4.28 .5 .2"',ic('claude-icon',220))+T('Namanya',740,110,M(4.3,.4),'opacity:.75')+T('Voice Mode.',900,190,M(4.82,.4))+bars(183,1180,21,TERRA,'wv'),
  tick(t,el){wave(el,'.wv',t,.25+.75*cl((t-4.82)/.3))}});
// 4 you talk, Claude answers
S(5.6,7.75,{bg:'#181818',ink:'lt',tr:['left',.3],html:glow(1100,'rgba(111,168,255,.30)')+T('Lo ngomong,',220,150,M(5.66,.35)+' x="up 6.4 .12"')+T('Claude jawab',220,140,M(6.52,.35),`color:${TERRA}`)+T('pakai suara.',370,100,M(6.98,.35),'opacity:.85')+
  bars(183,500,21,BLUE,'wu')+bars(183,500,21,TERRA,'wc')+phone(240,760,600,5.6,2.2,'a="up 5.62 .45 500"'),
  tick(t,el){const c=t>6.45;$('.wu',el).style.display=c?'none':'block';$('.wc',el).style.display=c?'block':'none';wave(el,c?'.wc':'.wu',t,c?.95:.8)}});
// 5 unpack an idea
S(7.75,9.2,{bg:'warm',tr:['up',.3],cam:[1,1.05],html:T('Bisa buat',240,100,M(7.9,.35),`color:${GREY}`)+T('bedah ide',370,190,M(8.4,.35))+
  line(540,860,240,1190,INK,8.45)+line(540,860,540,1290,INK,8.65)+line(540,860,840,1190,INK,8.85)+
  chip('ide lo',540,860,7.95,`background:${TERRA};color:#fff;font-size:76px`)+chip('masalah',240,1210,8.55)+chip('peluang',540,1330,8.75)+chip('langkah',840,1210,8.95)});
// 6 rehearse a presentation
S(9.2,10.35,{bg:'sky',tr:['left',.28],cam:[1,1.05],html:T('latihan',270,110,M(9.32,.3),'color:#fff')+T('presentasi',400,180,M(9.54,.3),'color:#fff')+
  I('presentation-chart',540,1040,640,'#fff','a="up 9.22 .4 300"')+cur([[9.3,900,1520],[9.9,760,1100],[10.3,520,1080]],[9.95],100)});
// 7 learn something new
S(10.35,11.55,{bg:'paper',nogrid:1,tr:['up',.28],cam:[1,1.05],html:T('belajar',270,110,M(10.44,.3),`color:${GREY}`)+T('materi baru',400,170,M(10.7,.3))+
  [[-8,'#2F6FD0',10.4],[6,'#0E9F6E',10.7]].map(c=>box(190,780,700,540,`transform:rotate(${c[0]}deg)`,'',box(0,0,700,540,`border-radius:40px;background:${c[1]};box-shadow:0 30px 60px rgba(20,14,8,.22)`,`a="right ${c[2]} .4 900"`))).join('')+
  box(190,800,700,540,'border-radius:40px;background:#fff;box-shadow:0 30px 60px rgba(20,14,8,.22)','a="right 10.95 .4 900"')+I('book-open',540,1070,440,INK,'a="right 10.95 .4 900"')});
// 8 weigh a work decision: the beam tips, the pans stay level
S(11.55,13.4,{bg:'ink',tr:['wipe',.3],cam:[1,1.05],html:T('atau nimbang',250,100,M(11.72,.3),`color:${GREY}`)+T('keputusan kerja',380,130,M(12.1,.3))+
  box(90,720,900,760,'','a="up 11.6 .4 160"','<svg class="sc_" width="900" height="760" viewBox="0 0 900 760" style="overflow:visible"></svg>'),
  tick(t,el){const a=(t<12.1?0:t<12.6?-13*io((t-12.1)/.5):L(-13,8,io((t-12.6)/.6)))*Math.PI/180,W='#F5F5F7';
    const end=d=>[450+d*290*Math.cos(a),150+d*290*Math.sin(a)];
    const pan=(d,txt,col)=>{const[x,y]=end(d);return `<path d="M${x} ${y}L${x-105} ${y+270}M${x} ${y}L${x+105} ${y+270}" stroke="${W}" stroke-width="9" fill="none"/><path d="M${x-135} ${y+270}H${x+135}C${x+120} ${y+345} ${x-120} ${y+345} ${x-135} ${y+270}Z" fill="${col}"/><circle cx="${x}" cy="${y}" r="17" fill="${W}"/><text x="${x}" y="${y+430}" text-anchor="middle" font-family="IN" font-weight="600" font-size="66" fill="${col}">${txt}</text>`};
    const[x1,y1]=end(-1),[x2,y2]=end(1);
    $('.sc_',el).innerHTML=`<path d="M450 150V690" stroke="${W}" stroke-width="30" stroke-linecap="round"/><rect x="300" y="680" width="300" height="42" rx="21" fill="${W}"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${W}" stroke-width="22" stroke-linecap="round"/><circle cx="450" cy="150" r="38" fill="${W}"/><circle cx="450" cy="150" r="13" fill="#070707"/>`+pan(-1,'ambil',TERRA)+pan(1,'tunda',W)}});
// 9 free accounts too
S(13.4,15.65,{bg:'green',tr:['cover',.32],cam:[1,1.06],html:T('Dan akun',300,110,M(13.52,.35),'opacity:.8')+T('gratis',450,330,'a="big 14.2 .4 1.4"')+T('juga bisa pakai.',820,110,M(14.6,.35))+phone(320,1070,440,13.4,3.0,'a="up 14.75 .5 700"')});
// 10 what is different
S(15.65,16.95,{bg:'ink',tr:['zoom',.28],html:T('Terus',520,130,M(15.8,.3),`color:${GREY}`)+T('bedanya',690,230,M(16.0,.3))+T('apa?',950,330,'a="big 16.14 .35 1.5"',`color:${TERRA}`)});
// 11 free plan
const card=(y,h,at,inner,st='')=>box(60,y,960,h,st,`class="win" a="${at}"`,inner);
S(16.95,20.65,{bg:'warm',tr:['left',.32],cam:[1,1.04],html:T('Di Free',250,190,M(17.06,.35))+
  card(540,330,'up 17.4 .45 400',T('model',54,56,'',`color:${GREY};font-weight:500`,0,960)+T('Haiku',140,150,M(18.14,.35),'',0,960))+
  card(930,600,'up 18.6 .45 500',T('cuma satu aplikasi',50,76,M(18.88,.35),'',0,960)+app('claude-icon',110,240,230)+app('google-gmail',620,240,230,'a="pop 19.5 .45 .3"')+line(340,355,620,355,TERRA,19.75,14)+T('contoh: Gmail',505,40,'a="fade 19.9 .3"',`color:${GREY};font-weight:500`,0,960))});
// 12 paid: stronger models
S(20.65,24.45,{bg:'black',tr:['up',.34],cam:[1,1.05],html:T('Di paket',270,120,M(20.72,.35),'opacity:.75')+T('berbayar',420,220,M(21.08,.35))+T('model yang lebih pintar',720,74,M(22.24,.35),'opacity:.85')+
  card(880,260,'left 23.36 .4 1100',T('Sonnet',65,150,'','',0,960))+card(1190,260,'right 23.82 .4 1100',T('Opus',65,150,'',`color:${TERRA}`,0,960))+
  [0,1,2].map(i=>box(440,1040,200,200,'','',box(0,0,200,200,'border-radius:100px;border:5px solid rgba(255,255,255,.35)',`a="pop ${(21.6+i*.35).toFixed(2)} .5 .1" x="zoom ${(21.95+i*.35).toFixed(2)} 1.1"`))).join('')});
// 13 more apps
const APPS=['google-gmail','google-calendar','google-drive','googledocs','slack-icon','notion-icon','figma','github-icon'];
S(24.45,26.66,{bg:'white',tr:['push',.34],cam:[1,1.06],html:T('plus lebih banyak',260,104,M(24.54,.35),`color:${GREY}`)+T('aplikasi',390,200,M(25.24,.35))+
  APPS.map((n,i)=>{const a=i/8*Math.PI*2-Math.PI/2,x=540+360*Math.cos(a),y=1080+360*Math.sin(a),at=(24.75+i*.21).toFixed(2);return line(540,1080,x,y,'#D9D5CB',at,8)+app(n,x-90,y-90,180,`a="pop ${at} .4 .2"`)}).join('')+app('claude-icon',420,960,240,'a="pop 24.5 .4 .5"')});
// 14 which plans
S(26.66,28.1,{bg:'terra',tr:['up',.26],cam:[1,1.06],html:[['Pro',26.68],['Max',27.2],['Ultra',27.46],['Team',27.76]].map((p,i)=>card(330+i*300,260,`${i%2?'right':'left'} ${(p[1]-.08).toFixed(2)} .3 1100`,T(p[0],62,150,'','',0,960))).join('')});
// 15 talk and ask
S(28.1,30.1,{bg:'#181818',ink:'lt',tr:['wipe',.3],cam:[1,1.04],html:glow(1000,'rgba(111,168,255,.28)')+T('Sambil ngobrol,',260,130,M(28.1,.35))+T('suruh Claude',420,150,M(29.3,.35),`color:${TERRA}`)+
  laptop(60,760,960,28.1,4.7,'a="up 28.12 .45 500"')+T(plan,1420,54,'a="fade 28.4 .3"',`color:${GREY}`)});
// 16 make files
S(30.1,32.6,{bg:'sky',tr:['left',.3],cam:[1,1.04],html:T('bikin',220,150,M(29.95,.3),'color:#fff')+
  [['file-type-word','dokumen',30.18],['file-type-powerpoint','presentasi',30.82],['file-type-excel','spreadsheet',31.64]].map((f,i)=>card(470+i*330,290,`${i%2?'left':'right'} ${(f[2]-.1).toFixed(2)} .4 1100`,ic(f[0],180,'position:absolute;left:60px;top:55px')+T(f[1],98,92,'','',280,660,'left'))).join('')+T(plan,1490,54,'',`color:#fff`)});
// 17 start free
S(32.6,34.15,{bg:'warm',tr:['cover',.3],cam:[1,1.08],html:T('Mulai dari',520,130,M(32.7,.35),`color:${GREY}`)+T('yang gratis',690,180,M(33.18,.35))+T('dulu.',920,300,'a="big 33.66 .35 1.4"',`color:${TERRA}`)});
// 18 upgrade only if you keep hitting the limit
S(34.15,36.5,{bg:'ink',tr:['up',.3],cam:[1,1.04],html:T('Kalau sering',300,110,M(34.26,.35),`color:${GREY}`)+T('mentok,',430,230,M(34.78,.3))+
  box(90,800,900,110,'border-radius:55px;background:#2a2a2e;overflow:hidden','a="up 34.2 .35 100"',box(0,0,900,110,`border-radius:55px;background:${TERRA};transform-origin:0 50%`,'class="fill"'))+
  T('baru pertimbangin',1090,100,M(35.32,.3),'opacity:.8')+box(190,1260,700,200,`border-radius:100px;background:#fff;color:${INK};font:600 110px/200px IN;text-align:center;letter-spacing:-.04em`,'a="pop 35.88 .45 .3"','upgrade'),
  tick(t,el){const f=$('.fill',el);f.style.transform=`scaleX(${L(.12,1,E(t,34.2,.6,io))})`;f.parentElement.style.translate=(t>34.8&&t<35.3?Math.sin((t-34.8)*44)*18*(1-(t-34.8)/.5):0)+'px 0'}});
// 19 follow
S(36.5,40.0,{bg:'white',tr:['zoom',.32],html:box(440,330,200,200,'','a="pop 36.55 .45 .3"',ic('claude-icon',200))+T('Follow',610,260,M(36.64,.35))+T('ResearchQ',880,190,M(36.96,.35),`color:${TERRA}`)+T('buat tips belajar',1110,90,M(37.48,.35),`color:${GREY}`)+T('dan riset lainnya.',1220,90,M(38.3,.35),`color:${GREY}`)+
  box(230,1380,620,150,`border-radius:75px;background:${INK};color:#fff;font:600 62px/150px IN;text-align:center`,'a="pop 37.9 .45 .4;punch 39.02 .35 .1"','@researchq.id')+cur([[38.3,940,1780],[38.95,700,1470],[39.9,700,1470]],[39.0],96)});
