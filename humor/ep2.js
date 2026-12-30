function render(f){cabecas();T=f;const t=f;X.setTransform(1,0,0,1,0,0);X.fillStyle='#667';X.fillRect(0,0,W,H);
if(f<1)S(()=>{noite(f*400,{ang:.0});gente({q:'ren',x:200,y:1000,e:{m:'dente',ab:1.5},me:{p:[-190,-60]},md:{p:[190,-300],m:'aberta'}});cavalo({x:700,y:1300,s:.8,e:{m:'dente'},j:{e:{m:'sorri'}}});balao(340,790,330,420,.8,{})});
else if(f<2)S(()=>{noite(0);entrada(760,1,.5,'02:00');gente({q:'por',x:250,y:1000,e:{m:'reta',lid:.3},me:{p:[-190,-60]},md:{p:[190,-300],m:'aponta'}});dog(1,{x:500,y:1306,s:.6,e:{m:'dente'}});dog(2,{x:850,y:1306,s:.6,e:{m:'lingua'}})});
else S(()=>{noite(0,{ang:.3});cavalo({x:500,y:1300,s:.9,pose:'galopa',vento:1,e:{m:'grito',mo:.8,veia:1},j:{e:{m:'grito',mo:.5},mdp:[260,-330]},lanca:.9})});}
