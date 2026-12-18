// VO phrases (abs seconds, from silence detection on assets/vo/vo_full.wav). '|' = caption sub-chunk break, *x* = key word.
window.PHR = [
 [0.00, 3.85, "Ada *1 skill* yang berguna *banget* untuk | *riset,* | dan ini *gratis!*"],
 [4.22, 6.17, "Namanya | *Academic Research Skills,*"],
 [6.48, 8.77, "udah dibintangin | *61 ribu* | orang di *GitHub.*"],
 [9.15, 10.40, "Alurnya: *riset,*"],
 [10.65, 11.97, "*nulis, review,*"],
 [12.31, 12.77, "*revisi,*"],
 [13.05, 14.02, "sampai *finalisasi.*"],
 [14.44, 15.34, "Isinya *lima skill:*"],
 [15.74, 17.53, "*Deep Research,* *Academic Paper,*"],
 [17.94, 18.50, "*Reviewer,*"],
 [18.91, 20.97, "*Pipeline,* dan *SR-Screener.*"],
 [21.34, 22.15, "Bukan *autopilot.*"],
 [22.49, 23.49, "AI-nya *copilot,*"],
 [23.86, 25.33, "tiap tahap minta *konfirmasi* kamu."],
 [25.71, 27.03, "Ada *pengecekan referensi* juga."],
 [27.42, 28.37, "Cara dapetinnya *gampang.*"],
 [28.78, 32.33, "*Open Google:* | Cukup ketik | *Academic Research Skills GitHub.*"],
 [32.73, 34.16, "Bisa dari *HP* or *Laptop* kamu!"],
 [34.55, 38.09, "*Salin* link repo-nya, | *tempel* ke Claude Code | atau Claude chat kamu,"],
 [38.36, 39.90, "terus minta Claude | *pasang* skill-nya."],
 [40.29, 42.96, "Setelah terinstall | kamu tinggal pencet | *Save skill*"],
 [43.23, 45.42, "dan skill akan | *tersimpan langsung* | di Claude kamu."],
 [45.79, 48.36, "Faktanya ini nggak harus | Claude *berbayar.*"],
 [48.73, 50.07, "*Akun gratis* juga bisa!"],
 [50.46, 55.63, "*Save* video ini | dan *follow* akun ini | biar kamu dapat update menarik | soal *AI research* lainnya."]
];
// chunks: {id, s, words:[{w,b,t}]}; word time = syllable-weighted position inside its phrase
(function(){const syl=w=>Math.max(1,(w.toLowerCase().replace(/[^a-z0-9]/g,'').match(/[aiueo]+|[0-9]/g)||[]).length)+(/[,.:!?]$/.test(w)?0.4:0);
 const C=[];PHR.forEach(([s0,e0,txt])=>{const parts=txt.split('|');const all=[];parts.forEach((p,pi)=>{p.split('*').forEach((seg,i)=>seg.split(/\s+/).filter(Boolean).forEach(w=>all.push({w,b:i%2?1:0,pi})));});
  const tot=all.reduce((a,x)=>a+syl(x.w),0);let c=s0;all.forEach(x=>{x.t=c;c+=(e0-s0)*syl(x.w)/tot;});
  parts.forEach((p,pi)=>{const ws=all.filter(x=>x.pi===pi);C.push({id:C.length,s:ws[0].t,words:ws});});});
 window.CHUNKS=C;
 window.wt=(frag,after=0)=>{for(const c of C)for(const x of c.words)if(x.t>=after-0.01&&x.w.toLowerCase().startsWith(frag.toLowerCase()))return x.t;throw new Error('no word '+frag);};})();
