# composicao equilibrada: poucos objetos, cada um com espaco
def gente(x,y,s,pele,cab,cor,tipo=0):
    G(f'transform="translate({x} {y}) scale({s})"')
    if tipo: F('M-19,-2C-24,-34 24,-34 19,-2L23,26H-23Z',cab)
    F('M-30,54C-30,18 -14,16 0,16S30,18 30,54Z',cor); L('M-30,54C-30,18 -14,16 0,16S30,18 30,54',OU,1.6); rr(-5,10,10,10,pele); C(0,0,16,pele,2.4)
    F('M-17,-1C-20,-26 20,-26 17,-1C11,-12 -4,-14 -17,-1Z' if tipo else 'M-17,0C-22,-24 -8,-24 0,-22C12,-26 22,-18 17,0C14,-10 -12,-10 -17,0Z',cab)
    L('M-6,1v1.5M6,1v1.5',OU,2.8); F('M-6,6Q0,15 6,6Z','#fff'); L('M-6,6Q0,15 6,6Z',OU,1.5); E()
def fotod(x,y,w,rot,cena,data):
    h=round(w*.76); papel(x,y,w,h,rot,'#fffdf8'); m=6; W,H=w-12,h-12; recorte(f'M6,6h{W}v{H}h{-W}Z'); s=w/150
    G(f'transform="scale({s})"')
    P1,P2,P3='#f3c39b','#e2a37a','#8a5638'
    if cena=='praia': rr(0,0,150,60,'#6fd4ff'); C(118,28,14,'#fff0a0'); rr(0,52,150,30,'#1f8fd0'); L('M0,62q10,-6 20,0t20,0t20,0t20,0t20,0t20,0t20,0t20,0','#fff',2,.7); rr(0,78,150,40,'#ffdf9a'); gente(42,64,.82,P1,'#33201a',RE); gente(76,60,.86,P3,'#1c1210',YE); gente(110,65,.8,P2,'#3a2018',PK,1)
    elif cena=='festa':
        rr(0,0,150,118,'#4a1a9a'); [C(R0.randint(8,142),R0.randint(8,70),R0.choice([3,5,8]),R0.choice([PK,YE,'#7ff0ff',OR]),0,'opacity=".75"') for _ in range(22)]; gente(50,62,1,P2,'#3a2018','#ff8ac8',1); gente(98,60,1,P1,'#33201a','#35c8e8'); F('M38,42L52,12L64,40Z',YE); F('M86,38L100,8L112,38Z',PK)
    elif cena=='viagem': rr(0,0,150,118,'#ffb56a'); C(112,34,16,'#fff2b0'); F('M-6,84L36,30L66,68L92,38L160,88V120H-6Z','#7a4ab8'); F('M36,30L48,46L38,50L28,41ZM92,38L104,52L94,54L84,48Z','#fff'); rr(0,84,150,40,'#4fb868'); G('transform="translate(-14 -6)"'); rr(28,66,74,30,RE,8,OU,2); rr(36,71,24,12,'#bff0ff',3,OU,1.6); rr(66,71,24,12,'#bff0ff',3,OU,1.6); L('M29,87H101','#fff',3); C(46,97,8,'#333',2.4); C(86,97,8,'#333',2.4); C(46,97,3,'#ddd'); C(86,97,3,'#ddd'); rr(40,57,34,9,YE,2,OU,1.6); E()
    else: rr(0,0,150,118,'#5a2ac0'); C(76,56,46,'#ff8ad0',0,'opacity=".7"'); [F(f'M{q},0L{q-26},118H{q+26}Z',c_,.45) for q,c_ in((30,PK),(76,'#7ff0ff'),(122,YE))]; silh(76,62,.62,'#0c0628',1); rr(0,72,150,10,'#0c0628'); [C(q*15+4,112-(q%3)*5,9,'#0c0628') for q in range(11)]; [L(f'M{q},104v-20','#0c0628',5) for q in(24,54,99,129)]
    E(); T(w-13,h-13,data,15*s,'#ffb03a',VT,'end',st='#5a2000',sw=2); F(f'M0,0H{w*.5}L{w*.2},{h}H0Z','#fff',.12); E(); L(f'M0,0H{w}V{h}H0Z',OU,1.5,.75); E()
def guitarra(x,y,rot,s=1):
    G(f'transform="translate({x} {y}) rotate({rot}) scale({s})"'); G('transform="translate(12 14)"'); soft('M-14,-300H14V0H-14ZM-60,20C-90,60 -80,170 0,176C84,170 92,60 56,20Z','#3a0640',.6,'s8'); E()
    vol('M-9,-250H9V30H-9Z','#e0a060',[('M3,-260H14V40H3Z','#6a3010',.7,'s3')],2.4,OU)
    for k in range(13): L(f'M-8,{-238+k*18}H8','#fff3d8',1.8)
    vol('M-11,-250L-16,-300C-10,-318 14,-318 18,-300L11,-250Z','#f2c070',[('M6,-320H24V-250H6Z','#7a3a10',.6,'s3')],2.6,OU)
    for k in range(3): C(-19,-292+k*14,4.4,'#e8ecf8',2); C(20,-292+k*14,4.4,'#e8ecf8',2)
    d='M-16,10C-34,-14 -64,-8 -60,24C-58,50 -48,58 -58,82C-84,128 -58,178 0,178C60,178 86,128 58,82C50,64 62,50 62,28C64,4 38,-2 28,24C20,34 -8,34 -16,10Z'
    vol(d,'#22b8d8',[('M30,0H100V190H20Z','#0b3a9a',.75,'s16'),('M-54,10C-52,40 -48,60 -58,88C-72,120 -62,150 -36,164','#e8ffff',.9,'s3',7)],3.4,OU)
    vol('M-34,56C-10,40 30,44 38,70C44,100 36,134 6,140C-30,140 -44,90 -34,56Z','#fffaf0',[('M20,40H60V150H20Z','#a09ab8',.5,'s8')],2.4,OU)
    for q in(66,92): rr(-20,q,40,13,'#3a3050',4,OU,2); [C(-14+k*5.6,q+6.5,1.7,'#fff') for k in range(6)]
    rr(-20,118,40,10,'#d9def0',3,OU,2); [C(26,q,5,YE,2) for q in(112,128)]
    for k in range(4): L(f'M{-5+k*3.4},-250V122','#fff',.9,.9)
    E()
def poster_friends(x,y):
    """homenagem desenhada: sofa laranja, chafariz e luminaria"""
    papel(x,y,276,366,-2,'#2a1a6a'); recorte('M0,0H276V366H0Z'); rr(0,0,276,366,'url(#ynoi)'); rr(0,0,276,250,'#2a1a7a',e='opacity=".45"')
    for bx,bh in((-6,120),(40,150),(92,104),(140,140),(196,116),(240,156)):
        rr(bx,250-bh,46,bh,'#22145e'); [rr(bx+7+q%3*12,250-bh+10+q//3*18,6,9,YE,1,e='opacity=".8"') for q in range(int(bh/18)*3) if R0.random()<.42]
    rr(0,240,276,126,'#3f9a55'); a('<rect y="240" width="276" height="126" fill="url(#ptd)" opacity=".12"/>'); C(222,190,70,'url(#ysolar)')
    # chafariz
    F('M84,246H192L182,262H94Z','#c9cede'); L('M84,246H192L182,262H94Z',OU,2); rr(132,206,12,40,'#c9cede',0,OU,2); F('M108,200H168L156,214H120Z','#e4e8f4'); L('M108,200H168L156,214H120Z',OU,2)
    L('M138,200V176M138,178C126,168 114,180 112,198M138,178C150,168 162,180 164,198M116,212C104,216 100,230 100,244M160,212C172,216 176,230 176,244','#bff0ff',4,.95)
    # luminaria
    L('M228,334V206',OU,7); L('M228,334V206','#e0a040',3.4); F('M208,208L217,170H239L248,208Z','#ffe98a'); L('M208,208L217,170H239L248,208Z',OU,2.4)
    # sofa
    soft('M34,346H228','#0c2a18',.7,'s5',14)
    vol('M54,304V278C54,262 66,258 80,260C100,250 160,250 180,260C196,258 206,262 206,278V304Z','#f08a2a',[('M150,250H216V310H160Z','#9a3a10',.55,'s8'),('M70,268C100,258 150,258 186,266','#ffd8a0',.8,'s3',5)],2.8,OU); L('M130,258V300',OU,2)
    vol('M34,292C34,278 58,278 60,294V312H200V294C202,278 226,278 226,292V336H34Z','#ee7a20',[('M170,280H236V340H180Z','#9a3a10',.55,'s8'),('M62,316H196','#ffd8a0',.8,'s3',5)],2.8,OU); L('M130,312V334M60,312V334M200,312V334',OU,2); L('M46,336v10M214,336v10',OU,6)
    # caneca de cafe
    E(); T(138,62,'FRIENDS',54,'#fff',MK,rot=-2,st='#1a0c40',sw=8); 
    for k,c in enumerate((RE,'#35c8e8',YE,GR,OR,PK)): C(42+k*38,84-k*1.3,5.5,c,2)
    fimpapel(276,366); fita(x+138,y,84,-3,'#7ff0e0')
def poster_spn(x,y):
    """homenagem desenhada: dois irmaos, estrada e carro preto antigo"""
    papel(x,y,262,362,2,'#0e2a4a'); recorte('M0,0H262V362H0Z'); rr(0,0,262,362,'#123a5c'); C(131,142,120,'#2f8fa8',0,'opacity=".55"'); C(131,142,62,'#f4f0d0'); C(116,128,10,'#cfcab0'); C(150,160,14,'#cfcab0'); rr(0,60,262,200,'#000',e='filter="url(#nuv)" opacity=".7"')
    q=Random(8)
    for k in range(16):
        tx=k*18-6; th=q.randint(60,120)
        if 66<tx<200: th*=.4
        F(f'M{tx-15},236L{tx},{236-th}L{tx+15},236Z','#0a1c30')
    rr(0,232,262,130,'#0a1726'); F('M112,232H150L236,362H26Z','#24344a'); L('M131,236V246M131,254V268M131,336V352',YE,3.4)
    silh(92,226,1.06,'#060e1a'); silh(172,222,1.16,'#060e1a')
    # carro
    soft('M66,324H196','#000',.8,'s5',12); F('M88,274C92,258 98,254 108,254H154C164,254 170,258 174,274Z','#16202e'); L('M88,274C92,258 98,254 108,254H154C164,254 170,258 174,274',OU,2); F('M96,272C99,262 103,259 110,259H152C159,259 163,262 166,272Z','#7fb0c8')
    vol('M62,282C64,274 72,272 80,272H182C190,272 198,274 200,282V316H62Z','#141a26',[('M70,277H192','#c8dcec',.9,'s1',3)],2.4,'#05080e'); rr(68,286,126,16,'#cfd6e2',4,OU,1.6); rr(100,288,62,12,'#2a3444',1); [L(f'M{104+k*6},288v12','#cfd6e2',1.4) for k in range(10)]
    for c in(76,92,170,186): C(c,294,15,'#fff2b0',0,'opacity=".35" filter="url(#s3)"'); C(c,294,6.4,'#fffbe0',1.6)
    rr(64,308,134,8,'#e4e9f2',3,OU,1.4); rr(70,316,16,10,'#05080e',2); rr(176,316,16,10,'#05080e',2); E()
    T(131,46,'SUPERNATURAL',27,'#f4f0d0',BW,st='#06101c',sw=7); T(131,72,'dois irmãos na estrada',21,'#a8e8ff',CV); fimpapel(262,362); fita(x+132,y+2,84,3,'#ffd02e')
def foto_bts(x,y,w,rot):
    h=round(w*.86); papel(x,y,w,h,rot,'#fffdf8'); H=h-32; recorte(f'M6,6h{w-12}v{H}h{12-w}Z'); W=w
    rr(0,0,W,h,'#3a1490'); C(W/2,46,80,'#b45aff',0,'opacity=".7" filter="url(#s8)"')
    for q,c in((20,PK),(62,'#7ff0ff'),(W-62,'#c9a0ff'),(W-20,PK)): F(f'M{q},0L{q-24},{h}H{q+24}Z',c,.32)
    rr(W/2-34,8,68,22,'#1a0a4a',3,'#c9a0ff',2); T(W/2,25,'BTS',21,'#fff',BW)
    for k in range(7): silh(27+k*24,55-abs(k-3)*1.2,.27,'#14063a',(3,0,2,3,0,2,3)[k])
    rr(0,64,W,7,'#14063a'); L(f'M0,65H{W}','#ff9ae0',2)
    for k in range(26): px=R0.randint(4,W-4); py=R0.randint(78,100); C(px,py+8,6,'#1c0a4a'); L(f'M{px+5},{py+4}v-9','#e8d0ff',1.6); C(px+5,py-7,3.4,'#e0b0ff')
    # Carlo
    G(f'transform="translate({W*.34:.0f} 104) scale(1.12)"'); F('M-34,62C-34,22 -16,19 0,19S34,22 34,62Z','#d22c38'); L('M-34,62C-34,22 -16,19 0,19S34,22 34,62',OU,1.7); rr(-34,38,68,7,'#fff'); rr(-6,10,12,12,'#eab48c'); F('M-12,20L0,30L12,20L8,16H-8Z','#22305e'); a(f'<ellipse rx="16" ry="18.5" fill="#f3c39b" stroke="{OU}" stroke-width="1.7"/>')
    for k in range(17): t=math.pi*(1+k/16); C(round(17*math.cos(t),1),round(-5+15*math.sin(t),1),6,'#3d251c',1.2)
    for k in range(6): C(-12+k*5,-12,4.8,('#3d251c','#5a3828')[k%2],1)
    L('M-10,-4q4,-3 7,0M4,-4q4,-3 7,0','#2b1713',2.2); L('M-7,1v2M7,1v2',OU,3); F('M-8,8Q1,18 9,7Z','#fff'); L('M-8,8Q1,18 9,7Z',OU,1.5); E()
    # Chiara
    G(f'transform="translate({W*.68:.0f} 108) scale(1.08)"'); F('M-22,-4C-24,-34 24,-34 22,-4L26,27H-26Z','#3a2018'); L('M-22,-4C-24,-34 24,-34 22,-4L26,27H-26Z',OU,1.7); F('M-34,62C-34,24 -16,20 0,20S34,24 34,62Z','#eab036'); L('M-34,62C-34,24 -16,20 0,20S34,24 34,62',OU,1.7); F('M-11,20H11L8,62H-8Z','#f8f5ee'); L('M-9,30H9M-9,39H9','#5b98c8',3); rr(-5,11,10,12,'#d99570'); a(f'<ellipse rx="15" ry="17.5" fill="#e9ab7f" stroke="{OU}" stroke-width="1.6"/>'); F('M-17,2C-20,-26 20,-26 17,2C13,-8 8,-14 2,-15C-6,-14 -13,-8 -17,2Z','#4a2a1c')
    L('M-10,-4q4,-3 7,0M4,-4q4,-3 7,0','#2b1713',1.9); L('M-7,1v2M7,1v2',OU,3); [C(q,7,.9,'#a05a3a') for q in(-10,-7,7,10)]; F('M-8,8Q0,18 8,8Z','#fff'); L('M-8,8Q0,18 8,8Z',OU,1.5); C(-14,-12,3.4,PK,1.2); E()
    # bastoes de luz
    for bx,by,ro in((22,112,-14),(W-22,112,14)): G(f'transform="translate({bx} {by}) rotate({ro})"'); C(0,-14,17,'#d9a0ff',0,'opacity=".6" filter="url(#s3)"'); rr(-3.4,-4,6.8,30,'#2a1a4a',2,OU,1.2); C(0,-14,10,'#f0dcff',2); E()
    E(); T(w/2,h-7,'nós no show do BTS!!',22,PU,CV); F(f'M0,0H{w*.5}L{w*.2},{h}H0Z','#fff',.1); L(f'M0,0H{w}V{h}H0Z',OU,1.5,.75); E()
def parede_q():
    a('<rect x="-20" y="-20" width="1120" height="1960" fill="#b02a92"/>'); G('filter="url(#s1)"'); a('<rect x="-20" y="-20" width="1120" height="1240" fill="url(#ypar)"/><rect x="-20" y="-20" width="1120" height="1240" fill="#000" filter="url(#papel)" opacity=".13"/>')
    # luz da janela na parede
    G('filter="url(#s5)" opacity=".34"')
    for d in('M250,500L420,430V640L250,720Z','M440,421L610,351V552L440,631Z','M250,745L420,664V874L250,960Z','M440,655L610,575V780L440,865Z'): F(d,'#ffe9a0')
    E()
    rr(-20,1120,1120,520,'url(#ypainel)')
    for x in range(-20,1100,112): rr(x,1146,108,500,'url(#ypainel)',5); L(f'M{x+4},1150V1600','#8fb0ff',2.5,.5); L(f'M{x+108},1148V1600','#0e1a60',4,.65)
    rr(-20,1112,1120,30,'#ffd84a',0,OU,2.5); L('M-20,1118H1100','#fff8c0',3,.9); soft('M-20,1152H1100','#0a1040',.6,'s5',12)
    poster_friends(46,166)
    # fotos da vida deles
    fotod(372,176,156,-4,'praia','12 01 03'); fotod(546,166,156,3,'festa','28 06 03'); fotod(380,316,156,3,'viagem','19 07 02'); foto_bts(548,302,198,-3); fita(566,316,54,-42,'#ffe98a')
    for x,y,c in((452,180,YE),(626,168,'#7ff0ff'),(456,320,'#fff')): C(x,y,6.5,c,3); C(x-2,y-2,2,'#fff')
    poster_spn(764,150)
    guitarra(98,908,5,1.04)
    # cruz pequena
    soft('M556,590V690M524,622H588','#3a0640',.6,'s5',12); madeira(545,578,13,112,True,3); madeira(517,608,69,13,False,3)
    # rabiscos, so alguns
    estrela(352,566,17,YE,12,OU,2.4); L('M250,596C266,582 278,596 268,606C254,614 254,634 274,632','#fff',4.5,.95); coracao(716,566,1.1,'#fff',-10,OU,2.4); estrela(1012,930,20,YE,10,OU,2.4); estrela(978,968,10,'#fff',-10,OU,2)
    # prateleira
    soft('M650,840H1100V872H650Z','#3a0640',.6,'s8'); x=668
    for w,h,c,t in((21,118,RY,'comédia 80'),(18,112,YE,'aventura'),(23,122,PU,'ficção'),(18,110,'#fff','trilha sonora'),(21,120,RE,'romance'),(19,114,GR,'suspense')):
        rr(x,806-h,w,h,c,2,OU,2); a(f'<rect x="{x}" y="{806-h}" width="{w}" height="{h}" fill="url(#cil)" opacity=".6"/>'); T(x+w/2+4,806-h/2,t,15,OU if c in('#fff',YE) else '#fff',VT,rot=-90); x+=w+1
    G('transform="translate(794 704) scale(.64)"'); papel(0,0,112,158,3,'#fff4d0'); rr(7,7,98,144,RY,4); recorte('M7,150V56C7,-6 105,-6 105,56V150Z'); rr(0,0,112,158,'#3f7af0'); C(56,60,27,'#ffe98a'); F('M20,152C22,102 36,86 56,86S90,102 92,152Z','#8a5a34'); F('M40,96C46,108 66,108 72,96L66,86H46Z','#6b4022'); C(56,64,16,'#f0c49c'); F('M39,66C36,40 76,40 73,66C70,56 64,53 56,53S42,56 39,66Z','#4a2c1c'); F('M43,70C46,86 66,86 69,70C64,76 48,76 43,70Z','#4a2c1c'); L('M50,64v1M62,64v1',OU,3); E(); L('M7,7H105V151H7Z','#d99a20',5); fimpapel(112,158); E()
    vol('M890,660H1062C1072,660 1078,666 1078,676V792C1078,802 1072,806 1062,806H890C880,806 874,802 874,792V676C874,666 880,660 890,660Z','#5a3f9c',[('M1010,650H1090V812H1020Z','#1c0c4a',.7,'s8'),('M888,668H1064','#d8c4ff',.9,'s3',5)],3,OU)
    rr(888,674,142,118,'#1a1238',14,OU,2.4); recorte('M902,682H1016C1022,682 1024,686 1024,692V774C1024,782 1022,784 1016,784H902C896,784 894,782 894,774V692C894,686 896,682 902,682Z'); rr(890,680,140,110,'#58c8ff')
    for bx,by in((906,696),(980,704)): [rr(bx+dx,by+dy,w_,7,'#fff') for dx,dy,w_ in((7,0,14),(0,7,28))]
    for k in range(14): rr(894+k*10,764,10,24,('#3fb84a','#35a540')[k%2]); 
    rr(894,772,140,16,'#a8622c'); [rr(944+k*14,728,13,13,YE,0,OU,1.2) for k in range(3)]; rr(916,742,14,24,PU,3,OU,1.4); rr(919,747,8,7,'#fff',1); rr(998,742,16,24,GR,0,OU,1.2); C(1014,712,5,YE,1.6); a('<path d="M894,682H960L910,786H894Z" fill="#fff" opacity=".2"/>'); [L(f'M894,{684+k*5}H1026','#0a1a50',1,.16) for k in range(20)]; E()
    C(1053,696,9,'#fff',2.4); C(1053,722,9,'#fff',2.4); [L(f'M1043,{748+k*8}h20','#1c0c4a',3) for k in range(5)]
    rr(650,806,460,24,OR,3,OU,2.8); L('M654,811H1100','#ffe0a0',3,.9); rr(650,830,460,9,'#a83a20',2,OU,2)
    # luzinhas
    L('M-10,40C200,128 400,112 560,62S900,112 1090,34','#5a1070',4)
    for k in range(9):
        x=50+k*122; y=40+64*math.sin(min(1,x/560)*math.pi)+20*x/560 if x<560 else 62+38*math.sin((x-560)/530*math.pi)-22*(x-560)/530
        a(f'<circle cx="{x}" cy="{y+20:.0f}" r="58" fill="url(#ysolar)" opacity=".85"/>'); rr(x-4,y-1,8,9,'#5a1070',2); estrela(x,y+23,17,('#fff2a8','#ffd8f0')[k%2],8,OU,2.2); C(x-3,y+18,2.6,'#fff')
    E()
def mesa_q():
    a(f'<rect x="-10" y="1592" width="1100" height="340" fill="url(#ydesk)"/><rect x="-10" y="1592" width="1100" height="340" fill="#7a1a2a" filter="url(#veio)" opacity=".5"/>'); rr(-10,1590,1100,15,'#ffd27a'); L('M-10,1590H1090',OU,3); L('M-10,1594H1090','#fff3c8',3,.9)
    a('<ellipse cx="575" cy="1680" rx="460" ry="70" fill="#fff0a8" opacity=".5" filter="url(#s16)"/>')
    i0=len(o); bubble(); bl=o[i0:]; del o[i0:]
    q=next(k for k,x in enumerate(bl) if 'M-4,-20h8v11' in x); o.extend(bl[:q])
    estrela(146,1476,25,YE,-8,OU,2.8); C(208,1478,22,PK,3); L('M201,1472v4M215,1472v4M196,1483q12,12 24,0',OU,3.2)
    # discman com fones
    L('M176,1680C230,1700 250,1650 286,1662C318,1674 300,1706 272,1700M250,1668C262,1700 226,1712 214,1700','#4a0a2a',8,.35); L('M176,1676C230,1696 250,1646 286,1658C318,1670 300,1702 272,1696M250,1664C262,1696 226,1708 214,1696','#fff',5)
    for x,y in((270,1694),(212,1694)): C(x,y,10,'#e8ecf8',3); C(x-1,y-1,5,'#4a5080')
    G('transform="translate(100 1668)"'); soft('M-88,14C-60,44 70,44 96,10Z','#4a0a2a',.8,'s8'); vol('M-92,0C-92,-44 92,-44 92,0V12C92,52 -92,52 -92,12Z','#aab2cc',[('M20,0H100V50H40Z','#4a5080',.7,'s8')],2.8,OU); a(f'<ellipse cy="-2" rx="91" ry="33" fill="url(#yprata)" stroke="{OU}" stroke-width="2"/><ellipse cy="-4" rx="68" ry="23" fill="{RY}" stroke="{OU}" stroke-width="2"/><ellipse cy="-5" rx="58" ry="18.5" fill="url(#ycd)" opacity=".85"/><ellipse cy="-5" rx="12" ry="4.4" fill="#fff" stroke="{OU}" stroke-width="1.4"/>'); E()
    # revista com a Biblia em cima
    soft('M420,1700L460,1640H742L772,1702Z','#4a0a2a',.75,'s8'); F('M404,1694L452,1628H716L760,1694Z','#1f9fe8'); clip('rvq','M404,1694L452,1628H716L760,1694Z'); G('clip-path="url(#rvq)"'); F('M404,1694L416,1677H748L760,1694Z',PK); G('transform="translate(660 1668) scale(1 .5)"'); estrela(26,-16,44,YE,8,'#fff',6); E(); E(); T(434,1692,'GIRA! música e cinema',19,'#fff',VT,'start'); L('M404,1694L452,1628H716L760,1694Z',OU,2.6); L('M404,1697H760','#fff',4); L('M404,1701H760',OU,2)
    soft('M468,1668H690V1680H468Z','#1a0a3a',.8,'s5'); vol('M462,1642L494,1606H672L660,1642Z','#7a2338',[('M600,1600H690V1650H610Z','#3a0a1c',.6,'s8'),('M498,1610H664','#ffb0b8',.7,'s3',4)],2.8,OU); vol('M462,1642H660V1668H462Z','#fff0d0',[('M600,1640H670V1670H610Z','#a07a50',.6,'s5')],2.6,OU); [L(f'M466,{1647+k*5}H656','#c9a878',1.4) for k in range(4)]; F('M660,1642L672,1606V1634L660,1668Z','#d8bc90'); L('M660,1642L672,1606V1634L660,1668Z',OU,2.4); L('M460,1669H661',OU,5); L('M462,1668H660','#7a2338',3)
    T(566,1632,'BÍBLIA',20,'#ffd98a',VT); F('M620,1642h12v42l-6,-7l-6,7z',YE); L('M620,1642h12v42l-6,-7l-6,7z',OU,1.8)
    # caneca
    i0=len(o); mesa(); bl=o[i0:]; del o[i0:]; q=[k for k,x in enumerate(bl) if 'M978,1536' in x][0]; G('transform="translate(14 0)"'); o.extend(x for x in bl[q:] if 'M925,1546' not in x); E(); C(938,1572,24,YE,3); L('M930,1566v5M946,1566v5M926,1577q12,12 24,0',OU,3.4)
    # celular e camera
    G('transform="translate(338 1640) rotate(-7) scale(.94)"'); soft('M-30,44H44V58H-30Z','#4a0a2a',.8,'s5'); vol('M-24,-2H24C29,-2 31,1 31,6V46C31,52 28,54 24,54H-24C-28,54 -31,52 -31,46V6C-31,1 -29,-2 -24,-2Z','#9a6af0',[('M10,-4H36V58H14Z','#3a1a8a',.6,'s5')],2.6,OU)
    for r_ in range(3):
        for c_ in range(3): rr(-22+c_*15.5,10+r_*13,12.5,9.5,'#fff',3,OU,1.2)
    vol('M-24,-74H24C29,-74 31,-71 31,-66V-6H-31V-66C-31,-71 -28,-74 -24,-74Z','#8a50e8',[('M12,-76H36V0H14Z','#3a1a8a',.6,'s5'),('M-25,-66V-12','#eadcff',.9,'s3',4)],2.6,OU); rr(-22,-63,44,42,'url(#ytela)',3,OU,2); T(0,-46,'10:08',17,'#fff',VT); T(0,-29,'1 msg',15,'#fff',VT); L('M-31,-4H31',OU,4); E()
    G('transform="translate(846 1690) rotate(-4)"'); soft('M-64,20H76V46H-60Z','#4a0a2a',.8,'s5'); vol('M-58,-30H-30L-24,-40H14L20,-30H58C64,-30 67,-27 67,-21V26C67,33 63,36 58,36H-58C-64,36 -67,33 -67,26V-21C-67,-27 -63,-30 -58,-30Z','#d5daea',[('M20,-34H72V40H34Z','#4a5080',.65,'s8'),('M-58,-22H56','#fff',.9,'s3',5)],2.8,OU); C(6,4,28,'#eef0ff',4); C(6,4,20,'#2a2a5a',3.4); C(6,4,11,'#3a6af0'); C(0,-3,4.6,'#fff'); rr(38,-20,20,11,'#fff8c8',2,OU,1.8); T(-42,22,'3.2MP',15,OU,VT); E()
def legenda_q(t1,t2):
    i0=len(o); legenda(t1,t2); bl=o[i0:]; del o[i0:]; o.extend(x for x in bl if 'M-4,-20h8v11' not in x); estrela(194,1767,12,YE,8)
