/* ===== story moments: the hat stall opens, Magnús gets a goldfish, Erika gets a black cat =====
   All three are kept in S.q: stall (day it opened), fish and cat (their names).
   A fourth, Magnús's handheld, is in handheld.js. */

/* the maypole's ribbons (game2.js) follow the dancers' hands */
perFrame.push(drawRibbons);

/* at most one moment per chat, the winter one first so it is not missed */
function storyNext(){if(!S.intro)return null;
if(!S.q.cat&&season==='winter')return catMoment;
/* saves from before this update that already used the stall get the opening straight away, and keep their hats */
if(!S.q.stall&&(found()>=4||S.hats.length||S.seen.shop))return stallMoment;
if(!S.q.handheld&&S.earned>=HANDHELD_AT)return handheldMoment;
if(S.q.stall&&!S.q.fish&&found()>=7&&S.day>S.q.stall)return fishMoment;
return null}
function storyDue(){return!!storyNext()}
function storyMoment(){return storyNext()()}

/* a camera and a cast for a short scene at (cx,cz); x is screen right, z is towards the camera.
   yaw is the way the camera faces, the usual one unless something would be in the way */
async function storyStart(cx,cz,cam,aim,cast,yaw=CYAW,catAt){await cutStart();want=autoSong();area='top';
const at=(x,z)=>({x:cx+x*Math.cos(yaw)+z*Math.sin(yaw),z:cz-x*Math.sin(yaw)+z*Math.cos(yaw)});
/* once Erika has her cat it sits where the scene puts it, rather than padding after her into the middle of it */
if(S.q.cat&&catAt){const q=at(...catAt);cat.scene={x:q.x,z:q.z,ang:Math.atan2(cx-q.x,cz-q.z)}}
/* keep tall flowers out of the picture */
flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-cx,f.z-cz)<8){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
cast.forEach(([A,x,z,face])=>{const q=at(x,z),ang=yaw+face;A.g.visible=true;
if(A===HERO){pl.x=q.x;pl.z=q.z;pl.y=groundAt(q.x,q.z,0);pl.ang=ang;A.x=q.x;A.z=q.z;A.ang=ang}else{A.st='cut';A.x=q.x;A.z=q.z;A.ang=ang;A.pose='';A.mv=0}});
heroCut=true;const p=at(cam[0],cam[2]),l=at(aim[0],aim[2]);camOv={p:new T.Vector3(p.x,cam[1],p.z),l:new T.Vector3(l.x,aim[1],l.z)};snapCam();await fadeIn()}
async function storyEnd(){endTalk();heroCut=false;await cutEnd()}

/* --- the hat stall: a pile of planks until Erika opens it --- */
const stallG=stallHats.parent,site=new T.Group();
{const wood=L(0xb88a5a),dark=L(0x8b6b4c),box=(w,h,d,m,x,y,z,ry=0)=>{const b=prop(site,new T.BoxGeometry(w,h,d),m,x,y,z);b.rotation.y=ry;return b};
for(let i=0;i<4;i++)box(2.3,.1,.26,i%2?wood:dark,-.15+(i%2)*.12,.07+i*.1,-.25+(i%3)*.1,(i-1.5)*.05);
box(.62,.62,.62,wood,.95,.31,.35,.3);box(.42,.42,.42,dark,.9,.83,.35,-.2);
const cloth=prop(site,new T.CylinderGeometry(.17,.17,1.5,14),L(0xe8845f),-.35,.58,-.15);cloth.rotation.z=Math.PI/2;cloth.rotation.y=.12;
for(const x of[-.75,-.35,.05])prop(site,new T.CylinderGeometry(.175,.175,.16,14),L(0xfbefd6),x,.58,-.15-(x+.35)*.12).rotation.set(0,.12,Math.PI/2);
box(.09,.9,.09,dark,-.95,.45,.6);
const sign=M(new T.PlaneGeometry(1.15,.62),L(0xffffff,{map:ctex(160,88,c=>{c.fillStyle='#fbefd6';c.fillRect(0,0,160,88);c.strokeStyle='#3a241a';c.lineWidth=5;c.strokeRect(3,3,154,82);c.textAlign='center';c.fillStyle='#c4523f';c.font='34px "Lilita One",sans-serif';c.fillText('HATS',80,40);c.fillStyle='#3a241a';c.font='28px "Lilita One",sans-serif';c.fillText('SOON!',80,72)})}));sign.position.set(-.95,1.02,.66);site.add(sign);
site.position.copy(stallG.position);site.rotation.copy(stallG.rotation);shad(site,true);ao(site,0,0,1.6,.9,.35);scene.add(site);weld(site)}
let stallShow=null,stallPop=0;
const stallOpen=v=>{stallShow=v;stallG.visible=v;site.visible=!v};
perFrame.push(dt=>{if(stallShow!==!!S.q.stall&&stallPop<=0)stallOpen(!!S.q.stall);
if(stallPop>0){stallPop=Math.max(0,stallPop-dt);const k=1-stallPop/.6,e=1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);stallG.scale.setScalar(Math.max(.01,e))}});
async function stallMoment(){
await storyStart(STALL.x,STALL.z,[0,4.4,7.6],[0,1,.3],[[ERI,-1.75,1.1,.4],[MAG,1.95,.6,-.4],[GUS,1.25,2.5,Math.PI+.5]],CYAW,[-1.55,2.45]);
await say([[SE,'Gus! Magnús! Are you watching? Properly watching?'],[SE,'I have been making hats for AGES.'],[SM,'She means since breakfast.'],[SE,'Close your eyes. Three... two... one...']]);
S.q.stall=S.day;S.seen.shop=1;stallOpen(true);stallPop=.6;ERI.hop=1.5;sfx.fanfare();confetti(STALL.x,3.2,STALL.z,70);banner("Erika's Hat Stall",'Now open!');await wait(1);
await say([[SE,'TA-DAAA! My very own hat stall!'],[SM,'She made them all herself. Mostly with glue.'],[SG,'What is the price of a hat?'],[SE,'Lots of coins. Come and talk to us, and have a look!']]);
save(true);await storyEnd()}

/* --- Magnús's goldfish, in a bowl on a crate beside the club --- */
const fishG=new T.Group(),fishA=new T.Group(),FP=rvA(BASE.x,BASE.z,-2.35,.55),fishCol={x:FP.x,z:FP.z,r:.4,off:1};cols.push(fishCol);
{prop(fishG,new T.BoxGeometry(.62,.62,.62),L(0xb88a5a),0,.31,0);for(const y of[.1,.52])prop(fishG,new T.BoxGeometry(.66,.07,.66),L(0x8b6b4c),0,y,0);
const gold=Ph(0xff7a18,{shininess:90,emissive:0x602000});prop(fishA,Sph(.11,14,10),gold,0,0,0).scale.set(.7,.85,1.35);
/* a flowing forked tail, hinged where it joins him; then a back fin and two little side fins */
const fin=(pts)=>{const sh=new T.Shape();sh.moveTo(...pts[0]);for(let i=1;i<pts.length;i+=2)sh.quadraticCurveTo(...pts[i],...pts[i+1]);return new T.ShapeGeometry(sh,8).rotateY(-Math.PI/2)};
const finM=Ph(0xffa030,{shininess:90,emissive:0x602800,side:T.DoubleSide});
prop(fishA,fin([[0,.025],[-.07,.13],[-.19,.13],[-.11,.05],[-.11,0],[-.11,-.05],[-.19,-.13],[-.07,-.13],[0,-.025]]),finM,0,0,-.11);
prop(fishA,fin([[.07,0],[0,.11],[-.09,.09],[-.05,.04],[-.08,0]]),finM,0,.075,0);
for(const s of[-1,1])prop(fishA,new T.CircleGeometry(.04,10),finM,s*.075,-.05,.02).rotation.set(-1,s*.9,0);
for(const s of[-1,1]){prop(fishA,Sph(.03,8,6),B(0xffffff),s*.062,.03,.09);prop(fishA,Sph(.017,6,4),eyeM,s*.085,.03,.1)}
fishG.add(fishA);
/* gravel, water with its surface showing, and a glass bowl with a turned lip */
prop(fishG,new T.SphereGeometry(.24,18,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),L(0xd8c8a0),0,.74,0).scale.y=.5;
for(let i=0;i<9;i++)prop(fishG,Sph(.024,6,4),L([0xf0e4c0,0x9a8a70,0x86a85a][i%3]),Math.cos(i*2.4)*.06*Math.sqrt(i),.745,Math.sin(i*2.4)*.06*Math.sqrt(i));
for(const[dx,h]of[[-.13,.26],[-.09,.18],[.15,.2]])prop(fishG,new T.ConeGeometry(.025,h,5),L(0x5fa04a),dx,.74+h/2,-.12);
prop(fishG,new T.SphereGeometry(.35,28,16,0,Math.PI*2,Math.PI*.3,Math.PI*.7),Ph(0x6cc4ec,{transparent:true,opacity:.2,depthWrite:false,shininess:100}),0,.97,0).renderOrder=2;
prop(fishG,new T.CircleGeometry(.283,28).rotateX(-Math.PI/2),Ph(0xd8f4ff,{transparent:true,opacity:.28,depthWrite:false,shininess:140}),0,1.176,0).renderOrder=2;
prop(fishG,new T.SphereGeometry(.38,28,20,0,Math.PI*2,Math.PI*.19,Math.PI*.81),Ph(0xc4e8fa,{transparent:true,opacity:.17,depthWrite:false,shininess:160,specular:0xffffff}),0,.99,0).renderOrder=3;
prop(fishG,new T.TorusGeometry(.215,.022,8,28).rotateX(Math.PI/2),Ph(0xeaf8ff,{shininess:140}),0,1.3,0);
fishG.position.set(FP.x,0,FP.z);fishG.rotation.y=CYAW;shad(fishG,true);fishG.traverse(m=>{if(m.isMesh&&m.material.transparent)m.castShadow=false});ao(fishG,0,0,.6,.6,.4);fishG.visible=false;scene.add(fishG)}
let fishShow=false;/* true while the scene brings the bowl in */
perFrame.push(()=>{const on=!!S.q.fish||fishShow;fishG.visible=on;fishCol.off=!on;if(!on)return;const a=now*1.1;fishA.position.set(Math.cos(a)*.14,.92+Math.sin(now*2.3)*.04,Math.sin(a)*.14);fishA.rotation.y=-a;fishA.children[1].rotation.y=Math.sin(now*9)*.4});
async function fishMoment(){
await storyStart(FP.x,FP.z,[.35,3.1,3.9],[.05,.8,0],[[MAG,.8,-.75,-.4],[ERI,-.8,-.7,.45],[GUS,1.3,.35,-1.25]],CYAW,[-1.02,.45]);
await say([[SM,'Gus. Gus! Close your eyes. No peeking.']]);
fishShow=true;sfx.magic();burst(FP.x,1.1,FP.z,[0xfff6d0,0x9ad8ff,0xff9a40],30,{spd:2,up:3});MAG.hop=1.5;banner('A Goldfish!','Magnús has a new friend');await wait(.8);
await say([[SM,'I got a GOLDFISH. My very own. I am extremely responsible now.'],[SE,'He went round! Look! He went round again!']]);
const names=['Admiral Bubbles','Marmalade','Sir Splash'],i=await ask(SM,'He needs a name. You choose, Gus.',names);S.q.fish=names[i];
await say([[SM,`${names[i]}! That is a very serious name. He likes it.`],[SE,'He went round again.']]);save(true);await storyEnd();fishShow=false}
const fishSpot=spot({x:FP.x,z:FP.z,r:1.3,label:'Look',on:()=>!!S.q.fish&&area==='top',act:()=>{sfx.pop();narrate(pickOne([`${S.q.fish} goes round. Then, to be different, ${S.q.fish} goes round.`,`${S.q.fish} looks at you. You look at ${S.q.fish}. Neither of you haggles.`,'Blub.']))}});

/* --- Erika's black cat: found in winter, at her side in every season after --- */
const catG=new T.Group(),catB=new T.Group(),catHead=new T.Group(),catTail=[],catEyes=new T.Group();catEyes.position.y=.025;catHead.add(catEyes);
let catBend;
{const fur=Ph(0x2e2a36,{shininess:25,specular:0x555a70}),pink=L(0xe89aa8),{ball,limb}=clay,K=0x2e2a36;catG.add(catB);
const P=[ball([0,.26,-.06],[.19,.19,.27],K),ball([0,.3,.15],[.16,.17,.15],K,{k:.09}),limb([0,.32,.18],[0,.45,.25],.11,.095,K,{k:.07})];
for(const s of[-1,1])P.push(ball([s*.12,.17,-.2],[.1,.14,.14],K,{k:.035}),limb([s*.08,.28,.19],[s*.09,.055,.25],.07,.052,K,{k:.04}),ball([s*.09,.048,.27],[.065,.048,.08],K,{k:.03}),ball([s*.14,.048,-.11],[.065,.048,.11],K,{k:.03}));
P.push(ball([0,.335,.245],[.07,.085,.05],K,{k:.035}));
const geo_=clay.mesh(P,{cell:.015});catB.add(M(geo_,fur));
/* the four legs bend out of the one skin */
const leg=(s,front)=>({at:front?[s*.085,.25,.18]:[s*.11,.19,-.19],w:(x,y,z)=>x*s>0?(front?clay.ss(.29,.13,y)*clay.ss(.08,.16,z):clay.ss(.2,.09,y)*clay.ss(.12,.02,z)):0});
catBend=clay.rig(geo_,{fl:leg(-1,1),fr:leg(1,1),hl:leg(-1,0),hr:leg(1,0)});
catHead.position.set(0,.47,.27);catB.add(catHead);
const H=[ball([0,0,0],[.187,.162,.162],K),ball([0,-.045,.09],[.11,.075,.085],K,{k:.05})];for(const s of[-1,1])H.push(limb([s*.095,.095,-.005],[s*.135,.235,-.005],.072,.012,K,{k:.035}));
/* tufts of fur at the cheeks */
for(const s of[-1,1])for(const[y,x]of[[-.035,.235],[-.085,.215]])H.push(limb([s*.13,y+.012,.01],[s*x,y,.005],.043,.004,K,{k:.022}));
catHead.add(M(clay.mesh(H,{cell:.012}),fur));
for(const s of[-1,1]){const inn=prop(catHead,new T.ConeGeometry(.033,.08,8),pink,s*.115,.155,.038);inn.rotation.z=-s*.28;
prop(catEyes,Sph(.047,12,10),B(0xc8f040),s*.072,0,.14).scale.z=.5;prop(catEyes,Sph(.022,8,6),B(0x140c08),s*.072,0,.166).scale.set(.55,1.5,.5);prop(catEyes,Sph(.011,6,5),B(0xffffff),s*.072-.016,.019,.171);
for(const k of[-.02,.02]){const w=prop(catHead,new T.CylinderGeometry(.0035,.0035,.16,3),B(0xd8d8e8),s*.17,-.045+k,.12);w.rotation.z=Math.PI/2+s*k*7;w.material.depthWrite=false}}
/* a soft muzzle, a small nose and a mouth */
{const soft=L(0x4a4458);for(const s of[-1,1])prop(catHead,Sph(1,12,9),soft,s*.031,-.058,.157).scale.set(.037,.028,.022);
prop(catHead,Sph(1,10,8),pink,0,-.031,.182).scale.set(.024,.017,.014);
for(const s of[-1,1])prop(catHead,new T.TubeGeometry(new T.CatmullRomCurve3([[0,-.045,.183],[s*.018,-.067,.181],[s*.043,-.062,.174]].map(p=>new T.Vector3(...p))),8,.0038,4,false),B(0x100a10),0,0,0)}
prop(catB,new T.TorusGeometry(.128,.024,8,28),L(0xd8343c),0,.385,.228).rotation.x=Math.PI/2+.55;prop(catB,Sph(.034,8,6),Ph(0xf2c25c,{shininess:120,specular:0xffffff}),0,.31,.36);
/* the tail is one tube, re-shaped as it swishes */
const geo=new T.CylinderGeometry(1,1,1,10,12,true);catTail.push(M(geo,fur),prop(catB,Sph(.042,10,8),fur,0,0,0));catTail[0].frustumCulled=false;catB.add(catTail[0]);
catG.scale.setScalar(1.25);shad(catG);catG.visible=false;scene.add(catG)}
const cat={x:0,z:0,ang:0,walk:0,on:false,scene:null,ph:0,amp:0,sit:1,still:0,purr:0};
setTimeout(()=>catPose(0));/* shape the tail before anyone sees it */
/* She trots, diagonal feet together. Stopped, she sits, blinks, tilts her head and now and then washes a paw. */
function catPose(dt){const w=cat.walk,ease=(k,to,r)=>cat[k]+=(to-cat[k])*Math.min(1,dt*r);ease('amp',w,9);ease('sit',w?0:1,5);cat.still=w?0:cat.still+dt;cat.purr=Math.max(0,cat.purr-dt);
const amp=cat.amp,sit=cat.sit,a=.3*sit,step=Math.sin(cat.ph)*.9*amp,washing=!cat.purr&&cat.still>2.5&&(cat.still-2.5)%9<3,lick=cat.wash=(cat.wash||0)+((washing?1:0)-(cat.wash||0))*Math.min(1,dt*6),nuzzle=cat.purr>0?1:0;
/* sitting tips her back about her forepaws, so her haunches come down to the ground */
catB.rotation.x=-a;catB.position.set(0,.05-.25*Math.sin(a)+Math.abs(Math.cos(cat.ph))*.03*amp,.25*(1-Math.cos(a)));
catB.rotation.z=Math.sin(cat.ph)*.05*amp;
catBend({fl:[step+a,0,0],hr:[step-.7*sit,0,0],hl:[-step-.7*sit,0,0],fr:[lerp(-step+a,-1.5+Math.sin(now*9)*.12,lick),0,-.25*lick]});
catHead.rotation.x=lerp(sit*.18+Math.sin(cat.ph*2)*.07*amp,.62+Math.sin(now*9)*.1,lick);catHead.rotation.z=nuzzle?Math.sin(now*5)*.28:Math.sin(now*.8)*.14*sit*(1-lick);catHead.rotation.y=Math.sin(now*.55)*.45*sit*(1-lick)*(1-nuzzle);
catEyes.scale.y=nuzzle||lick>.5||now%4.6<.14?.12:1;
const[tube,end]=catTail,pos=tube.geometry.attributes.position,pts=[0,1,2,3,4,5,6].map(i=>{const k=i/6;return new T.Vector3(Math.sin(now*(w?6:1.8)+k*3)*.09*k,.27+k*.42+(k>.7?-(k-.7)*.2:0),-.28-Math.sin(k*2.6)*.21)});
const cv=new T.CatmullRomCurve3(pts),side=new T.Vector3(),over_=new T.Vector3();
for(let j=0;j<=12;j++){const t=j/12,p=cv.getPoint(t),d=cv.getTangent(t);side.set(1,0,0).addScaledVector(d,-d.x).normalize();over_.crossVectors(d,side);const r=lerp(.062,.042,t);
for(let i=0;i<=10;i++){const a=i/10*Math.PI*2,k=j*11+i;pos.setXYZ(k,p.x+(side.x*Math.cos(a)+over_.x*Math.sin(a))*r,p.y+(side.y*Math.cos(a)+over_.y*Math.sin(a))*r,p.z+(side.z*Math.cos(a)+over_.z*Math.sin(a))*r)}}
pos.needsUpdate=true;tube.geometry.computeVertexNormals();end.position.copy(pts[6])}
/* Out and about, the cat goes round solid things and other people, and gives the goldfish bowl a wide berth */
function catClear(o){pushOut(o,99);const keep=(x,z,r)=>{const dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz)||.01;if(d<r){o.x=x+dx/d*r;o.z=z+dz/d*r}};
[GUS,MAG].forEach(k=>{if(k.g.visible)keep(k.x,k.z,.95)});if(fishG.visible)keep(FP.x,FP.z,1.15);return o}
perFrame.push(dt=>{const s=cat.scene;
if(s){cat.x=s.x;cat.z=s.z;cat.ang=s.ang;cat.walk=0;cat.on=false}
else{if(!S.q.cat||!ERI.g.visible||(ERI!==HERO&&area!=='top')||area==='reef'||mode==='title'){catG.visible=false;cat.on=false;return}
const hero=ERI===HERO,ex=hero?pl.x:ERI.x,ez=hero?pl.z:ERI.z,moving=hero?Math.hypot(pl.vx,pl.vz)>.6:(ERI.mv||0)>0;
let tx,tz;if(moving){tx=ex-Math.sin(ERI.ang)*.95;tz=ez-Math.cos(ERI.ang)*.95}else{const q=rvA(ex,ez,.82,.3);tx=q.x;tz=q.z}
({x:tx,z:tz}=catClear({x:tx,z:tz}));
if(!cat.on||Math.hypot(tx-cat.x,tz-cat.z)>7){cat.x=tx;cat.z=tz;cat.on=true}
const dx=tx-cat.x,dz=tz-cat.z,d=Math.hypot(dx,dz);cat.walk=d>.08?1:0;
if(d>.08){const mv=Math.min(d,Math.max(2,d*4)*dt);cat.ph+=Math.min(mv*11,dt*17);cat.x+=dx/d*mv;cat.z+=dz/d*mv;cat.ang=turn(cat.ang,Math.atan2(dx,dz),Math.min(1,dt*10))}else cat.ang=turn(cat.ang,CYAW,Math.min(1,dt*3));
catClear(cat)}
catG.visible=true;catG.position.set(cat.x,groundAt(cat.x,cat.z,99),cat.z);catG.rotation.y=cat.ang;catPose(dt)});
const purr=()=>{for(let i=0;i<9;i++)tweet(i*.09,58,48,.07,.14,'sawtooth')},miaow=()=>{tweet(0,620,900,.16,.09,'triangle');tweet(.15,900,520,.3,.09,'triangle')};
async function catMoment(){
const q={x:XT.x,z:XT.z+2.6};cat.scene={x:q.x,z:q.z,ang:0};
await storyStart(XT.x,XT.z,[0,3.9,7.2],[0,.7,2.6],[[ERI,-.95,2.8,1.2],[MAG,1.35,2.2,-.8],[GUS,1.05,3.5,-1.3]],0);
miaow();await say([[SE,'Shh! Listen. Something under the Christmas tree said "mew".']]);
burst(q.x,.8,q.z,[0xffffff,0xfff0c0],24,{spd:1.5,up:2.5});miaow();banner('A Black Cat!','Found in the snow');await wait(.8);
await say([[SE,"It's a CAT. A little black one. Her paws are freezing!"],[SM,'Black cats are lucky. Or unlucky. I forget which.'],[SE,'Lucky. Because now she has ME.'],[SE,'Can I keep her? I am keeping her. Gus, what is her name?']]);
const names=['Liquorice','Midnight','Soot'],i=await ask(SE,'What shall we call her?',names);S.q.cat=names[i];
purr();burst(q.x,.9,q.z,0xff9ab0,12,{spd:.8,up:2,life:1});ERI.hop=1.5;
await say([[SE,`${names[i]}! Hello, ${names[i]}. You live with me now. For ever.`],['','Purrrrrrr.']]);save(true);await storyEnd()}
const catSpot=spot({x:0,z:0,r:1.25,label:'Stroke',on:()=>!!S.q.cat&&catG.visible&&HERO!==ERI&&area==='top',act:()=>{purr();cat.purr=1.8;burst(cat.x,.9,cat.z,0xff9ab0,6,{spd:.6,up:1.8,life:1});hint(pickOne([`${S.q.cat} purrs like a tiny engine.`,`${S.q.cat} bumps your paw with her head.`,`${S.q.cat} allows it. For now.`]),3)}});
perFrame.push(()=>{catSpot.x=cat.x;catSpot.z=cat.z});
