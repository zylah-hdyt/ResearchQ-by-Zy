// Cinetic-style text demo, 15 s, 1920x1080. Deterministic: R(t) draws the frame at time t (s).
const W=1920,H=1080,F=30,cl=x=>Math.max(0,Math.min(1,x)),ex=x=>x<=0?0:x>=1?1:1-Math.pow(2,-10*x),
io=x=>{x=cl(x);return x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2},L=(a,b,p)=>a+(b-a)*p,fr=n=>n/F;
const cv=document.createElement('canvas').getContext('2d');
const m=(s,sz,wt)=>{cv.font=`${wt} ${sz}px I`;return cv.measureText(s).width*(1-0.02*0)+0};
const tx=(s,x,y,sz,wt,c,st='')=>`<div class="t" style="left:${x}px;top:${y}px;font-size:${sz}px;font-weight:${wt};color:${c};${st}">${s}</div>`;
const mix=(a,b,p)=>{const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));const A=h(a),B=h(b);return 'rgb('+A.map((v,i)=>Math.round(L(v,B[i],p))).join(',')+')'};
// letter-spacing -0.02em is applied in CSS, so widths use the same tracking
const mw=(s,sz,wt)=>m(s,sz,wt)-0.02*sz*s.length;
function lay(ws,sz,wt,cx,gap){const sp=mw(' ',sz,wt)+0.02*sz;const tot=ws.reduce((a,w)=>a+w,0)+sp*(ws.length-1);let x=cx-tot/2;return ws.map(w=>{const r=x;x+=w+sp;return r})}
const lbl=(n,name,d,c)=>tx(`${n}   ${name}   ·   ${d}`,90,H-110,26,500,c,'letter-spacing:0;opacity:.55');
const yTop=sz=>H/2-0.625*sz, base=sz=>yTop(sz)+0.99*sz;

const S=[
{d:2.2,bg:'#0B0D10',f(t){ // 01 RiseLine + swap
 const sz=130,wt=550,ink='#F5F5F7',gr='#6E737C',w=['Most','people','ask','AI'],nw='copy';
 const sp=cl((t-1.2)/fr(12)),ps=io(sp),dim=io((t-1.3)/fr(12));
 const ws=w.map((x,i)=>i==2?L(mw('ask',sz,wt),mw(nw,sz,wt),ps):mw(x,sz,wt)),xs=lay(ws,sz,wt,W/2),y=yTop(sz),h=1.25*sz;let o='';
 w.forEach((s,i)=>{const r=ex((t-fr(3*i))/fr(14)),c=i==2?ink:mix(ink,gr,dim),clip='clip-path:inset(0 -300px 0 -300px);';
  if(i==2){o+=`<div style="position:absolute;left:${xs[i]}px;top:${y}px;height:${h}px;width:${Math.max(ws[i],10)+40}px;${clip}">`+
   tx(s,0,(1-r)*h-ps*h,sz,wt,mix(ink,gr,dim))+tx(nw,0,(1-ps)*h,sz,wt,ink)+'</div>'}
  else o+=`<div style="position:absolute;left:${xs[i]}px;top:${y}px;height:${h}px;width:${ws[i]+40}px;${clip}">`+tx(s,0,(1-r)*h,sz,wt,c)+'</div>'});
 return o+lbl('01','RiseLine','kata naik dari garisnya, satu kata ditukar','#F5F5F7')}},
{d:2.2,bg:'#F5F2EC',f(t){ // 02 WeightLine + block
 const sz=128,wt=600,ink='#1D1D1F',w=['Same','old','thinking.'],ts=[.1,.45,.8];
 const ws=w.map(s=>mw(s,sz,wt)),xs=lay(ws,sz,wt,W/2),sp=mw(' ',sz,wt)+0.02*sz;
 const part=k=>ws.slice(0,k).reduce((a,b)=>a+b,0)+sp*(k-1),tot=part(3),off=k=>k<1?0:(tot-part(k))/2;
 let sh=0;for(let k=1;k<=3;k++)if(t>=ts[k-1])sh=k==1?off(1):L(off(k-1),off(k),ex((t-ts[k-1])/fr(9)));
 const y=yTop(sz);let o='';
 w.forEach((s,i)=>{if(t<ts[i])return;const k=cl((t-ts[i])/fr(8)),st=i?1.18:2,sc=1+(st-1)*Math.pow(1-k,3),bl=18*(1-k),
  c=mix('#9A9AA0',ink,cl((t-ts[i]-fr(4))/fr(10))),x=xs[i]+sh;
  if(i==1){const b=io((t-1.35)/fr(8)),bx=x-0.16*sz,bw=(ws[i]+0.32*sz);
   o+=`<div style="position:absolute;left:${bx}px;top:${base(sz)-0.88*sz}px;width:${bw*b}px;height:${1.14*sz}px;background:${ink}"></div>`;
   o+=tx(s,x,y,sz,wt,c,`transform-origin:0 75%;transform:scale(${sc});filter:blur(${bl}px)`);
   o+=tx(s,x,y,sz,wt,'#F5F2EC',`clip-path:inset(0 ${Math.max(0,ws[i]-(bx+bw*b-x))}px 0 0)`);}
  else o+=tx(s,x,y,sz,wt,c,`transform-origin:0 75%;transform:scale(${sc});filter:blur(${bl}px)`)});
 return o+lbl('02','WeightLine','kata jatuh berbobot, satu kata diblok','#1D1D1F')}},
{d:2.2,bg:'#0B0D10',f(t){ // 03 MarkPhrase
 const sz=104,wt=550,ink='#F5F5F7',bg='#0B0D10',tk=['Better','questions,','better','answers'];
 const ws=tk.map(s=>mw(s,sz,wt)),xs=lay(ws,sz,wt,W/2),y=yTop(sz),h=1.25*sz,B=base(sz);let o='';
 const qw=mw('questions',sz,wt),hp=io((t-.7)/fr(12)),pad=.09*sz,hx=xs[1]-pad,hw=(qw+pad+.035*sz)*hp;
 o+=`<div style="position:absolute;left:${hx}px;top:${B-0.9*sz}px;width:${hw}px;height:${1.12*sz}px;background:${ink}"></div>`;
 tk.forEach((s,i)=>{const r=ex((t-fr(2*i))/fr(12)),dy=(1-r)*h;
  o+=`<div style="position:absolute;left:${xs[i]}px;top:${y}px;height:${h}px;width:${ws[i]+30}px;clip-path:inset(0 -300px 0 -300px)">`+tx(s,0,dy,sz,wt,ink);
  if(i==1)o+=tx(s,0,dy,sz,wt,bg,`clip-path:inset(0 ${Math.max(0,ws[i]-(hx+hw-xs[i]))}px 0 0)`);o+='</div>'});
 const up=io((t-1.25)/fr(14)),uw=ws[3]*up,th=.07*sz;
 o+=`<div style="position:absolute;left:${xs[3]}px;top:${B+.13*sz}px;width:${uw}px;height:${th}px;border-radius:${th}px;background:${ink}"></div>`;
 return o+lbl('03','MarkPhrase','stabilo dan garis bawah menyusul','#F5F5F7')}},
{d:2.2,bg:'#C96442',f(t){ // 04 LetterRewrite
 const sz=124,wt=550,ink='#FFF8F2',a='Ask it ',o1='better',o2='differently',h=1.25*sz,y=yTop(sz);
 const lw=(s)=>[...s].map((c,i)=>mw(s.slice(0,i+1),sz,wt)-mw(s.slice(0,i),sz,wt));
 const w1=lw(o1),w2=lw(o2),t0=.65,end1=t0+fr(2*(o1.length-1)+5),t1=end1+.05;
 const p1=w1.map((_,i)=>1-cl((t-(t0+fr(2*(o1.length-1-i))))/fr(5))),p2=w2.map((_,j)=>ex((t-(t1+fr(2*j)))/fr(7)));
 const aw=mw(a,sz,wt)+0.02*sz,var1=w1.reduce((s,w,i)=>s+w*p1[i],0),var2=w2.reduce((s,w,j)=>s+w*cl(p2[j]*1.6),0);
 const ent=ex(t/fr(14)),tot=aw+var1+var2,x0=W/2-tot/2;let o=`<div style="position:absolute;left:0;top:${y}px;width:${W}px;height:${h}px;clip-path:inset(0)">`;
 o+=tx(a,x0,(1-ent)*h,sz,wt,ink);let x=x0+aw;
 [...o1].forEach((c,i)=>{if(p1[i]>0)o+=tx(c,x,(1-ent)*h+(1-p1[i])*.45*sz,sz,wt,ink,`opacity:${p1[i]}`);x+=w1[i]*p1[i]});
 [...o2].forEach((c,j)=>{if(p2[j]>0)o+=tx(c,x,(1-p2[j])*h,sz,wt,ink);x+=w2[j]*cl(p2[j]*1.6)});
 return o+'</div>'+lbl('04','LetterRewrite','huruf ditulis ulang di tempat','#FFF8F2')}},
{d:2.0,bg:'#050505',f(t){ // 05 BlurSweep
 const sz=100,wt=500,ink='#F5F5F7',s='The tool is not the problem.',n=s.length,y=yTop(sz),tot=mw(s,sz,wt),x0=W/2-tot/2;
 const fr0=-6+io(t/1.25)*(n+12);let o='';
 [...s].forEach((c,i)=>{const k=cl((i-fr0)/6),x=x0+mw(s.slice(0,i),sz,wt);if(c!=' ')o+=tx(c,x,y,sz,wt,ink,`filter:blur(${16*k}px);opacity:${1-.82*k}`)});
 return o+lbl('05','BlurSweep','fokus menyapu dari kiri ke kanan','#F5F5F7')}},
{d:2.0,bg:'#E6EEF8',f(t){ // 06 GatherLine
 const sz=118,wt=550,ink='#1D1D1F',w=['Three','shifts','in','thinking'],ws=w.map(s=>mw(s,sz,wt)),xs=lay(ws,sz,wt,W/2),y=yTop(sz);
 const st=[[260,190],[1350,250],[760,760],[1180,620]],dr=[[24,10],[-18,14],[16,-12],[-22,-8]],g=io((t-.75)/fr(14));let o='';
 w.forEach((s,i)=>{const sx=st[i][0]+dr[i][0]*t,sy=st[i][1]+dr[i][1]*t,c=mix('#7D8794',ink,g);o+=tx(s,L(sx,xs[i],g),L(sy,y,g),sz,wt,c)});
 return o+lbl('06','GatherLine','kata berserakan lalu berkumpul jadi satu baris','#1D1D1F')}},
{d:2.2,bg:'#0F3D2E',f(t){ // 07 NumberRoll
 const sz=130,wt=550,ink='#F2F5F3',a='Step ',b=' of 3',y=yTop(sz),h=1.25*sz,dw=mw('0',sz,wt)+4;
 const v=1+io((t-.6)/fr(12))+io((t-1.2)/fr(12)),aw=mw(a,sz,wt)+0.02*sz,bw=mw(b,sz,wt),x0=W/2-(aw+dw+bw)/2,ent=ex(t/fr(14));
 let o=tx(a,x0,y+(1-ent)*30,sz,wt,ink,`opacity:${ent}`)+tx(b,x0+aw+dw,y+(1-ent)*30,sz,wt,ink,`opacity:${ent}`);
 o+=`<div style="position:absolute;left:${x0+aw}px;top:${y}px;width:${dw+20}px;height:${h}px;clip-path:inset(0 -20px)">`;
 for(let d=1;d<=3;d++)o+=tx(String(d),0,(d-v)*h+(1-ent)*30,sz,wt,ink,`opacity:${ent};width:${dw}px;text-align:center;font-feature-settings:'tnum'`);
 return o+'</div>'+lbl('07','NumberRoll','angka berputar, kalimatnya tetap','#F2F5F3')}},
];
const starts=[];{let a=0;S.forEach(s=>{starts.push(a);a+=s.d})}
window.TOTAL=S.reduce((a,s)=>a+s.d,0);window.STARTS=starts;
window.R=t=>{let i=S.length-1;while(i>0&&t<starts[i])i--;const s=S[i],r=document.getElementById('r');r.style.background=s.bg;r.innerHTML=s.f(t-starts[i])};
