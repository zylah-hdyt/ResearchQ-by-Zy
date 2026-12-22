// "Claude Voice Mode" short, 1080x1920. Cue times are the word times of the user's VO (words.js).
// Flat warm paper and recording black, one accent, headline always at the same left anchor.
const PAPER='#F4F1EA',DARK='#181818',INK='#1D1D1F',GREY='#6E6B64',DGREY='#9A9A9E',ACC='#C4623F',LINE='#D9D4C8',FG='#F5F5F7',DACC='#D97757',DLINE='#3A3A3E';
const T=(txt,y,size,a='',st='',x=96,w_=900,al='left')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;text-align:${al};font:600 ${size}px/1.1 IN;letter-spacing:-.03em;${st}" ${a}>${txt}</div>`;
const M=t=>`a="mask ${(t-.08).toFixed(2)} .45"`;
const IN_=(t,v=28)=>`a="up ${(t-.08).toFixed(2)} .4 ${v}"`;
// Phosphor icon centred on (cx,cy)
const I=(n,cx,cy,s,col=INK,a='',cls='')=>box(cx-s/2,cy-s/2,s,s,`color:${col}`,`${a} class="${cls}"`,window.PI[n].replace('<svg ',`<svg width="${s}" height="${s}" `));
const logo=(n,x,y,s,a='')=>box(x,y,s,s,'',a,ic(n,s));
const rule=(y,a='',col=LINE)=>box(96,y,888,3,`background:${col};transform-origin:0 50%`,a);
const S_=(t0,t1,dark,html,o={})=>S(t0,t1,Object.assign({bg:dark?DARK:PAPER,ink:dark?'lt':'dk',cam:[1,1.02],html},o));
// hp/pc = the user's own screen recordings, started `off` seconds into the clip
const phone=(x,y,w_,t0,off,a='')=>{const h=Math.round((w_-24)*1468/720)+24;return box(x,y,w_,h,`border-radius:${w_*.13}px;background:#050506;box-shadow:0 0 0 2px #45454a`,a,clip('hp',(t0-off).toFixed(2),{x:12,y:12,w_:w_-24,h:h-24,st:`border-radius:${w_*.11}px;background:${DARK}`}))};
const laptop=(x,y,w_,t0,off,a='')=>{const sh=Math.round((w_-24)*396/880);return box(x,y,w_,sh+46,'',a,
  box(0,0,w_,sh+24,'border-radius:24px;background:#050506;box-shadow:0 0 0 2px #45454a')+
  clip('pc',(t0-off).toFixed(2),{x:12,y:12,w_:w_-24,h:sh,st:`border-radius:14px;background:${DARK}`})+
  box(-24,sh+24,w_+48,20,'border-radius:0 0 30px 30px;background:#45454a'))};
const voiceBars=(cx,cy,cls,col)=>box(cx-135,cy-60,270,120,'',`class="${cls}"`,[...Array(9)].map((_,i)=>box(i*32,50,14,20,`border-radius:7px;background:${col}`,'class="b"')).join(''));
const speak=(el,sel,t,amp)=>$$(sel+' .b',el).forEach((b,i)=>{const h=16+90*amp*(1-Math.abs(i-4)/6)*(.55+.45*Math.sin(t*9-i*.8));b.style.height=h+'px';b.style.top=(60-h/2)+'px'});
const PLAN='Pro, Max, Ultra, dan Team';

// hands busy
S_(0,0.84,0,T('Tangan lagi sibuk,',560,100,'a="up -.1 .35 24"')+
  I('keyboard',230,960,190,INK,'a="up 0 .35 30"')+I('coffee',540,960,190,INK,'a="up .2 .35 30"')+I('pen-nib',850,960,190,INK,'a="up .4 .35 30"'));
// head full of ideas
S_(0.84,2.15,0,T('tapi otak lagi',300,60,IN_(.86),`color:${GREY}`)+T('penuh ide.',380,110,M(1.6))+
  I('brain',540,1000,520,INK,'a="up .84 .4 60"')+
  [['topik riset',130,690,.95],['presentasi',700,740,1.2],['kerjaan',110,1270,1.45],['belajar',760,1300,1.7]].map(w_=>T(w_[0],w_[2],52,IN_(w_[3],20),`color:${ACC};white-space:nowrap`,w_[1],300)).join(''),{tr:['up',.3]});
// phone and laptop
S_(2.15,4.25,1,T('Ajak Claude',250,104,M(2.22))+T('ngobrol aja.',370,104,M(2.72),`color:${ACC}`)+
  laptop(96,720,780,2.15,4.3,IN_(2.2,40))+phone(640,930,340,2.15,.8,IN_(2.5,40))+
  T('Di laptop',650,40,IN_(2.7,16),`color:${DGREY}`)+T('Di HP',1690,40,IN_(2.95,16),`color:${DGREY}`,640,340,'center'));
// name
S_(4.25,5.6,0,T('Namanya',300,60,IN_(4.3),`color:${GREY}`)+T('Voice Mode.',380,120,M(4.82))+
  I('waveform',540,1000,440,ACC,'a="up 4.3 .45 20"','wf'),
  {tick(t,el){$('.wf',el).style.scale=`1 ${(1+.08*Math.sin((t-4.8)*11)*cl((t-4.8)/.2)*(1-cl((t-5.3)/.25))).toFixed(3)}`}});
// you talk, Claude answers
S_(5.6,7.75,1,T('Lo ngomong,',250,104,M(5.66))+T('Claude jawab',370,104,M(6.52),`color:${ACC}`)+T('pakai suara.',500,54,IN_(6.98,18),`color:${DGREY}`)+
  voiceBars(540,680,'wu','#F5F5F7')+voiceBars(540,680,'wc',ACC)+phone(260,800,560,5.6,2.2,'a="zoom 6.45 .6 1.14"'),
  {tick(t,el){const c=t>6.45;$('.wu',el).style.display=c?'none':'block';$('.wc',el).style.display=c?'block':'none';speak(el,c?'.wc':'.wu',t,1)}});
// unpack an idea
S_(7.75,9.2,0,T('Bisa buat',300,60,IN_(7.9),`color:${GREY}`)+T('bedah ide,',380,110,M(8.4))+
  I('lightbulb',540,1000,460,INK,'a="up 7.75 .4 20"')+I('magnifying-glass',0,0,300,ACC,'','mg'),
  {tick(t,el){const p=io((t-8.2)/.85),m=$('.mg',el);m.style.translate=`${L(900,720,p)}px ${L(1420,1140,p)}px`;m.style.opacity=cl((t-8.1)/.2)}});
// rehearse a presentation
S_(9.2,10.35,1,T('latihan',300,60,IN_(9.32),`color:${DGREY}`)+T('presentasi,',380,110,M(9.54))+
  I('presentation-chart',540,1000,620,FG,'a="up 9.2 .4 24"'));
// learn something new
S_(10.35,11.55,0,T('belajar',300,60,IN_(10.44),`color:${GREY}`)+T('materi baru,',380,110,M(10.7))+
  I('book-open',540,1000,620,INK,'a="up 10.35 .4 80"'));
// weigh a work decision: the beam tips, the pans stay level
const scaleSvg='<svg class="sc_" width="900" height="760" viewBox="0 0 900 760" style="overflow:visible"></svg>';
S_(11.55,13.4,1,T('atau nimbang',300,60,IN_(11.72),`color:${DGREY}`)+T('keputusan kerja.',380,104,M(12.1),'',96,940)+box(90,660,900,760,'','',scaleSvg),
  {tick(t,el){const a=(t<12.1?0:t<12.6?-9*io((t-12.1)/.5):L(-13,8,io((t-12.6)/.6)))*Math.PI/180;
    const end=d=>[450+d*290*Math.cos(a),150+d*290*Math.sin(a)];
    const pan=(d,txt,col)=>{const[x,y]=end(d);return `<path d="M${x} ${y}L${x-105} ${y+270}M${x} ${y}L${x+105} ${y+270}" stroke="${FG}" stroke-width="9" fill="none"/><path d="M${x-135} ${y+270}H${x+135}C${x+120} ${y+345} ${x-120} ${y+345} ${x-135} ${y+270}Z" fill="${col}"/><circle cx="${x}" cy="${y}" r="17" fill="${FG}"/><text x="${x}" y="${y+430}" text-anchor="middle" font-family="IN" font-weight="600" font-size="58" fill="${col}">${txt}</text>`};
    const[x1,y1]=end(-1),[x2,y2]=end(1);
    $('.sc_',el).innerHTML=`<path d="M450 150V690" stroke="${FG}" stroke-width="30" stroke-linecap="round"/><rect x="300" y="680" width="300" height="42" rx="21" fill="${FG}"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="${FG}" stroke-width="22" stroke-linecap="round"/><circle cx="450" cy="150" r="38" fill="${FG}"/><circle cx="450" cy="150" r="13" fill="${DARK}"/>`+pan(-1,'ambil',DACC)+pan(1,'tunda',FG)}});
// free accounts too
S_(13.4,15.65,0,T('Dan akun gratis',300,110,M(13.52))+T('juga bisa pakai.',430,60,IN_(14.6),`color:${GREY}`)+phone(290,640,500,13.4,3.0,IN_(13.6,60)));
// what is different
S_(15.65,16.95,1,T('Terus',700,70,IN_(15.8),`color:${DGREY}`)+T('bedanya apa?',800,130,M(16.0),'',96,960));
// free plan
S_(16.95,20.65,0,T('Di Free',300,110,M(17.06))+
  rule(540,'a="growx 17.2 .5"')+T('Model',590,44,IN_(17.9,14),`color:${GREY}`)+T('Haiku',660,120,M(18.14))+
  rule(880,'a="growx 18.6 .5"')+T('Aplikasi tersambung',930,44,IN_(18.88,14),`color:${GREY}`)+
  logo('google-gmail',96,1050,260,'a="right 19.4 .45 900"')+T('cuma satu',1110,90,IN_(19.6,18),'',410,600)+T('contohnya Gmail',1230,48,IN_(19.9,14),`color:${GREY}`,410,600));
// paid plan: stronger models, then more apps, on the same layout as Free
const APPS=['google-gmail','google-calendar','google-drive','googledocs','slack-icon','notion-icon','figma','github-icon'];
S_(20.65,26.66,1,T('Di paket berbayar',300,100,M(21.08))+
  box(0,0,1080,1920,'','x="left 24.4 .35"',rule(540,'a="growx 20.7 .5"',DLINE)+T('Model yang lebih pintar',590,44,IN_(22.24,14),`color:${DGREY}`)+
    T('Sonnet',700,190,M(23.44))+T('Opus',940,190,M(23.9),`color:${DACC}`))+
  rule(540,'a="growx 24.6 .4"',DLINE)+T('Lebih banyak aplikasi',590,44,IN_(24.76,14),`color:${DGREY}`)+
  APPS.map((n,i)=>box(96+(i%3)*330,720+Math.floor(i/3)*300,220,220,'',`a="right ${(24.7+i*.17).toFixed(2)} .4 700"`,ic(n,220,n=='github-icon'?'filter:invert(1)':''))).join(''),{tr:['left',.3]});
// which plans
S_(26.66,28.1,0,[['Pro',26.68],['Max',27.2],['Ultra',27.46],['Team',27.76]].map((p,i)=>T(p[0],520+i*220,130,M(p[1]))+rule(700+i*220,`a="growx ${(p[1]-.05).toFixed(2)} .35"`)).join(''),{tr:['up',.3]});
// talk and hand over a task
S_(28.1,30.1,1,T('Sambil ngobrol,',300,100,M(28.1))+T('suruh Claude',420,100,M(29.3),`color:${ACC}`)+
  laptop(60,760,960,28.1,4.7,'a="up 28.05 .4 40;zoom 29.25 .6 1.12"')+T('Paket '+PLAN,1330,42,IN_(28.5,14),`color:${DGREY}`,60,960,'center'));
// files it can make
S_(30.1,32.6,0,T('bikin',300,110,M(29.95))+
  [['file-type-word','dokumen',30.18],['file-type-powerpoint','presentasi',30.82],['file-type-excel','spreadsheet',31.64]].map((f,i)=>logo(f[0],96,570+i*260,200,`a="right ${(f[2]-.1).toFixed(2)} .4 900"`)+T(f[1],625+i*260,90,`a="right ${(f[2]-.06).toFixed(2)} .4 900"`,'',350,660)).join('')+
  T('Paket '+PLAN,1420,42,'',`color:${GREY}`));
// start free
S_(32.6,34.15,1,T('Mulai dari',720,60,IN_(32.7),`color:${DGREY}`)+T('yang gratis dulu.',810,110,M(33.18),'',96,960));
// upgrade only if you keep hitting the limit
S_(34.15,36.5,0,T('Kalau udah sering',300,60,IN_(34.26),`color:${GREY}`)+T('mentok,',380,130,M(34.78))+
  T('Batas pemakaian',760,44,'',`color:${GREY}`)+box(96,850,888,36,`border-radius:18px;background:${LINE};overflow:hidden`,'',box(0,0,888,36,`background:${ACC};transform-origin:0 50%`,'class="fill"'))+
  T('baru pertimbangin',1100,60,IN_(35.32),`color:${GREY}`)+I('arrow-circle-up',166,1290,140,ACC,IN_(35.9,30))+T('upgrade.',1220,120,M(35.9),'',270,700),
  {tick(t,el){$('.fill',el).style.transform=`scaleX(${L(.25,1,io((t-34.3)/.55))})`}});
// follow
S_(36.5,40.0,1,T('Follow',620,70,IN_(36.64),`color:${DGREY}`)+T('ResearchQ',720,160,M(36.96))+
  T('buat tips belajar<br>dan riset lainnya.',950,60,IN_(37.48),`color:${DGREY};line-height:1.3`)+
  I('tiktok-logo',136,1240,80,FG,IN_(37.9,20))+T('@researchq.id',1205,60,IN_(37.95,20),'',200,700),{wm:'off'});

// dry punch-ins on stressed words: a hard step in scale, no easing
const PUNCH=[3.04,6.52,8.4,9.54,10.7,12.1,14.2,14.95,18.14,19.48,22.24,23.44,24.76,25.72,29.3,30.82,31.64,35.32,35.9,37.48,38.3,39.0];
SC.forEach(s=>{const times=PUNCH.filter(x=>x>s.t0+.15&&x<s.t1-.15);if(!times.length)return;const tick=s.tick;
  s.tick=(t,el,lt)=>{if(tick)tick(t,el,lt);$('.ct',el).style.scale=times.filter(x=>t>=x-.05).length%2?1.08:1}});
