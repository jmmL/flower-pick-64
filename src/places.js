/* ===== heather moor, rock pools and stepping stones ===== */
const rockPools=[],inRockPool=(x,z)=>rockPools.some(p=>Math.hypot(p.x-x,p.z-z)<p.r);
{const rough=new T.DodecahedronGeometry(1,0),grey=[0x8f8b80,0xa29d8e,0x7b776e].map(c=>L(c));
/* the moor: open ground turned brown and mauve, with low clumps and a few boulders. Soft colours: flowers stay brightest */
{const soft=ctex(128,128,g=>{const h=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};for(let i=0;i<150;i++){const a=h(i)*6.3,d=Math.sqrt(h(i+.3))*50,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,r=4+h(i+.6)*9,c=['150,116,96','138,100,124','122,128,84'][i%3],gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${c},.55)`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}});
const patch=su(M(new T.PlaneGeometry(22,22,12,12).rotateX(-Math.PI/2),L(0xffffff,{map:soft,transparent:true,depthWrite:false})));patch.position.set(MOOR.x,.04,MOOR.z);patch.material.polygonOffset=true;patch.material.polygonOffsetFactor=-2;patch.renderOrder=1;patch.receiveShadow=true;scene.add(patch);
/* heather bushes: low rounded mounds sitting on the ground, covered in little bells of bloom */
const bushes=new T.Group(),leaf=[0x748054,0x86687c,0x687a50].map(c=>L(c,{vertexColors:true})),bloom=[0xb884b0,0xa678ac,0xc894b4].map(c=>L(c)),
mound=crown([[0,0,0,.62],[.44,-.08,.14,.4],[-.4,-.1,.18,.42],[-.04,-.08,-.44,.4]]),sprig=Sph(.062,5,4).scale(1,1.7,1);
const off=(x,z,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(x-ax-dx*t,z-az-dz*t)},placed=[];
for(let i=0;i<600&&placed.length<26;i++){const a=rnd()*6.3,d=Math.sqrt(rnd())*MOOR.r,x=MOOR.x+Math.cos(a)*d,z=MOOR.z+Math.sin(a)*d,s=.75+rnd()*.55;
/* clear of the path, the burrow, Far Rock, the heather you can pick, and each other */
if(shoreD(x,z)>-1.8||Math.hypot(x-ROCK.x,z-ROCK.z)<3.2||off(x,z,20,22,29,23)<1.7||off(x,z,29,23,36,25)<1.7||Math.hypot(x-33,z-22)<2||Math.hypot(x-MOOR.x,z-MOOR.z-1)<2||HAB.some(h=>h.sp.id==='heather'&&Math.hypot(h.x-x,h.z-z)<1.6)||placed.some(p=>Math.hypot(p.x-x,p.z-z)<(p.s+s)*.95+.3))continue;
placed.push({x,z,s});const g=new T.Group(),b=prop(g,mound,leaf[rnd()*3|0],0,.3,0),m=bloom[rnd()*3|0];b.scale.set(1.08,.72,1.08);
for(let k=0;k<54;k++){const u=k*2.4+rnd()*.5,v=Math.sqrt((k+.5)/54)*.82,c=prop(g,sprig,m,Math.cos(u)*v,.3+Math.sqrt(Math.max(0,.67*.67-v*v*.62))*.66-.02,Math.sin(u)*v);c.rotation.set(Math.sin(u)*v*.5,0,-Math.cos(u)*v*.5);c.scale.y=.7+rnd()*.6}
g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=rnd()*6;shad(g);bushes.add(g);cols.push({x,z,r:.55*s})}
scene.add(bushes);weld(bushes);
{const before=clearOf;clearOf=(x,z,pad)=>!placed.some(b=>Math.hypot(b.x-x,b.z-z)<b.s*.95+.35)&&before(x,z,pad)}/* a bush spreads wider than the part you bump into */
[[-4,-5,.9],[5,-3,.6],[-6,4,.7],[1,6,1.1]].forEach(([dx,dz,s])=>{const{x,z}=roomAt(MOOR.x+dx,MOOR.z+dz,s+.35,[...cols,...HAB.filter(h=>h.sp.id==='heather').map(h=>({x:h.x,z:h.z,r:.3}))]),m=prop(scene,rough,grey[rnd()*3|0],x,s*.35,z);m.scale.set(s,s*.65,s*.85);m.rotation.set(rnd(),rnd()*6,rnd()*.4);shad(m,true);ao(scene,x,z,s*1.4,s*1.3,.4);cols.push({x,z,r:s*.8})})}
/* rock pools along the shore beyond Oak Wood: splash in them, and sea thrift grows between */
{const rocks=new T.Group(),water=Ph(0x5fb8bc,{shininess:120,specular:0xbbddee,transparent:true,opacity:.85}),deep=L(0x3f7f8c);
[[256,3.3,1.4],[263,3.7,1.1],[271,3.4,1.6],[279,3.7,1.2],[286,3.3,1.4]].forEach(([deg,out,r])=>{const p=shoreAt(deg,out),y=-.9;
prop(scene,new T.CircleGeometry(r*.6,18).rotateX(-Math.PI/2),deep,p.x,y+.03,p.z);const w=prop(scene,new T.CircleGeometry(r,24).rotateX(-Math.PI/2),water,p.x,y+.06,p.z);w.receiveShadow=true;
for(let i=0,n=Math.round(r*9);i<n;i++){const a=i/n*6.3+rnd()*.3,s=.2+rnd()*.22,m=prop(rocks,rough,grey[rnd()*3|0],p.x+Math.cos(a)*(r+.1),y+s*.3,p.z+Math.sin(a)*(r+.1));m.scale.set(s*1.3,s*.8,s);m.rotation.set(rnd(),rnd()*6,rnd())}
/* a starfish on the floor of each */
const st=new T.Group(),sm=L(0xd98a62);for(let k=0;k<5;k++){const arm=prop(st,new T.ConeGeometry(.07,.32,5).rotateZ(-Math.PI/2).translate(.16,0,0),sm,0,0,0);arm.rotation.y=k*1.257}st.position.set(p.x+r*.3,y+.09,p.z-r*.2);scene.add(st);weld(st);
rockPools.push({x:p.x,z:p.z,r})});
shad(rocks,true);scene.add(rocks);weld(rocks);
[260,267.5,275,282.5].forEach(d=>{const p=shoreAt(d,4.1);hab('thrift',p.x,p.z,null,.6)});
let t=0;perFrame.push(dt=>{t-=dt;if(t>0||area!=='top'||!pl.gr||Math.hypot(pl.vx,pl.vz)<2)return;if(inRockPool(pl.x,pl.z)){t=.22;burst(pl.x,pl.y+.15,pl.z,0x9ad8ff,6,{spd:1.6,up:2.6,life:.5,sz:.6})}})}
/* stepping stones where you cross the stream: a spring flood covers them */
{const curve=new T.CatmullRomCurve3(STREAM.map(([x,z])=>new T.Vector3(x,0,z)),false,'catmullrom',.5),flat=new T.CylinderGeometry(.42,.48,.3,9),g=new T.Group();
const path=new T.CatmullRomCurve3([[-19,2],[-8,9],[2,17],[10,21]].map(([x,z])=>new T.Vector3(x,0,z)));let cross=.3,best=1e9;
for(let i=0;i<=80;i++){const p=curve.getPointAt(i/80);for(let j=0;j<=80;j++){const d=p.distanceTo(path.getPointAt(j/80));if(d<best){best=d;cross=i/80}}}
for(const u of[cross,.8]){const p=curve.getPointAt(u),t=curve.getTangentAt(u);for(let k=-2;k<=2;k++){const x=p.x+t.z*k*.9+(rnd()-.5)*.2,z=p.z-t.x*k*.9+(rnd()-.5)*.2,m=prop(g,flat,grey[(k+2)%3],x,groundAt(x,z,0)+.04,z);m.rotation.y=rnd()*6;m.scale.set(1,1,.85+rnd()*.3);m.receiveShadow=true}}
scene.add(g);weld(g)}}
