/* ===== heather moor, rock pools and stepping stones ===== */
{const rough=new T.DodecahedronGeometry(1,0),grey=[0x8f8b80,0xa29d8e,0x7b776e].map(c=>L(c));
/* the moor: open ground turned brown and mauve, with low clumps and a few boulders. Soft colours: flowers stay brightest */
{const soft=ctex(128,128,g=>{const h=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};for(let i=0;i<150;i++){const a=h(i)*6.3,d=Math.sqrt(h(i+.3))*50,x=64+Math.cos(a)*d,y=64+Math.sin(a)*d,r=4+h(i+.6)*9,c=['150,116,96','138,100,124','122,128,84'][i%3],gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${c},.55)`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}});
const patch=su(M(new T.PlaneGeometry(22,22,12,12).rotateX(-Math.PI/2),L(0xffffff,{map:soft,transparent:true,depthWrite:false})));patch.position.set(MOOR.x,.015,MOOR.z);patch.receiveShadow=true;scene.add(patch);
const tufts=new T.Group(),mats=[0x8c6478,0x7d5a6e,0x8a7358,0x66703f].map(c=>L(c)),cone=new T.ConeGeometry(.07,.34,4).translate(0,.17,0);
for(let i=0;i<110;i++){const a=rnd()*6.3,d=Math.sqrt(rnd())*MOOR.r,x=MOOR.x+Math.cos(a)*d,z=MOOR.z+Math.sin(a)*d;if(shoreD(x,z)>-1||Math.hypot(x-ROCK.x,z-ROCK.z)<2.5)continue;const m=mats[rnd()*4|0];for(let k=0;k<4;k++){const c=prop(tufts,cone,m,x+(rnd()-.5)*.5,0,z+(rnd()-.5)*.5);c.rotation.set((rnd()-.5)*.8,0,(rnd()-.5)*.8-.2);c.scale.setScalar(.6+rnd()*.7)}}
scene.add(tufts);weld(tufts);
[[-4,-5,.9],[5,-3,.6],[-6,4,.7],[1,6,1.1]].forEach(([dx,dz,s])=>{const x=MOOR.x+dx,z=MOOR.z+dz,m=prop(scene,rough,grey[rnd()*3|0],x,s*.35,z);m.scale.set(s,s*.65,s*.85);m.rotation.set(rnd(),rnd()*6,rnd()*.4);shad(m,true);ao(scene,x,z,s*1.4,s*1.3,.4);cols.push({x,z,r:s*.8})})}
/* rock pools along the shore beyond Oak Wood: splash in them, and sea thrift grows between */
{const rocks=new T.Group(),water=Ph(0x5fb8bc,{shininess:120,specular:0xbbddee,transparent:true,opacity:.85}),deep=L(0x3f7f8c);
const pools=[[256,3.3,1.4],[263,3.7,1.1],[271,3.4,1.6],[279,3.7,1.2],[286,3.3,1.4]].map(([deg,out,r])=>{const p=shoreAt(deg,out),y=-.9;
prop(scene,new T.CircleGeometry(r*.6,18).rotateX(-Math.PI/2),deep,p.x,y+.03,p.z);const w=prop(scene,new T.CircleGeometry(r,24).rotateX(-Math.PI/2),water,p.x,y+.06,p.z);w.receiveShadow=true;
for(let i=0,n=Math.round(r*9);i<n;i++){const a=i/n*6.3+rnd()*.3,s=.2+rnd()*.22,m=prop(rocks,rough,grey[rnd()*3|0],p.x+Math.cos(a)*(r+.1),y+s*.3,p.z+Math.sin(a)*(r+.1));m.scale.set(s*1.3,s*.8,s);m.rotation.set(rnd(),rnd()*6,rnd())}
/* a starfish on the floor of each */
const st=new T.Group(),sm=L(0xd98a62);for(let k=0;k<5;k++){const arm=prop(st,new T.ConeGeometry(.07,.32,5).rotateZ(-Math.PI/2).translate(.16,0,0),sm,0,0,0);arm.rotation.y=k*1.257}st.position.set(p.x+r*.3,y+.09,p.z-r*.2);scene.add(st);weld(st);
return{x:p.x,z:p.z,r}});
shad(rocks,true);scene.add(rocks);weld(rocks);
[260,267.5,275,282.5].forEach(d=>{const p=shoreAt(d,4.1);hab('thrift',p.x,p.z,null,.6)});
let t=0;perFrame.push(dt=>{t-=dt;if(t>0||area!=='top'||!pl.gr||Math.hypot(pl.vx,pl.vz)<2)return;if(pools.some(p=>Math.hypot(p.x-pl.x,p.z-pl.z)<p.r)){t=.22;burst(pl.x,pl.y+.15,pl.z,0x9ad8ff,6,{spd:1.6,up:2.6,life:.5,sz:.6});sfx.step()}})}
/* stepping stones where you cross the stream: a spring flood covers them */
{const curve=new T.CatmullRomCurve3(STREAM.map(([x,z])=>new T.Vector3(x,0,z)),false,'catmullrom',.5),flat=new T.CylinderGeometry(.42,.48,.3,9),g=new T.Group();
const path=new T.CatmullRomCurve3([[-19,2],[-8,9],[2,17],[10,21]].map(([x,z])=>new T.Vector3(x,0,z)));let cross=.3,best=1e9;
for(let i=0;i<=80;i++){const p=curve.getPointAt(i/80);for(let j=0;j<=80;j++){const d=p.distanceTo(path.getPointAt(j/80));if(d<best){best=d;cross=i/80}}}
for(const u of[cross,.8]){const p=curve.getPointAt(u),t=curve.getTangentAt(u);for(let k=-2;k<=2;k++){const x=p.x+t.z*k*.9+(rnd()-.5)*.2,z=p.z-t.x*k*.9+(rnd()-.5)*.2,m=prop(g,flat,grey[(k+2)%3],x,groundAt(x,z,0)+.04,z);m.rotation.y=rnd()*6;m.scale.set(1,1,.85+rnd()*.3);m.receiveShadow=true}}
scene.add(g);weld(g)}}
