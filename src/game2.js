/* ===== particles ===== */
const parts=[],ppool={glow:[],shine:[],petal:[],dirt:[]},petalG=(()=>{const s=new T.Shape();s.moveTo(-.1,0);s.quadraticCurveTo(-.01,.1,.1,0);s.quadraticCurveTo(-.01,-.1,-.1,0);return new T.ShapeGeometry(s,5)})(),
/* 0 right in front of the camera, 1 from nine paces: anything small and close would fill a patch of the screen */
lensFade=p=>clamp((p.distanceTo(cam.position)-4)/5,0,1),dirtG=Sph(.07,6,4);
/* a shine is painted over what is behind it, so its colour still reads on grass and snow, where a glow turns white */
function mkPart(k){if(k==='glow'||k==='shine')return new T.Sprite(new T.SpriteMaterial({map:k==='glow'?sparkT:starT,transparent:true,depthWrite:false,blending:k==='glow'?T.AdditiveBlending:T.NormalBlending}));return M(k==='petal'?petalG:dirtG,L(0xffffff,{side:T.DoubleSide}))}
function burst(x,y,z,col,n,o={}){const k=o.k||'glow',spd=o.spd!=null?o.spd:3,up=o.up!=null?o.up:4,life=o.life||.8,sz=o.sz||1,gr=o.g!=null?o.g:(k==='petal'?1.5:k==='glow'?6:14);
for(let i=0;i<n;i++){const m=ppool[k].pop()||mkPart(k);m.material.color.setHex(Array.isArray(col)?col[i%col.length]:col);m.position.set(x+(o.spread?rand(-o.spread,o.spread):0),y,z+(o.spread?rand(-o.spread,o.spread):0));scene.add(m);const a=Math.random()*Math.PI*2,s=spd*(.4+Math.random()*.6);
parts.push({m,k,vx:Math.cos(a)*s,vy:up*(.5+Math.random()*.7),vz:Math.sin(a)*s,l:life*(.7+Math.random()*.5),L:life,s:sz,g:gr,r:Math.random()*6})}}
function updParts(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.l-=dt;p.vy-=p.g*dt;if(p.k==='petal'){p.vx*=.985;p.vz*=.985;p.vy=Math.max(p.vy,-1.2);p.m.rotation.set(now*4+p.r,now*3+p.r,p.r)}
p.m.position.x+=p.vx*dt;p.m.position.y=Math.max(-.8,p.m.position.y+p.vy*dt);p.m.position.z+=p.vz*dt;const f=Math.max(.01,Math.min(1,p.l/p.L*1.5));
if(p.k==='glow'||p.k==='shine')p.m.scale.setScalar(.55*p.s*f);else p.m.scale.setScalar(p.s*(p.k==='petal'?Math.min(1,p.l*2)*lensFade(p.m.position):f));if(p.l<=0){scene.remove(p.m);ppool[p.k].push(p.m);parts.splice(i,1)}}}
const confetti=(x,y,z,n=50)=>burst(x,y,z,[0xe8845f,0xf2c25c,0x6f94d6,0xeea0b8,0x86a85a,0xffffff],n,{k:'petal',spd:3.5,up:7,life:3,spread:1.5});

/* ===== sampling ===== */
let cardF=null;
function takeSample(f){f.st='held';const g=grade(f),s=f.sp,first=!S.journal[s.id],vOn=vis.st==='sit'&&vis.f===f;mode='card';pl.vx=pl.vz=0;tgt=null;marker.visible=false;pl.pose='show';
const holder=HERO===GUS?GUS.held:ERI.hold;holder.add(f.g);f.g.position.set(0,HERO===GUS?0:.3,0);f.g.rotation.set(0,0,0);f.g.scale.setScalar(.9);cardF=f;
if(f.hab){if(f.hab.dyn)HAB.splice(HAB.indexOf(f.hab),1);else{f.hab.f=null;f.hab.t=rand(40,75)}}
const j=S.journal[s.id]||{n:0,best:'C',cm:0,day:S.day};j.n++;if('CBAS'.indexOf(g)>'CBAS'.indexOf(j.best))j.best=g;j.cm=Math.max(j.cm,f.size);S.journal[s.id]=j;
const item={id:s.id,g,cm:f.size};let vname='';if(vOn){vname=season==='winter'?'Robin':'Opal Butterfly';item.vis=1;S.stats.vis[vname]=1;vis.st='out';vis.t=0}
S.satchel.push(item);
drawIcon($('cic'),s,false);$('cnew').hidden=!first;$('cname').textContent=s.name;$('clat').textContent=s.lat;$('cstars').textContent='★'.repeat(s.r)+'☆'.repeat(4-s.r);
$('cgrade').textContent=`${GR[g][0]} specimen · ${f.size} cm`;$('cnote').textContent=vOn?`★ With a ${vname} resting on it! Worth double.`:s.r>=3?'Found: '+s.where.toLowerCase():(s.id===S.wish&&!S.ng?"Erika's wish!":'');
$('card').hidden=false;sfx.get(Math.max(1,s.r),first,s.sea?'sea':'flower');burst(pl.x,pl.y+2.6,pl.z,[s.col,0xfff6d0],18,{spd:2.5,up:4});updHud();save(true)}
function closeCard(){$('card').hidden=true;if(cardF){cardF.g.parent&&cardF.g.parent.remove(cardF.g);flowers=flowers.filter(f=>f!==cardF);cardF=null}mode='play';pl.pose='';
if(pending()&&found()>=3&&!S.seen['p'+found()]){S.seen['p'+found()]=1;hint(found()===flowerList().length?'Every species found! Go and see Magnús and Erika!':S.ng?'Magnús wants to see you!':'Magnús and Erika want to see you!',5)}}
function placeDig(d){for(let k=0;k<20;k++){const s=meadowSpot(30,46);/* out of sight, so it is not seen arriving */if(s){d.x=s[0];d.z=s[1];d.g.position.set(d.x,groundAt(d.x,d.z,0),d.z);d.g.visible=true;d.on=true;return}}}
const digM=L(0x9a7050),digs=[];
for(let i=0;i<3;i++){const g=new T.Group(),m=M(new T.SphereGeometry(.55,16,8,0,Math.PI*2,0,Math.PI/2),digM);m.scale.y=.6;g.add(m);for(let k=0;k<4;k++){const c=M(Sph(.12,6,4),digM);c.position.set(Math.cos(k*1.7)*.6,.05,Math.sin(k*1.7)*.6);g.add(c)}shad(g,true);scene.add(g);g.visible=false;digs.push({g,x:0,z:0,on:false,t:i*8+3})}
function doDig(d){mode='busy';pl.pose='dig';sfx.dig();d.on=false;
let n=0;const tick=()=>{burst(d.x,d.g.position.y+.3,d.z,season==='winter'?0xffffff:0x8a6040,5,{k:'dirt',spd:2.5,up:5,life:.6});if(++n<5)after(.17,tick)};tick();
after(.95,()=>{d.g.visible=false;d.t=rand(25,45);pl.pose='';
if(Math.random()<.4){const f=mkFlower(SPI.truffle,d.x,d.z,{bloom:rand(.6,1)});f.st='idle';f.g.scale.setScalar(f.sc);takeSample(f)}
else{const k=3+(Math.random()*10|0);S.coins+=k;sfx.coin();updHud();save();mode='play';narrate(pickOne([`You dug up ${k} old coins!`,`Something shiny! ${k} coins.`,`Just roots... and ${k} coins!`]))}})}
let pansyCD=0;
function ringCheck(){if(season==='winter'||pansyCD>0||area!=='top')return;if(Math.hypot(pl.x-RING.x,pl.z-RING.z)>RING.r-.3)return;if(flowers.some(f=>f.sp.id==='pansy'))return;
pansyCD=60;sfx.magic();burst(RING.x,.6,RING.z,[0xf6d36a,0xd8b8ff,0xffffff],40,{spd:3,up:6,life:1.4});const f=mkFlower(SPI.pansy,RING.x+.6,RING.z+.5,{delay:.8,bloom:rand(.7,1)});f.perfect=Math.random()<.5}

/* ===== tunnels ===== */
/* you can travel to the cottage, the cave, and any burrow you have come across on foot */
const holeKnown=t=>t.id==='home'||t.id==='cave'||!!(S.q.holes&&S.q.holes[t.id]);
async function burrow(from){const opts=TUN.filter(t=>t!==from&&holeKnown(t));const i=await ask('',playAs==='erika'&&!S.seen.etun?"Erika isn't a gopher... but she's very small. Where to?":'Where shall we burrow to?',opts.map(t=>({t:t.n})).concat(['Stay here']));S.seen.etun=1;
if(i>=opts.length){endTalk();return}const to=opts[i];endTalk();mode='busy';tgt=null;
sfx.tunnel();burst(from.x,.3,from.z,season==='winter'&&from.id!=='cave'?0xffffff:0x8a6040,12,{k:'dirt',spd:2,up:5});pl.x=from.x;pl.z=from.z;pl.pose='dive';await wait(.45);await iris(false);
pl.x=to.x;pl.z=to.z+.05;pl.y=-1.2;pl.vy=0;area=to.id==='cave'?'cave':'top';want=autoSong();snapCam();await wait(.25);
iris(true);pl.pose='';pl.vy=9;pl.gr=false;sfx.pop();burst(to.x,.3,to.z,area==='cave'?0x6a5a7a:(season==='winter'?0xffffff:0x8a6040),14,{k:'dirt',spd:2.5,up:6});await wait(.5);mode='play';
if(area==='cave'&&!S.seen.cave){S.seen.cave=1;banner('Crystal Cave','Deep under the island');await wait(1);narrate('Ooh, it is dark down here... and ever so sparkly.')}}

/* ===== garden ===== */
function gardenFlower(e){const sp=gardenSpots[e.i];const f=mkFlower(SPI[e.id],sp.x,sp.z,{bloom:e.g==='C'?.5:1,garden:e,y:.16});f.perfect=e.g==='S';f.size=e.cm;f.t=0;sp.f=f;return f}
function spawnGarden(){gardenSpots.forEach(s=>s.f=null);S.garden.forEach(e=>{const f=gardenFlower(e);f.st='idle';f.g.scale.setScalar(f.sc)})}
async function plantAt(k){const dry=S.satchel.filter(x=>!SPI[x.id].sea);if(!dry.length){await narrate(S.satchel.some(x=>x.id==='carnred')?'A red carnation grows under the sea. It will not take in a flower bed.':S.satchel.length?'Seaweed will not grow in a flower bed. It needs the sea.':'Your satchel is empty. Take a sample first, then plant it here!');return}
const opts=dry.map(x=>({t:SPI[x.id].name,r:GR[x.g][0]+' · '+x.cm+'cm',icon:SPI[x.id]}));opts.push('Never mind');const i=await ask('','Plant which sample?',opts);if(i>=dry.length){endTalk();return}
const x=S.satchel.splice(S.satchel.indexOf(dry[i]),1)[0],e={i:k,id:x.id,g:x.g,cm:x.cm,day:S.day};S.garden.push(e);gardenFlower(e);sfx.magic();save(true);endTalk();burst(gardenSpots[k].x,.5,gardenSpots[k].z,[0xfff6d0,0x86a85a],14,{spd:1.5,up:3});
if(!S.seen.garden){S.seen.garden=1;hint('Planted! It will bloom in your garden in every season.',5)}}
async function tendAt(k){const sp=gardenSpots[k],e=S.garden.find(g=>g.i===k);if(!e)return;const s=SPI[e.id];
const i=await ask('',`Your ${GR[e.g][0].toLowerCase()} ${s.name}, ${e.cm} cm. Planted on day ${e.day}.${waterNote(e)}`,['Water it','Look closer','Dig it up (back to satchel)','Leave it']);endTalk();
if(i===0){burst(sp.x,1.4,sp.z,0x9ad8ff,16,{spd:1,up:1.5,life:.9,sz:.7});if(sp.f){sp.f.hop=1}sfx.ok();waterPerfect(e,sp)}
else if(i===1)admireBed(k);
else if(i===2){S.garden=S.garden.filter(g=>g!==e);if(sp.f){sp.f.st='fade';sp.f.t=0}sp.f=null;S.satchel.push({id:e.id,g:e.g,cm:e.cm});sfx.dig();save(true)}}

/* ===== clover, bunnies, bee, visitors ===== */
function placeClover(c){const s=meadowSpot(30,46);if(!s)return;c.x=s[0];c.z=s[1];c.m.position.set(c.x,groundAt(c.x,c.z,0),c.z);/* up on the hill, not inside it */c.m.visible=true;c.on=true}
const NOOKS=[[-36,-6],[14,26],[-33,16],[25,8],[-2,30],[34,-8],[-6,-22],[22,-30]];
function pickNook(b){const ok=NOOKS.filter(([x,z])=>clearOf(x,z,.5)&&!HAB.some(h=>h.sp.id==='harebell'&&Math.hypot(h.x-x,h.z-z)<1)&&Math.hypot(x-b.x,z-b.z)>5);return ok.length?pickOne(ok):null}
function feedBunny(b){clover--;updHud();b.st='munch';b.t=1.8;b.ang=Math.atan2(pl.x-b.x,pl.z-b.z);sfx.munch();burst(b.x,1,b.z,0xff9ab0,6,{spd:.8,up:2,life:1});
const n=pickNook(b);b.nook=n;if(!S.seen.bun){S.seen.bun=1;after(.5,()=>hint('The bunny wants you to follow it!',4))}}
/* rabbits go round people and the fence of Gus's garden, not through them */
function bunRoom(b){pushOut(b);for(const k of[GUS,MAG,ERI]){if(!k.g.visible)continue;const p=k.g.position,dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz);if(d<1.15&&d>0){b.x=p.x+dx/d*1.15;b.z=p.z+dz/d*1.15}}
const u=rv(1,0),w=rv(0,1),dx=b.x-GARDEN.x,dz=b.z-GARDEN.z,a=dx*u.x+dz*u.z,c=dx*w.x+dz*w.z,H=2.45;if(Math.abs(a)<H&&Math.abs(c)<H){const[ax,v]=Math.abs(a)>Math.abs(c)?[u,a]:[w,c],k=(v<0?-H:H)-v;b.x+=ax.x*k;b.z+=ax.z*k}}
function updBuns(dt){buns.forEach(b=>{if(b.lop||b.st==='cut')return;/* the grumpy one goes his own way (pets.js) */b.t-=dt;const dp=Math.hypot(b.x-pl.x,b.z-pl.z);let sp=0,tx=b.x,tz=b.z;
if(area!=='top'){b.g.visible=true}
const pt=b.st==='wander'&&partyTarget(b);
if(pt){b.go=0;const dx=pt.x-b.x,dz=pt.z-b.z,d=pt.d;if(d>.25){b.ph+=dt*14;const k=.35+1.02*Math.abs(Math.sin(b.ph)),mv=Math.min(d,pt.sp*k*dt);b.x+=dx/d*mv;b.z+=dz/d*mv;b.go=1;b.ang=Math.atan2(dx,dz)}else{b.ang=Math.atan2(pl.x-b.x,pl.z-b.z);if(pt.dance){b.ph+=dt*9;b.go=.8;b.ang+=Math.sin(now*3+b.x)*.9}}
bunRoom(b);b.g.position.set(b.x,groundAt(b.x,b.z,0),b.z);b.g.rotation.y=turn(b.g.rotation.y,b.ang,Math.min(1,dt*10));return}
if(b.st==='munch'){if(b.t<=0){b.st=b.nook?'lead':'wander';b.t=0}}
else if(b.st==='lead'){[tx,tz]=b.nook;sp=dp>6?0:3.4;if(Math.hypot(tx-b.x,tz-b.z)<.6){b.st='wait'}}
else if(b.st==='wait'){b.ang=Math.atan2(pl.x-b.x,pl.z-b.z);b.b.position.y=Math.abs(Math.sin(now*5))*.15;if(dp<2.8){const[nx,nz]=b.nook;const h=hab('harebell',nx+.6,nz+.3,()=>true,1,{dyn:1,t:0});h.t=0;sfx.magic();burst(nx+.6,.6,nz+.3,[0xa8a0e8,0xffffff],26,{spd:2,up:5,life:1.2});b.st='wander';b.t=1.5;if(!S.seen.bun2){S.seen.bun2=1;after(.6,()=>hint('The bunny found you a secret flower!',4))}}}
else if(clover>0&&dp<7&&mode==='play'){b.st='wander';if(dp>1.3){tx=pl.x;tz=pl.z;sp=1.8}else b.ang=Math.atan2(pl.x-b.x,pl.z-b.z)}
else if(dp<3.2&&mode==='play'&&Math.hypot(pl.vx,pl.vz)>2){const a=Math.atan2(b.x-pl.x,b.z-pl.z);b.tx=b.x+Math.sin(a)*5;b.tz=b.z+Math.cos(a)*5;tx=b.tx;tz=b.tz;sp=5}
else{if(b.t<=0){b.t=rand(2,5);const s=meadowSpot(0);if(s){b.tx=s[0];b.tz=s[1]}}tx=b.tx;tz=b.tz;sp=1.8}
const dx=tx-b.x,dz=tz-b.z,d=Math.hypot(dx,dz);/* a bunny covers its ground in the air and barely any while its feet are down: the same speed, taken as hops */
b.go=0;if(sp>0&&d>.25){b.ph+=dt*(sp>3?14:9);const k=.35+1.02*Math.abs(Math.sin(b.ph));b.x+=dx/d*sp*k*dt;b.z+=dz/d*sp*k*dt;b.go=1;b.ang=Math.atan2(dx,dz)}else if(b.st==='wait'){b.ph=now*5;b.go=.45}
bunRoom(b);b.g.position.set(b.x,groundAt(b.x,b.z,0),b.z);b.g.rotation.y=turn(b.g.rotation.y,b.ang,Math.min(1,dt*10))})}
function updBee(dt){const b=bee;if(area!=='top'&&b.st!=='off'){b.st='off';b.t=rand(12,20)}/* it won't follow him underground or out to sea */
if(b.st==='off'){b.g.visible=false;buzz(0);b.t-=dt;if(b.t>0||mode!=='play'||area!=='top'||isNight())return;
const c=flowers.filter(f=>f.st==='idle'&&f.sp.r>=3&&!f.garden&&!inCaveXZ(f.x,f.z)&&Math.hypot(f.x-pl.x,f.z-pl.z)>6);if(!c.length){b.t=12;return}
c.sort((p,q)=>(S.journal[p.sp.id]?1:0)-(S.journal[q.sp.id]?1:0)||Math.hypot(p.x-pl.x,p.z-pl.z)-Math.hypot(q.x-pl.x,q.z-pl.z));b.tgt=c[0];b.st='lead';b.x=pl.x+2;b.y=pl.y+2.6;b.z=pl.z+1;b.g.visible=true;
if(!S.seen.bee){S.seen.bee=1;narrate('A bee! Bees always know where the best flowers are. Follow it!')}else hint('A bee! Follow it...',3);return}
let tx,ty,tz,sp=3.4;const f=b.tgt,dp=Math.hypot(b.x-pl.x,b.z-pl.z);
if(b.st==='lead'){if(!f||f.st!=='idle'){b.st='leave';b.t=3}else if(dp>6){tx=pl.x;ty=pl.y+2.4;tz=pl.z;sp=2}else{tx=f.x;ty=f.y+1.4;tz=f.z;if(Math.hypot(b.x-f.x,b.z-f.z)<.8){tx=f.x+Math.cos(now*3)*.6;tz=f.z+Math.sin(now*3)*.6;if(Math.hypot(pl.x-f.x,pl.z-f.z)<1.8){b.st=hatOn('bee')?'calm':'leave';b.t=hatOn('bee')?14:3}}}}
if(b.st==='calm'){tx=pl.x+Math.cos(now*1.6)*1.5;ty=pl.y+2.1;tz=pl.z+Math.sin(now*1.6)*1.5;b.t-=dt;if(b.t<=0||!hatOn('bee')){b.st='leave';b.t=3}}
if(b.st==='leave'){tx=b.x+10;ty=b.y+6;tz=b.z-10;b.t-=dt;if(b.t<=0){b.st='off';b.t=hatOn('bee')?rand(12,20):rand(40,70)}}
const dx=tx-b.x,dy=ty-b.y,dz=tz-b.z,d=Math.hypot(dx,dy,dz)||1,mv=Math.min(d,sp*dt);b.x+=dx/d*mv;b.y+=dy/d*mv;b.z+=dz/d*mv;
b.g.position.set(b.x+Math.sin(now*7)*.15,b.y+Math.sin(now*5)*.2,b.z);b.g.rotation.y=Math.atan2(dx,dz);b.wing.forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(now*60)*.6);
buzz(Math.max(0,1-Math.hypot(b.x-pl.x,b.z-pl.z)/12),(b.x-pl.x)/6)}
const VISF={spring:'primrose',summer:'corn',autumn:'michaelmas',winter:'snowdrop'};
function updVis(dt){const V=season==='winter'?robin:opal;(season==='winter'?opal:robin).visible=false;
if(vis.st==='off'){V.visible=false;vis.t-=dt;if(vis.t>0||area!=='top'||isNight()||mode==='title')return;const c=flowers.filter(f=>f.st==='idle'&&f.sp.id===VISF[season]&&!f.garden);if(!c.length){vis.t=8;return}
vis.f=pickOne(c);vis.st='in';vis.x=vis.f.x+14;vis.y=7;vis.z=vis.f.z-8;V.visible=true;return}
const f=vis.f;let tx,ty,tz;
if(vis.st==='in'||vis.st==='sit'){if(!f||f.st!=='idle'){vis.st='out';vis.t=0}else{const wp=new T.Vector3();f.hd.getWorldPosition(wp);tx=wp.x;ty=wp.y+(season==='winter'?.24:.15);tz=wp.z}}
if(vis.st==='in'){if(Math.hypot(tx-vis.x,ty-vis.y,tz-vis.z)<.15){vis.st='sit';vis.t=32;if(!S.seen['v'+season]&&Math.hypot(pl.x-f.x,pl.z-f.z)<12){S.seen['v'+season]=1;hint(season==='winter'?'A robin! It seems to like that flower.':'An Opal Butterfly! It seems to like that flower.',5)}}}
else if(vis.st==='sit'){vis.t-=dt;if(vis.t<=0){vis.st='out';vis.t=0}}
if(vis.st==='out'){tx=vis.x+8;ty=vis.y+5;tz=vis.z-8;vis.t+=dt;if(vis.t>3){vis.st='off';vis.t=rand(30,60);V.visible=false;return}}
const sp=vis.st==='sit'?20:3.2,dx=tx-vis.x,dy=ty-vis.y,dz=tz-vis.z,d=Math.hypot(dx,dy,dz)||1,mv=Math.min(d,sp*dt);vis.x+=dx/d*mv;vis.y+=dy/d*mv;vis.z+=dz/d*mv;
const fly=vis.st!=='sit',dip=V===opal?.14:.3;V.position.set(vis.x,vis.y+(fly?Math.sin(now*4)*dip:0),vis.z);if(fly)V.rotation.y=Math.atan2(dx,dz);
if(V===opal){opal.userData.fly.flutter(dt,now,!fly)}else{robin.rotation.x=fly?-.3:0;if(!fly)robin.position.y+=Math.abs(Math.sin(now*3))*.03}}

/* ===== weather ===== */
const WX={type:'clear',rain:0,fog:0,bow:0,heavy:0,shoot:0,landed:false};
let rainWas=0,bowWas=0,fogWas=0;
/* how much of the sun the weather hides, 0 to 1: falling snow, rain or fog */
const overcast=()=>Math.max(season==='winter'?WX.heavy:0,WX.rain,WX.fog*.8);
function pickW(list){let t=list.reduce((a,b)=>a+b[1],0)*Math.random();for(const [k,w] of list){if((t-=w)<=0)return k}return list[0][0]}
function rollWeather(){let w;/* snow and fog never follow one another, so crisp blue days with snow on the ground come round often */
if(season==='winter')w=!S.firstSnow?'snow':!moonAge(S.day)?'fullmoon':S.wx==='snow'||S.wx==='fog'?'clear':pickW([['clear',55],['snow',20],['fog',10],['stars',10]]);else w=!moonAge(S.day)?'fullmoon':pickW({spring:[['clear',34],['rain',36],['fog',10],['stars',10]],summer:[['clear',42],['rain',24],['fog',14],['stars',10]],autumn:[['clear',36],['rain',18],['fog',26],['stars',10]]}[season]);
/* the wizard's hat has had its say */
if(S.q.spell){w=S.q.spell;delete S.q.spell}
if(w==='snow'&&!S.firstSnow){S.firstSnow=true;WX.first=true}else WX.first=false;S.wx=w;setupWeather()}
function setupWeather(){if(season==='winter'&&S.wx==='rain')S.wx='snow';if(season!=='winter'&&S.wx==='snow')S.wx='rain';WX.type=S.wx;WX.landed=false;
clearDyn(['puddle','rainbow','mist','stardrop','snowstar']);puddles.forEach(p=>{p.on=false});
if(WX.type==='snow')for(let i=0;i<3;i++){const s=meadowSpot(3);if(s)hab('snowstar',s[0],s[1],()=>WX.type==='snow'&&season==='winter'&&(tday<.66||tday>=.93),1,{dyn:1})}
updHud()}
function clearDyn(ids){for(let i=HAB.length-1;i>=0;i--){const h=HAB[i];if(h.dyn&&ids.includes(h.sp.id)){if(h.f&&h.f.st!=='held'){h.f.st='fade';h.f.t=0}HAB.splice(i,1)}}}
function updWeather(dt){const t=tday,ty=WX.type;
const rainT=ty==='rain'&&t>.1&&t<.42?1:0,bowT=ty==='rain'&&t>.43&&t<.62?1:0,fogT=ty==='fog'&&(t<.36||t>.95)?1:0,heavy=ty==='snow'?1:0;
WX.rain+=(rainT-WX.rain)*Math.min(1,dt*.25);WX.bow+=(bowT-WX.bow)*Math.min(1,dt*.3);WX.fog+=(fogT-WX.fog)*Math.min(1,dt*.2);WX.heavy+=(heavy-WX.heavy)*Math.min(1,dt*.5);
if(WX.rain>.5&&rainWas<=.5){puddles.forEach(p=>{const s=meadowSpot(2);if(!s)return;p.x=s[0];p.z=s[1];p.g.position.set(p.x,0,p.z);p.on=true});
puddles.forEach(p=>{if(p.on&&Math.random()<.6)hab('puddle',p.x,p.z,()=>WX.type==='rain'&&tday<.6,1,{dyn:1,t:rand(4,14),y:.04})});
snails.forEach((s,i)=>{const p=puddles[i];if(p&&p.on){s.x=p.x+1.2;s.z=p.z+.6;s.a=rand(0,6)}})}
if(WX.bow>.4&&bowWas<=.4){const s=meadowSpot(5,17);if(s){const RR=rv(Math.random()<.5?1:-1,-.25),rl=Math.hypot(RR.x,RR.z),ux=RR.x/rl,uz=RR.z/rl;rainbow.position.set(s[0]+ux*29.6,-.4,s[1]+uz*29.6);rainbow.rotation.y=-Math.atan2(uz,ux);rainbow.visible=true;hab('rainbow',s[0],s[1],()=>WX.bow>.2,1,{dyn:1,t:1});if(mode==='play'&&area==='top')hint("A rainbow! I wonder where it ends?",5)}}
if(WX.fog>.5&&fogWas<=.5){for(let i=0;i<3;i++){const s=meadowSpot(3);if(s)hab('mist',s[0],s[1],()=>WX.fog>.3,1,{dyn:1,t:rand(2,8)})}}
rainWas=WX.rain;bowWas=WX.bow;fogWas=WX.fog;
rain.material.opacity=WX.rain*.55*(area==='top'?1:0);if(WX.rain>.01&&area==='top'){const p=rainGeo.attributes.position.array;for(let i=0;i<RN;i++){const o=i*6;let y=p[o+1]-dt*24;if(y<0){y=18;p[o]=pl.x+rand(-22,22);p[o+2]=pl.z+rand(-22,18)}p[o+1]=y;p[o+4]=y+.7;p[o+3]=p[o]+.05;p[o+5]=p[o+2]}rainGeo.attributes.position.needsUpdate=true}
rainbow.children.forEach(m=>m.material.opacity=WX.bow*.38);if(WX.bow<.01)rainbow.visible=false;
const wet=Math.max(WX.rain,ty==='rain'&&t<.6&&t>.1?.6:0);puddles.forEach(p=>{const s=p.on?clamp(wet*1.3,.001,1):Math.max(.001,p.g.scale.x-dt);p.g.scale.setScalar(s);p.g.visible=s>.01;p.rp.forEach((r,i)=>{const k=(now*.8+i*.5+p.x)%1;r.scale.setScalar(.5+k*3);r.material.opacity=(1-k)*.6*WX.rain})});
snails.forEach(s=>{s.g.visible=wet>.2&&area==='top'&&season!=='winter';if(s.g.visible){s.a+=Math.sin(now*.3+s.x)*dt*.3;s.x+=Math.sin(s.a)*dt*.12;s.z+=Math.cos(s.a)*dt*.12;s.g.position.set(s.x,groundAt(s.x,s.z,0),s.z);s.g.rotation.y=s.a;s.g.children[0].scale.z=1+Math.sin(now*3)*.07}});
// shooting stars (drawn by the sky shader)
if(ty==='stars'&&nf>.8&&area==='top'){WX.shoot-=dt;if(WX.shoot<=0){WX.shoot=rand(3,7);shootStar(!WX.landed&&tday>.78)}}
if(meteor.t<1)meteor.t+=dt/1.1;
snowPM.size=.3+WX.heavy*.12;snowPM.opacity=1}
function shootStar(land){meteor.t=0;meteor.dir=Math.random()<.5?-1:1;meteor.u=rand(-.12,.12)-meteor.dir*.1;meteor.y=rand(.34,.42);
if(mode==='play')sfx.star();
if(land){WX.landed=true;const s=meadowSpot(6);if(!s)return;after(1.4,()=>{burst(s[0],3,s[1],[0xfff0a0,0xf8c8e0,0xffffff],50,{spd:2,up:-6,life:1.6,g:-2});burst(s[0],.5,s[1],[0xfff0a0,0xffffff],30,{spd:3,up:4,life:1.4});sfx.magic();hab('stardrop',s[0],s[1],()=>WX.type==='stars',1,{dyn:1,t:.8});if(mode==='play')hint('Something landed on the island!',4)})}}

/* ===== cutscenes: maypole, science fair, credits ===== */
const ribbons=[];{const RC=[0xe8845f,0xf2c25c,0x6f94d6,0xeea0b8],N=10;for(let r=0;r<4;r++){const g=new T.BufferGeometry(),pos=new Float32Array((N+1)*2*3),idx=[];for(let i=0;i<N;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(idx);const m=M(g,L(RC[r],{side:T.DoubleSide}));m.frustumCulled=false;m.visible=false;scene.add(m);ribbons.push(m)}}
function setRibbon(m,a,b,w){const p=m.geometry.attributes.position.array,N=10;for(let i=0;i<=N;i++){const t=i/N,x=lerp(a.x,b.x,t),z=lerp(a.z,b.z,t),y=lerp(a.y,b.y,t);const o=i*6;p[o]=x;p[o+1]=y+w;p[o+2]=z;p[o+3]=x;p[o+4]=y-w;p[o+5]=z}m.geometry.attributes.position.needsUpdate=true;m.geometry.computeVertexNormals()}
let dancers=[];
async function maypoleDance(first){await cutStart();applyLook();maypole.visible=true;mpCol.off=false;mpWrap.scale.y=.001;want='maypole';area='top';flowers.forEach(f=>{if(!f.hab&&!f.garden&&f.st!=='held'&&Math.hypot(f.x-MP.x,f.z-MP.z)<4.5){f.st='fade';f.t=0}});
dancers=[{a:GUS,dir:1,th:0},{a:MAG,dir:-1,th:Math.PI/2},{a:ERI,dir:1,th:Math.PI},{a:buns[0],dir:-1,th:Math.PI*1.5,bun:1}];
dancers.forEach(d=>{if(!d.bun){d.a.st='cut';d.a.pose=''}else d.a.st='cut'});GUS.g.visible=true;MAG.g.visible=true;ERI.g.visible=true;heroCut=true;
placeDancers(0);camOv={orbit:MP,r:9,h:5.5,ly:2.2,sp:.25};snapCam();ribbons.forEach(r=>r.visible=true);
/* everyone else sits well back: stray bunnies out of the ring, and Erika's cat to watch */
buns.slice(1).forEach(b=>{const dx=b.x-MP.x,dz=b.z-MP.z,d=Math.hypot(dx,dz)||1;if(d>=6)return;b.st='cut';b.go=0;b.x=MP.x+dx/d*6;b.z=MP.z+dz/d*6;b.ang=Math.atan2(-dx,-dz);b.b.position.y=0;b.g.position.set(b.x,groundAt(b.x,b.z,0),b.z);b.g.rotation.y=b.ang});
if(S.q.cat){const q=rvA(MP.x,MP.z,-4.6,-1.6);cat.scene={x:q.x,z:q.z,ang:Math.atan2(MP.x-q.x,MP.z-q.z)}}
await fadeIn();banner('Maypole Dance!',season==='winter'?'Winter Festival':'Midsummer Festival');
await say([[SE,first?'Everybody hold a ribbon! Ready? One, two, three!':'Again! Again! Everybody grab a ribbon!']]);endTalk();
dancing=true;danceT=0;sfx.cheer();await wait(17);dancing=false;
dancers.forEach(d=>{if(!d.bun)d.a.pose='cheer'});confetti(MP.x,5,MP.z,70);sfx.fanfare();
await say([[SE,'Best. Day. EVER!'],[SM,first?"Erika says she's never taking the crown off. Not even in the bath.":'My legs are all wobbly.'],[playAs==='erika'?SG:SG,first?'Worth every flower.':'Same time tomorrow?']]);endTalk();
ribbons.forEach(r=>r.visible=false);heroCut=false;await cutEnd()}
let heroCut=false;
/* Neighbours go opposite ways, so each pair only ever meets half-way between the quarter marks. There one swings
   wide and the other ducks in. Over one dance everyone travels five and a half half-turns, ending a quarter apart. */
function placeDancers(dt){dancers.forEach((d,i)=>{d.th+=d.dir*(dancing?5.5*Math.PI/17:0)*dt;const r=2.7+.9*d.dir*Math.sin(d.th*2),x=MP.x+Math.cos(d.th)*r,z=MP.z+Math.sin(d.th)*r;
const A=d.a;A.x=x;A.z=z;A.ang=Math.atan2(-Math.sin(d.th)*d.dir,Math.cos(d.th)*d.dir);
if(d.bun){A.g.position.set(x,0,z);A.g.rotation.y=A.ang;A.go=dancing?1.15:0;if(dancing)A.ph=now*9+i}
else{A.mv=dancing?.6:0;A.ph+=dt*(dancing?9:0);A.pose=dancing?'dance':A.pose;if(A===HERO){pl.x=x;pl.z=z;pl.ang=A.ang}}});
if(dancing){danceT+=dt;mpWrap.scale.y=Math.min(1,danceT/16);if(Math.random()<dt*3)burst(MP.x+rand(-3,3),4,MP.z+rand(-3,3),[0xe8845f,0xf2c25c,0xeea0b8,0xffffff],2,{k:'petal',spd:.5,up:0,life:3})}}
/* each ribbon runs to the paw or hand on the pole's side, so it never has to pass through its holder.
   Drawn after everyone has been posed for this frame. */
const handA=new T.Vector3(),handB=new T.Vector3();
function holding_(d){const A=d.a,near=v=>Math.hypot(v.x-MP.x,v.z-MP.z);A.g.updateMatrixWorld(true);
if(d.bun){A.b.localToWorld(handA.set(.3,.55,.3));A.b.localToWorld(handB.set(-.3,.55,.3))}
else if(A.kind==='gus'){A.arms[0].getWorldPosition(handA);A.arms[1].getWorldPosition(handB)}
else{A.hands[0].getWorldPosition(handA);A.hands[1].getWorldPosition(handB)}
return near(handA)<near(handB)?handA:handB}
function drawRibbons(){if(!ribbons[0].visible)return;dancers.forEach((d,i)=>{setRibbon(ribbons[i],new T.Vector3(MP.x+Math.cos(d.th)*.18,4.98,MP.z+Math.sin(d.th)*.18),holding_(d),.07)})}
async function scienceFair(it){const s=SPI[it.id];await cutStart();want='fair';area='top';fair.visible=true;const fm=mkFlowerModel(s);fm.position.y=0;fm.scale.setScalar(.55);fair.userData.slot.add(fm);
const fx=fair.position.x,fz=fair.position.z;flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-fx,f.z-fz)<9){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});OWL.visible=true;{const q=rvA(fx,fz,2.4,.3);OWL.position.set(q.x,.6,q.z)}OWL.rotation.y=-.6+CYAW;owlMode='fair';
[[MAG,-.7,-1],[PART,.4,-1]].forEach(([k,x,z])=>{const q=rvA(fx,fz,x,z);k.st='cut';k.x=q.x;k.z=q.z;k.ang=CYAW;k.pose=''});heroCut=true;{const q=rvA(fx,fz,-2.1,1.3);pl.x=q.x;pl.z=q.z}pl.ang=Math.atan2(2.1,-1.8)+CYAW;
if(S.q.cat){const q=rvA(fx,fz,1,1.75);cat.scene={x:q.x,z:q.z,ang:Math.atan2(fx-q.x,fz-q.z)}}
{const a=rvA(fx,fz,.05,8),b=rvA(fx,fz,.05,-.3);camOv={p:new T.Vector3(a.x,3.4,a.z),l:new T.Vector3(b.x,1.2,b.z)}}snapCam();await fadeIn();banner('Junior Science Fair',season==='winter'?'Winter edition':'');
const hoot=async l=>{sfx.hoot();await say([[SPH,l]])};
await hoot('Hoo-hoo! Ahem. Welcome, welcome, to the Junior Science Fair!');
await say([[SPH,'First, the volcano.'],[SE,'It exploded on Tuesday.'],[SPH,'...Yes. It certainly did.'],[SPH,'Next, the potato battery.'],[SM,"That's not ours. That's the twins'."],
[SPH,`And finally... a Perfect ${s.name}. Collected by Magnús, and his assistant, Gus.`],[SG,'Partner.'],[SPH,'Partner. Hoo.']]);
await hoot('The judges have decided. First prize goes to...');twizzle();await wait(.6);await say([[SPH,'MAGNÚS!']]);
S.q.fairDone=1;MAG.ros.visible=true;sfx.fanfare();confetti(fx,2.5,fz-.5,60);MAG.pose='cheer';PART.pose='cheer';MAG.hop=2;PART.hop=2;banner('First Prize!','Blue ribbon for Magnús');
await say([[SM,'WE WON! Gus! Half this ribbon is yours!'],[SG,"I'll take my half in coins."],[SM,"...You can't haggle over a RIBBON."],[SG,'Thirty coins.'],[SM,'...Fine.']]);
S.coins+=30;sfx.coin();updHud();save(true);await say([[SE,'I helped! I held the jar!']]);endTalk();
heroCut=false;await cutEnd();fair.visible=false;fair.userData.slot.remove(fm);OWL.visible=false;owlMode='';MAG.pose='';PART.pose=''}
let owlMode='',creditsRes=null,creditsT=0;
async function rollCredits(){await cutStart();mode='credits';want='credits';area='top';camOv={orbit:{x:-16,z:-4},r:30,h:15,ly:0,sp:.12};snapCam();
const cr=$('croll');cr.innerHTML='';const add=(tag,txt,cls)=>{const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;cr.appendChild(e)};
add('div','Flower Pick 64','big');add('h4','Starring');add('div',S.ng?'Erika':'Gus the Gopher');add('h4','Co-starring');add('div','Magnús');add('div',S.ng?'Gus the Gopher':'Erika');add('h4','Special guest judge');add('div','Professor Hoot');
add('h4','Featuring');['The Bunnies','A Very Helpful Bee','An Opal Butterfly','A Robin','Three Snails'].forEach(t=>add('div',t));add('h4','The Flora');flowerList().forEach(s=>add('div',s.name));
add('h4','Haggling consultant');add('div','Gus');add('h4','Hats');add('div',S.ng?'Gus (sold at a profit)':'Erika (mostly glue)');add('h4','Thank you for playing!');add('div','Your Flora Journal is complete.');add('div','THE END?','big');
$('credits').hidden=false;$('croll').style.animation='none';void $('croll').offsetWidth;$('croll').style.animation='';await fadeIn();creditsT=0;
await new Promise(r=>{creditsRes=r;after(46,()=>{if(creditsRes){creditsRes=null;r()}})});
$('credits').hidden=true;S.credits=1;S.erika=1;save(true);await cutEnd();if(S.ng)banner('New Game+ complete!','Both journals are full of stories');else banner('Erika unlocked!','New Game+ is on the title screen')}
function skipCredits(){if(mode==='credits'&&creditsT>4&&creditsRes){const r=creditsRes;creditsRes=null;r()}}
