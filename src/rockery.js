/* ===== the rockery on the hill, the rusty key under one of its rocks, and the chest it opens ===== */
{const rockGeo=(()=>{const g=new T.DodecahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.16*Math.sin(x*5+y*3)*Math.sin(z*4+1);p.setXYZ(i,x*f,y*f,z*f)}g.computeVertexNormals();return g})();
const greys=[0xffffff,0xd8d0c4,0xc8ccd0,0xe8dcc4].map(c=>L(c,{map:rockT})),moss=L(0x6f9a4c),mossSnow=L(0xfbf8f2),caps=[];
const at=(dx,dz)=>{const x=HILL.x+dx,z=HILL.z+dz;return{x,z,y:groundAt(x,z,0)}};
const boulder=(parent,x,y,z,s,i)=>{const m=prop(parent,rockGeo,greys[i%4],x,y,z);m.scale.set(s*1.1,s*.72,s);m.rotation.set(rnd()*.5-.25,rnd()*6,rnd()*.5-.25);shad(m,true);
const c=prop(parent,Sph(1,8,6),moss,x-s*.1,y+s*.55,z+s*.15);c.scale.set(s*.6,s*.2,s*.5);caps.push(c);return m};
const rocks=new T.Group();scene.add(rocks);
/* rocks on the slopes: the top stays clear for the flower there, and the golf line to the south stays open */
[[-1.9,1.5,.6],[-2.7,.9,.36],[-2.55,-1.75,.5],[-1.2,-1.6,.34],[1.5,-1.4,.6],[2.4,-.6,.38],[1.8,.4,.3],[1.3,1.9,.55],[.1,1.8,.38],[-.7,1.3,.28],[2.6,1.3,.42],[-3.2,-.9,.3],[.4,-1.6,.4]].forEach(([dx,dz,s],i)=>{const q=at(dx,dz);boulder(rocks,q.x,q.y+s*.28,q.z,s,i);if(s>=.45&&q.z>5)cols.push({x:q.x,z:q.z,r:s*.55})});
/* the rocks, and the moss on them, are drawn together */
{const moss_=new T.Group();scene.add(moss_);caps.forEach(c=>moss_.add(c));weld(rocks);recolours(moss,mossSnow);caps.splice(0,caps.length,...weld(moss_))}
/* little cushions of rock plants in the gaps */
const cushions=su(new T.Group());scene.add(cushions);
[[-2.3,1.3,0xf098b8],[-1.6,-1.1,0xfbf8f2],[1,-1.7,0xb088e0],[1.9,1.4,0xf2c94c],[-1.1,1.8,0xb088e0],[2,-1.1,0xf098b8],[-2.6,-.4,0xf2c94c]].forEach(([dx,dz,col])=>{const q=at(dx,dz),g=new T.Group();cushions.add(g);prop(g,Sph(.24,10,8),moss,0,.03,0).scale.y=.45;for(let k=0;k<9;k++){const a=k*2.4,r=.05+k*.02;prop(g,Sph(.045,6,4),L(col),Math.cos(a)*r,.15-r*.2,Math.sin(a)*r)}g.position.set(q.x,q.y,q.z)});
weld(cushions);

/* --- the loose rock --- */
const K=at(-1.75,.25),hole=prop(scene,new T.CircleGeometry(.5,20).rotateX(-Math.PI/2),L(0x4a3426),K.x,K.y+.05,K.z);
hole.rotation.z=.4;/* lies along the slope */
const lid=new T.Group();lid.position.set(K.x+.55,K.y+.12,K.z);scene.add(lid);boulder(lid,-.55,.14,0,.55,3);
const rustM=Ph(0xffffff,{map:ctex(32,32,c=>{c.fillStyle='#a85a28';c.fillRect(0,0,32,32);for(let i=0;i<60;i++){c.fillStyle=['#7a3a1a','#c87a38','#5a2c14','#d89850'][i%4];c.fillRect(rnd()*30|0,rnd()*30|0,2,2)}}),shininess:50,specular:0x886644,emissive:0x3a1c08});
const mkKey=()=>{const k=new T.Group();prop(k,new T.TorusGeometry(.14,.048,8,18),rustM,-.27,0,0);prop(k,new T.CylinderGeometry(.045,.045,.46,8),rustM,.09,0,0).rotation.z=Math.PI/2;for(const[x,h]of[[.19,.15],[.29,.11]])prop(k,new T.BoxGeometry(.06,h,.07),rustM,x,-h/2,0);shad(k);return k};
const lying=mkKey();lying.rotation.set(-Math.PI/2,0,.7);lying.position.set(K.x,K.y+.13,K.z);scene.add(lying);
const lice=[[.2,.15],[-.18,-.2],[.05,-.3]].map(([x,z])=>{const m=prop(scene,Sph(.06,8,6),L(0x5a5a66),K.x+x,K.y+.09,K.z+z);m.scale.set(1.5,.6,1);return m});
const held=mkKey();held.rotation.y=CYAW;held.scale.setScalar(1.7);
const V=(x,y,z)=>new T.Vector3(x,y,z),STAND={x:K.x-.35,z:K.z-1.15};
const peek={p:V(K.x-3.4,K.y+3.4,K.z+.4),l:V(K.x,K.y+.2,K.z-.2)};
let open=0,want=0,glint=2;
const shut=()=>{want=0;if(held.parent){held.parent.remove(held);pl.pose=''}camOv=null};
const show=()=>{lying.visible=open>.05&&!q4().key;hole.visible=open>.02;lice.forEach(m=>m.visible=open>.05)};
onSeason.push(()=>{caps.forEach(c=>c.material=season==='winter'?mossSnow:moss);if(open||want){open=want=0;lid.rotation.z=0;shut()}show()});

spot({x:K.x-.3,z:K.z,r:1.5,label:'Lift',on:()=>area==='top'&&!want,act:()=>{mode='busy';tgt=null;pl.vx=pl.vz=0;pl.x=STAND.x;pl.z=STAND.z;pl.y=groundAt(STAND.x,STAND.z,0);pl.ang=CYAW;camOv=peek;want=1;sfx.dig();
if(q4().key){after(1.6,()=>{shut();mode='play';hint('Just woodlice now. They would like their roof back.',3.5)});return}
after(1.3,async()=>{q4().key=1;show();save(true);(HERO===GUS?GUS.held:ERI.hold).add(held);held.position.set(0,.35,0);pl.pose='show';
const y=pl.y;camOv={p:V(pl.x-4.6,y+3.4,pl.z+.3),l:V(pl.x,y+1.7,pl.z)};sfx.fanfare();burst(pl.x,y+2.6,pl.z,[0xfff0a0,0xf2c25c,0xffffff],26,{spd:2,up:3,life:1.3});banner('A rusty key!','What could it open?');
await wait(1.6);await narrate('There was a little old key under that rock! It is rusty all over, and nobody knows what it opens. You keep it safe.');shut()})}});

perFrame.push(dt=>{if(open!==want){open+=clamp(want-open,-dt*1.8,dt*1.8);lid.rotation.z=-1.15*open*open*(3-2*open);show()}
if(q4().key||open||area!=='top'||mode!=='play')return;glint-=dt;if(glint<=0){glint=rand(2.5,5);if(Math.hypot(pl.x-K.x,pl.z-K.z)<6)burst(K.x-.5,K.y+.55,K.z+rand(-.3,.3),0xfff0a0,2,{spd:.3,up:.8,life:.7,g:0,sz:.7})}});
show();
/* once found, the key is listed with the club badges */
{const before=renderClub;renderClub=(grid,det)=>{before(grid,det);const list=grid.querySelector('.badges');if(!q4().key||!list)return;const d=document.createElement('div');d.className='bd';const i=document.createElement('i');i.style.background='#a85a28';d.append(i,'Rusty key');list.appendChild(d)}}}

/* --- the old chest: a spring flood digs it out of the beach, and the rusty key opens it.
   q4().chest: nothing = still buried, 1 = uncovered and locked, 2 = opened. Either of key or chest can come first. --- */
{const HAT={id:'captain',n:"Captain's Hat",p:0,d:'Found in a chest from the sea.'};
{const h=new T.Group(),blue=0x2c3c6a,deep=0x1c2646,gold=Ph(0xf2c25c,{shininess:110,specular:0xffffff,emissive:0x553300,emissiveIntensity:.4});h.position.y=.34;
/* a tricorn: the brim stands up in three places and runs out to a point between them */
const up=a=>Math.pow((1-Math.cos(a*3))/2,.8),edge=a=>{const k=up(a),r=lerp(.78,.55,k);return[Math.sin(a)*r,lerp(.0,.3,k),Math.cos(a)*r]};
const brim=(x,y,z,a,i)=>{const k=[0,.55,1,1,.55,0][i],e=edge(a),r=lerp(.41,Math.hypot(e[0],e[2]),k);return[Math.sin(a)*r,y+e[1]*k*k,Math.cos(a)*r]};
h.add(M(turnedGeo([[.41,-.02,deep],[.41,-.02,deep],[.41,-.02,blue],[.41,.025,blue],[.41,.025,blue],[.41,.02,blue]],{seg:96,warp:brim}),VC()));
h.add(M(turnedGeo([[.43,0,blue],[.425,.1,blue],[.39,.2,blue],[.3,.27,blue],[.15,.305,blue],[.001,.31,blue]],{seg:48}),VC()));
const rim=[];for(let i=0;i<72;i++){const e=edge(i/72*Math.PI*2);rim.push(new T.Vector3(e[0],e[1]+.012,e[2]))}
h.add(M(new T.TubeGeometry(new T.CatmullRomCurve3(rim,true),144,.026,7,true),gold));
h.add(M(hoop(.428,.022,.085,0xf2c25c),VC()));
/* a cockade on the front flap, a gold star in it, and a red plume curling back */
const fx=Math.sin(Math.PI/3),fz=Math.cos(Math.PI/3);
for(const[r,c,o]of[[.105,0xd8483a,0],[.072,0xfbf4e4,.012]])pin(h,new T.CylinderGeometry(r,r,.025,20).rotateX(Math.PI/2),L(c),Math.PI/3,.585+o,.205,-.22);
pin(h,starGeo(.062),gold,Math.PI/3,.607,.205,-.22);
const spine=new T.CatmullRomCurve3([[.42,.24,.36],[.36,.48,.2],[.14,.62,.02],[-.14,.6,-.18],[-.36,.46,-.3]].map(p=>new T.Vector3(...p)));
h.add(M(new T.TubeGeometry(spine,24,.012,6),L(0xfbf4e4)));
const barb=petal(1,.34,(u,v)=>u>.72?0xf4806a:Math.abs(v)<.2?0xb8382c:0xde4e3c,{shape:'point',curl:-.12,nu:5}),featherM=L(0xffffff,{vertexColors:true,side:T.DoubleSide});
for(let i=0;i<17;i++){const t=i/17,p=spine.getPoint(t),d=spine.getTangent(t),len=.11+.11*Math.sin(Math.PI*(t*.8+.12)),across=new T.Vector3().crossVectors(d,new T.Vector3(0,1,0)).normalize();
for(const side of[-1,0,1]){if(!side&&i%2)continue;const to=d.clone().multiplyScalar(.85).addScaledVector(across,side*.55);to.y+=side?-.12:.2;const q=M(barb,featherM);q.position.copy(p);q.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),to.normalize());q.scale.set(len,len,len);h.add(q)}}
h.visible=false;shad(h);GUS.head.add(h);weld(h);GUS.hats.captain=h}
/* it is never for sale: it only joins Erika's list once it has been found */
const list=()=>{const i=HAT_LIST.indexOf(HAT),has=q4().chest===2||S.hats.includes('captain');if(has&&i<0)HAT_LIST.push(HAT);else if(!has&&i>=0)HAT_LIST.splice(i,1)};

const P=shoreAt(120,2.8),Y=groundAt(P.x,P.z,0),root=new T.Group(),box=new T.Group();root.position.set(P.x,Y,P.z);root.rotation.y=CYAW;root.visible=false;scene.add(root);root.add(box);
const wood=L(0x8a5a34,{map:barkT}),iron=Ph(0x4a4a52,{shininess:60}),brass=Ph(0xc89a48,{shininess:90,specular:0xffffff});
prop(box,new T.BoxGeometry(1.3,.12,.8),wood,0,.06,0);for(const z of[-.36,.36])prop(box,new T.BoxGeometry(1.3,.55,.09),wood,0,.36,z);for(const x of[-.61,.61])prop(box,new T.BoxGeometry(.09,.55,.8),wood,x,.36,0);
for(const x of[-.45,.45])for(const z of[-.415,.415])prop(box,new T.BoxGeometry(.11,.6,.03),iron,x,.34,z);
const inside=prop(box,new T.PlaneGeometry(1.14,.64).rotateX(-Math.PI/2),B(0x2a1a10),0,.14,0);
const lid=new T.Group();lid.position.set(0,.63,-.4);box.add(lid);
const dome=prop(lid,new T.CylinderGeometry(.42,.42,1.3,18,1,false,0,Math.PI),L(0x8a5a34,{map:barkT,side:T.DoubleSide}),0,0,.4);dome.rotation.z=Math.PI/2;dome.scale.x=.75;
for(const x of[-.45,.45]){const b=prop(lid,new T.TorusGeometry(.43,.035,6,18,Math.PI),iron,x,0,.4);b.rotation.y=Math.PI/2;b.scale.y=.75}
prop(box,new T.BoxGeometry(.24,.26,.05),brass,0,.5,.43);prop(box,new T.CircleGeometry(.045,10),B(0x1a100a),0,.53,.46);prop(box,new T.BoxGeometry(.035,.1,.01),B(0x1a100a),0,.47,.459);
shad(root,true);weld(lid);
for(let i=0;i<9;i++){const a=i*.7,m=prop(root,Sph(.22,8,6),L(0xecd7a6,{map:sandT}),Math.cos(a)*.85,0,Math.sin(a)*.62);m.scale.set(1.4,.45,1.1)}
for(const[x,z,r]of[[-.8,.45,.4],[.75,.55,-.6],[.9,-.3,1.2]])prop(root,new T.BoxGeometry(.5,.04,.09),L(0x4f7a42),x,.12,z).rotation.y=r;
ao(root,0,0,1,.7,.45);weld(box,[lid,inside]);weld(root,[box]);
const prize=GUS.hats.captain.clone();prize.visible=true;prize.position.set(0,.3,0);prize.scale.setScalar(.8);prize.visible=false;box.add(prize);
const col={x:P.x,z:P.z,r:.55,off:1};cols.push(col);
{const before=clearOf;clearOf=(x,z,pad)=>Math.hypot(x-P.x,z-P.z)>pad+1.6&&before(x,z,pad)}
const view={p:new T.Vector3(P.x-3.8,Y+3.2,P.z),l:new T.Vector3(P.x,Y+.6,P.z)};
let opening=-1,rise=1;
const sync=()=>{const c=q4().chest||0;list();root.visible=c>0;col.off=c===0;lid.rotation.x=c===2?-1.9:0;prize.visible=false;rise=1;box.position.y=0};
onSeason.push(()=>{if(opening>=0){opening=-1;camOv=null}sync()});

spot({x:P.x-1.1,z:P.z,r:1.9,label:'Open',on:()=>area==='top'&&q4().chest===1,act:()=>{tgt=null;pl.vx=pl.vz=0;
if(!q4().key){sfx.hmph();hint('Locked tight. The keyhole is small and rusty. There must be a key somewhere.',4.5);return}
mode='busy';pl.x=P.x-.7;pl.z=P.z-1.5;pl.y=Y;pl.ang=CYAW+.7;camOv=view;opening=0;sfx.dig();
after(.9,()=>{sfx.magic();burst(P.x,Y+1,P.z,[0xfff0a0,0xf2c25c,0xffffff],34,{spd:2,up:4,life:1.4});prize.visible=true});
after(2,async()=>{q4().chest=2;if(!S.hats.includes('captain'))S.hats.push('captain');S.hat='captain';list();applyLook();prize.visible=false;save(true);sfx.fanfare();confetti(pl.x,Y+2.6,pl.z,40);banner("A Captain's Hat!",'Washed up by the flood');
camOv={p:new T.Vector3(P.x-5,Y+3.4,P.z-.75),l:new T.Vector3(P.x,Y+1,P.z-.75)};pl.ang=CYAW;await wait(1.8);
await narrate(S.ng?"The rusty key fits! Inside is a real captain's hat, dry as a biscuit. Erika puts it straight on. It suits her enormously.":playAs==='erika'?"The rusty key fits! Inside is a captain's hat. It is waiting for Gus, who will look splendid.":"The rusty key fits! Inside is a real captain's hat, dry as a biscuit. Gus puts it straight on. Erika's stall will look after it for you.");opening=-1;camOv=null})}});
spot({x:P.x-1.1,z:P.z,r:1.7,label:'Look',on:()=>area==='top'&&q4().chest===2&&opening<0,act:()=>hint('An empty old chest. It still smells of the sea.',3)});

perFrame.push(dt=>{
/* the flood digs it up, whether or not the key has been found yet */
if(!q4().chest&&mode!=='title'&&season==='spring'&&S.wx==='rain'&&tday>.15&&tday<.93){q4().chest=1;sync();rise=0;save()}
if(HAT_LIST.includes(HAT)!==(q4().chest===2||S.hats.includes('captain'))||root.visible!==(q4().chest>0))sync();
if(rise<1){rise=Math.min(1,rise+dt*.3);box.position.y=(rise-1)*.8}
if(q4().chest===1&&!q4().chestTold&&mode==='play'&&area==='top'&&rise>=1){q4().chestTold=1;save();hint('The flood has dug something out of the sand, down by the mouth of the stream!',5)}
if(opening>=0){opening+=dt;lid.rotation.x=-1.9*Math.min(1,Math.max(0,opening-.2)/.7);if(prize.visible){prize.position.y=.3+Math.min(1,(opening-.9)*1.2)*.9;prize.rotation.y=now*2}}})}
