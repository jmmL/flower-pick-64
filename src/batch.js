/* ===== batch: things that share a shape are drawn together =====
   weld.js joins pieces that never move. This is for pieces that do (flowers sway, grow and lean; bulbs twinkle;
   trees fade out of the way): batch(mesh) leaves the mesh where it is, so the game goes on moving, hiding and
   fading it as before, but the camera no longer draws it itself. Each frame, every one that would be seen is
   copied into one list per shape and material, and each list is drawn in one go.
   A mesh that has left the island (a flower in Gus's paw, or gone) or faded half away draws itself again. */
if(R.capabilities.isWebGL2||R.extensions.has('ANGLE_instanced_arrays')){
const lists=new Map(),frustum=new T.Frustum(),vp=new T.Matrix4(),ball=new T.Sphere(),lampM=B(0xffffff);
const listFor=(e,m,src)=>{const geo=m.geometry,key=[geo.id,e.tint?'t':src.id,+m.castShadow,+m.receiveShadow,m.renderOrder].join();
 let l=lists.get(key);if(!l){let mat=lampM;if(!e.tint){mat=src.clone();mat.defines=Object.assign({},src.defines);mat.onBeforeCompile=src.onBeforeCompile;
  /* the same colour objects, so that the season, the hour and the cave go on changing them */
  mat.color=src.color;if(src.emissive)mat.emissive=src.emissive}
  lists.set(key,l={geo,mat,src:e.tint?null:src,cast:m.castShadow,recv:m.receiveShadow,order:m.renderOrder,tint:e.tint,size:8,n:0,mesh:null});grow(l,8)}
 return l};
/* a longer list is a new mesh: what was in the old one is carried over */
function grow(l,size){const was=l.mesh,mesh=new T.InstancedMesh(l.geo,l.mat,size);mesh.frustumCulled=false;mesh.matrixAutoUpdate=false;mesh.visible=false;mesh.count=0;
 mesh.castShadow=l.cast;mesh.receiveShadow=l.recv;mesh.renderOrder=l.order;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 if(l.tint)mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(size*3),3);
 if(was){mesh.instanceMatrix.array.set(was.instanceMatrix.array);if(l.tint)mesh.instanceColor.array.set(was.instanceColor.array);scene.remove(was);was.dispose()}
 l.mesh=mesh;l.size=size;scene.add(mesh)}
function gather(){scene.updateMatrixWorld();cam.updateMatrixWorld();frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
 for(const l of lists.values())l.n=0;
 let kept=0;for(let i=0;i<BATCH.length;i++){const e=BATCH[i],m=e.m;let shown=true,top=m;for(let p=m;p;p=p.parent){if(!p.visible)shown=false;top=p}
  if(top!==scene){m.layers.set(0);continue}BATCH[kept++]=e;if(!BATCHING.on){m.layers.set(0);continue}
  const src=m.userData.src||m.material;
  /* a tree or bush wears its own copy of the material: faded or recoloured (autumn), it is not like the others */
  if(src!==m.material&&(m.material.transparent||m.material.side!==src.side||!m.material.color.equals(src.color))){m.layers.set(0);continue}
  m.layers.set(1);if(!shown)continue;
  const geo=m.geometry;if(!geo.boundingSphere)geo.computeBoundingSphere();ball.copy(geo.boundingSphere).applyMatrix4(m.matrixWorld);
  if(m.castShadow)ball.radius+=2.5;/* its shadow may show when it does not */
  if(!frustum.intersectsSphere(ball))continue;
  const l=listFor(e,m,src);if(l.n===l.size)grow(l,l.size*2);
  m.matrixWorld.toArray(l.mesh.instanceMatrix.array,l.n*16);if(l.tint)m.material.color.toArray(l.mesh.instanceColor.array,l.n*3);l.n++}
 BATCH.length=kept;
 for(const l of lists.values()){const mesh=l.mesh;mesh.count=l.n;mesh.visible=l.n>0;if(!l.n)continue;
  if(l.src){l.mat.opacity=l.src.opacity;if(l.mat.map!==l.src.map){l.mat.map=l.src.map;l.mat.needsUpdate=true}}
  const a=mesh.instanceMatrix;a.updateRange.count=l.n*16;a.needsUpdate=true;if(l.tint){mesh.instanceColor.updateRange.count=l.n*3;mesh.instanceColor.needsUpdate=true}}}
const draw=render;
render=()=>{gather();scene.autoUpdate=false;/* gather() has just placed everything */try{draw()}finally{scene.autoUpdate=true}};
/* every kind of flower has its lists, and so its shaders, before the game is shown */
beforeShow.push(()=>{for(const s of SP){const f={m:M(s.sg,stemM)},h={m:M(s.hg,s.pm)};for(const e of[f,h]){e.m.castShadow=true;listFor(e,e.m,e.m.material)}}
 gather();for(const l of lists.values())l.mesh.visible=true});
}
