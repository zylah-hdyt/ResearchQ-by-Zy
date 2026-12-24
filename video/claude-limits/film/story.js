// Claude limits, in script order. Times come from the spoken words (w), never typed by hand unless they are camera offsets.
const at=(q,a)=>w(q,a);
const E1=at('You',9),E2=at('So',16.5),E3=at('Claude',24.5),E4=at('On',33.4),E5=at('The',45.8),E6=at('And',52),E7=at('There',63);
// 1. the claim and the test ------------------------------------------------
{const nin=at('ninety'),ind=at('independent'),real=at('real',ind),low=at('low',real),more=at('more',low);
desk(0,E1,{wp:'desert',app:[[0,'Safari']],run:['finder','safari','claude','terminal'],
 cam:[[0,990,520,1.12],[.55,1430,452,2.75,1.5],[ind-.35,960,520,1,.95],[real+.35,800,430,1.5,1],[low-.1,905,655,2.05,1.1]],
 wins:[safari({id:'gh',x:280,y:84,w:1360,h:850,open:-1,mv:[[ind-.3,200,130,.93,.8]]},'github.com/rtk-ai/rtk','gh_rtk.jpg',mark(1148,321,56,25,nin-.15)),
  safari({id:'jb',x:330,y:70,w:1360,h:880,open:ind-.12,scroll:`my ${(real+.9).toFixed(2)} 1.1 -240`},'blog.jetbrains.com/ai','jb_rtk.png',mark(418,746,364,34,more-.2,.6))],
 s:{sfx:[[0,'section',0]]}})}
// 2. you know the other side -------------------------------------------------
{const mid=at('middle'),lim=at('reached',mid),barely=at('barely',lim);
desk(E1,E2,{wp:'island',app:[[0,'Claude']],run:['finder','claude','safari'],clock:t=>13*60+12,
 cam:[[E1,900,520,1.3],[mid-.3,1040,690,2.0,1],[lim-.35,960,540,1.06,.8],[barely-.5,960,540,1.0,1.1]],
 back:big(48,190,250,vw('Limit',lim-.05,{a:300,b:800}))+big(56,440,120,vw('reached',lim+.12)),
 wins:[claude({id:'c',x:350,y:92,w:1220,h:840,open:-1,mv:[[lim-.3,668,92,1,.9]]},'Client email',
  `<div style="position:absolute;left:60px;right:60px;top:70px">${me('Here are my notes from the client call.',E1-1)}${ai('Got it. I have the main points. Do you want a summary or a reply to send?',E1-1)}${me('A reply, please.',E1-1)}${ai('Here is a draft you can send. It covers the new date, the price and the next step.',E1+.35)}</div>`+
  limitBar(60,590,810,'You have reached your limit. It resets at 3:00 PM.',lim)+
  composer(60,664,810,typ('Good. Now make it a bit sho',mid+.05,24)))],
 top:banner('claude','Claude','You have reached your limit.',lim+.25)+RECR,s:{tr:['space',.7],sfx:[[E1,'move',0]]}})}
// 3. what this video covers ----------------------------------------------------
{const a=at('how',E2),b=at('what',a),c=at('which',b);
desk(E2,E3,{wp:'clouds',app:[[0,'Finder']],run:['finder','claude'],dockOn:1,
 cam:[[E2,960,540,1],[a-.2,960,470,1.2,1.4],[c+.6,960,560,1.27,1.8]],
 over:spot(360,170,1200,'claude limits',E2+.1,17,[[sv(G.clock,44,'#1D1D1F',1.9),'How the limits work',a],[sv(G.check,44,'#1D1D1F',2.2),'What really saves usage',b],[ic('github-icon',44),'Which popular tools hold up',c]]),
 s:{tr:['mission',1.1]}})}
// 4. a budget, not a message count -----------------------------------------------
{const cnt_=at('counting'),bud=at('budget',cnt_),sh=at('short',bud),lo=at('long',sh),lot=at('lot',lo);
const X0=1010,Y0=300,WW=720,HH=330,seg=(p,q,t0)=>`<div style="position:absolute;right:${(1-p)*100}%;top:0;bottom:0;width:${(p-q)*100}%;background:#34C759;transform-origin:0 50%" a="dim ${t0.toFixed(2)} .7 0"></div>`;
desk(E3,E4,{wp:'fjord',app:[[0,'Claude']],run:['finder','claude'],
 cam:[[E3,dockX('claude'),1000,2.9],[bud-.75,1330,470,1.55,1.2],[sh-.2,960,540,1,1.0]],
 over:`<div style="position:absolute;left:${dockX('claude')+13}px;top:958px;min-width:32px;height:32px;border-radius:16px;background:#FF3B30;color:#fff;font:600 20px/32px IN;text-align:center;padding:0 8px;z-index:90000" a="pop ${(E3+.1).toFixed(2)} .3 .4" x="zoom ${(cnt_+1.2).toFixed(2)} .25">${cnt(1,19,E3+.2,2.2)}</div>
  <div style="position:absolute;left:${X0}px;top:${Y0}px;width:${WW}px;height:${HH}px;border-radius:82px;border:9px solid rgba(255,255,255,.92);box-shadow:0 20px 60px rgba(0,0,0,.25),inset 0 0 40px rgba(0,0,0,.18);padding:16px" a="big ${(bud-.45).toFixed(2)} .6 .8"><div style="position:relative;width:100%;height:100%;border-radius:54px;overflow:hidden;background:rgba(255,255,255,.16)">
   <div style="position:absolute;left:0;top:0;bottom:0;width:30%;background:#34C759"></div><div style="position:absolute;left:30%;top:0;bottom:0;width:60%;background:#34C759;transform-origin:0 50%" a="shrinkx ${(lo+.9).toFixed(2)} 1.5"></div><div style="position:absolute;left:90%;top:0;bottom:0;width:10%;background:#34C759;transform-origin:0 50%" a="shrinkx ${(sh+.75).toFixed(2)} .6"></div></div></div>
  <div style="position:absolute;left:${X0+WW+12}px;top:${Y0+HH/2-55}px;width:26px;height:110px;border-radius:0 30px 30px 0;background:rgba(255,255,255,.92)" a="fade ${(bud-.3).toFixed(2)} .3"></div>`+
  big(X0+20,Y0+HH+34,88,vw('Your budget',bud-.05)),
 wins:[Object.assign({id:'q',app:'claude',tl:0,x:120,y:190,w:700,h:120,open:sh-.05},{html:composer(0,0,700,typ('What time is it in Tokyo?',sh,30),{h:120})}),
  Object.assign({id:'q2',app:'claude',x:90,y:350,w:800,h:540,open:lo-.05},{html:`<div style="position:absolute;inset:0;background:${K.bg}"><div style="position:absolute;left:34px;right:34px;top:64px"><div style="display:flex;gap:14px;margin-bottom:20px">${[['file-type-pdf2','Contract.pdf'],['file-type-excel','Budget 2026.xlsx'],['file-type-word','Notes.docx']].map(([i,n],k)=>`<div style="flex:1;height:128px;border:1px solid ${K.line};border-radius:16px;background:#fff;padding:16px;font:500 18px IN" a="pop ${(lo+.35+k*.18).toFixed(2)} .4 .6">${ic(i,50)}<div style="margin-top:12px">${n}</div></div>`).join('')}</div>${me('Read all three and compare them with last week.',lo+.8)}${me('Also check the older version we talked about.',lo+1.2)}${me('And the one before that.',lo+1.6)}</div></div>`})],
 top:`<div class="rec">Battery is an illustration, not a measurement.</div>`,s:{tr:['space',.7]}})}
// 5. the five hour session ----------------------------------------------------------
{const first=at('first',E4),five=at('five',first),st=at('starts',five),msg=at('message',st),res=at('resets',msg),full=at('full',res),exc=at('exception',res),no=at('no',exc);
const clk=t=>t<msg?9*60:Math.min(14*60,9*60+300*io((t-msg-.1)/(full+1.2-msg)));
const BX=360,BW=1200;
desk(E4,E5,{wp:'gold',app:[[0,'Finder']],run:['finder','claude'],clock:clk,dockOn:0,
 cam:[[E4,960,540,1],[five-.2,960,430,1.12,1.6],[exc-.4,960,540,1,1.1]],
 back:`<div id="lk" class="big" style="left:0;width:1920px;text-align:center;top:118px;font-size:340px;font-weight:600;opacity:.95;letter-spacing:-.03em;font-variant-numeric:tabular-nums"></div>`+
  big(0,66,54,vw('Two budgets',E4+.5,{b:600}),'width:1920px;text-align:center;letter-spacing:-.02em').replace('class="big"',`class="big" x="up ${(first-.2).toFixed(2)} .4"`)+
  `<div class="big" style="left:0;width:1920px;text-align:center;top:72px;font-size:50px;font-weight:600;letter-spacing:-.02em" a="fade ${(first).toFixed(2)} .35">Session limit</div>`+
  `<div style="position:absolute;left:${BX}px;top:560px;width:${BW}px;height:40px;border-radius:20px;background:rgba(255,255,255,.28);overflow:hidden" a="fade ${(first+.2).toFixed(2)} .4"><div id="pr" style="height:100%;background:#fff;border-radius:20px"></div></div>`+
  [9,10,11,12,1,2].map((h,i)=>`<div class="big" style="left:${BX+i*BW/5-100}px;width:200px;text-align:center;top:620px;font-size:34px;font-weight:500;letter-spacing:-.01em" a="up ${(five-.1+i*.09).toFixed(2)} .4 24">${h} ${i<3?'AM':'PM'}</div>`).join(''),
 wins:[Object.assign({id:'m',app:'claude',tl:0,x:510,y:760,w:900,h:124,open:st-.1},{html:composer(0,0,900,typ('Good morning. Help me plan today.',st,34),{h:124})})],
 over:`<div style="position:absolute;left:${BX+BW-210}px;top:700px;height:60px;border-radius:30px;background:#fff;color:#1D1D1F;font:600 28px/60px IN;padding:0 28px;box-shadow:0 14px 40px rgba(0,0,0,.3)" a="pop ${full.toFixed(2)} .45 .5">Full reset</div>`+banner('claude','Verified Ultra accounts','No five-hour limit.',no-.7,{x:1326,y:150,when:'exception'}),
 top:`<div class="rec">Times are an example.</div>`,
 s:{tr:['mission',1.1]}});
 const s=SC[SC.length-1],tk=s.tick;s.tick=function(t,el,lt){tk.call(this,t,el,lt);const m=clk(t);$('#lk',el).textContent=hhmm(m).replace(/ .M/,'');$('#pr',el).style.width=(m-540)/300*100+'%'}}
// 6. the weekly limit ------------------------------------------------------------------
{const wk=at('weekly',E5),day=at('fixed',wk),bel=at('belongs',day),mat=at('matter',bel);const D=['Mon 21','Tue 22','Wed 23','Thu 24','Fri 25','Sat 26','Sun 27'],CW=184,X=88;
desk(E5,E6,{wp:'cove',app:[[0,'Calendar']],run:['finder','claude','calendar'],
 cam:[[E5,960,520,1.0],[day-.3,560,420,1.95,1.2],[mat-.2,1010,560,1.18,1.2]],
 wins:[{id:'cal',app:'calendar',x:250,y:80,w:1420,h:850,open:-1,html:`<div style="position:absolute;left:170px;top:16px;font:700 34px IN;letter-spacing:-.025em">December <span style="font-weight:400">2026</span></div><div class="gl" style="position:absolute;right:20px;top:14px;height:42px;padding:0 20px;font:500 19px/42px IN">Today</div>
  <div style="position:absolute;left:${X}px;top:86px;right:20px;display:flex">${D.map((d,i)=>`<div style="width:${CW}px;text-align:center;font:500 21px/42px IN;color:${i>4?'#8A8A8E':'#1D1D1F'}">${i===3?`Thu <span style="background:#FF3B30;color:#fff;border-radius:20px;padding:6px 9px">24</span>`:d}</div>`).join('')}</div>
  ${[8,9,10,11,12,13,14,15].map((h,i)=>`<div style="position:absolute;left:14px;top:${140+i*88}px;width:64px;text-align:right;font:400 16px IN;color:#8A8A8E">${h>12?h-12:h} ${h<12?'AM':'PM'}</div><div style="position:absolute;left:${X}px;right:0;top:${149+i*88}px;height:1px;background:#E3E3E7"></div>`).join('')}${D.map((_,i)=>`<div style="position:absolute;left:${X+i*CW}px;top:132px;bottom:0;width:1px;background:#E9E9EC"></div>`).join('')}
  <div style="position:absolute;left:${X+1*CW+4}px;top:${149+2*88}px;width:${CW-10}px;height:128px;border-radius:9px;background:#EDEDF0;border-left:5px solid #A9A9B2;padding:9px 11px;color:#55555C;font:600 19px IN">Team call</div><div style="position:absolute;left:${X+2*CW+4}px;top:${149+5*88}px;width:${CW-10}px;height:84px;border-radius:9px;background:#EDEDF0;border-left:5px solid #A9A9B2;padding:9px 11px;color:#55555C;font:600 19px IN">Dentist</div><div style="position:absolute;left:${X+4*CW+4}px;top:${149+1*88}px;width:${CW-10}px;height:172px;border-radius:9px;background:#EDEDF0;border-left:5px solid #A9A9B2;padding:9px 11px;color:#55555C;font:600 19px IN">Write report</div><div style="position:absolute;left:${X+0*CW+4}px;top:${149+4*88}px;width:${CW-10}px;height:128px;border-radius:9px;background:#EDEDF0;border-left:5px solid #A9A9B2;padding:9px 11px;color:#55555C;font:600 19px IN">Lunch with Ana</div>
  <div style="position:absolute;left:${X+4}px;top:${149+88}px;width:${CW-10}px;height:84px;border-radius:9px;background:#F9DDD1;border-left:5px solid ${K.send};padding:9px 11px;color:#7A3216" a="pop ${(wk+.05).toFixed(2)} .45 .6"><div style="font:600 19px IN">Weekly reset</div><div style="font:400 17px IN;margin-top:3px">9:00 AM</div></div>
  <div style="position:absolute;left:${X+3*CW+4}px;top:${149+2*88}px;width:${CW-10}px;height:172px;border-radius:9px;background:#D9E8FB;border-left:5px solid #2F7FE6;padding:9px 11px;color:#1D4E94;transform-origin:0 0" a="pop ${(mat+.1).toFixed(2)} .45 .6"><div style="font:600 19px IN">You start using Claude</div></div>
  <div style="position:absolute;left:${X+5*CW+4}px;top:${149+4*88}px;width:${CW-10}px;height:128px;border-radius:9px;background:#D9E8FB;border-left:5px solid #2F7FE6;padding:9px 11px;color:#1D4E94" a="pop ${(mat+.55).toFixed(2)} .45 .6"><div style="font:600 19px IN">or here</div></div>`}],
 top:`<div class="rec">Example day and time. Yours is on your Usage page.</div>`,s:{tr:['space',.7]}})}
// 7. one limit, three places --------------------------------------------------------------
{const web=at('web',E6),app=at('desktop',web),cc=at('Code',app),same=at('same',cc),burn=at('burns',same),feel=at('feels',burn);
const pg=t=>L(.18,.30,io((t-same)/1.2))+ .7*io((t-burn+.2)/2.2)*.96;
desk(E6,E7,{wp:'pink',app:[[0,'Safari'],[app-.2,'Claude'],[cc-.4,'Terminal'],[feel-.3,'Claude']],run:['finder','safari','claude','terminal'],
 cam:[[E6,960,960,2.3],[web-.75,960,540,1,1.1],[burn-.35,1560,400,1.62,1],[feel-.35,960,440,1.5,.9],[feel+1.2,960,540,1,1]],
 wins:[{id:'w',app:'safari',how:'dock',x:36,y:120,w:600,h:570,open:web-.3,html:`<div style="position:absolute;left:0;right:0;top:0;height:62px;background:#F6F6F8;border-bottom:1px solid #DDD;${fl}"><div class="gl" style="margin:0 40px 0 130px;flex:1;height:38px;font:500 19px/38px IN;text-align:center;color:#3A3A3C">claude.ai</div></div><div style="position:absolute;left:0;right:0;top:62px;bottom:0;background:${K.bg}"><div class="ser" style="text-align:center;font-size:38px;margin:120px 0 34px;letter-spacing:-.02em">${ic('claude-icon',36,'vertical-align:-5px;margin-right:12px')}Good morning</div><div style="position:relative;height:124px">${composer(34,0,522,'<span style="color:#9A988F">How can I help you today?</span>',{h:120})}</div></div>`},
  {id:'d',app:'claude',how:'dock',x:665,y:84,w:590,h:640,open:app-.3,front:[feel-.4],html:`<div style="position:absolute;inset:0;background:${K.bg};padding:74px 34px 0">${me('Can you check this paragraph?',app)}${ai('Sure. The second sentence repeats the first. I would cut it.',app+.2)}</div>${limitBar(24,440,542,'You have reached your limit.',feel)}${composer(24,508,542,'<span style="color:#9A988F">Reply to Claude</span>',{h:112})}`},
  term({id:'t',how:'dock',x:1284,y:120,w:600,h:570,open:cc-.55,fs:19},codeBox()+`<div style="overflow:hidden;height:360px;position:relative"><div a="my ${(burn-.2).toFixed(2)} 2.4 -560">${['> refactor the whole app','● Reading 48 files','  src/app.ts','  src/routes.ts','  src/db/schema.ts','● Running tests','  212 passed, 3 failed','● Editing src/routes.ts','● Reading 31 files','  src/pages/home.tsx','  src/pages/cart.tsx','● Running tests','  214 passed, 1 failed','● Editing src/cart.ts','● Running tests','  215 passed','● Reading 22 files','● Updating docs','● Running build','● Done in 3h 40m'].map(q=>`<div style="color:${q[0]==='●'?'#8FD6A0':q[0]==='>'?'#fff':'#9A9CAD'}">${q}</div>`).join('')}</div></div>`)],
 over:`<div style="position:absolute;left:260px;top:770px;width:1400px;height:150px;border-radius:44px;background:rgba(250,250,252,.94);box-shadow:0 24px 70px rgba(0,0,0,.35);color:#1D1D1F;padding:26px 40px" a="up ${(same-.5).toFixed(2)} .55 200"><div style="display:flex;justify-content:space-between;font:600 30px IN;letter-spacing:-.02em"><span>One shared limit</span><span style="font-weight:500;color:#6E6E73" id="pt"></span></div><div style="height:30px;border-radius:15px;background:#E3E1DA;margin-top:18px;overflow:hidden"><div id="pb" style="height:100%;border-radius:15px;background:${K.send}"></div></div></div>`,
 top:`<div class="rec">Recreated screens. Usage bar is an example.</div>`,s:{tr:['spaceL',.7]}});
 const s=SC[SC.length-1],tk=s.tick;s.tick=function(t,el,lt){tk.call(this,t,el,lt);const p=Math.min(1,pg(t));$('#pb',el).style.width=p*100+'%';$('#pt',el).textContent=Math.round(p*100)+'% used'}}

