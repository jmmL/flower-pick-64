/* ===== bodies: people and animals are solid to one another, and flowers bend under them =====
   Each is a circle on the ground. When two overlap they are eased apart, the lighter one giving way more.
   Flowers are soft: they never push back, they lean away and spring upright again. A few hundred distance
   checks a frame, so it costs a phone next to nothing. Runs after everything has moved. */
{/* r: how wide. give: how readily it is shoved (0 never). s(): where it is kept, or nothing if it is not about.
   solid: false while it can be walked through (it still bends flowers). */
const BODIES=[],body=(g,r,give,s,solid)=>BODIES.push({g,r,give,s,solid:solid||(()=>true),at:null});
[GUS,MAG,ERI].forEach(A=>body(A.g,A.kind==='gus'?.48:.38,.5,()=>A===HERO?pl:NPCS().includes(A)&&A.st!=='inside'?A:null,()=>A===HERO?pl.pose!=='dive':A.st!=='cut'&&A.pose!=='picnic'));
buns.forEach(b=>body(b.g,b.lop?.5:.45,b.lop?.7:1,()=>b,()=>b.st!=='cut'));
SQUIRRELS.forEach(s=>body(s.g,.62,1.2,()=>s,()=>s.st!=='tree'));
pigeonry.birds.forEach(q=>body(q.g,.45,2,()=>q,()=>q.st==='walk'));
body(duckG,.55,.8,()=>duck,()=>duck.st!=='eat');
body(catG,.34,1,()=>cat,()=>!cat.scene);
GUESTS.forEach(v=>{if(v.place)body(v.g,.45,0,()=>v.g.position,()=>v.k>=1)});
MOVERS.forEach(m=>body(m.g,m.r,0,()=>m.g.position));

const shown=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true};
let lastX=0,lastZ=0,held=0;
function collide(dt){const live=BODIES.filter(b=>b.at&&b.solid());
for(let i=0;i<live.length;i++)for(let j=i+1;j<live.length;j++){const a=live[i],c=live[j];
 let ga=a.at===pl?.35:a.give,gc=c.at===pl?.35:c.give;if(!(ga+gc))continue;
 if(Math.abs(a.g.position.y-c.g.position.y)>.8)continue;/* jumped clean over */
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

perFrame.push(dt=>{if(mode==='title'||area==='reef')return;
for(const b of BODIES){const o=b.s();b.at=o&&shown(b.g)?o:null}
if(mode==='play'&&!inCut&&!dancing&&area==='top'){collide(dt);
 /* tapped a spot someone is standing on: don't run against them for ever */
 held=tgt&&!holding&&Math.hypot(pl.x-lastX,pl.z-lastZ)<dt*1.5?held+dt:0;if(held>.35){tgt=null;held=0}}
lastX=pl.x;lastZ=pl.z;
bend(dt)})}
