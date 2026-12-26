/* ===== summer nights: a barbecue at the well with Professor Hoot as pitmaster, or on another night four owls
   who sing without any instruments. One thing a night at most.
   S.q.snight={day, kind: 'bbq', 'owls' or ''}: what tonight holds. S.q.bbqHad, S.q.owlsHeard: found once.
   S.q.bbqAte: the night supper was last eaten. ===== */
const OWLSTAGE={x:-5,z:3};
const summerNight=()=>season==='summer'&&S.intro&&isNight();
/* settled once, at nightfall: the two take turns until both have been found, then there are quiet nights too */
function nightKind(){if(!summerNight())return'';let n=S.q.snight;
 if(!n||n.day!==S.day){const a=S.q.bbqHad,b=S.q.owlsHeard;
  n=S.q.snight={day:S.day,kind:!a&&!b?(n&&n.kind==='bbq'?'owls':'bbq'):!a?'bbq':!b?'owls':['bbq','owls',''][S.day%3]};save()}
 return n.kind}
const bbqOn=()=>nightKind()==='bbq',owlsOn=()=>nightKind()==='owls';
let nightHold=null;/* the hour is held still while supper is eaten or the owls sing */

/* The models for a night are only made when that night comes, and thrown away after it, so the phone holds
   nothing for them the rest of the time. Materials are made once. */
const binNight=g=>{g.traverse(o=>{if(o.isMesh&&o.geometry!==aoG&&o.geometry!==shadowG)o.geometry.dispose()});scene.remove(g)};
const glowM=(color,opacity,add=true)=>new T.SpriteMaterial({map:glowT,color,blending:add?T.AdditiveBlending:T.NormalBlending,transparent:true,depthWrite:false,opacity});
const glowAt=(g,m,x,y,z,w,h=w)=>{const s=new T.Sprite(m);s.scale.set(w,h,1);s.position.set(x,y,z);g.add(s);return s};

/* --- the barbecue, beside the well on the side you walk up from --- */
const GRILL={x:WELL.x+2.7,z:WELL.z+2.5};
const grillCol={x:GRILL.x,z:GRILL.z,r:.75,off:true};cols.push(grillCol);
const iron=Ph(0x35323a,{shininess:50,specular:0x666666}),ironIn=Ph(0x35323a,{side:T.DoubleSide,shininess:40}),woodN=L(0x8a6444),coalA=B(0xff7a28),coalB=B(0xffc050),sausageM=Ph(0xb0502c,{shininess:60}),cornM=Ph(0xf2c840,{shininess:30});
const apron=L(0xfff6e6,{side:T.DoubleSide,emissive:0x333028}),apronBand=L(0xd84a3a,{side:T.DoubleSide,emissive:0x401008}),steel=Ph(0xc8ccd4,{shininess:120,specular:0xffffff}),crateM=L(0xa47a4e);
const LCOL=[0xffc060,0xff8a70,0xffe090],lampsM=LCOL.map(c=>B(c)),lampGlow=LCOL.map(c=>glowM(c,.4)),grillGlow=glowM(0xff8a30,.55),smokeM=Array.from({length:6},()=>glowM(0xc8c4cc,0,false));
let BBQ=null;/* {g, cook, cookAt, smoke} while it is out */
function mkBarbecue(){const root=new T.Group(),g=new T.Group(),lamps=new T.Group(),smoke=[];
 prop(g,new T.CylinderGeometry(.55,.55,1.3,18,1,true,Math.PI,Math.PI).rotateZ(Math.PI/2),ironIn,0,.95,0);
 for(const x of[-.65,.65])prop(g,new T.CircleGeometry(.55,14,Math.PI,Math.PI).rotateY(Math.PI/2),ironIn,x,.95,0);
 for(const x of[-.55,.55])for(const z of[-.3,.3])prop(g,new T.CylinderGeometry(.04,.04,.75,6),iron,x,.36,z);
 for(let i=0;i<16;i++)prop(g,new T.DodecahedronGeometry(.1,0),i%3?coalA:coalB,-.48+(i%8)*.137,.74+(i%2)*.03,(i<8?-.14:.13));
 for(let i=0;i<11;i++)prop(g,new T.CylinderGeometry(.012,.012,1.02,4).rotateX(Math.PI/2),iron,-.6+i*.12,.97,0);
 for(let i=0;i<4;i++)prop(g,new T.CylinderGeometry(.055,.055,.26,10).rotateX(Math.PI/2),sausageM,-.45+i*.17,1.035,.02).rotation.y=.12;
 for(const x of[.27,.45])prop(g,new T.CylinderGeometry(.07,.07,.36,10).rotateX(Math.PI/2),cornM,x,1.05,-.03);
 prop(g,new T.BoxGeometry(.4,.06,.8),woodN,.92,.93,0);
 glowAt(g,grillGlow,0,1,.1,2.2,1.3);solid(g,0,0,.9,root);weld(g);g.rotation.y=.5;
 /* Professor Hoot, in an apron, holding the tongs, on an upturned crate so he can see over things */
 const cook=mkOwl();prop(cook.g,new T.CylinderGeometry(.43,.45,.46,18,1,true,-.85,1.7),apron,0,.4,0).scale.z=.99;
 prop(cook.g,new T.CylinderGeometry(.452,.455,.06,18,1,true,-.85,1.7),apronBand,0,.6,0);
 const tongs=new T.Group();for(const s of[-1,1])prop(tongs,new T.BoxGeometry(.035,.035,.55),steel,s*.05,0,.2).rotation.y=-s*.09;
 tongs.position.set(.42,.62,.22);tongs.rotation.x=.25;cook.g.add(tongs);weld(tongs);
 const crate=prop(cook.g,new T.BoxGeometry(.62,1,.62),crateM,0,-.5,0);
 const cookAt=(x,y,z,turn_)=>{cook.g.position.set(x,y,z);cook.g.rotation.y=turn_;crate.scale.y=y;crate.position.y=-y/2};
 cookAt(-.15,.32,-.95,.35);root.add(cook.g);
 for(let i=0;i<6;i++)smoke.push(glowAt(root,smokeM[i],0,1.2,0,.35));
 /* paper lanterns under the well roof */
 const bulb=Sph(.11,10,8);for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.3,x=WELL.x-GRILL.x+Math.cos(a)*1.05,z=WELL.z-GRILL.z+Math.sin(a)*1.05;
  prop(lamps,bulb,lampsM[i%3],x,2.28,z).scale.y=1.2;glowAt(root,lampGlow[i%3],x,2.28,z,.8)}
 root.add(lamps);weld(lamps);
 root.position.set(GRILL.x,0,GRILL.z);scene.add(root);return{g:root,cook,cookAt,smoke}}

/* --- what is on the table: supper first, then the pudding, barbecued black bananas in white dishes --- */
const tableAt=(dx,dz)=>({x:WELL.x+dx,z:WELL.z+dz}),TOP_Y=1;
/* one place in front of each of the three, and one on the side nearest you */
const PLACES=[0,-Math.PI/2,Math.PI].map(a=>tableAt(Math.cos(a+WELL_TURN)*1.02,-Math.sin(a+WELL_TURN)*1.02)).concat(tableAt(-.55,.85));
const china=Ph(0xffffff,{shininess:90,specular:0xffffff,emissive:0x3a3a40}),skinM=Ph(0x1d130d,{shininess:70,specular:0x8a6a50}),flesh=L(0xffe9a8,{emissive:0x4a3c18}),bun=L(0xd89a50,{emissive:0x201004}),banger=Ph(0xa8482a,{shininess:60});
let TABLE=null;/* {supper, pud} while you are eating */
function mkTable(){const supperG=new T.Group(),pudG=new T.Group();
 const dish=new T.LatheGeometry([[.001,0],[.2,0],[.34,.07],[.325,.085],[.19,.025],[.001,.025]].map(p=>new T.Vector2(...p)),26);
 const bend=(k,y)=>new T.CatmullRomCurve3([-1,-.5,0,.5,1].map(t=>new T.Vector3(t*.23*k,y,t*t*.1-.05)));
 PLACES.forEach((p,i)=>{const s=new T.Group(),b=new T.Group();for(const g of[s,b]){g.position.set(p.x,TOP_Y,p.z);g.rotation.y=i*.7-.6;prop(g,dish,china,0,0,0)}
  prop(s,new T.CylinderGeometry(.06,.06,.3,10).rotateZ(Math.PI/2),bun,0,.09,0);prop(s,new T.CylinderGeometry(.035,.035,.36,10).rotateZ(Math.PI/2),banger,0,.14,0);
  /* a fat black curve with a stalk, split along the top to show it soft and golden inside */
  prop(b,new T.TubeGeometry(bend(1,.095),16,.07,10),skinM,0,0,0);for(const t of[-1,1])prop(b,Sph(.068,10,8),skinM,t*.23,.095,.05);
  prop(b,new T.CylinderGeometry(.018,.03,.09,6),skinM,-.28,.12,.09).rotation.z=1.1;
  prop(b,new T.TubeGeometry(bend(.72,.15),16,.033,8),flesh,0,0,0);for(const t of[-1,1])prop(b,Sph(.033,8,6),flesh,t*.166,.15,.002);
  supperG.add(s);pudG.add(b)});
 weld(supperG);weld(pudG);supperG.visible=pudG.visible=false;scene.add(supperG,pudG);return{supper:supperG,pud:pudG}}
const binTable=()=>{if(TABLE){binNight(TABLE.supper);binNight(TABLE.pud);TABLE=null}};

async function supper(){await cutStart();BBQ=BBQ||mkBarbecue();TABLE=TABLE||mkTable();nightHold=tday;want='night';area='top';
 const again=!!S.q.bbqHad,P=PART===ERI?SE:SG,seat=a=>({x:WELL.x+Math.cos(a+WELL_TURN)*1.86,z:WELL.z-Math.sin(a+WELL_TURN)*1.86,ang:Math.atan2(-Math.cos(a+WELL_TURN),Math.sin(a+WELL_TURN))});
 flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-WELL.x,f.z-WELL.z)<7){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 const sit_=()=>{const s=seat(0);Object.assign(pl,{x:s.x,z:s.z,ang:s.ang,y:groundAt(s.x,s.z,0),vx:0,vz:0,pose:''});heroCut=true;HERO.x=pl.x;HERO.z=pl.z;HERO.y=pl.y;HERO.ang=s.ang;HERO.mv=0;HERO.pose='picnic'};
 /* first, the pitmaster at work */
 Object.assign(pl,{x:GRILL.x-1.7,z:GRILL.z+1,y:0,ang:Math.atan2(1.7,-1),vx:0,vz:0});heroCut=true;HERO.x=pl.x;HERO.z=pl.z;HERO.y=0;HERO.ang=pl.ang;HERO.pose='';
 camOv={p:new T.Vector3(GRILL.x-.4,3,GRILL.z+4.6),l:new T.Vector3(GRILL.x-.2,.9,GRILL.z-.3)};snapCam();await fadeIn();
 sizzle();sfx.hoot();
 await say(again?[[SPH,'Hoo. The coals are exactly right. I have been staring at them for an hour.'],[SPH,'Sit, sit. A sausage waits for no one.']]
  :[[SPH,'Hoo. Welcome. Tonight I am not Professor. Tonight I am Pitmaster.'],[SPH,'One turns a sausage once. Once. That is science.']]);endTalk();
 await fadeOut();sit_();TABLE.supper.visible=true;BBQ.cookAt(WELL.x+2.65-GRILL.x,.6,WELL.z-.95-GRILL.z,-1);
 camOv={p:new T.Vector3(WELL.x-3.6,3.1,WELL.z+4.8),l:new T.Vector3(WELL.x+.1,1.2,WELL.z-.1)};snapCam();await fadeIn();
 banner('Barbecue at the well');sfx.munch();
 await say(again?[[SM,'Mine is a bit black.'],[SPH,'Hoo. That is called flavour.'],[P,'The moths have come for supper too.']]
  :[[SM,'Pitmaster! Mine is on fire!'],[SPH,'Hoo. Briefly. Blow on it.'],[P,'Eating outside in the dark is the best kind of eating.']]);sfx.munch();
 await say([[SPH,'And now. Hoo-hoo. The MAIN dessert.']]);endTalk();
 await fadeOut();TABLE.supper.visible=false;TABLE.pud.visible=true;
 const d=PLACES[3];camOv={p:new T.Vector3(d.x-.55,2.05,d.z+.85),l:new T.Vector3(d.x,1.08,d.z),exact:1};snapCam();await fadeIn();sfx.magic();
 await say(again?[[SPH,'Barbecued black banana, in a white dish. There is no improving it.']]
  :[[SPH,'The barbecued black banana. Served, as is proper, in a white dish.'],[P,'It has gone completely black.'],[SPH,'Hoo. As intended. Look inside.']]);endTalk();
 await fadeOut();camOv={p:new T.Vector3(WELL.x-3.6,3.1,WELL.z+4.8),l:new T.Vector3(WELL.x+.1,1.2,WELL.z-.1)};snapCam();await fadeIn();sfx.munch();
 await say(again?[[SM,'I am eating the middle and keeping the outside as a boat.'],[P,'Warm banana. Warm night. Do not talk to me.']]
  :[[SM,'It is like custard wearing a coat!'],[P,HERO===GUS?'I want to lick the dish. I am going to lick the dish.':'I could sell these. I could sell these for SO much.'],[SPH,'Hoo. My work here is done.']]);sfx.munch();endTalk();
 S.q.bbqHad=1;S.q.bbqAte=S.day;heroCut=false;HERO.pose='';await cutEnd();
 binTable();BBQ.cookAt(-.15,.32,-.95,.35);
 NPCS().forEach(k=>{k.st='inside';k.pose='';k.g.visible=false});
 pl.x=GRILL.x-1.6;pl.z=GRILL.z+1.4;pl.y=groundAt(pl.x,pl.z,0);nightHold=null;snapCam();save(true)}
/* the sizzle and spit off the coals */
function sizzle(v=1){if(!AC)return;for(let i=0;i<14;i++)nz(at(i*.09+Math.random()*.05),.07,.035*v,'bandpass',3200+Math.random()*3000,2,sfxBus)}
spot({x:GRILL.x,z:GRILL.z,r:2.4,label:'Supper',on:()=>area==='top'&&bbqOn()&&!nightHold,act:async()=>{sfx.hoot();
 if(S.q.bbqAte===S.day){await say([[SPH,pickOne(['Hoo. The kitchen is closed. The kitchen is me, and I am full.','Hoo. I am guarding the last banana skin. For research.'])]]);endTalk();return}
 const i=await ask(SPH,'Hoo. Supper is nearly ready. Are you stopping?',['Yes, please!','Not yet']);endTalk();if(i===0)return supper()}});

/* --- the owls: a Corsican choir. Professor Hoot and three western barn owls, the kind that live on Corsica,
   standing close in a half circle. They sing in the island's way, as in a paghjella: the seconda starts alone
   with the tune, the bassu comes in under it, then the terza above, turning round its notes. A wing to the ear
   is how a singer hears the others. The song itself is our own. --- */
const owlSpots=[[-1.2,.12],[-.42,-.3],[.42,-.3],[1.2,.12]];
const owlCols=owlSpots.map(([u,w])=>{const q=rvA(OWLSTAGE.x,OWLSTAGE.z,u,w),c={x:q.x,z:q.z,r:.5,off:true};cols.push(c);return c});
const moonM=glowM(0x9ab8ff,.2);
/* --- a western barn owl: a white heart of a face, dark eyes, long pale legs, gold and grey on the back --- */
let barnSkin=null;
function mkBarnSkin(){const{ball,limb,ss}=clay,gold=0xd9a35c,P=[ball([0,.56,-.01],[.29,.43,.27],gold),ball([0,1.02,.01],[.33,.31,.27],gold,{k:.13}),ball([0,.22,-.17],[.13,.2,.08],0xc89a62,{k:.08})];
 for(const s of[-1,1])P.push(ball([s*.29,.54,-.05],[.085,.34,.2],0xc59358,{k:.03}),limb([s*.11,.24,.03],[s*.13,.04,.07],.062,.035,0xf6efe0,{k:.04}),limb([s*.13,.04,.07],[s*.16,.028,.24],.032,.022,0xd8b8a0,{k:.02}),limb([s*.13,.04,.07],[s*.07,.028,.22],.032,.022,0xd8b8a0,{k:.02}));
 const white=new T.Color(0xfbf4e6),grey=new T.Color(0x9a94a0),dot=new T.Color(0x8a6440);
 return clay.mesh(P,{cell:.026,paint:(c,x,y,z)=>{const n=Math.sin(x*23+y*7)*Math.sin(y*19+z*11)*Math.sin(z*17+x*5);
  const front=ss(.03,.13,z)*ss(.9,.74,y)*ss(.3,.2,Math.abs(x))*ss(.14,.26,y);
  if(front>0){c.lerp(white,front);if(n>.32&&front>.8)c.lerp(dot,.55)}
  else if(y>.3&&(z<.05||y>1.2))c.lerp(grey,ss(-.1,.45,n)*.75)}})}
const heart=k=>{const s=new T.Shape();s.moveTo(0,.13*k);s.bezierCurveTo(.07*k,.23*k,.27*k,.19*k,.26*k,.02*k);s.bezierCurveTo(.25*k,-.13*k,.08*k,-.16*k,0,-.24*k);
 s.bezierCurveTo(-.08*k,-.16*k,-.25*k,-.13*k,-.26*k,.02*k);s.bezierCurveTo(-.27*k,.19*k,-.07*k,.23*k,0,.13*k);return s};
/* the face is a shallow dish: its edges lie back round the head */
const disc=(k,d)=>{const g=new T.ExtrudeGeometry(heart(k),{depth:d,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:14}),p=g.attributes.position;
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,p.getZ(i)-x*x*1.5-y*y*.7)}g.computeVertexNormals();return g};
const faceM=L(0xfffaf0,{emissive:0x35322c}),rimM=L(0xc98a48,{emissive:0x241408}),eyeB=Ph(0x140c0c,{shininess:120,specular:0xffffff}),beakM=L(0xeecfa8),browM=L(0xe0c8a8);
function mkBarnOwl(){barnSkin=barnSkin||mkBarnSkin();const g=new T.Group(),geo=barnSkin.clone(),skin=M(geo,clay.skin);g.add(skin);
 const wing=s=>({at:[s*.26,.78,0],w:(x,y)=>clay.ss(.19,.27,x*s)*clay.ss(.92,.78,y)*clay.ss(.12,.24,y)});
 const bend=clay.rig(geo,{head:{at:[0,.84,0],w:(x,y)=>clay.ss(.74,.92,y)},wl:wing(-1),wr:wing(1)});
 const head=new T.Group();head.position.y=.84;g.add(head);const face=new T.Group();face.position.set(0,.2,.27);head.add(face);
 prop(face,disc(1.12,.02),rimM,0,0,-.02);prop(face,disc(1,.035),faceM,0,0,0);
 prop(face,new T.BoxGeometry(.018,.15,.02),browM,0,.045,.06);
 const eyes=new T.Group();eyes.position.y=.025;face.add(eyes);for(const s of[-1,1]){prop(eyes,Sph(.052,12,10),eyeB,s*.09,0,.043).scale.set(1,1.12,.6);prop(eyes,Sph(.012,6,4),B(0xffffff),s*.09+.015,.02,.078)}
 prop(face,new T.ConeGeometry(.033,.13,8),beakM,0,-.085,.065).rotation.x=Math.PI-.25;
 const jaw=new T.Group();jaw.position.set(0,-.13,.04);face.add(jaw);prop(jaw,new T.ConeGeometry(.022,.055,8),beakM,0,-.02,.015).rotation.x=Math.PI-.1;
 shad(g);weld(eyes);weld(face,[eyes,jaw]);
 let talk=0,look=0,hold=1,yaw=0;
 /* cup: a wing held to the ear, 0 to 1 */
 const live=(dt,talking,cup=0)=>{talk+=((talking?1:0)-talk)*Math.min(1,dt*5);hold-=dt;if(hold<=0){hold=rand(1.5,4);look=pickOne([-.6,-.3,0,0,.3,.6])}
  yaw+=((talking?0:look)-yaw)*Math.min(1,dt*6);const nod=-.13*talk+Math.sin(now*2.1)*.04*talk,tilt=cup*.16+Math.sin(now*1.3)*.05*talk;
  head.rotation.set(nod,yaw,tilt,'YXZ');bend({head:[nod,yaw,tilt],wl:[0,0,-talk*.08],wr:[-cup*.45,0,talk*.08+cup*2.95]});
  jaw.position.y=-.13-talk*(.03+Math.abs(Math.sin(now*3.3))*.025);eyes.scale.y=talk>.5&&now%4<1.6?.45:now%3.7<.13?.1:1;
  g.children[0].scale.y=1+Math.sin(now*2.2)*.012};
 return{g,live}}

let CHOIR=null;/* {g, singers} while they are there */
function mkChoir(){const root=new T.Group(),stage=new T.Group();
 ao(stage,0,-.1,2.1,1,.35);root.add(stage);
 /* terza, seconda and a second bassu are barn owls; Professor Hoot sings bassu too, on the end */
 const singers=owlSpots.map(([u,w],i)=>{const hoot=i===0,o=hoot?mkOwl():mkBarnOwl(),size=hoot?1.08:[0,1.2,1.14,1.04][i];
  o.g.scale.setScalar(size);o.g.position.set(u,0,w);o.g.rotation.y=-u*.3;root.add(o.g);return{...o,x:u,z:w,size,part:['bassu','bassu','seconda','terza'][i],cup:0}});
 glowAt(root,moonM,0,1,-.8,6,3.4);root.position.set(OWLSTAGE.x,0,OWLSTAGE.z);root.rotation.y=CYAW;scene.add(root);return{g:root,singers}}

/* --- the voices. One owl, one phrase, sung in a single breath so it slides from note to note: a reedy open
   throat shaped into a vowel. notes: [midi, seconds, turn]; turn flicks up and back near the end of a note --- */
const VOWELS={a:[750,1180,2600],e:[500,1750,2500],o:[520,920,2500],u:[420,800,2350]};
function owlSing(notes,d,v,pan,vow='a'){if(!AC)return;const t0=at(d),len=notes.reduce((a,n)=>a+n[1],0),src=gn(1,t0),g=gn(.0001,t0),lfo=osc('sine',5.6+pan,t0),depth=gn(0,t0),f0=mtof(notes[0][0]);
 const os=[0,7].map(c=>{const o=osc('sawtooth',f0*.93,t0);o.detune.value=c-3+pan*6;lfo.connect(depth);depth.connect(o.frequency);o.connect(src);return o});
 let t=t0;notes.forEach(([m,dur,flick],i)=>{const f=mtof(m);os.forEach(o=>{o.frequency.setTargetAtTime(f,t,i?.04:.09);
   if(flick){const u=t+dur*.55;o.frequency.setTargetAtTime(f*1.122,u,.018);o.frequency.setTargetAtTime(f,u+.09,.018);o.frequency.setTargetAtTime(f*.944,u+.18,.018);o.frequency.setTargetAtTime(f,u+.26,.018)}});
  /* the tremble grows the longer a note is held */
  depth.gain.setTargetAtTime(f*.004,t,.05);depth.gain.setTargetAtTime(f*.012,t+.35,.25);t+=dur});
 VOWELS[vow].forEach((freq,i)=>{const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=freq;bp.Q.value=[3.5,6,8][i];const k=gn([1.5,1,.55][i],t0);src.connect(bp);bp.connect(k);k.connect(g)});
 /* some of the plain voice too, so the low part is not all nose */
 const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const body=gn(.3,t0);src.connect(lp);lp.connect(body);body.connect(g);
 g.gain.linearRampToValueAtTime(v,t0+.22);g.gain.setValueAtTime(v,t0+Math.max(.25,len-.35));g.gain.exponentialRampToValueAtTime(.0001,t0+len+.18);
 panTo(g,pan,sfxBus);/* a stone chapel's worth of echo */const echo=gn(.45,t0);g.connect(echo);echo.connect(revIn);[lfo,...os].forEach(o=>{o.start(t0);o.stop(t0+len+.25)})}
/* the song, in D, four unhurried lines. [vowel, seconda, when the bassu joins, bassu, when the terza joins, terza] */
const OWLSONG=[
 {words:'A notte hè dolce…',means:'the night is sweet',vow:'o',len:8.6,
  s:[[69,2.6,1],[70,.5],[69,.5],[67,.7],[65,1],[67,.45],[65,.45],[64,2.4]],b:[1.5,[[50,2.7],[55,1.7],[50,.3],[57,2.4]]],t:[2.6,[[74,1.6,1],[74,1.7],[69,1.2],[73,2.4,1]]]},
 {words:'e stelle sò alte…',means:'the stars are high',vow:'e',len:8.4,
  s:[[65,.7],[67,.7],[69,1.8,1],[67,1.8],[65,.9],[64,2.5]],b:[1.1,[[53,2.1],[48,1.8],[58,.9],[57,2.5]]],t:[2,[[72,.5],[74,.5,0],[72,.2],[76,1.8,1],[74,.9],[73,2.5]]]},
 {words:'a muntagna dorme…',means:'the mountain sleeps',vow:'a',len:8.8,
  s:[[67,1.4],[69,.6],[70,1.2],[69,2.2,1],[67,1.2],[64,.5],[65,.3],[64,1.4]],b:[1.2,[[55,2],[50,2.2],[55,1.2],[57,2.2]]],t:[1.9,[[74,1.3],[77,1],[76,.6],[74,.6,0],[74,1.2,1],[73,2.2]]]},
 {words:'à bona notte.',means:'good night',vow:'o',len:11,
  s:[[65,.8],[67,.8],[69,1.4,1],[70,1.6],[69,2,1],[66,4.4]],b:[.9,[[50,2.1],[55,1.6],[57,2],[50,4.5]]],t:[1.7,[[74,1.3],[74,1.6],[73,2,1],[74,2,1],[74,2.4]]]}];
const OWLSECS=OWLSONG.reduce((a,l)=>a+l.len+.5,0);
function owlSong(){let d=0;for(const l of OWLSONG){owlSing(l.s,d,.085,0,l.vow);const[bt,bass]=l.b,[tt,high]=l.t;
  owlSing(bass,d+bt,.085,-.45,l.vow==='e'?'o':l.vow);owlSing(bass.map(([m,s])=>[m,s]),d+bt+.06,.065,-.2,'u');owlSing(high,d+tt,.062,.45,l.vow);d+=l.len+.5}
 return OWLSECS}
/* which line is being sung, and how far into it */
const owlLine=s=>{for(const l of OWLSONG){if(s<l.len+.5)return[l,s];s-=l.len+.5}return null};
let singing=0;/* seconds into the song */
async function concert(){await cutStart();CHOIR=CHOIR||mkChoir();nightHold=tday;want='night';area='top';
 flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-OWLSTAGE.x,f.z-OWLSTAGE.z)<7){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 /* the audience stands to the front, leaving a gap in the middle */
 const stand=(u,w)=>{const p=rvA(OWLSTAGE.x,OWLSTAGE.z,u,w);return{x:p.x,z:p.z,ang:Math.atan2(OWLSTAGE.x-p.x,OWLSTAGE.z-p.z)}};
 {const s=stand(-1.5,4.5);Object.assign(pl,{x:s.x,z:s.z,ang:s.ang,y:0,vx:0,vz:0,pose:''});heroCut=true;HERO.x=pl.x;HERO.z=pl.z;HERO.y=0;HERO.ang=s.ang;HERO.mv=0;HERO.pose=''}
 [[MAG,.3,4.9],[PART,1.6,4.5]].forEach(([k,u,w])=>{const s=stand(u,w);Object.assign(k,{st:'cut',x:s.x,z:s.z,ang:s.ang,y:0,mv:0,pose:''});k.g.visible=true});
 const c=rvA(OWLSTAGE.x,OWLSTAGE.z,0,6.6),l=rvA(OWLSTAGE.x,OWLSTAGE.z,0,.7);camOv={p:new T.Vector3(c.x,4.6,c.z),l:new T.Vector3(l.x,.45,l.z)};snapCam();await fadeIn();
 if(!S.q.owlsHeard){await say([['','Professor Hoot and three barn owls stand close together. One of them puts a wing to one ear.']]);endTalk()}
 if(AC)duckMusic(0,OWLSECS+1.5);
 singing=.001;const secs=owlSong();await wait(secs+.8);singing=0;caption('');
 const P=PART===ERI?SE:SG;
 await say(S.q.owlsHeard?[[SM,pickOne(['I was not crying. An owl got in my eye.','Again! No. It is better if they choose.','I tried the low part. Quietly. In my head.'])]]
  :[[SM,'They had no instruments. Not even one!'],[P,'Why do they hold their ears?'],[SPH,'Hoo. To hear one another. On Corsica they have sung like this for a very long time.']]);endTalk();
 S.q.owlsHeard=1;heroCut=false;await cutEnd();NPCS().forEach(k=>{k.st='inside';k.pose='';k.g.visible=false});
 const q=rvA(OWLSTAGE.x,OWLSTAGE.z,0,2.6);pl.x=q.x;pl.z=q.z;pl.y=groundAt(pl.x,pl.z,0);nightHold=null;snapCam();save(true)}
{const q=rvA(OWLSTAGE.x,OWLSTAGE.z,0,1.3);spot({x:q.x,z:q.z,r:2.6,label:'Listen',on:()=>area==='top'&&owlsOn()&&!nightHold,act:concert})}
/* the well benches are taken while there is supper on */
SEATS.forEach(s=>{if(s.id.startsWith('well'))s.on=()=>!bbqOn()});

/* --- each frame --- */
let nightHumT=2;
perFrame.push(dt=>{if(nightHold!==null)tday=S.tday=nightHold;
 const live=mode!=='title'&&area==='top',bbq=mode!=='title'&&(bbqOn()||!!TABLE),owls=mode!=='title'&&owlsOn();
 if(bbq&&!BBQ)BBQ=mkBarbecue();else if(!bbq&&BBQ){binNight(BBQ.g);BBQ=null}
 if(owls&&!CHOIR)CHOIR=mkChoir();else if(!owls&&CHOIR){binNight(CHOIR.g);CHOIR=null}
 if(BBQ)BBQ.g.visible=area==='top';if(CHOIR)CHOIR.g.visible=area==='top';grillCol.off=!bbq;owlCols.forEach(c=>c.off=!owls);
 if(!live)return;
 if(bbq){BBQ.cook.live(dt,hootSpeaking());BBQ.smoke.forEach((s,i)=>{const k=(now*.22+i/6)%1;s.position.set(Math.sin(now*.7+i)*.25+k*1.1,1.2+k*3.4,-k*.5);s.scale.setScalar(.35+k*1.2);s.material.opacity=(1-k)*.45*Math.min(1,k*5)});
  /* the others are waiting at the table until you have eaten together */
  if(mode==='play'&&S.q.bbqAte!==S.day)[[MAG,-Math.PI/2],[PART,Math.PI]].forEach(([k,a])=>{const x=WELL.x+Math.cos(a+WELL_TURN)*1.86,z=WELL.z-Math.sin(a+WELL_TURN)*1.86;
   Object.assign(k,{st:'cut',x,z,y:0,mv:0,pose:'picnic',ang:Math.atan2(WELL.x-x,WELL.z-z)});k.g.visible=true})}
 /* morning, or another season, with them still out: they were never left behind */
 else if(mode==='play'&&nightHold===null)NPCS().forEach(k=>{if(k.st==='cut'&&k.pose==='picnic'&&Math.hypot(k.x-WELL.x,k.z-WELL.z)<2.5){k.st='inside';k.pose=''}});
 /* he cannot be in two places: while he is singing with the choir he is not up his tree (New Game+ lessons stay put) */
 if(CHOIR&&!S.ng)OWL.visible=false;
 if(CHOIR){const on=singing>0&&singing<OWLSECS;if(singing){singing+=dt;const at_=owlLine(singing);caption(on&&at_?`\u266a ${at_[0].words} (${at_[0].means})`:'')}
  const cur=on&&owlLine(singing);
  CHOIR.singers.forEach((o,i)=>{const from=cur?o.part==='seconda'?0:cur[0][o.part==='bassu'?'b':'t'][0]:0,sings=!!cur&&cur[1]>=from&&cur[1]<cur[0].len;
   /* a wing goes to the ear as the other voices arrive */
   o.cup+=((on&&(i===2||i===3)&&cur&&cur[1]>1.5?1:0)-o.cup)*Math.min(1,dt*2.5);o.live(dt,sings,o.cup);
   o.g.rotation.z=on?Math.sin(singing*.7+i*.4)*.035:0;if(sings&&Math.random()<dt*.5){const p=rvA(OWLSTAGE.x,OWLSTAGE.z,o.x,o.z);puffNote(p.x,.4+1.3*o.size,p.z)}})}
 if(mode!=='play')return;
 /* a hint at nightfall, then only the sound to go by */
 if((bbq||owls)&&S.q.nightHint!==S.day){S.q.nightHint=S.day;save();hint(bbq?'Something smells smoky. Is that coming from the well?':'Listen. Who is singing, long and slow, out in the meadow?',5)}
 nightHumT-=dt;if(nightHumT>0)return;
 if(owls){const d=Math.hypot(pl.x-OWLSTAGE.x,pl.z-OWLSTAGE.z),v=clamp(1-d/34,0,1);nightHumT=rand(7,11);if(v>0){owlSing([[69,1.3,1],[70,.4],[69,1.1]],0,.033*v,0,'o');owlSing([[50,2]],.8,.03*v,-.3,'u');
  const q=rvA(OWLSTAGE.x,OWLSTAGE.z,pickOne([-1.2,-.4,.4,1.2]),0);puffNote(q.x,2,q.z)}}
 else if(bbq){const v=clamp(1-Math.hypot(pl.x-GRILL.x,pl.z-GRILL.z)/18,0,1);nightHumT=rand(2,4);if(v>0)sizzle(v)}});
