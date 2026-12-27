"""NotYourLecture 'Stop using AI like everyone else': 3D sets, Cycles.
usage: python sets.py OUT W H SPP name[:p] ...    p = 0..1 progress inside the set (animation-ready)"""
import bpy, math, sys, random
from mathutils import Vector, Matrix
V=Vector
OUT,W,H,SPP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4])
def lin(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple((x/12.92 if x<=.04045 else((x+.055)/1.055)**2.4) for x in c)+(1,)
NAVY,CHAR,WHITE,BLUE,SOFT='#0B1626','#15171B','#ECE9E2','#1F5BFF','#9DB8E8'
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene;s.render.engine='CYCLES';s.cycles.device='CPU';s.cycles.samples=SPP
    s.cycles.use_adaptive_sampling=True;s.cycles.adaptive_threshold=.03;s.cycles.use_denoising=True;s.cycles.denoiser='OPENIMAGEDENOISE'
    s.cycles.max_bounces=6;s.render.resolution_x=W;s.render.resolution_y=H;s.render.threads_mode='FIXED';s.render.threads=THREADS
    s.view_settings.view_transform='AgX'
    try:s.view_settings.look='AgX - Medium High Contrast'
    except Exception:pass
    s.world=bpy.data.worlds.new('w');s.world.use_nodes=True
    return s
import os;THREADS=int(os.environ.get('TH','4'))
def world(c,k=1):
    b=bpy.context.scene.world.node_tree.nodes.get('Background')
    if not b:
        nt=bpy.context.scene.world.node_tree;b=nt.nodes.new('ShaderNodeBackground');o=nt.nodes.new('ShaderNodeOutputWorld');nt.links.new(b.outputs[0],o.inputs[0])
    b.inputs[0].default_value=lin(c);b.inputs[1].default_value=k
def mat(c,rough=.5,metal=0,emit=0,trans=0,coat=0,ior=1.45,bump=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;nt=m.node_tree;b=nt.nodes.get('Principled BSDF');I=b.inputs
    I['Base Color'].default_value=lin(c);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['IOR'].default_value=ior
    I['Transmission Weight'].default_value=trans;I['Coat Weight'].default_value=coat
    if emit:I['Emission Color'].default_value=lin(c);I['Emission Strength'].default_value=emit
    if bump:
        n=nt.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=60;n.inputs['Detail'].default_value=8
        u=nt.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=bump;u.inputs['Distance'].default_value=.02
        nt.links.new(n.outputs[0],u.inputs['Height']);nt.links.new(u.outputs[0],I['Normal'])
    return m
def add(o,m):
    o.data.materials.clear();o.data.materials.append(m);return o
MESH={}
def box(p,s,m,bev=.03,rot=(0,0,0)):
    k=(tuple(round(x,4) for x in s),bev,m.name)
    if k in MESH:
        o=bpy.data.objects.new('b',MESH[k]);bpy.context.collection.objects.link(o)
    else:
        bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=s;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        if bev:
            md=o.modifiers.new('b','BEVEL');md.width=min(bev,min(s)*.45);md.segments=4;bpy.ops.object.modifier_apply(modifier='b');bpy.ops.object.shade_auto_smooth(angle=.6)
        add(o,m);MESH[k]=o.data
    o.location=p;o.rotation_euler=rot;return o
def cyl(p,r,h,m,bev=.02,v=64):
    k=('c',r,h,bev,m.name)
    if k in MESH:
        o=bpy.data.objects.new('c',MESH[k]);bpy.context.collection.objects.link(o)
    else:
        bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=h,vertices=v);o=bpy.context.object
        md=o.modifiers.new('b','BEVEL');md.width=bev;md.segments=4;md.limit_method='ANGLE';bpy.ops.object.modifier_apply(modifier='b');bpy.ops.object.shade_auto_smooth(angle=.6)
        add(o,m);MESH[k]=o.data
    o.location=p;return o
def sph(p,r,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=p,segments=64,ring_count=32);o=bpy.context.object;bpy.ops.object.shade_smooth();return add(o,m)
def light(p,t,size,e,c='#FFFFFF',sy=None):
    d=bpy.data.lights.new('l','AREA');d.energy=e;d.size=size;d.color=lin(c)[:3]
    if sy:d.shape='RECTANGLE';d.size_y=sy
    o=bpy.data.objects.new('l',d);bpy.context.collection.objects.link(o);o.location=p;o.rotation_euler=(V(t)-V(p)).to_track_quat('-Z','Y').to_euler();return o
def cam(p,t,lens=50,f=None,focus=None):
    d=bpy.data.cameras.new('c');d.lens=lens;o=bpy.data.objects.new('c',d);bpy.context.collection.objects.link(o);o.location=p
    o.rotation_euler=(V(t)-V(p)).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=o
    if f:d.dof.use_dof=True;d.dof.aperture_fstop=f;d.dof.focus_distance=(V(focus or t)-V(p)).length
    return o
def cyc(m,y=9,z=0):
    """seamless studio floor and back wall"""
    n=16;vs=[];fs=[];pr=[(-30,0)]+[(y-4+4*math.sin(a),4-4*math.cos(a)) for a in [i/n*math.pi/2 for i in range(n+1)]]+[(y,40)]
    for q,h in pr:
        vs+=[(-60,q,z+h),(60,q,z+h)]
    fs=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(pr)-1)]
    me=bpy.data.meshes.new('cy');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('cy',me);bpy.context.collection.objects.link(o)
    for p in me.polygons:p.use_smooth=True
    return add(o,m)
def pts(L):
    from bpy_extras.object_utils import world_to_camera_view as w2c
    bpy.context.view_layer.update();sc=bpy.context.scene
    print('PTS',[(round(q.x*1920),round((1-q.y)*1080)) for q in (w2c(sc,sc.camera,V(x)) for x in L)],flush=True)
FONT='/home/user/ResearchQ-by-Zy/video/stop-using-ai/blender/Inter-SemiBold.ttf'
def ease(x):x=min(1,max(0,x));return x*x*(3-2*x)
def mix(a,b,p):return a+(b-a)*p
# ---------- the recurring object: 3D question mark made of blocks; reads only from one angle ----------
QM=["..#####..",".#######.","###...###","##.....##",".......##","......###","....####.","...###...","...##....","...##....",".........","...##....","...##...."]
def qblocks():
    return [(c-4,6-r) for r,row in enumerate(QM) for c,x in enumerate(row) if x=='#']
def persp(p,yaw0=-62,yaw1=0,spread=1.0,light_bg=False,lens=50,ansmat=None):
    world('#0A1322' if not light_bg else '#C9D3E3',.25 if not light_bg else .8)
    cyc(mat(NAVY if not light_bg else '#D9DDE4',.55,bump=.05),y=16,z=-4.6)
    w=mat(WHITE,.42,bump=.04);b=mat(BLUE,.3,coat=.4)
    eye=V((0,-17,.6));ctr=V((0,0,0));random.seed(4)
    for i,(x,z) in enumerate(qblocks()):
        q=V((x*.5,0,z*.5));k=1+random.uniform(-.36,.34)*spread   # slide along the ray from the eye: identical silhouette from the eye
        pos=eye+(q-eye)*k;box(pos,(.49*k,.49*k,.49*k),b if z<-3 else w,.03)
    a=math.radians(mix(yaw0,yaw1,ease(p)));R=Matrix.Rotation(a,3,'Z');c=R@eye;c.z=mix(3.2,.6,ease(p))
    cam(c,(0,0,0),lens);light((-7,-7,9),(0,0,0),5,1500);light((9,-3,4),(0,0,0),4,500,SOFT);light((3,9,8),(0,2,0),6,700,'#7EA2F0')
def s_persp(p):persp(p)
def s_perspend(p):persp(p,40,0,light_bg=True)
# ---------- 100 adults, one peg each ----------
def pegs(p,mode):
    world('#0A1322',.3);cyc(mat('#0E1A2C',.5,bump=.04),y=14)
    w=mat(WHITE,.4);d=mat('#27364C',.6);h=mat(SOFT,.4);b=mat('#1F5BFF',.25,coat=.5)
    for i in range(100):
        r,c=i//10,i%10;x=(c-4.5)*.82;y=(r-4.5)*.82;n=r*10+c
        up=ease(p*2.2-n/100)
        if mode=='use':
            m=w if n<60 else(h if n<75 else d);z=.62 if n<60 else(.62 if n<75 else .16)
        else:
            m=b if n<6 else d;z=1.05 if n<6 else .16
        z=.12+(z-.12)*up;box((x,y,z/2),(.5,.5,round(z,3)),m,.07)
    if mode=='use':cam((mix(-6.5,-4.5,ease(p)),-11.6,9.2),(-1.9,-.35,0),42)
    else:cam((mix(-3.2,-4.4,ease(p)),-9.2,4.6),(-.6,-1.6,.3),52,2.0,(-1.8,-3.7,.8))
    light((-6,-4,9),(0,0,0),4,900);light((8,2,5),(0,0,0),4,300,SOFT);light((0,10,6),(0,0,0),6,300,'#5D86E0')
def s_pegsuse(p):pegs(p,'use')
def s_pegswork(p):pegs(p,'work')
# ---------- country columns, heights = survey values ----------
def s_columns(p):
    world('#0A1322',.3);cyc(mat('#111C2D',.5,bump=.04),y=10)
    w=mat(WHITE,.42,bump=.03);b=mat(BLUE,.28,coat=.5);g=mat('#8E9BB0',.5)
    for i,v in enumerate((95,90,89,67,67)):
        h=max(.05,v/100*4.2*ease(p*1.8-i*.16));box(((i-2)*1.75,0,h/2),(1.1,1.1,h),b if i==0 else(w if i<3 else g),.05)
    C=cam((mix(1.2,-.5,ease(p)),-14.5,2.9),(0,0,1.9),44);pts([((i-2)*1.75,-.55,h) for i in range(5) for h in (0,(95,90,89,67,67)[i]/100*4.2)]);light((-7,-6,9),(0,0,2),4,1300);light((8,-2,5),(0,0,2),4,350,SOFT);light((0,7,8),(0,0,2),6,500,'#5D86E0')
# ---------- the answer machine: one slot, identical sheets ----------
def s_machine(p):
    world('#0D1118',.3);cyc(mat(CHAR,.5,bump=.05),y=9)
    body=mat('#5A626E',.38,metal=.55);pap=mat('#EFECE5',.75);dark=mat('#050607',.8);b=mat(BLUE,.3,emit=3)
    box((0,1.0,1.9),(4.4,2.2,3.8),body,.22);box((0,-.12,1.62),(2.7,.1,.16),dark,.03);box((1.75,-.12,3.2),(.16,.05,.16),b,.03)
    n=int(3+p*22)
    for i in range(n):
        random.seed(i);box((random.uniform(-.05,.05),-1.35+random.uniform(-.05,.05),.03+i*.045),(2.3,1.65,.02),pap,.004,(0,0,random.uniform(-.05,.05)))
    f=(p*22)%1;f=.55 if p in(.6,1) else f
    box((0,-.15-f*.8,1.62-f*.12),(2.3,1.65,.015),pap,.004,(-.1-f*.12,0,0))
    cam((mix(6.4,4.6,ease(p)),-10.8,4.3),(0,-.1,1.55),46,4,(0,-1,1.4));light((-6,-8,6),(0,0,1.6),5,1500);light((7,-1,4),(0,0,1.5),3,350,SOFT);light((0,6,7),(0,1,3),5,500,'#5D86E0')
# ---------- delegation line: cards travel, one gate is held by a person ----------
def s_gate(p):s_line(.7,'gate',p)
def s_over(p):s_line(.35,'over',p)
def s_line(p,view=None,q0=0):
    world('#0A1322',.35);cyc(mat('#101B2C',.5,bump=.04),y=12)
    belt=mat('#1B2738',.6);st=mat('#C8CDD6',.35,metal=.3);w=mat(WHITE,.45);b=mat(BLUE,.28,coat=.5);rail=mat('#7C889C',.3,metal=.9)
    box((0,0,.45),(22,1.5,.14),belt,.04);box((0,-.8,.5),(22,.07,.2),rail,.02);box((0,.8,.5),(22,.07,.2),rail,.02)
    for i in range(12):
        for y in(-.6,.6):cyl((i*1.9-10.4,y,.2),.05,.42,rail,.01,24)
    for i,x in enumerate((-4.6,-1.2,2.2)):
        for y in(-1.05,1.05):box((x,y,1.25),(.5,.24,1.9),st,.06)
        box((x,0,2.3),(.5,2.35,.32),st,.08)
    x=5.9
    for y in(-1.05,1.05):box((x,y,1.45),(.62,.28,2.3),b,.07)
    box((x,0,2.72),(.62,2.45,.36),b,.09)
    for i in range(9):
        q=-9.5+((i*2.15+p*4.3)%19.4);box((q,0,.62),(1.25,.95,.09),w,.03);box((q-.28,0,.675),(.4,.62,.02),mat('#B9C3D4',.6),.004)
    if view=='gate':cam((mix(1.6,2.2,q0),-7.2,2.6),(5.3,.1,1.35),40,3.2,(5.6,-.9,1.3))
    elif view=='over':cam((.6,-.01,mix(13,17,q0)),(.6,0,0),42)
    else:cam((mix(-5.2,-1.2,ease(p)),-10.2,5.2),(mix(-.6,2.6,ease(p)),0,1.0),42)
    light((-6,-6,8),(0,0,1),4,1100);light((9,-4,6),(4,0,1),4,600,SOFT);light((0,8,7),(0,0,1),6,500,'#5D86E0')
# ---------- one answer, taken apart: claim / evidence / assumption ----------
def s_layers(p):
    world('#0B1626',.45);cyc(mat('#0F1B2D',.5,bump=.04),y=12,z=-2.25)
    e=ease(p);ink=mat('#3A475C',.7);b=mat(BLUE,.3,coat=.3);pap=mat('#F1EEE7',.6);gl=mat('#BFD2F5',.08,trans=.86,ior=1.2);am=mat('#8C9AB2',.6)
    M=Matrix.Rotation(math.radians(38),4,'Z')
    def put(x,z,w,h,layer,m,t=.05):
        q=M@V((x,(layer-1)*mix(.12,2.1,e),z));o=box(q,(w,t,h),m,.015);o.rotation_euler=M.to_euler();return o
    put(0,0,3.3,4.4,2,am,.07);put(0,0,3.3,4.4,1,gl,.06);put(0,0,3.3,4.4,0,pap,.06)
    for i,(z,w) in enumerate(((1.6,2.4),(1.15,2.7),(.7,2.1))):put(-1.42+w/2,z,w,.17,-.03,b if i==0 else ink,.02)
    for i,(z,w) in enumerate(((.05,2.6),(-.4,2.2),(-.85,2.7),(-1.3,1.6))):put(-1.42+w/2,z,w,.12,-.03,ink,.02)
    for x,z in((-.85,.9),(.35,.9),(-.85,-.7),(.35,-.7)):put(x,z,.95,1.15,.96,b if (x,z)==(-.85,.9) else mat('#E9EDF5',.5),.05)
    for x,z,r in((-.8,1.2,.5),(.6,.2,.72),(-.6,-1.2,.6)):put(x,z,r,r,1.94,mat('#2A374B',.7),.05)
    cam((mix(3.2,-2.2,e),-12.6,2.6),(0,0,-.1),46);light((-7,-6,8),(0,0,0),4,1200);light((8,-5,3),(0,0,0),4,500,SOFT);light((2,8,6),(0,0,0),6,600,'#5D86E0')
# ---------- 319 people, 936 examples: exact counts ----------
def s_count319(p):
    world('#E4E7EC',.75);cyc(mat('#DDE0E5',.6),y=22)
    n=mat('#15243A',.45);b=mat(BLUE,.3)
    for i in range(319):
        r,c=i//29,i%29
        if i/319>p*1.4:break
        x=(c-14)*.52;y=(r-5)*.62;cyl((x,y,.24),.13,.46,n,.05,32);sph0((x,y,.62),.125,n)
    cam((mix(-7,-4,ease(p)),-13.5,8.2),(0,-.2,0),46);light((-8,-4,10),(0,0,0),5,1200);light((9,3,8),(0,0,0),6,500,'#C9DAFF')
def sph0(p,r,m):
    k=('s',r,m.name)
    if k in MESH:
        o=bpy.data.objects.new('s',MESH[k]);bpy.context.collection.objects.link(o);o.location=p
    else:o=sph(p,r,m);MESH[k]=o.data
    return o
def s_count936(p):
    world('#E4E7EC',.75);cyc(mat('#D5D9E0',.6),y=30)
    w=mat('#FBFAF7',.55);b=mat(BLUE,.35);k=0
    for r in range(26):
        for c in range(36):
            if k/936>p*1.4:return_=1
            else:
                random.seed(k);box(((c-17.5)*.46,(r-12.5)*.62,.03+random.uniform(0,.05)),(.36,.5,.02),w,.004,(0,0,random.uniform(-.05,.05)));box(((c-17.5)*.46,(r-12.5)*.62+.14,.052+random.uniform(0,0)+.05),(.24,.05,.01),b if k%7==0 else mat0('#8390A6'),0)
            k+=1
    cam((mix(-9,-6,ease(p)),-13,7.4),(0,-1.4,0),40,2.8,(-1,-4,0));light((-8,-4,10),(0,0,0),5,1200);light((9,3,8),(0,0,0),6,500,'#C9DAFF')
_m={}
def mat0(c):
    if c not in _m:_m[c]=mat(c,.6)
    return _m[c]
# ---------- doorways: one opening, then many ----------
def s_doors(p):
    e=ease(p);world('#DCE6F5',1.0);wall=mat('#EDEAE3',.7,bump=.05);fl=mat('#D8D6D0',.35,bump=.02);b=mat(BLUE,.35)
    bpy.ops.mesh.primitive_plane_add(size=120);add(bpy.context.object,fl)
    for k in range(7):
        y=k*4.2;ow=2.2+.25*k;oh=4.2+.45*k;off=(0,.5,-.6,.7,-.5,.6,0)[k]
        for s in(-1,1):box((off+s*(ow/2+8),y,6),(16,.7,12),wall,.02)
        box((off,y,oh+(12-oh)/2),(ow,.7,12-oh),wall,.02)
    cyl((0,mix(-3.2,.6,e),.42),.15,.8,b,.05,48);sph0((0,mix(-3.2,.6,e),1.0),.16,b)
    cam((.5,mix(-11.5,-7.5,e),1.75),(0,6,2.1),38);d=bpy.data.lights.new('s','SUN');d.energy=4.2;d.angle=.03;o=bpy.data.objects.new('s',d);bpy.context.collection.objects.link(o);o.rotation_euler=(math.radians(48),math.radians(18),math.radians(-38))
    light((0,34,8),(0,0,2),14,2600,'#CFE0FF')
# ---------- a structure that keeps growing ----------
def s_grow(p):
    world('#D5E0F2',.9);cyc(mat('#DADFE8',.6),y=26,z=0);w=mat('#F4F2ED',.5,bump=.03);b=mat(BLUE,.3,coat=.4);s=mat(SOFT,.45);random.seed(11)
    pts=[(0,0,0)];occ={(0,0,0)};D=[(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,1)]
    while len(pts)<150:
        a=random.choice(pts);d=random.choice(D);q=(a[0]+d[0],a[1]+d[1],a[2]+d[2])
        if q in occ or abs(q[0])>5 or abs(q[1])>3 or q[2]>6 or q[2]<0:continue
        occ.add(q);pts.append(q)
    n=max(1,int(150*ease(p)))
    for i,q in enumerate(pts[:n]):box((q[0]*.72,q[1]*.72,.36+q[2]*.72),(.68,.68,.68),b if i==0 else(s if i%11==0 else w),.05)
    a=mix(-.5,.25,ease(p));cam((16*math.sin(a),-16*math.cos(a),4.8),(0,0,mix(1.2,2.45,ease(p))),44);light((-7,-7,10),(0,0,1),5,1100);light((9,-2,6),(0,0,2),5,500,'#C9DAFF')
# ---------- chapter object: a black glass question mark ----------
def s_qmark(p):
    world('#0A1322',.35);cyc(mat('#0C1626',.35,bump=.03),y=10)
    c=bpy.data.curves.new('t','FONT');c.body='?';c.font=bpy.data.fonts.load(FONT);c.size=5.6;c.extrude=.42;c.bevel_depth=.07;c.bevel_resolution=6;c.align_x='CENTER'
    o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o);o.rotation_euler=(math.pi/2,0,math.radians(mix(-46,-20,ease(p))));o.location=(0,0,.05);o.data.materials.append(mat('#E9E6DF',.22,coat=.6))
    cam((0,-12.5,2.0),(0,0,2.05),52);light((-6,-5,7),(0,0,2),2.5,900);light((7,1,4),(0,0,2),3,900,'#5C8BFF');light((0,7,8),(0,0,3),6,500,'#5D86E0')
# ---------- same tool, different result: identical chisels, one carved block ----------
def s_same(p):
    world('#0A1322',.3);cyc(mat('#0E1829',.5,bump=.04),y=11);w=mat(WHITE,.45,bump=.04);b=mat(BLUE,.28,coat=.5);g=mat('#33425A',.55)
    for i in range(-4,5):
        for j in range(0,3):
            if i==0 and j==0:continue
            box((i*1.75+(j%2)*.0,j*2.0,.55),(1.05,1.05,1.1),g,.06)
    # the one in front opened into a small stair structure
    h=[.35,.7,1.1,1.6,2.2]
    for k in range(5):
        q=h[k]*mix(.5,1,ease(p));box((-.44+k*.22,0,q/2),(.2,1.05,q),b,.02)
    cam((mix(-3.4,-1.8,ease(p)),-9.5,3.4),(0,.5,.8),50,2.2,(0,-.3,1));light((-5,-5,8),(0,0,0),3,800);light((6,-3,4),(0,0,1),3,350,SOFT);light((0,8,7),(0,2,0),6,350,'#5D86E0')
# ---------- a beam: what stays with you / what you hand over ----------
def s_tilt(p):
    world('#0A1322',.32);cyc(mat('#0E1829',.5,bump=.04),y=10);w=mat(WHITE,.42,bump=.04);b=mat(BLUE,.28,coat=.5);st=mat('#8E98A8',.32,metal=.8)
    a=mix(0,math.radians(13),ease(p));cyl((0,0,.75),.32,1.5,st,.05)
    B=box((0,0,1.62),(8.4,1.5,.16),st,.05,(0,a,0));R=Matrix.Rotation(a,4,'Y')
    def on(x,z,m):
        q=R@V((x,0,.08+z));box((q.x,q.y,q.z+1.62),(.86,.86,.86),m,.06,(0,a,0))
    on(-3.3,.43,b)
    for k,(x,z) in enumerate(((3.4,.43),(2.5,.43),(3.4,1.3),(2.5,1.3),(2.95,2.17))[:2+int(3*p)]):on(x,z,w)
    cam((mix(-2.2,-.6,ease(p)),-13,3.0),(0,0,1.75),48);light((-6,-6,8),(0,0,1),4,1200);light((7,-3,5),(0,0,2),4,450,SOFT);light((0,8,7),(0,0,2),6,500,'#5D86E0')
for a in sys.argv[5:]:
    n,_,p=a.partition(':');MESH.clear();_m.clear();reset();globals()['s_'+n](float(p or 1))
    bpy.context.scene.render.image_settings.file_format='PNG';bpy.context.scene.render.filepath=f'{OUT}/{n}_{p or 1}.png'
    import time;t=time.time();bpy.ops.render.render(write_still=True);print('OK',a,round(time.time()-t,1),'s',flush=True)
