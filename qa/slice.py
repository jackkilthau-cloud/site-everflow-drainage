import sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
f=sys.argv[1]; seg=int(sys.argv[2]) if len(sys.argv)>2 else 1600; scale=float(sys.argv[3]) if len(sys.argv)>3 else 0.6
im=Image.open(f); w,h=im.size; n=0
for y in range(0,h,seg):
    c=im.crop((0,y,w,min(h,y+seg))); c=c.resize((int(c.width*scale),int(c.height*scale))); out=f.replace('.png',f'-s{n}.jpg'); c.convert('RGB').save(out,quality=80); print(out); n+=1
