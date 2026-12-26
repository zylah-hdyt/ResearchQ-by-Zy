// Scene builders. A cue is a phrase of the script: its scene starts when that phrase is spoken,
// so the same file works with estimated timing and with the real VO.
const Q=[];const cue=(p,fn)=>Q.push([p,fn]);
const toks=s=>s.split(/\s+/).map(norm).filter(Boolean);
function find(p,after){const k=toks(p);for(let i=0;i<WD.length;i++){if(WD[i][1]<after-.02)continue;if(k.every((q,j)=>WD[i+j]&&norm(WD[i+j][0])===q))return WD[i][1]}return null}
const TR=['push','left','wipe','up','zoom','cover','right','iris'];
function build(){let cur=0,n=0;const bad=[],T=Q.map(([p])=>{const t=find(p,cur);if(t===null){bad.push(p+' @'+cur.toFixed(1));return cur}cur=t+.05;return t});
 if(bad.length)throw new Error('cues not found: '+bad.join(' | '));
 Q.forEach(([p,fn],i)=>{const t0=i?T[i]-.12:0,t1=i+1<Q.length?T[i+1]-.12:WD[WD.length-1][2]+5;
  const a=(q,off=.6)=>{const t=find(q,t0);if(t===null||t>t1){(window.MISS=window.MISS||[]).push(p+' > '+q);return Math.min(t0+off,t1-.3)}return t};
  const o=fn({t0,t1,a,d:t1-t0});if(!('cam'in o))o.cam=i%2?[1,1.045]:[1.045,1];if(!('tr'in o)&&i%3===2)o.tr=[(window.TRS||TR)[n++%(window.TRS||TR).length],.44];S(t0,t1,o)})}

const ser=(x,y,w_,body,size=29,at='')=>box(x,y,w_,0,`font:400 ${size}px/1.5 SS;color:${C.ink}`,at,body);
const INK={paper:C.ink,white:C.ink,warm:C.ink,'#E3DACC':C.ink};
const ink=bg=>INK[bg]||'#F5F5F7',soft=bg=>INK[bg]?'#6E6D68':'rgba(255,255,255,.72)',accent=bg=>INK[bg]?C.send:'#FFC4A8';
const scene=(bg,html,o={})=>Object.assign({bg,html},INK[bg]?{ink:'dk'}:{ink:'lt'},o);
// kinetic statement, centred. '|' breaks lines, words land on the VO
let say=(c,bg,text,{size=170,y,sub='',subAt,al='center',x=80,w=1760,o={},at=null}={})=>{const n=text.split('|').length,top=y??Math.round(540-n*size*1.04/2-(sub?50:0));
 return scene(bg,kt(text,{x,y:top,w_:w,size,al,after:c.t0,at})+(sub?box(x,top+n*size*1.04+46,w,0,`font:500 46px/1.35 IN;color:${soft(bg)};text-align:${al}`,`a="up ${(subAt??c.t0+.8).toFixed(2)} .5 36"`,sub):''),o)};
const head=(c,bg,t,size=64)=>kt(t,{x:90,y:42,w_:1420,size,al:'left',at:c.t0+.1,col:ink(bg)});
// numbered chapter opener with the Claude spark turning
let opener=(c,n,label,sub='')=>scene('black',box(150,250,0,0,`font:700 190px/1 SG;letter-spacing:-.05em;color:${C.send}`,`a="mask ${c.t0+.05} .5"`,n)+
 kt(label,{x:150,y:470,w_:1500,size:190,al:'left',at:c.t0+.2,col:'#F5F5F7'})+(sub?box(160,720,1400,0,'font:500 48px IN;color:#B5B3AC',`a="up ${c.t0+.7} .5"`,sub):'')+
 box(1390,330,330,330,'',`a="pop ${c.t0+.15} .7 .3;spin ${c.t0} 1 14"`,spark(330)),{tr:['iris',.45],sfx:[[c.t0,'whoosh',-6]]});
const chip=(x,y,text,at,{bg='#fff',col=C.ink,size=40,w=0,st=''}={})=>box(x,y,w,0,`background:${bg};color:${col};border-radius:18px;padding:22px 34px;font:600 ${size}px/1.3 IN;white-space:${w?'normal':'nowrap'};box-shadow:0 18px 44px rgba(20,12,6,.18);${st}`,`a="pop ${(+at).toFixed(2)} .45 .7"`,text);
const card=(x,y,w,h,title,sub,at,{n='',bg='#fff',col=C.ink,size=58}={})=>box(x,y,w,h,`background:${bg};color:${col};border-radius:28px;box-shadow:0 26px 60px rgba(20,12,6,.22)`,`a="up ${(+at).toFixed(2)} .55 80"`,
 (n?txt(42,34,n,36,`color:${C.send};font-weight:700`):'')+box(42,n?104:46,w-84,0,`font:700 ${size}px/1.08 SG;letter-spacing:-.035em`,'',title)+(sub?box(42,h-48-70,w-84,0,`font:400 30px/1.4 IN;color:${col===C.ink?C.mute:'rgba(255,255,255,.75)'}`,'',sub):''));
const tile=(x,y,s,name,label,at,col=C.ink)=>app(name,x,y,s,`a="pop ${(+at).toFixed(2)} .55 .4"`)+box(x-60,y+s+26,s+120,0,`font:600 ${Math.round(s*.17)}px IN;text-align:center;color:${col}`,`a="up ${(+at+.1).toFixed(2)} .4 24"`,label);
// a large prompt box being typed into
const zoomPrompt=(c,bg,text,{at,cps=20,h=380,size=54,title='',files='',y=350,click=1,o={}}={})=>{const s=at??c.t0+.25,end=Math.min(s+text.length/cps,c.t1-.5);
 return scene(bg,(title?head(c,bg,title):'')+prompt(210,y,1500,h,typ(text,s,Math.max(cps,text.length/Math.max(.4,end-s))),{size,files,at:`a="up ${c.t0} .45 60"`})+
  (click?cur([[s,1500,y+h+180],[end,1680,y+h-52]],[end+.15],76):''),Object.assign({sfx:[[s,'keys',-8],[end+.15,'click',-4]]},o))};
// the claude.ai window: sidebar plus content drawn in window coordinates
const appScene=(c,bg,inner,{title='',o={}}={})=>scene(bg,(title?head(c,bg,title):'')+win(130,140,1660,900,side(330,900)+inner,{at:`a="up ${c.t0} .5 70"`}),o);
const replyBar=(text='<span style="color:#9B9A92">Reply</span>')=>prompt(400,690,1190,180,text,{size:30});
const userMsg=(text,at,{y=60,w=760,size=30}={})=>box(1590-w,y,w,0,'',`a="up ${(+at).toFixed(2)} .4 30"`,`<div style="float:right;background:${C.bubble};border-radius:24px;padding:20px 28px;font:400 ${size}px/1.45 IN">${text}</div>`);
const answer=(y,html,at,size=30)=>ser(400,y,1150,html,size,`a="up ${(+at).toFixed(2)} .5 30"`);
const thought=(y,label,at,strong=0)=>step(400,y,sv(IC.doc,30,strong?C.send:C.mute),strong?`<b style="font-weight:600;color:${C.ink}">${label}</b>`:label,`a="up ${(+at).toFixed(2)} .4 24"`);
// SKILL.md in an editor; hl = [[fromLine,toLine,time]] lights a range
const MD=['---','name: ringkas-dokumen','description: Meringkas laporan atau dokumen panjang','  ke format tetap satu halaman. Pakai saat diminta','  ringkasan, rangkuman, atau inti dokumen.','---','# Ringkas Dokumen','1. Inti: 2 kalimat.','2. Poin penting: 5 poin.','3. Angka penting: tabel.','4. Perlu dicek.','5. Langkah berikutnya: maksimal 3.'];
const skillFile=(x,y,w,h,at,hl=[],{lines=MD,size=30,name='SKILL.md'}={})=>box(x,y,w,h,'background:#141413;border-radius:24px;overflow:hidden;color:#E8E6DC;box-shadow:0 34px 80px rgba(0,0,0,.35)',`a="up ${(+at).toFixed(2)} .55 70"`,
 txt(34,22,name,26,'font-family:JB;color:#9B9A92')+hl.map(([f,t,h_])=>box(18,76+f*size*1.75,w-36,(t-f+1)*size*1.75,'background:rgba(217,119,87,.28);border-radius:10px;transform-origin:0 50%',`a="growx ${(+h_).toFixed(2)} .45"`)).join('')+
 box(34,76,w-68,0,`font:500 ${size}px/1.75 JB;white-space:pre`,'',lines.join('\n')));
const bignum=(c,bg,from,to,{pre='',suf='',label='',source='',at,size=330}={})=>{const s=at??c.t0+.2;return scene(bg,
 box(80,250,1760,0,`font:700 ${size}px/1 SG;letter-spacing:-.05em;text-align:center;color:${ink(bg)}`,`a="up ${s} .45 60"`,cnt(from,to,s,.9,{pre,suf}))+
 box(160,660,1600,0,`font:600 60px/1.3 SG;letter-spacing:-.03em;text-align:center;color:${accent(bg)}`,`a="up ${s+.4} .45 40"`,label)+
 (source?box(160,940,1600,0,`font:400 30px IN;text-align:center;color:${soft(bg)}`,`a="fade ${s+.7} .5"`,source):''),{sfx:[[s,'tick',-5]]})};
// the sample report as a paper page
const paper=(x,y,w,h,at,{lines=14,title='Laporan Penjualan Kuartal 3',rot=0,hl=-1,hlAt=0}={})=>box(x,y,w,h,`background:#fff;border-radius:14px;box-shadow:0 30px 70px rgba(20,12,6,.3);transform:rotate(${rot}deg);color:${C.ink}`,'',
 box(0,0,w,h,'',`a="up ${(+at).toFixed(2)} .5 90"`,txt(36,34,title,Math.round(w/19),'font-weight:700')+[...Array(lines)].map((_,i)=>(i===hl?box(28,104+i*(h-150)/lines-8,w-56,28,'background:rgba(217,119,87,.3);border-radius:6px;transform-origin:0 50%',`a="growx ${hlAt} .4"`):'')+box(36,104+i*(h-150)/lines,(w-72)*(.55+.45*rnd(i+3)),11,'background:#DEDCD3;border-radius:5px')).join('')));
