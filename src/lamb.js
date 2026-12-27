/* ===== the lamb stuck at the side of the stream =====
   Now and then on a dry spring day a lamb gets stuck in the mud at the water's edge. It bleats, and whoever
   is playing can pull it free, after which it runs off. q4().lambFreed is the day it was last helped, and
   q4().lambMet the first day one was seen: until then there is one every dry spring day. Not in save codes. */
{const curve=new T.CatmullRomCurve3(STREAM.map(([x,z])=>new T.Vector3(x,0,z)),false,'catmullrom',.5);
/* places along the bank clear of the robin's tree, the beaver and the marsh mallows: [how far down, which side] */
const PLACES=[[.21,1],[.77,-1],[.85,1]].map(([u,d])=>{const p=curve.getPointAt(u),t=curve.getTangentAt(u),sx=t.z*d,sz=-t.x*d;return{x:p.x+sx*1.3,z:p.z+sz*1.3,sx,sz}});
const luck=(d,n)=>{const x=Math.sin(d*78.233+n)*43758.5453;return x-Math.floor(x)};

/* --- the model: a woolly skin, with a head, legs and tail that move on their own --- */
const{ball,limb}=clay,WOOL=0xf8f2e6,SKIN=0x4a3a34,lamb=new T.Group(),body=new T.Group(),head=new T.Group(),tail=new T.Group();var FIND_LAMB=lamb;/* for finds.js */
{const P=[ball([0,.52,-.03],[.24,.22,.34],WOOL)];
for(let i=0;i<46;i++){const y=1-(i+.5)/46*1.75,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996;P.push(ball([Math.cos(a)*r*.22,.52+y*.2,-.03+Math.sin(a)*r*.31],.085,WOOL,{k:.025}))}
P.push(limb([0,.6,.2],[0,.76,.33],.14,.1,WOOL,{k:.06}));
body.add(M(clay.mesh(P,{cell:.022}),clay.skin));
const H=[ball([0,.02,.04],[.13,.125,.13],SKIN),limb([0,0,.08],[0,-.05,.22],.095,.062,SKIN,{k:.05}),ball([0,.13,-.01],[.11,.075,.1],WOOL,{k:.02}),ball([.05,.15,.04],.05,WOOL,{k:.02}),ball([-.05,.15,.04],.05,WOOL,{k:.02})];
for(const s of[-1,1])H.push(limb([s*.1,.07,0],[s*.27,.01,.01],.045,.03,SKIN,{k:.02}));
head.add(M(clay.mesh(H,{cell:.012}),clay.skin));
const eye=Ph(0x140c08,{shininess:120,specular:0x999999});
for(const s of[-1,1]){prop(head,Sph(.036,10,8),B(0xfff8ee),s*.072,.045,.135);prop(head,Sph(.024,10,8),eye,s*.076,.043,.162);prop(head,Sph(.008,6,5),B(0xffffff),s*.07,.055,.184);
prop(head,Sph(.014,6,5),L(0xd89088),s*.028,-.035,.278)}
head.position.set(0,.8,.38);body.add(head);
prop(tail,Sph(.085,10,8),L(WOOL),0,-.05,-.04).scale.set(.8,1.3,.8);tail.position.set(0,.6,-.35);body.add(tail)}
const legGeo=new T.CylinderGeometry(.05,.038,.34,8).translate(0,-.17,0),legM=L(SKIN);
const legs=[[-.13,.18],[.13,.18],[-.13,-.22],[.13,-.22]].map(([x,z])=>{const g=new T.Group();g.position.set(x,.37,z);prop(g,legGeo,legM,0,0,0);body.add(g);return g});
lamb.add(body);lamb.scale.setScalar(1.15);shad(lamb);lamb.visible=false;scene.add(lamb);
const mud=new T.Group(),mudM=L(0x6a5038);
prop(mud,new T.CircleGeometry(.62,20).rotateX(-Math.PI/2),mudM,0,.085,0).scale.set(1,1,.85);
for(let i=0;i<8;i++){const a=i*.8;const m=prop(mud,Sph(.13,8,6),mudM,Math.cos(a)*.42,.08,Math.sin(a)*.36);m.scale.set(1.2,.55,1)}
mud.visible=false;scene.add(mud);MOVERS.push({g:lamb,r:.4});

let at=PLACES[0],run=null,pulling=-1,cry=1;
const stuckToday=()=>season==='spring'&&S.wx!=='rain'&&mode!=='title'&&q4().lambFreed!==S.day&&(!q4().lambMet||q4().lambMet===S.day||luck(S.day,2)<.4);
/* a wobbly little "maaa" */
const bleat=()=>{for(let i=0;i<6;i++)tweet(i*.065,i%2?620:700,i%2?680:610,.085,i<5?.05:.025,'sawtooth')};
const call=()=>{bleat();cry=0;sayAt('Baa!',lamb.position.x,lamb.position.y+1.5,lamb.position.z)};
let baaing=1;

const free=spot({x:0,z:0,r:2.1,label:'Free',on:()=>area==='top'&&lamb.visible&&!run&&pulling<0,act:()=>{
mode='busy';tgt=null;pl.vx=pl.vz=0;/* stand a little along the bank, on the far side from the camera, so the lamb can be seen coming out */
const[gx,gz]=[1,-1].map(k=>[at.x+at.sx*.55-at.sz*k,at.z+at.sz*.55+at.sx*k]).sort((a,b)=>Math.hypot(b[0]-cam.position.x,b[1]-cam.position.z)-Math.hypot(a[0]-cam.position.x,a[1]-cam.position.z))[0];pl.x=gx;pl.z=gz;pl.y=groundAt(pl.x,pl.z,0);pl.ang=Math.atan2(at.x-pl.x,at.z-pl.z);pl.pose='dig';pulling=0;sfx.dig();call();
after(.6,()=>sfx.dig());
after(1.3,()=>{pl.pose='';mode='play';pulling=-1;q4().lambFreed=S.day;save(true);sfx.pop();burst(at.x,.5,at.z,[0x8a6a48,0x9ad8ff,0x6a5038],24,{spd:2.5,up:4,life:.9});
run={t:0,x:at.x,z:at.z,dx:at.sx,dz:at.sz};sfx.ok();hint(pickOne(['Pop! Out comes the lamb, and off it skips.','Squelch! Free at last. Baa to you too.','Out it comes, muddy socks and all. Off it goes!']),4)})}});

perFrame.push(dt=>{
if(season!=='spring')run=null;
if(run){/* a hop out of the mud onto the grass, a shake, then away, round anything solid */
const r=run;r.t+=dt;let y=0,moving=r.t>1.1;
if(r.t<.45){const k=r.t/.45;r.x=at.x+at.sx*1.5*k;r.z=at.z+at.sz*1.5*k;y=Math.sin(k*Math.PI)*.8-(1-k)*.2}
else if(!moving){body.rotation.z=Math.sin(r.t*40)*.14*Math.max(0,1-r.t);if(r.t-dt<.6&&r.t>=.6)call()}
else{body.rotation.z=0;const sp=Math.min(5.5,(r.t-1.1)*9);let x=r.x+r.dx*sp*dt,z=r.z+r.dz*sp*dt;
for(const c of cols){if(c.off)continue;const d=Math.hypot(x-c.x,z-c.z),min=c.r+.35;if(d<min&&d>.01){x=c.x+(x-c.x)/d*min;z=c.z+(z-c.z)/d*min}}
/* turns along the beach rather than running into the sea */
if(shoreD(x,z)>-1){const a=Math.atan2(-z,-x);r.dx=Math.cos(a);r.dz=Math.sin(a)}else{r.x=x;r.z=z}
y=Math.abs(Math.sin(r.t*11))*.22}
lamb.position.set(r.x,groundAt(r.x,r.z,0)+y,r.z);lamb.rotation.y=Math.atan2(r.dx,r.dz);
legs.forEach((l,i)=>l.rotation.x=moving?Math.sin(r.t*22+(i<2?0:Math.PI))*.8:0);head.rotation.x=0;tail.rotation.z=Math.sin(now*20)*.5;
lamb.scale.setScalar(1.15*clamp((5-r.t)*2,0,1));lamb.visible=area==='top'&&r.t<5;mud.visible=false;if(r.t>=5)run=null;return}
const there=stuckToday();
lamb.visible=mud.visible=there&&area==='top';
if(!there)return;
at=PLACES[luck(S.day,9)*PLACES.length|0];free.x=at.x+at.sx*.5;free.z=at.z+at.sz*.5;
const gy=groundAt(at.x,at.z,0),struggle=pulling>=0?(pulling+=dt,1):Math.max(0,Math.sin(now*1.3)-.55)*2;
mud.position.set(at.x,gy,at.z);lamb.scale.setScalar(1.15);
/* sunk to the knees, facing the bank and whoever might come along it */
lamb.position.set(at.x,gy-.24+(pulling>=0?Math.min(.18,pulling*.14):struggle*Math.abs(Math.sin(now*14))*.05),at.z);
lamb.rotation.y=Math.atan2(at.sx,at.sz)+.7;body.rotation.z=Math.sin(now*14)*.09*struggle;legs.forEach(l=>l.rotation.x=0);tail.rotation.z=Math.sin(now*9)*.25;
cry+=dt;head.rotation.x=cry<.6?-.5:Math.sin(now*.9)*.08;
const near=Math.hypot(pl.x-at.x,pl.z-at.z);
if(mode==='play'){baaing-=dt;if(baaing<=0){baaing=isNight()?rand(7,11):rand(3.5,6);if(near<16)call()}
if(near<6&&!q4().lambMet){q4().lambMet=S.day;save();hint('Listen! Somebody small is stuck at the edge of the stream.',5)}}});}
