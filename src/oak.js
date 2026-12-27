/* ===== the big old oak, where the squirrels hang out; the fairy ring sits in its shade ===== */
/* Its boughs and leaves clear away wherever they come between the camera and whoever is being watched. */
const OAK={x:0,z:12.8,r:1.25};
{const g=new T.Group();g.position.set(OAK.x,0,OAK.z);scene.add(g);
const hsh=i=>{const h=Math.sin(i*12.9898)*43758.5453;return h-Math.floor(h)},V=(x,y,z)=>new T.Vector3(x,y,z),UP=V(0,1,0),parts=[];
const barkBig=barkT.clone();barkBig.repeat.set(4,2);barkBig.needsUpdate=true;
/* a part is something that can fade by itself: spheres of radius r at cs (no cs: the trunk) */
const part=(cs,r,min)=>{const p={cs:cs&&cs.map(c=>c.clone().add(g.position)),r,min,o:1,ms:[],bark:null,snow:null};parts.push(p);return p};
const add=(p,geo,mat,parent=g)=>{const m=M(geo,mat);m.castShadow=m.receiveShadow=true;parent.add(m);p.ms.push(m);return m};
const barkOf=()=>L(0xffffff,{map:barkBig}),snowOf=()=>{const m=L(0xfbf8f2);recolours(m);return m};/* it fades with its bough, so it must stay its own */
/* trunk: fat, gnarled and flaring into roots */
const trunk=part(null,0,.35);
{const geo=new T.CylinderGeometry(.72,1.15,4,20,8),p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),a=Math.atan2(z,x),h=(y+2)/4,
f=1+Math.pow(1-h,4)*.45+.09*Math.sin(a*7+h*3)+.05*Math.sin(a*3-h*9)+Math.max(0,h-.8)*.9;p.setXYZ(i,x*f,y+2,z*f)}geo.computeVertexNormals();add(trunk,geo,barkOf())}
/* how far out the bark is, at angle a round the trunk (atan2(z,x)) and height y: the squirrels climb on it */
OAK.bark=(a,y)=>{const h=clamp(y/4,0,1),f=1+Math.pow(1-h,4)*.45+.09*Math.sin(a*7+h*3)+.05*Math.sin(a*3-h*9)+Math.max(0,h-.8)*.9;return(1.15-.43*h)*f};
[.5,1.3,2.1,-2.1,-1.25,-.45].forEach((a,i)=>{const len=1.5+hsh(i)*.6,m=add(trunk,new T.ConeGeometry(.34,len,8),barkOf());m.position.set(Math.cos(a)*(.95+len*.32),.12,Math.sin(a)*(.95+len*.32));m.quaternion.setFromUnitVectors(UP,V(Math.cos(a),-.16,Math.sin(a)).normalize())});
const limb=(p,a,b,r0,r1,snow)=>{const d=b.clone().sub(a),len=d.length(),mid=a.clone().add(b).multiplyScalar(.5);d.normalize();
const m=add(p,new T.CylinderGeometry(r1,r0,len,8),barkOf());m.position.copy(mid);m.quaternion.setFromUnitVectors(UP,d);
if(snow&&Math.abs(d.y)<.85){const s=add(p,new T.CylinderGeometry(r1*.8,r0*.8,len*.96,8),snowOf());s.position.copy(mid);s.position.y+=(r0+r1)*.3;s.quaternion.copy(m.quaternion);s.userData.snow=true}
/* rounded joint */
const k=add(p,Sph(r1*1.02,8,6),barkOf());k.position.copy(b)};
/* the leaves: clumps [x,y,z,radius] */
const CLUMPS=[[0,9.5,0,2.2],[-2.6,8.4,-1.4,2],[2.4,8.6,-1.8,2.1],[-2.3,8,2.2,2],[2.6,7.9,2,2.1],[0,8.2,-3.3,1.9],[0,8,3.4,1.9],[3.7,6.7,0,1.8],[-3.6,6.8,.5,1.7],[-3.1,6,-2.7,1.6],[2.9,6.2,-3,1.7],[-2.4,6,3.2,1.6],[2.8,5.8,3.1,1.7],[0,6.6,-4.3,1.4],[1,5.6,4.2,1.4],[-1,7.4,.3,1.8],[1.4,7,.2,1.8],[4.3,5.4,-1.4,1.25],[-4.1,5.4,-1.2,1.3],[-4,5.5,2,1.3]];
/* great boughs from the fork out into the clumps, each with side twigs that show when the oak is bare in winter */
const FORK=V(0,3.7,0);
[2,4,5,6,7,8,9,10,11,12].forEach((c,n)=>{const[x,y,z,r]=CLUMPS[c],end=V(x,y,z),elbow=FORK.clone().lerp(end,.5);elbow.y+=.5-hsh(n)*.3;
const p=part([FORK.clone().lerp(elbow,.25),elbow,elbow.clone().lerp(end,.5),end],.7,0);limb(p,FORK,elbow,.42,.24,true);limb(p,elbow,end,.24,.09,true);
for(let j=0;j<3;j++){const from=elbow.clone().lerp(end,.15+j*.32),a=Math.atan2(z,x)+(j%2?1:-1)*(.7+hsh(n*3+j)*.6),l=1.1+hsh(n*5+j)*.8,
to=from.clone().add(V(Math.cos(a)*l,.35+hsh(n+j*7)*.8,Math.sin(a)*l));limb(p,from,to,.1,.04,j===1);
limb(p,from.clone().lerp(to,.55),to.clone().add(V(Math.cos(a+1.1)*.55,.45,Math.sin(a+1.1)*.55)),.05,.02,false)}});
{const p=part([V(0,4.4,0),V(.3,6,.2),V(.1,8,.1)],1,0);limb(p,V(0,3.5,0),V(.3,6.4,.2),.62,.3,false);limb(p,V(.3,6.4,.2),V(0,9.6,0),.3,.08,true);
[[-1,7.4,.3],[1.4,7,.2],[-2.6,8.4,-1.4]].forEach(c=>limb(p,V(.3,6,.2),V(...c),.22,.06,true))}
const leafMs=[];
CLUMPS.forEach(([x,y,z,r],i)=>{const p=part([V(x,y,z)],r,0),mat=L(0x5f8a3c,{vertexColors:true}),m=add(p,crown([[0,0,0,r],[r*.55*Math.cos(i*2.4),r*.12,r*.55*Math.sin(i*2.4),r*.6],[r*.5*Math.cos(i*2.4+2.4),-r*.18,r*.5*Math.sin(i*2.4+2.4),r*.55]]),mat);
m.position.set(x,y,z);su(m);leafMs.push({mat,i});(OAK.leaves||(OAK.leaves=[])).push(m)});
/* fresh green in spring, deep green in summer, gold and russet in autumn, bare and snowy in winter */
const TINT={spring:[0x9cc455,0xaed068],summer:[0x5f8a3c,0x6c9844],autumn:[0xc8862c,0xa85c24],winter:[0x5f8a3c,0x6c9844]};
onSeason.push(s=>leafMs.forEach(({mat,i})=>mat.color.setHex(TINT[s][i%3?0:1])));
/* each bough fades as one thing, so its bark is one piece and the snow lying on it another */
parts.forEach(p=>{if(p.ms.every(m=>leafMs.some(l=>l.mat===m.material)))return;
p.ms=[false,true].flatMap(snow=>{const list=p.ms.filter(m=>!!m.userData.snow===snow);if(!list.length)return[];
const sub=new T.Group();g.add(sub);list.forEach(m=>{m.material=list[0].material;sub.add(m)});weld(sub);if(snow)wi(sub);return sub.children.slice()})});
/* A faded bough still casts its shadow, so the shadows need no parts: one shape casts the bark's and one the
   snow's, where every part drew its own. (It draws nothing itself. The leaves cast their own: leaves.js re-shapes them.) */
if(!LITE){const casts=[[],[]],v=V(0,0,0);g.updateMatrixWorld(true);const back=g.matrixWorld.clone().invert(),mat=back.clone();
parts.forEach(p=>p.ms.forEach(m=>{if(leafMs.some(l=>l.mat===m.material))return;casts[m.userData.snow?1:0].push(m);m.castShadow=false}));
casts.forEach((list,i)=>{const pos=[],idx=[];for(const m of list){const P=m.geometry.attributes.position,I=m.geometry.index,off=pos.length/3;mat.multiplyMatrices(back,m.matrixWorld);
 for(let k=0;k<P.count;k++){v.fromBufferAttribute(P,k).applyMatrix4(mat);pos.push(v.x,v.y,v.z)}for(let k=0;k<(I?I.count:P.count);k++)idx.push((I?I.getX(k):k)+off)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);
 const m=M(geo,B(0,{colorWrite:false,depthWrite:false}));m.castShadow=true;g.add(m);if(i)wi(m);
 /* called for the picture but not for the shadows */m.onBeforeRender=()=>geo.setDrawRange(0,0);m.onAfterRender=()=>geo.setDrawRange(0,Infinity)})}
ao(g,0,0,5.2,5.2,.3);ao(g,0,0,2.2,2.2,.45);cols.push({x:OAK.x,z:OAK.z,r:OAK.r});
/* --- keep the view clear --- */
const F=V(0,0,0),D=V(0,0,0),Q=V(0,0,0);
perFrame.push(dt=>{if(area!=='top')return;
const watching=mode!=='title'&&mode!=='credits'&&!camOv&&!talkCam;
if(watching)F.set(pl.x,pl.y+1,pl.z);else F.copy(look);
D.copy(F).sub(cam.position);const len2=D.lengthSq()||1;
for(const p of parts){let hide=false;
if(p.cs)hide=p.cs.some(c=>{const t=Q.copy(c).sub(cam.position).dot(D)/len2;/* only what is on the near side of the focus */
return t<1&&Q.copy(D).multiplyScalar(Math.max(0,t)).add(cam.position).distanceTo(c)<p.r+2.3});
else{const h=D.x*D.x+D.z*D.z||1,t=clamp(((OAK.x-cam.position.x)*D.x+(OAK.z-cam.position.z)*D.z)/h,0,1);
hide=t<.97&&Math.hypot(cam.position.x+D.x*t-OAK.x,cam.position.z+D.z*t-OAK.z)<2&&cam.position.y+D.y*t<5}
const tg=hide?p.min:1;if(p.o===tg)continue;p.o=Math.abs(p.o-tg)<.02?tg:lerp(p.o,tg,Math.min(1,dt*7));
for(const m of p.ms){const a=m.material;a.transparent=p.o<.99;a.opacity=p.o;a.depthWrite=p.o>=.99;a.colorWrite=p.o>.03}}})}
