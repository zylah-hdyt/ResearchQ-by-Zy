import sys,glob
from PIL import Image,ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/*.jpg'));W=int(sys.argv[3]) if len(sys.argv)>3 else 8
tw,th=270,480
sh=Image.new('RGB',(W*tw,((len(fs)+W-1)//W)*(th+24)),'white');d=ImageDraw.Draw(sh)
for i,f in enumerate(fs):
  im=Image.open(f);im.thumbnail((tw,th));x,y=(i%W)*tw,(i//W)*(th+24);sh.paste(im,(x,y));d.text((x+6,y+th+4),f.split('/')[-1],fill='black')
sh.save(sys.argv[2],quality=85)
