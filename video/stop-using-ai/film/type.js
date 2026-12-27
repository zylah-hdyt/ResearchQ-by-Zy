// Dynamic typography, 4:00 to the end. Each scene places its own text from the subject and the empty space; no shared title template.
const C=(y,css,txt,m,x=0)=>M(0,y,'width:1920px;text-align:center;'+css,txt,m,x),R=(r,y,css,txt,m,x=0)=>M(0,y,`width:${1920-r}px;text-align:right;`+css,txt,m,x);
// ex 1, 5:52 : he sits left, so the words sit right, level with the chair
swap(352.3,357.8);
add(352.3,357.8,foot('thinker',1.0,1.07,`<div class="a" style="inset:0;background:radial-gradient(1000px 520px at 88% 84%,rgba(5,8,14,.72),transparent 74%)"></div>`+R(120,742,'font-size:42px;font-weight:500;letter-spacing:-.02em;color:rgba(236,233,226,.86)','Critical thinking is',354.6)+R(120,800,'font-size:96px','still necessary',355.5),'20% 55%'));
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
{const n=N.rocket;add(413.65,417.65,{html:`<svg width="0" height="0" style="position:absolute"><filter id="fg" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 7 0 -4 0 -.95"/></filter></svg><div class="a cam" style="inset:0;transform-origin:50% 60%"><img class="im v"><div class="a" style="inset:0;background:rgba(10,30,70,.2)"></div>`+C(150,'font-size:440px;line-height:1.16;letter-spacing:-.05em','Expand',415.0)+`<div class="a" style="inset:0;-webkit-mask-image:linear-gradient(90deg,transparent 45.5%,#000 47.5%,#000 53.5%,transparent 55.5%)"><img class="im v" style="filter:url(#fg)"></div></div>`,
 async tick(t,el,s){masks(el,t);const i=cl(Math.floor((t-s.t0)*30),0,n-1)+1,u=`../footage/rocket/${pad(i)}.jpg`;for(const m of el.querySelectorAll('.v'))if(m.dataset.u!=u){m.dataset.u=u;m.src=u;await m.decode()}$('.cam',el).style.transform=`scale(${mix(1.0,1.06,(t-s.t0)/4)})`}})}
