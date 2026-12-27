/* ===== small touches: rings on the water, flowers that bow, cloud shadows, winter breath and the round wipe ===== */

/* --- rings on water: when you wade, where the rain lands, and behind the duck. One instanced mesh. --- */
const RINGS={n:40};
const rings=(()=>{const geo=new T.RingGeometry(.8,1,20).rotateX(-Math.PI/2),age=new T.InstancedBufferAttribute(new Float32Array(RINGS.n*3),3),uT={value:0};geo.setAttribute('age',age);
const mat=B(0xf2fbff,{transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6});
mat.onBeforeCompile=s=>{s.uniforms.uT=uT;s.vertexShader='attribute vec3 age;uniform float uT;varying float vA;\n'+s.vertexShader.replace('#include <begin_vertex>',
 '#include <begin_vertex>\nfloat k=(uT-age.x)/max(age.y,.001);vA=age.z*(1.-k)*step(0.,k)*step(k,1.);transformed*=.25+.75*sqrt(clamp(k,0.,1.));');
 s.fragmentShader='varying float vA;\n'+s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );','vec4 diffuseColor = vec4( diffuse, vA );')};
const m=new T.InstancedMesh(geo,mat,RINGS.n);m.frustumCulled=false;m.renderOrder=8;m.visible=false;scene.add(m);return{m,age,uT,next:0,until:0}})();
const ringO=new T.Object3D();
function ripple(x,y,z,r,life=1,a=.75){const i=rings.next;rings.next=(i+1)%RINGS.n;ringO.position.set(x,y,z);ringO.scale.setScalar(r);ringO.updateMatrix();rings.m.setMatrixAt(i,ringO.matrix);
rings.age.setXYZ(i,now,life,a);rings.m.instanceMatrix.needsUpdate=rings.age.needsUpdate=true;rings.until=now+life;rings.m.visible=true}
{let wade=0,drop=0,wake=0,dx0=duck.x,dz0=duck.z;
perFrame.push(dt=>{rings.uT.value=now;if(rings.m.visible&&(now>rings.until||area!=='top'))rings.m.visible=false;
const moved=Math.hypot(duck.x-dx0,duck.z-dz0)/Math.max(dt,.001);dx0=duck.x;dz0=duck.z;
if(area!=='top')return;
const open=season!=='winter'/* frozen over */;
wade-=dt;if(open&&wade<=0&&pl.gr&&mode!=='title'){const sp=Math.hypot(pl.vx,pl.vz),y=groundAt(pl.x,pl.z,0)+.07;
 if(streamDist(pl.x,pl.z)<1.15&&pl.y-y<.2||inRockPool(pl.x,pl.z)){wade=sp>1?.2:.9;ripple(pl.x,inRockPool(pl.x,pl.z)?-.82:y,pl.z,sp>1?1:.75,1.1)}}
wake-=dt;if(open&&wake<=0&&moved>.25&&duckG.visible&&Math.hypot(duck.x-POND.x,duck.z-POND.z)<POND.r-.3){wake=.32;ripple(duck.x-Math.sin(duck.ang)*.45,.07,duck.z-Math.cos(duck.ang)*.45,.8,1.3,.6)}
if(open&&WX.rain>.2){drop-=dt*WX.rain;while(drop<=0){drop+=.07;
 if(Math.random()<.45){const a=rand(0,6.3),r=Math.sqrt(Math.random())*(POND.r-.4),x=POND.x+Math.cos(a)*r,z=POND.z+Math.sin(a)*r;if(Math.hypot(x-pl.x,z-pl.z)<22)ripple(x,.07,z,rand(.18,.34),.6,.7)}
 else{const i=Math.random()*(STREAM.length-1)|0,t=Math.random(),x=lerp(STREAM[i][0],STREAM[i+1][0],t)+rand(-.6,.6),z=lerp(STREAM[i][1],STREAM[i+1][1],t)+rand(-.6,.6);if(Math.hypot(x-pl.x,z-pl.z)<18)ripple(x,groundAt(x,z,0)+.07,z,rand(.15,.3),.6,.7)}}}})}

/* --- flowers lean away as you brush past, then spring back; the grass does the same in its shader. They give way
   to anybody else walking or hopping by as well, rather than being walked through --- */
{const axis=new T.Vector3(),yaw=new T.Quaternion(),UP=new T.Vector3(0,1,0),by=[];
/* [where, reach]: an empty list off the top of the island. The list and its rows are used again each frame */
const others=()=>{let n=0;const add=(g,r)=>{if(!g.visible)return;const p=g.position;if(Math.abs(p.x-pl.x)>24||Math.abs(p.z-pl.z)>24)return;
  const o=by[n]||(by[n]={});o.p=p;o.r=r;n++};
 if(area==='top'&&mode!=='title'){for(const k of[MAG,PART,GUS])if(k.g!==HERO.g)add(k.g,1.35);
  for(const b of buns)add(b.g,1.15);for(const a of SQUIRRELS)add(a.g,1);for(const a of GUESTS)add(a.g,1);add(duckG,1.1)}
 by.length=n};
perFrame.push(dt=>{const here=area==='top'&&mode!=='title'&&HERO.g.visible&&pl.y-groundAt(pl.x,pl.z,0)<.6;
heroU.value.set(pl.x,pl.z,here?1:0);others();
for(const f of flowers){if(f.st==='held')continue;const dx=f.x-pl.x,dz=f.z-pl.z,d=dx*dx+dz*dz;
 let near=area!=='reef'&&mode!=='title'&&d<2.1&&Math.abs(pl.y-f.y)<1?1-Math.sqrt(d)/1.45:0,lx=0,lz=0;
 if(near&&d>.01){lx=dx/Math.sqrt(d);lz=dz/Math.sqrt(d)}
 for(const o of by){const ox=f.x-o.p.x,oz=f.z-o.p.z;if(Math.abs(ox)>o.r||Math.abs(oz)>o.r||Math.abs(o.p.y-f.y)>1)continue;
  const od=Math.hypot(ox,oz),k=1-od/o.r;if(k>near&&od>.1){near=k;lx=ox/od;lz=oz/od}}
 if(!near&&!f.lean)continue;
 /* a damped spring, so it wobbles once on the way back */
 f.leanV=(f.leanV||0)+((near*.75-(f.lean||0))*90-(f.leanV||0)*9)*dt;f.lean=(f.lean||0)+f.leanV*dt;
 if(lx||lz){f.lx=lx;f.lz=lz}
 if(!near&&Math.abs(f.lean)<.004&&Math.abs(f.leanV)<.02)f.lean=f.leanV=0;
 if(f.yaw===undefined)f.yaw=f.g.rotation.y;
 f.g.quaternion.setFromAxisAngle(axis.set(f.lz||0,0,-(f.lx||1)),f.lean).multiply(yaw.setFromAxisAngle(UP,f.yaw))}})}

/* --- cloud shadows: only on a clear, dry day, and faint --- */
{let k=0;perFrame.push(dt=>{const clear=area==='top'&&season!=='winter'&&(WX.type==='clear'||WX.type==='stars'||WX.type==='fullmoon')&&WX.rain<.05&&WX.fog<.1;
k+=((clear?1:0)-k)*Math.min(1,dt*.8);cloudU.value.set(now*1.5,now*.6,.2*k*(1-overcast())*clamp(1-nf*2,0,1))})}

/* --- breath you can see in winter --- */
{/* a little cloud of three rounds, tinged blue at the edge so it shows against snow and is not taken for a flake */
const breathT=ctex(64,64,g=>{for(const[x,y,r]of[[24,36,17],[40,26,19],[44,42,14]]){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.95)');q.addColorStop(.65,'rgba(226,236,250,.85)');q.addColorStop(1,'rgba(150,172,206,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}});
const puffs=Array.from({length:9},()=>{const s=new T.Sprite(new T.SpriteMaterial({map:breathT,transparent:true,opacity:0,depthWrite:false}));s.visible=false;scene.add(s);return{s,t:9}}),next=new Map(),ahead=new T.Vector3(),to=new T.Vector3();let n=0;
function breathe(A){const p=puffs[n=(n+1)%puffs.length],gus=A.kind==='gus',s=Math.sin(A.ang),c=Math.cos(A.ang),r=gus?.8:.62;
p.x=A.x+s*r;p.z=A.z+c*r;p.y=(A.y||0)+(gus?1.45:1.55*A.g.scale.y);p.vx=s*.55;p.vz=c*.55;p.t=0}
perFrame.push(dt=>{if(season==='winter'&&area==='top'&&mode!=='title')[HERO,...NPCS()].forEach((A,i)=>{if(!A.g.visible)return;let t=next.get(A);if(t===undefined)t=1+i;t-=dt;if(t<=0){breathe(A);t=rand(2.4,3.4)}next.set(A,t)});
cam.getWorldDirection(ahead);
for(const p of puffs){p.t+=dt;const k=p.t/1.2;p.s.visible=k<1&&area==='top';if(!p.s.visible)continue;
 p.x+=p.vx*dt*(1-k);p.z+=p.vz*dt*(1-k);p.y+=.25*dt;
 /* the island curves away from the camera, and sprites do not curve by themselves */
 const d=to.set(p.x,p.y,p.z).sub(cam.position).dot(ahead);p.s.position.set(p.x,p.y-BEND*d*d,p.z);p.s.scale.setScalar(.45+.55*k);p.s.material.opacity=.95*Math.min(1,k*6)*(1-k)}})}

/* --- the round wipe: the picture closes to a circle round you as you go into a burrow, and opens as you come out --- */
const wipe=document.createElement('div');wipe.id='wipe';wipe.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:9;display:none';document.body.appendChild(wipe);
let wiping=null;
function iris(open){return new Promise(done=>{if(wiping)wiping.done();wiping={open,t:0,done};wipe.style.display='block';drawWipe(open?0:1)})}
/* k is how far open: 0 shut, 1 the whole screen */
function drawWipe(k){const v=new T.Vector3(pl.x,Math.max(0,pl.y)+1,pl.z),mv=v.applyMatrix4(cam.matrixWorldInverse);mv.y-=BEND*mv.z*mv.z;v.applyMatrix4(cam.projectionMatrix);
const x=clamp((v.x+1)/2,.1,.9)*SW,y=clamp((1-v.y)/2,.1,.9)*SH,r=k*Math.hypot(Math.max(x,SW-x),Math.max(y,SH-y));
wipe.style.background=r<1?'#120a06':`radial-gradient(circle at ${x}px ${y}px,transparent ${r}px,#120a06 ${r+1.5}px)`}
perFrame.push(dt=>{const w=wiping;if(!w)return;w.t+=dt;const k=Math.min(1,w.t/.45),e=k*k*(3-2*k);drawWipe(w.open?e:1-e);
if(k>=1){wiping=null;if(w.open)wipe.style.display='none';w.done()}});
