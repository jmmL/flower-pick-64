/* ===== footprints: flat prints behind whoever you are playing, which fade and are used again ===== */
/* One instanced mesh, so one draw call. Nothing is pressed into the ground: each print only darkens what is under it
   (multiplied, so it is right by day, by night and in shadow). A print is written once, when the foot lands;
   the fading is done on the graphics chip. To turn them off, take the two calls to footprint() out of game3.js. */
const FOOT={n:48,
 /* how strong, what it multiplies the ground by, and how many seconds it lasts */
 snow:{a:.9,col:[.72,.79,.93],life:14},sand:{a:.8,col:[.78,.68,.52],life:10},grass:{a:.5,col:[.56,.68,.42],life:5}};
const feet=(()=>{
/* a pad, and three toes that only the gopher has: kids wear shoes */
const oval=(rx,rz,x,z,toe)=>{const g=new T.CircleGeometry(1,10).rotateX(-Math.PI/2).scale(rx,1,rz).translate(x,0,z);g.setAttribute('toe',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(toe),1));return g};
const gs=[oval(.12,.15,0,-.04,0),oval(.045,.055,-.1,.15,1),oval(.048,.06,0,.19,1),oval(.045,.055,.1,.15,1)],
 geo=merge(gs);geo.setAttribute('toe',new T.Float32BufferAttribute(gs.flatMap(g=>[...g.attributes.toe.array]),1));
const ink=new T.InstancedBufferAttribute(new Float32Array(FOOT.n*4),4),age=new T.InstancedBufferAttribute(new Float32Array(FOOT.n*3),3),uT={value:0};
geo.setAttribute('ink',ink);geo.setAttribute('age',age);
const mat=B(0xffffff,{transparent:true,blending:T.MultiplyBlending,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
mat.onBeforeCompile=s=>{s.uniforms.uT=uT;
 s.vertexShader='attribute float toe;attribute vec4 ink;attribute vec3 age;uniform float uT;varying vec4 vInk;\n'+s.vertexShader.replace('#include <begin_vertex>',
  '#include <begin_vertex>\nfloat gone=(uT-age.x)/max(age.y,.001);vInk=vec4(ink.rgb,ink.a*(1.-smoothstep(.55,1.,gone)));\nif(toe>.5&&age.z>.5)transformed=vec3(0.);if(age.z>.5)transformed.z=(transformed.z+.04)*1.4;');
 s.fragmentShader='varying vec4 vInk;\n'+s.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor=vec4(mix(vec3(1.),vInk.rgb,vInk.a),1.);')};
const m=new T.InstancedMesh(geo,mat,FOOT.n);m.frustumCulled=false;m.renderOrder=2;m.visible=false;scene.add(m);
return{m,ink,age,uT,next:0,until:0}})();
const footO=new T.Object3D(),footUp=new T.Vector3(0,1,0),footN=new T.Vector3(),footQ=new T.Quaternion();
/* what takes a print here, or nothing: not water, ice, rock, the cave or the sea bed */
function footKind(x,z){if(area!=='top'||inRockPool(x,z)||streamDist(x,z)<1.3||Math.hypot(x-POND.x,z-POND.z)<POND.r+.2)return null;
return season==='winter'?FOOT.snow:shoreD(x,z)>0?FOOT.sand:FOOT.grass}
/* side: -1 the left foot, 1 the right */
function footprint(side){const s=Math.sin(pl.ang),c=Math.cos(pl.ang),kid=HERO!==GUS,out=(kid?.17:.26)*side,ahead=.18,x=pl.x+c*out+s*ahead,z=pl.z-s*out+c*ahead,k=footKind(x,z),y=groundAt(x,z,0);
if(!k||pl.y-y>.25)return;
footN.set(groundAt(x-.2,z,0)-groundAt(x+.2,z,0),.4,groundAt(x,z-.2,0)-groundAt(x,z+.2,0)).normalize();
footO.position.set(x,y+.05,z);footO.quaternion.setFromUnitVectors(footUp,footN).multiply(footQ.setFromAxisAngle(footUp,pl.ang+side*.12));footO.updateMatrix();
const i=feet.next;feet.next=(i+1)%FOOT.n;feet.m.setMatrixAt(i,footO.matrix);feet.ink.setXYZW(i,...k.col,k.a);feet.age.setXYZ(i,now,k.life,kid?1:0);
feet.m.instanceMatrix.needsUpdate=feet.ink.needsUpdate=feet.age.needsUpdate=true;feet.until=Math.max(feet.until,now+k.life);feet.m.visible=true}
/* prints do not follow you into another place or season */
const clearFeet=()=>{feet.age.array.fill(0);feet.age.needsUpdate=true;feet.until=0;feet.m.visible=false};
onSeason.push(clearFeet);
perFrame.push(()=>{feet.uT.value=now;if(feet.m.visible&&(now>feet.until||area!=='top'))feet.m.visible=false});
