/* ===== the coral reef: a bay off the meadow, seen with a mask and snorkel =====
   The reef is its own place (area 'reef'), a long way from the island, so nothing of the island is drawn
   while you swim and nothing of the reef is drawn while you walk. Gus floats at height 0 over a sandy
   floor. Positions below are written as (x across the screen, z towards you). */
const RF={x:0,z:640,r:13,floor:-3.2},rAt=(x,z)=>rvA(RF.x,RF.z,x,z);
const BAY={x:23,z:44},SHORE=shoreAt(62.4,4),PRICE=60;
const hasMask=()=>!!S.q.snork||(playAs==='erika'&&!S.ng);

/* --- three seaweeds to pick --- */
[{id:'padina',name:"Peacock's Tail",lat:'Padina pavonica',r:1,s:'b',col:0xf0e2b4,cen:0x9a8a4a,cm:8,where:'On the floor of the coral reef',desc:'A seaweed rolled into little fans, striped like a peacock feather.'},
{id:'wineglass',name:"Mermaid's Wineglass",lat:'Acetabularia acetabulum',r:2,s:'b',col:0xa8f4d0,cen:0x5ac8a0,cm:5,where:'In a sunny clearing of the reef',desc:'A tiny green parasol on a thin white stalk. The whole plant is one single cell.'},
{id:'harpoon',name:'Harpoon Weed',lat:'Asparagopsis armata',r:3,s:'b',col:0xff5a98,cen:0xffb0cc,cm:14,where:'Tucked behind the far rocks of the reef',desc:'Feathery pink tufts with little hooks that catch on whatever swims past.'}
].forEach(s=>{s.sea=1;SP.push(s);SPI[s.id]=s;buildFlora(s)});
Object.assign(HINTS,{padina:'Peacocks would be jealous of something that lives under the sea.',wineglass:'Do mermaids have parties? Something down there looks ready for one.',harpoon:'Pink, feathery and shy. Have you looked behind all the rocks?'});

const reefG=new T.Group();reefG.visible=false;scene.add(reefG);
/* dry sand with a web of light on it, drifting */
const caust=ctex(256,256,g=>{g.fillStyle='#d9cfa4';g.fillRect(0,0,256,256);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;
g.strokeStyle='rgba(255,252,225,.55)';g.lineWidth=3;g.lineCap='round';for(let i=0;i<46;i++){const x=r()*256,y=r()*256,w=12+r()*16;for(const dx of[-256,0,256])for(const dy of[-256,0,256]){g.beginPath();for(let k=0;k<=6;k++){const a=k/6*Math.PI*2,q=w*(.7+.5*((i*7+k%6*3)%5)/5);k?g.quadraticCurveTo(x+dx+Math.cos(a-.5)*q*.8,y+dy+Math.sin(a-.5)*q*.8,x+dx+Math.cos(a)*q,y+dy+Math.sin(a)*q):g.moveTo(x+dx+q,y+dy)}g.stroke()}}},9,9);
{const f=M(new T.PlaneGeometry(90,90,30,30).rotateX(-Math.PI/2),L(0x86b6b0,{map:caust}));f.position.set(RF.x,RF.floor,RF.z);f.receiveShadow=true;reefG.add(f)}
/* the surface: a thin sheet of glints between you and everything below */
const glintT=caust.clone();glintT.needsUpdate=true;glintT.repeat.set(4,4);
{const f=M(new T.PlaneGeometry(60,60,20,20).rotateX(-Math.PI/2),B(0xbff4ff,{map:glintT,transparent:true,opacity:.06,depthWrite:false,blending:T.AdditiveBlending}));f.position.set(RF.x,-.25,RF.z);f.renderOrder=6;reefG.add(f)}

/* --- rocks, corals, seagrass and urchins --- */
const hab_=[];/* where the rocks are, so things can sit beside them */
{const decor=new T.Group();reefG.add(decor);const rock=lumpy(1,2),stone=[0x4e6a68,0x625f58,0x4a5a68].map(c=>L(c)),crust=[0x9a4a78,0xc0604a,0x6a7a38,0x7a5aa0,0xb89048].map(c=>L(c));
const put=(g,x,y,z)=>{const q=rAt(x,z);g.position.set(q.x,RF.floor+y,q.z);g.rotation.y+=CYAW;decor.add(g);return g};
const boulder=(x,z,w,h,d,i)=>{const g=new T.Group(),m=prop(g,rock,stone[i%3],0,h*.45,0);m.scale.set(w,h,d);m.rotation.y=rnd()*6;m.receiveShadow=true;
/* crusts of coloured growth hug each rock, so none of them is a bare grey lump */
const up=new T.Vector3(0,1,0),nv=new T.Vector3();for(let k=0;k<11;k++){const a=k*2.4+rnd(),v=.2+rnd()*.75,s=Math.sqrt(1-v*v),px=Math.cos(a)*s*w,pz=Math.sin(a)*s*d,py=h*.45+v*h*.9,c=prop(g,rock,crust[(i+k)%5],px*.97,py*.97,pz*.97),q=.2+rnd()*.3;c.scale.set(q,q*.28,q*.8);c.quaternion.setFromUnitVectors(up,nv.set(px/(w*w),(py-h*.45)/(h*h),pz/(d*d)).normalize())}put(g,x,0,z);hab_.push({x,z,r:Math.max(w,d),h:h*1.3})};
/* a horseshoe of rocks, open towards the shore */
[[-9,-2,2.2,1.3,1.8],[-8,-7,2.6,2,2],[-3,-10,2.2,1.4,1.6],[3,-10.5,3,2.2,1.8],[8.5,-7,2.4,1.6,2.2],[9.5,-1,2,1.2,2],[-9.5,4,1.6,.9,1.4],[9,4.5,1.8,1,1.5],[-2.5,-3.5,1.3,.8,1.1],[4,.5,1.1,.7,1]].forEach((a,i)=>boulder(...a,i));
const top=(x,z)=>hab_.find(h=>h.x===x&&h.z===z).h;
const limb=(g,a,b,r,mat)=>{const d=new T.Vector3().subVectors(b,a),m=prop(g,new T.CylinderGeometry(r*.75,r,d.length(),6),mat,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())},V=(x,y,z)=>new T.Vector3(x,y,z);
/* red coral: stubby forked branches with white polyps */
const red=L(0xe0362c),white=L(0xfff0e8);
const branch=(g,p,a,len,r,n)=>{const q=V(p.x+Math.sin(a)*len*.7,p.y+len*.75,p.z+(rnd()-.5)*len*.5);limb(g,p,q,r,red);if(!n){prop(g,Sph(r*1.3,6,4),white,q.x,q.y,q.z);return}branch(g,q,a-.5-rnd()*.3,len*.78,r*.75,n-1);branch(g,q,a+.5+rnd()*.3,len*.78,r*.75,n-1)};
[[-8,-7,.3,.2],[8.5,-7,-.4,.2],[-2.5,-3.5,0,.2],[-9.5,4,.2,.1],[4,.5,.2,.1]].forEach(([x,z,dx,dz])=>{const g=new T.Group();branch(g,V(0,0,0),0,.68,.13,3);g.rotation.x=-.2;put(g,x+dx,top(x,z)-.25,z+dz)});
/* sea fans: flat lacy fans, red-purple and yellow */
const fan=(x,y,z,col,s)=>{const g=new T.Group(),m=L(col),twig=(p,a,len,r,n)=>{const q=V(p.x+Math.sin(a)*len,p.y+Math.cos(a)*len,p.z);limb(g,p,q,r,m);if(!n)return;twig(q,a-.42,len*.82,r*.78,n-1);twig(q,a+.42,len*.82,r*.78,n-1)};
twig(V(0,0,0),0,.6,.09,4);g.scale.setScalar(s);g.rotation.x=-.35;put(g,x,y,z)};
fan(3,top(3,-10.5)-.3,-10.2,0xb83a78,1.2);fan(-6.5,0,-8.6,0xd04868,1);fan(6,0,-9,0xf0c030,1.1);fan(-10,0,1,0x9a48b0,1);fan(10,0,2.5,0xd04868,.9);fan(-3,top(-3,-10)-.3,-9.6,0xf0c030,.9);fan(9.5,top(9.5,-1)-.3,-1,0xf0c030,.8);fan(-9,top(-9,-2)-.3,-2,0xb83a78,.85);
/* orange cup coral: tight clusters of little suns */
const orange=L(0xff8a14),yellow=L(0xffd838),cup=new T.CylinderGeometry(.17,.11,.3,9),lip=new T.TorusGeometry(.13,.045,6,10).rotateX(Math.PI/2);
[[-8,-7,-1.2,.9,1.6],[8.5,-7,-.9,.8,1.6],[9.5,4,0,.1,-2],[-9,-2,.9,.9,.9],[3,-10.5,-1.6,1.2,1],[9,4.5,-.7,.6,.6],[-2.5,-3.5,.8,.4,.7],[4,.5,-.5,.35,.6]].forEach(([x,z,dx,y,dz])=>{const g=new T.Group();for(let i=0;i<9;i++){const a=i*2.4,r=.16*Math.sqrt(i),px=Math.cos(a)*r,pz=Math.sin(a)*r,h=.1+(8-i)*.025;prop(g,cup,orange,px,h,pz);prop(g,lip,yellow,px,h+.15,pz)}put(g,x+dx,y,z+dz)});
/* cushion coral: a bumpy brown-green mound, and tube sponges */
const cush=L(0xa88a4c),bud=L(0xd0b870),spo=L(0xf0b428),hole=L(0x6a4a10);
[[-6,1.8,1],[6.5,-3,1.2],[-4.5,-7,.9],[.5,-10,1.4],[-9.8,-4.5,1.1],[10,.8,.9]].forEach(([x,z,s])=>{const g=new T.Group();const m=prop(g,Sph(.8,16,10),cush,0,.1,0);m.scale.y=.62;for(let i=0;i<34;i++){const a=i*2.4,v=Math.sqrt((i+.5)/34)*.74;prop(g,Sph(.13,6,4),bud,Math.cos(a)*v,.1+Math.sqrt(Math.max(0,.64-v*v))*.62,Math.sin(a)*v)}g.scale.setScalar(s);put(g,x,0,z)});
[[8,1.8],[-8.6,1.2],[-5.8,-9],[9.4,-4],[-7.5,6.5]].forEach(([x,z])=>{const g=new T.Group();[[0,0,1],[.34,.2,.7],[-.3,.24,.55]].forEach(([a,b,h])=>{prop(g,new T.CylinderGeometry(.18,.13,h,9),spo,a,h/2,b);prop(g,new T.CircleGeometry(.12,9).rotateX(-Math.PI/2),hole,a,h+.01,b)});put(g,x,0,z)});
/* snakelocks anemones: green tentacles tipped with violet */
const green=L(0x8ccc58),violet=L(0xb060d8);
[[6,-7.6],[-5.5,-3.8],[7,6],[-1,-8],[-8,-.5],[8.8,7]].forEach(([x,z])=>{const g=new T.Group();prop(g,Sph(.35,10,8),L(0x8a6a50),0,.1,0).scale.y=.5;for(let i=0;i<28;i++){const a=i*2.4,v=(i+1)/28,p=V(Math.cos(a)*v*.25,.2,Math.sin(a)*v*.25),q=V(Math.cos(a)*(.25+v*.55),.75-v*.4+rnd()*.15,Math.sin(a)*(.25+v*.55));limb(g,p,q,.045,green);prop(g,Sph(.055,6,4),violet,q.x,q.y,q.z)}put(g,x,0,z)});
/* sea urchins in clusters */
var urchins=[];{const um=[0x2e2036,0x4a2458,0x6a3020].map(c=>L(c)),thorn=[0x2e2036,0x4a2458,0x6a3020].map(c=>L(c,{opacity:0/* no ink line: see look.js */})),spine=new T.ConeGeometry(.022,.34,4).translate(0,.17,0),up=new T.Vector3(0,1,0),d=new T.Vector3();
[[-6.5,-1],[2,-7],[7.2,1.2],[-4,5.5]].forEach(([x,z],n)=>{const g=new T.Group();for(let k=0;k<6;k++){const a=k*2.4,r=.36*Math.sqrt(k),px=Math.cos(a)*r,pz=Math.sin(a)*r,s=.75+rnd()*.4,m=um[(n+k)%3];prop(g,Sph(.17*s,10,8),m,px,.14*s,pz).scale.y=.75;
for(let i=0;i<34;i++){const v=1-i/34*1.25,h=Math.sqrt(Math.max(0,1-v*v)),t=i*2.4,sp=prop(g,spine,thorn[(n+k)%3],px,.14*s,pz);d.set(Math.cos(t)*h,v,Math.sin(t)*h);sp.quaternion.setFromUnitVectors(up,d);sp.scale.setScalar(s)}}put(g,x,0,z);urchins.push(rAt(x,z))})}
decor.traverse(m=>{if(m.isMesh)m.receiveShadow=true});weld(decor);
var reefSolid=decor;
/* seagrass round the edges, swaying */
const sway=L(0xffffff,{vertexColors:true,side:T.DoubleSide,opacity:0/* no ink line */});sway.onBeforeCompile=grassM.onBeforeCompile;
const blade=new T.ConeGeometry(.16,1,3,3).translate(0,.5,0),all=[];
for(let i=0;i<70;i++){const a=rnd()*Math.PI*2,r=10+rnd()*7,x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>7&&Math.abs(x)<6)continue;const q=rAt(x,z);for(let k=0;k<7;k++){const g=blade.clone().scale(1,.8+rnd()*1.3,.3).rotateY(rnd()*3).translate(q.x+(rnd()-.5),0,q.z+(rnd()-.5));all.push(tint(g,[0x5aa848,0x78bc40,0x409460][k%3]))}}
const sg=M(merge(all),sway);sg.position.y=RF.floor;reefG.add(sg)}

/* --- how high the rocks and corals stand, so that a swimmer goes over or round them, never through --- */
const CELL=.2,GN=160,G0=CELL*GN/2,tops=new Float32Array(GN*GN).fill(RF.floor);
{const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),mark=(x,y,z)=>{const i=Math.floor((x-RF.x+G0)/CELL),j=Math.floor((z-RF.z+G0)/CELL);if(i>=0&&j>=0&&i<GN&&j<GN&&y>tops[j*GN+i])tops[j*GN+i]=y};
reefSolid.updateWorldMatrix(true,true);reefSolid.traverseVisible(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position,I=m.geometry.index,n=I?I.count:p.count;
for(let t=0;t<n;t+=3){[a,b,c].forEach((v,k)=>v.fromBufferAttribute(p,I?I.getX(t+k):t+k).applyMatrix4(m.matrixWorld));const s=Math.max(1,Math.ceil(Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a))/CELL));
for(let i=0;i<=s;i++)for(let j=0;j<=s-i;j++){const u=i/s,v=j/s,w=1-u-v;mark(a.x*w+b.x*u+c.x*v,a.y*w+b.y*u+c.y*v,a.z*w+b.z*u+c.z*v)}}})}
/* the swimmer as a few balls, measured on the standing figure: x, height, front, radius */
const BULK=[[0,.55,0,.6],[0,1.05,0,.6],[0,1.55,.1,.55],[-.27,.12,-.3,.3],[.27,.12,-.3,.3],[-.62,1.25,.35,.22],[.62,1.25,.35,.22]];
const SWIM_LIE=1.3,SWIM_Y=-.3,SWIM_Z=-.9,LIFT=.5;/* the most he rises over something before he has to go round it */
/* how high he must be, above his usual floating height 0, to clear everything under him */
function clearance(x,z,ang,lie){const cl=Math.cos(lie),sl=Math.sin(lie),ca=Math.cos(ang),sa=Math.sin(ang);let need=-9;
for(const[bx,h,f,r]of BULK){const y=SWIM_Y+h*cl-f*sl,fw=SWIM_Z+h*sl+f*cl,wx=x+bx*ca+fw*sa,wz=z-bx*sa+fw*ca;
const i0=Math.floor((wx-r-RF.x+G0)/CELL),i1=Math.floor((wx+r-RF.x+G0)/CELL),j0=Math.floor((wz-r-RF.z+G0)/CELL),j1=Math.floor((wz+r-RF.z+G0)/CELL);
for(let j=Math.max(0,j0);j<=Math.min(GN-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(GN-1,i1);i++){const dx=RF.x-G0+(i+.5)*CELL-wx,dz=RF.z-G0+(j+.5)*CELL-wz,q=r*r-dx*dx-dz*dz;if(q>0)need=Math.max(need,tops[j*GN+i]+Math.sqrt(q)-y)}}
return need}
/* too tall to float over: slide along it, the way he would along a wall (never stopping him getting away) */
function reefSlide(o,x0,z0){const at=(x,z)=>clearance(x,z,o.ang,SWIM_LIE),was=Math.max(LIFT,at(x0,z0))+.01,x=o.x,z=o.z;
if(at(x,z)<=was)return;if(at(x,z0)<=was)o.z=z0;else if(at(x0,z)<=was)o.x=x0;else{o.x=x0;o.z=z0}}

/* --- where the seaweeds grow: open patches of sand, so they stand out from the corals --- */
[['padina',-5,4.5],['padina',1.5,3],['padina',6,3.6],['padina',-.5,-6.5],['wineglass',-6.2,-4.6],['wineglass',5.6,-5.4],['harpoon',.8,-8.9]].forEach(([id,x,z])=>{const q=rAt(x,z);hab(id,q.x,q.z,null,1,{y:RF.floor})});

/* --- fish: one shape and one painted coat per kind, drawn in batches --- */
/* u runs from nose (0) to tail (1), v from belly (-1) to back (1) */
function fishGeo(len,deep,coat,tail,fin){const g=new T.SphereGeometry(.5,22,14).rotateX(Math.PI/2),p=g.attributes.position,col=[],C=new T.Color();
for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=.5-z,v=y*2/Math.max(.05,Math.sqrt(Math.max(0,1-4*z*z)));const k=u>.6?1-(u-.6)*1.7:1;p.setXYZ(i,x*deep*.42*len*k,y*deep*len*k,z*len);C.set(coat(u,clamp(v,-1,1)));col.push(C.r,C.g,C.b)}
g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
const flat=(pts,c)=>{const f=new T.BufferGeometry(),a=[];for(let i=1;i<pts.length-1;i++)for(const q of[pts[0],pts[i],pts[i+1]])a.push(0,q[1]*len,q[0]*len);f.setAttribute('position',new T.Float32BufferAttribute(a,3));f.computeVertexNormals();return tint(f,c)};
const parts=[g,flat([[-.42,0],[-.51,deep*.22],[-.62,deep*.46],[-.71,deep*.5],[-.68,deep*.28],[-.6,0],[-.68,-deep*.28],[-.71,-deep*.5],[-.62,-deep*.46],[-.51,-deep*.22]],tail),flat([[.18,deep*.44],[-.05,deep*.74],[-.32,deep*.3]],fin)];
for(const s of[-1,1]){parts.push(tint(Sph(.04*len,8,6).translate(s*deep*.14*len,deep*.1*len,.32*len),0xfffaf0),tint(Sph(.027*len,8,6).translate(s*(deep*.14+.022)*len,deep*.1*len,.332*len),0x181008))}
return merge(parts)}
const fishM=L(0xffffff,{vertexColors:true,side:T.DoubleSide});
const between=(u,a,b)=>u>a&&u<b;
const FISH=[
/* male ornate wrasse: green, a red head scribbled with blue, and a red-edged blue band behind the fin */
{n:'Ornate wrasse',c:2,len:1.5,deep:.3,tail:0x20c8c8,fin:0x3a9a70,how:'roam',y:-2,sp:1.3,coat:(u,v)=>u<.27?(Math.sin(v*11+u*26)>.55?0x2a80f0:0xe0482c):between(u,.33,.37)?0xe03a30:between(u,.37,.43)?0x2a6af0:between(u,.43,.47)?0xe03a30:v<-.5?0x8ad8a0:(Math.floor(u*18)+Math.floor((v+1)*4))%2?0x20a060:0x2cb878},
/* female: olive brown with five pale blue upright stripes */
{n:'Ornate wrasse',c:3,len:1.15,deep:.28,tail:0x20c8c8,fin:0x8a8a50,how:'roam',y:-2.2,sp:1.1,coat:(u,v)=>u>.25&&u<.82&&Math.sin((u-.25)*55)>.62?0x70b8e8:v<-.5?0xe0d8a8:0x86904a},
/* damselfish: dark brown, forked tail, hanging in a cloud; the little ones are electric blue */
{n:'Damselfish',c:12,len:.6,deep:.46,tail:0x3a3048,fin:0x2a2438,how:'cloud',at:[-2,-7],y:-1.3,sp:.5,coat:(u,v)=>v>.55?0x2e2638:(Math.floor((v+1)*6))%2?0x54423c:0x6a5448},
{n:'Young damselfish',c:7,len:.36,deep:.44,tail:0x60c0ff,fin:0x40a0ff,how:'cloud',at:[6,-6],y:-1.9,sp:.7,coat:()=>0x1e7cff},
/* salema: a silver shoal with golden pinstripes */
{n:'Salema',c:11,len:1,deep:.33,tail:0xc8b860,fin:0xd8c870,how:'shoal',y:-1.6,sp:1,coat:(u,v)=>v>.6?0x8aa0a8:Math.sin(v*14)>.45?0xf0c030:0xd8e4e8},
/* saddled seabream: silver with a black spot ringed in white by the tail */
{n:'Saddled seabream',c:5,len:.9,deep:.4,tail:0x8a98a0,fin:0x9aa8b0,how:'roam',y:-1.5,sp:.9,coat:(u,v)=>between(u,.7,.84)&&v>-.1?0x14101c:between(u,.66,.88)&&v>-.3?0xffffff:v>.5?0x7a92a8:0xc8d8e4},
/* two-banded seabream: black collar and black tail band */
{n:'Two-banded seabream',c:3,len:1,deep:.46,tail:0xe0c850,fin:0x6a6a60,how:'roam',y:-2.4,sp:.7,coat:(u,v)=>between(u,.25,.36)||between(u,.78,.9)?0x1c1a22:v>.55?0x9a9a88:0xdcdcd0},
/* red mullet, nosing along the sand */
{n:'Red mullet',c:2,len:.9,deep:.28,tail:0xf0a090,fin:0xe8c060,how:'floor',y:-2.95,sp:.6,coat:(u,v)=>v<-.4?0xfff0e0:Math.abs(v)<.14?0xf0d040:0xe06458}];
const dummy=new T.Object3D();
FISH.forEach((k,n)=>{k.m=new T.InstancedMesh(fishGeo(k.len*1.3,k.deep,k.coat,k.tail,k.fin),fishM,k.c);k.m.frustumCulled=false;reefG.add(k.m);
k.f=Array.from({length:k.c},(_,i)=>{const a=rnd()*6.3,r=rnd();return{o:rnd()*6.3,x:Math.cos(a)*r*8,z:Math.sin(a)*r*7-1,y:k.y,a,tx:0,tz:0,t:0,px:0,pz:0}})});
function swim(dt){const gq=HERO.g.position;let near=null,nd=2.6;
FISH.forEach(k=>{k.f.forEach((f,i)=>{let x,y,z;
if(k.how==='cloud'){const t=now*k.sp+f.o;x=k.at[0]+Math.sin(t*.7+i)*1.8+Math.sin(t*1.9)*.4;z=k.at[1]+Math.cos(t*.6+i*2.3)*1.3;y=k.y+Math.sin(t*1.1+i)*.5}
else if(k.how==='shoal'){const t=now*.22*k.sp-i%4*.06;x=Math.sin(t)*7.5+((i*7)%5-2)*.45;z=Math.sin(t*2)*3.4-1.5+((i*3)%5-2)*.5;y=k.y+Math.sin(now+f.o)*.15+(i%3-1)*.35}
else{f.t-=dt;if(f.t<=0||Math.hypot(f.tx-f.x,f.tz-f.z)<.4){f.t=rand(3,8);f.tx=rand(-8,8);f.tz=rand(-8,6)}
const want=Math.atan2(f.tx-f.x,f.tz-f.z);f.a=turn(f.a,want,Math.min(1,dt*2));f.x+=Math.sin(f.a)*k.sp*dt;f.z+=Math.cos(f.a)*k.sp*dt;x=f.x;z=f.z;y=k.y+Math.sin(now*.8+f.o)*.25}
const q=rAt(x,z);let wx=q.x,wz=q.z;
/* they edge away from a swimmer */
const dx=wx-gq.x,dz=wz-gq.z,d=Math.hypot(dx,dz),close=Math.max(0,1-d/2.4)*(deep>.5?1:.6);f.px+=((d?dx/d:0)*close*1.4-f.px)*Math.min(1,dt*3);f.pz+=((d?dz/d:0)*close*1.4-f.pz)*Math.min(1,dt*3);wx+=f.px;wz+=f.pz;
const vx=wx-(f.lx??wx),vz=wz-(f.lz??wz);f.lx=wx;f.lz=wz;if(Math.hypot(vx,vz)>.002)f.face=Math.atan2(vx,vz);
dummy.position.set(wx,y,wz);dummy.rotation.set(0,(f.face||0)+Math.sin(now*9*k.sp+f.o)*.12,0);dummy.updateMatrix();k.m.setMatrixAt(i,dummy.matrix);
if(d<nd){nd=d;near=k}});k.m.instanceMatrix.needsUpdate=true});return near}

/* --- two crabs, and once in a long while a turtle --- */
const crabs=[[-2,1.5],[5.5,-1]].map(([x,z],n)=>{const g=new T.Group(),{ball,limb,ss}=clay,shell=n?0xa8804a:0xd8582e,pale=n?0xd8c090:0xf4b080,dk=n?0x6a4a28:0x8a2c1c;
/* shell, arms, pincers and eye stalks are one skin */
const P=[ball([0,.25,0],[.41,.17,.3],shell)];
for(const s of[-1,1])P.push(limb([s*.27,.2,.18],[s*.47,.22,.34],.07,.06,shell,{k:.04}),ball([s*.45,.26,.44],[.11,.1,.13],shell,{k:.03}),
 limb([s*.48,.3,.51],[s*.53,.38,.66],.058,.04,shell,{k:.025}),limb([s*.53,.38,.66],[s*.39,.37,.77],.04,.012,pale,{k:.02}),limb([s*.43,.2,.52],[s*.36,.2,.73],.046,.012,shell,{k:.02}),
 limb([s*.1,.34,.22],[s*.13,.48,.28],.035,.03,shell,{k:.035}));
const belly=new T.Color(pale),spot=new T.Color(dk);
g.add(M(clay.mesh(P,{cell:.02,paint:(c,x,y,z)=>{if(z<.3){c.lerp(belly,ss(.19,.13,y));for(const[a,b,r]of[[0,-.08,.08],[.2,.04,.055],[-.22,0,.06],[.08,.13,.04]])if(y>.3)c.lerp(spot,.6*ss(1.1,.7,Math.hypot(x-a,z-b)/r))}}}),clay.skin));
for(const s of[-1,1]){prop(g,Sph(.058,10,8),B(0xfffaf0),s*.135,.5,.29);prop(g,Sph(.033,8,6),eyeM,s*.14,.505,.335)}
/* jointed legs, each hinged just inside the shell */
const up=new T.Vector3(0,1,0),seg=(a,b,r0,r1)=>{const d=b.clone().sub(a),l=d.length(),c=new T.CylinderGeometry(r1,r0,l,6);return c.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize()))).translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)};
const legs=[],legM=L(shell);
for(const s of[-1,1])for(let i=0;i<3;i++){const reach=(i-1)*.13,o=new T.Vector3(),k=new T.Vector3(s*.27,.1,reach*.7),f=new T.Vector3(s*.4,-.2,reach*1.6),geo=merge([seg(o,k,.052,.038),Sph(.038,8,6).translate(k.x,k.y,k.z),seg(k,f,.036,.008)]);
 legs.push(prop(g,geo,legM,s*.3,.21,(i-1.4)*.14))}
g.scale.setScalar(1.15);shad(g);reefG.add(g);return{g,legs,hx:x,hz:z,x,z,t:0,v:0}});
const TURTLE=mkTurtle(),turtle=TURTLE.g;turtle.scale.setScalar(1.2);shad(turtle);turtle.visible=false;reefG.add(turtle);
let tur=null;
function turtleVisit(){tur={t:0,seen:false};turtle.visible=true}

/* --- the swimming gear --- */
function gear(head,y,z,s,from=[.6,-.21,-.04],to=[.18,.07,-.04]){const g=new T.Group(),blue=Ph(0x2860d0,{shininess:90,specular:0xffffff}),glass=Ph(0xaee8ff,{transparent:true,opacity:.45,shininess:140,specular:0xffffff}),tube=Ph(0xffc820,{shininess:90});
for(const k of[-1,1]){prop(g,new T.TorusGeometry(.13,.038,8,18),blue,k*.155,0,0);prop(g,new T.CircleGeometry(.125,16),glass,k*.155,0,0)}
prop(g,new T.BoxGeometry(.08,.05,.04),blue,0,.02,0);prop(g,new T.TorusGeometry(.51,.055,6,28,Math.PI),blue,0,0,-.42).rotation.x=-Math.PI/2;
prop(g,new T.CylinderGeometry(.065,.065,1.15,8),tube,.55,.18,-.55).rotation.x=-1.25;prop(g,new T.CylinderGeometry(.085,.085,.22,8),L(0xe04830),.55,.37,-1.16).rotation.x=-1.25;
/* the mouthpiece, from the side pipe round to his mouth */
{const a=new T.Vector3(...from),d=new T.Vector3(...to).sub(a),l=d.length(),m=prop(g,new T.CylinderGeometry(.065,.065,l,8),tube,...a.addScaledVector(d,.5).toArray());m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())}
g.position.set(0,y,z);g.scale.setScalar(s);g.visible=false;head.add(g);return g}
const gogG=gear(GUS.head,.1,.53,1,[.55,0,0],[.08,-.27,.06]),gogE=gear(ERI.hd,.03,.45,.85);

/* --- getting in and out --- */
let deep=0,dive=null,ouch=0,named={},rideY=0;
/* dive near a creature and its name comes up, once a swim. S.q.sea keeps every name ever had, for the journal */
const seaId=n=>n.toLowerCase().replace(/[^a-z]+/g,'-');
function nameIt(n){if(named[n])return;named[n]=1;hint(n+'!',2.5);const sea=S.q.sea||(S.q.sea={});if(!sea[seaId(n)]){sea[seaId(n)]=1;save()}}
async function goSwim(toReef,to=SHORE){/* `to`: where on the island to come out */mode='busy';tgt=null;pl.vx=pl.vz=0;sfx.splash();burst(pl.x,pl.y+.3,pl.z,[0x9ad8ff,0xffffff],24,{spd:2.5,up:4});await fadeOut();
if(toReef){S.q.dived=1;area='reef';const q=rAt(0,8);pl.x=q.x;pl.z=q.z;pl.y=0;pl.ang=CYAW+Math.PI;named={};
flowers.forEach(f=>{if(f.st!=='held'&&!f.sp.sea&&!f.garden){f.st='fade';f.t=0;if(f.hab)f.hab.t=5}});
if(Math.random()<.05)after(rand(6,20),()=>{if(area==='reef')turtleVisit()})}
else{area='top';pl.x=to.x;pl.z=to.z;pl.y=groundAt(pl.x,pl.z,0);tur=null;turtle.visible=false}
deep=0;rideY=0;dive=null;pl.pose='';reefG.visible=area==='reef';snapCam();await fadeIn();mode='play';
if(toReef){banner('Coral Reef','Look, but leave the corals be');save()}}
spot({x:SHORE.x,z:SHORE.z,r:2.4,label:'Look',on:()=>area==='top'&&!hasMask(),act:()=>{S.q.reefSeen=1;save();narrate(pickOne(['The water is very clear here. Something colourful is moving, deep down. If only you could look without getting water up your nose.','Was that a tail? Gophers can hold their breath, but not with their eyes open.']))}});
spot({x:SHORE.x,z:SHORE.z,r:2.4,label:'Snorkel',on:()=>area==='top'&&hasMask(),act:()=>{if(isNight()){hint('Too dark to see anything down there. Come back in daylight.',4);return}goSwim(true)}});
{const q=rAt(0,10.5);spot({x:q.x,z:q.z,r:2.6,label:'Get out',on:()=>area==='reef',act:()=>goSwim(false)})}
/* from the shore: colours under the water, and now and then something jumps */
{const blot=c=>ctex(64,64,g=>{const r=g.createRadialGradient(32,32,4,32,32,31);r.addColorStop(0,c);r.addColorStop(.6,c);r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.beginPath();for(let i=0;i<=20;i++){const a=i/20*Math.PI*2,d=24+4*Math.sin(a*3+1)+3*Math.sin(a*7);g.lineTo(32+Math.cos(a)*d,32+Math.sin(a)*d)}g.fill()});
const tex=['#b8506a','#c8803c','#2c5a70','#2f6a58','#234c66'].map(blot),g=new T.Group();
const lots=tex.map(()=>[]);for(let i=0;i<26;i++){const a=i*2.4,r=.7*Math.sqrt(i),q=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2).scale(1+(i%3)*.5,1,.8+(i%4)*.3).rotateY(i).translate(BAY.x+Math.cos(a)*r*1.2,-1.12+i*.001,BAY.z+Math.sin(a)*r);lots[i%5].push(q)}
lots.forEach((list,n)=>{const pos=[],uv=[],idx=[];list.forEach((q,j)=>{pos.push(...q.attributes.position.array);uv.push(...q.attributes.uv.array);for(let k=0;k<q.index.count;k++)idx.push(q.index.getX(k)+j*4)});
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);const m=M(geo,B(0xffffff,{map:tex[n],transparent:true,opacity:.4,depthWrite:false}));m.renderOrder=2;g.add(m)});scene.add(g);
let t=4;perFrame.push(dt=>{g.visible=area==='top';if(area!=='top'||Math.hypot(pl.x-BAY.x,pl.z-BAY.z)>14)return;t-=dt;if(t<=0){t=rand(2,5);burst(BAY.x+rand(-2,2),-1,BAY.z+rand(-2,2),[0x9ad8ff,0xffffff],9,{spd:1,up:3,life:.6,sz:.7})}})}

/* --- diving to pick --- */
function reefPick(f){mode='busy';tgt=null;pl.vx=pl.vz=0;pl.ang=Math.atan2(f.x-pl.x,f.z-pl.z)||pl.ang;sfx.dive();dive={t:0,len:1.1,f}}

{const base=act;act=()=>{if(area==='reef'&&mode==='play'&&near&&near.k==='flower')return reefPick(near.f);base()}}
{const base=actB;actB=()=>{if(area!=='reef'||mode!=='play')return base();if(!dive){dive={t:0,len:1.8};sfx.dive()}}}
{const base=setLabels;setLabels=()=>{base();if(area!=='reef'||mode!=='play')return;const a=near&&near.k==='flower'?'Pick':labA,b='Dive';if($('la').textContent!==a)$('la').textContent=a;$('lb').textContent=b;labA=a;labB=b;$('lb').classList.remove('quiet')}}
{const base=camTarget;camTarget=()=>{if(area!=='reef'||camOv||mode==='title')return base();
const dx=pl.x-RF.x,dz=pl.z-RF.z,R_=rv(1,0),O=rv(0,1),a=(dx*R_.x+dz*R_.z)*.85,b=(dx*O.x+dz*O.z)*.85,h=(portrait?10.5:8.5)-deep*.9,back=portrait?8:7.5;
const c=rAt(a,b+back),l=rAt(a,b-1.6);camT.set(c.x,h,c.z);lookT.set(l.x,-2.2,l.z)}}

/* --- every frame under the sea: the light, the swimmer, the creatures --- */
const SEA=new T.Color(0x2f9db0),SEAN=new T.Color(0x123a58);let was=false,bub=0;
perFrame.push(dt=>{const on=area==='reef';
if(on!==was){was=on;reefG.visible=on;gogG.visible=on&&HERO===GUS;gogE.visible=on&&HERO===ERI;
if(!on){HERO.b.rotation.x=0;HERO.b.position.z=0;gogG.visible=gogE.visible=false;applyLook()}}
if(!on)return;
/* light: bright blue-green, fading to deeper blue at the edges */
const n=clamp(nf,0,1);scene.fog.color.copy(SEA).lerp(SEAN,n);scene.fog.near=11;scene.fog.far=34;R.setClearColor(scene.fog.color);
hemi.color.setHex(0xdcf6ff);hemi.groundColor.setHex(0x4a8088);hemi.intensity=lerp(.66,.4,n);dl.color.setHex(0xfff4dc);dl.intensity=lerp(.48,.2,n);fill.intensity=.1;
brightM.uniforms.th.value=.95;compM.uniforms.k.value=.1;compM.uniforms.warm.value=0;skyGrp.visible=false;rain.visible=false;rainbow.visible=false;flies.forEach(f=>f.g.visible=false);
caust.offset.set(Math.sin(now*.21)*.06+now*.008,Math.cos(now*.17)*.06);glintT.offset.set(-now*.014,Math.sin(now*.3)*.03);
/* diving */
let want=0;if(dive){dive.t+=dt;const k=dive.t/dive.len;want=Math.sin(Math.min(1,k)*Math.PI);
if(dive.f&&k>=.5&&!dive.got){dive.got=1;const f=dive.f;dive=null;want=0;if(flowers.includes(f)&&f.st!=='held')takeSample(f);else mode='play'}
else if(k>=1){dive=null;if(mode==='busy')mode='play'}}
deep+=(want-deep)*Math.min(1,dt*7);
ouch-=dt;if(deep>.6&&ouch<=0&&urchins.some(u=>Math.hypot(u.x-pl.x,u.z-pl.z)<1.3)){ouch=3;sfx.hmph();hint('Ouch! Prickly!',2);if(dive)dive={t:dive.len*.75,len:dive.len}}
if(HERO===GUS){gogG.visible=true;Object.values(GUS.hats).forEach(h=>h.visible=false)}else{gogE.visible=true;HERO.hat&&(HERO.hat.visible=false)}
/* stretched out flat on the water, legs kicking */
const A=HERO,mv=Math.hypot(pl.vx,pl.vz)/4,kick=now*(5+mv*7),b=A.b,lie=pl.pose==='show'?.75:SWIM_LIE+deep*.35;
b.rotation.x=lie;b.position.set(0,SWIM_Y+Math.sin(now*2)*.05,SWIM_Z);
/* as deep as the dive asks, but no further than what lies under him; he lifts quickly and settles gently */
let clear=clearance(pl.x,pl.z,pl.ang,lie);
crabs.forEach(c=>{const q=c.g.position;if(Math.hypot(q.x-pl.x,q.z-pl.z)<1.3)clear=Math.max(clear,RF.floor+.7+.9)});
if(tur&&Math.hypot(turtle.position.x-pl.x,turtle.position.z-pl.z)<1.8)clear=Math.max(clear,turtle.position.y+.6+.7);
const ride=Math.max(clear,-deep*(dive&&dive.f?2.5:1.9));rideY+=(ride-rideY)*Math.min(1,dt*(ride>rideY?16:8));A.g.position.y=rideY;A.g.visible=true;
if(A===GUS){A.feet[0].position.set(-.27,.02+Math.max(0,Math.sin(kick))*.1,-.25+Math.sin(kick)*.3);A.feet[1].position.set(.27,.02+Math.max(0,-Math.sin(kick))*.1,-.25-Math.sin(kick)*.3);
if(pl.pose!=='show')A.arms.forEach((a,i)=>{const s=i?1:-1;a.position.set(s*(.62+Math.sin(now*3+i)*.08*mv),1.3+Math.sin(now*3+i*3)*.25,.35)});A.reachArms();A.head.rotation.x=-.45;A.bend();A.shadow.visible=false}
else{A.legs[0].rotation.x=Math.sin(kick)*.6;A.legs[1].rotation.x=-Math.sin(kick)*.6;if(pl.pose!=='show')A.arms.forEach((a,j)=>{a.rotation.x=-2.3+Math.sin(now*3+j*3)*.4;a.rotation.z=(j?1:-1)*.5});A.hd.rotation.x=-.6;A.shadow.visible=false}
bub-=dt;if(bub<=0){bub=deep>.3?.08:.5;const q=A.g.position;burst(q.x+Math.sin(pl.ang)*.6,q.y+.3,q.z+Math.cos(pl.ang)*.6,0xdff8ff,deep>.3?3:1,{spd:.3,up:1.6,life:.7,g:-1,sz:.45})}
/* creatures */
const seen=swim(dt);if(seen&&deep>.6)nameIt(seen.n);
if(deep>.6&&crabs.some(c=>Math.hypot(c.g.position.x-pl.x,c.g.position.z-pl.z)<2.4))nameIt('Crab');
crabs.forEach((c,i)=>{const q0=rAt(c.x,c.z),close=Math.hypot(q0.x-pl.x,q0.z-pl.z)<2.2;c.t-=dt;
if(close&&c.t<.4){c.t=1;c.v=(Math.hypot(c.x+1-c.hx,c.z-c.hz)<3?1:-1)*3}else if(c.t<=0){c.t=rand(1.5,4);c.v=c.v?0:(c.x>c.hx?-1:1)*.8}
c.x=clamp(c.x+c.v*dt,c.hx-2.5,c.hx+2.5);const q=rAt(c.x,c.z);c.g.position.set(q.x,RF.floor,q.z);c.g.rotation.y=CYAW;
c.legs.forEach((l,k)=>l.rotation.x=c.v&&c.t>0?Math.sin(now*22+k*1.7)*.4:0)});
if(tur){tur.t+=dt/22;const k=tur.t,x=-13+k*26,z=2.6-Math.sin(k*Math.PI)*1.6,q=rAt(x,z);turtle.position.set(q.x,-1.55+Math.sin(now*2.3+2)*.08,q.z);
turtle.rotation.set(Math.sin(now*2.3)*.05,CYAW+Math.PI/2+Math.cos(k*Math.PI)*.19,0,'YXZ');TURTLE.swim(now);
if(!tur.seen&&Math.abs(x)<6&&mode==='play'){tur.seen=true;if(!S.q.turtle){S.q.turtle=S.day;save(true);banner('A Sea Turtle!','Hardly anyone sees one');sfx.magic()}}
if(k>=1){tur=null;turtle.visible=false}}});
onSeason.push(()=>{if(dive){dive=null;mode='play'}});
