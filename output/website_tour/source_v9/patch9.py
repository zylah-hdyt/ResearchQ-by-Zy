# v9: brighter white background, no darkening effects
s=open('video8.html').read()
R=[('ResearchQ brand film v8','ResearchQ brand film v9'),
 ('--bg:#F5F7FC','--bg:#FCFDFF'),
 ('rgba(36,83,232,.09),rgba(36,83,232,0) 70%)','rgba(36,83,232,.045),rgba(36,83,232,0) 70%)'),
 ('rgba(36,83,232,.07),rgba(36,83,232,0) 70%)','rgba(36,83,232,.035),rgba(36,83,232,0) 70%)'),
 ('radial-gradient(rgba(15,23,42,.10) 1.7px','radial-gradient(rgba(15,23,42,.07) 1.7px'),
 ("$('#vig').style.opacity=(.6*(1-io2(P(t,17.8,24.2)))).toFixed(3)","$('#vig').style.opacity='0'"),
 ('const mood=t=>L(.62,1,io2(P(t,17.8,24.2)));','const mood=t=>1;'),
 ('scrim(t,r.th)','scrim(t,0)'),
 ('#F6F8FD 48%,#E4EAF6 100%','#F9FAFE 48%,#EDF1FA 100%'),

 ("[25.0,27.9,'intro',[[25.0,25.7,50,72],[25.7,27.95,72,106]],{z:1.07,dark:1}]","[25.0,27.9,'home',[[25.0,27.95,36,64]],{z:1.04}]"),
 ("[27.9,30.0,'intro',[[27.9,30.05,176,244]],{crop44:1,dark:1,d:'y'}]","[27.9,30.0,'home',[[27.9,30.05,312,336]],{d:'y'}]"),
 ("[39.7,41.1,'booking',[[39.7,41.15,195,195]],{hl:'ment',zoomTo:[540,845,1.2,760],d:'x'}]","[39.7,41.1,'booking',[[39.7,41.15,4,4]],{hl:'ment',d:'x'}]"),
 ("ment:[[263,790,817,900,39.78]]","ment:[[225,335,855,525,39.78]]"),

 ("[41.1,46.0,'olah',[[41.1,46.0,925,1012]],{d:'y'}]","[41.1,46.0,'olah',[[41.1,46.0,986,1046]],{d:'y'}]"),

 ("#black{background:#0B0A09","#black{background:#FFFFFF"),
 ("[41.1,46.0,'olah',[[41.1,46.0,986,1046]],{d:'y'}]","[41.1,46.0,'olah',[[41.1,46.0,982,1016]],{d:'y'}]"),
]
for a,b in R:
    assert s.count(a)==1,a
    s=s.replace(a,b)
open('video9.html','w').write(s)
