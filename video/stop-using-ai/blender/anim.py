"""Animated 3D shots. usage: python anim.py OUTDIR SHOT FPS W H SPP PART NPARTS   (scene built once, only transforms move)"""
import sys,os,time
A=sys.argv[:];OUTD,SHOT,FPS,WW,HH,SP,PART,NP=A[1],A[2],float(A[3]),A[4],A[5],A[6],int(A[7]),int(A[8])
sys.argv=['x',OUTD,WW,HH,SP];exec(open(os.path.join(os.path.dirname(os.path.abspath(A[0])),'sets.py')).read())
sc=reset();sc.render.use_persistent_data=True;sc.cycles.max_bounces=4;sc.cycles.adaptive_threshold=.06
def aim(o,p,t):o.location=p;o.rotation_euler=(V(t)-V(p)).to_track_quat('-Z','Y').to_euler()
def o5(x):x=min(1,max(0,x));return 1-(1-x)**4
if SHOT=='blocks':            # shot 01: 0.0-4.0, the viewpoint travels, blocks stay still
    T0,T1=0,4.0;persp(0);C=sc.camera
    def upd(t):
        a=math.radians(mix(-66,-55,t/4.0));c=Matrix.Rotation(a,3,'Z')@V((0,-17,.6));c.z=mix(3.3,2.95,t/4);aim(C,c,(0,0,0))
elif SHOT in('puse','psix'):  # one hundred people; colour marks the share
    T0,T1={'puse':(34.72,37.86),'psix':(53.9,59.8)}[SHOT]
    world('#E9EBEE',.8);cyc(mat('#E2E4E8',.6),y=22);G=[]
    m=bpy.data.materials.new('person');m.use_nodes=True;nt=m.node_tree;oi=nt.nodes.new('ShaderNodeObjectInfo');bs=nt.nodes['Principled BSDF'];nt.links.new(oi.outputs['Color'],bs.inputs['Base Color']);bs.inputs['Roughness'].default_value=.42
    def lin(h):return tuple((lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2],16)/255) for i in(1,3,5))
    PALE,NAVY,LB,EB=map(lin,('#C9CED6','#15243A','#7FA0E6','#1F5BFF'))
    for i in range(100):
        r,c=i//10,i%10;x,y=(c-4.5)*.80,(r-4.5)*.80;b=cyl((x,y,.31),.17,.60,m,.06,32);h=sph0((x,y,.80),.165,m);G.append((b,h))
    C=cam((-6,-11,9),(0,0,0),{'puse':43,'psix':41}[SHOT]);light((-8,-4,10),(0,0,0),5,1100);light((9,3,8),(0,0,0),6,450,'#C9DAFF')
    def upd(t):
        q=(t-T0)/(T1-T0)
        for i,g in enumerate(G):
            if SHOT=='puse':st,k=(35.25+(i//10)*.085+(i%10)*.014,NAVY) if i<60 else (36.2+(i-60)*.02,LB);on=i<75
            else:st,k,on=54.75+i*.06,EB,i<6
            p=o5((t-st)/.4) if on else 0;col=tuple(mix(a,b,p) for a,b in zip(PALE,k))+(1,)
            for o in g:o.color=col
        if SHOT=='puse':aim(C,(mix(-6.6,-5.5,ease(q)),-12.2,mix(9.2,8.5,ease(q))),(-1.75,-.3,.3))
        else:
            e=o5((t-T0)/6.5);aim(C,(mix(-5.4,-6.0,e),mix(-12.4,-11.2,e),mix(6.9,5.9,e)),(-2.35,-1.0,.35))
else:                         # one hundred adults
    T0,T1={'use':(34.72,37.80),'wide':(48.95,53.0),'six':(53.0,59.8)}[SHOT]
    world('#0A1322',.32);cyc(mat('#0E1A2C',.5,bump=.04),y=14)
    w=mat(WHITE,.4);d=mat('#27364C',.6);h=mat(SOFT,.4);b=mat(BLUE,.25,coat=.5);T=[];U=[]
    for i in range(100):
        r,c=i//10,i%10;x=(c-4.5)*.82;y=(r-4.5)*.82;T.append(box((x,y,.08),(.5,.5,.16),d,.06))
        if SHOT=='use' and i<75:U.append((i,box((x,y,-1),(.5,.5,.62),w if i<60 else h,.07),.62))
        if SHOT=='six' and i<6:U.append((i,box((x,y,-1),(.5,.5,1.05),b,.07),1.05))
    C=cam((-6,-11,9),(0,0,0),{'use':42,'wide':44,'six':50}[SHOT]);light((-6,-4,9),(0,0,0),4,950);light((8,2,5),(0,0,0),4,300,SOFT);light((0,10,6),(0,0,0),6,320,'#5D86E0')
    if SHOT=='six':C.data.dof.use_dof=True;C.data.dof.aperture_fstop=2.4
    TS=float(os.environ.get('TSIX','54.8'))
    def upd(t):
        q=(t-T0)/(T1-T0)
        for i,o,z in U:
            if SHOT=='use':st=35.30+(i//10)*.075+(i%10)*.012 if i<60 else 36.2+(i-60)*.018;p=o5((t-st)/.55)
            else:p=o5((t-TS-i*.045)/.7)
            o.location.z=mix(-z/2-.02,z/2,p);T[i].location.z=mix(.08,-.1,p)
        if SHOT=='use':aim(C,(mix(-6.9,-5.6,ease(q)),-11.6,mix(9.6,8.9,ease(q))),(-1.9,-.35,0))
        elif SHOT=='wide':aim(C,(mix(-5.6,-4.7,q),mix(-12.6,-11.6,q),mix(8.4,7.4,q)),(-1.5,-.3,0))
        else:
            e=o5((t-T0)/6.8);p=V((mix(-3.4,-4.5,e),mix(-10.4,-9.0,e),mix(5.6,4.3,e)));aim(C,p,(-1.0,-1.7,.3));C.data.dof.focus_distance=(V((-1.4,-3.7,.7))-p).length
os.makedirs(OUTD,exist_ok=True);N=round((T1-T0)*FPS)+1;sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=95
for f in range(int(os.environ.get('START',PART)),min(N,int(os.environ.get('STOP','99999'))),NP):
    out=f'{OUTD}/{f:04d}.jpg'
    if os.path.exists(out):continue
    t=time.time();upd(T0+f/FPS);sc.render.filepath=out;bpy.ops.render.render(write_still=True);print('F',SHOT,f,N,round(time.time()-t,1),flush=True)
