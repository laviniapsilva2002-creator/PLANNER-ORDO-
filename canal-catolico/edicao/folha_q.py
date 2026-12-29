import sys,glob; from PIL import Image,ImageDraw
d,o,a,b=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]); F=sorted(glob.glob(d+'/*.jpg'))[a:b]; n=int(sys.argv[5]) if len(sys.argv)>5 else 8; W=2000//n; H=W*16//9
S=Image.new('RGB',(W*n,H*((len(F)+n-1)//n)))
for i,f in enumerate(F): m=Image.open(f).resize((W,H)); ImageDraw.Draw(m).text((4,4),f.split('/')[-1][:-4],fill='#0f0'); S.paste(m,(i%n*W,i//n*H))
S.save(o,quality=88)
