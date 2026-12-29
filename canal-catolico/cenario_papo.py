# Cenario do quadro PAPO RETO: terraco na cidade a noite, muro grafitado, outdoor aceso, neon e microfone gigante
# -> edicao/build/tv/papo_{fundo,luz,frente}.svg   (o outdoor fica no mesmo lugar do telao do estudio principal)
s_=open('tv.py').read(); exec(s_[:s_.index("_mao=mao")]); exec(s_[s_.index("# --- cenario"):s_.index("aq('logo_tv'")])
def defs2():
    defs(); grad('noite',(0,'#0c1450'),(.4,'#3a1a86'),(.72,'#c03a9a'),(1,'#ff8a4a')); grad('pred',(0,'#1a1a5e'),(1,'#3a1a6a')); grad('pred2',(0,'#2c2482'),(1,'#6a2a8a')); grad('conc',(0,'#5a5490'),(1,'#2a2458')); grad('metal',(0,'#f4f0ff'),(.45,'#a9a0d4'),(.6,'#6a5fa8'),(1,'#d8d0f4')); grad('metalh',(0,'#6a5fa8'),(.3,'#fff'),(.6,'#8f86c0'),(1,'#3a3270'),v='x1="0" y1="0" x2="1" y2="0"')
def predio(x,w,y,c,k0,cw=34,ch=44):
    rr(x,y,w,1400-y,c,4,OU,7); n=int((w-24)//cw)
    for j in range(int((1130-y)//ch)):
        for i in range(n):
            z=(k0+i*7+j*11+i*j)%9
            rr(x+16+i*cw,y+22+j*ch,cw-15,ch-20,(YE,'#ffe9a0','#7ff0ff')[z%3] if z<5 else '#0e0c3a',3)
def neon(x,y,s,z,c,rot=0):
    G(f'transform="translate({x} {y}) rotate({rot})"'); a(f'<g filter="url(#s8)" opacity=".9">'); T(0,0,s,z,c,'Bowlby One',st=c,sw=16); E(); T(0,0,s,z,c,'Bowlby One',st=OU,sw=22); T(0,0,s,z,c,'Bowlby One',st=c,sw=9); T(0,0,s,z,'#fff','Bowlby One'); E()
def terraco():
    rr(0,0,1080,1400,'url(#noite)'); [C((k*211)%1080,20+(k*137)%560,1.5+k%3,'#fff',.8) for k in range(60)]
    C(944,150,74,'#fff2c0'); C(920,132,14,'#e8d49a'); C(966,172,20,'#e8d49a'); C(958,118,8,'#e8d49a')
    # skyline ao fundo, com a cupula de uma igreja acesa
    for x,w,y,k in((-20,150,560,1),(110,120,700,4),(210,130,480,2),(330,110,640,7),(430,150,540,5),(690,110,600,3),(790,130,460,6),(910,110,660,8),(1000,120,540,2)): predio(x,w,y,'url(#pred)',k)
    for x,w,y,k in((-30,120,820,3),(1010,110,800,5)): predio(x,w,y,'url(#pred2)',k)
    # cordao de luzes
    d='M-10,300Q150,430 300,330M780,330Q930,430 1090,300'; L(d,OU,7)
    for x,y in((30,330),(90,362),(150,373),(210,364),(266,345),(814,345),(870,364),(930,373),(990,362),(1050,330)): lamp(x,y+12,11,'#fff3b0')
    # muro com grafite
    rr(-10,944,1100,392,'#b8405e',0,OU,9)
    for j in range(9):
        for i in range(-1,12): rr(i*104+(j%2)*52,950+j*42,98,36,('#c84a66','#a83654','#d85a6e')[(i*3+j*5)%3],3)
    rr(-10,926,1100,34,'url(#conc)',0,OU,8)
    for x,y,r,c in((70,1150,96,CY),(1010,1160,104,PK),(330,1240,80,'#ffb52e'),(748,1236,86,'#7a4ae8')): a(f'<g fill="{c}" opacity=".6"><circle cx="{x}" cy="{y}" r="{r}"/>'+''.join(f'<circle cx="{x+r*1.12*math.cos(q*1.1):.0f}" cy="{y+r*1.12*math.sin(q*1.1):.0f}" r="{r*(.1+.05*(q%3)):.0f}"/>' for q in range(6))+'</g>'); [L(f'M{x-r*.4+q*r*.4},{y+r*.7}V{y+r*(1.1+.2*(q%2))}',c,9,.6) for q in range(3)]
    G('transform="translate(98 1066) rotate(-9)"'); T(0,0,'FÉ',92,YE,'Bowlby One',st=OU,sw=22); E()
    G('transform="translate(984 1062) rotate(7)"'); T(0,0,'REAL',62,'#7ff0ff','Bowlby One',st=OU,sw=18); E()
    G('transform="translate(352 1010) scale(.8)"'); estrela(0,40,54,PK,0,OU,7); E(); G('transform="translate(736 1050)"'); coracao(0,0,1.7,'#ff4a5e',0,OU,4); E()
    # chao de concreto pintado
    rr(0,1330,1080,590,'url(#conc)'); L('M0,1330H1080',OU,9); F('M410,1334H670L900,1920H180Z','#ff8420',.9); L('M410,1334L180,1920M670,1334L900,1920',OU,7); F('M452,1334H628L800,1920H280Z','#ffb52e',.95)
    [L(f'M{540+k*200},1334L{540+k*560},1920','#1a1440',5,.5) for k in(-3,-2,2,3)]; [L(f'M0,{y}H1080','#1a1440',4,.4) for y in(1420,1560,1760)]
    for x,y,s in((90,1440,1),(1000,1500,1.2),(110,1700,1.5)): F(f'M{x-50*s},{y}Q{x-20*s},{y-22*s} {x+20*s},{y-10*s}T{x+60*s},{y+6*s}Q{x+20*s},{y+26*s} {x-20*s},{y+14*s}Z',CY,.35)
    # outdoor com estrutura de metal
    for x in(210,870): rr(x-15,880,30,452,'url(#metalh)',4,OU,7)
    L('M225,900L330,944M855,900L750,944',OU,18); L('M225,900L330,944M855,900L750,944','#a9a0d4',8)
    soft('M126,330h860v600h-860z','#0a0430',.8,'s16'); rr(110,300,860,600,'url(#metal)',18,OU,9); rr(126,316,828,568,'#12205c',10,OU,5); rr(140,330,800,540,'#0c0830',8,OU,6)
    for x in(200,370,540,710,880): L(f'M{x},896V926',OU,14); F(f'M{x-36},926H{x+36}L{x+22},956H{x-22}Z','#2a2458'); L(f'M{x-36},926H{x+36}L{x+22},956H{x-22}Z',OU,6); rr(x-24,922,48,8,'#fff3b0',3)
    # letreiro neon
    rr(196,120,688,160,'#120a3a',30,OU,9); rr(210,134,660,132,'#1c1258',22,'#4a3a9a',4); [L(f'M{x},280V304',OU,16) for x in(300,780)]
    neon(374,230,'PAPO',88,'#ff8420',-2); neon(702,230,'RETO',88,'#35e0f0',2)
    # microfone gigante no centro
    soft('M440,1322h210v30h-210z','#0a0430',.7,'s16'); a(f'<ellipse cx="540" cy="1344" rx="92" ry="26" fill="url(#metalh)" stroke="{OU}" stroke-width="8"/>'); rr(530,1180,20,160,'url(#metalh)',4,OU,6)
    F('M500,1080H580L566,1200H514Z','url(#metalh)'); L('M500,1080H580L566,1200H514Z',OU,8); C(540,1040,62,'url(#esfera)'); a(f'<clipPath id="mk"><circle cx="540" cy="1040" r="62"/></clipPath><g clip-path="url(#mk)">'); [L(f'M{470+k*18},970V1110M470,{972+k*18}H610','#4a4080',3,.7) for k in range(8)]; E(); a(f'<circle cx="540" cy="1040" r="62" fill="none" stroke="{OU}" stroke-width="9"/>'); rr(484,1070,112,24,'#ff8420',10,OU,7)
def fxi():
    for x,c in((374,'#ff8420'),(702,'#35e0f0')): a(f'<ellipse cx="{x}" cy="300" rx="300" ry="190" fill="{c}" opacity=".16" filter="url(#s16)"/>')
    for x,c,dx in((60,'fxfa',300),(1020,'fxfc',-300)): F(f'M{x-14},930H{x+14}L{x+dx+120},1660H{x+dx-120}Z',f'url(#fx{c[1]})' if 0 else f'url(#{c})',.22)
def frente():
    'radio e skate na frente'
    G('filter="url(#s3)"')
    G('transform="translate(76 1822) rotate(-3)"'); L('M-90,-80V-120H110V-80',OU,20); L('M-90,-80V-120H110V-80','#a9a0d4',9); rr(-150,-84,300,170,'#ff3f9e',22,OU,9); rr(-46,-62,112,52,'#120a3a',8,OU,5); [rr(-36+k*17,-22-h,11,h,YE,2) for k,h in enumerate((12,24,16,30,20,10))]
    for x in(-88,94): C(x,20,48,'#cfc8f0'); C(x,20,38,'#1c1440'); C(x,20,14,YE); a(f'<circle cx="{x}" cy="20" r="48" fill="none" stroke="{OU}" stroke-width="7"/>')
    E(); G('transform="translate(972 1866) rotate(-7)"'); [(C(x,34,24,'#fff'),a(f'<circle cx="{x}" cy="34" r="24" fill="none" stroke="{OU}" stroke-width="8"/>'),C(x,34,8,PK)) for x in(-88,88)]; F('M-176,-26Q-150,8 -110,8H110Q150,8 176,-26L186,-8Q156,30 112,30H-112Q-156,30 -186,-8Z',CY); L('M-176,-26Q-150,8 -110,8H110Q150,8 176,-26L186,-8Q156,30 112,30H-112Q-156,30 -186,-8Z',OU,8); E()
    E()
for n,f in(('papo_fundo',terraco),('papo_luz',fxi),('papo_frente',frente)): i0=len(o); defs2(); f(); b=o[i0:]; del o[i0:]; salva(n,b,1080,1920)
