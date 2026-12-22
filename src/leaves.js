/* ===== autumn leaves: every broad-leaved crown turns to mixed browns, thins out and sheds ===== */
{const PAL=[0x3f2a18,0x533420,0x673b22,0x6f4a28,0x825c34,0x8e7044,0x9e865a].map(c=>new T.Color(c));
const hsh=n=>{const h=Math.sin(n*12.9898+4.137)*43758.5453;return h-Math.floor(h)},pal=i=>PAL[clamp(i,0,PAL.length-1)];
/* an autumn copy of a crown: the solid green gives way to separate brown leaves, with gaps where some have gone.
   `base` sets the tree's own leaning towards dark or pale. */
function turned(geo,base,seed){const P=geo.attributes.position,C=geo.attributes.color,I=geo.index,n=I?I.count:P.count,pos=[],nor=[],col=[];
geo.computeBoundingBox();const{min,max}=geo.boundingBox,centre=min.clone().add(max).multiplyScalar(.5),at=k=>I?I.getX(k):k;
for(let f=0;f<n;f+=3){const v=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(P,at(f+j))),mid=v[0].clone().add(v[1]).add(v[2]).divideScalar(3),low=1-(mid.y-min.y)/(max.y-min.y||1),
h=hsh(f+seed*31);if(h<.14+low*low*.35)continue;
const out=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])).normalize(),size=mid.distanceTo(v[0])*(1.15+hsh(f+4)*.5),
a=new T.Vector3(hsh(f+1)-.5,hsh(f+2)-.5,hsh(f+3)-.5).cross(out).normalize().multiplyScalar(size),b=a.clone().cross(out).multiplyScalar(.7),
tip=out.clone().multiplyScalar((hsh(f+6)-.35)*size),at0=mid.clone().addScaledVector(out,(hsh(f+5)-.45)*.16),
/* broad patches of one brown, with the odd leaf of another */
cell=Math.floor(mid.x*1.3)*7+Math.floor(mid.y*1.3)*57+Math.floor(mid.z*1.3)*113,c=pal(base+Math.round((hsh(cell+seed)-.5)*3.4+(hsh(f+9+seed)-.5)*1.8)),
k=(.45+C.getX(at(f))*.7)*(1.05+hsh(f+8)*.2),a1=at0.clone().add(a).add(tip),a2=at0.clone().sub(a),b1=at0.clone().add(b),b2=at0.clone().sub(b),light=mid.clone().sub(centre).normalize().add(out).normalize();
for(const p of[a1,a2,b1,a1,b2,a2]){pos.push(p.x,p.y,p.z);nor.push(light.x,light.y,light.z);col.push(c.r*k,c.g*k,c.b*k)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));return g}

const crowns=[];
/* own = a material only this mesh uses; tint = the material whose colour it follows outside autumn */
const add=(m,base,tint)=>{if(crowns.some(c=>c.m===m))return;if(!m.userData.src&&leafM.includes(m.material)){tint=m.material;m.material=m.material.clone()}
crowns.push({m,tint,soft:pal(base),green:m.geometry,brown:turned(m.geometry,base,crowns.length*17)})};
const coloured=c=>c.isMesh&&c.geometry.attributes.color;
const broad=TREES.filter(t=>!t.g.children.some(c=>(c.userData.src||c.material)===cedM));
broad.forEach((t,i)=>t.g.children.filter(coloured).forEach(m=>add(m,1+(i*3)%5,leafM.includes(m.userData.src)?m.userData.src:null)));
const rest=[];scene.traverse(m=>{if(coloured(m)&&leafM.includes(m.userData.src||m.material))rest.push(m)});
rest.forEach((m,i)=>add(m,1+(i*2)%5,m.userData.src||null));
(OAK.leaves||[]).forEach((m,i)=>add(m,1+(i*3)%5,null));
/* boughs show through the gaps */
const boughs=[];
broad.forEach((t,n)=>{const bg=new T.Group();t.g.add(bg);for(let i=0;i<4;i++){const a=i*1.57+n,end=new T.Vector3(Math.cos(a)*.95,2.55+(i%2)*.5,Math.sin(a)*.95),from=new T.Vector3(0,1.45,0),d=end.clone().sub(from),
m=M(new T.CylinderGeometry(.03,.11,d.length(),6),trunkM.clone());m.userData.src=trunkM;m.position.copy(from).add(end).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());m.castShadow=true;bg.add(m)}weld(bg);boughs.push(bg)});

/* --- a few leaves coming down; each shrinks away as it lands, so none pile up over the flowers --- */
const N=70,shape=new T.BufferGeometry();shape.setAttribute('position',new T.Float32BufferAttribute([0,0,-.1,.06,0,0,0,0,.1,0,0,-.1,0,0,.1,-.06,0,0],3));shape.computeVertexNormals();
const fall=new T.InstancedMesh(shape,L(0xffffff,{side:T.DoubleSide}),N);fall.frustumCulled=false;fall.visible=false;fall.userData.litter=true;scene.add(fall);
const o=new T.Object3D(),sources=broad.map(t=>({x:t.x,z:t.z,r:1.7*t.s,lo:1.9*t.s,hi:3.6*t.s,w:1})).concat({x:OAK.x,z:OAK.z,r:5.4,lo:4.5,hi:9,w:4});
const leaves=Array.from({length:N},(_,i)=>({y:-1,size:0,o:i*2.4}));
leaves.forEach((l,i)=>fall.setColorAt(i,PAL[1+i%6]));
/* only the trees near enough to be seen drop any */
function drop(l,anyHeight){const near=sources.filter(s=>Math.hypot(s.x-pl.x,s.z-pl.z)<19),total=near.reduce((a,s)=>a+s.w,0);if(!total){l.y=-1;l.size=1;return}
let k=Math.random()*total;const s=near.find(s=>(k-=s.w)<0)||near[0],a=rand(0,6.3),d=Math.sqrt(Math.random())*s.r;
l.x=s.x+Math.cos(a)*d;l.z=s.z+Math.sin(a)*d;l.y=anyHeight?rand(0,s.hi):rand(s.lo,s.hi);l.v=rand(.45,.9);l.size=1}
onSeason.push(s=>{const au=s==='autumn';
crowns.forEach(c=>{const m=c.m,a=m.material;m.geometry=au?c.brown:c.green;a.side=au?T.DoubleSide:T.FrontSide;a.needsUpdate=true;if(au)a.color.setHex(0xffffff);else if(c.tint)a.color.copy(c.tint.color)});
boughs.forEach(m=>m.visible=au);fall.visible=au;if(au)leaves.forEach(l=>drop(l,true))});
perFrame.push(dt=>{fall.visible=season==='autumn'&&area==='top';if(!fall.visible)return;
/* hundreds of see-through leaves stack up into a smudge covered in ink lines, so a crown that has stepped
   out of the way goes back to its plain solid shape, in brown, and fades as softly as it does in summer */
crowns.forEach(c=>{const m=c.m,a=m.material,far=a.opacity<.6,g=far?c.green:c.brown;if(m.geometry===g)return;
m.geometry=g;a.side=far?T.FrontSide:T.DoubleSide;if(far)a.color.copy(c.soft);else a.color.setHex(0xffffff);a.needsUpdate=true});
leaves.forEach((l,i)=>{const ground=l.y<0?-9:groundAt(l.x,l.z,0)+.07;
const air=l.y>ground+.01;
if(air){l.y=Math.max(ground,l.y-l.v*dt);l.x+=(Math.sin(now*1.7+l.o)*.6+.25)*dt;l.z+=Math.cos(now*1.3+l.o*2)*.5*dt}else if((l.size-=dt*1.4)<=0)drop(l);
o.position.set(l.x||0,l.y,l.z||0);o.rotation.set(air?Math.sin(now*3+l.o)*1.1:0,l.o+(air?now*1.5:0),air?Math.cos(now*2.3+l.o)*1.1:0);o.scale.setScalar(Math.max(0,l.size));o.updateMatrix();fall.setMatrixAt(i,o.matrix)});
fall.instanceMatrix.needsUpdate=true})}
