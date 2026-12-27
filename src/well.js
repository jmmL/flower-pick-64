/* ===== Dad's well: a stone well under a wooden roof, with a round table just above the stones and curved
   benches round it. Lit up in winter, and where Magnús and Erika have their picnics. ===== */
const WELL=WELLAT,WELL_TURN=2.5,wellFood=new T.Group(),wellBulbs=[],wellHaloM=[];
{const g=new T.Group(),lit=new T.Group(),stone=[0x9b978a,0x858076,0xaaa492].map(c=>L(c)),mortar=L(0x5e594f),wood=[0xb98552,0xa9774a,0xc4925e].map(c=>L(c)),dark=L(0x6e4a2e),shingle=[0x8a5a38,0x7c4f33,0x96653f].map(c=>L(c)),snow=L(0xfbf8f2);
const box=(w,h,d,m,x,y,z,p=g)=>prop(p,new T.BoxGeometry(w,h,d),m,x,y,z);
/* three courses of rounded blocks, each turned half a stone on the one below */
const R=.74,N=11,H=.24,block=new T.DodecahedronGeometry(1,1);
prop(g,new T.CylinderGeometry(R-.04,R,H*3,20),mortar,0,H*1.5,0);
for(let row=0;row<3;row++)for(let i=0;i<N;i++){const a=(i+row*.5)/N*Math.PI*2,m=prop(g,block,stone[(i*2+row)%3],Math.sin(a)*R,H*(row+.5),Math.cos(a)*R);m.scale.set(.23,.135,.15);m.rotation.y=a}
/* the round table, sitting on short blocks just above the stones */
const Y=.9,TR=1.4,TH=.1;
for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;box(.18,.14,.18,dark,Math.sin(a)*.68,.79,Math.cos(a)*.68)}
for(let z0=-TR,i=0;z0<TR-.01;z0+=TR*2/9,i++){const z1=z0+TR*2/9-.02,w=z=>Math.sqrt(Math.max(.004,TR*TR-z*z)),zs=Array.from({length:7},(_,k)=>lerp(z0,z1,k/6));
const geo=new T.ExtrudeGeometry(new T.Shape(zs.map(z=>new T.Vector2(w(z),-z)).concat(zs.slice().reverse().map(z=>new T.Vector2(-w(z),-z)))),{depth:TH,bevelEnabled:false}).rotateX(-Math.PI/2);
prop(g,geo,wood[i%3],0,Y,0);const sn=wi(prop(g,geo,snow,0,Y+TH,0));sn.scale.set(.95,.35,.985)}
/* two posts up through the table carry a pitched roof */
for(const s of[-1,1]){box(.14,2.5,.14,dark,s*.82,1.25,0);box(.09,.55,.09,dark,s*.64,2.28,0).rotation.z=s*.75}
box(1.95,.12,.12,dark,0,2.48,0);
const run=1.05,rise=.6,len=Math.hypot(run,rise),tilt=Math.atan2(rise,run);
for(const s of[-1,1])for(let k=0;k<4;k++){const t=(k+.5)/4,y=3.14-rise*(1-t),z=s*run*(1-t);box(2.3,.07,len/4+.05,shingle[k%3],0,y,z).rotation.x=s*(tilt-.06);
if(k)wi(box(2.24,.05,len/4+.03,snow,0,y+.07,z)).rotation.x=s*(tilt-.06)}
box(2.36,.1,.14,dark,0,3.18,0);wi(box(2.3,.07,.18,snow,0,3.25,0));
for(const x of[-.99,.99])prop(g,new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-.95,0),new T.Vector2(.95,0),new T.Vector2(0,.55)]),{depth:.05,bevelEnabled:false}).rotateY(Math.PI/2),wood[0],x-.025,2.5,0);
/* four curved benches, joined to the well by a beam each */
for(let k=0;k<4;k++){const a0=k*Math.PI/2+.22+Math.PI/4,a1=a0+Math.PI/2-.44,arc=(r0,r1)=>{const p=[];for(let j=0;j<=8;j++){const a=lerp(a0,a1,j/8);p.push(new T.Vector2(Math.cos(a)*r1,Math.sin(a)*r1))}for(let j=8;j>=0;j--){const a=lerp(a0,a1,j/8);p.push(new T.Vector2(Math.cos(a)*r0,Math.sin(a)*r0))}return new T.Shape(p)};
prop(g,new T.ExtrudeGeometry(arc(1.66,2.08),{depth:.09,bevelEnabled:false}).rotateX(-Math.PI/2),wood[k%3],0,.42,0);
wi(prop(g,new T.ExtrudeGeometry(arc(1.9,2.06),{depth:.03,bevelEnabled:false}).rotateX(-Math.PI/2),snow,0,.51,0));
const am=(a0+a1)/2;box(1.2,.09,.11,dark,Math.cos(am)*1.28,.3,-Math.sin(am)*1.28).rotation.y=am;
for(const a of[a0+.12,a1-.12])prop(g,new T.CylinderGeometry(.06,.06,.42,8),dark,Math.cos(a)*1.87,.21,-Math.sin(a)*1.87)}
/* winter lights: along both eaves, up the gables and round the table */
const BC=[0xff6b5a,0xffd36a,0x7fd38a,0x8ab8ff],bg=Sph(.06,8,6),haloAt=BC.map(()=>[]),halos=BC.map(c=>new T.PointsMaterial({map:glowT,color:c,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.3}));wellHaloM.push(...halos);
let n=0;const bulb=(x,y,z)=>{const i=n++%4,b=M(bg,B(BC[i]));b.position.set(x,y,z);b.userData.c=BC[i];lit.add(batch(b,{tint:1}));wellBulbs.push(b);haloAt[i].push(x,y,z)};
for(const s of[-1,1])for(let i=0;i<=8;i++)bulb(lerp(-1.14,1.14,i/8),2.48-Math.sin(i/8*Math.PI*4)**2*.06,s*1.07);
for(const x of[-1.17,1.17])for(const s of[-1,1])for(const t of[.35,.68,1])bulb(x,2.52+rise*t,s*run*(1-t));
for(let i=0;i<20;i++){const a=i/20*Math.PI*2;bulb(Math.cos(a)*(TR+.04),Y+.02,Math.sin(a)*(TR+.04))}
/* a glow round every bulb, all of one colour drawn together */
halos.forEach((m,i)=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(haloAt[i],3));lit.add(new T.Points(geo,m))});
/* the picnic, only laid while they are sitting at it */
const spread=picnicSpread();spread.position.y=Y+TH;wellFood.add(spread);
wellFood.visible=false;
g.add(wi(lit),wellFood);solid(g,WELL.x,WELL.z,2.3,scene);g.rotation.y=WELL_TURN;weld(g,[lit,wellFood]);
cols.push({x:WELL.x,z:WELL.z,r:1.45});for(let k=0;k<4;k++)for(const d of[-.4,0,.4]){const a=k*Math.PI/2+d+WELL_TURN;cols.push({x:WELL.x+Math.cos(a)*1.87,z:WELL.z-Math.sin(a)*1.87,r:.22})}}
perFrame.push(()=>{if(!winter()||area!=='top')return;const tw=Math.floor(now*2);wellBulbs.forEach((b,i)=>b.material.color.setHex((i+tw)%5?b.userData.c:0xfff6e6));const size=.4/Math.tan(cam.fov*Math.PI/360);/* as wide on screen as a .4 sprite */wellHaloM.forEach((m,i)=>m.size=size);wellHaloM.forEach((m,i)=>m.opacity=.18+nf*(.4+.1*Math.sin(now*2.4+i*1.6)))});

/* --- picnics: while Gus has fruit about him, the children ask him to share it at the well --- */
const picnicFood=()=>{if(HERO!==GUS&&!S.ng)return null;const{apples:a,berries:b}=stock();return a||b?(a>=b?'apples':'berries'):null};
let picnicMenu=false;
/* Erika asks once. After that she only asks at the first chat of each summer when there is an apple; the talk menu always offers it */
const picnicHad=()=>q4().picnicAsked!==undefined||!!S.q.picnicked;
const picnicWish=()=>{const food=picnicFood();if(!food||!picnicHad())return food;return season==='summer'&&!q4().askedSummer&&stock().apples?'apples':null};
perFrame.push(()=>{if(mode==='play'&&season!=='summer'&&(q4().askedSummer||q4().hintedSummer)){delete q4().askedSummer;delete q4().hintedSummer}});
{const before=kidsMenu;kidsMenu=async first=>{const food=first&&picnicWish();if(food){q4().picnicAsked=S.day;if(season==='summer')q4().askedSummer=1;save();
const i=await ask(SE,food==='apples'?'Gus! You have got an APPLE. Picnic at the well? Please please please?':'Gus! Your paws are all purple. Blackberries! Picnic at the well?',['Yes, picnic!','Not now']);
if(i===0)return picnic(food);await say([[SM,'Later, then. We will be listening for munching.']])}
return before(first)}}
perFrame.push(()=>{if(mode!=='play'||area!=='top'||!S.intro||!kidsHere()||!picnicWish()||Math.hypot(pl.x-MAG.x,pl.z-MAG.z)>7)return;
if(picnicHad()?q4().hintedSummer:q4().picnicHint!==undefined)return;q4().picnicHint=S.day;if(season==='summer')q4().hintedSummer=1;save();hint('Erika: "Is that something to eat? Gus! Come and talk to us!"',4.5)});
async function picnic(food=picnicFood()){if(!food){endTalk();return'exit'}endTalk();await cutStart();want='day';area='top';
flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-WELL.x,f.z-WELL.z)<6.5){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
/* a place on the bench at angle `a` round the well, facing the table */
const seat=a=>({x:WELL.x+Math.cos(a+WELL_TURN)*1.86,z:WELL.z-Math.sin(a+WELL_TURN)*1.86,ang:Math.atan2(-Math.cos(a+WELL_TURN),Math.sin(a+WELL_TURN))});
heroCut=true;{const s=seat(0);pl.x=s.x;pl.z=s.z;pl.ang=s.ang;pl.y=groundAt(s.x,s.z,0);GUS.pose='picnic'}
[[MAG,-Math.PI/2],[PART,Math.PI]].forEach(([k,a])=>{const s=seat(a);k.st='cut';k.x=s.x;k.z=s.z;k.ang=s.ang;k.y=0;k.pose='picnic';k.mv=0});
/* what is being eaten, on each plate */
const bits=new T.Group(),red=Ph(0xd8302a,{shininess:80}),purple=Ph(0x2a1038,{shininess:110});
for(const[x,z]of[[-1,.05],[0,1],[1,.05]])if(food==='apples')prop(bits,Sph(.1,10,8),red,x,1.11,z);else for(const[dx,dz]of[[0,0],[.09,.03],[-.07,.06],[.01,-.08]])prop(bits,Sph(.052,8,6),purple,x+dx,1.07,z+dz);
wellFood.add(bits);wellFood.visible=true;
/* seen from the meadow side, clear of the cottage */
camOv={p:new T.Vector3(WELL.x-3.5,3,WELL.z+4.7),l:new T.Vector3(WELL.x+.15,1.3,WELL.z-.2)};
snapCam();S.q.picnicked=1;await fadeIn();banner('Picnic at the well',winter()?'Wrapped up warm':'');
if(food==='apples')useFruit('apples','picked',1);else useFruit('berries','berries',1);save(true);
const line={spring:[SE,'The blossom keeps landing in my lemonade.'],summer:[SE,'This is the best table in the whole world.'],autumn:[SM,'A leaf landed on my plate. I am counting it as salad.'],winter:[SE,'The lights make it taste better.']}[season];
sfx.munch();await say([[SM,food==='apples'?'One apple, cut three ways. I measured.':'Blackberries! One, two, three... Gus, you can have the squashed one.'],line,[SG,'No charge. This once.'],[SM,pickOne(['Write that down, Erika. Gus gave something away.','Mum is never going to believe this.'])]]);sfx.munch();endTalk();
heroCut=false;await cutEnd();wellFood.visible=false;wellFood.remove(bits);GUS.pose='';MAG.pose='';PART.pose='';
pl.x=WELL.x-2.6;pl.z=WELL.z+3;pl.y=groundAt(pl.x,pl.z,0);snapCam();return'exit'}
