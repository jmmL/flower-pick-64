/* ===== the coral reef: a bay off the meadow, seen with a mask and snorkel =====
   The reef is its own place (area 'reef'), a long way from the island, so nothing of the island is drawn
   while you swim and nothing of the reef is drawn while you walk. Gus floats at height 0 over a sandy
   floor. Positions below are written as (x across the screen, z towards you). */
const RF={x:0,z:640,r:13,floor:-3.2},rAt=(x,z)=>rvA(RF.x,RF.z,x,z);
const BAY={x:23,z:44},SHORE=shoreAt(62.4,4),PRICE=60;
const hasMask=()=>!!S.q.snork||(playAs==='erika'&&!S.ng);

/* --- three seaweeds to pick --- */
[{id:'padina',name:"Peacock's Tail",lat:'Padina pavonica',r:1,s:'b',col:0xf0e2b4,cen:0x9a8a4a,cm:8,where:'On the floor of the coral reef',desc:'A seaweed rolled into little fans, striped like a peacock feather.'},
{id:'wineglass',name:"Mermaid's Wineglass",lat:'Acetabularia acetabulum',r:2,s:'b',col:0xa8f4d0,cen:0x5ac8a0,cm:5,where:'In a sunny clearing of the reef',desc:'A tiny green parasol on a thin white reef_stalk. The whole plant is one single cell.'},
{id:'harpoon',name:'Harpoon Weed',lat:'Asparagopsis armata',r:3,s:'b',col:0xff5a98,cen:0xffb0cc,cm:14,where:'Tucked behind the far rocks of the reef',desc:'Feathery pink tufts with little hooks that catch on whatever swims past.'}
].forEach(s=>{s.sea=1;SP.push(s);SPI[s.id]=s;buildFlora(s)});
Object.assign(HINTS,{padina:'Peacocks would be jealous of something that lives under the sea.',wineglass:'Do mermaids have parties? Something down there looks ready for one.',harpoon:'Pink, feathery and shy. Have you looked behind all the rocks?'});

const reefG=new T.Group();reefG.visible=false;scene.add(reefG);
/* --- the lie of the sea floor: deep and level, rising to a beach towards the shore (+z, the bottom of the screen) --- */
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const floorY=(x,z)=>RF.floor+smooth((z-4)/9)*3.15+smooth((z-13)/4)*.5;/* reef coordinates */
const toReef=(x,z)=>{const X=x-RF.x,Z=z-RF.z;return{x:X*CYc-Z*CYs,z:X*CYs+Z*CYc}};
const WATER=-.25;let SHORELINE=4;while(floorY(0,SHORELINE)<WATER)SHORELINE+=.05;

/* sunlight broken by the surface into a moving net, laid over the sand and the rocks */
const causT=ctex(256,256,g=>{g.fillStyle='#000';g.fillRect(0,0,256,256);let s=9;const r=()=>(s=s*16807%2147483647)/2147483647;
g.lineCap='round';for(const[w,c]of[[9,'rgba(255,255,255,.16)'],[3,'rgba(255,255,255,.75)']]){s=9;g.strokeStyle=c;g.lineWidth=w;for(let i=0;i<46;i++){const x=r()*256,y=r()*256,q=13+r()*17;for(const dx of[-256,0,256])for(const dy of[-256,0,256]){g.beginPath();for(let k=0;k<=6;k++){const a=k/6*Math.PI*2,d=q*(.7+.5*((i*7+k%6*3)%5)/5);k?g.quadraticCurveTo(x+dx+Math.cos(a-.5)*d*.8,y+dy+Math.sin(a-.5)*d*.8,x+dx+Math.cos(a)*d,y+dy+Math.sin(a)*d):g.moveTo(x+dx+d,y+dy)}g.stroke()}}}});
const causU={value:new T.Vector2()};
function sunlit(m){m.onBeforeCompile=s=>{s.uniforms.uCs={value:causT};s.uniforms.uOff=causU;
s.vertexShader='varying highp vec3 vCs;\n'+s.vertexShader.replace('#include <project_vertex>',`{vec4 w=modelMatrix*vec4(transformed,1.);vCs=vec3(w.x,w.z-${RF.z}.,w.y);}\n#include <project_vertex>`);
s.fragmentShader='uniform sampler2D uCs;uniform highp vec2 uOff;varying highp vec3 vCs;\n'+s.fragmentShader.replace('#include <tonemapping_fragment>',`{highp vec2 p=vCs.xy*.17;float c=texture2D(uCs,p+uOff).r*.6+texture2D(uCs,p*1.37-uOff.yx+.37).r*.4;
gl_FragColor.rgb+=vec3(.28,.4,.3)*c*(.3+diffuseColor.g*.5)*(1.-smoothstep(-.45,-.2,vCs.z));}\n#include <tonemapping_fragment>`)};return m}

/* sand: pale in the shallows, cooler further down, dry and warm on the beach */
const sandTex=ctex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);const all=f=>{for(const dx of[-256,0,256])for(const dy of[-256,0,256])f(dx,dy)};
g.lineCap='round';for(let i=0;i<34;i++){const x=rnd()*256,y=rnd()*256,w=20+rnd()*34;g.strokeStyle='rgba(176,140,88,.22)';g.lineWidth=3+rnd()*3;all((dx,dy)=>{g.beginPath();g.moveTo(x+dx-w,y+dy);g.quadraticCurveTo(x+dx,y+dy-7,x+dx+w,y+dy);g.stroke()})}
for(let i=0;i<900;i++){const x=rnd()*256,y=rnd()*256,q=.6+rnd()*1.3;g.fillStyle=['rgba(150,110,70,.35)','rgba(255,255,255,.9)','rgba(200,130,110,.35)'][i%3];all((dx,dy)=>{g.beginPath();g.arc(x+dx,y+dy,q,0,7);g.fill()})}},22,22);
{const g=new T.PlaneGeometry(90,90,60,60).rotateX(-Math.PI/2),p=g.attributes.position,col=[],C=new T.Color(),deepC=new T.Color(0x8cbca8),pale=new T.Color(0xd0d0a4),dry=new T.Color(0xe4c088),wet=new T.Color(0xb08c60);
for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=floorY(x,z);p.setY(i,y);C.copy(deepC).lerp(pale,smooth((y-RF.floor)/2));C.lerp(wet,smooth((y+.6)/.3));C.lerp(dry,smooth((y+.12)/.2));col.push(C.r,C.g,C.b)}
g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
const f=M(g.rotateY(CYAW).translate(RF.x,0,RF.z),sunlit(L(0xffffff,{map:sandTex,vertexColors:true})));f.receiveShadow=true;reefG.add(f)}
/* a flat strip in reef coordinates, for things that lie along the shore */
const strip=(w,z0,z1,y,mat)=>{const g=new T.PlaneGeometry(w,z1-z0).rotateX(-Math.PI/2).translate(0,y,(z0+z1)/2).rotateY(CYAW).translate(RF.x,0,RF.z),m=M(g,mat);reefG.add(m);return m};
/* the surface: a thin sheet of glints between you and everything below, ending at the beach */
const glintT=causT.clone();glintT.needsUpdate=true;glintT.repeat.set(5,3.5);
strip(60,-30,SHORELINE,WATER,B(0x9af0ff,{map:glintT,transparent:true,opacity:.05,depthWrite:false,blending:T.AdditiveBlending})).renderOrder=6;
/* the little waves breaking on the sand: the way out */
const reefFoam=(()=>{const t=ctex(256,32,g=>{g.clearRect(0,0,256,32);g.fillStyle='rgba(255,255,255,.95)';for(let x=0;x<256;x+=4){const h=7+5*Math.sin(x/256*Math.PI*10)+3*Math.sin(x/256*Math.PI*26+1);g.beginPath();g.ellipse(x,16,4,Math.max(1,h/2),0,0,7);g.fill()}g.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<120;i++){g.beginPath();g.arc(rnd()*256,2+rnd()*8,1+rnd()*1.5,0,7);g.fill()}},6,1);
return[0,1,2].map(i=>{const g=new T.PlaneGeometry(44,.6).rotateX(-Math.PI/2).rotateY(CYAW),m=M(g,B(0xffffff,{map:t,transparent:true,depthWrite:false}));reefG.add(m);m.renderOrder=7;return m})})();
/* a towel and a few pebbles left on the sand */
{const towelT=ctex(64,128,c=>{['#ef5a4a','#fff6e6','#f4c23c','#fff6e6','#ef5a4a'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(i*12.8,0,13,128)})}),g=new T.PlaneGeometry(1.5,2.3,6,8).rotateX(-Math.PI/2).rotateY(.35),p=g.attributes.position;
for(let i=0;i<p.count;i++)p.setY(i,floorY(2.6+p.getX(i),13.4+p.getZ(i))+.05);g.computeVertexNormals();
reefG.add(M(g.translate(2.6,0,13.4).rotateY(CYAW).translate(RF.x,0,RF.z),L(0xffffff,{map:towelT,side:T.DoubleSide})))}
/* shafts of sunlight slanting down through the water */
const shafts=(()=>{const t=ctex(32,128,g=>{const a=g.createLinearGradient(0,0,0,128);a.addColorStop(0,'rgba(255,255,255,.9)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;for(let x=0;x<32;x++){g.globalAlpha=Math.pow(Math.sin((x+.5)/32*Math.PI),2);g.fillRect(x,0,1,128)}});
return[[-8,-6],[-3,-10],[2,-4],[6,-9],[9,0],[-6,2]].map(([x,z],i)=>{const q=rAt(x,z),m=M(new T.PlaneGeometry(.7+(i%3)*.35,3.2),B(0xd8fff0,{map:t,transparent:true,opacity:.09,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false}));m.position.set(q.x,-1.75,q.z);m.rotation.set(0,CYAW,-.35,'YXZ');m.renderOrder=5;reefG.add(m);return m})})();

/* --- what is kept clear: seaweeds, washed-up shells and the crabs' walks --- */
const WEEDS=[['padina',-5,4.5],['padina',1.5,3],['padina',6,3.6],['padina',-.5,-6.5],['wineglass',-5.4,-4.2],['wineglass',5.2,-4.8],['harpoon',.8,-8.9]];
const SHELL_SPOTS=[[-3.2,1.2],[3.8,-2.2],[-1,6],[-5.8,3.2],[1.2,-4.4],[4.6,6],[-2.6,-6],[.2,-1.4],[-5,-7.4],[6.6,-2]];
const CRABS=[[-2,1.5],[5.5,-.6]];
const taken=[],take=(x,z,r,k)=>taken.push({x,z,r,k});
WEEDS.forEach(([,x,z])=>take(x,z,.6,'weed'));SHELL_SPOTS.forEach(([x,z])=>take(x,z,.4,'shell'));CRABS.forEach(([x,z])=>{for(let d=-2.5;d<=2.5;d+=1)take(x+d,z,.55,'crab')});take(-2.5,2,.55,'weed');/* and a patch for a New Game+ flower */

/* --- how high everything stands: one grid for the sand, one for what stands on it --- */
const CELL=.2,GN=170,G0=CELL*GN/2,sandH=new Float32Array(GN*GN),rockH=new Float32Array(GN*GN).fill(-9),tops=new Float32Array(GN*GN).fill(-9),fishH=new Float32Array(GN*GN).fill(-9);
for(let j=0;j<GN;j++)for(let i=0;i<GN;i++){const q=toReef(RF.x-G0+(i+.5)*CELL,RF.z-G0+(j+.5)*CELL);sandH[j*GN+i]=floorY(q.x,q.z)}
const cellAt=(wx,wz)=>{const i=Math.floor((wx-RF.x+G0)/CELL),j=Math.floor((wz-RF.z+G0)/CELL);return i<0||j<0||i>=GN||j>=GN?-1:j*GN+i};
/* paint every triangle of these meshes onto a grid */
function mark(root,grid){const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();root.updateWorldMatrix(true,true);root.traverseVisible(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position,I=m.geometry.index,n=I?I.count:p.count;
for(let t=0;t<n;t+=3){[a,b,c].forEach((v,k)=>v.fromBufferAttribute(p,I?I.getX(t+k):t+k).applyMatrix4(m.matrixWorld));const s=Math.max(1,Math.ceil(Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a))/CELL*1.4));
for(let i=0;i<=s;i++)for(let j=0;j<=s-i;j++){const u=i/s,v=j/s,w=1-u-v,k=cellAt(a.x*w+b.x*u+c.x*v,a.z*w+b.z*u+c.z*v),y=a.y*w+b.y*u+c.y*v;if(k>=0&&y>grid[k])grid[k]=y}}})}

/* --- rocks: rounded pink granite piled up as in Corsica to the west, pale layered limestone ledges as in Crete
   to the east, and open sand running between them --- */
const reef_rockM=sunlit(L(0xffffff,{vertexColors:true})),rocks=new T.Group();reefG.add(rocks);
const knob=(x,y,z,s)=>Math.sin(x*2.3+y*1.1+s)*Math.sin(y*2.7-z*1.7+s*2)*Math.sin(z*2.1+x*1.4+s*3);
function rockGeo(granite,rx,ry,rz,turnY,s){const g=new T.IcosahedronGeometry(1,Math.max(rx,rz)<.5?1:3),p=g.attributes.position,nor=[],col=[],C=new T.Color(),v=new T.Vector3();
const base=new T.Color(granite?[0xd07c58,0xbc6a50,0xd48e68][s%3]:[0xd4c08c,0xc0aa78,0xe0d0a0][s%3]),sq=a=>Math.sign(a)*Math.pow(Math.abs(a),granite?.88:.62);
const turf=new T.Color(s%2?0x4e5c24:0x80581e),lilac=new T.Color(0x9c4078),shade=new T.Color(granite?0x60403c:0x5c5444);
for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const n1=knob(v.x*1.4,v.y*1.4,v.z*1.4,s),n2=knob(v.x*3.6,v.y*3.6,v.z*3.6,s+4),f=1+(granite?.16*n1+.04*n2:.24*n1+.14*n2);
let x=sq(v.x),y=sq(v.y),z=sq(v.z);if(!granite)y+=(Math.round(y*3.2)/3.2-y)*.7;p.setXYZ(i,x*f*rx,y*f*ry,z*f*rz)}
if(!granite)g.computeVertexNormals();
for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),h=y/ry;
/* limestone is coloured a whole facet at a time, granite point by point */
const k=granite?i:i-i%3,qx=(p.getX(k)+p.getX(granite?k:k+1)+p.getX(granite?k:k+2))/3,qy=(p.getY(k)+p.getY(granite?k:k+1)+p.getY(granite?k:k+2))/3,qz=(p.getZ(k)+p.getZ(granite?k:k+1)+p.getZ(granite?k:k+2))/3;
C.copy(base);if(!granite&&Math.abs(Math.sin((qy/ry)*7+s))<.22)C.lerp(shade,.45);
C.lerp(shade,smooth((-qy/ry)*1.1));
C.lerp(turf,(granite?.8:.6)*smooth((knob(qx*1.6,qy*1.6,qz*1.6,s+7)-.04)*5)*smooth((qy/ry-.1)*2.5));
C.lerp(lilac,(granite?.7:.5)*smooth((knob(qx*2.2,qy*2.2,qz*2.2,s+11)-.18)*7)*smooth((.45-qy/ry)*3));
if(granite){const d=Math.abs(Math.sin(i*91.7+s))*43758.5%1;if(d>.9)C.lerp(shade,.22);else if(d<.08)C.lerp(new T.Color(0xfff4e8),.25);v.set(x/rx/rx,y/ry/ry,z/rz/rz).normalize();nor.push(v.x,v.y,v.z)}
else{const nn=g.attributes.normal;v.set(x/rx/rx,y/ry/ry,z/rz/rz).normalize();v.x+=nn.getX(i)*1.4;v.y+=nn.getY(i)*1.4;v.z+=nn.getZ(i)*1.4;v.normalize();nn.setXYZ(i,v.x,v.y,v.z)}
col.push(C.r,C.g,C.b)}
g.setAttribute('color',new T.Float32BufferAttribute(col,3));if(granite)g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
return g.rotateY(turnY)}
const rockParts=[];let rockN=0;
/* x, z, half sizes, how far its middle sits above the sand */
function stone(granite,x,z,rx,ry,rz,up=ry*.5,turnY=rnd()*6){const q=rAt(x,z);rockParts.push(rockGeo(granite,rx,ry,rz,turnY+CYAW,++rockN).translate(q.x,floorY(x,z)+up,q.z))}
const reef_G=1,Lm=0;
/* granite tors: big rounded blocks leaning on one another */
[[-9.4,-2.2,1.9,1.3,1.7],[-10.3,-.2,1.1,.9,1.1],[-8.3,-3.8,1,.75,1],
 [-8.6,-7.8,2.2,1.4,1.9],[-6.8,-9.4,1.3,1,1.2],[-10.2,-6.4,1.1,.9,1.2],
 [-9.8,4,1.5,1,1.3],[-8.4,5.2,.8,.6,.8],[-2.6,-3.3,1.15,.75,1],[-3.5,-2.6,.6,.45,.6],
 [-3.4,-10.8,1.7,1.1,1.4],[-12,1.8,1.4,1.2,1.5]].forEach(a=>stone(reef_G,...a));
stone(reef_G,-9.5,-2.4,1,.7,.9,1.9);stone(reef_G,-8.4,-7.9,1.2,.75,1,2);stone(reef_G,-3.3,-10.7,.8,.5,.8,1.5);
/* limestone: flat slabs stepped one on another */
const ledge=(x,z,rx,ry,rz,t,steps)=>{for(let k=0;k<steps;k++)stone(Lm,x+k*.25*Math.sin(t),z-k*.35,rx*(1-k*.24),ry*(1-k*.12),rz*(1-k*.22),ry*.45+k*ry*.85,t+k*.2)};
ledge(3.6,-11.3,3,.8,1.6,.15,3);ledge(8.2,-7.4,2.2,.85,1.8,-.6,3);ledge(10,-1.4,1.7,.7,2,.2,2);ledge(9.4,4.8,1.6,.55,1.2,.4,2);
ledge(3.6,.6,1,.45,.75,-.3,2);ledge(.2,-12.6,2,.7,1.2,0,2);ledge(12,-5,1.6,.9,1.8,.7,2);ledge(6.6,-10.4,1.4,.7,1.1,.3,1);
/* pebbles and fallen chips at their feet */
[[-6.9,-1.4],[-7,-5.8],[-6.4,-10],[-8,3.4],[-10.6,6],[-1.2,-3],[-1.6,-10.2],[6,-9.2],[7.6,-4.6],[7.9,-.2],[7.4,5.6],[2.4,.4],[4.9,.9],[1.4,-10],[-11.4,-3.8],[11,2.6]].forEach(([x,z],i)=>{for(let k=0;k<4;k++){const a=k*2.4+i,d=.15+k*.22,s=.16+rnd()*.2,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(!taken.some(t=>Math.hypot(t.x-px,t.z-pz)<t.r+s))stone(x<0?reef_G:Lm,px,pz,s*1.2,s*.8,s,s*.3)}});
/* and on the beach */
[[-3.4,12.4,.22],[-2.9,12.8,.15],[5.2,12.2,.3],[-7,12.6,.35],[7.8,11.8,.2],[.4,13.6,.12]].forEach(([x,z,s])=>stone(x<0?reef_G:Lm,x,z,s*1.3,s*.7,s,s*.25));
/* pebbles throw no shadow worth drawing */
for(const big of[true,false]){const m=M(merge(rockParts.filter(g=>g.attributes.position.count>500===big)),reef_rockM);m.receiveShadow=true;m.castShadow=big;rocks.add(m)}
mark(rocks,rockH);
const reef_ground=k=>Math.max(sandH[k],rockH[k]);

/* --- settling things on the sand or on a rock without their going into anything --- */
const decor=new T.Group();reefG.add(decor);
/* Look outwards from (x,z) for a place where g fits: no point of it inside rock or sand, and clear of everything
   already there. `on` is 'rock' or 'sand'. Returns whether it found one. */
function settle(g,x,z,on,o={}){const pts=[],v=new T.Vector3();let R_=0,H_=0;g.position.set(0,0,0);g.rotation.y+=CYAW;g.updateMatrixWorld(true);
g.traverse(m=>{if(!m.isMesh)return;const p=m.geometry.attributes.position,step=Math.max(1,Math.floor(p.count/40));for(let i=0;i<p.count;i+=step){v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld);pts.push(v.x,v.y,v.z);R_=Math.max(R_,Math.hypot(v.x,v.z));H_=Math.max(H_,v.y)}});
const r=o.r??R_,base=o.base??.16;
for(let n=0;n<420;n++){const a=n*2.4,d=.16*Math.sqrt(n),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,q=rAt(px,pz),k=cellAt(q.x,q.z);if(k<0)continue;
const onRock=rockH[k]>sandH[k]+.3;if(onRock!==(on==='rock'))continue;
const y=reef_ground(k)-(on==='rock'?.05:.02);if(y+H_>(o.ceil??-.55))continue;
if(taken.some(t=>Math.hypot(t.x-px,t.z-pz)<t.r+r+.04&&!(o.urchin&&t.k==='urchin'&&Math.hypot(t.x-px,t.z-pz)>.5))||o.urchin&&taken.some(t=>(t.k==='weed'||t.k==='shell')&&Math.hypot(t.x-px,t.z-pz)<1.6))continue;
/* it must sit on something, not hang over an edge */
let ok=true;for(let e=0;e<8&&ok;e++){const j=cellAt(q.x+Math.cos(e*.785)*.22,q.z+Math.sin(e*.785)*.22);if(reef_ground(j)<y-.3||reef_ground(j)>y+(o.urchin?.4:.3))ok=false}
for(let i=0;i<pts.length&&ok;i+=3){if(pts[i+1]<base)continue;const j=cellAt(q.x+pts[i],q.z+pts[i+2]);if(j>=0&&reef_ground(j)>y+pts[i+1])ok=false}
if(!ok)continue;g.position.set(q.x,y,q.z);decor.add(g);take(px,pz,r,o.urchin?'urchin':'thing');return true}
return false}

/* --- corals, sponges and anemones --- */
const limb=(g,a,b,r,mat)=>{const d=new T.Vector3().subVectors(b,a),m=prop(g,new T.CylinderGeometry(r*.75,r,d.length(),6),mat,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())},V=(x,y,z)=>new T.Vector3(x,y,z);
/* every branch keeps to its own slice of the fan, which it halves between its two children, so none can cross */
const red=L(0xf0402c),white=L(0xfff0e8);
const coral=()=>{const g=new T.Group(),br=(p,lo,hi,zlo,zhi,h,r,n)=>{const a=(lo+hi)/2,b=(zlo+zhi)/2,q=V(p.x+Math.tan(a)*h,p.y+h,p.z+Math.tan(b)*h);limb(g,p,q,r,red);if(!n){prop(g,Sph(r*1.5,6,4),white,q.x,q.y,q.z);return}
const x=n%2;br(q,x?lo:lo,x?a:hi,x?zlo:zlo,x?zhi:b,h*.82,r*.74,n-1);br(q,x?a:lo,hi,x?zlo:b,zhi,h*.82,r*.74,n-1)};br(V(0,0,0),-.75,.75,-.6,.6,.36,.11,3);return g};
const gorgonian=(col,s)=>{const g=new T.Group(),m=L(col),br=(p,lo,hi,h,r,n)=>{const a=(lo+hi)/2,y=p.y+h,q=V(p.x+Math.tan(a)*h,y,0);limb(g,p,q,r,m);if(!n)return;br(q,lo,a,h*.84,r*.74,n-1);br(q,a,hi,h*.84,r*.74,n-1)};
br(V(0,0,0),-1,1,.42,.085,4);g.scale.setScalar(s);return g};
const orange=L(0xff8a14),yellow=L(0xffd838),cup=new T.CylinderGeometry(.14,.09,.3,9),lip=new T.TorusGeometry(.11,.035,6,10).rotateX(Math.PI/2);
const cups=()=>{const g=new T.Group();for(let i=0;i<7;i++){const a=i*2.4,r=.27*Math.sqrt(i),px=Math.cos(a)*r,pz=Math.sin(a)*r,h=.14+(6-i)*.03;prop(g,cup,orange,px,h,pz);prop(g,lip,yellow,px,h+.15,pz)}return g};
const cush=L(0x9aa850),bud=L(0xd8d478);
const cushion=s=>{const g=new T.Group();prop(g,Sph(.8,16,10),cush,0,.1,0).scale.y=.62;for(let i=0;i<34;i++){const a=i*2.4,v=Math.sqrt((i+.5)/34)*.74;prop(g,Sph(.13,6,4),bud,Math.cos(a)*v,.1+Math.sqrt(Math.max(0,.64-v*v))*.62,Math.sin(a)*v)}g.scale.setScalar(s*.75);return g};
const spo=L(0xffc21e),hole=L(0x6a4a10);
const sponge=()=>{const g=new T.Group();[[0,0,1],[.36,.22,.7],[-.32,.26,.55]].forEach(([a,b,h])=>{prop(g,new T.CylinderGeometry(.17,.12,h,9),spo,a,h/2,b);prop(g,new T.CircleGeometry(.11,9).rotateX(-Math.PI/2),hole,a,h+.01,b)});return g};
const green=L(0x8ed850),violet=L(0xc060e8),reef_stalk=L(0x8a6a50);
const anemone=()=>{const g=new T.Group();prop(g,Sph(.3,10,8),reef_stalk,0,.08,0).scale.y=.5;for(let i=0;i<26;i++){const a=i*2.4,v=(i+1)/26,p=V(Math.cos(a)*v*.22,.16,Math.sin(a)*v*.22),q=V(Math.cos(a)*(.22+v*.42),.68-v*.34+rnd()*.12,Math.sin(a)*(.22+v*.42));limb(g,p,q,.04,green);prop(g,Sph(.05,6,4),violet,q.x,q.y,q.z)}return g};

/* sea urchins: in clusters on the rocks, each on its own patch */
var urchins=[];{const um=[0x241830,0x46205a,0x6a2a1c].map(c=>L(c)),thorn=[0x241830,0x46205a,0x6a2a1c].map(c=>L(c,{opacity:0/* no ink line: see look.js */})),spine=new T.ConeGeometry(.022,.34,4).translate(0,.17,0),up=new T.Vector3(0,1,0),d=new T.Vector3();
const one=(n)=>{const g=new T.Group(),s=.95+rnd()*.4,m=um[n%3];prop(g,Sph(.17*s,10,8),m,0,.14*s,0).scale.y=.75;
for(let i=0;i<28;i++){const v=1-i/28*1.25,h=Math.sqrt(Math.max(0,1-v*v)),t=i*2.4,sp=prop(g,spine,thorn[n%3],0,.14*s,0);d.set(Math.cos(t)*h,v,Math.sin(t)*h);sp.quaternion.setFromUnitVectors(up,d);sp.scale.setScalar(s)}return g};
[[-8.6,-1],[-7.6,-7.2],[-9.6,3.6],[-2.4,-3],[3.6,.6],[9.4,-1.4],[2,-10],[7.6,-7],[-3,-10.4],[9.2,4.6]].forEach(([x,z],n)=>{for(let k=0;k<4;k++){const g=one(n+(k>2));if(settle(g,x+Math.cos(k*2.4)*.5,z+Math.sin(k*2.4)*.5,'rock',{urchin:1,r:.3,base:.34,ceil:-.7}))urchins.push({x:g.position.x,z:g.position.z})}})}
/* red coral and cups on the rocks, sea fans standing on the sand at their feet */
[[-8.6,-7.8],[8.2,-7.6],[-2.6,-3.3],[-9.8,4],[3,-10.6],[10,-1.4],[-9.4,-2.2]].forEach(([x,z])=>settle(coral(),x,z,'rock',{base:.3}));
[[-9,-8],[8.6,-7],[9.6,4.8],[-9,-2.4],[2.4,-10.8],[-3.4,-10.8],[3.8,.8],[10.2,-2],[-10,3.6]].forEach(([x,z])=>settle(cups(),x,z,'rock'));
[[2.8,-9,0xd8408a,1.1],[-6.6,-8,0xe85070,1],[6,-9,0xffc428,1.05],[-10.6,1.4,0xa850c0,.95],[10.4,2.6,0xe85070,.9],[-1.6,-10.4,0xffc428,.9],[9.4,-3.6,0xffb020,.8],[-7.2,-1.6,0xd8408a,.85],[0,-11,0xa850c0,1]].forEach(([x,z,c,s])=>settle(gorgonian(c,s),x,z,'sand'));
[[-6,1.8,1],[6.6,-3,1.1],[-4.6,-7,.9],[.6,-10,1.1],[-9.6,-4.8,1],[10,1,.9]].forEach(([x,z,s])=>settle(cushion(s),x,z,'sand'));
[[8,1.8],[-8.2,1.6],[-5.8,-9.4],[9.4,-4.4],[-7.6,6.4]].forEach(([x,z])=>settle(sponge(),x,z,'sand'));
[[6,-7.4],[-5.6,-2.4],[7,6.2],[-1.4,-8],[-8,-.2],[8.8,7]].forEach(([x,z])=>settle(anemone(),x,z,'sand'));
decor.traverse(m=>{if(m.isMesh)m.receiveShadow=true});weld(decor);
/* seagrass: meadows of long ribbons on open sand, swaying */
const sway=L(0xffffff,{vertexColors:true,side:T.DoubleSide,opacity:0/* no ink line */});sway.onBeforeCompile=grassM.onBeforeCompile;
const grass=(()=>{const blade=new T.PlaneGeometry(.11,1,1,5).translate(0,.5,0),p=blade.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);p.setXYZ(i,p.getX(i)*(y>.95?.45:1),y,y*y*.28)}blade.computeVertexNormals();const all=[];
[[-12.4,-8.6],[-12.6,6],[-6.4,8],[-11.8,-3],[1,-7.6],[4.4,-6.8],[12,-9],[12.6,0],[11.4,7],[-6,-12],[5,-12.6],[-2,8.6],[7.4,2.4],[-7,.6]].forEach(([x,z])=>{for(let i=0;i<16;i++){const a=i*2.4,d=.4*Math.sqrt(i),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,q=rAt(px,pz);
if(pz>8.8||taken.some(t=>Math.hypot(t.x-px,t.z-pz)<t.r+.35))continue;let clear=true;for(let e=0;e<8;e++){const j=cellAt(q.x+Math.cos(e*.785)*.55,q.z+Math.sin(e*.785)*.55);if(j>=0&&rockH[j]>sandH[j]+.1)clear=false}if(!clear)continue;
for(let k=0;k<6;k++){const g=blade.clone().scale(1,.55+rnd()*.75,1).rotateY(rnd()*6.3).translate(q.x+(rnd()-.5)*.3,floorY(px,pz),q.z+(rnd()-.5)*.3);all.push(tint(g,[0x3f9a3c,0x6cb83a,0x2f8250,0x98b840][k%4]))}}});
const g=merge(all),h=g.attributes.position;/* the sway is worked out from height above the blade's foot, so the mesh is set at the sand's depth */
g.translate(0,-RF.floor,0);const m=M(g,sway);m.position.y=RF.floor;reefG.add(m);return m})();

/* --- what a swimmer, a fish or a turtle must keep above --- */
mark(decor,tops);
for(let k=0;k<GN*GN;k++)tops[k]=Math.max(tops[k],rockH[k]);
fishH.set(tops);mark(grass,fishH);
for(let k=0;k<GN*GN;k++){fishH[k]=Math.max(fishH[k],sandH[k]);}
WEEDS.forEach(([,x,z])=>{for(let dx=-.4;dx<=.4;dx+=.15)for(let dz=-.4;dz<=.4;dz+=.15){const q=rAt(x+dx,z+dz),k=cellAt(q.x,q.z);fishH[k]=Math.max(fishH[k],floorY(x,z)+.75)}});
/* the swimmer as a few balls, measured on the standing figure: x, height, front, radius */
const BULK=[[0,.55,0,.6],[0,1.05,0,.6],[0,1.55,.1,.55],[-.27,.12,-.3,.3],[.27,.12,-.3,.3],[-.62,1.25,.35,.22],[.62,1.25,.35,.22]];
const SWIM_LIE=1.3,SWIM_Y=-.3,SWIM_Z=-.9,LIFT=.5;/* the most he rises over something before he has to go round it */
/* how high he must be, above his usual floating height 0, to clear everything under him */
function clearance(x,z,ang,lie,sand=true){const cl=Math.cos(lie),sl=Math.sin(lie),ca=Math.cos(ang),sa=Math.sin(ang);let need=-9;
for(const[bx,h,f,r]of BULK){const y=SWIM_Y+h*cl-f*sl,fw=SWIM_Z+h*sl+f*cl,wx=x+bx*ca+fw*sa,wz=z-bx*sa+fw*ca;
const i0=Math.floor((wx-r-RF.x+G0)/CELL),i1=Math.floor((wx+r-RF.x+G0)/CELL),j0=Math.floor((wz-r-RF.z+G0)/CELL),j1=Math.floor((wz+r-RF.z+G0)/CELL);
for(let j=Math.max(0,j0);j<=Math.min(GN-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(GN-1,i1);i++){const dx=RF.x-G0+(i+.5)*CELL-wx,dz=RF.z-G0+(j+.5)*CELL-wz,q=r*r-dx*dx-dz*dz;if(q>0)need=Math.max(need,(sand?Math.max(tops[j*GN+i],sandH[j*GN+i]):Math.max(tops[j*GN+i],RF.floor))+Math.sqrt(q)-y)}}
return need}
/* too tall to float over: slide along it, the way he would along a wall (never stopping him getting away) */
function reefSlide(o,x0,z0){const at=(x,z)=>clearance(x,z,o.ang,SWIM_LIE,false),/* the rising beach is not a wall */was=Math.max(LIFT,at(x0,z0))+.01,x=o.x,z=o.z;
if(at(x,z)<=was)return;if(at(x,z0)<=was)o.z=z0;else if(at(x0,z)<=was)o.x=x0;else{o.x=x0;o.z=z0}}

/* --- where the seaweeds grow: open patches of sand, so they stand out from the corals --- */
WEEDS.forEach(([id,x,z])=>{const q=rAt(x,z);hab(id,q.x,q.z,null,1,{y:floorY(x,z)})});

/* --- fish: one shape and one painted coat per kind, drawn in batches --- */
/* u runs from nose (0) to tail (1), v from belly (-1) to back (1) */
function fishGeo(len,deep,coat,tail,fin){const g=new T.SphereGeometry(.5,14,10).rotateX(Math.PI/2),p=g.attributes.position,col=[],C=new T.Color();
for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),u=.5-z,v=y*2/Math.max(.05,Math.sqrt(Math.max(0,1-4*z*z)));const k=u>.6?1-(u-.6)*1.7:1;p.setXYZ(i,x*deep*.42*len*k,y*deep*len*k,z*len);C.set(coat(u,clamp(v,-1,1)));col.push(C.r,C.g,C.b)}
g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
const flat=(pts,c)=>{const f=new T.BufferGeometry(),a=[];for(let i=1;i<pts.length-1;i++)for(const q of[pts[0],pts[i],pts[i+1]])a.push(0,q[1]*len,q[0]*len);f.setAttribute('position',new T.Float32BufferAttribute(a,3));f.computeVertexNormals();return tint(f,c)};
const parts=[g,flat([[-.42,0],[-.51,deep*.22],[-.62,deep*.46],[-.71,deep*.5],[-.68,deep*.28],[-.6,0],[-.68,-deep*.28],[-.71,-deep*.5],[-.62,-deep*.46],[-.51,-deep*.22]],tail),flat([[.18,deep*.44],[-.05,deep*.74],[-.32,deep*.3]],fin)];
for(const s of[-1,1]){parts.push(tint(Sph(.04*len,6,5).translate(s*deep*.14*len,deep*.1*len,.32*len),0xfffaf0),tint(Sph(.027*len,6,4).translate(s*(deep*.14+.022)*len,deep*.1*len,.332*len),0x181008))}
return merge(parts)}
const fishM=L(0xffffff,{vertexColors:true,side:T.DoubleSide});
const between=(u,a,b)=>u>a&&u<b;
const FISH=[
/* male ornate wrasse: green, a red head scribbled with blue, and a red-edged blue band behind the fin */
{n:'Ornate wrasse',c:1,len:1.5,deep:.3,tail:0x20c8c8,fin:0x3a9a70,how:'roam',y:-1.9,sp:1.2,coat:(u,v)=>u<.27?(Math.sin(v*11+u*26)>.55?0x2a80f0:0xe0482c):between(u,.33,.37)?0xe03a30:between(u,.37,.43)?0x2a6af0:between(u,.43,.47)?0xe03a30:v<-.5?0x8ad8a0:(Math.floor(u*18)+Math.floor((v+1)*4))%2?0x20a060:0x2cb878},
/* female: olive brown with five pale blue upright stripes */
{n:'Ornate wrasse',c:2,len:1.15,deep:.28,tail:0x20c8c8,fin:0x8a8a50,how:'roam',y:-2.2,sp:1.1,coat:(u,v)=>u>.25&&u<.82&&Math.sin((u-.25)*55)>.62?0x70b8e8:v<-.5?0xe0d8a8:0x86904a},
/* damselfish: dark brown, forked tail, hanging in a cloud; the little ones are electric blue */
{n:'Damselfish',c:12,len:.6,deep:.46,tail:0x3a3048,fin:0x2a2438,how:'cloud',at:[-2,-7],y:-1.3,sp:.5,coat:(u,v)=>v>.55?0x2e2638:(Math.floor((v+1)*6))%2?0x54423c:0x6a5448},
{n:'Young damselfish',c:7,len:.36,deep:.44,tail:0x60c0ff,fin:0x40a0ff,how:'cloud',at:[6,-6],y:-1.9,sp:.7,coat:()=>0x1e7cff},
/* salema: a silver shoal with golden pinstripes */
{n:'Salema',c:13,len:.85,deep:.33,tail:0xc8b860,fin:0xd8c870,how:'school',y:-1.5,sp:1.5,at:[5,-3],coat:(u,v)=>v>.6?0x8aa0a8:Math.sin(v*14)>.45?0xf0c030:0xd8e4e8},
/* saddled seabream: silver with a black spot ringed in white by the tail */
{n:'Saddled seabream',c:8,len:.7,deep:.4,tail:0x8a98a0,fin:0x9aa8b0,how:'school',y:-2,sp:1,at:[-4,2],coat:(u,v)=>between(u,.7,.84)&&v>-.1?0x14101c:between(u,.66,.88)&&v>-.3?0xffffff:v>.5?0x7a92a8:0xc8d8e4},
/* two-banded seabream: black collar and black tail band */
{n:'Two-banded seabream',c:3,len:1,deep:.46,tail:0xe0c850,fin:0x6a6a60,how:'roam',y:-2.4,sp:.7,coat:(u,v)=>between(u,.25,.36)||between(u,.78,.9)?0x1c1a22:v>.55?0x9a9a88:0xdcdcd0},
/* bogue: slim silver-green, in a big quick school near the top */
{n:'Bogue',c:18,len:.55,deep:.24,tail:0x9ab880,fin:0xc0d0a8,how:'school',y:-.95,sp:1.9,at:[-3,-6],coat:(u,v)=>v>.55?0x5a9068:v>.15&&v<.4?0xf0d858:v<-.3?0xffffff:0xbcdce8},
/* black shubunkin: a fancy goldfish, black with orange and white patches. One, roaming, by the rocks */
{n:'Black shubunkin',c:1,len:1.1,deep:.42,tail:0x1c1c20,fin:0xf0a050,how:'roam',y:-1.6,sp:.8,coat:(u,v)=>Math.sin(u*9+v*5)>.5?0xf08a30:Math.sin(u*6-v*7)>.62?0xf4f0e8:v>.4?0x2a2a30:0x161618},
/* red mullet, nosing along the sand */
{n:'Red mullet',c:2,len:.85,deep:.28,tail:0xf0a090,fin:0xe8c060,how:'floor',y:-2.95,sp:.5,coat:(u,v)=>v<-.4?0xfff0e0:Math.abs(v)<.14?0xf0d040:0xe06458}];
const dummy=new T.Object3D(),all_=[];
/* Each fish is placed in reef coordinates and remembers where it is, so nothing can make it jump through a rock.
   The school kinds follow a leader they never see: each keeps its own place in the group and they turn as one. */
FISH.forEach((k,n)=>{k.m=new T.InstancedMesh(fishGeo(k.len*1.3,k.deep,k.coat,k.tail,k.fin),fishM,k.c);k.m.frustumCulled=false;reefG.add(k.m);
const L_=k.len*1.3,hh=k.deep*L_*.62,hw=k.deep*L_*.24;
if(k.how==='school')k.lead={x:k.at[0],z:k.at[1],a:n,tx:k.at[0],tz:k.at[1]};
k.f=Array.from({length:k.c},(_,i)=>{const r=rnd(),a=rnd()*6.3,solo=k.how==='roam'||k.how==='floor';
/* a place in the school: a loose ball, longer than it is wide */
const g=i*2.4,rr=Math.sqrt((i+.5)/k.c),slot={x:Math.cos(g)*rr*L_*2.2,z:Math.sin(g)*rr*L_*3.2,y:(rnd()-.5)*.8};
const f={i,k,o:rnd()*6.3,slot,x:solo?(i-(k.c-1)/2)*9+(rnd()-.5)*4:k.at[0]+slot.x,z:solo?Math.cos(a)*r*6-2+(n%3):k.at[1]+slot.z,y:k.y,a,v:k.sp,t:0,tx:0,tz:0,L:L_,hh,hw};all_.push(f);return f})});
/* the lowest a fish this size may be at (x,z), heading a */
const CEIL=-.5;
function floorOf(f,x,z,a){const s=Math.sin(a),c=Math.cos(a);let h=-9;
for(const[along,side]of[[.55,0],[.25,1],[.25,-1],[0,0],[-.3,1],[-.3,-1],[-.68,0]]){const q=rAt(x+s*along*f.L+c*side*f.hw,z+c*along*f.L-s*side*f.hw),j=cellAt(q.x,q.z);if(j>=0&&fishH[j]>h)h=fishH[j]}
for(const c_ of crabs)if(Math.hypot(c_.x-x,c_.z-z)<.8+f.L*.5)h=Math.max(h,floorY(c_.x,c_.z)+.85);
return h+f.hh+.04}
/* a fish with nowhere open to go starts somewhere else */
const openWater=f=>{for(let n=0;n<60;n++){const x=rand(-9,9),z=rand(-9,4);if(floorOf(f,x,z,f.a)<Math.min(f.k.y,CEIL)){f.x=x;f.z=z;return}}};
const newSpot=f=>{for(let n=0;n<12;n++){const x=rand(-9,9),z=rand(-9,5);if(floorOf(f,x,z,0)<f.k.y+.6){f.tx=x;f.tz=z;return}}f.tx=0;f.tz=-5};
/* A fish is long and thin, so each is taken as a rod from nose to tail, as wide and as tall as its body. Two that
   meet slide over one another or to either side, whichever is the shorter way out. */
const rod=f=>{const s=Math.max(0,.5*f.L-f.hw),x=Math.sin(f.a)*s,z=Math.cos(f.a)*s;f.p=[f.x-x,f.z-z,f.x+x,f.z+z]};
/* from the point (px,pz) to the nearest point of a rod: how far, and which way */
const toRod=(px,pz,[ax,az,bx,bz])=>{const ex=bx-ax,ez=bz-az,t=clamp(((px-ax)*ex+(pz-az)*ez)/(ex*ex+ez*ez||1),0,1),x=px-ax-ex*t,z=pz-az-ez*t;return[Math.hypot(x,z),x,z]};
function apart(dt){all_.forEach(rod);const most=dt*5;
for(let i=0;i<all_.length;i++){const a=all_[i];for(let j=i+1;j<all_.length;j++){const b=all_[j],reach=(a.L+b.L)*.5,cx=b.x-a.x,cz=b.z-a.z;if(cx>reach||cx<-reach||cz>reach||cz<-reach)continue;
 const tall=a.hh+b.hh,dy=b.y-a.y,up=tall-Math.abs(dy);if(up<=0)continue;
 const wide=(a.hw+b.hw)*1.25,p=a.p,q=b.p;let near=1e9,nx=0,nz=0;
 /* from a to b: the nearest of each rod's ends to the other rod */
 for(const[e,o,sg]of[[p,q,-1],[q,p,1]])for(let k=0;k<4;k+=2){const[d,x,z]=toRod(e[k],e[k+1],o);if(d<near){near=d;nx=x*sg;nz=z*sg}}
 const side=(x,z)=>(p[2]-p[0])*(z-p[1])-(p[3]-p[1])*(x-p[0]),side2=(x,z)=>(q[2]-q[0])*(z-q[1])-(q[3]-q[1])*(x-q[0]);
 if(side(q[0],q[1])*side(q[2],q[3])<0&&side2(p[0],p[1])*side2(p[2],p[3])<0){near=0;nx=cx;nz=cz}/* right across each other */
 const across=wide-near;if(across<=0)continue;
 if(up/tall<across/wide){const h=Math.min(up,most)/2*(dy<0?-1:1);a.y-=h;b.y+=h}
 else{const l=Math.hypot(nx,nz),h=Math.min(across,most)/2,ux=l?nx/l:1,uz=l?nz/l:0;a.x-=ux*h;a.z-=uz*h;b.x+=ux*h;b.z+=uz*h}
 a.y=Math.min(CEIL,a.y);b.y=Math.min(CEIL,b.y)}}}
let settled=false;
function swim(dt){const gq=HERO.g.position,me=toReef(gq.x,gq.z);let near=null,nd=2.6;
if(!settled){settled=true;all_.forEach(f=>{if(floorOf(f,f.x,f.z,f.a)>CEIL)openWater(f);f.y=Math.max(f.k.y,floorOf(f,f.x,f.z,f.a))})}
FISH.forEach(k=>{const l=k.lead;if(!l)return;const d=Math.hypot(l.tx-l.x,l.tz-l.z);if(d<1){for(let n=0;n<8;n++){l.tx=rand(-8,8);l.tz=rand(-8,3.5);if(Math.hypot(l.tx-l.x,l.tz-l.z)>6)break}}
l.a=turn(l.a,Math.atan2(l.tx-l.x,l.tz-l.z),Math.min(1,dt*.8));l.x+=Math.sin(l.a)*k.sp*.75*dt;l.z+=Math.cos(l.a)*k.sp*.75*dt});
all_.forEach(f=>{const k=f.k;let wx,wz,wy=k.y+Math.sin(now*.9+f.o)*.18,speed;
if(k.how==='school'){const l=k.lead,s=Math.sin(l.a),c=Math.cos(l.a),tx=l.x+c*f.slot.x+s*f.slot.z,tz=l.z-s*f.slot.x+c*f.slot.z;
wx=s*k.sp*.75+(tx-f.x)*1.3;wz=c*k.sp*.75+(tz-f.z)*1.3;wy+=f.slot.y;speed=k.sp*1.6}
else if(k.how==='cloud'){const t=now*k.sp+f.o,tx=k.at[0]+Math.sin(t*.7+f.i)*1.8+Math.sin(t*1.9)*.4,tz=k.at[1]+Math.cos(t*.6+f.i*2.3)*1.3;wx=(tx-f.x)*1.4;wz=(tz-f.z)*1.4;wy=k.y+Math.sin(t*1.1+f.i)*.5;speed=1.4}
else{f.t-=dt;if(f.t<=0||Math.hypot(f.tx-f.x,f.tz-f.z)<.5){f.t=rand(4,10);newSpot(f)}const d=Math.hypot(f.tx-f.x,f.tz-f.z)||1;wx=(f.tx-f.x)/d*k.sp;wz=(f.tz-f.z)/d*k.sp;speed=k.sp}
/* they edge away from a swimmer */
const dx=f.x-me.x,dz=f.z-me.z,d=Math.hypot(dx,dz),close=Math.max(0,1-d/2.8)*(deep>.5?3:1.8);if(close&&d){wx+=dx/d*close;wz+=dz/d*close;speed+=close*.6}
if(d<nd&&Math.abs(f.y-gq.y)<2.6){nd=d;near=k}
/* rocks ahead: rise over them if there is water enough, and otherwise turn to whichever side is lower */
const ahead=floorOf(f,f.x+Math.sin(f.a)*(f.L*.5+.5),f.z+Math.cos(f.a)*(f.L*.5+.5),f.a);
if(ahead>CEIL){const look=b=>floorOf(f,f.x+Math.sin(b)*(f.L*.5+.8),f.z+Math.cos(b)*(f.L*.5+.8),b),side=look(f.a+1.1)<look(f.a-1.1)?1:-1,b=f.a+side*1.4;wx=Math.sin(b)*speed;wz=Math.cos(b)*speed}
const want=Math.hypot(wx,wz);if(want>.05)f.a=turn(f.a,Math.atan2(wx,wz),Math.min(1,dt*(ahead>CEIL?7:3.5)));
f.v+=(Math.min(want,speed)-f.v)*Math.min(1,dt*3);
const nx=f.x+Math.sin(f.a)*f.v*dt,nz=f.z+Math.cos(f.a)*f.v*dt,there=floorOf(f,nx,nz,f.a);
if((there<=CEIL||there<floorOf(f,f.x,f.z,f.a))&&nz<8&&Math.hypot(nx,nz)<12){f.x=nx;f.z=nz}else{f.a+=dt*5*(f.o>3?1:-1);if(Math.hypot(f.x,f.z)>=12||f.z>=8)f.a=turn(f.a,Math.atan2(-f.x,-4-f.z),dt*6)}
const low=Math.max(floorOf(f,f.x,f.z,f.a),ahead);f.y+=(Math.min(CEIL,Math.max(wy,low))-f.y)*Math.min(1,dt*(low>f.y?7:1.6))});
/* never through one another */
apart(dt);
/* nor through the swimmer: a line of him from toes to nose */
const hs=Math.sin(pl.ang-CYAW),hc=Math.cos(pl.ang-CYAW),gy=gq.y-.05;
all_.forEach(f=>{const along=clamp((f.x-me.x)*hs+(f.z-me.z)*hc,-1.1,1),cx=me.x+hs*along,cz=me.z+hc*along,dx=f.x-cx,dz=f.z-cz,d=Math.hypot(dx,dz),min=.72+f.hw+f.L*.2;
if(d<min&&Math.abs(f.y-gy)<.8+f.hh){const ux=d?dx/d:hc,uz=d?dz/d:-hs;const push=Math.min(min-d,dt*6);f.x+=ux*push;f.z+=uz*push}
if(tur){const s=Math.sin(tur.a),c=Math.cos(tur.a),on=clamp((f.x-tur.x)*s+(f.z-tur.z)*c,-1.2,2),cx=tur.x+s*on,cz=tur.z+c*on,ex=f.x-cx,ez=f.z-cz,e=Math.hypot(ex,ez),room=(on>1?.55:1.35)+f.hw+f.L*.2;
if(e<room&&Math.abs(f.y-tur.y)<.6+f.hh){const push=Math.min(room-e,dt*6),ux=e?ex/e:c,uz=e?ez/e:-s;f.x+=ux*push;f.z+=uz*push}}
f.y=Math.max(f.y,floorOf(f,f.x,f.z,f.a));
const q=rAt(f.x,f.z);dummy.position.set(q.x,f.y,q.z);dummy.rotation.set(0,f.a+CYAW+Math.sin(now*9*f.k.sp+f.o)*.1,0);dummy.updateMatrix();f.k.m.setMatrixAt(f.i,dummy.matrix)});
FISH.forEach(k=>k.m.instanceMatrix.needsUpdate=true);return near}

/* --- two crabs, and once in a long while a turtle --- */
const crabs=CRABS.map(([x,z],n)=>{const g=new T.Group(),{ball,limb,ss}=clay,shell=n?0xa8804a:0xd8582e,pale=n?0xd8c090:0xf4b080,dk=n?0x6a4a28:0x8a2c1c;
/* shell, arms, pincers and eye stalks are one skin */
const P=[ball([0,.25,0],[.41,.17,.3],shell)];
for(const s of[-1,1])P.push(limb([s*.27,.2,.18],[s*.47,.22,.34],.07,.06,shell,{k:.04}),ball([s*.45,.26,.44],[.11,.1,.13],shell,{k:.03}),
 limb([s*.48,.3,.51],[s*.53,.38,.66],.058,.04,shell,{k:.025}),limb([s*.53,.38,.66],[s*.39,.37,.77],.04,.012,pale,{k:.02}),limb([s*.43,.2,.52],[s*.36,.2,.73],.046,.012,shell,{k:.02}),
 limb([s*.1,.34,.22],[s*.13,.48,.28],.035,.03,shell,{k:.035}));
const belly=new T.Color(pale),spot=new T.Color(dk);
g.add(M(clay.mesh(P,{cell:.028,paint:(c,x,y,z)=>{if(z<.3){c.lerp(belly,ss(.19,.13,y));for(const[a,b,r]of[[0,-.08,.08],[.2,.04,.055],[-.22,0,.06],[.08,.13,.04]])if(y>.3)c.lerp(spot,.6*ss(1.1,.7,Math.hypot(x-a,z-b)/r))}}}),clay.skin));
for(const s of[-1,1]){prop(g,Sph(.058,10,8),B(0xfffaf0),s*.135,.5,.29);prop(g,Sph(.033,8,6),eyeM,s*.14,.505,.335)}
/* jointed legs, each hinged just inside the shell */
const up=new T.Vector3(0,1,0),seg=(a,b,r0,r1)=>{const d=b.clone().sub(a),l=d.length(),c=new T.CylinderGeometry(r1,r0,l,6);return c.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(up,d.normalize()))).translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)};
const legs=[],legM=L(shell);
for(const s of[-1,1])for(let i=0;i<3;i++){const reach=(i-1)*.13,o=new T.Vector3(),k=new T.Vector3(s*.27,.1,reach*.7),f=new T.Vector3(s*.4,-.2,reach*1.6),geo=merge([seg(o,k,.052,.038),Sph(.038,8,6).translate(k.x,k.y,k.z),seg(k,f,.036,.008)]);
 legs.push(prop(g,geo,legM,s*.3,.21,(i-1.4)*.14))}
g.scale.setScalar(1.15);shad(g);reefG.add(g);return{g,legs,hx:x,hz:z,x,z,t:0,v:0}});
const TURTLE=mkTurtle(),turtle=TURTLE.g;turtle.scale.setScalar(1.2);shad(turtle);turtle.visible=false;reefG.add(turtle);
/* She passes by once in a long while. Carry a blackberry and apple crumble and she comes every time, stays close
   and wants it. tur.how is 'pass', 'come', 'eat' or 'go'; x, z and a are in reef coordinates. */
let tur=null;
function turtleVisit(how='pass'){tur={how,t:0,x:-13,z:how==='pass'?2.6:-2,a:Math.PI/2,y:-1.3,seen:false};turtle.visible=true}
const hasCrumble=()=>!!(S.q4&&S.q4.crumble);
function turtleFloor(x,z,a){const s=Math.sin(a),c=Math.cos(a);let h=-9;for(const[f,w]of[[2.2,0],[1.2,0],[0,0],[0,1.6],[0,-1.6],[.6,1.1],[.6,-1.1],[-1.3,0],[-1.3,.8],[-1.3,-.8],[1.2,.6],[1.2,-.6]]){const q=rAt(x+s*f+c*w,z+c*f-s*w),j=cellAt(q.x,q.z);if(j>=0)h=Math.max(h,Math.max(fishH[j],sandH[j]))}return h+.55}
/* the dish, held out to her */
const dish=new T.Group();{prop(dish,new T.CylinderGeometry(.42,.32,.2,18),Ph(0x5a84b0,{shininess:70}),0,0,0);const top=prop(dish,lumpy(.38,2),L(0xd89a48),0,.11,0);top.scale.y=.45;for(let i=0;i<9;i++){const a=i*2.4,r=.09*Math.sqrt(i);prop(dish,Sph(.055,8,6),L(i%2?0x3a1a48:0xc86030),Math.cos(a)*r,.27-r*.16,Math.sin(a)*r)}dish.visible=false;reefG.add(dish)}
/* where her nose is, measured from her middle */
const NOSE=2.2;
function updTurtle(dt){const me=toReef(pl.x,pl.z),t=tur;t.t+=dt;let wx=t.x,wz=t.z,sp=1.2,wy=-1.45,face=null;
if(t.how==='pass'){const k=t.t/22;wx=-13+k*26;wz=2.6-Math.sin(k*Math.PI)*1.6;sp=1.6;if(k>=1.02){tur=null;turtle.visible=false;return}}
else if(t.how==='come'){const d=Math.hypot(t.x-me.x,t.z-me.z);
/* up to him, and then keeping station a little way off, turned to face him */
const ux=(t.x-me.x)/(d||1),uz=(t.z-me.z)/(d||1);wx=me.x+ux*4.2;wz=me.z+uz*4.2;if(wz>5.5)wz=5.5;sp=d>5.2?2.4:1.6;if(d<5.7)face=Math.atan2(-ux,-uz);
if(!hasCrumble()||t.t>60)t.how='go'}
else if(t.how==='eat'){t.e+=dt;const d=t.dish;wx=d.x-Math.sin(t.ea)*NOSE;wz=d.z-Math.cos(t.ea)*NOSE;face=t.ea;sp=2.5;wy=-1;
dish.visible=true;{const q=rAt(d.x,d.z);dish.position.set(q.x,t.y-.1,q.z);dish.rotation.y=CYAW}
const bite=t.e-1.1;if(bite>0){const n=Math.floor(bite/.55);if(n!==t.bites&&n<4){t.bites=n;sfx.munch();burst(dish.position.x,dish.position.y+.3,dish.position.z,[0xd89a48,0xf0c880,0x6a2a68],12,{spd:1.4,up:1.5,life:.8,g:2,sz:.6})}
dish.scale.setScalar(Math.max(.01,1-n/4))}
if(t.e>3.6){t.how='go';t.t=0;dish.visible=false;mode='play';banner('She loved it!','Every last crumb');sfx.fanfare();confetti(turtle.position.x,turtle.position.y+1,turtle.position.z,24)}}
else{wx=t.x<0?-16:16;wz=-3;sp=2;if(Math.abs(t.x)>13.5){tur=null;turtle.visible=false;return}}
const dx=wx-t.x,dz=wz-t.z,d=Math.hypot(dx,dz);if(d>.08){const m=Math.min(d,sp*dt*Math.min(1,d));t.x+=dx/d*m;t.z+=dz/d*m}
const head=face??(d>.3?Math.atan2(dx,dz):t.a);t.a=turn(t.a,head,Math.min(1,dt*(t.how==='eat'?5:2.2)));
const low=Math.max(turtleFloor(t.x,t.z,t.a),turtleFloor(t.x+Math.sin(t.a)*1.2,t.z+Math.cos(t.a)*1.2,t.a));
t.y+=(Math.min(-.55,Math.max(wy+Math.sin(now*2.3+2)*.08,low))-t.y)*Math.min(1,dt*(low>t.y?5:1.5));t.y=Math.max(t.y,Math.min(-.55,turtleFloor(t.x,t.z,t.a)));
const q=rAt(t.x,t.z);turtle.position.set(q.x,t.y,q.z);turtle.rotation.set(Math.sin(now*2.3)*.05,t.a+CYAW,0,'YXZ');TURTLE.swim(now);
if(!t.seen&&Math.hypot(t.x-me.x,t.z-me.z)<6&&mode==='play'){t.seen=true;if(!S.q.turtle){S.q.turtle=S.day;save(true);banner('A Sea Turtle!','Hardly anyone sees one');sfx.magic()}
else if(t.how==='come')banner('A Sea Turtle!','Something in your satchel smells good');
if(t.how==='pass')hint('She looks peckish. What would a turtle like, I wonder?',4)}}
function feedTurtle(){const q4_=S.q4;if(!q4_||!q4_.crumble||!tur)return;const me=toReef(pl.x,pl.z);let ux=tur.x-me.x,uz=tur.z-me.z;const d=Math.hypot(ux,uz)||1;ux/=d;uz/=d;
q4_.crumble=0;save(true);mode='busy';tgt=null;pl.vx=pl.vz=0;pl.ang=Math.atan2(ux,uz)+CYAW;
Object.assign(tur,{how:'eat',e:0,bites:-1,ea:Math.atan2(-ux,-uz),dish:{x:me.x+ux*2.3,z:me.z+uz*2.3}});dish.scale.setScalar(1);sfx.magic()}
{const base=updNear;updNear=()=>{base();if(area!=='reef'||mode!=='play'||!tur||tur.how!=='come'||!hasCrumble())return;if(Math.hypot(turtle.position.x-pl.x,turtle.position.z-pl.z)<5.6){near={k:'turtle',s:0};setLabels()}}}
{const base=setLabels;setLabels=()=>{base();if(area!=='reef'||mode!=='play'||!near||near.k!=='turtle')return;$('la').textContent=labA='Give'}}
{const base=act;act=()=>{if(area!=='reef'||mode!=='play'||!near||near.k!=='turtle')return base();feedTurtle()}}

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
let deep=0,dive=null,ouch=0,named={},rideY=0,armed=false,swims=0;
/* dive near a creature and its name comes up, once a swim. S.q.sea keeps every name ever had, for the journal */
const seaId=n=>n.toLowerCase().replace(/[^a-z]+/g,'-');
function nameIt(n){if(named[n])return;named[n]=1;hint(n+'!',2.5);const sea=S.q.sea||(S.q.sea={});if(!sea[seaId(n)]){sea[seaId(n)]=1;save()}}
async function goSwim(toReef,to=SHORE){/* `to`: where on the island to come out */mode='busy';tgt=null;pl.vx=pl.vz=0;sfx.splash();burst(pl.x,pl.y+.3,pl.z,[0x9ad8ff,0xffffff],24,{spd:2.5,up:4});await fadeOut();
if(toReef){S.q.dived=1;area='reef';const q=rAt(0,8);pl.x=q.x;pl.z=q.z;pl.y=0;pl.ang=CYAW+Math.PI;named={};
flowers.forEach(f=>{if(f.st!=='held'&&!f.sp.sea&&!f.garden){f.st='fade';f.t=0;if(f.hab)f.hab.t=5}});
tur=null;turtle.visible=dish.visible=false;armed=false;const dive_=++swims;
if(hasCrumble())after(3.5,()=>{if(area==='reef'&&swims===dive_)turtleVisit('come')});else if(Math.random()<.05)after(rand(6,20),()=>{if(area==='reef'&&swims===dive_&&!tur)turtleVisit()})}
else{area='top';pl.x=to.x;pl.z=to.z;pl.y=groundAt(pl.x,pl.z,0);tur=null;turtle.visible=dish.visible=false}
deep=0;rideY=0;dive=null;pl.pose='';reefG.visible=area==='reef';snapCam();await fadeIn();mode='play';
if(toReef){banner('Coral Reef','Swim into the shallows to get out');save()}}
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
const SEA=new T.Color(0x0c9cc0),SEAN=new T.Color(0x123a58);let was=false,bub=0;
perFrame.push(dt=>{const on=area==='reef';
if(on!==was){was=on;reefG.visible=on;gogG.visible=on&&HERO===GUS;gogE.visible=on&&HERO===ERI;
if(!on){HERO.b.rotation.x=0;HERO.b.position.z=0;gogG.visible=gogE.visible=false;applyLook()}}
if(!on)return;
/* light: bright blue-green, fading to deeper blue at the edges */
const n=clamp(nf,0,1);scene.fog.color.copy(SEA).lerp(SEAN,n);scene.fog.near=13;scene.fog.far=40;R.setClearColor(scene.fog.color);
hemi.color.setHex(0xe4fbff);hemi.groundColor.setHex(0x5a9a96);hemi.intensity=lerp(.6,.38,n);dl.color.setHex(0xfff0cc);dl.intensity=lerp(.52,.18,n);fill.intensity=.1;
brightM.uniforms.th.value=.95;compM.uniforms.k.value=.1;compM.uniforms.warm.value=0;skyGrp.visible=false;rain.visible=false;rainbow.visible=false;flies.forEach(f=>f.g.visible=false);
causU.value.set(Math.sin(now*.21)*.07+now*.012,Math.cos(now*.17)*.07);glintT.offset.set(-now*.014,Math.sin(now*.3)*.03);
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
crabs.forEach(c=>{const q=c.g.position;if(Math.hypot(q.x-pl.x,q.z-pl.z)<1.3)clear=Math.max(clear,c.g.position.y+.7+.9)});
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
c.x=clamp(c.x+c.v*dt,c.hx-2.5,c.hx+2.5);const q=rAt(c.x,c.z);c.g.position.set(q.x,floorY(c.x,c.z),q.z);c.g.rotation.y=CYAW;
c.legs.forEach((l,k)=>l.rotation.x=c.v&&c.t>0?Math.sin(now*22+k*1.7)*.4:0)});
if(tur)updTurtle(dt);
/* the waves at the water's edge come and go, and the sunbeams sway */
reefFoam.forEach((m,i)=>{const k=(now*.22+i/3)%1,q=rAt(0,SHORELINE-1.1+k*1.3);m.position.set(q.x,WATER+.04+i*.004,q.z);m.material.opacity=Math.sin(k*Math.PI)*.9});
shafts.forEach((m,i)=>{m.material.opacity=(.05+.05*Math.sin(now*.7+i*2))*(1-n*.7);m.rotation.z=-.35+Math.sin(now*.23+i)*.06});
/* swimming up into the shallows is the way out */
const at=toReef(pl.x,pl.z);if(at.z<7)armed=true;else if(armed&&at.z>10&&mode==='play'&&!dive){armed=false;goSwim(false)}});
onSeason.push(()=>{if(dive){dive=null;mode='play'}});
