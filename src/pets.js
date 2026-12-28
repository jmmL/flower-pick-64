/* ===== two animal friends: Erika's hamster, who gets out, and a grumpy lop-eared rabbit =====
   S.q.ham={n:name,d:the day he came,s:1 at home, 2 loose, 3 home again, c:how far along the trail you are}
   S.q.lop=1 while the rabbit is allowed to come along; S.q.lopf counts the flowers he has enjoyed, and S.q.lopn
   is his name once he is yours */
/* The order is part of the save code: only ever add to the end. Only the Italian names are offered now; the
   first three stay so that a hamster who already has one keeps it */
const HAMNAMES=['Biscuit','Peanut','Crumpet','Gnocchi','Cannoli','Nocciola'];
const HAMPICK=HAMNAMES.slice(3);
const hamst=()=>S.q.ham||{};

/* --- the hamster: a round golden one, cream underneath --- */
const hamG=new T.Group();
{const{ball,limb}=clay,gold=0xe6a455,cream=0xfff0d8,pink=0xf0a8a8,P=[ball([0,.15,-.04],[.15,.14,.18],gold),ball([0,.11,.01],[.14,.1,.15],cream,{k:.04}),ball([0,.23,.11],[.125,.11,.11],gold,{k:.05}),ball([0,.19,.19],[.065,.05,.05],cream,{k:.03})];
for(const s of[-1,1])P.push(ball([s*.075,.19,.14],[.062,.055,.06],cream,{k:.03}),ball([s*.085,.33,.08],[.04,.042,.022],gold,{k:.012}),ball([s*.07,.035,.13],[.035,.027,.055],pink,{k:.02}),ball([s*.1,.035,-.11],[.042,.028,.07],pink,{k:.02}));
hamG.add(M(clay.mesh(P,{cell:.012}),clay.skin));
for(const s of[-1,1]){prop(hamG,Sph(.025,10,8),eyeM,s*.066,.265,.195);prop(hamG,Sph(.008,6,4),B(0xffffff),s*.066-.006,.275,.218)}
prop(hamG,Sph(.017,8,6),B(0xd87080),0,.215,.243);shad(hamG)}

/* --- his cage, on a crate behind the blanket --- */
const CAGEAT=rvA(BASE.x,BASE.z,-2.0,2.05),cageG=new T.Group(),cageDoor=new T.Group(),cageWheel=new T.Group(),cageHam=hamG.clone();
{const wire=Ph(0xc8ccd4,{shininess:90,specular:0xffffff}),wood=L(0xb88a5a),tray=L(0x6f94d6),W=1.05,D=.68,H=.56,y0=.42,
 rod=(p,h,x,y,z,rz=0,rx=0,r=.009)=>{const m=prop(p,new T.CylinderGeometry(r,r,h,5),wire,x,y,z);m.rotation.set(rx,0,rz);return m};
prop(cageG,new T.BoxGeometry(.8,.34,.5),wood,0,.17,0);prop(cageG,new T.BoxGeometry(W+.06,.12,D+.06),tray,0,y0-.02,0);prop(cageG,new T.BoxGeometry(W-.04,.03,D-.04),L(0xf0dca8),0,y0+.05,0);
for(const z of[-D/2,D/2])for(let i=0;i<=6;i++){const x=-W/2+i*W/6;if(z>0&&i>0&&i<3)continue;/* the doorway */rod(cageG,H,x,y0+H/2,z)}
for(const x of[-W/2,W/2])for(let i=1;i<4;i++)rod(cageG,H,x,y0+H/2,-D/2+i*D/4);
for(const z of[-D/2,D/2])rod(cageG,W,0,y0+H,z,Math.PI/2,0,.02);for(const x of[-W/2,W/2])rod(cageG,D,x,y0+H,0,0,Math.PI/2,.02);
for(let i=1;i<6;i++)rod(cageG,D,-W/2+i*W/6,y0+H,0,0,Math.PI/2);
cageDoor.position.set(-W/2+W/6,y0+.05,D/2+.012);for(let i=0;i<=2;i++)rod(cageDoor,.4,i*W/6*.98,.2,0);for(const h of[.01,.4])rod(cageDoor,W*2/6,W/6,h,0,Math.PI/2,0,.018);cageG.add(cageDoor);
cageWheel.position.set(.27,y0+.27,-.14);prop(cageWheel,new T.TorusGeometry(.19,.022,6,24),L(0xe8845f),0,0,0);for(let i=0;i<3;i++)rod(cageWheel,.37,0,0,0,i*Math.PI/3);cageG.add(cageWheel);
cageHam.position.set(-.18,y0+.06,.02);cageHam.scale.setScalar(1.35);cageG.add(cageHam);
cageG.position.set(CAGEAT.x,0,CAGEAT.z);cageG.rotation.y=CYAW+.15;shad(cageG);ao(cageG,0,0,.8,.6,.4);cageG.visible=false;scene.add(cageG)}
const cageCol={x:CAGEAT.x,z:CAGEAT.z,r:.45,off:true};cols.push(cageCol);

/* --- the trail: nibbled seed shells where he has been, and a straw hat where he ended up --- */
const HAMSPOT=[null,rvA(GARDEN.x,GARDEN.z,1.35,2.75),rvA(WELL.x,WELL.z,2.5,2.5),rvA(STALL.x,STALL.z,-2.05,1.05)];
const shells=HAMSPOT.map((p,i)=>{if(!p||i===3)return null;const g=new T.Group(),husk=L(0x3a3430),pale=L(0xf4e8c8);
for(let k=0;k<11;k++){const a=k*2.4,r=.07+.14*Math.sqrt(k)*(1-(k%3)*.1),s=prop(g,Sph(.055,8,5),k%3?pale:husk,Math.cos(a)*r,.04,Math.sin(a)*r);s.scale.set(.75,.35,1.3);s.rotation.y=a*1.7}
g.position.set(p.x,groundAt(p.x,p.z,0),p.z);g.visible=false;scene.add(g);weld(g);return g});
const hatNest=new T.Group(),nestHam=hamG.clone();
{const straw=L(0xe8c870),p=HAMSPOT[3];prop(hatNest,new T.CylinderGeometry(.55,.55,.04,24),straw,0,.03,0);prop(hatNest,new T.CylinderGeometry(.33,.29,.2,24,1,true),Ph(0xe0bc60,{side:T.DoubleSide,shininess:5}),0,.14,0);
prop(hatNest,new T.TorusGeometry(.33,.035,8,28).rotateX(Math.PI/2),L(0xc4523f),0,.23,0);nestHam.scale.setScalar(1.2);nestHam.position.set(0,.03,0);nestHam.rotation.set(0,CYAW+.5,.12);hatNest.add(nestHam);
hatNest.position.set(p.x,groundAt(p.x,p.z,0),p.z);shad(hatNest);hatNest.visible=false;scene.add(hatNest)}

let hamShow=false;/* true while a scene brings him in */
perFrame.push(dt=>{const h=hamst(),on=!!S.q.ham||hamShow,loose=h.s===2;cageG.visible=on;cageCol.off=!on;
shells.forEach((g,i)=>{if(g)g.visible=loose&&h.c===i});hatNest.visible=loose&&h.c===3;
if(hatNest.visible)nestHam.scale.y=1.2*(1+Math.sin(now*2)*.05);
if(loose&&area==='top'&&Math.random()<dt*2){const p=HAMSPOT[h.c];burst(p.x+rand(-.3,.3),.5,p.z+rand(-.3,.3),0xfff6d0,1,{spd:.3,up:1.6,life:.7,sz:.7})}
if(!on)return;cageDoor.rotation.y=loose?-1.9:0;cageHam.visible=!loose;
/* he potters, then has a go on the wheel */
const run=now%11<3.5&&!loose;if(run){cageHam.position.set(.27,.56,-.02);cageHam.rotation.y=Math.PI/2;cageWheel.rotation.z-=dt*7}else{cageHam.position.set(-.18+Math.sin(now*.6)*.14,.48,.02);cageHam.rotation.y=Math.cos(now*.6)>0?1.2:-1.2}
cageHam.position.y+=Math.abs(Math.sin(now*(run?14:6)))*.012});

const HAMCLUE=[null,'Little seed shells head off from the cage. Where do seeds go, around here?',
 'A tiny hole, and half a seed. The footprints wander off towards somewhere people share picnics. Still peckish, is he?',
 'One last crumb, and a tuft of golden fluff with a thread of hat ribbon on it. Now where have you seen plenty of ribbon?'];
async function hamMoment(){await storyStart(CAGEAT.x,CAGEAT.z,[.4,3,4.1],[.1,.6,0],[[ERI,-1.15,.2,.9],[MAG,1.35,-.1,-.9],[GUS,1.5,1.05,-1.7]],CYAW,[-1.4,1.3]);
 await say([[SE,'Magnús has a goldfish. So I have been asking Mum. Every day. At breakfast AND lunch.'],[SM,'And in the night. I heard.']]);
 hamShow=true;sfx.magic();burst(CAGEAT.x,1.1,CAGEAT.z,[0xfff6d0,0xffd890,0xff9ab0],30,{spd:2,up:3});ERI.hop=1.5;banner('A Hamster!',"Erika's very own");await wait(.8);
 const i=await ask(SE,'A HAMSTER! My very own. What shall we call him?',HAMPICK);S.q.ham={n:HAMPICK[i],d:S.day,s:1,c:0};
 await say([[SE,`${HAMPICK[i]}! He is going to be so well behaved. He would never, ever run away.`]].concat(S.q.cat?[[SM,`Does ${S.q.cat} know about this?`],[SE,`${S.q.cat} has been TOLD.`]]:[[SM,'Is the little door shut?'],[SE,'Nearly.']]));
 save(true);await storyEnd();hamShow=false}
async function hamGone(){const h=S.q.ham,who=S.ng?'Magnús':'Gus';
 await storyStart(CAGEAT.x,CAGEAT.z,[.4,3,4.1],[.1,.6,0],[[ERI,-1.15,.2,.9],[MAG,1.35,-.1,-.9],[GUS,1.5,1.05,-1.7]],CYAW,[-1.4,1.3]);
 h.s=2;h.c=1;sfx.hmph();ERI.hop=1.5;banner('Oh No!',`${h.n} has escaped`);twizzle(12);await wait(.8);
 await say([[SE,`${who}! The little door is open. ${h.n} is GONE!`],[SM,'Nobody move. I will stay on the blanket, in case he comes back.'],[SE,'Look! Seed shells. He has left a trail.'],['',HAMCLUE[1]]]);
 save(true);await storyEnd()}
async function hamFound(){const h=S.q.ham,p=HAMSPOT[3];
 await storyStart(p.x,p.z,[-.2,3.3,4.9],[0,.55,0],[[ERI,-1.15,.15,1.2],[MAG,1.35,-.45,-1],[GUS,1.55,1,-1.9]],CYAW,[-1.5,1.3]);
 await say([['','There is a straw hat on the grass. The hat is snoring.'],[SE,`${h.n}!! THERE you are!`]].concat(S.ng?[[SG,'That hat has now been slept in. It is worth much more.'],[SE,'You can have it back when he wakes up.']]:[[SG,'He chose a good hat. He has taste.'],[SE,'You found him! Here. From my own money box. Do not count it, it is all there.']]));
 if(!S.ng)S.coins+=25;h.s=3;h.c=0;sfx.fanfare();confetti(p.x,2,p.z,50);burst(p.x,.6,p.z,0xff9ab0,14,{spd:.8,up:2.2,life:1});ERI.hop=1.5;updHud();
 banner(`${h.n} Is Home!`,S.ng?'Safe and sound':'25 coins');await wait(1);await say([[SM,'I kept his place warm. By which I mean I shut the door.']]);save(true);await storyEnd()}
/* one moment to a chat, after the others have had their turns */
{const before=storyNext;storyNext=()=>{const n=before();if(n||!S.intro)return n;const h=S.q.ham;
 if(!h)return S.q.fish&&found()>=8&&S.day>S.q.stall?hamMoment:null;return h.s===1&&S.day>h.d?hamGone:null}}

spot({x:CAGEAT.x,z:CAGEAT.z,r:1.3,label:'Look',on:()=>!!S.q.ham&&area==='top',act:()=>{const h=S.q.ham;sfx.pop();
 narrate(h.s===2?`The little door is open. ${HAMCLUE[h.c]}`:pickOne([`${h.n} stuffs one more seed into his cheek. There was no room. He made room.`,`${h.n} runs very hard on his wheel and gets nowhere. He seems pleased.`,h.s===3?`${h.n} is looking at the door. You check the door.`:`${h.n} washes his face with both paws.`]))}});
HAMSPOT.forEach((p,i)=>{if(!p)return;spot({x:p.x,z:p.z,r:1.3,label:'Look',on:()=>hamst().s===2&&hamst().c===i&&area==='top'&&(i<3||!isNight()),act:async()=>{
 if(i===3)return hamFound();const h=S.q.ham;h.c=i+1;sfx.magic();burst(p.x,.6,p.z,[0xfff6d0,0xf2c25c],16,{spd:1.2,up:2.5,life:.9});save(true);await narrate(HAMCLUE[i+1])}})});

/* --- the grumpy lop. He keeps well away from the other rabbits, likes a run, and, if you let him, comes
   along in every season but winter. motion.js moves his body, the same as any bunny's --- */
const lop=buns[2];
/* who he will not sit near: the other two, and the big one at the egg games */
const lopShun=()=>{const l=[buns[0],buns[1]];if(season==='spring')l.push(RAB);return l};
const lopClear=(x,z,r)=>{for(const o of lopShun()){const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz)||.01;if(d<r){x=o.x+dx/d*r;z=o.z+dz/d*r}}return{x,z}};
const lopAlong=()=>!!S.q.lop&&season!=='winter';
Object.assign(lop,{idle:0,lap:0,lapT:6,dash:0,hold:false,near:false});
perFrame.push(dt=>{const b=lop;if(inCut||bobbing){b.g.visible=false;b.go=0;return}if(mode==='look')return;b.g.visible=true;if(area!=='top'){b.go=0;return}
 let tx=b.x,tz=b.z,sp=0,face=null;b.t-=dt;
 if(b.hold&&mode==='play'&&$('sure').hidden)b.hold=b.near=false;
 if(b.hold){/* busy with you: he stays put, half turned so his face shows, or comes to sit at your side */
  const R=rv(1,0);if(b.near){tx=pl.x+R.x*1.05;tz=pl.z+R.z*1.05;sp=3}face=turn(Math.atan2(pl.x-b.x,pl.z-b.z),CYAW,b.near?.75:.5)}
 else if(lopAlong()&&mode!=='title'){const dp=Math.hypot(b.x-pl.x,b.z-pl.z),still=Math.hypot(pl.vx,pl.vz)<.5;b.idle=still&&mode==='play'?b.idle+dt:0;
  /* left far behind, after a burrow or a swim: he turns up just behind you */
  if(dp>22){const q=lopClear(pl.x-Math.sin(pl.ang)*3.5,pl.z-Math.cos(pl.ang)*3.5,5);b.x=q.x;b.z=q.z}
  /* stand about for long and he does a lap of you at full tilt, for no reason he will admit */
  if(!still||mode!=='play')b.lap=0;else if(b.idle>b.lapT){b.idle=0;b.lapT=rand(5,11);b.lap=Math.PI*2;b.la=Math.atan2(b.z-pl.z,b.x-pl.x)}
  if(b.lap>0){b.lap-=dt*2.6;b.la+=dt*2.6;tx=pl.x+Math.cos(b.la)*2.8;tz=pl.z+Math.sin(b.la)*2.8;sp=8}
  else{if(!still||dp>3.6){tx=pl.x-Math.sin(pl.ang)*2.5;tz=pl.z-Math.cos(pl.ang)*2.5}else{if(dp<1.9){tx=pl.x+(b.x-pl.x)/(dp||1)*2.3;tz=pl.z+(b.z-pl.z)/(dp||1)*2.3}face=Math.atan2(pl.x-b.x,pl.z-b.z)}
   const q=lopClear(tx,tz,4);tx=q.x;tz=q.z;sp=dp>5?8:5.5}}
 else{/* on his own: a long sulk, then a sudden tear across the grass */
  if(b.t<=0){b.dash=!b.dash;b.t=b.dash?rand(2,3.5):rand(4,9);if(b.dash){const s=meadowSpot(0);if(s){const q=lopClear(s[0],s[1],9);b.tx=q.x;b.tz=q.z}else b.dash=false}}
  const near=lopShun().find(o=>Math.hypot(b.x-o.x,b.z-o.z)<7);
  if(near){const a=Math.atan2(b.x-near.x,b.z-near.z);tx=b.x+Math.sin(a)*4;tz=b.z+Math.cos(a)*4;sp=4.5}else if(b.dash&&season!=='winter'){tx=b.tx;tz=b.tz;sp=5.5}
  else if(mode==='play'&&Math.hypot(b.x-pl.x,b.z-pl.z)<4)face=Math.atan2(b.x-pl.x,b.z-pl.z);/* he turns his back */}
 const dx=tx-b.x,dz=tz-b.z,d=Math.hypot(dx,dz);b.go=0;
 if(sp>0&&d>.3){b.ph+=dt*(sp>5?15:11);const k=.35+1.02*Math.abs(Math.sin(b.ph)),mv=Math.min(d,sp*k*dt);b.x+=dx/d*mv;b.z+=dz/d*mv;b.go=sp>6?1.2:1;b.ang=Math.atan2(dx,dz)}else if(face!==null)b.ang=face;
 bunRoom(b);b.g.position.set(b.x,groundAt(b.x,b.z,0),b.z);b.g.rotation.y=turn(b.g.rotation.y,b.ang,Math.min(1,dt*10))});
/* --- making friends: enough of the flowers he likes and he is yours to name. Nothing in the game says which they
   are; what he turns down he gives back. Each season but winter has one he likes in the open meadow --- */
/* the order is part of the save code: only ever add to the end */
const LOPNAMES=['Meatball','Toastie','Bun'],LOPNEED=8;
const LOPYES={primrose:'Gone, stalk and all. He looks round to see if anybody saw.',corn:'He eats it from the outside in, frill by frill. It takes a while. You are not to rush him.',michaelmas:'Munch. Munch. He narrows his eyes at you. Munch.',
 dandelion:'POOF. There is fluff all over his nose. It was worth it.',sunflower:'It is bigger than his head. That does not stop him.',mallow:'Soft and squashy. For a moment he forgets to frown.',violet:'One bite. He licks his lips, then pretends he did not.',
 pansy:'His nose fizzes. He sneezes. He wants another.',harebell:'He knows this one. He shuts his eyes while he eats it.',blossom:'He eats the petals one at a time, like sweets.',magnolia:'He starts at one side and comes out at the other.'};
const LOPNO={daisy:'A daisy. Everybody gives him daisies. He pushes it back to you with one paw.',lavender:'He sneezes on it, and gives it back. It smells of baths.',fox:'He thumps, hard. Not that one. Not for any rabbit.',butter:'He pulls a face. Far too peppery. You can have it back.',
 crystal:'He taps it with a tooth. Clink. He gives you a long look, and gives it back.',tulip:'He turns right round and sits down. You take that as a no.'};
const LOPNOS=['He sniffs it. He sniffs you. He gives it back.','He looks at it as if it were a wet sock. You put it away again.','One sniff, one thump. No, thank you. Without the thank you.'];
/* what he lets slip as he warms to you */
const LOPWARM={2:'He has shuffled a little closer. He says nothing about it.',4:'One long ear has flopped over your foot. It is staying there.',6:'He gives your knee a very small nudge. When you look down, he is staring at a cloud.'};
const lopIs=()=>S.q.lopn||'The grumpy rabbit';
async function lopAdopt(){lop.near=true;sfx.fanfare();confetti(lop.x,1.6,lop.z,40);burst(lop.x,1,lop.z,0xff9ab0,16,{spd:.8,up:2.2,life:1});
 const i=await ask('','The grumpy rabbit sits down on your feet. He is not moving. It seems you have a rabbit now. What will you call him?',LOPNAMES);
 S.q.lopn=LOPNAMES[i];S.q.lop=1;save(true);sfx.magic();banner(S.q.lopn,'Your very own grumpy rabbit');
 await say([['',`${S.q.lopn}. He thinks it over. He has been called worse.`],['',season==='winter'?'He will come with you in spring. He is not walking on THAT.':'He is coming with you, wherever it is. Somebody has to keep an eye on you.']]);endTalk()}
function lopFeed(x){const i=S.satchel.indexOf(x);if(i<0)return;const yes=LOPYES[x.id];mode='busy';tgt=null;pl.vx=pl.vz=0;lop.hold=true;
 if(!yes){sfx.hmph();after(.4,()=>narrate(LOPNO[x.id]||pickOne(LOPNOS)));return}
 S.satchel.splice(i,1);if(!S.q.lopn)S.q.lopf=Math.min(LOPNEED,(S.q.lopf||0)+1);updHud();save(true);
 /* it is eaten off the grass between the two of you */
 const a=Math.atan2(pl.x-lop.x,pl.z-lop.z),fx=lop.x+Math.sin(a)*.75,fz=lop.z+Math.cos(a)*.75,food=duckFood(x.id),size=food.scale.x;food.position.set(fx,groundAt(fx,fz,0)+.05,fz);
 for(let k=0;k<4;k++)after(.35+k*.35,()=>{sfx.munch();burst(fx,groundAt(fx,fz,0)+.25,fz,SPI[x.id].col,5,{spd:1.1,up:2,life:.5});food.scale.setScalar(size*(1-(k+1)/4)+.001);if(k===3)scene.remove(food)});
 after(1.8,async()=>{burst(lop.x,1,lop.z,0xff9ab0,4,{spd:.6,up:1.8,life:1});const warm=!S.q.lopn&&LOPWARM[S.q.lopf];await say([['',yes]].concat(warm?[['',warm]]:[]));
  if(S.q.lopf>=LOPNEED&&!S.q.lopn)return lopAdopt();endTalk()})}
async function lopMenu(){const list=S.satchel.slice(),opts=list.map(x=>({t:SPI[x.id].name,r:GR[x.g][0]+' · '+x.cm+'cm'+(x.vis?' ★':''),icon:SPI[x.id]}));opts.push('Never mind');
 const i=await ask('',`${lopIs()} is not looking at your satchel. He is not looking at it very hard.`,opts);endTalk();if(i>=list.length)return;
 const x=list[i],why=duckPrecious({id:x.id,x});if(!why)return lopFeed(x);
 askSure(`Offer your ${SPI[x.id].name}?`,why+' If he eats it, it is gone.','Keep it','Offer it',()=>lopFeed(x))}
/* the picture comes in close, with the two of you clear of the words: above them on a tall screen, beside them on a wide one */
{const base=camTarget;camTarget=()=>{base();if(!lop.hold||camOv||inCut||area!=='top'||(mode!=='dialog'&&mode!=='busy'))return;
 const O=rv(0,1),R=rv(1,0),x=(lop.x+pl.x)/2,z=(lop.z+pl.z)/2,y=groundAt(lop.x,lop.z,0),[side,out,h,aim]=portrait?[0,8,6.2,2]:[-3.3,6.6,4.6,.5];
 camT.set(x+R.x*side+O.x*out,y+h,z+R.z*side+O.z*out);lookT.set(x+R.x*side+O.x*aim,y+.3,z+R.z*side+O.z*aim)}}
async function lopTalk(){sfx.hmph();tgt=null;pl.vx=pl.vz=0;pl.ang=Math.atan2(lop.x-pl.x,lop.z-pl.z);lop.hold=true;
 if(S.q.lopf>=LOPNEED&&!S.q.lopn)return lopAdopt();/* the game was shut before he had his name */
 const winter=season==='winter',on=!!S.q.lop,n=S.q.lopn,opts=[];
 if(!winter)opts.push([on?'Keep coming':'Come along, then',on?null:async()=>{S.q.lop=1;save(true);burst(lop.x,1,lop.z,0xff9ab0,6,{spd:.6,up:1.8,life:1});await say([['','He does not look pleased about it. He is already right behind you.']])}]);
 if(S.satchel.length)opts.push(['Offer him a flower',lopMenu]);
 if(!winter&&on)opts.push(['Stay here',async()=>{delete S.q.lop;lop.t=6;lop.dash=false;save(true);await say([['','He sits down with a bump. Fine. FINE.']])}]);
 else opts.push(['Leave him be',null]);
 const line=winter?(on?`${n||'He'} has tucked his paws right under him. He is not walking on THAT. Ask him again in spring.`:`${lopIs()} sits with his back to the snow. He is not speaking to it, or to you.`)
  :on?`${lopIs()} glares up at you. His ears are dusty from all that running.`:`${lopIs()} looks at you sideways. Thump.`;
 if(opts.length<2)return narrate(line);
 const i=await ask('',line,opts.map(o=>o[0])),f=opts[i][1];if(f)await f();if(f!==lopMenu)endTalk()}
const lopSpot=spot({x:0,z:0,r:1.5,label:'Hello',on:()=>area==='top'&&lop.g.visible,act:lopTalk});
perFrame.push(()=>{lopSpot.x=lop.x;lopSpot.z=lop.z});

/* New Game+ journal (the order is part of the save code: only ever add to the end) */
FINDS.push(['hamster','friend','Hamster found','Asleep in a hat.',()=>hamst().s===3],['lop','friend','A grumpy friend','He would never admit it.',()=>S.q.lop]);
