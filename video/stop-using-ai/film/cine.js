// Seven Cinetic type moves (cinetic-studio, MIT), fitted to this film's look: Inter 600, tight tracking, NYL palette.
// All times are on the old VO clock (vo_edit.wav); warp.js moves the whole film onto the new VO.
const Kc=document.createElement('canvas').getContext('2d'),KL=-.04;
const kw=(s,sz,wt=600)=>{Kc.font=`${wt} ${sz}px IN`;return Kc.measureText(s).width+KL*sz*s.length};
const kx=x=>x<=0?0:x>=1?1:1-Math.pow(2,-10*x),ki=x=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2};
const kmix=(a,b,p)=>{const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),A=h(a),B=h(b);return 'rgb('+A.map((v,i)=>Math.round(mix(v,B[i],cl(p)))).join(',')+')'};
const kt=(s,x,y,sz,c,st='',wt=600)=>`<div class="a" style="left:${x}px;top:${y}px;font-size:${sz}px;font-weight:${wt};letter-spacing:${KL}em;line-height:1.25;white-space:pre;color:${c};${st}">${s}</div>`;
const klay=(ws,sz,cx)=>{const sp=kw(' ',sz)-KL*sz;const tot=ws.reduce((a,w)=>a+w,0)+sp*(ws.length-1);let x=cx-tot/2;return ws.map(w=>{const r=x;x+=w+sp;return r})};
const kmask=(x,y,sz,inner)=>`<div class="a" style="left:${x}px;top:${y}px;width:1px;height:${1.25*sz}px;overflow:visible;clip-path:inset(0 -2000px 0 -2000px)">${inner}</div>`;
const kscene=(t0,t1,bg,draw,dk=0)=>redo(t0,t1,{dk,html:`<div class="a" style="inset:0;background:${bg}"></div><div class="a cam kz" style="inset:0;transform-origin:50% 50%"></div>`,
 tick(t,el){const z=$('.kz',el);z.innerHTML=draw(t);z.style.transform=`scale(${1+.025*cl((t-t0)/(t1-t0))})`}});
const kcap=(s,t,at,c,y=300)=>{const r=kx((t-at)/.45);return kmask(0,y,56,kt(s,0,(1-r)*70,56,c,'width:1920px;text-align:center',500))};

// 1. GatherLine, 3:09 "three important shifts": the words come up where they are said, scattered, then gather into one line
kscene(189.3,192.6,'#0C1420',t=>{const sz=170,w=['Three','important','shifts'],at=[190.12,190.36,190.86],ws=w.map(s=>kw(s,sz)),xs=klay(ws,sz,960),y=540-.625*sz;
 const st=[[180,170],[900,700],[1240,260]],dr=[[22,8],[-16,-10],[-20,12]],g=ki((t-191.0)/.55);let o='';
 w.forEach((s,i)=>{const a=kx((t-at[i]+.08)/.35);if(a<=0)return;const sx=st[i][0]+dr[i][0]*(t-189.3),sy=st[i][1]+dr[i][1]*(t-189.3);
  o+=kt(s,mix(sx,xs[i],g),mix(sy,y,g),sz,kmix('#7D8794','#ECE9E2',g),`opacity:${a};filter:blur(${(1-a)*14}px)`)});return o});

// 2. RiseLine with a swap, 3:12 "from answer seeker to question asker"
kscene(192.6,196.75,'#F5F2EC',t=>{const sz=164,ink='#14181F',gr='#A3A09A',w=['From','answer seeker'],nw='question asker',at=[193.45,193.6];
 const sp=ki((t-194.8)/.42),d=ki((t-194.95)/.4),ws=[kw('From',sz),mix(kw(w[1],sz),kw(nw,sz),sp)],xs=klay(ws,sz,960),y=540-.625*sz,h=1.25*sz;
 let o=kcap('First',t,192.75,'#6B6862',300);
 o+=kmask(xs[0],y,sz,kt('From',0,(1-kx((t-at[0])/.5))*h,sz,kmix(ink,gr,d)));
 o+=kmask(xs[1],y,sz,kt(w[1],0,(1-kx((t-at[1])/.5))*h-sp*h,sz,ink)+kt(nw,0,(1-sp)*h,sz,ink));return o},1);

// 3. LetterRewrite, 3:47 "from doing everything to delegating intelligently": the letters are rewritten in place
kscene(227.0,231.85,'#C96442',t=>{const sz=120,ink='#FFF8F2',a='From ',o1='doing everything',o2='delegating intelligently',h=1.25*sz,y=540-.625*sz;
 const lw=s=>[...s].map((c,i)=>kw(s.slice(0,i+1),sz)-kw(s.slice(0,i),sz)),w1=lw(o1),w2=lw(o2),t0=229.0,g=1/30*1.6,t1=t0+g*(o1.length-1)+.12;
 const p1=w1.map((_,i)=>1-cl((t-(t0+g*(o1.length-1-i)))/(5/30))),p2=w2.map((_,j)=>kx((t-(t1+g*.9*j))/(7/30)));
 const ent=kx((t-228.15)/.5),aw=kw(a,sz)-KL*sz,v1=w1.reduce((s,w,i)=>s+w*p1[i],0),v2=w2.reduce((s,w,j)=>s+w*cl(p2[j]*1.6),0),x0=960-(aw+v1+v2)/2;
 let o=kcap('Second',t,227.15,'rgba(255,248,242,.75)',300)+`<div class="a" style="left:0;top:${y}px;width:1920px;height:${h}px;clip-path:inset(0)">`+kt(a,x0,(1-ent)*h,sz,ink);let x=x0+aw;
 [...o1].forEach((c,i)=>{if(p1[i]>0)o+=kt(c,x,(1-kx((t-228.4)/.5))*h+(1-p1[i])*.45*sz,sz,ink,`opacity:${p1[i]}`);x+=w1[i]*p1[i]});
 [...o2].forEach((c,j)=>{if(p2[j]>0)o+=kt(c,x,(1-p2[j])*h,sz,ink);x+=w2[j]*cl(p2[j]*1.6)});return o+'</div>'});

// 4. MarkPhrase, 4:31 "from passive user to critical thinker": a highlight sweeps behind the second half
kscene(271.55,277.85,'#0C1420',t=>{const sz=150,ink='#ECE9E2',bg='#0C1420',L1='From passive user',L2='to critical thinker',h=1.25*sz,y1=540-1.25*sz-10,y2=550;
 const w1=kw(L1,sz),w2=kw(L2,sz),x1=960-w1/2,x2=960-w2/2,r1=kx((t-272.45)/.5),r2=kx((t-273.45)/.5),dim=ki((t-274.2)/.4);
 let o=kcap('Third',t,271.6,'#8A93A3',150);
 o+=kmask(x1,y1,sz,kt(L1,0,(1-r1)*h,sz,kmix(ink,'#5F6878',dim)));
 const cx=x2+kw('to ',sz)-KL*sz,cw=kw('critical thinker',sz),pad=.07*sz,hp=ki((t-273.95)/.4),hx=cx-pad,hw=(cw+2*pad)*hp,B=y2+.99*sz;
 o+=`<div class="a" style="left:${hx}px;top:${B-.9*sz}px;width:${hw}px;height:${1.12*sz}px;background:${ink}"></div>`;
 o+=kmask(x2,y2,sz,kt(L2,0,(1-r2)*h,sz,ink)+kt(L2,0,(1-r2)*h,sz,bg,`clip-path:inset(0 ${Math.max(0,w2-(hx+hw-x2))}px 0 ${Math.max(0,hx-x2)}px)`));return o});

// 5. BlurSweep, 6:40 "Technology creates possibilities.": the line comes into focus from left to right
kscene(400.55,403.4,'#050505',t=>{const sz=132,s='Technology creates possibilities.',n=s.length,y=540-.625*sz,x0=960-kw(s,sz)/2,f=-6+ki((t-400.6)/1.6)*(n+12);let o='';
 [...s].forEach((c,i)=>{const k=cl((i-f)/6);if(c!=' ')o+=kt(c,x0+kw(s.slice(0,i),sz),y,sz,'#ECE9E2',`filter:blur(${16*k}px);opacity:${1-.85*k}`,550)});return o});
add(403.4,407.65,foot('solder',1.0,1.16,doc('What you do with it',403.6)));

// 6. WeightLine, 7:25 "It's who knows how to use it.": each word lands with weight as it is said, "knows" gets a block
kscene(445.55,447.95,'#07090D',t=>{const sz=122,ink='#ECE9E2',w=['It’s','who','knows','how','to','use','it.'],at=[445.62,445.93,446.23,446.46,446.79,446.96,447.17];
 const ws=w.map(s=>kw(s,sz)),xs=klay(ws,sz,960),sp=kw(' ',sz)-KL*sz,part=k=>ws.slice(0,k).reduce((a,b)=>a+b,0)+sp*(k-1),tot=part(7),off=k=>(tot-part(k))/2,y=540-.625*sz;
 let sh=off(1);for(let k=2;k<=7;k++)if(t>=at[k-1])sh=mix(off(k-1),off(k),kx((t-at[k-1])/.3));let o='';
 w.forEach((s,i)=>{if(t<at[i])return;const k=cl((t-at[i])/(8/30)),sc=1+((i?1.18:1.6)-1)*Math.pow(1-k,3),c=kmix('#7D8794',ink,(t-at[i]-.13)/.33),x=xs[i]+sh,st=`transform-origin:0 75%;transform:scale(${sc});filter:blur(${16*(1-k)}px)`;
  if(i==2){const b=ki((t-446.6)/.27),bx=x-.14*sz,bw=(ws[i]+.28*sz)*b,B=y+.99*sz;
   o+=`<div class="a" style="left:${bx}px;top:${B-.88*sz}px;width:${bw}px;height:${1.14*sz}px;background:${ink}"></div>`+kt(s,x,y,sz,c,st)+kt(s,x,y,sz,'#07090D',`clip-path:inset(0 ${Math.max(0,ws[i]-(bx+bw-x))}px 0 0)`)}
  else o+=kt(s,x,y,sz,c,st)});return o});

// 7. NumberRoll, 1:44 Indonesia "95%, up from 53%": the digits roll like a counter instead of changing text
{const s=S.find(s=>Math.abs(s.t0-99.35)<.01),tk=s.tick;
 const col=p=>`<span style="display:inline-block;height:1.02em;overflow:hidden;vertical-align:top"><span style="display:block;line-height:1.02em;transform:translateY(${-p*1.02}em)">${[0,1,2,3,4,5,6,7,8,9,0].join('<br>')}</span></span>`;
 s.tick=function(t,el){tk.call(this,t,el);const v=mix(53,95,E(t,104.35,1.0)),u=v%10,tn=Math.floor(v/10)%10+Math.max(0,u-9);$('.n',el).innerHTML=col(tn)+col(u)}}
