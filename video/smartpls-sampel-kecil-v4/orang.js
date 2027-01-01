// Orang dengan sendi (paha, betis, lengan atas, lengan bawah): jalan, lari, panjat, diam, sorak. Tanpa garis tepi, tampak samping saat bergerak.
const KL=['#F6C9A0','#E2A676','#C98757','#9C6540'],RB=['#22212B','#3B2A26','#22212B','#5A3D2B'],BJ=['#F0641E','#2F3566','#FFFFFF','#8FA6DE','#F5B48F','#F2C55C','#5565B5','#D9DFEF'],CL=['#23264A','#4A4E68','#8C6F5A','#2E3A6B'];
function orang(g,v,x,y,h,mode,t,o={}){const s=h/200,d=o.dir||1,f=t*(mode=='lari'?11:mode=='panjat'?9:7)+v*1.7,S=Math.sin,C=Math.cos;
 const kl=KL[v*7%4],rb=RB[v*3%4],bj=o.baju||BJ[(v*5+(v>>3))%8],cl=CL[v*3%4],jn=[0,1,2,0,3,1,4,2][v%8];
 let pa,pb,ka,kb,la,lb,sa,sb,lean=0,bob=0; // sudut: 0 = ke bawah, + = ke depan
 if(mode=='jalan'){pa=.52*S(f);pb=-pa;ka=Math.max(0,.75*C(f))*1;kb=Math.max(0,-.75*C(f));la=-.5*S(f);lb=-la;sa=.35;sb=.35;lean=.05;bob=Math.abs(C(f))*5}
 else if(mode=='lari'){pa=.95*S(f);pb=-pa;ka=.35+Math.max(0,1.25*C(f));kb=.35+Math.max(0,-1.25*C(f));la=-1*S(f);lb=-la;sa=1.45;sb=1.45;lean=.2;bob=Math.abs(C(f))*13}
 else if(mode=='panjat'){pa=.75+.55*S(f);pb=.75-.55*S(f);ka=1.1+.5*S(f);kb=1.1-.5*S(f);la=2.5+.5*S(f);lb=2.5-.5*S(f);sa=.25;sb=.25}
 else if(mode=='sorak'){const j=Math.max(0,S(f*.9));bob=j*(o.lompat??22);pa=.1+.1*j;pb=-.1-.1*j;ka=.3*(1-j)*.6;kb=ka;la=2.75+.28*S(f*1.3);lb=-2.75-.28*S(f*1.3+1);sa=.25;sb=-.25}
 else if(mode=='lambai'){pa=.05;pb=-.05;ka=kb=0;la=2.5;sa=.5*S(f*1.4);lb=-.12;sb=-.1;bob=1.5*S(t*3+v)}
 else{pa=.06;pb=-.06;ka=kb=0;la=.14+.05*S(t*2+v);lb=-.14-.05*S(t*2+v);sa=.12;sb=-.12;bob=1.2*S(t*2.6+v)}
 const depan=mode=='diam'||mode=='sorak'||mode=='lambai';
 g.save();g.translate(x,y);if(!o.nb){g.fillStyle='rgba(29,31,63,.13)';g.beginPath();g.ellipse(8*s,0,38*s*(1-bob/70),7*s,0,0,7);g.fill()}
 g.scale(s*d,s);g.translate(0,-bob);g.lineCap=g.lineJoin='round';
 // pinggul setinggi 78, bahu 138, kepala 168
 const turun=Math.max(0,78-Math.max(38*C(pa)+38*C(pa-ka),38*C(pb)+38*C(pb-kb))-2);g.translate(0,mode=='panjat'?0:turun*.9);
 const tulang=(x0,y0,a,b,p,q,w,c,uj,cu)=>{const x1=x0+p*S(a),y1=y0+p*C(a),x2=x1+q*S(b),y2=y1+q*C(b);g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.lineTo(x2,y2);g.stroke();return[x2,y2,b]};
 const sep=([a,b,r])=>{g.save();g.translate(a,b);g.rotate(depan?0:-r*.6);g.fillStyle='#fff';g.beginPath();g.roundRect(depan?-8:-7,-5,depan?16:23,11,5);g.fill();g.fillStyle='#C9CFDF';g.fillRect(depan?-8:-7,3,depan?16:23,3);g.restore()};
 const gelap=c=>{const n=parseInt(c.slice(1),16),k=.84;return`rgb(${(n>>16)*k|0},${(n>>8&255)*k|0},${(n&255)*k|0})`};
 const hx=depan?10:3,bx=depan?23:2;
 const lengan=(sx,a,b,c)=>{const e=tulang(sx,-134,a,a+b,27,25,13,c);g.fillStyle=kl;g.beginPath();g.arc(e[0],e[1],7.5,0,7);g.fill()};
 g.save();if(!depan){g.save();g.translate(0,-78);g.rotate(lean);g.translate(0,78);lengan(bx,lb,sb,gelap(bj));g.restore()}
 sep(tulang(-hx,-78,pb,pb-kb,38,36,17,gelap(cl)));sep(tulang(hx,-78,pa,pa-ka,38,36,17,cl));
 g.translate(0,-78);g.rotate(lean);g.translate(0,78);
 if(jn==1&&!depan){g.fillStyle=rb;g.beginPath();g.roundRect(-27,-186,22,52,11);g.fill()}if(jn==1&&depan){g.fillStyle=rb;g.beginPath();g.roundRect(-27,-186,54,56,20);g.fill()}
 g.fillStyle=bj;g.beginPath();depan?g.roundRect(-27,-146,54,74,[19,19,9,9]):g.roundRect(-18,-146,37,74,[17,17,9,9]);g.fill();
 if(v%3==1){g.fillStyle=gelap(bj);g.fillRect(depan?-27:-18,-112,depan?54:37,9)}
 // kepala
 const hy=-172;g.fillStyle=kl;g.fillRect(-7,-154,14,14);
 if(jn==2){g.fillStyle=['#8FA6DE','#F2C55C','#5565B5','#F0641E'][(v>>3)%4];g.beginPath();g.ellipse(-1,hy+2,27,29,0,0,7);g.fill();g.beginPath();g.ellipse(0,-142,depan?24:19,13,0,0,7);g.fill();g.fillStyle=kl;g.beginPath();g.ellipse(depan?0:7,hy+2,depan?18:15,20,0,0,7);g.fill()}
 else{g.fillStyle=kl;g.beginPath();g.ellipse(0,hy,23,24.5,0,0,7);g.fill();g.fillStyle=rb;
  if(jn==0){g.beginPath();g.moveTo(-25,hy+3);g.bezierCurveTo(-29,hy-36,27,hy-36,25,hy-5);g.quadraticCurveTo(8,hy-8,-4,hy-14);g.quadraticCurveTo(-12,hy-3,-25,hy+3);g.fill()}
  if(jn==1){g.beginPath();g.moveTo(-26,hy+9);g.bezierCurveTo(-30,hy-37,30,hy-37,25,hy-3);g.quadraticCurveTo(12,hy-16,-6,hy-13);g.quadraticCurveTo(-14,hy+1,-26,hy+9);g.fill()}
  if(jn==3)for(const[a,b]of[[-19,-9],[-12,-20],[2,-25],[14,-18],[21,-8],[0,-15]]){g.beginPath();g.arc(a,hy+b,10.5,0,7);g.fill()}
  if(jn==4){g.beginPath();g.arc(-15,hy-22,11,0,7);g.fill();g.beginPath();g.moveTo(-25,hy);g.bezierCurveTo(-27,hy-34,27,hy-34,24,hy-4);g.quadraticCurveTo(0,hy-16,-25,hy);g.fill()}
  if(!depan){g.fillStyle=gelap(kl);g.beginPath();g.ellipse(-6,hy+2,4,6,0,0,7);g.fill()}}
 g.fillStyle='#22212B';const mk=(S(t*1.7+v*2.1)>.985)?.6:3.6;for(const e of depan?[-8,8]:[8,17]){g.beginPath();g.ellipse(e,hy+1,2.5,mk,0,0,7);g.fill()}
 g.strokeStyle='#22212B';g.lineWidth=2.4;g.beginPath();const mx=depan?0:13;o.sedih?g.arc(mx,hy+16,5,3.6,5.8):g.arc(mx,hy+7,5.5,.3,2.84);g.stroke();
 if(depan)lengan(-bx,lb,sb,bj);lengan(depan?bx:bx,la,sa,depan?bj:bj);g.restore();g.restore()}
