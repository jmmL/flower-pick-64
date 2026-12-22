/* ===== weld: join small still pieces into one, so the phone is asked to draw far fewer things ===== */
/* weld(root, keep) merges the meshes under root, keeping them inside root so it still moves, hides and fades
   as one. keep lists anything under root that moves, hides or changes by itself; those are left alone (weld
   them separately if they are made of pieces). Seasonal things (su/wi) and hidden things are left alone too.
   Plain one-colour materials are folded into one material, the colour going into the points themselves;
   materials given to recolours() change while playing, so they are never folded.
   weld(root, keep, true) is for models that are re-shaped now and then: the pieces are hidden rather than
   thrown away, and the returned function puts them back. */
const recolouring=new Set(),recolours=(...m)=>m.forEach(x=>recolouring.add(x)),plainM=new Map();
function weld(root,keep=[],undoable=false){const skip=new Set(keep),buckets=new Map();root.updateWorldMatrix(true,true);
const back=new T.Matrix4().copy(root.matrixWorld).invert();
const walk=o=>{if(o!==root&&(skip.has(o)||!o.visible||SUM.includes(o)||WIN.includes(o)))return;
if(o!==root&&o.isMesh&&!o.isInstancedMesh&&!o.children.length&&!o.userData.ao){const m=o.material;
if(!Array.isArray(m)&&!m.transparent&&m.depthWrite&&m.colorWrite&&!m.isShaderMaterial){
const plain=(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial)&&!m.map&&m.opacity===1&&!m.polygonOffset&&!recolouring.has(m)&&!o.userData.src;
const id=o.userData.src?o.userData.src.uuid:plain?[m.isMeshBasicMaterial?'b':'l',m.side,m.emissive?m.emissive.getHex()*m.emissiveIntensity:0,m.fog].join():m.uuid;
const k=[id,o.castShadow,o.receiveShadow,o.renderOrder,!!o.userData.litter].join('|');(buckets.get(k)||buckets.set(k,{plain,list:[]}).get(k)).list.push(o)}}
o.children.slice().forEach(walk)};walk(root);
const made=[],hidden=[],mat=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3();
for(const{plain,list}of buckets.values()){if(list.length<2)continue;const a=list[0],pos=[],nor=[],col=[],uv=[],idx=[];let off=0;
const useUv=!plain&&list.every(o=>o.geometry.attributes.uv),useCol=plain||a.material.vertexColors;
for(const o of list){const g=o.geometry,P=g.attributes.position,N=g.attributes.normal,C=o.material.vertexColors?g.attributes.color:null,U=g.attributes.uv,c=o.material.color;
o.updateWorldMatrix(true,false);mat.multiplyMatrices(back,o.matrixWorld);nm.getNormalMatrix(mat);const flip=mat.determinant()<0;
for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(mat);pos.push(v.x,v.y,v.z);
if(N){v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();nor.push(v.x,v.y,v.z)}else nor.push(0,1,0);
if(useCol){const r=C?C.getX(i):1,gg=C?C.getY(i):1,b=C?C.getZ(i):1;plain?col.push(r*c.r,gg*c.g,b*c.b):col.push(r,gg,b)}
if(useUv)uv.push(U.getX(i),U.getY(i))}
const I=g.index,n=I?I.count:P.count;for(let i=0;i<n;i+=3){const x=I?I.getX(i):i,y=I?I.getX(i+1):i+1,z=I?I.getX(i+2):i+2;idx.push(x+off,(flip?z:y)+off,(flip?y:z)+off)}off+=P.count}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
if(useCol)geo.setAttribute('color',new T.Float32BufferAttribute(col,3));if(useUv)geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);
let material=a.material;
if(plain){const s=a.material,key=[s.isMeshBasicMaterial?'b':'l',s.side,s.emissive?s.emissive.getHex()*s.emissiveIntensity:0,s.fog].join();material=plainM.get(key);
if(!material){material=s.clone();material.color.setHex(0xffffff);material.vertexColors=true;plainM.set(key,material)}}
const out=M(geo,material);out.castShadow=a.castShadow;out.receiveShadow=a.receiveShadow;out.renderOrder=a.renderOrder;out.userData=Object.assign({},a.userData);root.add(out);made.push(out);
for(const o of list)if(undoable){o.visible=false;hidden.push(o)}else o.parent.remove(o)}
return undoable?()=>{made.forEach(o=>{root.remove(o);o.geometry.dispose()});hidden.forEach(o=>o.visible=true)}:made}
