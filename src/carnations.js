/* ===== the three carnations, New Game+ only =====
   An Oxford custom: a white carnation for your first exam, pink for the ones between, red for the last.
   White grows in the secret garden under a full moon, pink in the cave, red on the sea floor. */
[{id:'carnwhite',name:'White Carnation',lat:'Dianthus primus',r:4,s:'b',col:0xfffaf2,cen:0xe8f0d0,cm:8,ng:1,glow:.3,where:'In the secret garden, under a full moon',desc:'Ruffled and snowy. Worn for a first exam.'},
{id:'carnpink',name:'Pink Carnation',lat:'Dianthus medius',r:4,s:'b',col:0xff86b4,cen:0xffd0e0,cm:8,ng:1,glow:.3,where:'In the crystal cave',desc:'Frilly and cheerful. Worn for every exam in the middle.'},
{id:'carnred',name:'Red Carnation',lat:'Dianthus ultimus',r:4,s:'b',col:0xe01830,cen:0x90101c,cm:8,ng:1,sea:1,where:'On the floor of the coral reef',desc:'Deep red, and quite happy under water. Worn for the very last exam.'}
].forEach(s=>{
 /* placeholder shape: rings of toothed, frilled petals over a long green cup */
 FLORA[s.id]=()=>{const c=(u)=>mix(s.cen,s.col,u*2.2),P=(len,up)=>petal(len,len*.95,c,{shape:'broad',cup:.3,frill:.035,tooth:.05,lift:up,nu:5});
  return{hy:.8,tilt:.6,face:1,head:[...ring(9,i=>P(.29,i%2?.07:.1).translate(.02,0,0)),...ring(8,()=>P(.23,.16),.5).map(g=>g.translate(0,.03,0)),...ring(6,()=>P(.15,.19),.25).map(g=>g.translate(0,.05,0)),ball(.05,s.col,0,.12,0,.9,1)],
  stem:[...stem(.72,.026,BLUEG),paint(new T.CylinderGeometry(.09,.045,.17,7),[.9,1,1]).translate(0,.74,0),...[[.12,0],[.12,3.14],[.36,1.6],[.36,4.7]].map(([y,a])=>leaf(.32,.05,BLUEG,0,y,0,a,.85))]}};
 SP.push(s);SPI[s.id]=s;buildFlora(s)});
Object.assign(HINTS,{carnwhite:'Something white waits behind old walls for the roundest of moons.',carnpink:'Something pink and ruffled likes it underground, among the crystals.',carnred:'Something red is dressed for an exam, and it is under water.'});
{const red=rAt(-2.5,2),ng=()=>!!S.ng;
 hab('carnred',red.x,red.z,ng,1,{y:RF.floor});
 hab('carnpink',CAVE.x-6,CAVE.z+3.5,ng);
 hab('carnwhite',GARDENAT.x-.5,GARDENAT.z-1,()=>!!S.ng&&isNight()&&WX.type==='fullmoon')}
