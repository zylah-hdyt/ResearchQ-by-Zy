// Shared pieces for the longer part of the film.
const P=(id,app,x,y,w_,h,open,html,o={})=>Object.assign({id,app,x,y,w:w_,h,open,html},o);
const pg=(inner,c=K.bg)=>`<div style="position:absolute;inset:0;background:${c}">${inner}</div>`;
const pad=(inner,t=74,s=40)=>`<div style="position:absolute;left:${s}px;right:${s}px;top:${t}px">${inner}</div>`;
const tgl=(v,k='0,'+v)=>`<span class="tg" data-v="${v}" data-k="${k}"><i></i></span>`;
const ins=(t,txt,st='')=>`<span class="ins" data-t="${t}"><span style="${st}">${txt}</span></span>`;
const wt=(txt,v,k)=>`<span class="wt" data-v="${v}" data-k="${k}">${txt}</span>`;
const rec=t=>`<div class="rec">${t}</div>`;
const lab=(x,y,t,at,st='')=>`<div style="position:absolute;left:${x}px;top:${y}px;height:58px;border-radius:29px;background:#1D1D1F;color:#fff;font:600 27px/58px IN;padding:0 26px;white-space:nowrap;box-shadow:0 12px 34px rgba(0,0,0,.35);${st}" a="pop ${(+at).toFixed(2)} .4 .5">${t}</div>`;
const bar=(w_,p,at,d,c,h=16,bg='#E4E1D6')=>`<div style="width:${w_};height:${h}px;border-radius:${h/2}px;background:${bg};overflow:hidden"><div style="width:${p*100}%;height:100%;border-radius:${h/2}px;background:${c};transform-origin:0 50%" a="growx ${at} ${d}"></div></div>`;
const file=(i,n,at,o='')=>`<div style="width:210px;border:1px solid ${K.line};border-radius:16px;background:#fff;padding:14px 16px;font:500 19px IN;color:#1D1D1F;${o}" ${at!=null?`a="pop ${(+at).toFixed(2)} .4 .6"`:''}>${ic(i,48)}<div style="margin-top:8px;white-space:nowrap">${n}</div></div>`;
const pill=(t,on)=>`<span style="display:inline-block;padding:6px 16px;border-radius:14px;${on?'background:#fff;box-shadow:0 1px 5px rgba(0,0,0,.18);':''}">${t}</span>`;
// the habit number sits on the wallpaper, behind the windows
const hab=(n,l,x,y,t0,s=520)=>big(x,y,s,vw(String(n),t0+.05,{a:100,b:760,d:.9}))+`<div class="big" style="left:${x+14}px;top:${y+s*.98}px;font-size:66px;line-height:1.08;letter-spacing:-.035em">${l.split('|').map((q,i)=>`<div>${vw(q,t0+.55+i*.18,{step:.07,b:640})}</div>`).join('')}</div>`;
const popover=(x,y,w_,at,inner,o='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;border-radius:24px;background:rgba(253,253,254,.97);box-shadow:0 0 0 1px rgba(0,0,0,.08),0 26px 70px rgba(0,0,0,.34);color:#1D1D1F;padding:14px;transform-origin:${o||'50% 0'}" a="pop ${(+at).toFixed(2)} .4 .8">${inner}</div>`;
const row=(l,r='',st='')=>`<div style="${fl}justify-content:space-between;height:60px;padding:0 18px;border-radius:14px;font:500 24px IN;${st}"><span style="${fl}gap:16px">${l}</span>${r}</div>`;
// dark code editor window
const code=(o,tab,files,lines)=>Object.assign({app:'code',dark:1},o,{html:`<div style="position:absolute;inset:0;background:#1F1F24"><div style="position:absolute;left:0;right:0;top:0;height:58px;background:#2A2A31;font:500 20px/58px IN;text-align:center;color:#BDBDC7">${tab}</div><div style="position:absolute;left:0;top:58px;bottom:0;width:280px;background:#26262C;padding:18px 14px;font:400 20px/40px IN;color:#C9C9D2"><div style="font:600 16px IN;color:#8B8B96;padding:0 10px 8px">Explorer</div>${files}</div><div class="m" style="position:absolute;left:280px;right:0;top:58px;bottom:0;padding:22px 28px;font-size:23px;line-height:38px;color:#D8D9E0;white-space:pre;overflow:hidden">${lines}</div></div>`});
const ln=(n,t,a='',c='')=>`<div ${a} style="height:38px;${c}"><span style="display:inline-block;width:62px;color:#5C5C68">${n}</span>${t}</div>`;
const alertBox=(x,y,w_,at,icon,title,body,btns,o='')=>`<div style="position:absolute;left:${x}px;top:${y}px;width:${w_}px;border-radius:34px;background:rgba(248,248,250,.98);box-shadow:0 0 0 1px rgba(0,0,0,.12),0 34px 90px rgba(0,0,0,.45);padding:34px;color:#1D1D1F" a="pop ${(+at).toFixed(2)} .4 .8" ${o}>${appIcon(icon,84)}<div style="font:700 30px/1.25 IN;letter-spacing:-.02em;margin:20px 0 8px">${title}</div><div style="font:400 23px/1.42 IN;color:#3A3A3C;margin-bottom:24px">${body}</div>${btns}</div>`;
const btn=(t,on,a='')=>`<div ${a} style="height:58px;border-radius:29px;font:500 24px/58px IN;text-align:center;margin-top:12px;${on?'background:#0A7AFF;color:#fff':'background:#E6E6EA'}">${t}</div>`;
