// Builds window.CHUNKS from window.PHR (per-Short vo_phr.js) and wt(word, after) = spoken time of a word.
// chunks: {id, s, words:[{w,b,t}]}; word time = syllable-weighted position inside its phrase
(function(){const syl=w=>Math.max(1,(w.toLowerCase().replace(/[^a-z0-9]/g,'').match(/[aiueo]+|[0-9]/g)||[]).length)+(/[,.:!?]$/.test(w)?0.4:0);
 const C=[];PHR.forEach(([s0,e0,txt])=>{const parts=txt.split('|');const all=[];parts.forEach((p,pi)=>{p.split('*').forEach((seg,i)=>seg.split(/\s+/).filter(Boolean).forEach(w=>all.push({w,b:i%2?1:0,pi})));});
  const tot=all.reduce((a,x)=>a+syl(x.w),0);let c=s0;all.forEach(x=>{x.t=c;c+=(e0-s0)*syl(x.w)/tot;});
  parts.forEach((p,pi)=>{const ws=all.filter(x=>x.pi===pi);C.push({id:C.length,s:ws[0].t,words:ws});});});
 window.CHUNKS=C;
 window.wt=(frag,after=0)=>{for(const c of C)for(const x of c.words)if(x.t>=after-0.01&&x.w.toLowerCase().startsWith(frag.toLowerCase()))return x.t;throw new Error('no word '+frag);};})();
