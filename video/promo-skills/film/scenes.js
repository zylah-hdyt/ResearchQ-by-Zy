// Promo Prompt vs Skill, 1080x1920. Cue times are the word times of the user's VO (words.js). Safe area x 60..1020, y 180..1560.
const T=(txt,y,size,a='',st='',x=0,w_=1080,al='center')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;text-align:${al};font:600 ${size}px/1.04 IN;letter-spacing:-.045em;white-space:nowrap;${st}" ${a}>${txt}</div>`;
const M=(t,d=.45)=>`a="mask ${(t-.08).toFixed(2)} ${d}"`;
const TERRA='#D97757',INK='#1D1D1F',GREY='#86868B';
const card=(x,y,w_,h,at,inner,st='')=>box(x,y,w_,h,st,`class="win" a="${at}"`,inner);
const pill=(txt,x,y,at,st='')=>box(x,y,0,0,'',`a="pop ${at} .45 .4"`,`<div style="position:absolute;transform:translate(-50%,-50%);white-space:nowrap;padding:28px 48px;border-radius:60px;font:600 50px IN;letter-spacing:-.03em;background:#fff;color:${INK};box-shadow:0 16px 40px rgba(0,0,0,.22);${st}">${txt}</div>`);
const long='Tolong ringkas laporan ini. Kamu analis, pembacanya atasan. Pakai 5 poin, maksimal satu halaman, tanpa istilah teknis, lalu tulis langkah berikutnya.';
// 0 the same long prompt again
S(0,3.6,{bg:'warm',cam:[1,1.05],html:T('Masih ngetik',250,120,M(.05),`color:${GREY}`)+T('prompt panjang',390,142,M(.9))+T('yang sama?',550,170,M(1.72),`color:${TERRA}`)+
  card(90,840,900,560,'up .2 .5 300',box(60,56,780,420,'font:400 48px/1.5 IN;letter-spacing:-.02em;white-space:normal','',typ(long,.5,75))+box(750,440,90,90,`border-radius:45px;background:${TERRA};color:#fff;font:600 56px/86px IN;text-align:center`,'','↑'))+
  pill('+ chat baru',540,1480,2.46,`background:${INK};color:#fff`)});
// 1 tired
S(3.6,5.05,{bg:'ink',tr:['up',.28],cam:[1.04,1.1],html:T('Capek,',700,290,'a="big 3.7 .35 1.4"')+T('kan?',990,330,'a="big 4.24 .35 1.5"',`color:${TERRA}`)});
// 2 skills
S(5.05,7.4,{bg:'terra',tr:['zoom',.3],cam:[1,1.06],html:app('claude-icon',410,300,260,'a="pop 5.1 .45 .3"')+T('Di Claude, ada',680,104,M(5.2),'color:#fff')+T('Skills',850,390,'a="big 6.45 .4 1.5"','color:#fff')});
// 3 save once, used when it fits
const skillRow=(y,at)=>card(90,y,900,230,at,ic('file-type-text',130,'position:absolute;left:46px;top:50px')+T('ringkas-dokumen',52,66,'','',220,640,'left')+T('SKILL.md',140,46,'',`color:${GREY};font-weight:500`,220,640,'left'));
S(7.4,11.85,{bg:'sky',tr:['left',.3],cam:[1,1.04],html:T('Simpan',250,210,M(7.55),'color:#fff')+T('sekali.',470,210,M(8.45),'color:#fff')+skillRow(760,'up 8.0 .45 500')+
  card(250,1070,740,140,'right 9.4 .4 700',T('ringkas laporan ini',42,54,'','',0,740),`background:${INK};color:#fff`)+
  pill('✓ skill dipakai otomatis',540,1330,10.0,'background:#0E9F6E;color:#fff')+T('pas tugasnya cocok',1440,66,M(10.5),'color:#fff')});
// 4 does it really save tokens
S(11.85,15.0,{bg:'ink',tr:['wipe',.3],cam:[1,1.05],html:T('Tapi, beneran',420,128,M(12.1),`color:${GREY}`)+T('lebih hemat',590,180,M(13.2))+T('token?',790,310,'a="big 13.9 .35 1.45"',`color:${TERRA}`)+
  box(120,1240,840,110,'border-radius:55px;background:#2a2a2e;overflow:hidden','a="up 12.2 .4 100"',box(0,0,840,110,`border-radius:55px;background:${TERRA};transform-origin:0 50%`,'class="fill"')),
  tick(t,el){$('.fill',el).style.transform=`scaleX(${.52+.34*Math.sin((t-12.2)*3.4)})`}});
// 5 not always
S(15.0,17.35,{bg:'amber',tr:['up',.28],cam:[1,1.08],html:T('Jawabannya:',560,126,M(15.12),'opacity:.8')+T('nggak',760,330,'a="big 16.08 .3 1.6"')+T('selalu.',1100,310,'a="big 16.34 .3 1.5"',`color:${TERRA}`)});
// 6 same task, two ways
const way=(x,at,title,col,inner)=>card(x,760,440,620,at,T(title,60,110,'',`color:${col}`,0,440)+inner);
S(17.35,21.05,{bg:'white',tr:['push',.32],cam:[1,1.04],html:T('Di video baruku',260,118,M(17.45),`color:${GREY}`)+T('aku bandingin',420,160,M(18.5))+
  way(60,'left 18.85 .4 700','Prompt',INK,[0,1,2,3,4,5].map(i=>box(60,250+i*52,i==5?200:320,22,'border-radius:11px;background:#d9d6ce')).join(''))+
  way(580,'right 19.28 .4 700','Skill',TERRA,ic('file-type-text',230,'position:absolute;left:105px;top:270px'))+
  pill('vs',540,1070,19.3,`background:${INK};color:#fff;padding:30px 38px`)+pill('tugasnya sama',540,1480,20.18,`background:${TERRA};color:#fff`)});
// 7 what is inside
const row=(y,n,txt,at,side)=>card(70,y,940,250,`${side} ${at} .4 1100`,box(50,60,130,130,`border-radius:65px;background:${TERRA};color:#fff;font:600 68px/130px IN;text-align:center`,'',n)+T(txt,88,72,'','',220,700,'left'));
S(21.05,25.1,{bg:'green',tr:['left',.3],cam:[1,1.04],html:T('Isinya:',320,200,M(21.1),'color:#fff')+row(640,1,'hitung tokennya',21.3,'left')+row(940,2,'cara dapetin skill',22.65,'right')+row(1240,3,'bikin skill sendiri',23.45,'left')});
// 8 when to use which
const when=(y,a,b,col,at,cls)=>box(90,y,900,330,`border-radius:44px;background:#fff;box-shadow:0 30px 60px rgba(20,14,8,.18);border:8px solid transparent`,`class="${cls}" a="up ${at} .4 300"`,T(a,58,62,'',`color:${GREY}`,0,884)+T(b,150,140,'',`color:${col}`,0,884));
S(25.1,29.5,{bg:'paper',tr:['up',.3],cam:[1,1.04],html:T('Biar kamu tahu',290,124,M(25.25))+when(600,'kapan cukup pakai','Prompt',INK,26.2,'wa')+when(1020,'kapan mending pakai','Skill',TERRA,27.75,'wb'),
  tick(t,el){$('.wa',el).style.borderColor=t>26.6&&t<27.9?INK:'transparent';$('.wb',el).style.borderColor=t>28.1?TERRA:'transparent'}});
// 9 end card
S(29.5,35.0,{bg:'ink',tr:['zoom',.32],cam:[1,1.03],html:T('Tonton video',300,126,M(29.7),`color:${GREY}`)+T('lengkapnya',450,190,M(30.3))+
  box(40,720,1000,563,'border-radius:30px;overflow:hidden;box-shadow:0 40px 90px rgba(0,0,0,.6),0 0 0 3px #333','a="up 29.6 .5 400"','<img src="assets/thumb.jpg" style="width:1000px;height:563px;display:block">')+
  box(130,1302,120,84,'','a="pop 30.8 .4 .4"',ic('youtube-icon',120))+T('NotYourLecture',1306,82,M(31.25),'',280,800,'left')+
  box(240,1410,600,140,`border-radius:75px;background:${TERRA};color:#fff;font:600 72px/140px IN;text-align:center;letter-spacing:-.03em`,'a="pop 32.1 .45 .3"','Link di bio')+
  cur([[32.0,940,1760],[32.55,720,1540],[35,724,1544]],[32.6],100)});
