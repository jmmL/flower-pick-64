/* ===== garden visitors: what is planted in Gus's Garden decides who turns up ===== */
/* The game never lists the recipes. The sign asks questions, the journal keeps who has been, and finding out
   which planting brought whom is left to the player. S.q.guests={id:1} once Gus has seen one. */
const GUESTS=[];
{const at=(x,z)=>rvA(GARDEN.x,GARDEN.z,x,z);
const planted=(...ids)=>S.garden.filter(e=>ids.includes(e.id)).length,kinds=()=>new Set(S.garden.map(e=>e.id)).size;
const mild=()=>season!=='winter',day=()=>nf<.5&&WX.rain<.3,night=()=>nf>.5;
/* when(): is the planting, hour and weather right. make(g): the model. move(o,dt): one frame, o.k is how
   far it has arrived. ask: the sign's question, for someone not yet seen. */
const guest=(id,name,o)=>{const g=new T.Group();g.visible=false;scene.add(g);const v=Object.assign({id,name,g,k:0,wait:0},o);v.make(g);GUESTS.push(v);return v};

/* --- the ones that fly --- */
const flutterers=(g,list)=>list.map(([kind,size])=>{const b=mkButterfly(kind,size);g.add(b.g);return{b,face:0}});
/* a lazy loop over the beds, coming in from high up and to one side */
const loop=(o,i,n,rate,r,h)=>{const a=now*rate+i*6.28/n,away=(1-o.k)*(1-o.k);
return[Math.sin(a)*r+Math.sin(a*2.7+i)*.3+away*(i%2?5:-5),h+Math.sin(a*2.3+i*2)*.22+away*4,Math.cos(a*(i%2?1.3:1))*r*.8+Math.sin(a*1.9)*.25-away*3]};
const wingAbout=(o,dt,rate,r,h)=>o.list.forEach((f,i)=>{const n=o.list.length,p=loop(o,i,n,rate,r,h),x0=f.b.g.position.x,z0=f.b.g.position.z,q=at(p[0],p[2]);
f.b.g.position.set(q.x,p[1],q.z);if(Math.hypot(q.x-x0,q.z-z0)>.001)f.face=turn(f.face,Math.atan2(q.x-x0,q.z-z0),Math.min(1,dt*6));f.b.g.rotation.y=f.face;f.b.flutter(dt,now+i*2,false);if(f.glow)f.glow.position.copy(f.b.g.position)});

guest('butterflies','Butterflies',{when:()=>kinds()>=3&&mild()&&day(),make(g){this.list=flutterers(g,[['fritillary',.3],['blue',.28],['brimstone',.29]])},move(o,dt){wingAbout(o,dt,.55,1.35,1.45)},
ask:'One sort of flower is nice. Would a mixture catch somebody’s eye?'});

guest('bees','Bumblebees',{when:()=>planted('butter','aconite','dandelion','sunflower')>=2&&mild()&&day(),
make(g){this.list=[0,1,2].map(()=>{const m=bee.g.clone();m.visible=true;m.scale.setScalar(.8);g.add(m);return{m,wing:m.children.slice(-2)}})},
move(o){o.list.forEach((b,i)=>{const p=loop(o,i,3,1.5+i*.22,.95,1.2),q=at(p[0],p[2]),x0=b.m.position.x,z0=b.m.position.z;b.m.position.set(q.x,p[1],q.z);if(Math.hypot(q.x-x0,q.z-z0)>.001)b.m.rotation.y=Math.atan2(q.x-x0,q.z-z0);b.wing.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(now*60+i)*.6)});},
ask:'Somebody stripy is very fond of gold. I wonder how much gold it takes?'});

guest('moths','Moths',{when:()=>planted('moon','selene','mist','ghost','stardrop','deepglow','crystal')>=2&&mild()&&night(),
make(g){this.list=flutterers(g,[['white',.27],['white',.22],['white',.25],['white',.2]]);const m=new T.SpriteMaterial({map:glowT,color:0xcfe4ff,transparent:true,opacity:.28,depthWrite:false,blending:T.AdditiveBlending});
this.list.forEach(f=>{f.glow=new T.Sprite(m);f.glow.scale.setScalar(.5);g.add(f.glow)})},move(o,dt){wingAbout(o,dt,.45,1.5,2.2)},
ask:'Who comes out after dark, do you suppose? And what would they see by?'});

/* --- the ones that sit about. They wait just outside the beds, facing whoever is looking --- */
const sitter=(id,name,x,z,face,o)=>{const v=guest(id,name,o);v.x=x;v.z=z;v.face=face;
/* they come in from the side they sit on */
v.place=(hop=0,y=0)=>{const away=1-v.k,q=at(x+Math.sign(x)*away*3,z+away*1.2);v.g.position.set(q.x,y+hop+(away>0?Math.abs(Math.sin(away*14))*.35:0),q.z);v.g.rotation.y=CYAW+face};
const p=at(x,z);spot({x:p.x,z:p.z,r:1,label:'Hello',on:()=>area==='top'&&v.k>=1,act:()=>{sfx.pop();v.poke=1;narrate(pickOne(v.lines))}});return v};
const eye=(g,x,y,z,r)=>{for(const s of[-1,1]){prop(g,Sph(r,10,8),eyeM,s*x,y,z);prop(g,Sph(r*.3,6,4),B(0xffffff),s*x+r*.35,y+r*.4,z+r*.85)}};
const skinned=(parts,o)=>M(clay.mesh(parts,o),clay.skin);

sitter('frog','A frog',2.4,.05,-.5,{when:()=>planted('puddle','lotus')>=1&&mild(),
make(g){const{ball,limb}=clay,G=0x7ab848,P=[ball([0,.21,0],[.28,.23,.3],G)];
for(const s of[-1,1])P.push(ball([s*.13,.41,.1],[.11,.11,.1],G,{k:.05}),ball([s*.24,.08,-.05],[.12,.09,.17],G,{k:.035}),limb([s*.15,.16,.19],[s*.2,.035,.29],.06,.04,G,{k:.035}),ball([s*.21,.028,.32],[.07,.028,.06],G,{k:.025}));
const b=new T.Group();b.add(skinned(P,{cell:.018}));for(const s of[-1,1]){prop(b,Sph(.068,10,8),B(0xffffff),s*.13,.45,.165);prop(b,Sph(.04,8,6),eyeM,s*.13,.455,.222)}
this.throat=prop(b,Sph(.14,10,8),L(0xf2e8b0),0,.13,.17);prop(b,Sph(.09,8,6),B(0x7a2a30),0,.25,.275).scale.set(1.3,.14,.4);
/* a flat stone to sit on */
prop(g,new T.CylinderGeometry(.42,.48,.1,14),L(0x9b978a),0,.04,0);b.position.y=.08;b.scale.setScalar(1.1);g.add(b);this.b=b},
move(o){o.place();const t=now%4.2,c=t<.5?Math.sin(t/.5*Math.PI):0;o.throat.scale.set(1+c*.5,.7+c*.5,.7+c*.5);
if(c>.9&&!o.said){o.said=1;if(Math.hypot(pl.x-o.g.position.x,pl.z-o.g.position.z)<10){tweet(0,190,285,.09,.07,'square');tweet(.11,285,170,.14,.06,'square')}}if(c<.1)o.said=0},
lines:['The frog looks at you, then at the flower bed, then at you. Glup.','It has found the dampest spot and it is not giving it up.'],
ask:'Some flowers like their feet wet. Does anybody else?'});

sitter('robin','A robin',-1.9,.55,.7,{when:()=>planted('snowdrop')>=2&&day(),
make(g){const b=robin.clone();b.visible=true;b.position.set(0,0,0);b.rotation.set(0,0,0);b.scale.setScalar(1.25);g.add(b);this.b=b},
/* it perches on top of a fence post, bobbing and turning */
move(o){const away=1-o.k,q=at(o.x-away*4,o.z);o.g.position.set(q.x,.93+away*3.5+Math.abs(Math.sin(now*2.6))*(Math.sin(now*.7)>.4?.12:0),q.z);o.g.rotation.y=CYAW+o.face+Math.sin(now*1.3)*.5;o.b.rotation.x=Math.sin(now*7)>.85?.35:0},
lines:['The robin tilts its head, very pleased with the snowdrops.','“Tic, tic!” It seems to think this is its garden now.'],
ask:'The journal says who loves a certain nodding white flower. Would one be enough company?'});

sitter('bunny','A rabbit',2.9,-.95,-.75,{when:()=>planted('dandelion','harebell')>=1&&mild()&&day(),
make(g){const b=new T.Group(),geo=bunGeo.clone();b.add(M(geo,bunM));const ear=s=>({at:[s*.1,.9,.27],w:(x,y)=>x*s>0?clay.ss(.9,1.08,y):0});this.bend=clay.rig(geo,{earL:ear(-1),earR:ear(1)});
for(const s of[-1,1]){const x=clay.reach(bunF,0,.75,.42,s*Math.PI/2);prop(b,Sph(.038,10,8),eyeM,s*(x-.012),.75,.42);prop(b,Sph(.011,6,4),B(0xffffff),s*(x+.022),.766,.435)}
prop(b,Sph(.042,10,8),B(0xe99aa0),0,.67,clay.reach(bunF,0,.67,0,0)).scale.set(1.2,.85,.7);g.add(b);this.b=b;blob(.45,0,0,g)},
move(o){o.place();const t=now%3.4;o.bend({earL:[t<.3?Math.sin(t/.3*Math.PI)*.5:0,0,0],earR:[Math.sin(now*1.1)*.08,0,0]});o.b.rotation.x=Math.sin(now*.6)>.6?.18+Math.sin(now*11)*.03:0},
lines:['The rabbit is chewing something. It would rather not say what.','Its nose goes nineteen to the dozen. It likes it here.'],
ask:'What would bring a rabbit round? Something you could blow on, perhaps?'});

sitter('squirrel','A squirrel',-2.7,-.8,.85,{when:()=>planted('sunflower')>=1&&mild()&&day(),
make(g){const sq=mkSquirrel('grey');sq.set(-.3);sq.g.scale.setScalar(1.35);g.add(sq.g);shad(sq.g);this.sq=sq;blob(.4,0,0,g)},
move(o){o.place();o.sq.live(now,2.3,Math.sin(now*.8)>.55)},
lines:['The squirrel is counting seeds. Please do not interrupt.','It pats the soil, looks innocent, and pats the soil again.'],
ask:'Somebody bushy-tailed is always after seeds. Which flower has the most?'});

sitter('hedgehog','A hedgehog',2.4,1.5,-.95,{when:()=>planted('fox')>=1&&planted('violet')>=1&&mild()&&night(),
make(g){const{ball,limb}=clay,face=0xd8b488,P=[ball([0,.24,-.05],[.3,.24,.37],0x6a5040),ball([0,.19,.24],[.17,.15,.16],face,{k:.07}),limb([0,.18,.32],[0,.155,.5],.1,.035,face,{k:.05})];
for(const s of[-1,1])P.push(ball([s*.11,.33,.25],.055,face,{k:.02}),ball([s*.16,.045,.17],[.065,.045,.09],0x8a6448,{k:.03}),ball([s*.18,.045,-.2],[.065,.045,.09],0x8a6448,{k:.03}));
const b=new T.Group();b.add(skinned(P,{cell:.016}));eye(b,.085,.245,.375,.03);prop(b,Sph(.038,10,8),Ph(0x2a1a14,{shininess:90}),0,.165,.53);
/* spines: rows of little cones lying back over the whole of its top */
const cone=new T.ConeGeometry(.034,.17,5).translate(0,.06,0),up=new T.Vector3(0,1,0),gs=[[],[]],m=new T.Matrix4(),q=new T.Quaternion(),one=new T.Vector3(1,1,1);
for(let i=0;i<190;i++){const y=1-i/190*1.15,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996,d=new T.Vector3(Math.cos(a)*r,y,Math.sin(a)*r);if(d.z>.62||d.z>.3&&d.y<.55)continue;
const p=new T.Vector3(d.x*.28,.24+d.y*.22,-.05+d.z*.35),n=new T.Vector3(d.x,Math.max(d.y,.05),d.z-.9).normalize();gs[i%3?0:1].push(cone.clone().applyMatrix4(m.compose(p,q.setFromUnitVectors(up,n),one)))}
gs.forEach((a,i)=>b.add(M(merge(a),L(i?0xc8a878:0x5a4234))));b.scale.setScalar(1.15);g.add(b);this.b=b;blob(.45,0,0,g)},
move(o){o.place();const s=1+Math.sin(now*3)*.015;o.b.scale.set(1.15*s,1.15,1.15*s);o.b.rotation.y=Math.sin(now*.45)*.5;o.b.position.z=Math.max(0,Math.sin(now*.9))*.08},
lines:['Snuffle, snuffle. The hedgehog is very busy among the beds.','The hedgehog stops, sniffs your boot, and decides you will do.'],
ask:'It is rather tidy here for anyone prickly. What grows in the shady woods?'});
GUESTS.forEach(v=>{if(v.g.children.length){shad(v.g);v.g.traverse(m=>{if(m.isMesh&&m.material.transparent)m.castShadow=false})}});

/* --- coming and going --- */
let quiet=0;
perFrame.push(dt=>{quiet-=dt;const top=area==='top'&&mode!=='title',d=Math.hypot(pl.x-GARDEN.x,pl.z-GARDEN.z);
GUESTS.forEach((v,i)=>{const due=v.when();
/* out of sight they are simply there, or gone; close by, they wait a moment and then come in */
if(!top||d>24){v.k=due?1:0;v.wait=0}
else if(due){if(v.k<=0&&(mode!=='play'||inCut))v.wait=0;else if(v.k<=0&&(v.wait+=dt)<1.2+i%3*.9){}else v.k=Math.min(1,v.k+dt/2.2)}
else{v.wait=0;v.k=Math.max(0,v.k-dt/1.5)}
v.g.visible=top&&v.k>0;if(!v.g.visible)return;v.move(v,dt);
if(v.k>=1&&d<8&&mode==='play'&&!inCut&&quiet<=0&&!(S.q.guests&&S.q.guests[v.id])){(S.q.guests||(S.q.guests={}))[v.id]=1;save(true);quiet=4;sfx.magic();burst(GARDEN.x,1.6,GARDEN.z,[0xfff6d0,0xf2c25c],26,{spd:2,up:3});
banner(v.name+'!','A visitor to your garden')}})});

/* --- the sign asks a question about somebody who has not been yet, a different one each time --- */
let asked=0;
const sign=at(-1.3,2.3);
spot({x:sign.x,z:sign.z,r:.9,label:'Read',on:()=>area==='top',act:()=>{sfx.pop();const left=GUESTS.filter(v=>!(S.q.guests&&S.q.guests[v.id]));
narrate(left.length?'Gus’s Garden. '+left[asked++%left.length].ask:'Gus’s Garden. Everyone seems to know the way here now.')}});

/* who has been, on the journal's club page, once anybody has */
const before=renderClub;renderClub=(grid,det)=>{before(grid,det);const w=grid.querySelector('.club'),seen=S.q.guests;if(!w||!seen)return;
const h=document.createElement('h3');h.textContent='Garden visitors';const list=document.createElement('div');list.className='badges';
GUESTS.forEach(v=>{const d=document.createElement('div'),have=seen[v.id];d.className='bd'+(have?'':' no');const i=document.createElement('i');i.style.background=have?'#86a85a':'#999';d.append(i,have?v.name.replace(/^A /,'').replace(/^./,c=>c.toUpperCase()):'???');list.appendChild(d)});w.append(h,list)}}
