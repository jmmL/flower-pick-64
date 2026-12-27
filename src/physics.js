/* ===== bodies: people and animals are solid to one another, and flowers bend under them =====
   Each is a circle on the ground. When two overlap they are eased apart, the lighter one giving way more.
   Flowers are soft: they never push back, they lean away and spring upright again. A few hundred distance
   checks a frame, so it costs a phone next to nothing. Runs after everything has moved. */
{/* r: how wide. give: how readily it is shoved (0 never). s(): where it is kept, or nothing if it is not about.
   solid: false while it can be walked through (it still bends flowers). */
const BODIES=[],body=(g,r,give,s,solid)=>BODIES.push({g,r,give,s,solid:solid||(()=>true),at:null});
[GUS,MAG,ERI].forEach(A=>body(A.g,A.kind==='gus'?.48:.38,.5,()=>A===HERO?pl:NPCS().includes(A)&&A.st!=='inside'?A:null,()=>A===HERO?pl.pose!=='dive':(A.st!=='cut'||!!WG||WALKING())&&A.pose!=='picnic'));
buns.forEach(b=>body(b.g,b.lop?.5:.45,b.lop?.7:1,()=>b,()=>b.st!=='cut'));
SQUIRRELS.forEach(s=>body(s.g,.62,1.2,()=>s,()=>s.st!=='tree'));
pigeonry.birds.forEach(q=>body(q.g,.45,2,()=>q,()=>q.st==='walk'));
body(duckG,.55,.8,()=>duck,()=>duck.st!=='eat');
body(catG,.34,1,()=>cat,()=>!cat.scene);
GUESTS.forEach(v=>{if(v.place)body(v.g,.45,0,()=>v.g.position,()=>v.k>=1)});
MOVERS.forEach(m=>body(m.g,m.r,0,()=>m.g.position));
/* the night's performers stay put, and nothing wanders through them, in a cutscene either (nights.js). They are only
   made on their night, so each is stood in for by a spot on the ground. */
const stand=(x,z,r,on)=>{const g={position:new T.Vector3(x,0,z),visible:true};body(g,r,0,()=>on(g.position)?g.position:null);BODIES[BODIES.length-1].stage=true};
owlCols.forEach((c,i)=>stand(c.x,c.z,i?.65:.82,()=>!c.off));/* wider than their walls in cols: Professor Hoot (first) is broad, and a rabbit is long */
stand(GRILL.x,GRILL.z,grillCol.r,()=>!grillCol.off);
stand(GRILL.x,GRILL.z,.82,p=>{if(!BBQ||grillCol.off)return false;const q=BBQ.cook.g.position;p.set(GRILL.x+q.x,0,GRILL.z+q.z);return true});/* Professor Hoot */

const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
let lastX=0,lastZ=0,held=0;
function collide(dt,staged){const live=BODIES.filter(b=>b.at&&b.solid());
for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){const a=live[i],c=live[j],stage=a.stage||c.stage;if(staged&&!stage)continue;
 let ga=a.at===pl?.35:a.give,gc=c.at===pl?.35:c.give;if(!(ga+gc))continue;
 if(!stage&&Math.abs(a.g.position.y-c.g.position.y)>.8)continue;/* jumped clean over */
 let dx=c.at.x-a.at.x,dz=c.at.z-a.at.z,d=Math.hypot(dx,dz);const min=a.r+c.r;if(d>=min)continue;
 if(d<.001){dx=1;dz=0;d=1}
 const push=Math.min(min-d,10*dt)/(ga+gc),ux=dx/d*push,uz=dz/d*push;
 shove(a,-ux*ga,-uz*ga);shove(c,ux*gc,uz*gc)}}
/* moved by someone else: it still may not end up inside a wall, a tree or the sea */
function shove(b,x,z){if(!x&&!z)return;const o=b.at,x0=o.x,z0=o.z;o.x+=x;o.z+=z;
 if(b.g!==duckG){/* the pond is the duck's */const own=o.col,was=own&&own.off;if(own)own.off=true;pushOut(o,b.g.position.y);if(own)own.off=was}
 b.g.position.x+=o.x-x0;b.g.position.z+=o.z-z0;
 if(o===pl){HERO.x=pl.x;HERO.z=pl.z}}

/* --- flowers --- */
const UP=new T.Vector3(0,1,0),axis=new T.Vector3(),yaw=new T.Quaternion();
function bend(dt){const about=BODIES.filter(b=>b.at);
for(const f of flowers){if(f.st==='held')continue;
 const high=(f.sp.hy+.35)*f.sc;let push=0,px=0,pz=0;
 for(const b of about){const p=b.g.position,reach=b.r+.55,dx=f.x-p.x,dz=f.z-p.z;
  if(dx>reach||dx<-reach||dz>reach||dz<-reach||p.y-f.y>high||f.y-p.y>1)continue;
  const d=Math.hypot(dx,dz),k=clamp((reach-d)/(reach*.6),0,1);
  if(k>push){push=k;if(d>.06){px=dx/d;pz=dz/d}else{px=f.lx||1;pz=f.lz||0}}}
 if(!push&&!f.lean&&!f.leanV)continue;
 if(push){f.lx=px;f.lz=pz}
 /* tall ones bow less, or their heads would sweep the ground. A damped spring, so it wobbles on the way back */
 const most=.95/(1+Math.max(0,f.sp.hy*f.sc-1)*.6);
 f.leanV=(f.leanV||0)+((push*most-(f.lean||0))*110-(f.leanV||0)*9)*dt;f.lean=(f.lean||0)+f.leanV*dt;
 if(!push&&Math.abs(f.lean)<.004&&Math.abs(f.leanV)<.02)f.lean=f.leanV=0;
 if(f.yaw===undefined)f.yaw=f.g.rotation.y;
 f.g.quaternion.setFromAxisAngle(axis.set(f.lz||0,0,-(f.lx||1)),f.lean).multiply(yaw.setFromAxisAngle(UP,f.yaw))}}

/* --- bees, butterflies and moths: where two would meet, one passes over the other --- */
const WINGS=[];const wing=(g,r)=>WINGS.push({g,r});
flies.forEach(f=>wing(f.g,.3));GUESTS.forEach(v=>(v.list||[]).forEach(o=>wing(o.m||o.b.g,o.m?.17:.27)));
palBees.forEach(b=>wing(b.g,.13));hiveBees.forEach(b=>wing(b.g,.12));wing(bee.g,.2);wing(opal,.45);
/* which of each pair went on top, remembered while they are close, so that neither jumps from one side to the other */
const over=new Map();
function flutter(){const about=WINGS.filter(w=>shown(w.g));
for(let i=0;i<about.length;i++){const a=about[i],p=a.g.position;for(let j=i+1;j<about.length;j++){const b=about[j],q=b.g.position,min=a.r+b.r,dx=q.x-p.x,dz=q.z-p.z;
 if(dx>min||dx<-min||dz>min||dz<-min)continue;
 const flat=Math.hypot(dx,dz),key=WINGS.indexOf(a)*100+WINGS.indexOf(b);if(flat>=min){over.delete(key);continue}
 let up=over.get(key);if(!up)over.set(key,up=q.y<p.y?-1:1);
 const short=Math.sqrt(min*min-flat*flat)-(q.y-p.y)*up;if(short>0){p.y-=short/2*up;q.y+=short/2*up}}}}

perFrame.push(dt=>{if(mode==='title'||area==='reef')return;
for(const b of BODIES){const o=b.s();b.at=o&&shown(b.g)?o:null}
if(mode==='play'&&!inCut&&!dancing&&area==='top'){collide(dt);
 /* tapped a spot someone is standing on: don't run against them for ever */
 held=tgt&&!holding&&Math.hypot(pl.x-lastX,pl.z-lastZ)<dt*1.5?held+dt:0;if(held>.35){tgt=null;held=0}}
else if(area==='top')collide(dt,true);
lastX=pl.x;lastZ=pl.z;
if(area==='top')flutter();
/* a rabbit nudged up the hill, or left there while the game waits, stands on the grass and not inside it */
if(area==='top')buns.forEach(b=>{if(b.st!=='cut')b.g.position.y=groundAt(b.x,b.z,0)});
bend(dt)})}
