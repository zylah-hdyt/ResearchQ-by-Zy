// v2 additions on top of engine.js: backgrounds that visibly move, and motion-blur transitions.
const bgBase=bgCSS; bgCSS=(k,t)=>bgBase(k,t*1.7);
// painted at 480x270 and stretched, so every edge stays soft and it costs little per frame
const LIVE={
 waves(x,t,dark){for(let i=0;i<4;i++){x.beginPath();x.moveTo(0,270);for(let u=0;u<=480;u+=8)x.lineTo(u,150+i*30+Math.sin(u*.013+t*(.55+i*.17)+i*1.9)*(26-i*3)+Math.sin(u*.031-t*.4+i)*8);x.lineTo(480,270);x.fillStyle=dark?`rgba(255,255,255,${.055+i*.018})`:`rgba(198,97,63,${.05+i*.02})`;x.fill()}},
 ribbons(x,t,dark){x.filter='blur(9px)';x.lineCap='round';const col=dark?['rgba(25,227,154,.27)','rgba(52,140,255,.27)','rgba(230,121,79,.30)']:['rgba(230,121,79,.22)','rgba(60,170,150,.18)','rgba(255,190,120,.30)'];
  col.forEach((c,i)=>{x.beginPath();x.strokeStyle=c;x.lineWidth=26+i*9;const y=60+i*75;x.moveTo(-40,y+Math.sin(t*.7+i*2)*55);x.bezierCurveTo(130,y-90+Math.sin(t*.5+i)*80,330,y+110+Math.cos(t*.6+i*1.4)*75,520,y-20+Math.cos(t*.45+i)*65);x.stroke()});x.filter='none'},
 beams(x,t,dark){x.save();x.translate(240,135);x.rotate(-.5);x.filter='blur(12px)';for(let i=0;i<5;i++){const u=((t*26+i*150)%750)-375;x.fillStyle=dark?'rgba(255,255,255,.075)':'rgba(217,119,87,.11)';x.fillRect(u,-320,34+(i%3)*22,640)}x.restore();x.filter='none'}};
const drawBase=draw;
draw=function(s,t,jobs){drawBase(s,t,jobs);if(!s.live)return;
 if(!s.cv){s.cv=document.createElement('canvas');s.cv.width=480;s.cv.height=270;s.cv.style.cssText='position:absolute;inset:0;width:1920px;height:1080px';s.G.appendChild(s.cv)}
 const x=s.cv.getContext('2d');x.clearRect(0,0,480,270);LIVE[s.live](x,t,!s.el.classList.contains('dk'))};
// transitions engine.js does not know: whip, whipu, zthru, stack, slab
const mb=document.createElement('div');mb.innerHTML='<svg width="0" height="0" style="position:absolute"><filter id="mbx" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0 0"/></filter><filter id="mby" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="0 0"/></filter></svg><div id="slab" style="position:absolute;top:-60px;left:0;width:2500px;height:1200px;z-index:60;display:none;background:linear-gradient(100deg,#A9401F,#E6794F 60%,#F2A37C)"></div>';
const renderBase=render;
render=async function(t){
 if(!mb.parentNode)$('#st').appendChild(mb);
 await renderBase(t);
 const slab=mb.querySelector('#slab');slab.style.display='none';
 let i=SC.findIndex(s=>t>=s.t0&&t<s.t1);if(i<0)i=SC.length-1;const s=SC[i],pv=SC[i-1],tr=s.tr;
 if(!tr||!pv||t>=s.t0+tr[1])return;
 const q=cl((t-s.t0)/tr[1]),p=io(q),a=s.el.style,b=pv.el.style,k=tr[0],m=Math.sin(Math.PI*q);
 if(k=='whip'||k=='whipu'){const v=k=='whipu',f=mb.querySelector(v?'#mby feGaussianBlur':'#mbx feGaussianBlur');f.setAttribute('stdDeviation',v?`0 ${(28*m).toFixed(1)}`:`${(42*m).toFixed(1)} 0`);
  a.transform=v?`translateY(${(1-p)*1080}px)`:`translateX(${(1-p)*1920}px)`;b.transform=v?`translateY(${-p*1080}px)`:`translateX(${-p*1920}px)`;
  if(m>.03)a.filter=b.filter=`url(#mb${v?'y':'x'})`}
 if(k=='zthru'){b.zIndex=3;b.opacity=1-cl(q*3.2-.1);b.transform=`scale(${1+.55*p})`;b.filter=`blur(${(18*p).toFixed(1)}px)`;a.transform=`scale(${L(1.12,1,o4(q))})`;if(q<.9)a.filter=`blur(${(12*(1-o3(q))).toFixed(1)}px)`}
 if(k=='stack'){a.transform=`translateX(${(1-o4(q))*1920}px)`;a.boxShadow='-60px 0 110px rgba(0,0,0,.45)';b.transform=`translateX(${-p*260}px) scale(${1-.06*p})`;b.filter=`brightness(${1-.45*p})`}
 if(k=='slab'){const old=q<.5;a.opacity=old?0:1;b.zIndex=1;slab.style.display='block';slab.style.transform=`translateX(${L(-2750,2150,p)}px) skewX(-9deg)`}
};
window.render=render;
