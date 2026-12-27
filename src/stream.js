/* ===== the stream, and the robin who lives on a branch over it ===== */
/* Its course is STREAM in world.js. On rainy spring days a beaver's dam floods it, until someone pulls the dam apart. */
{const curve=new T.CatmullRomCurve3(STREAM.map(([x,z])=>new T.Vector3(x,0,z)),false,'catmullrom',.5),N=90,ACROSS=6;
const pts=curve.getSpacedPoints(N),len=curve.getLength(),side=pts.map((p,i)=>{const t=curve.getTangentAt(i/N);return{x:t.z,z:-t.x}});
const floor=(x,z)=>{const d=shoreD(x,z)-SAND;return d>0?-.9-d*.8:groundAt(x,z,0)};
/* where the dam sits, and how far upstream of it point i is (1 = behind the dam, 0 = below it) */
const DAM=Math.round(N*.56),behind=i=>clamp((DAM+4-i)/8,0,1),taper=i=>{const f=i/N;return(.35+.65*Math.min(1,f*5))*(1+.3*Math.max(0,f-.8)*3)*(1+.08*Math.sin(i*.7))};
const wide=(i,l)=>(2.7+l*(1.6+1.6*behind(i)))*taper(i),swell=(i,l)=>l*(.18+.24*behind(i));
/* a ribbon that lies on the ground; `bulge` swells the middle for a river in spate */
function ribbon(mat,order){const g=new T.BufferGeometry(),pos=new Float32Array((N+1)*(ACROSS+1)*3),uv=new Float32Array((N+1)*(ACROSS+1)*2),idx=[];
for(let i=0;i<=N;i++)for(let j=0;j<=ACROSS;j++){const k=i*(ACROSS+1)+j;uv[k*2]=j/ACROSS;uv[k*2+1]=i/N*len/4;if(i<N&&j<ACROSS)idx.push(k,k+ACROSS+1,k+1,k+1,k+ACROSS+1,k+ACROSS+2)}
g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(idx);
const m=M(g,mat);m.receiveShadow=true;m.frustumCulled=false;m.renderOrder=order;scene.add(m);
m.shape=(extra,lift,level)=>{for(let i=0;i<=N;i++){const p=pts[i],s=side[i],f=i/N,w=wide(i,level)+extra*taper(i),bulge=extra?0:swell(i,level);
for(let j=0;j<=ACROSS;j++){const u=j/ACROSS*2-1,x=p.x+s.x*u*w/2,z=p.z+s.z*u*w/2,k=(i*(ACROSS+1)+j)*3;pos[k]=x;pos[k+1]=floor(x,z)+lift+bulge*(1-u*u)*Math.min(1,f*6);pos[k+2]=z}}
g.attributes.position.needsUpdate=true;g.computeVertexNormals()};return m}
const streaks=ctex(64,128,c=>{c.fillStyle='#d8d8d8';c.fillRect(0,0,64,128);c.lineCap='round';for(let i=0;i<34;i++){const x=6+rnd()*52,y=rnd()*128,l=8+rnd()*22;c.strokeStyle=i%3?'rgba(255,255,255,.95)':'rgba(120,130,140,.45)';c.lineWidth=1.5+rnd()*2;for(const d of[-128,0,128]){c.beginPath();c.moveTo(x,y+d);c.quadraticCurveTo(x+rnd()*5-2,y+d+l/2,x,y+d+l);c.stroke()}}});
const bankM=L(0x8a6a48),waterM=Ph(0x5fb0d0,{map:streaks,shininess:110,specular:0xbbddee});
/* They leave no depth, so the ink line pass sees only the ground under them: otherwise every step where the
   water drops down the hill or over the beach gets a jagged black edge. Drawn after the solid ground. */
for(const m of[bankM,waterM]){m.polygonOffset=true;m.polygonOffsetFactor=m===waterM?-4:-2;m.depthWrite=false}
const bank=ribbon(bankM,5),water=ribbon(waterM,6);
/* stones along the banks, and a little pile where the spring comes out of the hill */
const stoneG=new T.DodecahedronGeometry(1,0),stoneM=L(0xffffff,{map:rockT}),stones=new T.Group();scene.add(stones);
const stone=(x,z,s,lift=0)=>{const m=prop(stones,stoneG,stoneM,x,floor(x,z)+s*.3+lift,z);m.scale.set(s,s*.7,s);m.rotation.set(rnd()*3,rnd()*6,0);shad(m,true);return m};
for(let i=5;i<N-4;i+=4){const p=pts[i],s=side[i],u=(i%8?1:-1)*(1.75+rnd()*.2);stone(p.x+s.x*u,p.z+s.z*u,.13+rnd()*.12)}
[[-.75,.1,.55],[.75,0,.5],[0,-.6,.65],[-.5,-.45,.4],[.55,-.5,.42]].forEach(([x,z,s])=>stone(STREAM[0][0]+x,STREAM[0][1]+z,s));
weld(stones);
/* flowers and bunnies' hidey-holes keep their feet dry */
{const before=clearOf;clearOf=(x,z,pad)=>streamDist(x,z)>pad+1.8&&before(x,z,pad)}

/* --- the alluvial fan: silt the flood drops where the stream meets the sea --- */
/* a silty plume, painted pixel by pixel so it has no edges: sandy at the mouth, thinning to nothing out at sea */
const fanT=ctex(256,256,c=>{const img=c.createImageData(256,256),d=img.data;
const hash=(x,y)=>{const h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)},ease=t=>t*t*(3-2*t);
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=ease(x-i),v=ease(y-j);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)};
const cloud=(x,y)=>noise(x,y)*.55+noise(x*2.3+7,y*2.3)*.3+noise(x*5.1,y*5.1+3)*.15;
for(let py=0;py<256;py++)for(let px=0;px<256;px++){
/* warp the point before measuring, so the outline wanders */
const wx=(px-128)/256+(cloud(px/34,py/34)-.5)*.2,wy=py/256+(cloud(px/34+9,py/34+4)-.5)*.2;
const sx=Math.max(0,Math.abs(wx)-.085),r=Math.hypot(sx*1.15,Math.max(0,wy)),a=Math.atan2(wx,Math.max(.001,wy)+.12);
const fade=clamp(1-(r-.3)/.64,0,1)*clamp(1-(Math.abs(a)-.62)/.55,0,1),streak=noise(a*11+3,r*3.5),
/* stay clear of the picture's border whatever the noise does */
border=clamp(Math.min(px,255-px,255-py)/28,0,1);
const alpha=clamp(Math.pow(ease(fade),.7)*(.75+.6*cloud(px/15,py/15))*(.55+.9*streak),0,1)*border;
const sand=clamp(1-r/.62+(streak-.5)*1.1,0,1),k=4*(cloud(px/6,py/6)-.5)*9,o=(py*256+px)*4;
d[o]=lerp(150,214,sand)+k;d[o+1]=lerp(116,180,sand)+k;d[o+2]=lerp(70,122,sand)+k;d[o+3]=alpha*245}
c.putImageData(img,0,0)});
const mouth=pts[N],out=Math.atan2(mouth.x,mouth.z);
const fan=prop(scene,new T.PlaneGeometry(17,13,32,26).rotateX(-Math.PI/2).translate(0,0,6.1),B(0xffffff,{map:fanT,transparent:true,depthWrite:false}),mouth.x*.985,-1.05,mouth.z*.985);fan.rotation.y=out;fan.renderOrder=2;fan.visible=false;

/* --- the robin's tree, with a low branch reaching out over the water --- */
const bough0=curve.getPointAt(.4),TX=bough0.x+2.6,TZ=bough0.z+2.2,tree=new T.Group();
const limb=(a,b,r0,r1,mat,parent=tree)=>{const d=new T.Vector3().subVectors(b,a),m=prop(parent,new T.CylinderGeometry(r1,r0,d.length(),8),mat,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m};
const V=(x,y,z)=>new T.Vector3(x,y,z),root=V(0,0,0),fork=V(-.1,1.25,-.1),elbow=V(-1.1,.9,-.95),tip=V(-2.15,1.05,-1.85);
limb(root,V(-.1,2.3,0),.34,.2,trunkM);limb(fork,elbow,.17,.12,trunkM);limb(elbow,tip,.12,.06,trunkM);
for(const[a,b]of[[fork,elbow],[elbow,tip]]){const s=wi(limb(a,b,.09,.07,snowM));s.position.y+=.09}
tree.add(leafy(M(crown([[0,3,0,1.15],[.7,2.6,.5,.8],[.5,2.8,-.8,.8],[-.3,3.6,.1,.75]]),leafM[1])));
const nest=new T.Group();prop(nest,new T.TorusGeometry(.26,.11,8,16).rotateX(Math.PI/2),L(0x9a7a4a),0,0,0);prop(nest,new T.CircleGeometry(.26,14).rotateX(-Math.PI/2),L(0x7a5a3a),0,-.02,0);
const eggM=Ph(0x9ad0e8),clutch=[[-.08,0],[.09,.05],[0,-.09]].map(([x,z])=>{const e=prop(nest,Sph(.07,10,8),eggM,x,.05,z);e.scale.y=1.3;e.visible=season==='spring';return e});nest.position.set(elbow.x,elbow.y+.17,elbow.z);tree.add(nest);
tree.position.set(TX,0,TZ);shad(tree);ao(tree,0,0,1.3,1.3,.45);occ(tree,TX,TZ,1.5);scene.add(tree);cols.push({x:TX,z:TZ,r:.65});

const PERCH=V(TX+tip.x+.12,tip.y+.58,TZ+tip.z+.1),bird=robin.clone();bird.visible=true;bird.scale.setScalar(2.2);bird.rotation.order='YXZ';bird.position.copy(PERCH);scene.add(bird);
cols.push({x:PERCH.x,z:PERCH.z,r:.7},{x:TX+(elbow.x+tip.x)/2,z:TZ+(elbow.z+tip.z)/2,r:.35});
const view={p:V(PERCH.x-3.3,PERCH.y+1.5,PERCH.z+3),l:V(PERCH.x+.35,PERCH.y-.15,PERCH.z-.1)},FACE=Math.atan2(-3.3,3);
const STAND={x:TX-.1,z:TZ-2.1},jp=pts[DAM],ds=side[DAM];

/* the beaver's dam: a low bank of mud and twigs all spring, with three fat logs heaped on top for a rainy day */
const across=(g,dz=0,y=0,yaw=0)=>{g.position.set(jp.x+ds.z*dz,floor(jp.x,jp.z)+y,jp.z-ds.x*dz);g.rotation.y=Math.atan2(-ds.z,ds.x)+yaw;return g};
const barkM=L(0x8a6a48,{map:barkT}),paleM=L(0xd8b888),mudM=L(0x6a5038);
const log=(g,x0,x1,y,z,r)=>{limb(V(x0,y,z),V(x1,y+.06,z),r,r*.8,barkM,g);for(const[x,yy]of[[x0,y],[x1,y+.06]])prop(g,Sph(r*.82,8,6),paleM,x,yy,z).scale.x=.35};
const dam=across(new T.Group());for(let i=0;i<11;i++){const x=(i-5)*.42,m=prop(dam,Sph(.36,9,7),mudM,x,.06,Math.sin(i*2.2)*.14);m.scale.set(1.1,.6,1.2)}
for(let i=0;i<22;i++){const x=-2.2+rnd()*4.4,z=rnd()*.7-.35,t=prop(dam,new T.CylinderGeometry(.035,.05,.7+rnd()*.7,5),barkM,x,.2+rnd()*.2,z);t.rotation.set(rnd()*1.2-.6,rnd()*3,Math.PI/2+rnd()*.9-.45)}
shad(dam);dam.visible=false;scene.add(dam);
const sticks=[[-.28,.36,.1,-2.5,2.3],[.3,.48,-.08,-2.2,2.5],[0,.76,.05,-2,2]].map(([dz,y,yaw,x0,x1],i)=>{const g=across(new T.Group(),dz,y,yaw);log(g,x0,x1,0,0,.19-i*.015);limb(V(.4,0,0),V(.95,.5,.2),.06,.02,barkM,g);shad(g);g.visible=false;scene.add(g);return g});

/* --- the beaver: one, and very busy. It fetches sticks from its pile to the dam all spring. --- */
const HOME={x:jp.x+ds.x*4.4,z:jp.z+ds.z*4.4},AT={x:jp.x+ds.x*2.4,z:jp.z+ds.z*2.4},beaver=new T.Group(),bBody=new T.Group(),bStick=new T.Group(),woodpile=new T.Group();
const BV=mkBeaver();
beaver.add(bBody);bBody.add(BV.g);const tail=BV.tail;
{log(bStick,-.65,.65,0,0,.09);bStick.position.set(0,.36,.9);beaver.add(bStick);
for(let i=0;i<6;i++){const g=new T.Group();log(g,-.6,.6,0,0,.09);g.position.set((i%3-1)*.2+(i>2?.1:0),.1+(i>2?.17:0),(i%3-1)*.12);g.rotation.y=(i%2?.12:-.1);woodpile.add(g)}}
beaver.scale.setScalar(1.25);shad(beaver);ao(beaver,0,0,.8,1,.4);beaver.visible=false;scene.add(beaver);
woodpile.position.set(HOME.x+ds.x*1.1,floor(HOME.x+ds.x*1.1,HOME.z)+0,HOME.z-.7);shad(woodpile);woodpile.visible=false;scene.add(woodpile);
let trip=0,wasFlood=false,slap=0;
/* no flowers where the beaver works */
{const before=clearOf;clearOf=(x,z,pad)=>Math.hypot(x-HOME.x,z-HOME.z)>pad+2&&before(x,z,pad)}
function busyBeaver(dt,flood){const on=season==='spring';beaver.visible=dam.visible=woodpile.visible=on;if(!on)return;
if(wasFlood&&!flood)slap=2.5;wasFlood=flood;
const ground=(x,z)=>floor(x,z),toDam=Math.atan2(AT.x-HOME.x,AT.z-HOME.z);
if(slap>0){/* the dam has gone: an indignant smack of the tail */slap-=dt;beaver.position.set(AT.x,ground(AT.x,AT.z),AT.z);beaver.rotation.y=Math.atan2(pl.x-AT.x,pl.z-AT.z);tail.rotation.x=Math.abs(Math.sin(slap*9))*.8;bStick.visible=false;bBody.position.y=0;return}
/* there and back: out with a stick, a pat to settle it, home empty-handed for another */
trip=(trip+dt/(flood?6:9))%1;const t=trip,walking=t<.4||(t>.55&&t<.92),k=t<.4?t/.4:t<.55?1:t<.92?1-(t-.55)/.37:0,x=lerp(HOME.x,AT.x,k),z=lerp(HOME.z,AT.z,k);
beaver.position.set(x,ground(x,z),z);beaver.rotation.y=t<.55||t>.92?toDam:toDam+Math.PI;bStick.visible=t<.47;
BV.walk(now*11,walking?1:0);bBody.position.y=walking?Math.abs(Math.sin(now*11))*.04:0;bBody.rotation.x=t>=.4&&t<.55?Math.abs(Math.sin(now*12))*.18:0;tail.rotation.x=t>.92?Math.abs(Math.sin(now*14))*.5:Math.sin(now*5)*.06}

const drift=[0,1,2,3,4,5,6].map(i=>prop(scene,i%2?new T.CircleGeometry(.17,7).rotateX(-Math.PI/2):new T.BoxGeometry(.5,.08,.09),L(i%2?0x8fb35f:0x6a4a32),0,-5,0));
const foam=Array.from({length:14},()=>prop(scene,new T.CircleGeometry(.16,9).rotateX(-Math.PI/2),B(0xfff6e6,{transparent:true,opacity:.8,depthWrite:false}),0,-5,0));

const fanView={p:V(mouth.x*.78,10,mouth.z*.78),l:V(mouth.x*1.08,-1,mouth.z*1.08)};
const rainyDay=()=>season==='spring'&&S.wx==='rain'&&tday>.1&&tday<.93;
const jamDone=()=>q4().jamDay===S.day,pulled=()=>q4().pullDay===S.day?q4().pulls:0,inFlood=()=>rainyDay()&&!jamDone();
let level=0,silt=0,drawn=-1,peep=2,song=0,beat=0,chirpT=3,close=null,talking=false,shout=0;
const paint=()=>{const ice=season==='winter';bankM.color.setHex(ice?0xc8ccd8:0x8a6a48);waterM.color.setHex(ice?0xc4e4f4:0x5fb0d0).lerp(new T.Color(0x9a7038),level)};
const shape=()=>{drawn=level;bank.shape(.8,.025,level);water.shape(0,.06,level);paint()};
const sing=()=>{song=2.4;[[0,2600,3400,.16],[.2,3500,2900,.12],[.36,2400,3900,.22],[.66,3800,3100,.09],[.77,3800,3100,.09],[.88,3800,3100,.09],[1.08,2900,2200,.2],[1.4,2500,3600,.18],[1.66,4100,2700,.26]].forEach(([d,a,b,l])=>tweet(d,a,b,l,.07))};
const unlook=()=>{if(close){if(camOv===close.v)camOv=null;close=null}};
const lookAt=v=>{tgt=null;pl.vx=pl.vz=0;close={x:pl.x,z:pl.z,v};camOv=v};
/* --- autumn: a sore throat. Only a marsh mallow from the stream bank brings his voice back. --- */
/* one grows on each side of his tree, a little way along the water */
for(const[u,d]of[[.15,2.3],[.66,-2.3]]){const p=curve.getPointAt(u),s=side[Math.round(u*N)];hab('mallow',p.x+s.x*d,p.z+s.z*d)}
const hoarse=()=>season==='autumn'&&!q4().robinCured;
const croak=()=>{tweet(0,850,520,.08,.07,'square');tweet(.17,560,400,.16,.05,'sawtooth')};
let kk=null,kkT=0,cough=2;
async function soreThroat(){
/* give him the humblest one in the satchel */
const rank=x=>'CBAS'.indexOf(x.g)+(x.vis?4:0),mine=S.satchel.filter(x=>x.id==='mallow').sort((a,b)=>rank(a)-rank(b))[0];
if(!mine){await robinScene(async()=>{croak();kkT=1.3;await say([['','The robin opens his beak to sing... and all that comes out is a tiny, scratchy \u201c...kk.\u201d'],['','Poor thing, his throat is sore. I wonder if anything growing might soothe it?']])});return}
S.satchel.splice(S.satchel.indexOf(mine),1);q4().robinCured=1;const first=!q4().robinPaid;q4().robinPaid=1;const c=first?25:5;S.coins+=c;updHud();save(true);
await narrate(`You hold out the marsh mallow. He nibbles a petal, then another, and gives a little cough... Then he drops you a shiny thank-you: ${c} coins!`);
sfx.fanfare();confetti(PERCH.x,2.2,PERCH.z,40);lookAt(view);sing();hint('His voice is back! He sings you his very best autumn song.',5)}
onSeason.push(s=>{song=0;unlook();
/* each new autumn he catches it again */
if(s!=='autumn'&&S.q4)delete S.q4.robinCured;
clutch.forEach(e=>e.visible=s==='spring');/* eggs are only for spring */
/* the first spring anyone sees is a rainy one, so the flood gets met */
if(s==='spring'&&mode!=='title'&&!q4().firstRain){q4().firstRain=1;S.wx='rain'}
level=inFlood()?1:0;silt=level;shape()});
shape();

/* --- what the robin has to say: a cry for help when the water rises, and a tip worth having when it drops --- */
const damView={p:V(jp.x-4.6,floor(jp.x,jp.z)+5,jp.z+4.2),l:V(jp.x,floor(jp.x,jp.z),jp.z)};
async function robinScene(f){unlook();talking=true;tgt=null;pl.vx=pl.vz=0;marker.visible=false;camOv=view;
try{await f()}finally{talking=false;if(camOv===view||camOv===damView)camOv=null;endTalk()}}
const plead=()=>robinScene(async()=>{q4().pleaDay=S.day;save();const me=playAs==='erika'?'Erika':'Gus';tweet(0,3600,4300,.1);tweet(.16,3600,4300,.1);
await say([['Robin',`Peep! Peep! ${me}! Help me, please! The stream is rising, and it is nearly up to my nest!`]]);
camOv=damView;await say([['Robin',"The beaver's logs are stopping the water. I am far too small to move them. Will you pull them out?"]])});
const thank=(s,coins)=>robinScene(async()=>{sing();
await say([['Robin','You did it! My eggs are safe and dry. Thank you, thank you!']].concat(s?
 [['Robin',`A bird sees a lot from up here. Let me tell you how to find something new: the ${s.name}.`],['Robin',tipText(s)],
  ['Robin',`Take these too: ${coins} shiny coins. My tip is written in your journal, so you will not forget it.`]]:
 [['Robin',`There is nothing left on this island that you have not found! So please take these ${coins} shiny coins.`]]))});

spot({x:STAND.x,z:STAND.z,r:2,label:'Robin',on:()=>area==='top',act:async()=>{tgt=null;pl.vx=pl.vz=0;
if(inFlood()){await plead();return}
if(hoarse()){await soreThroat();return}
lookAt(view);sing();
hint(season==='winter'?pickOne(['The robin puffs out his red chest and sings, just for you.','Tweedle-ee! Winter is not so bad with company.']):rainyDay()?'His nest is safe and dry. He sings you his very best song.':season==='spring'?'The robin is keeping his eggs warm. He sings a little hello.':'The robin bobs on his branch and sings.',4)}});
spot({x:mouth.x-3.6,z:mouth.z-2.6,r:2.2,label:'Look',on:()=>area==='top'&&fan.visible,act:()=>{lookAt(fanView);close.t=5;hint('All the mud the flood carried, spread out where the stream meets the sea. That is a fan!',5)}});
spot({x:jp.x-ds.x*2.8,z:jp.z-ds.z*2.8,r:1.9,label:'Pull',on:()=>area==='top'&&inFlood(),act:()=>{const n=pulled()+1,g=sticks[n-1];mode='busy';pl.pose='dig';sfx.dig();
after(.7,async()=>{pl.pose='';mode='play';q4().pullDay=S.day;q4().pulls=n;sfx.pop();burst(g.position.x,g.position.y+.2,g.position.z,[0x9ad8ff,0x9a7440],22,{spd:3,up:5,life:1});
if(n<3){save(true);hint(['Heave! One stick out.','Nearly there. One more!'][n-1],3);return}
q4().jamDay=S.day;const first=!q4().jamPaid;q4().jamPaid=1;const c=first?25:5;S.coins+=c;
/* the tip is kept before he says it, so closing the game mid-sentence cannot lose it */
const s=chooseTip();if(s&&!toldTip(s.id))(S.q.tips||(S.q.tips=[])).push(s.id);updHud();save(true);sfx.fanfare();confetti(PERCH.x,2.2,PERCH.z,40);
await narrate('Whoosh! The dam gives way and the water drops away from the nest. The beaver slaps its tail and goes off for more sticks.');await thank(s,c)})}});

perFrame.push(dt=>{
if(close){if((close.v===view?song<=0:(close.t-=dt)<=0)||mode!=='play'||Math.hypot(pl.x-close.x,pl.z-close.z)>.4)unlook();else{HERO.g.visible=false;if(HERO===GUS)GUS.shadow.visible=false}}
if(talking){HERO.g.visible=false;if(HERO===GUS)GUS.shadow.visible=false}
const flood=inFlood();
if(mode!=='title'){level+=((flood?1:0)-level)*Math.min(1,dt*.9);if(Math.abs(level-(flood?1:0))<.01)level=flood?1:0}
if(Math.abs(level-drawn)>.008||(level!==drawn&&(level===0||level===1)))shape();
/* the fan builds with the flood and lingers, washing away slowly */
silt=season!=='spring'?0:level>silt?level:Math.max(0,silt-dt*.012);fan.visible=silt>.02;fan.material.opacity=Math.min(1,silt*1.5);fan.scale.setScalar(.45+.55*silt);
if(season!=='winter')streaks.offset.y-=dt*(.22+level*.7);
sticks.forEach((s,i)=>s.visible=flood&&i>=pulled());dam.position.y=floor(jp.x,jp.z)+level*.3;/* the bank of mud rides up with the water */busyBeaver(dt,flood);
drift.forEach((m,i)=>{const k=((now*.08+i*.143)%1+1)%1,p=curve.getPointAt(k),s=side[Math.round(k*N)],k2=Math.round(k*N),u=Math.sin(i*2.7)*wide(k2,level)*.36;m.visible=level>.5;m.position.set(p.x+s.x*u,floor(p.x+s.x*u,p.z+s.z*u)+.09+swell(k2,level)*.9,p.z+s.z*u);m.rotation.y=now+i});
foam.forEach((m,i)=>{const k=((now*.11+i*.0714)%1+1)%1,p=curve.getPointAt(k),s=side[Math.round(k*N)],u=(i%2?1:-1)*wide(Math.round(k*N),level)*.43,x=p.x+s.x*u,z=p.z+s.z*u;m.visible=level>.5;m.position.set(x,floor(x,z)+.14,z);m.scale.setScalar(.6+.5*Math.sin(now*3+i*2))});
if(kkT>0){kkT-=dt;if(!kk){kk=word('...kk','#d8d4c8');scene.add(kk)}kk.position.set(PERCH.x+.35,PERCH.y+.75+(1.3-kkT)*.3,PERCH.z);kk.material.opacity=Math.min(1,kkT*2)}
if(kk)kk.visible=kkT>0&&hoarse()&&area==='top';
if(area!=='top')return;
const near=Math.hypot(pl.x-PERCH.x,pl.z-PERCH.z);
if(song>0){song-=dt;beat-=dt;if(beat<=0){beat=.34;puffNote(PERCH.x,PERCH.y+.55,PERCH.z)}bird.rotation.set(-.35+Math.sin(now*22)*.08,close||talking?FACE-.35:CYAW,0);bird.position.set(PERCH.x,PERCH.y+Math.abs(Math.sin(now*11))*.05,PERCH.z)}
else if(talking&&flood){/* hovering, to be heard */bird.position.set(PERCH.x,PERCH.y+.25+Math.sin(now*9)*.1,PERCH.z);bird.rotation.set(Math.sin(now*14)*.15,FACE,0)}
else if(flood){/* in a flap: round and round the nest */const a=now*4.2;bird.position.set(TX+elbow.x+Math.cos(a)*.8,2+Math.sin(now*7)*.22,TZ+Math.sin(a)*.8);bird.rotation.set(0,-a,0);
if(mode==='play'){peep-=dt;if(peep<=0){peep=rand(2,3.2);if(near<11){tweet(0,3600,4300,.1);tweet(.16,3600,4300,.1)}}
/* a cry that can be seen from further off, and, the first time he is near each flood, a proper plea */
shout-=dt;if(shout<=0&&near<24){shout=1.6;sayAt('Help!',bird.position.x,bird.position.y+.8,bird.position.z,'#ffe08a')}
if(S.intro&&!inCut&&pl.gr&&q4().pleaDay!==S.day&&(near<9||Math.hypot(pl.x-jp.x,pl.z-jp.z)<7))void plead()}}
else if(hoarse()){/* hunched and fluffed up, with a scratchy little cough now and then */
if(mode==='play'&&!isNight()){cough-=dt;if(cough<=0){cough=rand(3.5,5);if(near<11){croak();kkT=1.3}}}
const jolt=kkT>1?Math.abs(Math.sin(now*26))*.1:0;bird.position.set(PERCH.x,PERCH.y-.06+jolt,PERCH.z);bird.rotation.set(.32+jolt,CYAW+Math.sin(now*.4)*.25,0)}
else{bird.position.set(PERCH.x,PERCH.y+Math.max(0,Math.sin(now*2.2)-.93)*1.5,PERCH.z);bird.rotation.set(0,CYAW+Math.sin(now*.7)*.6,0);
if((season==='winter'||season==='autumn')&&mode==='play'&&!isNight()){chirpT-=dt;if(chirpT<=0){chirpT=8;if(near<12)sing()}}}})}
