// Promo Prompt vs Skill, style "studio": one big object per idea, short spoken captions, bright stage with full-colour beats.
const T=(txt,y,size,a='',st='',x=0,w_=1080,al='center')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;text-align:${al};font:600 ${size}px/1.02 IN;letter-spacing:-.05em;white-space:nowrap;${st}" ${a}>${txt}</div>`;
const M=(t,d=.45)=>`a="mask ${(t-.08).toFixed(2)} ${d}"`;
const TERRA='#D97757',RED='#E4472F',INK='#141416',BLUE='#1F6FF2';
const STAGE='radial-gradient(900px 700px at 50% 42%,#fff,transparent 70%),linear-gradient(#F4F3F0,#E9E7E2)';
const BLUEBG='radial-gradient(800px 800px at 30% 20%,#5AA8FF,transparent 65%),linear-gradient(160deg,#2B7BF6,#1545C8)';
const REDBG='radial-gradient(800px 800px at 35% 22%,#F4704F,transparent 65%),linear-gradient(160deg,#E8482C,#C2301A)';
const DARK='radial-gradient(900px 900px at 50% 35%,#24242C,transparent 70%),#0B0B0E';
// spoken caption: words appear on their VO time, inside a small pill
const caps=(a,b,next,dark)=>{const ws=WD.filter(x=>x[1]>=a-.01&&x[1]<b-.01);return box(0,1400,1080,120,'text-align:center',`x="down ${(next-.1).toFixed(2)} .08"`,`<div style="display:inline-block;max-width:980px;padding:20px 34px;border-radius:26px;background:${dark?'#fff':INK};color:${dark?INK:'#fff'};font:600 46px/1.3 IN;letter-spacing:-.02em;box-shadow:0 14px 34px rgba(0,0,0,.2)" a="pop ${(ws[0][1]-.06).toFixed(2)} .25 .8">${ws.map(x=>`<span data-w="${x[1]}" style="display:inline-block;margin:0 6px" a="fade ${(x[1]-.05).toFixed(2)} .1">${x[0]}</span>`).join('')}</div>`)};
const C=(list,end,dark)=>list.map((c,i)=>caps(c,list[i+1]??end,list[i+1]??end+1,dark)).join('');
const card=(x,y,w_,h,at,inner,st='')=>box(x,y,w_,h,`border-radius:52px;background:#fff;color:${INK};box-shadow:0 50px 90px rgba(20,16,10,.18),0 6px 18px rgba(20,16,10,.08);${st}`,at,inner);
const head=(chip)=>app('claude-icon',50,44,84)+T('Claude',60,48,'','',152,300,'left')+(chip?`<div style="position:absolute;right:44px;top:56px;padding:14px 28px;border-radius:40px;background:${BLUE};color:#fff;font:600 34px IN">${chip}</div>`:'');
const send=(x,y,col=INK)=>box(x,y,100,100,`border-radius:50px;background:${col};color:#fff;font:600 58px/96px IN;text-align:center`,'','↑');
// glossy zip pouch: the "skill" as an object you can hold
const pouch=(x,y,s,at,c1='#F08A66',c2='#C9502F',label='ringkas-<br>dokumen')=>box(x,y,s,s*1.3,'',at,
 box(0,0,s,s*1.3,`border-radius:${s*.13}px;background:linear-gradient(155deg,${c1},${c2} 80%);box-shadow:inset 0 ${s*.03}px ${s*.05}px rgba(255,255,255,.55),inset 0 -${s*.05}px ${s*.08}px rgba(80,15,0,.35),0 ${s*.12}px ${s*.16}px rgba(90,30,10,.28)`)+
 box(s*.09,s*.15,s*.82,s*.055,'border-radius:20px;background:rgba(70,20,5,.55)')+box(s*.74,s*.13,s*.09,s*.2,'border-radius:14px;background:linear-gradient(#f1f1f1,#a9a9a9);box-shadow:0 6px 10px rgba(0,0,0,.25)')+
 ic('claude-icon',s*.2,`position:absolute;left:${s*.11}px;top:${s*.42}px;filter:brightness(0) invert(1)`)+
 box(s*.11,s*.68,0,0,`font:600 ${s*.145}px/1.05 IN;letter-spacing:-.04em;color:#fff;white-space:nowrap`,'',label)+box(s*.11,s*1.13,0,0,`font:500 ${s*.07}px IN;color:rgba(255,255,255,.8);white-space:nowrap`,'','SKILL.md · .zip'));
const rings=(cx,cy,t0)=>[0,1,2].map(i=>box(cx-(260+i*150),cy-(260+i*150),520+i*300,520+i*300,'border-radius:50%;border:3px solid rgba(255,255,255,.22)',`a="pop ${(t0+i*.12).toFixed(2)} .7 .4"`)).join('');
const long='Tolong ringkas laporan ini. Kamu analis, pembacanya atasan. Pakai 5 poin, maksimal satu halaman, tanpa istilah teknis, lalu tulis langkah berikutnya.';
// 0 the same long prompt
S(0,3.6,{bg:STAGE,ink:'dk',cam:[1,1.07],html:T('Lagi?',250,250,'a="big 1.7 .35 1.4"',`color:${RED}`)+
 card(90,560,900,660,'a="tilt .0 .7 40"',head('chat baru')+box(60,180,780,400,`font:500 52px/1.42 IN;letter-spacing:-.025em`,'',typ(long,.2,62))+send(750,520))+
 cur([[1.9,1000,1420],[2.5,830,1130],[3.6,834,1134]],[2.55],110)+C([0,2.4],3.6)});
// 1 tired: a pile of the same paper
S(3.6,5.05,{bg:REDBG,ink:'lt',tr:['up',.28],cam:[1.02,1.1],html:[-14,9,-6,12,-2].map((r,i)=>card(230+(i%2?40:-30),560+i*34,620,520,`a="down ${(3.55+i*.11).toFixed(2)} .35 900"`,[0,1,2,3,4,5].map(k=>box(70,90+k*62,k==5?260:480,26,'border-radius:13px;background:#E3DFD8')).join(''),`transform:rotate(${r}deg)`)).join('')+T('Capek.',250,250,'a="big 3.75 .35 1.5"','color:#fff')+C([3.7],5.05,1)});
// 2 Skills
S(5.05,7.4,{bg:BLUEBG,ink:'lt',tr:['zoom',.3],cam:[1,1.08],html:rings(540,880,5.1)+pouch(345,460,390,'a="pop 5.15 .6 .2" f="14 2.2"')+T('Skills',1075,260,'a="big 6.45 .4 1.5"','color:#fff')+C([5.1],7.4,1)});
// 3 save once, it is used by itself
S(7.4,11.85,{bg:STAGE,ink:'dk',tr:['left',.3],cam:[1,1.05],html:card(90,330,900,780,'a="up 7.45 .5 500"',head('Skill aktif')+
  box(60,190,780,190,'border-radius:34px;background:#F4F2EE','a="fade 8.2 .2"',ic('file-type-text',110,'position:absolute;left:40px;top:40px')+T('ringkas-dokumen',48,52,'','',180,600,'left')+T('disimpan sekali',116,38,'','color:#8a8780;font-weight:500',180,600,'left'))+
  box(60,440,780,100,'font:600 66px IN;letter-spacing:-.035em','',typ('ringkas laporan ini',9.3,26))+send(750,640)+
  box(60,660,620,70,'border-radius:40px;background:#0E9F6E;color:#fff;font:600 38px/70px IN;text-align:center','a="pop 10.5 .4 .4"','✓ skill dipakai otomatis'))+
  pouch(390,120,300,'a="down 7.6 .45 500" x="down 8.15 .3"')+cur([[9.8,1000,1300],[10.35,860,1030],[11.8,866,1034]],[10.4],110)+C([7.4,9.3,10.4],11.85)});
// 4 does it save tokens: a meter of little token blocks
S(11.85,15.0,{bg:DARK,ink:'lt',tr:['wipe',.3],cam:[1,1.07],html:T('Hemat?',260,260,'a="big 13.3 .35 1.4"','color:#fff')+
  Array.from({length:60},(_,i)=>box(150+(i%10)*80,620+Math.floor(i/10)*80,62,62,`border-radius:16px;background:${i<34?TERRA:'#2c2c34'}`,`a="pop ${(11.95+i*.022).toFixed(2)} .3 .2"`,'',`t`)).join('')+
  T('token',1140,110,M(13.95),`color:${TERRA}`)+C([12.1],15.0,1)});
// 5 not always
S(15.0,17.35,{bg:REDBG,ink:'lt',tr:['up',.28],cam:[1,1.09],html:T('nggak',520,330,'a="big 16.08 .3 1.7"','color:#fff')+T('selalu.',860,310,'a="big 16.34 .3 1.6"','color:#fff')+C([15.1],17.35,1)});
// 6 same task, two ways
const paper=(x,y,at)=>card(x,y,400,520,at,T('Prompt',50,84,'','',0,400)+[0,1,2,3,4,5].map(i=>box(50,190+i*48,i==5?180:300,22,'border-radius:11px;background:#dcd8d0')).join(''));
S(17.35,21.05,{bg:STAGE,ink:'dk',tr:['push',.32],cam:[1,1.06],html:paper(70,500,'a="right 18.85 .45 700"')+pouch(610,490,400,'a="left 19.28 .45 700"',undefined,undefined,'Skill')+
  box(470,700,140,140,`border-radius:70px;background:${INK};color:#fff;font:600 60px/134px IN;text-align:center`,'a="pop 19.3 .4 .3"','vs')+
  card(190,1130,700,150,'a="up 20.15 .4 300"',T('tugasnya sama',38,68,'','',0,700))+T('Video baru',250,170,'a="big 17.5 .35 1.3"')+C([17.4,18.4,20.0],21.05)});
// 7 what is inside, ticked one by one
const tick=(y,txt,at)=>box(70,y,760,110,'','',box(0,14,76,76,'border-radius:38px;border:5px solid #d5d1c9','')+box(0,14,76,76,`border-radius:38px;background:#0E9F6E;color:#fff;font:700 46px/74px IN;text-align:center`,`a="pop ${(at+.35).toFixed(2)} .35 .2"`,'✓')+T(txt,26,58,`a="left ${at} .35 200"`,'',120,640,'left'));
S(21.05,25.1,{bg:BLUEBG,ink:'lt',tr:['left',.3],cam:[1,1.05],html:card(90,420,900,720,'a="tilt 21.05 .6 35"',head()+T('Di videonya',180,92,'','',70,800,'left')+tick(340,'hitung tokennya',21.35)+tick(470,'cara dapetin skill',22.65)+tick(600,'bikin skill sendiri',23.45))+C([21.1,22.4,23.3],25.1,1)});
// 8 when to use which: a switch that flips
S(25.1,29.5,{bg:STAGE,ink:'dk',tr:['up',.3],cam:[1,1.05],html:T('Kapan?',270,240,'a="big 25.3 .35 1.4"')+
  card(90,720,900,200,'a="up 25.4 .45 300"',box(16,16,434,168,`border-radius:40px;background:${INK}`,'class="knob"')+T('Prompt',58,86,'class="lp"','',16,434)+T('Skill',58,86,'class="ls"','',450,434))+
  paper(340,990,'a="up 26.3 .35 200" x="down 27.8 .25"')+pouch(400,960,300,'a="pop 28.0 .45 .3"',undefined,undefined,'Skill')+C([25.2,26.2,27.7],29.5),
  tick(t,el){const q=io((t-27.8)/.35);$('.knob',el).style.translate=(q*434)+'px 0';$('.knob',el).style.background=q>.5?TERRA:INK;$('.lp',el).style.color=q<.5?'#fff':INK;$('.ls',el).style.color=q>.5?'#fff':INK}});
// 9 end card
S(29.5,35.0,{bg:DARK,ink:'lt',tr:['zoom',.32],cam:[1,1.04],html:rings(540,760,29.6)+T('Tonton',260,210,'a="big 29.65 .35 1.3"','color:#fff')+
  box(40,560,1000,563,'border-radius:36px;overflow:hidden;box-shadow:0 50px 100px rgba(0,0,0,.6),0 0 0 3px #333','a="tilt 29.6 .7 35"','<img src="assets/thumb.jpg" style="width:1000px;height:563px;display:block">')+
  box(150,1185,110,78,'','a="pop 31.0 .4 .4"',ic('youtube-icon',110))+T('NotYourLecture',1188,80,M(31.25),'color:#fff',290,700,'left')+
  box(240,1340,600,150,`border-radius:75px;background:${TERRA};color:#fff;font:600 72px/150px IN;text-align:center;letter-spacing:-.03em`,'a="pop 32.1 .45 .3"','Link di bio')+
  cur([[32.0,940,1700],[32.55,720,1420],[35,724,1424]],[32.6],110)});
