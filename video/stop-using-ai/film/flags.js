// Waving flags for the countries the VO names. Flags: flag-icons 7.10.0 (MIT), see flags/SOURCE.md
// The flag is cut into vertical strips; each strip rides a travelling sine wave, fixed at the pole side.
const FLG=(c,x,y,w,m)=>{const h=Math.round(w*.75),n=30,sw=w/n;return `<div class="a fl" data-fm="${m}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform-origin:0 50%;opacity:0;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))">`+Array.from({length:n},(_,i)=>`<div style="position:absolute;left:${(i*sw).toFixed(2)}px;top:0;width:${(sw+.7).toFixed(2)}px;height:${h}px;background:url(flags/${c}.svg) ${(-i*sw).toFixed(2)}px 0/${w}px ${h}px no-repeat"></div>`).join('')+`</div>`};
const waveFlags=(el,t)=>el.querySelectorAll('.fl').forEach(f=>{const m=+f.dataset.fm,p=E(t,m,.55),s=f.children,n=s.length,A=mix(10,3.5,cl((t-m)/1.8))*f.offsetHeight/90;
 f.style.opacity=cl((t-m)*6);f.style.transform=`scale(${mix(.5,1,p)}) rotate(${mix(-10,0,p)}deg)`;
 for(let i=0;i<n;i++){const k=i/(n-1),ph=k*Math.PI*1.7-(t-m)*6.5;s[i].style.transform=`translateY(${(Math.sin(ph)*A*k).toFixed(2)}px)`;s[i].style.filter=`brightness(${(1+.18*Math.cos(ph)*k).toFixed(3)})`}});
