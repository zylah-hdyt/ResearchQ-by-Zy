import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/*.jpg'));out=sys.argv[2];cols=int(sys.argv[3]) if len(sys.argv)>3 else 4;W=360;H=640
im=Image.new('RGB',(W*cols,H*((len(fs)+cols-1)//cols)),'black')
for i,f in enumerate(fs):
    a=Image.open(f).convert('RGBA').resize((W,H));o=Image.new('RGBA',a.size,(0,0,0,0));d=ImageDraw.Draw(o);k=W/1080
    for r in [(0,0,1080,250),(0,1480,1080,1920),(950,880,1080,1480)]: d.rectangle([v*k for v in r],fill=(255,0,0,55))
    a=Image.alpha_composite(a,o).convert('RGB');ImageDraw.Draw(a).text((6,6),f.split('_')[-1][:-4],fill=(255,0,0));im.paste(a,((i%cols)*W,(i//cols)*H))
im.save(out,quality=82)
