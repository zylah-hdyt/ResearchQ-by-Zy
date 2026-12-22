#!/usr/bin/env python3
"""python3 -I mix.py silent.mp4 out.mp4 : adds SFX cues (timed to index.html scenes) and masters to -14 LUFS / TP -1.5."""
import subprocess, sys, os
S = '/home/user/ResearchQ-by-Zy/video/sfx/user/'
# (time s, file, gain dB)
C = [(0.15,'whoosh.wav',-4),(0.30,'pop.wav',-4),(0.46,'pop.wav',-4),(1.50,'tick.wav',-8),
     (3.40,'swoosh.wav',-4),(3.62,'thump.wav',-5),(3.88,'thump.wav',-5),(4.05,'ticks.wav',-6),
     (7.00,'whoosh.wav',-4),(7.45,'pop.wav',-5),(7.85,'pop.wav',-5),(8.25,'pop.wav',-5),
     (10.60,'swoosh.wav',-4),(11.55,'keys.wav',-5),(13.25,'click.wav',-3),(13.80,'ping.wav',-5),
     (15.00,'whoosh.wav',-4),(16.0,'pop.wav',-6),(16.2,'pop.wav',-6),(16.4,'pop.wav',-6),(16.55,'pop.wav',-6),(16.8,'pop.wav',-6),(16.9,'pop.wav',-6),
     (18.60,'swoosh.wav',-4),(18.95,'pop.wav',-6),(19.07,'pop.wav',-6),(19.19,'pop.wav',-6),(19.31,'pop.wav',-6),(19.43,'pop.wav',-6),(19.55,'pop.wav',-6),(19.67,'pop.wav',-6),(19.79,'pop.wav',-6),
     (22.60,'whoosh.wav',-4),(24.30,'click.wav',-2),(25.50,'ding.wav',-3),(25.62,'shimmer.wav',-10),
     (27.20,'swoosh.wav',-4),(27.35,'pop.wav',-4)]
ins=[]; fc=[]
for i,(t,f,g) in enumerate(C):
    ins += ['-i', S+f]
    fc.append(f'[{i+1}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={g}dB,adelay={int(t*1000)}|{int(t*1000)}[a{i}]')
mix=''.join(f'[a{i}]' for i in range(len(C)))
DUR=29.6
base=';'.join(fc)+f';{mix}amix=inputs={len(C)}:normalize=0,apad=whole_dur={DUR},atrim=0:{DUR}[mx]'
import json,re
p1=subprocess.run(['ffmpeg','-nostats','-i',sys.argv[1]]+ins+['-filter_complex',base+';[mx]loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json[o]','-map','[o]','-f','null','-'],capture_output=True,text=True).stderr
m=json.loads(p1[p1.rfind('{'):p1.rfind('}')+1])
ln=f"loudnorm=I=-14:TP=-1.5:LRA=7:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true"
subprocess.run(['ffmpeg','-y','-v','error','-i',sys.argv[1]]+ins+['-filter_complex',base+f';[mx]{ln}[aout]','-map','0:v','-map','[aout]','-c:v','copy','-c:a','aac','-b:a','192k','-t',str(DUR),sys.argv[2]],check=True)
r=subprocess.run(['ffmpeg','-nostats','-i',sys.argv[2],'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr
print(r[r.rfind('Integrated loudness'):])
