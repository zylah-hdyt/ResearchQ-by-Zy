// Backgrounds per explanation: video wallpaper, animation (a:) or plain colour (p:). Keyed by scene start.
const PLAIN={ink:'#111113',terra:'#B9553A',blue:'#1D4E9E',green:'#0F5C46',plum:'#4A2C63',slate:'#33424F',red:'#8E2F2B'};
const BGMAP={
 0:'canopy',10.6:'a:green',19.5:'p:ink',23.75:'p:slate',31.5:'a:aurora',45.75:'p:blue',
 52.4:'p:ink',61.95:'p:ink',66.75:'jelly',73.3:'a:waves',85.1:'p:red',87.2:'p:terra',97.1:'p:plum',102.4:'p:slate',
 112.2:'a:rings',124.9:'g:0',130.3:'p:ink',136.5:'a:flow',147.5:'a:terra',
 151.6:'g:1',160.25:'p:green',173.2:'p:plum',183.3:'a:waves',192.7:'p:blue',202.45:'cumulus',
 206.2:'a:aurora',222:'a:aurora',227.2:'p:ink',233.85:'p:slate',244:'ice',
 247.9:'p:red',251.6:'p:slate',259.4:'a:amber',270.7:'p:ink',277:'a:sky',286.4:'p:green',
 292.2:'a:rings',297.4:'a:flow',306.6:'g:2',313.4:'p:blue',321.1:'a:green',330.4:'p:slate',346.4:'p:slate',
 351.05:'a:terra',354.95:'a:aurora',374.35:'bayblue',382.3:'p:terra',389.45:'a:waves',401.4:'p:plum',
 412.8:'p:green',419.1:'redhill',434.2:'a:flow',443.55:'p:blue',454.1:'p:ink',
 467:'redsky',469:'p:slate',483.7:'p:slate',490.45:'a:rings',497.35:'p:green',505:'canyon',521.3:'p:ink',
 530.35:'a:amber',534.5:'p:blue',543:'p:blue',547.85:'p:blue',556.35:'fog',560.3:'a:waves',
 565.6:'p:ink',582:'a:sky',595.85:'p:terra',599.65:'p:green',609.1:'p:red',619.2:'a:aurora',626.75:'alps',637.75:'p:ink',640.05:'goldfog'};
// soft moving gradient: [base, three drifting lights]
const GRAD=[['#0B4F4A','#17A67E','#1C7FC4','#7BC86C'],['#14336B','#2F7BF0','#6B4BD8','#139FA8'],['#3B1E6D','#7B4DE0','#D1508F','#3563D6']];
function paintBg(el,t){const k=el.dataset.k,n=k.slice(2);
 if(k[0]==='g'){const i=+n,[base,...c]=GRAD[i];el.style.background=c.map((h,m)=>{const a=t*(.23+m*.07)+m*2.1+i,x=50+44*Math.cos(a*(m%2?-1:1)),y=50+40*Math.sin(a*1.27+m);
   return `radial-gradient(62% 72% at ${x.toFixed(2)}% ${y.toFixed(2)}%,${h} 0,${h}00 100%)`}).join(',')+','+base;return}
 if(k[0]==='p'){el.style.background=PLAIN[n];return}
 if(!['waves','rings','flow'].includes(n)){el.style.background=bgCSS(n==='aurora'?'black':n,t*1.6);return}
 const W=2150,H=1210,path=(d,c,w,f='none')=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;let s='';
 if(n==='waves'){el.style.background='#0B3B4A';s=[0,1,2,3].map(i=>{let d=`M0 ${H}`;for(let x=0;x<=W;x+=50)d+=` L${x} ${(560+i*140+Math.sin(x/(260+i*40)+t*(.9-i*.12)+i*1.7)*(70-i*8)).toFixed(1)}`;return path(d+` L${W} ${H}Z`,'none',0,['rgba(43,150,160,.45)','rgba(28,120,140,.6)','rgba(18,92,112,.75)','#0C5566'][i])}).join('')}
 else if(n==='rings'){el.style.background='#1B1730';s=[0,1,2,3,4,5].map(i=>{const r=170+i*150,a=(t*(i%2?-14:11)+i*55)%360;return `<g transform="rotate(${a.toFixed(2)} 1520 330)"><circle cx="1520" cy="330" r="${r}" fill="none" stroke="${i%3?'rgba(150,130,255,.30)':'rgba(230,121,79,.45)'}" stroke-width="${i%2?34:14}" stroke-dasharray="${r*3.4} ${r*1.3}" stroke-linecap="round"/></g>`}).join('')}
 else{el.style.background='#14201C';s=[...Array(16)].map((_,i)=>{let d='';for(let x=-50;x<=W;x+=60)d+=`${d?' L':'M'}${x} ${(60+i*76+Math.sin(x/340+t*.7+i*.45)*90+Math.sin(x/130-t*.5+i)*18).toFixed(1)}`;return path(d,i%5?'rgba(120,220,180,.20)':'rgba(255,200,120,.45)',i%5?3:5)}).join('')}
 el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${s}</svg>`}
// scene number -> how much of the camera move to keep (see mac.js)
const CALM={0:.1,1:.1,11:0,13:.3,19:0,20:0,23:0,27:0,37:0,38:0,47:.1,48:0,52:0,55:0,64:0,73:0};
