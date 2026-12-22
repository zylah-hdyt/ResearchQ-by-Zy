// Shared pieces: recreated Claude UI (cream, serif greeting, white composer, model picker), charts, mascot, sfx shorthand
const OR='#D97757',SER='font-family:SS;font-weight:400;letter-spacing:-.025em;';
const spark=(s,st='',at='')=>ic('claude-icon',s,st,at);
const chev=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6b6a63" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>`;
const composer=(x,y,w_,txt,at,cps,model='Sonnet 5.6',attr='',h=250)=>box(x,y,w_,h,'background:#fff;border-radius:36px;box-shadow:0 14px 50px rgba(40,30,20,.13),0 0 0 1.5px rgba(0,0,0,.09);color:#1b1a17',attr,
 box(40,36,w_-80,0,'font:400 42px/1.35 IN;letter-spacing:-.01em','',typ(txt,at,cps))+
 box(36,h-84,56,56,'border-radius:16px;border:2px solid #dcd9cf;font:400 42px/48px IN;text-align:center;color:#6b6a63','','+')+
 box(w_-350,h-84,230,56,'display:flex;align-items:center;justify-content:flex-end;gap:10px;font:500 31px IN;color:#4b4a44','',`<span>${model}</span>${chev}`)+
 box(w_-96,h-88,64,64,`border-radius:18px;background:${OR};display:flex;align-items:center;justify-content:center`,'','<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5"/></svg>'));
const check=(s,c=OR,at='')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${at}><path d="M4.5 12.5l5 5L19.5 7"/></svg>`;
const cross=(s,c='#E2503A',at='')=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" ${at}><path d="M6 6l12 12M18 6L6 18"/></svg>`;
// rows: [name, description, checked?]; hov = [[time,rowIndex],...] highlight follows the cursor
const RH=112;
const picker=(x,y,w_,rows,at,hov=[],attr='')=>box(x,y,w_,rows.length*RH+32,'background:#fff;border-radius:28px;box-shadow:0 30px 80px rgba(40,30,20,.24),0 0 0 1.5px rgba(0,0,0,.08);color:#1b1a17;transform-origin:85% 0',attr||`a="pop ${at} .45 .86"`,
 box(14,16,w_-28,RH,'background:#F1EEE6;border-radius:18px;opacity:0',`class="hov" data-h='${JSON.stringify(hov)}'`)+
 rows.map((r,i)=>box(40,16+i*RH,w_-80,RH,'display:flex;align-items:center;justify-content:space-between',`a="up ${(at+.1+i*.07).toFixed(2)} .4 24"`,`<div><div style="font:600 38px/1.2 IN;letter-spacing:-.02em">${r[0]}</div><div style="font:400 27px/1.35 IN;color:#77756c">${r[1]}</div></div>${r[2]?`<div a="pop ${r[2]===true?at+.4:r[2]} .4">${check(44)}</div>`:''}`)).join(''));
const hovTick=(t,el)=>$$('.hov',el).forEach(h=>{const H=JSON.parse(h.dataset.h);let y=null;H.forEach(([a,i],k)=>{if(t>=a){const p=k?io((t-a)/.25):1;y=k?L(H[k-1][1],i,p):i}});h.style.opacity=y===null?0:1;if(y!==null)h.style.transform=`translateY(${y*RH}px)`});
const sidebar=(h=1080)=>box(0,0,340,h,'background:#F3F1EA;border-right:1.5px solid #e2dfd5;color:#3a3933','',
 box(34,38,0,0,`${SER}font-size:44px;white-space:nowrap;color:#1b1a17`,'','Claude')+
 [['+','New chat'],['','Projects'],['','Artifacts']].map((r,i)=>box(34,130+i*62,280,50,'font:500 28px/50px IN;'+(i?'':`color:${OR}`),'',(r[0]?r[0]+'  ':'')+r[1])).join('')+
 box(34,358,280,40,'font:500 23px IN;color:#8b897f','','Recents')+
 ['Weekend trip budget','Meeting notes summary','Fix spreadsheet formula','Birthday speech draft','Compare two phones','Weekly meal plan'].map((r,i)=>box(34,404+i*54,290,50,'font:400 26px/50px IN;white-space:nowrap;overflow:hidden','',r)).join(''));
const claudeApp=(inner)=>box(0,0,1920,1080,'background:#FAF9F5;color:#1b1a17','',sidebar()+inner);
const DK=46;
const desk=(s,yc='#F0D6C8')=>box(0,1080-DK-38*s,1920,140,`background:${yc};border-top:${5*s}px solid #0b0908`,'');
// seated mascot, bottom right by default; desk line runs across the whole frame so it never floats
const masc=(p,x,w_,at,k='up',v=420)=>desk(w_/900)+`<img src="footage/${p}.png" style="position:absolute;left:${x}px;bottom:${DK}px;width:${w_}px" a="${k} ${at} .7 ${v}">`;
const lab=(t,x,y,s=30,st='',at='')=>box(x,y,0,0,`font:500 ${s}px IN;white-space:nowrap;${st}`,at,t);
// chapter opener: spark spins in, then the title rises next to it
const opener=(t0,t1,title,after,o={})=>S(t0,t1,Object.assign({bg:'ink',cam:[1,1.07],tr:['push',.5],html:
 box(o.sx??170,540-(o.ss??190)/2,o.ss??190,o.ss??190,'',`a="pop ${t0+.05} .7 .1;spin 0 1 34"`,spark(o.ss??190))+
 kt(title,{x:(o.sx??170)+(o.ss??190)+70,y:o.y??430,w_:1500,size:o.size??190,al:'left',after,k:o.k??'rise',d:.55}),
 sfx:[[t0,'whoosh',-5],[t0+.12,'shimmer',-13]]},o));
const bar=(x,y,w_,h,col,at,o='left',d=.8)=>box(x,y,w_,h,`background:${col};border-radius:${Math.min(18,Math.min(w_,h)/2)}px;transform-origin:${o=='left'?'0 50%':'50% 100%'}`,`a="${o=='left'?'growx':'growy'} ${at} ${d}"`);
const badge=(n,x,y,at,s=150,c='#fff',i='#111')=>box(x,y,s,s,`border-radius:50%;background:${c};color:${i};font:700 ${s*.56}px/${s}px SG;text-align:center`,`a="pop ${at} .5 .2"`,n);
const COL={o:'#1F6B3A',s:'#1B6FB3',g:'#7a7d86'};
