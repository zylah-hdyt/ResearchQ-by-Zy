#!/usr/bin/env python3
"""python3 build.py : <lang>.txt (one line per English cue) + English timings -> out/opus56/opus56_<lang>.srt"""
import re,os,textwrap
H=os.path.dirname(os.path.abspath(__file__)); O=H+'/../../../out/opus56/'
cues=[b.split('\n') for b in open(O+'opus56_en.srt',encoding='utf-8').read().strip().split('\n\n')]
def sec(t): h,m,s=t.replace(',','.').split(':'); return int(h)*3600+int(m)*60+float(s)
def stamp(t): ms=round(t*1000); return '%02d:%02d:%02d,%03d'%(ms//3600000,ms//60000%60,ms//1000%60,ms%1000)
def wrap(s,lang):
    w={'ja':23,'ko':30}.get(lang,44)
    if len(s)<=w: return s
    if lang=='ja':
        mid=len(s)/2; br=[i+1 for i,c in enumerate(s[:-1]) if c in '、。？！はがをにでと' and not s[i+1] in '、。？！ー']
        k=min(br or [int(mid)],key=lambda i:abs(i-mid)); return s[:k]+'\n'+s[k:]
    br=[m.start() for m in re.finditer(' ',s)]; k=min(br,key=lambda i:abs(i-len(s)/2)); return s[:k]+'\n'+s[k+1:]
for lang in ('id','es','ja','ko','hi'):
    L=open(f'{H}/{lang}.txt',encoding='utf-8').read().strip().split('\n')
    assert len(L)==len(cues),(lang,len(L),len(cues))
    out=[];cps=[];long=0
    for n,(c,t) in enumerate(zip(cues,L)):
        a,b=map(sec,c[1].split(' --> ')); txt=wrap(t,lang)
        # give fast lines more screen time, never into the next cue
        nxt=sec(cues[n+1][1].split(' --> ')[0])-.02 if n+1<len(cues) else 418
        b=max(b,min(nxt,a+len(t)/{'ja':11,'ko':13}.get(lang,21))); cps.append(len(t)/(b-a)); long+=any(len(x)>{'ja':30,'ko':40}.get(lang,55) for x in txt.split('\n'))
        out.append(f'{c[0]}\n{stamp(a)} --> {stamp(b)}\n{txt}\n')
    open(f'{O}opus56_{lang}.srt','w',encoding='utf-8').write('\n'.join(out))
    cps.sort(); print(lang,len(L),'cues | chars/s median %.1f p90 %.1f max %.1f | long lines %d'%(cps[61],cps[109],cps[-1],long))
