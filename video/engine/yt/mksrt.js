const fs=require('fs'),path=require('path');
const dir=process.argv[2];global.window={};
eval(fs.readFileSync(path.join(dir,'vo_words.js'),'utf8'));eval(fs.readFileSync(path.join(dir,'en.js'),'utf8'));
const S=window.VO.sents;
const ts=t=>{t=Math.max(0,t);const ms=Math.round(t*1000);const h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000),r=ms%1000;const p=(n,l=2)=>String(n).padStart(l,'0');return `${p(h)}:${p(m)}:${p(s)},${p(r,3)}`;};
function splitAt(words,n,maxLen){ // split words into n chunks near equal chars, prefer punctuation breaks
  const L=words.map(w=>w.length+1),tot=L.reduce((a,b)=>a+b,0),cuts=[];let acc=0,idx=0;
  for(let k=1;k<n;k++){const target=tot*k/n;let best=-1,bs=1e9,a=0;
    for(let i=0;i<words.length-1;i++){a+=L[i];const pun=/[,;:.]$/.test(words[i])?-14:0;const sc=Math.abs(a-target)+pun;if(a>=1&&sc<bs&&(!cuts.length||i>cuts[cuts.length-1])){bs=sc;best=i;}}
    cuts.push(best);}
  const out=[];let st=0;cuts.forEach(c=>{out.push(words.slice(st,c+1));st=c+1;});out.push(words.slice(st));return out.filter(x=>x.length);}
function lines(words){const s=words.join(' ');if(s.length<=42)return s;const tot=s.length;let a=0,best=0,bs=1e9;
  for(let i=0;i<words.length-1;i++){a+=words[i].length+1;const sc=Math.abs(a-tot/2)+(/[,;:.]$/.test(words[i])?-8:0);if(sc<bs){bs=sc;best=i;}}
  return words.slice(0,best+1).join(' ')+'\n'+words.slice(best+1).join(' ');}
function build(texts,key){const out=[];
  texts.forEach((txt,i)=>{const s=S[i];const nx=S[i+1];const t0=s.t0,t1=Math.min(s.t1+0.25,nx?nx.t0-0.05:s.t1+0.4);
    const words=txt.trim().split(/\s+/);const n=Math.max(1,Math.ceil(txt.length/76));const ch=splitAt(words,n,84);
    const lens=ch.map(c=>c.join(' ').length),sum=lens.reduce((a,b)=>a+b,0);let t=t0;
    ch.forEach((c,k)=>{const d=(t1-t0)*lens[k]/sum;out.push({a:t,b:k===ch.length-1?t1:t+d-0.04,txt:lines(c)});t+=d;});});
  return out.map((c,i)=>`${i+1}\n${ts(c.a)} --> ${ts(c.b)}\n${c.txt}\n`).join('\n');}
fs.writeFileSync(path.join(dir,'yt-newfeat_en.srt'),build(window.EN,'en'));
fs.writeFileSync(path.join(dir,'yt-newfeat_id.srt'),build(S.map(s=>s.text),'id'));
