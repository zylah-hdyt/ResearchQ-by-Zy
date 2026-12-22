// usage: node mksrt_lang.js <video/slug> <lang> [maxLine]
// reads <slug>/subs/<lang>.txt (one line per VO sentence, same order as vo_words.js sents) -> <slug>/subs/yt-newfeat_<lang>.srt
const fs=require('fs'),path=require('path');
const dir=process.argv[2],lang=process.argv[3];
const CJK=lang==='ja'||lang==='zh';
const maxLine=+process.argv[4]||(CJK?24:lang==='ko'?26:42),sep=CJK?'':' ';
global.window={};eval(fs.readFileSync(path.join(dir,'vo_words.js'),'utf8'));
const T=fs.readFileSync(path.join(dir,'subs',lang+'.txt'),'utf8').split('\n').map(s=>s.trim()).filter(Boolean);
const S=window.VO.sents;if(T.length!==S.length)throw new Error('lines '+T.length+' != sentences '+S.length);
const ts=t=>{t=Math.max(0,t);const ms=Math.round(t*1000);const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000),r=ms%1000;const p=(n,l=2)=>String(n).padStart(l,'0');return `${p(h)}:${p(m)}:${p(s)},${p(r,3)}`;};
// tokens: words (spaced languages) or, for CJK, Latin/digit runs kept whole and each CJK char alone
const tokens=txt=>CJK?(txt.match(/[A-Za-z0-9.\/:+&_@-]+|[\s\S]/g)||[]).filter(x=>x.trim()):txt.split(/\s+/);
const PUN=/[,;:.、。，]$/,PART=/[はがをにでともへや]$/,NOSTART=/^[、。，ゃゅょっー」）]/;
const J=U=>U.join(sep);
const okCut=(U,i)=>!(CJK&&NOSTART.test(U[i+1]));
const bonus=t=>PUN.test(t)?-14:(CJK&&PART.test(t)?-5:0);
function chunk(U,n){const tot=J(U).length,cuts=[];
  for(let k=1;k<n;k++){const target=tot*k/n;let best=-1,bs=1e9;
    for(let i=0;i<U.length-1;i++){if(!okCut(U,i)||(cuts.length&&i<=cuts[cuts.length-1]))continue;
      const a=J(U.slice(0,i+1)).length,sc=Math.abs(a-target)+bonus(U[i]);if(sc<bs){bs=sc;best=i;}}
    cuts.push(best);}
  const out=[];let st=0;cuts.forEach(c=>{out.push(U.slice(st,c+1));st=c+1;});out.push(U.slice(st));return out.filter(x=>x.length);}
function lines(U){const s=J(U);if(s.length<=maxLine)return s;let best=-1,bs=1e9;
  for(let pass=0;pass<2&&best<0;pass++)for(let i=0;i<U.length-1;i++){if(!okCut(U,i))continue;
    const l1=J(U.slice(0,i+1)).length,l2=J(U.slice(i+1)).length;if(pass===0&&(l1>maxLine||l2>maxLine))continue;
    const sc=Math.abs(l1-l2)/2+bonus(U[i])/3;if(sc<bs){bs=sc;best=i;}}
  if(best<0)best=Math.floor(U.length/2);return J(U.slice(0,best+1))+'\n'+J(U.slice(best+1));}
const out=[];
T.forEach((txt,i)=>{const s=S[i],nx=S[i+1],t0=s.t0,t1=Math.min(s.t1+0.25,nx?nx.t0-0.05:s.t1+0.4);
  const U=tokens(txt),n=Math.max(1,Math.ceil(J(U).length/(maxLine*2*0.8))),ch=chunk(U,n);
  const w=ch.map(c=>Math.max(J(c).length,12)),sum=w.reduce((a,b)=>a+b,0);let t=t0;
  ch.forEach((c,k)=>{const d=(t1-t0)*w[k]/sum;out.push({a:t,b:k===ch.length-1?t1:t+d-0.04,txt:lines(c)});t+=d;});});
fs.writeFileSync(path.join(dir,'subs','yt-newfeat_'+lang+'.srt'),out.map((c,i)=>`${i+1}\n${ts(c.a)} --> ${ts(c.b)}\n${c.txt}\n`).join('\n'));
const cps=out.map(c=>c.txt.replace(/\n/g,'').length/(c.b-c.a));
console.log(lang,out.length,'cues, max cps',Math.max(...cps).toFixed(1),'min dur',Math.min(...out.map(c=>c.b-c.a)).toFixed(2),'longest line',Math.max(...out.flatMap(c=>c.txt.split('\n').map(x=>x.length))));
