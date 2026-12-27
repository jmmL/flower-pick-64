/* ===== place: working out where things are, without the ones that are hidden or have not moved =====
   Before each picture three.js works out afresh where every object on the island stands: nearly 5000 of them, most
   belonging to another season or standing still. Here only what can be seen is looked at, and only what has moved,
   or whose parent has, is worked out again. Each object remembers where it was last put (_was), when (_ver) and which
   version of its parent that went by (_from). */
{const own=T.Object3D.prototype.updateMatrix,base=T.Object3D.prototype.updateMatrixWorld;let tick=0;
/* someone else has worked this one out in the meantime, perhaps in a pose it has since left: start afresh */
T.Object3D.prototype.updateMatrix=function(){this._from=-1;own.call(this)};
const place=(o,up,from,all)=>{let moved=all||o._from!==from;
 if(o.matrixAutoUpdate){const p=o.position,q=o.quaternion,s=o.scale,w=o._was||(o._was=new Float64Array(10).fill(NaN));
  if(all||!(o._from>=0)||w[0]!==p.x||w[1]!==p.y||w[2]!==p.z||w[3]!==q.x||w[4]!==q.y||w[5]!==q.z||w[6]!==q.w||w[7]!==s.x||w[8]!==s.y||w[9]!==s.z){
   w[0]=p.x;w[1]=p.y;w[2]=p.z;w[3]=q.x;w[4]=q.y;w[5]=q.z;w[6]=q.w;w[7]=s.x;w[8]=s.y;w[9]=s.z;own.call(o);moved=true}}
 else if(o.matrixWorldNeedsUpdate)moved=true;
 if(moved){if(up)o.matrixWorld.multiplyMatrices(up.matrixWorld,o.matrix);else o.matrixWorld.copy(o.matrix);o._from=from;o._ver=++tick;o.matrixWorldNeedsUpdate=false}
 const kids=o.children;for(let i=0;i<kids.length;i++){const c=kids[i];if(!c.visible)continue;/* placed when it is next shown */
  if(c.updateMatrixWorld!==base)c.updateMatrixWorld(true);else place(c,o,o._ver,all)}};
scene.updateMatrixWorld=all=>place(scene,null,0,!!all)}

/* Was this spot in the last picture, or near enough for its shadow to be? For skipping the costly part of animating what
   nobody can see (re-shaping a skin point by point), never for deciding where something goes. */
const viewF=new T.Frustum(),viewM=new T.Matrix4(),viewS=new T.Sphere();
const inView=(p,r=4)=>{viewS.center.copy(p);viewS.radius=r;return viewF.intersectsSphere(viewS)};
{const draw=render;render=()=>{draw();viewF.setFromProjectionMatrix(viewM.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))}}
