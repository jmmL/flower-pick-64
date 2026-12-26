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

/* --- the barbecue, beside the well on the side you walk up from --- */
const GRILL={x:WELL.x+2.7,z:WELL.z+2.5};
const bbqG=new T.Group(),grillCol={x:GRILL.x,z:GRILL.z,r:.75,off:true};cols.push(grillCol);
const bbqSmoke=[];
{const g=new T.Group(),iron=Ph(0x35323a,{shininess:50,specular:0x666666}),wood=L(0x8a6444),coal=B(0xff7a28),sausage=Ph(0xb0502c,{shininess:60}),corn=Ph(0xf2c840,{shininess:30});
 prop(g,new T.CylinderGeometry(.55,.55,1.3,18,1,true,Math.PI,Math.PI).rotateZ(Math.PI/2),Ph(0x35323a,{side:T.DoubleSide,shininess:40}),0,.95,0);
 for(const x of[-.65,.65])prop(g,new T.CircleGeometry(.55,14,Math.PI,Math.PI).rotateY(Math.PI/2),Ph(0x35323a,{side:T.DoubleSide}),x,.95,0);
 for(const x of[-.55,.55])for(const z of[-.3,.3])prop(g,new T.CylinderGeometry(.04,.04,.75,6),iron,x,.36,z);
 for(let i=0;i<16;i++)prop(g,new T.DodecahedronGeometry(.1,0),i%3?coal:B(0xffc050),-.48+(i%8)*.137,.74+(i%2)*.03,(i<8?-.14:.13));
 for(let i=0;i<11;i++)prop(g,new T.CylinderGeometry(.012,.012,1.02,4).rotateX(Math.PI/2),iron,-.6+i*.12,.97,0);
 for(let i=0;i<4;i++){const m=prop(g,new T.CylinderGeometry(.055,.055,.26,10).rotateX(Math.PI/2),sausage,-.45+i*.17,1.035,.02);m.rotation.y=.12}
 for(const x of[.27,.45])prop(g,new T.CylinderGeometry(.07,.07,.36,10).rotateX(Math.PI/2),corn,x,1.05,-.03);
 prop(g,new T.BoxGeometry(.4,.06,.8),wood,.92,.93,0);
 const glow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xff8a30,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.55}));glow.scale.set(2.2,1.3,1);glow.position.set(0,1,.1);g.add(glow);
 solid(g,0,0,.9,bbqG);weld(g,[glow]);g.rotation.y=.5}
/* Professor Hoot, in an apron, holding the tongs */
const cook=mkOwl();{const a=prop(cook.g,new T.CylinderGeometry(.43,.45,.46,18,1,true,-.85,1.7),L(0xfff6e6,{side:T.DoubleSide,emissive:0x333028}),0,.4,0);a.scale.z=.99;
 prop(cook.g,new T.CylinderGeometry(.452,.455,.06,18,1,true,-.85,1.7),L(0xd84a3a,{side:T.DoubleSide,emissive:0x401008}),0,.6,0);
 const tongs=new T.Group(),steel=Ph(0xc8ccd4,{shininess:120,specular:0xffffff});for(const s of[-1,1])prop(tongs,new T.BoxGeometry(.035,.035,.55),steel,s*.05,0,.2).rotation.y=-s*.09;
 tongs.position.set(.42,.62,.22);tongs.rotation.x=.25;cook.g.add(tongs)}
/* on an upturned crate, so he can see over things. The crate goes down to the ground from wherever he stands */
const crate=prop(cook.g,new T.BoxGeometry(.62,1,.62),L(0xa47a4e),0,-.5,0);const cookAt=(x,y,z,turn_)=>{cook.g.position.set(x,y,z);cook.g.rotation.y=turn_;crate.scale.y=y;crate.position.y=-y/2};
cookAt(-.15,.32,-.95,.35);bbqG.add(cook.g);
for(let i=0;i<6;i++){const s=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xc8c4cc,transparent:true,depthWrite:false}));bbqG.add(s);bbqSmoke.push(s)}
/* paper lanterns under the well roof */
{const cs=[0xffc060,0xff8a70,0xffe090];for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.3,x=WELL.x-GRILL.x+Math.cos(a)*1.05,z=WELL.z-GRILL.z+Math.sin(a)*1.05;
 prop(bbqG,Sph(.11,10,8),B(cs[i%3]),x,2.28,z).scale.y=1.2;const h=new T.Sprite(new T.SpriteMaterial({map:glowT,color:cs[i%3],blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.4}));h.scale.setScalar(.8);h.position.set(x,2.28,z);bbqG.add(h)}}
bbqG.position.set(GRILL.x,0,GRILL.z);bbqG.visible=false;scene.add(bbqG);

/* --- what is on the table: supper first, then the pudding, barbecued black bananas in white dishes --- */
const tableAt=(dx,dz)=>({x:WELL.x+dx,z:WELL.z+dz}),TOP_Y=1;
const supperG=new T.Group(),pudG=new T.Group();
/* one place in front of each of the three, and one on the side nearest you */
const PLACES=[0,-Math.PI/2,Math.PI].map(a=>tableAt(Math.cos(a+WELL_TURN)*1.02,-Math.sin(a+WELL_TURN)*1.02)).concat(tableAt(-.55,.85));
{const china=Ph(0xffffff,{shininess:90,specular:0xffffff,emissive:0x3a3a40}),skin=Ph(0x1d130d,{shininess:70,specular:0x8a6a50}),flesh=L(0xffe9a8,{emissive:0x4a3c18}),bun=L(0xd89a50,{emissive:0x201004}),sausage=Ph(0xa8482a,{shininess:60});
 const dish=new T.LatheGeometry([[.001,0],[.2,0],[.34,.07],[.325,.085],[.19,.025],[.001,.025]].map(p=>new T.Vector2(...p)),26);
 const bend=(k,y)=>new T.CatmullRomCurve3([-1,-.5,0,.5,1].map(t=>new T.Vector3(t*.23*k,y,t*t*.1-.05)));
 PLACES.forEach((p,i)=>{const s=new T.Group(),b=new T.Group();for(const g of[s,b]){g.position.set(p.x,TOP_Y,p.z);g.rotation.y=i*.7-.6;prop(g,dish,china,0,0,0)}
  prop(s,new T.CylinderGeometry(.06,.06,.3,10).rotateZ(Math.PI/2),bun,0,.09,0);prop(s,new T.CylinderGeometry(.035,.035,.36,10).rotateZ(Math.PI/2),sausage,0,.14,0);
  /* a fat black curve with a stalk, split along the top to show it soft and golden inside */
  prop(b,new T.TubeGeometry(bend(1,.095),16,.07,10),skin,0,0,0);for(const t of[-1,1])prop(b,Sph(.068,10,8),skin,t*.23,.095,.05);
  prop(b,new T.CylinderGeometry(.018,.03,.09,6),skin,-.28,.12,.09).rotation.z=1.1;
  prop(b,new T.TubeGeometry(bend(.72,.15),16,.033,8),flesh,0,0,0);for(const t of[-1,1])prop(b,Sph(.033,8,6),flesh,t*.166,.15,.002);
  supperG.add(s);pudG.add(b)})}
supperG.visible=pudG.visible=false;scene.add(supperG,pudG);

async function supper(){await cutStart();nightHold=tday;want='night';area='top';
 const again=!!S.q.bbqHad,P=PART===ERI?SE:SG,seat=a=>({x:WELL.x+Math.cos(a+WELL_TURN)*1.86,z:WELL.z-Math.sin(a+WELL_TURN)*1.86,ang:Math.atan2(-Math.cos(a+WELL_TURN),Math.sin(a+WELL_TURN))});
 flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-WELL.x,f.z-WELL.z)<7){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 const sit_=()=>{const s=seat(0);Object.assign(pl,{x:s.x,z:s.z,ang:s.ang,y:groundAt(s.x,s.z,0),vx:0,vz:0,pose:''});heroCut=true;HERO.x=pl.x;HERO.z=pl.z;HERO.y=pl.y;HERO.ang=s.ang;HERO.mv=0;HERO.pose='picnic'};
 /* first, the pitmaster at work */
 Object.assign(pl,{x:GRILL.x-1.7,z:GRILL.z+1,y:0,ang:Math.atan2(1.7,-1),vx:0,vz:0});heroCut=true;HERO.x=pl.x;HERO.z=pl.z;HERO.y=0;HERO.ang=pl.ang;HERO.pose='';
 camOv={p:new T.Vector3(GRILL.x-.4,3,GRILL.z+4.6),l:new T.Vector3(GRILL.x-.2,.9,GRILL.z-.3)};snapCam();await fadeIn();
 sizzle();sfx.hoot();
 await say(again?[[SPH,'Hoo. The coals are exactly right. I have been staring at them for an hour.'],[SPH,'Sit, sit. A sausage waits for no one.']]
  :[[SPH,'Hoo. Welcome. Tonight I am not Professor. Tonight I am Pitmaster.'],[SPH,'One turns a sausage once. Once. That is science.']]);endTalk();
 await fadeOut();sit_();supperG.visible=true;cookAt(WELL.x+2.45-GRILL.x,.55,WELL.z-1.12-GRILL.z,-1);
 camOv={p:new T.Vector3(WELL.x-3.6,3.1,WELL.z+4.8),l:new T.Vector3(WELL.x+.1,1.2,WELL.z-.1)};snapCam();await fadeIn();
 banner('Barbecue at the well');sfx.munch();
 await say(again?[[SM,'Mine is a bit black.'],[SPH,'Hoo. That is called flavour.'],[P,'The moths have come for supper too.']]
  :[[SM,'Pitmaster! Mine is on fire!'],[SPH,'Hoo. Briefly. Blow on it.'],[P,'Eating outside in the dark is the best kind of eating.']]);sfx.munch();
 await say([[SPH,'And now. Hoo-hoo. The MAIN dessert.']]);endTalk();
 await fadeOut();supperG.visible=false;pudG.visible=true;
 const d=PLACES[3];camOv={p:new T.Vector3(d.x-.55,2.05,d.z+.85),l:new T.Vector3(d.x,1.08,d.z),exact:1};snapCam();await fadeIn();sfx.magic();
 await say(again?[[SPH,'Barbecued black banana, in a white dish. There is no improving it.']]
  :[[SPH,'The barbecued black banana. Served, as is proper, in a white dish.'],[P,'It has gone completely black.'],[SPH,'Hoo. As intended. Look inside.']]);endTalk();
 await fadeOut();camOv={p:new T.Vector3(WELL.x-3.6,3.1,WELL.z+4.8),l:new T.Vector3(WELL.x+.1,1.2,WELL.z-.1)};snapCam();await fadeIn();sfx.munch();
 await say(again?[[SM,'I am eating the middle and keeping the outside as a boat.'],[P,'Warm banana. Warm night. Do not talk to me.']]
  :[[SM,'It is like custard wearing a coat!'],[P,HERO===GUS?'I want to lick the dish. I am going to lick the dish.':'I could sell these. I could sell these for SO much.'],[SPH,'Hoo. My work here is done.']]);sfx.munch();endTalk();
 S.q.bbqHad=1;S.q.bbqAte=S.day;heroCut=false;HERO.pose='';await cutEnd();
 pudG.visible=false;cookAt(-.15,.32,-.95,.35);
 NPCS().forEach(k=>{k.st='inside';k.pose='';k.g.visible=false});
 pl.x=GRILL.x-1.6;pl.z=GRILL.z+1.4;pl.y=groundAt(pl.x,pl.z,0);nightHold=null;snapCam();save(true)}
/* the sizzle and spit off the coals */
function sizzle(v=1){if(!AC)return;for(let i=0;i<14;i++)nz(at(i*.09+Math.random()*.05),.07,.035*v,'bandpass',3200+Math.random()*3000,2,sfxBus)}
spot({x:GRILL.x,z:GRILL.z,r:2.4,label:'Supper',on:()=>area==='top'&&bbqOn()&&!nightHold,act:async()=>{sfx.hoot();
 if(S.q.bbqAte===S.day){await say([[SPH,pickOne(['Hoo. The kitchen is closed. The kitchen is me, and I am full.','Hoo. I am guarding the last banana skin. For research.'])]]);endTalk();return}
 const i=await ask(SPH,'Hoo. Supper is nearly ready. Are you stopping?',['Yes, please!','Not yet']);endTalk();if(i===0)return supper()}});

/* --- the owls: four sizes, four colours, each with a bow tie, in a row on a log --- */
const owlG=new T.Group(),owlCols=[-1.8,-.6,.6,1.8].map(k=>{const q=rvA(OWLSTAGE.x,OWLSTAGE.z,k,0),c={x:q.x,z:q.z,r:.65,off:true};cols.push(c);return c});
{const stage=new T.Group(),bark=L(0x8b6b4c,{map:barkT}),cut=L(0xd8b888);
 prop(stage,new T.CylinderGeometry(.34,.38,4.9,14).rotateZ(Math.PI/2),bark,0,.3,0);for(const x of[-2.46,2.46])prop(stage,new T.CylinderGeometry(.31,.31,.03,14).rotateZ(Math.PI/2),cut,x,.3,0);
 shad(stage,true);ao(stage,0,0,2.8,.8,.4);owlG.add(stage);weld(stage)}
/* soprano, alto, tenor, bass */
const singers=[[-1.8,.72,0xffd0a0,0xe0604c],[-.6,.88,0xffffff,0x6f94d6],[.6,1,0xb4c0dc,0xf2c25c],[1.8,1.22,0x9c8878,0x7ab86a]].map(([x,size,fur,tie],i)=>{const o=mkOwl(true),g=o.g;
 const skin=clay.skin.clone();skin.color.setHex(fur);skin.emissive.setHex(0x3a3542);g.children[0].material=skin;
 const tm=L(tie,{emissive:new T.Color(tie).multiplyScalar(.3)});for(const s of[-1,1])prop(g,new T.ConeGeometry(.075,.15,4).rotateZ(s*Math.PI/2),tm,s*.075,.7,.43);prop(g,Sph(.038,8,6),tm,0,.7,.45);
 g.scale.setScalar(size);g.position.set(x,.6,0);owlG.add(g);return{...o,x,size,open:0,y:.6}});
{const moon=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x9ab8ff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.2}));moon.scale.set(7,3.4,1);moon.position.set(0,1,-.8);owlG.add(moon)}
owlG.position.set(OWLSTAGE.x,0,OWLSTAGE.z);owlG.rotation.y=CYAW;owlG.visible=false;scene.add(owlG);

/* one owl, one note: a breathy "hoo" with a little scoop into it. Enough overtones for a phone to carry the bass */
function owlNote(midi,d,len,v,pan){if(!AC)return;const t=at(d),f=mtof(midi),lp=AC.createBiquadFilter(),g=gn(.0001,t),lfo=osc('sine',5.1+pan,t),lg=gn(f*.008,t);
 lp.type='lowpass';lp.frequency.value=Math.min(1500,Math.max(700,f*3));lp.Q.value=2.5;lfo.connect(lg);
 const os=[['triangle',1],['sawtooth',.28]].map(([type,k])=>{const o=osc(type,f*.96,t),og=gn(k,t);o.frequency.exponentialRampToValueAtTime(f,t+.09);lg.connect(o.frequency);o.connect(og);og.connect(lp);return o});
 g.gain.linearRampToValueAtTime(v,t+.07);g.gain.setValueAtTime(v,t+Math.max(.08,len-.12));g.gain.exponentialRampToValueAtTime(.0001,t+len+.08);
 lp.connect(g);panTo(g,pan,sfxBus);[lfo,...os].forEach(o=>{o.start(t);o.stop(t+len+.12)})}
/* the song, two bars to a line. The high owl has the tune as [note, beats]; the others hold the chords */
const OWLBEAT=.62;
const OWLTUNE=[[72,1],[74,1],[72,2],[69,1],[70,1],[69,2],[70,1],[72,1],[74,2],[72,3],[69,1],[70,1],[70,1],[74,2],[72,1],[70,1],[67,2],[74,2],[76,2],[77,4]];
const OWLBARS=[[65,60,53],[65,57,50],[65,58,46],[65,60,53],[67,62,55],[67,64,48],[65,62,46,67,64,48],[69,60,53]];
const OWLWORDS=['Hoo, the sun has gone to bed,','the stars are out above your head,','so leave the kettle, leave the bread,','and sing the summer night.'];
function owlSong(){let d=0;OWLTUNE.forEach(([n,b])=>{owlNote(n,d,b*OWLBEAT*.92,.085,-.4);d+=b*OWLBEAT});
 OWLBARS.forEach((c,i)=>{const t=i*4*OWLBEAT,parts=c.length>3?[[c.slice(0,3),t,2],[c.slice(3),t+2*OWLBEAT,2]]:[[c,t,4]];
  parts.forEach(([[alto,tenor,bass],s,b])=>{owlNote(alto,s,b*OWLBEAT*.95,.038,-.13);owlNote(tenor,s,b*OWLBEAT*.95,.038,.13);
   for(let k=0;k<b;k+=2)owlNote(bass,s+k*OWLBEAT,i===7?4*OWLBEAT:OWLBEAT*1.2,.085,.4)})});
 return 32*OWLBEAT}
let singing=0;/* seconds into the song */
async function concert(){await cutStart();nightHold=tday;want='night';area='top';
 flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-OWLSTAGE.x,f.z-OWLSTAGE.z)<7){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 /* the audience stands to the front, leaving a gap in the middle */
 const stand=(u,w)=>{const p=rvA(OWLSTAGE.x,OWLSTAGE.z,u,w);return{x:p.x,z:p.z,ang:Math.atan2(OWLSTAGE.x-p.x,OWLSTAGE.z-p.z)}};
 {const s=stand(-1.5,4.5);Object.assign(pl,{x:s.x,z:s.z,ang:s.ang,y:0,vx:0,vz:0,pose:''});heroCut=true;HERO.x=pl.x;HERO.z=pl.z;HERO.y=0;HERO.ang=s.ang;HERO.mv=0;HERO.pose=''}
 [[MAG,.3,4.9],[PART,1.6,4.5]].forEach(([k,u,w])=>{const s=stand(u,w);Object.assign(k,{st:'cut',x:s.x,z:s.z,ang:s.ang,y:0,mv:0,pose:''});k.g.visible=true});
 const c=rvA(OWLSTAGE.x,OWLSTAGE.z,0,8),l=rvA(OWLSTAGE.x,OWLSTAGE.z,0,.9);camOv={p:new T.Vector3(c.x,6.2,c.z),l:new T.Vector3(l.x,.5,l.z)};snapCam();await fadeIn();
 if(!S.q.owlsHeard){await say([['','Four owls, in bow ties. The smallest one coughs politely.']]);endTalk()}
 if(AC)duckMusic(0,32*OWLBEAT+1.5);
 singing=.001;const secs=owlSong();await wait(secs+.6);singing=0;caption('');
 singers[0].open=1;sfx.hoot();await wait(1);singers[0].open=0;
 const P=PART===ERI?SE:SG;
 await say(S.q.owlsHeard?[[SM,pickOne(['I was not crying. An owl got in my eye.','Again! No. It is better if they choose.','I did the low part. Quietly. In my head.'])]]
  :[[SM,'They had no instruments. Not even one!'],[P,'The little one did an extra hoo at the end.'],[SM,'Every choir has one.']]);endTalk();
 S.q.owlsHeard=1;heroCut=false;await cutEnd();NPCS().forEach(k=>{k.st='inside';k.pose='';k.g.visible=false});
 const q=rvA(OWLSTAGE.x,OWLSTAGE.z,0,2.6);pl.x=q.x;pl.z=q.z;pl.y=groundAt(pl.x,pl.z,0);nightHold=null;snapCam();save(true)}
{const q=rvA(OWLSTAGE.x,OWLSTAGE.z,0,1.3);spot({x:q.x,z:q.z,r:2.6,label:'Listen',on:()=>area==='top'&&owlsOn()&&!nightHold,act:concert})}
/* the well benches are taken while there is supper on */
SEATS.forEach(s=>{if(s.id.startsWith('well'))s.on=()=>!bbqOn()});

/* --- each frame --- */
let nightHumT=2;
perFrame.push(dt=>{if(nightHold!==null)tday=S.tday=nightHold;
 const live=mode!=='title'&&area==='top',bbq=mode!=='title'&&(bbqOn()||nightHold!==null&&(supperG.visible||pudG.visible)),owls=mode!=='title'&&owlsOn();
 bbqG.visible=bbq&&area==='top';grillCol.off=!bbq;owlG.visible=owls&&area==='top';owlCols.forEach(c=>c.off=!owls);
 if(!live)return;
 if(bbq){cook.live(dt,hootSpeaking());bbqSmoke.forEach((s,i)=>{const k=(now*.22+i/6)%1;s.position.set(Math.sin(now*.7+i)*.25+k*1.1,1.2+k*3.4,-k*.5);s.scale.setScalar(.35+k*1.2);s.material.opacity=(1-k)*.45*Math.min(1,k*5)});
  /* the others are waiting at the table until you have eaten together */
  if(mode==='play'&&S.q.bbqAte!==S.day)[[MAG,-Math.PI/2],[PART,Math.PI]].forEach(([k,a])=>{const x=WELL.x+Math.cos(a+WELL_TURN)*1.86,z=WELL.z-Math.sin(a+WELL_TURN)*1.86;
   Object.assign(k,{st:'cut',x,z,y:0,mv:0,pose:'picnic',ang:Math.atan2(WELL.x-x,WELL.z-z)});k.g.visible=true})}
 /* morning, or another season, with them still out: they were never left behind */
 else if(mode==='play'&&nightHold===null)NPCS().forEach(k=>{if(k.st==='cut'&&k.pose==='picnic'&&Math.hypot(k.x-WELL.x,k.z-WELL.z)<2.5){k.st='inside';k.pose=''}});
 if(owls){if(singing){singing+=dt;const beat=singing/OWLBEAT,line=beat/8|0;caption(singing<32*OWLBEAT?'\u266a '+OWLWORDS[Math.min(3,line)]+' \u266a':'')}
  singers.forEach((o,i)=>{const on=singing>0&&singing<32*OWLBEAT;o.live(dt,on||o.open>0);o.g.rotation.z=on?Math.sin(singing/OWLBEAT*Math.PI/2+i*.25)*.09:0;
   o.g.position.y=o.y+(on?Math.abs(Math.sin(singing/OWLBEAT*Math.PI/2))*.05:0);if(on&&Math.random()<dt*1.1){const p=rvA(OWLSTAGE.x,OWLSTAGE.z,o.x,0);puffNote(p.x,.6+1.4*o.size,p.z)}})}
 if(mode!=='play')return;
 /* a hint at nightfall, then only the sound to go by */
 if((bbq||owls)&&S.q.nightHint!==S.day){S.q.nightHint=S.day;save();hint(bbq?'Something smells smoky. Is that coming from the well?':'Listen. Who is that humming, in parts, out in the meadow?',5)}
 nightHumT-=dt;if(nightHumT>0)return;
 if(owls){const d=Math.hypot(pl.x-OWLSTAGE.x,pl.z-OWLSTAGE.z),v=clamp(1-d/34,0,1);nightHumT=rand(5,8);if(v>0){[[65,-.3],[69,.1],[72,.3]].forEach(([n,p],i)=>owlNote(n,i*.3,1.5-i*.3,.03*v,p));
  const q=rvA(OWLSTAGE.x,OWLSTAGE.z,pickOne([-1.8,-.6,.6,1.8]),0);puffNote(q.x,2,q.z)}}
 else if(bbq){const v=clamp(1-Math.hypot(pl.x-GRILL.x,pl.z-GRILL.z)/18,0,1);nightHumT=rand(2,4);if(v>0)sizzle(v)}});
