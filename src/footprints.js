/* ===== footprints: flat prints behind whoever you are playing, which fade and are used again ===== */
/* One instanced mesh, so one draw call. Nothing is pressed into the ground: each print only darkens what is under it
   (multiplied, so it is right by day, by night and in shadow). A print is written once, when the foot lands;
   the fading is done on the graphics chip. To turn them off, take the two calls to footprint() out of game3.js. */
const FOOT={n:48,/* and as many again for the animals' tracks in winter */more:64,
 /* how strong, what it multiplies the ground by, and how many seconds it lasts */
 snow:{a:.9,col:[.72,.79,.93],life:14},sand:{a:.8,col:[.78,.68,.52],life:10},grass:{a:.5,col:[.56,.68,.42],life:5}};
const feet=(()=>{
/* a pad, three toes for the gopher and the cat, and a bird's three claws. Each print shows the parts its shape has:
   0 a paw, 1 a shoe, 2 a plain oval (rabbits and squirrels), 3 a bird */
const oval=(rx,rz,x,z,toe)=>{const g=new T.CircleGeometry(1,10).rotateX(-Math.PI/2).scale(rx,1,rz).translate(x,0,z);g.setAttribute('toe',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(toe),1));return g};
const gs=[oval(.12,.15,0,-.04,0),oval(.045,.055,-.1,.15,1),oval(.048,.06,0,.19,1),oval(.045,.055,.1,.15,1),...[-.6,0,.6].map(a=>{const g=oval(.022,.11,0,.1,2);g.rotateY(a);return g})],
 geo=merge(gs);geo.setAttribute('toe',new T.Float32BufferAttribute(gs.flatMap(g=>[...g.attributes.toe.array]),1));
const ink=new T.InstancedBufferAttribute(new Float32Array((FOOT.n+FOOT.more)*4),4),age=new T.InstancedBufferAttribute(new Float32Array((FOOT.n+FOOT.more)*3),3),uT={value:0};
geo.setAttribute('ink',ink);geo.setAttribute('age',age);
const mat=B(0xffffff,{transparent:true,blending:T.MultiplyBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
mat.onBeforeCompile=s=>{s.uniforms.uT=uT;
 s.vertexShader='attribute float toe;attribute vec4 ink;attribute vec3 age;uniform float uT;varying vec4 vInk;\n'+s.vertexShader.replace('#include <begin_vertex>',
  '#include <begin_vertex>\nfloat gone=(uT-age.x)/max(age.y,.001);vInk=vec4(ink.rgb,ink.a*(1.-smoothstep(.55,1.,gone)));\nfloat shape=floor(age.z+.5);bool has=toe<.5?shape<2.5||shape>2.5:toe<1.5?shape<.5:shape>2.5;if(!has)transformed=vec3(0.);else if(shape>.5&&shape<1.5)transformed.z=(transformed.z+.04)*1.4;else if(shape>2.5&&toe<.5)transformed*=.35;');
 s.fragmentShader='varying vec4 vInk;\n'+s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor=vec4(mix(vec3(1.),vInk.rgb,vInk.a),1.);')};
const m=new T.InstancedMesh(geo,mat,FOOT.n+FOOT.more);m.frustumCulled=false;m.renderOrder=2;m.visible=false;scene.add(m);
return{m,ink,age,uT,next:0,other:0,until:0}})();
const footO=new T.Object3D(),footUp=new T.Vector3(0,1,0),footN=new T.Vector3(),footQ=new T.Quaternion();
/* what takes a print here, or nothing: not water, ice, rock, the cave or the sea bed */
function footKind(x,z){if(area!=='top'||inRockPool(x,z)||streamDist(x,z)<1.3||Math.hypot(x-POND.x,z-POND.z)<POND.r+.2)return null;
return season==='winter'?FOOT.snow:shoreD(x,z)>0?FOOT.sand:FOOT.grass}
/* write one print into a slot */
function stamp(i,x,y,z,ang,size,shape,k){footN.set(groundAt(x-.2,z,0)-groundAt(x+.2,z,0),.4,groundAt(x,z-.2,0)-groundAt(x,z+.2,0)).normalize();
footO.position.set(x,y+.05,z);footO.quaternion.setFromUnitVectors(footUp,footN).multiply(footQ.setFromAxisAngle(footUp,ang));footO.scale.setScalar(size);footO.updateMatrix();
feet.m.setMatrixAt(i,footO.matrix);feet.ink.setXYZW(i,...k.col,k.a);feet.age.setXYZ(i,now,k.life,shape);
feet.m.instanceMatrix.needsUpdate=feet.ink.needsUpdate=feet.age.needsUpdate=true;feet.until=Math.max(feet.until,now+k.life);feet.m.visible=true}
/* side: -1 the left foot, 1 the right */
function footprint(side){const s=Math.sin(pl.ang),c=Math.cos(pl.ang),kid=HERO!==GUS,out=(kid?.17:.26)*side,ahead=.18,x=pl.x+c*out+s*ahead,z=pl.z-s*out+c*ahead,k=footKind(x,z),y=groundAt(x,z,0);
if(!k||pl.y-y>.25)return;
stamp(feet.next,x,y,z,pl.ang+side*.12,1,kid?1:0,k);feet.next=(feet.next+1)%FOOT.n}
/* the animals leave their own tracks in the snow, near enough to be seen */
const trodden=new Map();
function track(who,x,z,stride,shape,size,apart){let t=trodden.get(who);if(!t){trodden.set(who,{x,z,side:1});return}
const dx=x-t.x,dz=z-t.z,d=Math.hypot(dx,dz);if(d<stride)return;t.x=x;t.z=z;t.side=-t.side;
if(d>2||Math.hypot(x-pl.x,z-pl.z)>24||!footKind(x,z))return;
const ang=Math.atan2(dx,dz),c=Math.cos(ang),s=Math.sin(ang);
/* a rabbit lands on two feet at once; everyone else one after the other */
for(const side of shape===2?[-1,1]:[t.side]){const px=x+c*apart*side,pz=z-s*apart*side;stamp(FOOT.n+feet.other,px,groundAt(px,pz,0),pz,ang,size,shape,FOOT.snow);feet.other=(feet.other+1)%FOOT.more}}
perFrame.push(()=>{if(season!=='winter'||area!=='top'||mode==='title')return;
buns.forEach(b=>{if(b.g.visible)track(b,b.x,b.z,1,2,.9,.16)});
if(catG.visible)track(cat,cat.x,cat.z,.55,0,.6,.14);
SQUIRRELS.forEach(q=>{if(q.g.visible&&q.st!=='tree')track(q,q.x,q.z,.55,2,.55,.12)});
pigeonry.birds.forEach(q=>{if(q.g.visible&&q.st==='walk')track(q,q.x,q.z,.42,3,1,.1)})});
/* prints do not follow you into another place or season */
const clearFeet=()=>{feet.age.array.fill(0);trodden.clear();feet.age.needsUpdate=true;feet.until=0;feet.m.visible=false};
onSeason.push(clearFeet);
perFrame.push(()=>{feet.uT.value=now;if(feet.m.visible&&(now>feet.until||area!=='top'))feet.m.visible=false});
