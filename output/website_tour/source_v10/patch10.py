# v10: "tools analisis SPSS dan SmartPLS" shows the real SPSS / SmartPLS software products, not Jasa Olah Data
s=open('video9.html').read()
R=[('ResearchQ brand film v9','ResearchQ brand film v10'),
 ("[31.65,33.35,'carousel',[[31.65,33.4,28,80]],{d:'y'}]","[31.65,33.35,'katalog',[[31.65,33.4,264,280]],{d:'y'}]"),
 ("[33.35,35.1,'carousel',[[33.35,35.15,176,226]],{d:'x'}]","[33.35,35.1,'katalog',[[33.35,35.15,304,318]],{d:'x'}]"),
]
for a,b in R:
    assert s.count(a)==1,a
    s=s.replace(a,b)
open('video10.html','w').write(s)
