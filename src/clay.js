/* ===== clay: one seamless skin from a handful of soft shapes ===== */
/* An animal built from separate balls shows a seam, or a gap, wherever two of them meet. Here the balls
   are only a plan: they are melted together (a smooth union of distance fields) and one skin is drawn
   round the lot, so legs grow out of bodies and necks have no lumps.
   Shapes: clay.ball(centre, radii, colour, o) and clay.limb(from, to, r0, r1, colour, o), where
   o.k is how far the shape melts into its neighbours. */
const clay=(()=>{
/* (these use Math.sqrt: Math.hypot is several times slower, and this runs millions of times while loading) */
const len=(x,y,z)=>Math.sqrt(x*x+y*y+z*z);
const sdf=(s,x,y,z)=>{if(s.r){const dx=x-s.c[0],dy=y-s.c[1],dz=z-s.c[2],a=len(dx/s.r[0],dy/s.r[1],dz/s.r[2]),b=len(dx/(s.r[0]*s.r[0]),dy/(s.r[1]*s.r[1]),dz/(s.r[2]*s.r[2]));return b?a*(a-1)/b:-s.min}
const px=x-s.a[0],py=y-s.a[1],pz=z-s.a[2],t=clamp((px*s.d[0]+py*s.d[1]+pz*s.d[2])/s.len2,0,1);return len(px-s.d[0]*t,py-s.d[1]*t,pz-s.d[2]*t)-s.r0-(s.r1-s.r0)*t};
const ball=(c,r,col,o={})=>{const R=typeof r==='number'?[r,r,r]:r;return{c,r:R,col,k:o.k??.08,min:Math.min(...R),mid:c,reach:Math.max(...R)}};
const limb=(a,b,r0,r1,col,o={})=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],len2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2]||1e-6;return{a,d,len2,r0,r1,col,k:o.k??.08,mid:[a[0]+d[0]/2,a[1]+d[1]/2,a[2]+d[2]/2],reach:Math.sqrt(len2)/2+Math.max(r0,r1)}};
/* the melted distance to all the shapes at once. This is where most of the loading time goes, so the shapes
   are copied into one flat list of numbers and worked through without a function call per shape. */
function field(parts){const N=parts.length*16,q=new Float64Array(N);
parts.forEach((s,i)=>q.set(s.r?[...s.mid,s.reach,s.k,1,...s.r,s.min]:[...s.mid,s.reach,s.k,0,...s.a,...s.d,s.len2,s.r0,s.r1],i*16));
return(x,y,z)=>{let d=1e3;for(let i=0;i<N;i+=16){const k=q[i+4],far=d+k+q[i+3];if(far<0)continue;const mx=x-q[i],my=y-q[i+1],mz=z-q[i+2];if(mx*mx+my*my+mz*mz>far*far)continue;
let e;if(q[i+5]){const rx=q[i+6],ry=q[i+7],rz=q[i+8],u=mx/rx,v=my/ry,w=mz/rz,a=Math.sqrt(u*u+v*v+w*w),U=u/rx,V=v/ry,W=w/rz,b=Math.sqrt(U*U+V*V+W*W);e=b?a*(a-1)/b:-q[i+9]}
else{const px=x-q[i+6],py=y-q[i+7],pz=z-q[i+8],dx=q[i+9],dy=q[i+10],dz=q[i+11];let t=(px*dx+py*dy+pz*dz)/q[i+12];t=t<0?0:t>1?1:t;const u=px-dx*t,v=py-dy*t,w=pz-dz*t;e=Math.sqrt(u*u+v*v+w*w)-q[i+13]-(q[i+14]-q[i+13])*t}
let h=.5+.5*(d-e)/k;h=h<0?0:h>1?1:h;d=d+(e-d)*h-k*h*(1-h)}return d}}
/* how far out from (cx,y,cz), heading at angle a, the skin lies: for clothes that follow a body */
function reach(f,cx,y,cz,a,off=0,max=1){const sx=Math.sin(a),sz=Math.cos(a);let lo=0,hi=max;for(let i=0;i<16;i++){const m=(lo+hi)/2;f(cx+sx*m,y,cz+sz*m)<off?lo=m:hi=m}return lo}
/* skin the shapes. cell is the grid size; paint(colour,x,y,z,nx,ny,nz) may recolour each point */
function mesh(parts,{cell=.03,paint}={}){if(LITE)cell*=1.35;/* about half the work and half the triangles */
const f=field(parts),lo=[1e3,1e3,1e3],hi=[-1e3,-1e3,-1e3];
for(const s of parts){const ends=s.r?[[s.c,s.r]]:[[s.a,[s.r0,s.r0,s.r0]],[[s.a[0]+s.d[0],s.a[1]+s.d[1],s.a[2]+s.d[2]],[s.r1,s.r1,s.r1]]];for(const[c,r]of ends)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],c[i]-r[i]-cell*2);hi[i]=Math.max(hi[i],c[i]+r[i]+cell*2)}}
const n=lo.map((v,i)=>Math.ceil((hi[i]-v)/cell)),NX=n[0]+1,NY=n[1]+1,V=new Float32Array(NX*NY*(n[2]+1));
/* blocks that are nowhere near the skin are filled in one go, so only the shell is worked out finely */
const B4=4,far=cell*B4*1.6;
for(let c=0;c<=n[2];c+=B4)for(let b=0;b<=n[1];b+=B4)for(let a=0;a<=n[0];a+=B4){const mid=f(lo[0]+(a+1.5)*cell,lo[1]+(b+1.5)*cell,lo[2]+(c+1.5)*cell),skip=Math.abs(mid)>far;
for(let k=c;k<Math.min(c+B4,n[2]+1);k++)for(let j=b;j<Math.min(b+B4,n[1]+1);j++)for(let i=a;i<Math.min(a+B4,n[0]+1);i++)V[i+NX*(j+NY*k)]=skip?mid:f(lo[0]+i*cell,lo[1]+j*cell,lo[2]+k*cell)}
/* surface nets: one point in every cell the skin passes through, joined to its neighbours */
const id=new Int32Array(V.length).fill(-1),pos=[],idx=[],step=[1,NX,NX*NY];
const corner=[0,1,NX,NX+1,NX*NY,NX*NY+1,NX*NY+NX,NX*NY+NX+1],edges=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
for(let k=0;k<n[2];k++)for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++){const q=i+NX*(j+NY*k);let x=0,y=0,z=0,c=0;
/* most cells are wholly inside or outside */
let in_=0;for(let a=0;a<8;a++)if(V[q+corner[a]]<0)in_++;if(!in_||in_===8)continue;
for(let e=0;e<12;e++){const a=edges[e][0],b=edges[e][1],va=V[q+corner[a]],vb=V[q+corner[b]];if(va<0===vb<0)continue;const t=va/(va-vb);x+=(a&1)+((b&1)-(a&1))*t;y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;z+=(a>>2)+((b>>2)-(a>>2))*t;c++}
if(!c)continue;id[q]=pos.length/3;pos.push(lo[0]+(i+x/c)*cell,lo[1]+(j+y/c)*cell,lo[2]+(k+z/c)*cell)}
for(let k=0;k<n[2];k++)for(let j=0;j<n[1];j++)for(let i=0;i<n[0];i++){const q=i+NX*(j+NY*k),at=[i,j,k];
for(let a=0;a<3;a++){const b=(a+1)%3,c=(a+2)%3;if(!at[b]||!at[c])continue;const inside=V[q]<0;if(inside===V[q+step[a]]<0)continue;
const A=id[q-step[b]-step[c]],B_=id[q-step[c]],C=id[q],D=id[q-step[b]];if(A<0||B_<0||C<0||D<0)continue;
inside?idx.push(A,B_,C,A,C,D):idx.push(A,C,B_,A,D,C)}}
/* settle every point onto the true surface, take its normal from the field, and colour it */
const nor=[],col=[],h=cell*.4,tmp=new T.Color(),cols=parts.map(s=>new T.Color(s.col));
const grad=(x,y,z)=>{const gx=f(x+h,y,z)-f(x-h,y,z),gy=f(x,y+h,z)-f(x,y-h,z),gz=f(x,y,z+h)-f(x,y,z-h),l=Math.sqrt(gx*gx+gy*gy+gz*gz)||1;return[gx/l,gy/l,gz/l]};
for(let v=0;v<pos.length;v+=3){let x=pos[v],y=pos[v+1],z=pos[v+2];let g=grad(x,y,z);const d=clamp(f(x,y,z),-cell,cell);x-=g[0]*d;y-=g[1]*d;z-=g[2]*d;pos[v]=x;pos[v+1]=y;pos[v+2]=z;nor.push(g[0],g[1],g[2]);
let r=0,gg=0,b=0,sum=0;for(let i=0;i<parts.length;i++){const s=parts[i];if(len(x-s.mid[0],y-s.mid[1],z-s.mid[2])-s.reach>.1)continue;const w=Math.exp(-Math.max(0,sdf(s,x,y,z))/.018);r+=cols[i].r*w;gg+=cols[i].g*w;b+=cols[i].b*w;sum+=w}
tmp.setRGB(r/(sum||1),gg/(sum||1),b/(sum||1));if(paint)paint(tmp,x,y,z,g[0],g[1],g[2]);col.push(tmp.r,tmp.g,tmp.b)}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.setIndex(idx);return geo}
/* bend parts of a finished skin without opening a seam: each bone is {at:[pivot], w:(x,y,z)=>0..1} */
function rig(geo,bones){const P=geo.attributes.position,N=geo.attributes.normal,P0=P.array.slice(),N0=N.array.slice(),p0=P0.slice(),n0=N0.slice(),p=P.array,n=N.array;
/* only the points a bone actually moves are ever touched again */
const list=Object.entries(bones).map(([name,b])=>{const at=[],w=[];for(let i=0;i<p0.length;i+=3){const k=clamp(b.w(p0[i],p0[i+1],p0[i+2]),0,1);if(k>.002){at.push(i);w.push(k)}}return{name,pivot:b.at,at,w,last:''}});
const v=new T.Vector3(),q=new T.Quaternion(),all=new T.Quaternion(),none=new T.Quaternion(),e=new T.Euler();
/* turns is {bone:[x,y,z]} in radians; bones should not share points */
const bend=turns=>{for(const b of list){const t=turns[b.name]||[0,0,0],key=t.map(a=>Math.round(a*90)).join();if(key===b.last)continue;b.last=key;
all.setFromEuler(e.set(t[0],t[1],t[2],'YXZ'));const[px,py,pz]=b.pivot;
for(let j=0;j<b.at.length;j++){const i=b.at[j],w=b.w[j],r=w>.999?all:q.copy(none).slerp(all,w);
v.set(p0[i]-px,p0[i+1]-py,p0[i+2]-pz).applyQuaternion(r);p[i]=v.x+px;p[i+1]=v.y+py;p[i+2]=v.z+pz;
v.set(n0[i],n0[i+1],n0[i+2]).applyQuaternion(r);n[i]=v.x;n[i+1]=v.y;n[i+2]=v.z}
P.needsUpdate=N.needsUpdate=true}};
/* change the shape the bones start from: fn gets every point and normal to rewrite, and the next bend starts afresh */
bend.reshape=fn=>{p0.set(P0);n0.set(N0);fn(p0,n0);p.set(p0);n.set(n0);for(const b of list)b.last='';P.needsUpdate=N.needsUpdate=true};
return bend}
/* every skin wears the same material: flat colour, shaded and outlined like everything else */
const skin=L(0xffffff,{vertexColors:true});
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
return{ball,limb,field,reach,mesh,rig,skin,ss}})();
