// ===== L1: closing card
scene('SL',49.1,END+.1,`<svg class="ab" id="l_ring" style="left:290px;top:300px" width="500" height="500" viewBox="-250 -250 500 500"><defs><linearGradient id="lg" x1="0" x2="1"><stop offset="0" stop-color="#2F8CFF"/><stop offset="1" stop-color="#9BE7FF"/></linearGradient></defs>
  <circle id="l_rc" r="214" fill="none" stroke="url(#lg)" stroke-width="3" stroke-linecap="round"/><circle r="236" fill="none" stroke="rgba(120,190,255,.18)" stroke-width="1.5" stroke-dasharray="2 10" id="l_rd"/></svg>
 <div class="ab" id="l_glow" style="left:240px;top:250px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(60,150,255,.45),rgba(60,150,255,0) 65%)"></div>
 <div class="ab" id="l_logo" style="left:365px;top:375px;width:350px;height:350px">${img('rq_logo.png','width:350px;height:350px;display:block;border-radius:50%;box-shadow:0 30px 80px rgba(0,0,0,.6)')}</div>
 <div class="ktx" id="l_wm" style="top:790px;font:800 132px I;letter-spacing:-.045em">ResearchQ</div>
 <div class="ktx" id="l_tg" style="top:955px;font:600 64px I">${kt('Your Research,')} ${kt('Smarter.','grad')}</div>
 <div class="pill" id="l_url" style="left:0;right:0;margin:auto;width:fit-content;top:1090px"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8FD3FF" stroke-width="1.8"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3.2 3 15.8 0 19M12 2.5c-3 3.2-3 15.8 0 19"/></svg><span id="l_ut" style="font:500 24px JB;color:#E6F4FF;letter-spacing:.01em;white-space:pre"></span></div>`);
const URL='researchqofficial.netlify.app/?lang=id#beranda';
function F_SL(t){const lp=o5(P(t,49.2,50.2));const lg=$('#l_logo');lg.style.transform=`scale(${L(.6,1,lp)})`;lg.style.opacity=lp.toFixed(3);lg.style.filter=`blur(${((1-lp)*18).toFixed(1)}px)`;
 const rc=$('#l_rc'),C=2*Math.PI*214;rc.style.strokeDasharray=C;rc.style.strokeDashoffset=(C*(1-io2(P(t,49.25,50.5)))).toFixed(1);
 const rg=$('#l_ring');rg.style.transform=`rotate(${((t-49.1)*12).toFixed(2)}deg)`;rg.style.opacity=(o3(P(t,49.2,49.7))).toFixed(3);
 $('#l_glow').style.transform=`scale(${(L(.4,1,lp)+.05*Math.sin(t*2)).toFixed(3)})`;$('#l_glow').style.opacity=lp.toFixed(3);
 const wm=$('#l_wm'),wp=o5(P(t,49.55,50.7));wm.style.opacity=wp.toFixed(3);wm.style.letterSpacing=L(.08,-.045,wp).toFixed(3)+'em';wm.style.filter=`blur(${((1-wp)*16).toFixed(1)}px)`;wm.style.transform=`translateY(${L(30,0,wp).toFixed(1)}px)`;
 KT('#l_tg',t,50.15,99,.12);const u=$('#l_url');u.style.opacity=(o5(P(t,50.55,51.1))).toFixed(3);u.style.transform=`translateY(${L(24,0,o5(P(t,50.55,51.1))).toFixed(1)}px)`;
 const n=Math.round(URL.length*io2(P(t,50.7,51.6)));$('#l_ut').textContent=URL.slice(0,n)+(t>50.65&&Math.floor(t*2.2)%2===0?'|':' ')}
// ---------- global layers
const STREAKS=[[3.5,620,-22],[9.0,1300,-26],[11.0,500,-24],[12.75,1500,-22],[14.5,700,-26],[17.5,760,-24],[25.1,980,-20],[27.65,540,-24],[29.55,1460,-26],[31.4,420,-22],[34.9,1500,-24],[36.4,600,-22],[37.9,1380,-24],[40.85,700,-26],[45.2,1000,-22],[49.0,1380,-24]];
$('#streaks').innerHTML=STREAKS.map((s,i)=>`<div class="streak" id="sk${i}" style="top:${s[1]}px"></div>`).join('');
const DUST=[...Array(54)].map((_,i)=>{const r=k=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};return{x:r(1)*1080,y:r(2)*1920,s:.6+r(3)*2.4,v:4+r(4)*14,a:.15+r(5)*.45,ph:r(6)*6.28}});
function glob(t){const sk=$$('.streak');STREAKS.forEach((s,i)=>{const p=P(t,s[0],s[0]+1.1);const e=sk[i];e.style.opacity=(Math.sin(p*Math.PI)*.75).toFixed(3);e.style.transform=`rotate(${s[2]}deg) translateX(${L(-900,900,io2(p)).toFixed(1)}px)`});
 const c=$('#dust').getContext('2d');c.clearRect(0,0,1080,1920);for(const d of DUST){const y=((d.y-t*d.v)%1920+1920)%1920,x=d.x+Math.sin(t*.4+d.ph)*20;c.globalAlpha=d.a*(.6+.4*Math.sin(t*1.3+d.ph));c.fillStyle='#9FD4FF';c.beginPath();c.arc(x,y,d.s,0,6.283);c.fill()}
 const fl=Math.max(Math.sin(P(t,24.95,25.75)*Math.PI)*.95,Math.sin(P(t,45.15,45.8)*Math.PI)*.3);$('#flash').style.opacity=fl.toFixed(3);
 const fr=Math.max(o3(P(t,3.7,4.6))*(1-P(t,25.0,25.4)),o3(P(t,29.6,30.3))*(1-P(t,40.8,41.4)),o3(P(t,49.1,50))*.6);$('#floor').style.opacity=(fr*.75).toFixed(3);$('#floorg').style.backgroundPosition=`0 ${(t*40).toFixed(1)}px`;
 $('#bgc').style.opacity=(.35+.65*Math.max(P(t,22,25.3)*(1-P(t,26,27)),o3(P(t,49.1,50.5)))).toFixed(3);
 $('#bg').style.transform=`scale(${(1.05+.04*Math.sin(t*.15)).toFixed(4)})`;
 $('#grain').style.backgroundPosition=`${Math.floor(Math.sin(t*91.7)*400)}px ${Math.floor(Math.cos(t*57.3)*400)}px`;
 $('#black').style.opacity=(1-o3(P(t,0,.8))+P(t,END-.45,END)).toFixed(3)}
const FN={SA:F_SA,SB:F_SB,SC:F_SC,SD:F_SD,SE:F_SE,SF:F_SF,SG:F_SG,SH:F_SH,SJ:F_SJ,SK:F_SK,SL0:F_SL0,SL:F_SL};
async function updSubs(t){const ps=[];for(const c of SUBS){const el=document.getElementById(c.id);if(el.closest('.scn').style.display==='none')continue;
  const vis=t>=c.a-.001&&t<=c.b+.001;el.style.visibility=vis?'visible':'hidden';if(!vis)continue;
  const p=o3(P(t,c.a,c.a+.34));if(c.tr==='up'){el.style.transform=`translateY(${((1-p)*100).toFixed(2)}%)`;el.style.filter=p<.999?`blur(${((1-p)*12).toFixed(1)}px)`:'none'}
  else if(c.tr==='left'){el.style.transform=`translateX(${((1-p)*100).toFixed(2)}%)`;el.style.filter=p<.999?`blur(${((1-p)*12).toFixed(1)}px)`:'none'}
  const src=fpath(c.key,frameOf(c.segs,t));const im=document.getElementById(c.id+'_i');if(im.dataset.s!==src){im.dataset.s=src;im.src=src;ps.push(im.decode().catch(()=>{}))}}
 await Promise.all(ps)}
function render(t){$('#mbg').setAttribute('stdDeviation','0 0');for(const id in SC){const [a,b]=SC[id];const on=t>=a-.05&&t<=b+.05;const el=$('#'+id);el.style.display=on?'block':'none';if(on)FN[id](t)}glob(t);return updSubs(t)}
window.render=render;
window.READY=(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.src).map(i=>i.decode().catch(()=>{})));return true})();
if(!location.search.includes('render')){const st=$('#stage');const fit=()=>{const k=Math.min(innerWidth/1080,innerHeight/1920);st.style.transform=`scale(${k})`};fit();addEventListener('resize',fit);
 const T0=performance.now();const a=new Audio('work/vo.wav');a.play().catch(()=>{});(function loop(){const t=((performance.now()-T0)/1000)%END;render(t);requestAnimationFrame(loop)})()}else render(0);
