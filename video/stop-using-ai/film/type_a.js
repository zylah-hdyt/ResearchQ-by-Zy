// Dynamic typography, 0:00 to 4:00. Same rule as type.js: the picture decides where the words go.
const INK='color:#14181F;',redo=(t0,t1,o)=>{swap(t0,t1);add(t0,t1,o)};
// 0:09 : three ways to learn, three positions: on the carpet, at the end of the corridor, above the page
redo(9.0,12.35,foot('aisle',1.02,1.05,scrim('radial-gradient(900px 460px at 50% 84%,rgba(5,8,14,.84) 20%,transparent)')+C(700,`font-size:46px;${W5}`,'How we used to learn',9.8)+C(765,'font-size:210px','Books',11.35)));
redo(12.35,14.2,foot('corridor_b',1.0,1.09,scrim('radial-gradient(1000px 520px at 50% 50%,rgba(5,8,14,.72) 25%,rgba(5,8,14,.25))')+C(400,'font-size:230px','Classes',12.5)));
redo(14.2,16.4,foot('readers',1.02,1.06,scrim('radial-gradient(1200px 640px at 16% 20%,rgba(5,8,14,.84),transparent 78%)')+M(110,130,'font-size:124px','Someone',14.35)+M(110,262,'font-size:124px','who knew more',14.7)));
// 0:22 : in the night sky
redo(22.0,26.0,foot('train',1.0,1.05,scrim('linear-gradient(180deg,rgba(5,8,14,.6),transparent 46%)')+C(200,'font-size:148px','Faster than we realize',24.0)));
// 0:34 : the big share fills the frame, the small one sits to the side
redo(34.72,37.86,foot('over',1.0,1.38,scrim('rgba(5,8,14,.66)')+`<div class="a h" style="left:0;width:1920px;justify-content:center;top:270px;font-size:400px;letter-spacing:-.06em;display:flex"><div class="mk"><div data-m="35.42">60</div></div><div class="mk" style="margin-left:-.06em"><div data-m="36.2">–75%</div></div></div>`+C(745,`font-size:60px;${W5}`,'of adults have used generative AI',35.75)+C(980,`font:500 30px/1.35 IN;letter-spacing:-.01em;color:${SW}`,'Most OECD countries. OECD, 2026',36.4),'78% 72%'));
// 0:41 : on the bare bench
redo(41.5,44.62,foot('lab_b',1.0,1.05,M(90,530,`font-size:82px;${INK}`,'No longer',42.55)+M(90,622,`font-size:82px;${INK}`,'an experiment',42.95),'70% 40%'));
// 0:52 : no text, the crowd says it
redo(51.9,53.9,foot('square',1.0,1.16,'','62% 60%'));
redo(53.9,59.8,foot('night',1.0,1.5,scrim('linear-gradient(270deg,rgba(5,8,14,.9) 14%,rgba(5,8,14,.6) 36%,transparent 62%)')+R(110,330,'font-size:340px;letter-spacing:-.06em','6%',54.85)+R(120,700,`font-size:56px;line-height:1.22;${W5}`,'use AI for work<br>every single day',56.0)+R(120,985,`font:500 30px/1.35 IN;letter-spacing:-.01em;color:${SW}`,'OECD country average, 2026',56.4),'30% 74%'));
// 1:13 : new on the paper, old in the machine
redo(73.55,78.1,foot('typewriter',1.02,1.1,scrim('linear-gradient(0deg,rgba(5,8,14,.9) 10%,rgba(5,8,14,.5) 32%,transparent 50%)')+M(110,78,`font-size:86px;${INK}`,'New technology',75.3)+R(110,850,'font-size:150px','Same old thinking',76.5),'50% 45%'));
// 1:18 : on the hillside
redo(78.1,81.05,foot('campus',1.0,1.1,scrim('linear-gradient(170deg,rgba(5,8,14,.86) 6%,rgba(5,8,14,.4) 24%,transparent 40%)')+M(110,96,'font-size:120px','AI in education',79.4),'50% 60%'));
// 2:06 : over the near roofs, right
redo(126.0,130.2,foot('village',1.0,1.16,scrim('radial-gradient(1300px 760px at 92% 92%,rgba(5,8,14,.9),transparent 78%)')+R(110,690,'font-size:124px','Developing',128.7)+R(110,822,'font-size:124px','economies too',129.05),'20% 40%'));
// 2:19 : left of the phone
redo(139.45,144.75,foot('phone',1.0,1.14,scrim('linear-gradient(90deg,rgba(5,8,14,.88) 14%,rgba(5,8,14,.6) 30%,transparent 48%)')+M(110,372,`font-size:46px;${W5}`,'Having access',140.0)+M(110,428,`font-size:46px;${W5}`,'is not the same as',141.5)+M(110,520,'font-size:96px','knowing how',142.65)+M(110,624,'font-size:96px','to use it',143.0),'62% 50%'));
// 2:43
swap(162.95,167.75);
scene(162.95,167.75,CH,C(400,'font-size:230px','Is that wrong?',163.25,164.4)+C(360,'font-size:230px','Not necessarily.',164.62)+C(660,`font-size:64px;${DIM}`,'AI is designed to help us.',166.0),{org:'50% 50%',z:1.06});
// 2:47 : on the dark shelf between the rows
redo(167.75,172.75,foot('vend',1.0,1.1,scrim('linear-gradient(180deg,transparent 30%,rgba(5,8,14,.9) 44%,rgba(5,8,14,.9) 56%,transparent 70%)')+C(462,'font-size:128px','Only the final result',171.0),'50% 50%'));
// 2:52 : wall to wall
redo(172.75,175.05,foot('vend_b',1.02,1.12,scrim('rgba(5,8,14,.62)')+C(400,'font-size:216px;letter-spacing:-.055em','An answer machine',173.85)));
// 2:55 : on the table, under the sheet
redo(175.05,179.2,foot('sketch',1.0,1.12,scrim('linear-gradient(0deg,rgba(5,8,14,.9) 10%,rgba(5,8,14,.5) 22%,transparent 36%)')+C(885,'font-size:112px','A tool to explore ideas',176.4),'50% 20%'));
// 3:09 : one row, three columns
swap(189.3,192.6);
scene(189.3,192.6,NV,C(170,'font-size:210px','Three shifts',189.4)+[['Ask better','questions'],['Delegate','intelligently'],['Think','critically']].map((x,i)=>{const X=110+i*600,m=190.6+i*.3;return M(X,560,'font-size:72px;color:#9DB8E8',i+1,m)+M(X,670,'font-size:84px',x[0],m+.05)+M(X,770,'font-size:84px',x[1],m+.1)}).join(''),{org:'50% 50%',z:1.04});
// 3:12, 3:47 : chapters read corner to corner, like the third one
const chapter=(t0,t1,a,b,m,s=190)=>{swap(t0,t1);scene(t0,t1,NV,M(110,120,'font-size:150px','From',m[0])+`<div class="fa">`+M(110,280,'font-size:190px',a,m[1])+`</div>`+R(110,650,'font-size:150px','to',m[2])+R(110,840-s*.22,`font-size:${s}px`,b,m[3]),{org:'50% 50%',z:1.03,tk(t,el){$('.fa',el).style.opacity=mix(1,.42,cl((t-m[3])*3))}})};
chapter(192.6,196.75,'answer seeker','question asker',[192.45,193.4,194.4,194.75]);
chapter(227.0,231.85,'doing everything','delegating intelligently',[226.85,228.35,229.1,229.55],164);
// 3:28 : the second line steps away from the first
swap(208.05,210.75);
scene(208.05,210.75,CH,M(110,300,'font-size:170px','Or approach it',208.15)+R(110,540,'font-size:250px;letter-spacing:-.055em','differently',208.75),{org:'50% 50%',z:1.05});
// 3:44 : written on the sheet between them
redo(224.35,227.0,foot('team',1.0,1.08,M(618,560,`width:600px;text-align:center;font-size:96px;${INK}`,'Expand how',225.1)+M(618,664,`width:600px;text-align:center;font-size:96px;${INK}`,'you think',225.5),'48% 60%'));
// 3:51 : on the white wall
redo(231.85,234.25,foot('hand',1.0,1.08,M(110,96,`font-size:136px;${INK}`,'Done by hand',232.9),'50% 70%'));
