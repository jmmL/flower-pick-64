/* ===== the three carnations, New Game+ only =====
   An Oxford custom: a white carnation for your first exam, pink for the ones between, red for the last.
   White grows in the secret garden under a full moon, pink in the cave, red on the sea floor. */
[{id:'carnwhite',name:'White Carnation',lat:'Dianthus primus',r:4,s:'b',col:0xfffaf2,cen:0xe8f0d0,cm:8,ng:1,glow:.3,where:'In the secret garden, under a full moon',desc:'Ruffled and snowy. Worn for a first exam.'},
{id:'carnpink',name:'Pink Carnation',lat:'Dianthus medius',r:4,s:'b',col:0xf0357f,cen:0xc01858,cm:8,ng:1,where:'In the crystal cave',desc:'Frilly and cheerful. Worn for every exam in the middle.'},
{id:'carnred',name:'Red Carnation',lat:'Dianthus ultimus',r:4,s:'b',col:0xe01830,cen:0x90101c,cm:8,ng:1,sea:1,where:'On the floor of the coral reef',desc:'Deep red, and quite happy under water. Worn for the very last exam.'}
].forEach(s=>{
 FLORA[s.id]=()=>{
  /* a fan petal from a narrow claw, crinkled, with a pinked edge */
  const fan=(len,wid,lift,shade,phase)=>{const nu=5,nv=8,pos=[],col=[],idx=[],C=new T.Color();
  for(let i=0;i<=nu;i++){const u=i/nu,w=wid*(.12+.88*Math.pow(u,.8))/2;for(let j=0;j<=nv;j++){const v=j/nv*2-1,
   edge=i===nu?(j%2?-.16:0)-.2*v*v:0;
   pos.push(len*(u+edge),lift*u*u+Math.sin(v*7+phase)*.032*u*u,v*w);
   C.set(mix(s.cen,s.col,u*2.4)).multiplyScalar(shade*(i===nu&&!(j%2)?1.06:1));col.push(C.r,C.g,C.b)}}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;idx.push(a,a+1,b,a+1,b+1,b)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g};
  const layer=(n,len,wid,lift,y,shade,off)=>ring(n,i=>fan(len*(i%3?1:.9),wid,lift+(i%2)*.035,shade*(i%2?1:.93),i*2.1),off).map(g=>g.translate(0,y,0));
  /* the long green cup, with its five points and the little scales at its foot */
  const cup=[.95,1.05,1],calyx=[paint(new T.CylinderGeometry(.105,.045,.27,10,1,true),cup).translate(0,.795,0),
   ...ring(5,()=>paint(petal(.09,.06,0xffffff,{shape:'point',nu:3}),cup).rotateZ(1.25).translate(.098,.925,0)),
   ...ring(4,()=>paint(petal(.1,.055,0xffffff,{shape:'point',nu:3}),[.7,.82,.8]).rotateZ(1.15).translate(.043,.665,0),.5)];
  /* a second, unopened bud on a side shoot */
  const bud=[...stalk([[0,.34,0],[.13,.5,.02],[.2,.63,.03]],.014,BLUEG),ball(.045,cup,.2,.67,.03,1.6,1),ball(.025,s.col,.2,.745,.03,1.3,1)];
  return{hy:.9,tilt:.2,face:1,
  /* a domed pom that sits up out of its cup */
  head:[...layer(11,.28,.21,.07,0,.95,0),...layer(10,.235,.19,.15,.04,.97,.5),...layer(8,.18,.17,.2,.085,1,.2),...layer(6,.12,.14,.18,.13,.96,.6),ball(.085,mix(s.col,s.cen,.3),0,.08,0,.9,1)],
  stem:[...stem(.7,.024,BLUEG),...calyx,...bud,
   ...[[.1,0],[.3,1.57],[.48,.4]].flatMap(([y,a])=>[a,a+Math.PI].map(t=>leaf(.36-y*.2,.056,BLUEG,0,y,0,t,.95,{curl:-.14,cup:.5}))),
   ball(.035,BLUEG,0,.1,0,.8),ball(.033,BLUEG,0,.3,0,.8),ball(.031,BLUEG,0,.48,0,.8)]}};
 SP.push(s);SPI[s.id]=s;buildFlora(s)});
Object.assign(HINTS,{carnwhite:'Something white waits behind old walls for the roundest of moons.',carnpink:'Something pink and ruffled likes it underground, among the crystals.',carnred:'Something red is dressed for an exam, and it is under water.'});
{const red=rAt(-2.5,2),ng=()=>!!S.ng;
 hab('carnred',red.x,red.z,ng,1,{y:RF.floor});
 hab('carnpink',CAVE.x-6,CAVE.z+3.5,ng);
 hab('carnwhite',GARDENAT.x-.5,GARDENAT.z-1,()=>!!S.ng&&isNight()&&WX.type==='fullmoon')}
