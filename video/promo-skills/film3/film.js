const RED='#E4472F',ORG='#FF7420',YEL='#FFCB2E',BLU='#1F6FF2',INK='#141416';
const logo=(s,c='')=>`<img src="ico/claude-icon.svg" style="width:${s}px;height:${s}px;${c}">`;
const tile=s=>`<div style="width:${s}px;height:${s}px;border-radius:${s*.24}px;background:linear-gradient(160deg,#E58B6C,#D0603D);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 2px 3px rgba(255,255,255,.4),0 ${s*.08}px ${s*.16}px rgba(120,50,25,.28)">${logo(s*.64,'filter:brightness(0) invert(1)')}</div>`;
// hanging tag on two strings ------------------------------------------------
function tag(par,w,h,front,back,col=YEL){const e=el(par,`width:${w}px;height:${h+900}px`,`<div style="position:absolute;left:0;bottom:0;width:${w}px;height:${h}px;background:rgba(40,30,15,.30);filter:blur(22px);transform:translate(50px,46px)"></div><svg width="${w}" height="960" style="position:absolute;top:0;overflow:visible"><path d="M${w/2-9} 0C${w/2-9} 600 ${w/2-16} 800 ${w/2} 956M${w/2+9} 0C${w/2+9} 600 ${w/2+18} 800 ${w/2} 956" stroke="#1b1b1d" stroke-width="6" fill="none"/></svg><div class="tw" style="position:absolute;left:0;bottom:0;width:${w}px;height:${h}px;perspective:1700px"><div class="ti" style="position:absolute;inset:0;transform-style:preserve-3d"><div class="face" style="background:linear-gradient(165deg,${col},${col} 55%,#F5B50C)">${front}<div class="hole"></div></div><div class="face" style="transform:rotateY(180deg);background:linear-gradient(165deg,${col},${col} 55%,#F5B50C)">${back||''}<div class="hole"></div></div></div></div>`);
 e._s=e.children[0];e._i=e.querySelector('.ti');return e}
// drops in on its strings, then a damped pendulum
function hang(e,t,at,x,bottom,flip=0,outAt=1e9){const k=t-at;if(k<0||t>outAt+.4){e.style.visibility='hidden';return}e.style.visibility='visible';const y=bottom-(1-p01(t,at,.5,bk))*1150-p01(t,outAt,.32,inn)*1300;
 const r=17*Math.exp(-2.3*k)*Math.cos(6.4*k)+1.1*Math.sin(t*1.9);e.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%) rotate(${r}deg)`;e.style.transformOrigin='50% 0';e._i.style.transform=`rotateY(${flip}deg) rotateX(${2*Math.sin(t*1.5)}deg)`;e._s.style.transform=`translate(50px,46px) scaleX(${Math.max(.06,Math.abs(Math.cos(flip*Math.PI/180)))})`}
const lines=(a,s,x=52,y=130)=>`<div class="t" style="position:absolute;left:${x}px;top:${y}px;font-size:${s}px;line-height:1.04;font-weight:700">${a.join('<br>')}</div>`;

// ===== W: white studio, 0 to 12 s =====
const W=layer('','studio');
const tagA=tag(W,560,560,`<div style="position:absolute;left:52px;top:112px">${logo(84,'filter:brightness(0)')}</div>`+lines(['Prompt','panjang','yang sama'],100,52,214),`<div class="t" style="position:absolute;width:560px;top:130px;text-align:center;font-size:76px;font-weight:700">Buka</div><div class="t" style="position:absolute;width:560px;top:212px;text-align:center;font-size:150px;font-weight:800">chat</div><div class="t" style="position:absolute;width:560px;top:372px;text-align:center;font-size:106px;font-weight:700">baru lagi</div>`);
const pole=el(W,`width:26px;height:640px;background:linear-gradient(90deg,#ff6a4d,${RED},#b92512);border-radius:8px;box-shadow:12px 20px 30px rgba(120,20,0,.25)`,`<div style="position:absolute;left:-14px;top:-30px;width:54px;height:54px;border-radius:12px;background:${RED};display:flex;align-items:center;justify-content:center">${logo(34,'filter:brightness(0) invert(1)')}</div>`);
const NUM=['1','2','3'].map(n=>el(W,'','<span>'+n+'×</span>','t'));NUM.forEach(e=>e.style.cssText+=`;font-size:560px;font-weight:800;letter-spacing:-.07em;line-height:.8;background:linear-gradient(170deg,#FF8A1F,${RED} 55%,#C4102B);-webkit-background-clip:text;color:transparent;padding:60px`);
const scr=el(W,`font-size:230px;line-height:1.3;color:${INK};padding:0 30px`,'lagi?','sc');
const goo=el(W,'width:1080px;height:1500px;filter:url(#goo)'),half=[0,1].map(i=>el(goo,`font-size:560px;font-weight:800;letter-spacing:-.07em;line-height:.8;color:${RED};padding:60px;clip-path:inset(${i?'50% 0 -10% 0':'-10% 0 50% 0'})`,'3×','t')),sq=[0,1].map(()=>el(goo,`background:${RED}`));
const mA=mascot(W,'n_present',860),mB=mascot(W,'m_warn',800);
const card=el(W,'overflow:hidden','','card');card.innerHTML=`<div class="hd" style="position:absolute;left:44px;top:40px;display:flex;align-items:center;gap:24px"><div class="tl">${tile(250)}</div></div><div class="nm t" style="position:absolute;left:146px;top:62px;font-size:46px">Claude</div>
<div class="chip" style="position:absolute;left:44px;top:158px;width:712px;height:200px;border-radius:34px;background:#F4F2EE"><div class="t" style="position:absolute;left:210px;top:52px;font-size:50px">ringkas-dokumen</div><div style="position:absolute;left:210px;top:112px;font:500 36px IN;color:#77736c">disimpan sekali</div></div>
<div class="ty t" style="position:absolute;left:48px;top:400px;font-size:112px;line-height:1.1">${['ringkas','laporan','ini'].map(x=>`<div style="overflow:hidden;height:130px"><div class="wd">${x}</div></div>`).join('')}</div>
<div class="pl" style="position:absolute;left:52px;bottom:42px;font:400 66px IN;color:#77736c">+</div><div class="sd" style="position:absolute;right:40px;bottom:38px;width:96px;height:96px;border-radius:50%;background:${INK};color:#fff;font:600 54px/92px IN;text-align:center">↑</div>`;
const q=s=>card.querySelector(s),glow=el(W,`border-radius:60px;box-shadow:0 0 0 7px #6FB4FF,0 0 70px 26px rgba(31,111,242,.42),0 0 140px 60px rgba(255,203,46,.30)`);
const behind=document.createElement('div');behind.style.cssText='position:absolute;left:0;top:0;width:1080px;height:1305px;overflow:hidden';W.appendChild(behind);const mC=mascot(behind,'m_thumb',690);
const pou=prop(W);
const pill=el(W,`background:${BLU};overflow:hidden;color:#fff;box-shadow:0 40px 60px rgba(20,60,160,.28)`,`<div class="r1 t" style="position:absolute;width:780px;left:50%;margin-left:-390px;top:44px;text-align:center;font-size:58px">Memakai skill…</div><div class="r2 t" style="position:absolute;width:780px;left:50%;margin-left:-390px;top:44px;text-align:center;font-size:58px"><svg width="58" height="58" viewBox="0 0 24 24" style="vertical-align:-11px;margin-right:18px"><circle cx="12" cy="12" r="12" fill="${YEL}"/><path d="M6.5 12.4l3.8 3.8 7.4-8" fill="none" stroke="#141416" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>Skill dipakai</div><div class="shn" style="position:absolute;top:-40px;width:120px;height:300px;background:rgba(255,255,255,.35);filter:blur(18px);transform:rotate(18deg)"></div>`);
const curA=pointer(W);
cap(0,2.3,80,900,{br:[]});cap(2.4,3.6,80,900);cap(3.7,4.75,80,1130);
cap(5.1,7.3,150,1330,{style:'',br:[4]});cap(7.4,9.2,150,1330,{style:''});cap(9.3,10.27,150,1330,{style:''});cap(10.27,11.7,150,1440,{style:''});

function white(t){
 hang(tagA,t,-.12,540,790,K(t,0,0,2.42,0,lin,2.86,180,io),3.42);
 P(pole,{x:K(t,2.2,1180,2.62,560,inn,2.98,-140,out),y:520,r:K(t,2.2,5,2.98,-4,lin),o:t>2.2&&t<3?1:0});
 // counter: each number is pulled down through the last one
 const T0=[3.42,3.86,4.24];NUM.forEach((e,i)=>{const a=T0[i],b=T0[i+1]??99;P(e,{x:540,y:K(t,a,-420,a+.34,560,out5,b-.02,560,lin,b+.2,1700,inn),sy:1+.7*Math.max(0,1-cl((t-a)/.25))*(t>a?1:0),o:t>=a&&t<Math.min(b+.22,4.92)?1:0})});
 P(scr,{x:600,y:690,r:-7,o:t<4.94?1:0});write(scr,t,4.36,.34);if(t>=4.94)scr.style.visibility='hidden';
 M(mA,t,590,1950,.12,3.3);M(mB,t,720,1985,3.55,4.8);
 // the number splits into two lumps, the lumps become the app tile and the pouch
 const g=t>=4.9&&t<5.62;vis(goo,g);if(g){P(goo,{x:540,y:750});const m=cl((t-4.9)/.5);document.getElementById('gb').setAttribute('stdDeviation',Math.max(.01,58*Math.sin(Math.PI*cl(m*1.05))));
  half.forEach((e,i)=>P(e,{x:540,y:560+(i?1:-1)*K(t,4.9,0,5.15,150,out),r:(i?1:-1)*K(t,4.9,0,5.2,9),o:t<5.2?1:0,s:K(t,4.95,1,5.2,.42)}));
  sq.forEach((e,i)=>{box(e,i?380:250,i?480:250,i?50:60);P(e,{x:540,y:i?930:500,s:K(t,5.02,.2,5.42,1,bk),r:(i?-1:1)*K(t,5.02,24,5.42,0),o:t>5.02?1:0})})}
 // app tile -> card -> pill
 const on=t>=5.42&&t<10.62;vis(card,on);if(on){const a=p01(t,7.36,.42,io),b=p01(t,8.02,.45,io),c=p01(t,10.2,.36,io);const w=L(L(250,800,a),780,c),h=L(L(L(250,330,a),960,b),150,c),r=L(L(60,56,a),46,c);box(card,w,h,r);
  const top=L(L(375,300,a),1230,c);P(card,{x:540,y:top+h/2,r:K(t,7.3,0,7.5,-3,io,7.85,0,out)+K(t,8.55,0,8.66,1.6,io,8.95,0,out),s:K(t,5.42,1.12,5.62,1,out)});
  card.style.background=c>0?BLU:a>0?'#fff':'transparent';card.style.boxShadow=a>0?'':'none';
  const tl=q('.tl');tl.style.transform=`scale(${L(1,.336,a)})`;tl.style.transformOrigin='0 0';q('.hd').style.left=L(0,44,a)+'px';q('.hd').style.top=L(0,40,a)+'px';q('.nm').style.opacity=p01(t,7.6,.2)*(1-c);
  for(const s of['.pl','.sd'])q(s).style.opacity=p01(t,7.66,.2)*(1-cl(c*3));q('.hd').style.opacity=1-cl(c*3);q('.sd').style.transform=`scale(${1-.2*Math.exp(-Math.pow((t-10.06)/.06,2))})`;q('.sd').style.background=t>10.06?BLU:t>9.9?INK:'#CFCBC4';
  q('.chip').style.opacity=p01(t,8.72,.2)*(1-cl(c*3));q('.chip').style.transform=`scaleX(${L(.35,1,p01(t,8.72,.4,out5))})`;q('.chip').style.transformOrigin='0 50%';
  [...q('.ty').querySelectorAll('.wd')].forEach((e,i)=>{const at=[9.3,9.5,9.7][i],p=p01(t,at,.36,out5);e.style.transform=`translateY(${(1-p)*120}%)`;const z=p01(t,at+.16,.35,lin);e.style.color=`rgb(${L(31,20,z)},${L(111,20,z)},${L(242,22,z)})`});q('.ty').style.opacity=1-cl(c*3)}
 const gl=t>8.3&&t<9.3;P(glow,{x:540,y:780,o:gl?K(t,8.3,0,8.5,1,out,8.9,1,lin,9.25,0,lin):0});box(glow,800,960,56);
 // pouch: blank back turns to the branded front, zip closes, dragged in, comes back out, drops behind the bar
 const po=t>=5.4&&t<10.95;vis(pou,po);if(po){let x=540,y=930,s=.68,r=0;
  if(t<6.1)show(pou,'turn0');else if(t<6.86)show(pou,'turn'+Math.round(45*io(cl((t-6.1)/.7))));else if(t<7.3)show(pou,'zip'+Math.round(12*io(cl((t-6.88)/.36))));else sway(pou,t,6);
  s=K(t,5.4,.72,5.62,.68,out,6.1,.68,lin,6.5,.92,io,7.36,.92,lin,7.75,.80,io,8.1,.80,lin,8.62,.27,io,10.16,.27,lin,10.44,.92,out);
  y=K(t,5.4,930,6.1,930,lin,6.5,960,io,7.36,960,lin,7.75,1000,io,8.02,1000,lin,8.62,560,io,10.16,560,lin,10.44,790,out,10.56,770,lin,10.92,1640,inn);
  x=K(t,8.02,540,8.62,245,io,10.16,245,lin,10.44,540,out);r=K(t,8.02,0,8.3,9,io,8.7,-3,io,8.85,0,out)+(t<8?Math.sin(t*2)*1.2:0);
  P(pou,{x,y,s,r,sx:t<5.62?K(t,5.4,1.1,5.62,1,out):1});pou.firstChild.style.clipPath=t>10.5?`inset(0 0 ${Math.max(0,(y+450*s-1305)/s)}px 0)`:'none'}
 // bar with the mascot rising from behind it
 const f=p01(t,11.62,.36,inn),pw=L(780,1500,f),ph=L(150,2600,f);const bo=t>=10.52;vis(pill,bo);if(bo){box(pill,pw,ph,L(46,140,f));P(pill,{x:540,y:L(1305,960,f),sx:1+.05*Math.exp(-Math.max(0,t-10.55)/.1)*Math.cos((t-10.55)*30)});
  const z=p01(t,10.98,.3,io),fd=1-cl((t-11.5)/.12);pill.querySelector('.r1').style.cssText+=`;transform:translateY(${-z*150}px);opacity:${fd}`;pill.querySelector('.r2').style.cssText+=`;transform:translateY(${(1-z)*150}px);opacity:${fd}`;pill.querySelector('.shn').style.left=K(t,10.6,-200,11.4,1000,lin)+'px';pill.querySelector('.shn').style.opacity=fd}
 vis(mC,false);if(t>=10.86)M(mC,t,540,1330,10.86,11.56);
 const cx=K(t,7.5,1200,7.98,600,out,8.02,600,lin,8.62,300,io,9.1,300,lin,9.95,842,io,10.3,842,lin,10.62,1240,inn),cy=K(t,7.5,1330,7.98,1010,out,8.02,1010,lin,8.62,590,io,9.1,590,lin,9.95,1176,io,10.3,1176,lin,10.62,1400,inn);point(curA,t,cx,cy,[7.98,8.66,10.06],t>7.5&&t<10.65?1:0)}

// ===== E: blue, 11.95 to 15 =====
const EB=layer(`background:${BLU}`),ec=document.createElement('canvas');ec.width=1080;ec.height=1920;ec.style.cssText='position:absolute;left:0;top:0';EB.appendChild(ec);const ex=ec.getContext('2d');
const coin=prop(EB),orb=el(EB,'width:330px;height:330px;border-radius:50%;background:radial-gradient(circle at 40% 25%,#8FE3FF,#2E8CFF 50%,#0B3FD6)');
const hem=el(EB,'font-size:176px;color:#fff',letters('Hemat?'),'t');
cap(12.0,13.0,150,1330,{style:'',color:'#fff'});cap(13.1,15.0,150,1330,{style:'',color:'#fff'});
// halftone question mark made of tokens; the coin is its dot
const DOT=(()=>{const c=document.createElement('canvas');c.width=60;c.height=76;const x=c.getContext('2d');let a=[];x.font='800 92px Arial';x.textAlign='center';x.fillText('?',30,70);const d=x.getImageData(0,0,60,76).data;for(let j=0;j<76;j+=2)for(let i=0;i<60;i+=2){const h=d[(j*60+i)*4+3]/255;if(h>.35&&j<53)a.push([i,j,h])}return a})();
const R1=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function blue(t){const c=ex;c.clearRect(0,0,1080,1920);let g=c.createLinearGradient(0,0,900,1920);g.addColorStop(0,'#3E9BFF');g.addColorStop(.5,'#1F6FF2');g.addColorStop(1,'#0B34C4');c.globalAlpha=p01(t,12.1,.5,lin);c.fillStyle=g;c.fillRect(0,0,1080,1920);
 // light arcs
 c.lineWidth=5;for(let i=0;i<3;i++){c.strokeStyle='rgba(160,225,255,.55)';c.shadowColor='#7fd4ff';c.shadowBlur=26;c.beginPath();c.arc(1250-i*60+Math.sin(t*.6+i)*50,2150+i*70,900+i*240,3.3,4.7);c.stroke()}c.shadowBlur=0;c.globalAlpha=1;
 for(let i=0;i<4;i++){const k=(t-12.45)/1.5-i*.16;if(k>0&&k<1){c.globalAlpha=(1-k)*.8;c.strokeStyle='#9be7ff';c.lineWidth=10*(1-k)+2;c.beginPath();c.arc(540,700,190+k*720,0,7);c.stroke()}}c.globalAlpha=1;
 P(orb,{y:K(t,11.95,1100,12.2,700,out),s:K(t,11.95,.2,12.2,1,out),o:K(t,12.14,1,12.26,0,lin)*(t>11.95?1:0)});
 show(coin,'coin'+Math.floor((((t-12.1)*1.05*45*Math.exp(-Math.max(0,t-13)*.0)%45)+45)%45));
 const sp=t>13.15?0:1;if(!sp)show(coin,'coin'+((Math.round(Math.sin(t*2)*2)+45)%45));
 const f=p01(t,14.66,.2,inn);P(coin,{x:540,y:K(t,12.14,700,13.0,700,lin,13.4,905,io,14.66,905,lin,14.86,905,lin,15.0,905),s:K(t,12.14,.55,12.4,.86,out,13.0,.86,lin,13.4,.27,io),o:t>12.14&&t<14.86?1:0,sx:1+f*9,sy:1-f*.93});
 // tokens burst from the coin and settle into the mark
 if(t>12.95&&t<14.9){DOT.forEach(([i,j,h],n)=>{const X=540+(i-30)*13.2,Y=300+(j-6)*13.2-30,a=R1(n)*6.28,D=300+R1(n+9)*760,q1=out(cl((t-12.95)/.34)),q2=io(cl((t-13.2-R1(n+3)*.22)/.5));const bx=540+Math.cos(a)*D*q1,by=700+Math.sin(a)*D*q1*1.2,x=L(bx,X,q2),y=L(by,Y,q2)+Math.sin(t*3+i*.2)*2;const e=p01(t,14.6+R1(n)*.08,.22,inn);const st_=1+3.6*Math.sin(Math.PI*q2)+(1-q2)*1.6*(1-q1)*3;
   c.fillStyle=n%7==0?YEL:'#fff';c.save();c.translate(L(x,540,e),L(y,905,e));c.rotate(Math.atan2(Y-by,X-bx));c.beginPath();const z=(4+7.4*h)*(1-e*.7);c.ellipse(0,0,z*st_,z,0,0,7);c.fill();c.restore()})}
 P(hem,{x:540,y:1160});warp(hem,t,13.72,14.62)}

// ===== F: dark, 14.8 to 17.4 =====
const FB=layer('background:radial-gradient(900px 900px at 50% 34%,#2A2A33,transparent 70%),#0D0D10;color:#fff');
const fEdge=layer(`background:linear-gradient(transparent,rgba(255,90,40,.55) 40%,#FFD9A8 50%,rgba(255,60,20,.6) 58%,transparent)`),bar=[0,1].map(()=>el(FB,`background:linear-gradient(90deg,#FF5A36,${RED});border-radius:10px`));
const ng=[0,1,2].map(i=>el(FB,`font-size:212px;color:${['#fff',RED,'#39A0FF'][i]};${i?'mix-blend-mode:screen':''};padding:0 20px 34px`,'nggak','t')),sel=el(FB,`font-size:212px;color:${INK};background:${ORG};padding:6px 34px 44px;border-radius:18px`,'selalu.','t');
cap(15.0,16.0,110,1130,{style:'pill inv'});
function dark(t){const y=K(t,14.8,-60,15.16,1920,io);FB.style.clipPath=t<15.16?`inset(0 0 ${1920-y}px 0)`:'none';fEdge.style.clipPath='none';fEdge.style.height='260px';fEdge.style.top=(y-130)+'px';vis(fEdge,t<15.18);
 bar.forEach((e,i)=>{const at=[16.1,16.36][i],p=p01(t,at,.2,inn),a=p01(t,15.16+i*.12,.34,out5),w=[640,730][i];box(e,w,190);P(e,{a:[0,50],x:110+p*w,y:[640,880][i],sx:a*(1-p)+.0001,o:a>0&&p<1?1:0})});
 const k=t-16.12,j=k<.3?1-k/.3:Math.max(0,.5-Math.abs(t-16.95)*9);ng.forEach((e,i)=>{P(e,{a:[0,50],x:90+(i==1?-1:i==2?1:0)*j*46+(i?0:Math.sin(t*90)*j*10),y:655,o:k<0?0:i?j*.9:1});e.style.clipPath=k<.24&&k>=0?`polygon(0 0,100% 0,100% ${20+20*R1(Math.floor(t*30)+i)}%,${90}% 45%,100% 55%,100% ${80+20*R1(Math.floor(t*30)+i+4)}%,0 100%)`:'none'});
 const p=p01(t,16.38,.34,bk);P(sel,{a:[0,50],x:110,y:925,o:t>16.38?1:0,sx:L(.3,1,p),r:L(-5,-2,p)});
 // punch in on the answer, then leave upwards
 const z=1+.05*Math.exp(-Math.max(0,t-16.4)/.09)*(t>16.4?1:0);FB.style.transform=`scale(${z}) translateY(${-p01(t,17.18,.5,io)*300}px)`}

// ===== G: the new video, light panel rises, 17.2 to 21 =====
const GB=layer('background:radial-gradient(1000px 900px at 60% 30%,#fff,transparent 75%),linear-gradient(200deg,#EAF3FF,#A9CDFB)'),gEdge=layer('height:200px;background:linear-gradient(transparent,rgba(255,70,30,.85) 48%,#FF5A36 55%,transparent)');
const vt=el(GB,`font-size:168px;color:${INK}`,letters('Video baru'),'t'),pls=[...Array(9)].map((_,i)=>el(GB,'width:760px;height:428px;border-radius:30px;overflow:hidden;box-shadow:0 34px 60px rgba(20,40,90,.28)','<img src="assets/thumb.jpg" style="width:100%;height:100%;object-fit:cover">'));
const strip=layer(''),stripR=el(strip,`width:90px;height:2100px;background:linear-gradient(90deg,#ff7a4d,${RED})`);
const G2=layer('background:radial-gradient(1000px 900px at 50% 42%,#fff,transparent 74%),linear-gradient(#F4F1EC,#E6E1D9)');
const ts=el(G2,'font-size:150px',letters('Tugas sama'),'t'),mG=mascot(G2,'n_shrug',860),miniTag=el(G2,'width:300px;height:330px;color:#141416;filter:drop-shadow(0 26px 22px rgba(60,40,8,.26))',`<div class="face" style="background:linear-gradient(165deg,${YEL},#F5B50C)">${lines(['Prompt'],70,34,196)}<div style="position:absolute;left:36px;top:112px">${logo(62,'filter:brightness(0)')}</div><div class="hole" style="top:20px"></div></div>`),pg=prop(G2);
const thr=el(G2,'width:1080px;height:600px','<svg width="1080" height="600" style="overflow:visible"><path id="th" d="M172 470C172 130 380 118 545 118S918 130 918 470" fill="none" stroke="'+RED+'" stroke-width="9" stroke-dasharray="26 18" stroke-linecap="round"/></svg>');
cap(17.4,18.16,130,1290,{});cap(18.4,19.95,80,330,{style:'pill',br:[3]});cap(20.0,20.95,196,560,{style:'pill'});
function light(t){const y=K(t,17.2,1990,17.66,0,io);const on=t<19.2;vis(GB,on);vis(gEdge,t<17.68);
 if(on){GB.style.clipPath=y>0?`inset(${y}px 0 0 0)`:'none';gEdge.style.top=(y-110)+'px';
  P(vt,{x:540,y:430});warp(vt,t,17.5,18.02);
  // one card pulls back into a wall of cards
  const z=p01(t,18.16,.5,io);pls.forEach((e,i)=>{const c=i%3-1,r=Math.floor(i/3)-1,mid=i==4;P(e,{x:540+c*820*L(1,.46,z),y:L(880,900,z)+r*490*L(1,.5,z)+c*z*26,s:L(1,.44,z)*(mid?K(t,17.5,.5,17.85,1,bk):1),o:mid?(t>17.5?1:0):z>0?1:0,r:mid?K(t,17.5,-9,17.85,0,out):0})})}
 const s=K(t,18.52,-120,18.94,1200,io);vis(strip,t>18.5&&t<18.96);P(stripR,{x:s,y:960,r:3});
 vis(G2,t>=18.52);G2.style.clipPath=t<18.94?`polygon(0 0,${s+45}px 0,${s-45}px 100%,0 100%)`:'none';
 M(mG,t,540,1950,18.62);const a=p01(t,18.92,.42,bk),b=p01(t,19.34,.42,bk),h=Math.sin(t*3)*7;
 P(miniTag,{s:.88,x:172,y:L(300,1510,a)+h*.4,r:L(-50,-7,a)+Math.sin(t*2)*2,o:t>18.92?1:0});sway(pg,t,14);P(pg,{x:918,y:L(300,1505,b)-h*.4,s:.40,r:L(50,5,b),o:t>19.34?1:0});
 P(ts,{x:540,y:420});warp(ts,t,20.08);P(thr,{y:1150,o:t>20.1?1:0});const th=document.getElementById('th');th.style.clipPath='none';thr.style.clipPath=`inset(0 ${100-100*p01(t,20.2,.55,io)}% 0 0)`;th.setAttribute('stroke-dashoffset',-t*30)}

// ===== H: what is inside, red, 20.95 to 25.2 =====
const HB=layer(`background:radial-gradient(1000px 900px at 70% 55%,#FF8A3D,transparent 72%),linear-gradient(160deg,#F2512F,#CE2E17);color:#fff`),strip2=layer('box-shadow:none'),s2=el(strip2,'width:90px;height:2100px;background:linear-gradient(90deg,#fff,#FFE3D6)');
const ti=el(HB,'font-size:168px;line-height:1','<div>'+letters('Isi')+'</div><div>'+letters('videonya')+'</div>','t');
const NT=['Hitung token','Dapetin skill','Bikin sendiri'],nts=NT.map(x=>el(HB,`width:520px;height:142px;border-radius:14px;background:#fff;color:${INK};box-shadow:0 26px 40px rgba(90,15,0,.30)`,`<div class="t" style="position:absolute;left:34px;top:44px;font-size:56px">${x}</div><svg class="ck" width="72" height="72" viewBox="0 0 24 24" style="position:absolute;right:26px;top:35px"><circle cx="12" cy="12" r="12" fill="${YEL}"/><path d="M6.5 12.4l3.8 3.8 7.4-8" fill="none" stroke="#141416" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`));
const mH=mascot(HB,'n_idea',880);
cap(21.1,22.3,80,1330,{style:'pill inv'});cap(22.4,23.27,80,1330,{style:'pill inv'});cap(23.27,24.9,80,1330,{style:'pill inv',br:[2]});
function red(t){const s=K(t,20.80,1200,21.16,-140,io);vis(strip2,t<21.18);P(s2,{x:s,y:960,r:-3});HB.style.clipPath=t<21.16?`polygon(${s+45}px 0,100% 0,100% 100%,${s-45}px 100%)`:'none';
 P(ti,{a:[0,50],x:74,y:460});[...ti.children].forEach((l,i)=>warp(l,t,21.2+i*.12));
 nts.forEach((e,i)=>{const at=[21.36,22.6,23.44][i],p=p01(t,at,.42,bk);P(e,{x:L([1400,-500,1400][i],340,p),y:L([500,1500,1700][i],[735,905,1075][i],p),r:L([50,-60,45][i],[-2,1.6,-1.2][i],p)+Math.sin(t*2+i)*.4,o:t>at?1:0});e.querySelector('.ck').style.transform=`scale(${p01(t,[21.75,23.0,23.95][i],.35,bk)})`});
 M(mH,t,835,1950,21.12)}

// ===== I: when to use which, navy, 24.95 to 29.4 =====
const IB=layer('background:radial-gradient(1100px 700px at 50% 0,#22409A,transparent 72%),radial-gradient(900px 700px at 50% 100%,#152A6B,transparent 70%),#070B1C;color:#fff');
const rim=el(IB,'border-radius:66px;overflow:hidden;box-shadow:0 0 90px rgba(50,120,255,.35)','<div style="position:absolute;left:50%;top:50%;width:1500px;height:1500px;margin:-750px"></div>'),ic=el(IB,'width:800px;height:850px;border-radius:60px;background:linear-gradient(#15161D,#0C0D13)',`<div style="position:absolute;left:46px;top:42px;display:flex;gap:22px;align-items:center">${tile(80)}<span class="t" style="font-size:46px">Claude</span></div><div class="big t" style="position:absolute;left:46px;top:168px;font-size:112px;line-height:1.28"></div><div style="position:absolute;left:46px;bottom:44px;width:708px;height:148px;border-radius:44px;background:#24262F"><div class="kn" style="position:absolute;left:10px;top:10px;width:344px;height:128px;border-radius:36px"></div><div class="t ta" style="position:absolute;left:10px;width:344px;top:46px;text-align:center;font-size:58px">Prompt</div><div class="t tb" style="position:absolute;right:10px;width:344px;top:46px;text-align:center;font-size:58px">Skill</div></div>`);
const tI=el(IB,'width:300px;height:330px;color:#141416;filter:drop-shadow(0 26px 30px rgba(0,0,0,.5))',miniTag.innerHTML),pI=prop(IB),curI=pointer(IB);
cap(25.2,26.1,150,1290,{style:'',color:'#fff'});cap(26.2,27.65,150,1290,{style:'',color:'#fff'});cap(27.7,29.3,150,1290,{style:'',color:'#fff'});
function navy(t){const r=K(t,24.86,0,25.3,1900,inn);IB.style.clipPath=t<25.3?`circle(${r}px at 538px 1075px)`:'none';
 const a=p01(t,25.02,.5,out5),tl=(1-a)*30;const w=L(260,812,a),h=L(260,862,a);box(rim,w,h,66);P(rim,{x:540,y:755,r:(1-a)*-8});rim.children[0].style.background=`conic-gradient(from ${t*150}deg,#1b2a57 0 60%,#4d9bff 76%,#fff 84%,#4d9bff 90%,#1b2a57)`;P(ic,{x:540,y:755,s:L(.32,1,a),r:(1-a)*-8});
 const b=ic.querySelector('.big'),A='Tugas sekali',B='Tugas berulang',one=t<27.72,s=one?A:B,at=one?26.2:27.78,n=cl(Math.floor((t-at)*26),0,s.length),x=s.slice(0,n),i=x.indexOf(' ');
 b.innerHTML=t<25.5?'':(i<0?x:x.slice(0,i)+`<br><span style="background:${one?YEL:ORG};color:${INK};border-radius:16px;padding:0 18px 10px;margin-left:-4px;${n<=i+1?'opacity:0':''}">${x.slice(i+1)||'.'}</span>`)+(n<s.length||t%.8<.4?'<b style="display:inline-block;width:6px;height:100px;background:#5fa8ff;margin-left:8px;vertical-align:-14px"></b>':'');
 const k=p01(t,28.34,.3,io),kn=ic.querySelector('.kn');kn.style.transform=`translateX(${k*344}px)`;kn.style.background=k>.5?ORG:YEL;kn.style.opacity=p01(t,26.72,.15);ic.querySelector('.ta').style.color=t>26.72&&k<.5?INK:'#fff';ic.querySelector('.tb').style.color=k>.5?INK:'#fff';
 const c=p01(t,26.78,.42,bk),d=p01(t,27.72,.26,inn);P(tI,{x:740,y:L(1500,845,c)-d*900,r:L(40,8,c)+Math.sin(t*2)*2,s:.86,o:t>26.78&&d<1?1:0});
 const e=p01(t,28.36,.45,bk),z=p01(t,29.02,.42,inn);show(pI,t<28.9?'turn'+Math.round(22+23*io(cl((t-28.36)/.42))):'sway12');P(pI,{x:L(740,540,z),y:L(L(1500,835,e),760,z),s:L(.42,8.5,z),r:L(-40,6,e)*(1-z),o:t>28.36?1:0});
 point(curI,t,K(t,26.2,1220,26.68,340,out,27.7,340,lin,28.3,770,io,28.6,770,lin,29,1300,inn),K(t,26.2,1400,26.68,1130,out,28.3,1130,lin,29,1500,inn),[26.72,28.32],t>26.2&&t<29?1:0)}

// ===== J: end, 29.4 to 35 =====
const OB=layer(`background:${ORG}`),JB=layer('','studio');
const tagJ=tag(JB,880,600,`<div style="position:absolute;left:30px;top:96px;width:820px;height:462px;border-radius:20px;overflow:hidden"><img src="assets/thumb.jpg" style="width:100%;height:100%;object-fit:cover"></div>`,'');tagJ.querySelectorAll('.face').forEach(e=>e.style.clipPath='polygon(9% 0,91% 0,100% 13%,100% 100%,0 100%,0 13%)');
const yt=el(JB,'display:flex;align-items:center;gap:24px','<img src="ico/youtube-icon.svg" style="width:104px"><span class="t" style="font-size:68px">'+letters('NotYourLecture')+'</span>');
const mJ=mascot(JB,'n_wink',800),lb=el(JB,`width:430px;height:132px;border-radius:44px;background:${BLU};color:#fff;font-size:58px;line-height:126px;text-align:center;box-shadow:0 30px 44px rgba(20,60,160,.3)`,'Link di bio','t'),curJ=pointer(JB);
cap(29.6,31.2,80,1090,{});cap(31.2,32.0,80,1090,{});cap(32.0,35.1,80,1090,{});
function end(t){vis(OB,t>=29.4&&t<30);const r=K(t,29.44,0,29.86,1500,io);JB.style.clipPath=t<29.86?`circle(${r}px at 540px 760px)`:'none';
 hang(tagJ,t,29.56,540,860);M(mJ,t,790,1950,29.9);P(yt,{a:[0,50],x:80,y:970});yt.children[0].style.transform=`scale(${p01(t,30.86,.4,bk)})`;warp(yt.children[1],t,31.26);
 const c=[32.62,33.7];let k=1;for(const a of c)k-=.08*Math.exp(-Math.pow((t-a)/.07,2));P(lb,{a:[0,50],x:80,y:1290,s:p01(t,32.12,.42,bk)*k});
 point(curJ,t,K(t,32.1,1200,32.56,400,out),K(t,32.1,1500,32.56,1320,out)+Math.sin(t*2)*3,c,t>32.1?1:0)}

const wm=document.createElement('div');wm.id='wm';wm.textContent='@researchq.id';st.appendChild(wm);wm.style.zIndex=60;
const SEG=[[W,white,0,12.0],[EB,blue,11.94,15.2],[FB,dark,14.8,17.7],[GB,light,17.2,21.32],[HB,red,20.80,25.32],[IB,navy,24.86,29.45],[JB,end,29.4,99]];
const EXTRA={dark:[fEdge],light:[gEdge,strip,G2],red:[strip2],end:[OB]};
window.TOTAL=35;window.render=t=>{for(const[e,f,a,b]of SEG){const on=t>=a&&t<b;vis(e,on);(EXTRA[f.name]||[]).forEach(x=>vis(x,on));if(on)f(t)}caps(t);
 const lt=(t>11.8&&t<17.45)||(t>21.1&&t<29.62);wm.style.color=lt?'#fff':INK;const pos=t<12?[80,200]:t<17.4?[800,200]:t<21?[80,200]:t<25.1?[800,200]:t<29.6?[440,200]:[80,190];wm.style.left=pos[0]+'px';wm.style.top=pos[1]+'px'};
