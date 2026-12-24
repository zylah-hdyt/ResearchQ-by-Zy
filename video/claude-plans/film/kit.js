// Version 2: fewer boxes of text, some real video, moving backgrounds, softer transitions.
window.TRS=['whip','zthru','stack','whipu','push','zthru','whip','cover'];

// every statement card gets a living background
const liveFor=bg=>({black:'ribbons',ink:'beams',amber:'ribbons',green:'waves',terra:'waves',sky:'waves',paper:'beams',warm:'ribbons','#E3DACC':'waves'})[bg];
// no empty screens: a statement whose first word is spoken late is shown from the start of its shot
const early=(sc,t0)=>{const re=/a="mask (\d+\.\d+)/g,lead=Math.min(...[...sc.html.matchAll(re)].map(m=>+m[1]))-t0-.06;
 if(lead>.3&&isFinite(lead))sc.html=sc.html.replace(re,(m,t)=>`a="mask ${(t-lead).toFixed(2)}`);return sc};
const say0=say;say=(c,bg,text,o)=>Object.assign(early(say0(c,bg,text,o),c.t0),{live:liveFor(bg)});
opener=(c,n,label,sub='')=>scene('black',box(150,250,0,0,`font:700 190px/1 SG;letter-spacing:-.05em;color:#E6794F`,`a="mask ${c.t0+.05} .5"`,n)+
 kt(label,{x:150,y:470,w_:1500,size:190,al:'left',at:c.t0+.2,col:'#F5F5F7'})+(sub?box(160,720,1400,0,'font:500 48px IN;color:#B5B3AC',`a="up ${c.t0+.7} .5"`,sub):'')+
 box(1390,330,330,330,'',`a="pop ${c.t0+.15} .7 .3;spin ${c.t0} 1 14"`,spark(330)),{tr:['slab',.75],live:'ribbons',sfx:[[c.t0,'section',0]]});

// ---- layouts without boxes ------------------------------------------------
const hair=bg=>INK[bg]?'rgba(20,20,19,.16)':'rgba(255,255,255,.26)';
const word=(x,y,w_,html,{size=96,col='#F5F5F7',al='left',at=0,k='mask',d=.55,st='',x_=''}={})=>box(x,y,w_,0,`font:600 ${size}px/1.15 SG;letter-spacing:-.042em;text-align:${al};color:${col};${st}`,`a="${k} ${(+at).toFixed(2)} ${d}${x_}"`,html);
const note=(x,y,w_,html,{size=38,col='#B5B3AC',al='left',at=0,st=''}={})=>box(x,y,w_,0,`font:500 ${size}px/1.4 IN;text-align:${al};color:${col};${st}`,`a="up ${(+at).toFixed(2)} .5 30"`,html);
// big lines; the one being spoken is in full ink, earlier ones step back
const lines=(c,bg,title,items,{size=100,x=250,num=true,gap,top,o={}}={})=>{const n=items.length,H=gap||Math.min(178,780/n),y0=top??Math.round(590-n*H/2);
 return scene(bg,(title?head(c,bg,title):'')+items.map(([t,at],i)=>{const nx=items[i+1]?.[1];
  return word(x,y0+i*H,1600,(num?`<span style="display:inline-block;width:1.25em;color:${accent(bg)}">${i+1}</span>`:'')+t,{size,col:ink(bg),at,x_:nx!=null?`;dim ${(+nx).toFixed(2)} .35 .34`:'',st:'white-space:nowrap'})}).join(''),Object.assign({live:liveFor(bg)},o))};
// columns divided by hairlines: icon, name, one line
const IC2={code:'<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',case:'<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M9 7V5h6v2M3 12.5h18"/>',cap:'<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c3 2.5 9 2.5 12 0v-4.5M22 9v6"/>',
 folder:'<path d="M3 6h6l2 2.5h10V19H3z"/>',pen:'<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.500 19zM14 6.500l3.500 3.500"/>',target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.500"/>',rule:'<path d="M4 7h16M4 12h11M4 17h7"/>'};
const cols=(c,bg,title,items,{y=290,size=84,o={}}={})=>{const n=items.length,W=1760/n;
 return scene(bg,head(c,bg,title)+items.map((it,i)=>{const x=80+i*W,at=(+it.at).toFixed(2);
  return (i?box(x,y,2,560,`background:${hair(bg)};transform-origin:50% 0`,`a="growy ${at} .6"`):'')+
   box(x+W/2-90,y+30,180,180,'display:flex;justify-content:center;align-items:center',`a="pop ${at} .6 .5"`,it.img?ic(it.img,170):it.icon?sv(it.icon,180,accent(bg),1.3):`<span style="font:700 190px/1 SG;color:${accent(bg)}">${it.num}</span>`)+
   word(x+20,y+270,W-40,it.t,{size,col:ink(bg),al:'center',at:+it.at+.1})+(it.sub?note(x+30,y+400,W-60,it.sub,{col:soft(bg),al:'center',at:+it.at+.3}):'')}).join(''),Object.assign({live:liveFor(bg)},o))};
// full-bleed split screen
const PAINT={black:'#090B0E',warm:'#F4EADD',terra:'linear-gradient(140deg,#B8472A,#EE8A62)',green:'linear-gradient(140deg,#03291E,#0E8A62)',sky:'linear-gradient(140deg,#1F62B0,#57A8E6)',paper:'#F8F7F3'};
const LIGHT={warm:1,paper:1};
const duo=(c,A,B,o={})=>{const side_=(S_,x)=>{const col=LIGHT[S_.bg]?C.ink:'#FFFFFF';
  return word(x+90,S_.wy??300,780,S_.word,{size:S_.size||180,col,at:S_.at??c.t0+.1})+(S_.line?note(x+96,S_.ly??560,760,S_.line,{size:S_.lsize||46,col,at:(S_.at??c.t0)+.4,st:'opacity:.9'}):'')+(S_.extra?S_.extra(x,col):'')};
 return scene(A.bg,box(0,0,960,1080,'','',side_(A,0))+box(960,0,960,1080,`background:${PAINT[B.bg]};box-shadow:-30px 0 70px rgba(0,0,0,.28)`,`a="right ${(c.t0+.05).toFixed(2)} .55 960"`,side_(B,0)),
  Object.assign({ink:LIGHT[A.bg]?'dk':'lt',wm:LIGHT[B.bg]?'dk':'lt',cam:[1,1]},o))};
// a real clip filling the frame
const vbg=(c,name,{dim=.42,zoom=1.09,rate=1,pos='50% 50%',shade=true}={})=>clip(name,c.t0,{rate,pos,at:`a="zoom ${c.t0.toFixed(2)} ${c.d.toFixed(2)} ${zoom}"`})+
 (shade?`<div style="position:absolute;inset:0;background:linear-gradient(12deg,rgba(6,7,9,${Math.min(.93,dim+.42)}),rgba(6,7,9,${dim}) 52%,rgba(6,7,9,${dim*.45}))"></div>`:'');
const vshot=(c,name,html,o={},v={})=>Object.assign({bg:'#050607',ink:'lt',html:vbg(c,name,v)+html,cam:[1,1]},o);
const over=(c,text,{y=760,size=150,after,x=110,w=1700}={})=>kt(text,{x,y,w_:w,size,al:'left',after:after??c.t0,col:'#FFFFFF'});

