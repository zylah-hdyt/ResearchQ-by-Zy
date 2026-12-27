"""Earth, day to night. usage: python globe.py OUTDIR TEXDIR FPS W H SPP PART NPARTS [frames,comma]  (NASA Blue / Black Marble textures)"""
import bpy,sys,math,os,time
from mathutils import Vector as V
O,T,FPS,W,H,SP,PA,NP=sys.argv[1],sys.argv[2],float(sys.argv[3]),*map(int,sys.argv[4:9]);ONLY=[int(x) for x in sys.argv[9].split(',')] if len(sys.argv)>9 else None
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=SP;sc.cycles.use_denoising=False;sc.cycles.max_bounces=2;sc.cycles.transparent_max_bounces=8
sc.render.resolution_x,sc.render.resolution_y=W,H;sc.render.threads_mode='FIXED';sc.render.threads=int(os.environ.get('TH',4));sc.render.use_persistent_data=True
sc.view_settings.view_transform='Standard';sc.render.image_settings.file_format='JPEG';sc.render.image_settings.quality=96
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.0009,.0014,.003,1)
def ball(r):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=256,ring_count=128,radius=r);o=bpy.context.object;bpy.ops.object.shade_smooth();return o
def mat(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;t=m.node_tree;t.nodes.clear();return m,t,lambda k,**a:(lambda x:[setattr(x,p,v) for p,v in a.items()] and x or x)(t.nodes.new(k))
E=ball(1);m,t,N=mat('earth');L=t.links.new
def math_(op,a,b=None,clamp=False):
    n=N('ShaderNodeMath',operation=op,use_clamp=clamp)
    for i,v in enumerate((a,b)):
        if v is None:continue
        if isinstance(v,(int,float)):n.inputs[i].default_value=v
        else:L(v,n.inputs[i])
    return n.outputs[0]
geo=N('ShaderNodeNewGeometry');sun=N('ShaderNodeCombineXYZ');dot=N('ShaderNodeVectorMath',operation='DOT_PRODUCT');L(geo.outputs['Normal'],dot.inputs[0]);L(sun.outputs[0],dot.inputs[1]);d=dot.outputs['Value']
uv=N('ShaderNodeTexCoord')
def tex(f,cs='sRGB'):
    n=N('ShaderNodeTexImage',interpolation='Cubic');n.image=bpy.data.images.load(os.path.join(T,f));n.image.colorspace_settings.name=cs;L(uv.outputs['UV'],n.inputs[0]);return n.outputs[0]
day,night,wat=tex('earth-blue-marble.jpg'),tex('earth-night.jpg'),tex('earth-water.png','Non-Color')
lit=math_('ADD',math_('MULTIPLY',math_('MAXIMUM',d,0),1.75),.0);dark=math_('SUBTRACT',1,math_('MULTIPLY',math_('ADD',d,.12),4.5,True),True)
def scale(c,f):
    n=N('ShaderNodeVectorMath',operation='SCALE');L(c,n.inputs[0])
    if isinstance(f,(int,float)):n.inputs['Scale'].default_value=f
    else:L(f,n.inputs['Scale'])
    return n.outputs[0]
def add(a,b):
    n=N('ShaderNodeVectorMath',operation='ADD');L(a,n.inputs[0]);L(b,n.inputs[1]);return n.outputs[0]
# night image has a blue base: keep only what is bright (city lights), warm it
sep=N('ShaderNodeSeparateColor');L(night,sep.inputs[0]);city=math_('MULTIPLY',math_('MAXIMUM',math_('SUBTRACT',sep.outputs[0],.012),0),14)
warm=N('ShaderNodeCombineXYZ');[L(math_('MULTIPLY',city,k),warm.inputs[i]) for i,k in enumerate((1,.74,.42))]
base=scale(day,lit);nightc=scale(add(warm.outputs[0],scale(day,.03)),dark)
# sea glint
hv=N('ShaderNodeVectorMath',operation='ADD');L(sun.outputs[0],hv.inputs[0]);L(geo.outputs['Incoming'],hv.inputs[1]);hn=N('ShaderNodeVectorMath',operation='NORMALIZE');L(hv.outputs[0],hn.inputs[0]);hd=N('ShaderNodeVectorMath',operation='DOT_PRODUCT');L(hn.outputs[0],hd.inputs[0]);L(geo.outputs['Normal'],hd.inputs[1])
gl=math_('MULTIPLY',math_('POWER',math_('MAXIMUM',hd.outputs['Value'],0),60),math_('MULTIPLY',wat,.22));gc=N('ShaderNodeCombineXYZ');[L(math_('MULTIPLY',gl,k),gc.inputs[i]) for i,k in enumerate((1,.93,.82))]
# air: blue rim on the lit side
fr=N('ShaderNodeLayerWeight');fr.inputs[0].default_value=.5;rim=math_('MULTIPLY',math_('POWER',fr.outputs['Facing'],3.2),math_('MULTIPLY',math_('ADD',d,.28),1.1,True));rc=N('ShaderNodeCombineXYZ');[L(math_('MULTIPLY',rim,k),rc.inputs[i]) for i,k in enumerate((.16,.40,.95))]
em=N('ShaderNodeEmission');L(add(add(add(base,nightc),gc.outputs[0]),rc.outputs[0]),em.inputs[0]);out=N('ShaderNodeOutputMaterial');L(em.outputs[0],out.inputs[0]);E.data.materials.append(m)
suns=[sun]
A=ball(1.035);m,t,N=mat('air');L=t.links.new   # thin halo outside the disc
geo=N('ShaderNodeNewGeometry');sn=N('ShaderNodeCombineXYZ');suns.append(sn);dt=N('ShaderNodeVectorMath',operation='DOT_PRODUCT');L(geo.outputs['Normal'],dt.inputs[0]);L(sn.outputs[0],dt.inputs[1])
fr=N('ShaderNodeLayerWeight');fr.inputs[0].default_value=.5;edge=math_('SUBTRACT',1,fr.outputs['Facing']);g=math_('MULTIPLY',math_('POWER',math_('MULTIPLY',edge,3.9,True),2.6),math_('MULTIPLY',math_('ADD',dt.outputs['Value'],.3),.8,True))
lp=math_('LESS_THAN',edge,.2585);g=math_('MULTIPLY',g,lp)
em=N('ShaderNodeEmission');em.inputs[0].default_value=(.13,.36,.95,1);L(g,em.inputs[1]);tr=N('ShaderNodeBsdfTransparent');ad=N('ShaderNodeAddShader');L(em.outputs[0],ad.inputs[0]);L(tr.outputs[0],ad.inputs[1]);out=N('ShaderNodeOutputMaterial');L(ad.outputs[0],out.inputs[0]);A.data.materials.append(m)
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(cam);sc.camera=cam;cd.lens=60
D=4.0;n=round(D*FPS);os.makedirs(O,exist_ok=True);mix=lambda a,b,p:a+(b-a)*p
def sm(x):x=min(1,max(0,x));return x*x*(3-2*x)
for f in (ONLY or range(PA,n,NP)):
    p=f/n;lon=math.radians(mix(28,92,p));lat=math.radians(mix(16,14,p));r=mix(5.15,4.75,p)      # view turns from Africa and Europe to Asia
    pos=V((math.cos(lat)*math.cos(lon),math.cos(lat)*math.sin(lon),math.sin(lat)))*r;fw=(-pos).normalized();rt=fw.cross(V((0,0,1))).normalized();tgt=-rt*.52
    cam.location=pos+(-rt*.52);cam.rotation_euler=(tgt-cam.location).to_track_quat('-Z','Y').to_euler()
    sl=lon+math.radians(mix(-28,-150,sm(p*1.12)));z=.22;c=math.sqrt(1-z*z)                    # sun goes behind: day becomes night
    for s in suns:
        for i,v in enumerate((c*math.cos(sl),c*math.sin(sl),z)):s.inputs[i].default_value=v
    q=time.time();sc.render.filepath=f'{O}/{f+1:04d}.jpg';bpy.ops.render.render(write_still=True);print('G',f,round(time.time()-q,1),flush=True)
