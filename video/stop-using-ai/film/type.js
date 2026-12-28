// Dynamic typography, 4:00 to the end. Each scene places its own text from the subject and the empty space; no shared title template.
// ex 1, 5:52 : he sits left, so the words sit right, level with the chair
swap(352.3,357.8);
add(352.3,357.8,foot('thinker',1.0,1.07,`<div class="a" style="inset:0;background:linear-gradient(0deg,rgba(5,8,14,.82) 0%,rgba(5,8,14,.45) 30%,transparent 52%)"></div>`+R(120,742,'font-size:42px;font-weight:500;letter-spacing:-.02em;color:rgba(236,233,226,.86)','Critical thinking is',354.6)+R(120,800,'font-size:96px','still necessary',355.5),'20% 55%'));
// ex 2, 6:11 : the clock is the centre of the sentence
swap(371.05,374.55);
{const b=foot('clock',1,1),k=b.tick,W=(x,t,m,m2)=>t.split(' ').map((w,i)=>M(x-260,385+i*150,'width:520px;text-align:center;font-size:150px',w,i?m2:m)).join('');
add(371.05,374.55,{html:b.html+W(262,'More work',372.45,372.7)+W(1656,'less time?',373.4,373.6),async tick(t,el,s){await k(t,el,s);const v=$('.v',el);v.style.transformOrigin='50% 50%';v.style.transform=`scale(${mix(1.75,.97,io((t-371.05)/1.5))})`}})}
// ex 3, 6:27 : no text, the climber is the point
swap(386.85,391.3);
add(386.85,391.3,foot('climb',1.32,1.0,'','44% 68%'));
// ex 4, 6:37 : the word fills the frame
swap(396.8,400.55);
add(396.8,400.55,{dk:1,html:`<div class="a" style="inset:0;background:#ECE9E2"></div><div class="a cam" style="inset:0;transform-origin:50% 55%">`+C(250,'font-size:60px;font-weight:500;letter-spacing:-.025em','AI doesn’t automatically make you',397.0)+C(330,'font-size:530px;line-height:1.12;letter-spacing:-.065em','smarter',398.9)+`</div>`,tick(t,el){masks(el,t);$('.cam',el).style.transform=`scale(${mix(1,1.05,(t-396.8)/3.75)})`}});
// ex 5, 6:54 : the rocket flies in front of the word
swap(413.65,417.65);
{const n=N.rocket;add(413.65,417.65,{html:`<svg width="0" height="0" style="position:absolute"><filter id="fg" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 14 0 -8 0 -2.3"/></filter></svg><div class="a cam" style="inset:0;transform-origin:50% 60%"><img class="im v"><div class="a" style="inset:0;background:rgba(10,30,70,.2)"></div>`+C(150,'font-size:440px;line-height:1.16;letter-spacing:-.05em','Expand',415.0)+`<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(90deg,transparent 45.5%,#000 47.5%,#000 53.5%,transparent 55.5%)"><img class="im v" style="filter:url(#fg)"></div></div>`,
 async tick(t,el,s){masks(el,t);const i=cl(Math.floor((t-s.t0)*30),0,n-1)+1,u=`../footage/rocket/${pad(i)}.jpg`;for(const m of el.querySelectorAll('.v'))if(m.dataset.u!=u){m.dataset.u=u;m.src=u;await m.decode()}$('.cam',el).style.transform=`scale(${mix(1.0,1.06,(t-s.t0)/4)})`}})}

const scrim=g=>`<div class="a" style="inset:0;background:${g}"></div>`,W5='font-weight:500;letter-spacing:-.02em;';
// 4:14 : dark mat above the pot
swap(254.25,259.75);
add(254.25,259.75,foot('clay',1.12,1.0,scrim('linear-gradient(180deg,rgba(5,8,14,.8) 0%,rgba(5,8,14,.45) 25%,transparent 46%)')+M(110,120,'font-size:112px','What needs',258.4)+M(110,238,'font-size:112px','a person?',258.75),'40% 60%'));
// 4:20 : two centred columns
swap(259.75,265.75);
{const col=(x,h,m,it,c)=>M(x,250,`width:960px;text-align:center;font-size:88px;color:${c}`,h,m)+it.map((q,i)=>M(x,470+i*125,`width:960px;text-align:center;font-size:56px;${W5}color:${c}`,q[0],q[1])).join('');
scene(259.75,265.75,'<div class="a" style="inset:0;background:#ECE9E2"></div><div class="a" style="left:960px;top:0;width:960px;height:1080px;background:#14243C"></div>',col(0,'Needs a person',259.8,[['Deciding what matters',260.4],['Judging what is true',261.1],['Taking responsibility',262.1]],'#14181F')+col(960,'Can be handed over',262.7,[['Finding references',263.2],['Sorting and formatting',263.8],['First drafts',264.6]],'#ECE9E2'),{org:'50% 50%',cam:1})}
// 4:32 : chapter reads across the frame, corner to corner
swap(271.55,277.85);
scene(271.55,277.85,NV,M(110,120,'font-size:150px','From',271.7)+`<div class="fa">`+M(110,280,'font-size:190px','passive user',272.6)+`</div>`+R(110,650,'font-size:150px','to',273.4)+R(110,800,'font-size:190px','critical thinker',273.75),{org:'50% 50%',z:1.03,tk(t,el){$('.fa',el).style.opacity=mix(1,.42,cl((t-273.75)*3))}});
// 4:45 and 6:22 : for and against, mirrored on the centre line
const duel=(t0,t1,a,b)=>{swap(t0,t1);const A=['Steady foot traffic','Low cost to start','Few places open late'],B=['Empty for months at a time','Two rivals already close','Thin margins on a cup'];
scene(t0,t1,half,R(1050,250,'font-size:92px;color:#14181F','The case for',a)+M(1050,250,'font-size:92px','The case against',b)+A.map((x,i)=>R(1050,470+i*125,`font-size:56px;${W5}color:#14181F`,x,a+.25+i*.15)).join('')+B.map((x,i)=>M(1050,470+i*125,`font-size:56px;${W5}`,x,b+.25+i*.15)).join(''),{org:'50% 50%',cam:1})};
duel(284.85,288.75,284.9,285.5);duel(382.5,384.6,381.5,382.0);
// 4:53 : top, clear of the hand
swap(292.75,299.4);
add(292.75,299.4,foot('pen',1.0,1.1,scrim('linear-gradient(180deg,rgba(5,8,14,.86) 6%,rgba(5,8,14,.45) 28%,transparent 48%)')+C(120,'font-size:92px','Can you judge the answer?',296.6),'50% 80%'));
// 5:05 : on the dashboard, beside the phone
swap(305.45,310.45);
add(305.45,310.45,foot('gps',1.05,1.0,scrim('linear-gradient(270deg,rgba(5,8,14,.84) 0%,rgba(5,8,14,.5) 34%,transparent 60%)')+M(850,455,'font-size:92px','Handing over our thinking',307.4),'30% 30%'));
// 5:22
swap(322.35,326.1);
scene(322.35,326.1,CH,C(270,`font-size:56px;${DIM}`,'Presented at',322.45)+C(350,'font-size:400px;letter-spacing:-.06em','CHI 2025',323.6),{org:'50% 50%'});
// 5:26, 5:32 : the words are the labels of the chart
const trend=(t0,t1,x,y,up,tx,ty,c)=>{swap(t0,t1);const y0=up?760:270,y1=up?270:760;scene(t0,t1,up?NV:off,`<svg class="a" style="inset:0" width="1920" height="1080" fill="none"><path d="M112 200V880H1808" stroke="${up?'#ECE9E2':'#14181F'}" stroke-width="4"/><path class="ln" pathLength="1" stroke-dasharray="1" d="M190 ${y0}L1760 ${y1}" stroke="${c}" stroke-width="22"/></svg>`+R(112,895,'font-size:60px',x,tx)+(up?M(590,240,'font-size:92px',y,ty):M(880,300,'font-size:92px',y,ty))+M(112,985,`font:500 28px/1.35 IN;letter-spacing:-.01em;color:${up?SW:'#4d545f'}`,'Lee et al., CHI 2025. Self-reported survey. An association, not proof of cause. Slope shows direction only.',tx+.4),{dk:!up,cam:1,tk(t,el){$('.ln',el).style.strokeDashoffset=1-io((t-tx-.5)/(ty-tx+.6))}})};
trend(326.1,332.15,'More confidence in AI','Less critical thinking',0,326.3,329.4,'#14243C');
trend(332.15,338.4,'More confidence in yourself','More critical thinking',1,332.3,336.0,BL);
// 5:38
swap(338.4,344);
scene(338.4,344,off,C(330,'font-size:200px','Critical thinking',338.55)+C(540,'font-size:200px','changes with AI',341.0),{dk:1,org:'50% 50%'});
// 5:44 : three steps down the frame, left, centre, right
swap(344,352.3);
scene(344,352.3,CH,[['Verify','Check it against the source',344.75],['Integrate','Fit it into your own work',346.6],['Oversee','Decide if it is good enough',349.35]].map((r,i)=>{const f=i==0?(y,c,q,m)=>M(110,y,c,q,m):i==1?C:(y,c,q,m)=>R(110,y,c,q,m);return `<div class="rw">`+f(130+i*285,'font-size:180px',r[0],r[2])+f(325+i*285,`font-size:46px;${W5}`,r[1],r[2]+.25)+`</div>`}).join('')+M(110,985,`font:500 28px/1.35 IN;letter-spacing:-.01em;color:${SW}`,'Lee et al., CHI 2025',344.75),{org:'50% 50%',z:1.02,tk(t,el){const a=[344.75,346.6,349.35];el.querySelectorAll('.rw').forEach((e,i)=>e.style.opacity=i<2?mix(1,.42,cl((t-a[i+1])*3)):1)}});
// 5:58
swap(357.8,360.65);
scene(357.8,360.65,off,M(100,230,'font-size:300px;letter-spacing:-.055em','We apply it',358.0)+M(100,540,'font-size:300px;letter-spacing:-.055em','differently',358.5),{dk:1,org:'0 50%',z:1.04});
// 6:01 : no text, hands on the wheel
swap(360.65,366.95);
add(360.65,366.95,foot('wheel',1.0,1.16,'','68% 62%'));
// 6:07
swap(366.95,371.05);
scene(366.95,371.05,CH,R(120,395,'font-size:150px','What is the real',367.85)+R(120,560,'font-size:150px','advantage of AI?',368.85),{org:'100% 50%'});
// 6:25 : small caption, top
swap(384.6,386.85);
add(384.6,386.85,foot('openlib',1.0,1.1,scrim('linear-gradient(160deg,rgba(5,8,14,.86) 8%,rgba(5,8,14,.4) 26%,transparent 42%)')+M(110,96,'font-size:62px','Different perspectives',385.1)));
// 6:31 : stacked in the strip of grass
swap(391.3,396.8);
add(391.3,396.8,foot('pages',1.0,1.06,scrim('linear-gradient(90deg,rgba(5,8,14,.8) 6%,rgba(5,8,14,.5) 18%,transparent 34%)')+['Willing','to','think'].map((w,i)=>M(80,390+i*100,'font-size:96px',w,394.75+i*.25)).join(''),'100% 60%'));
// 6:48
swap(407.65,413.65);
scene(407.65,413.65,off,M(110,130,'font-size:84px','Stop seeing AI as',407.9)+R(110,640,'font-size:250px;letter-spacing:-.055em;line-height:1.25','<span style="position:relative">Quick answers<i class="a sk" style="left:-4px;right:-4px;top:54%;height:16px;background:#1F5BFF;transform-origin:0 50%"></i></span>',411.9),{dk:1,org:'50% 50%',z:1.02,tk(t,el){$('.sk',el).style.transform=`scaleX(${io((t-412.75)/.5)})`}});
// 6:58 : hand and notebook left and centre, words right
swap(417.65,421.35);
add(417.65,421.35,foot('write_b',1.1,1.0,scrim('linear-gradient(270deg,rgba(5,8,14,.9) 14%,rgba(5,8,14,.6) 28%,transparent 46%)')+R(110,410,'font-size:120px','Use AI',418.0)+R(110,535,'font-size:120px','to learn',418.35),'0 50%'));
// 7:01
swap(421.35,426.45);
scene(421.35,426.45,CH,C(270,'font-size:190px','Use it to challenge',421.5)+C(470,'font-size:190px','your ideas',422.4)+C(760,`font-size:54px;${DIM}`,'Not only to agree with you',423.3),{org:'50% 50%'});
// 7:12 : in the sky, he looks towards it
swap(432.25,438.35);
add(432.25,438.35,foot('dusk',1.0,1.08,scrim('linear-gradient(180deg,rgba(20,8,34,.55) 0%,transparent 46%)')+M(110,130,'font-size:170px','Don’t stop',433.8)+M(110,310,'font-size:170px','thinking',434.15),'70% 60%'));
// 7:25
swap(445.55,447.95);
scene(445.55,447.95,scrim('#07090D'),M(100,260,'font-size:250px;letter-spacing:-.055em','It’s who knows',445.6)+M(100,530,'font-size:250px;letter-spacing:-.055em','how to use it.',446.4),{z:1.02});
// 7:28
swap(447.95,456.15);
scene(447.95,456.15,scrim('#07090D'),`<div class="a av" style="left:835px;top:190px;width:250px;height:250px;border-radius:50%;background:url(avatar.png) center/cover"></div>`+C(500,'font-size:170px','Not your lecture',448.9,452.3)+C(710,`font-size:58px;${DIM}`,'And not your lecturer',450.5,452.3)+[['Ideas',452.6,453.65],['Technology',453.8,454.85],['The way we think',454.95,0]].map(q=>C(500,'font-size:170px',...q)).join(''),{org:'50% 50%',tk(t,el){$('.av',el).style.transform=`scale(${E(t,448.0,.6)})`}});
