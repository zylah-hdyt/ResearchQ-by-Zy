s=open('video6.html').read()
L=s.split('\n')
a=next(i for i,l in enumerate(L) if l.startswith('const TR6=['));b=next(i for i,l in enumerate(L) if l.startswith('const PR='))
L[a:b+1]=r"""const TR6=[
 {L:'A',poses:[[0.25,'technologist'],[2.62,'facepalming']],a:0.25,b:3.3,x:540,y:1640,h:640,in:'pop',out:'up',fade:1},
 {L:'A',poses:[[3.9,'shrugging']],a:3.9,b:9.0,x:840,y:1960,h:560,in:'b',out:'l'},
 {L:'A',poses:[[9.35,'raising_hand'],[11.28,'tipping_hand'],[13.02,'technologist'],[14.84,'student']],a:9.35,b:17.3,x:860,y:1960,h:500,in:'b',out:'l'},
 {L:'A',poses:[[17.84,'shrugging'],[23.58,'gesturing_ok']],a:17.9,b:24.95,x:540,y:1470,h:500,in:'pop',out:'shrink',fade:1},
 {L:'B',poses:[[43.95,'gesturing_ok']],a:43.95,b:45.05,x:900,y:1150,h:440,in:'r',out:'r',fade:1},
 {L:'B',poses:[[49.7,'tipping_hand']],a:49.7,b:99,x:870,y:1960,h:540,in:'b',out:'d',flip:1}];
const PR=new Proxy({},{get:()=>[256,256]});""".split('\n')
s='\n'.join(L)
def R(a,b):
    global s
    assert s.count(a)==1,a[:60];s=s.replace(a,b)
R('src="mascot/b_${p[1]}.png"','src="woman/woman_${p[1]}.png"')
R('<div class="mt" id="mt${i}"','<div class="mt${k.fade?\' fd\':\'\'}" id="mt${i}"')
R("scale(${(sc*(1+sq)).toFixed(4)},","scale(${(sc*(1+sq)*(k.flip?-1:1)).toFixed(4)},")
R("</style>",".fd img{-webkit-mask-image:linear-gradient(to bottom,#000 72%,transparent 98%);mask-image:linear-gradient(to bottom,#000 72%,transparent 98%)}\n</style>")
R('<title>ResearchQ brand film v6</title>','<title>ResearchQ brand film v7</title>')
open('video7.html','w').write(s);print('ok')
