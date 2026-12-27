const f=$('#f');S.forEach(s=>{s.el=document.createElement('div');s.el.className='sc';s.el.innerHTML=s.html;if(s.dk)s.el.style.color='#14181F';f.append(s.el)});f.insertAdjacentHTML('beforeend','<div class="wm"><img src="avatar.png">NotYourLecture</div>');
let last;window.render=async t=>{const s=S.find(s=>t>=s.t0-1e-6&&t<s.t1-1e-6)||S[S.length-1];if(last!=s){last&&(last.el.style.visibility='hidden');s.el.style.visibility='visible';last=s}if(s.tick)await s.tick(t,s.el,s);$('.wm').className='wm'+(s.dk?' dk':'');$('.wm').style.opacity=s.html?1:0};
window.SCN=S.map(s=>[s.t0,s.t1]);
