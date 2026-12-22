// node shot.js : renders variants a, b, c of th.html to out/sem/ (1280x720)
const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}}),out=path.join(__dirname,'../../out/sem/');
for(const [v,n] of [['a','salah_pilih'],['b','pilih_yang_mana'],['c','jangan_asal_pilih']]){await p.goto('about:blank');await p.goto('file://'+__dirname+'/th.html#'+v);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out+'thumb_'+v+'_'+n+'.jpg',quality:93});}
await b.close();})();
