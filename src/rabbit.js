/* ===== The golf rabbit: a Flemish Giant, one skin from nose to tail ===== */
/* Long and heavy, dark steel grey, broad in the head, with big upright ears. He sits on all fours, as a
   rabbit does. The line from chin to chest is one smooth sweep. Nothing on but his fur.
   mkRabbit() faces +z. turn(a) turns his head; ears and nose are for twitching. */
const mkRabbit=()=>{
const V=(x,y,z)=>new T.Vector3(x,y,z),C=h=>new T.Color(h),TAU=Math.PI*2;
const FUR=0x514b47,DARK=C(0x302b29),SOFT=C(0x827a73),PALE=C(0xbdb5ab),SKIN=C(0x93706c),fur=C(FUR);
const mix=(a,b,t)=>a.clone().lerp(b,clamp(t,0,1));
const {ball,limb}=clay,P=[];
/* rump, back, ribs and chest: the big arched back and deep chest of a giant breed */
P.push(ball([0,.74,-.7],[.66,.68,.66],FUR),ball([0,.82,-.26],[.6,.62,.6],FUR,{k:.2}),ball([0,.76,.24],[.52,.56,.5],FUR,{k:.2}));
/* a very thick, short neck, and a clean line from under the chin down to the breast */
P.push(limb([0,.94,.36],[0,1.4,.8],.43,.33,FUR,{k:.18}),limb([0,.68,.48],[0,1.3,1.04],.31,.19,0x625a55,{k:.14}));
/* a big broad head and a heavy, blunt muzzle */
P.push(ball([0,1.5,.9],[.4,.36,.37],FUR,{k:.1}),limb([0,1.46,1.04],[0,1.4,1.3],.29,.2,FUR,{k:.1}),ball([0,1.3,1.18],[.19,.13,.17],0x6d655f,{k:.09}));
for(const s of[-1,1]){P.push(ball([s*.11,1.35,1.34],[.14,.125,.125],0x6d655f,{k:.05}),
 /* great round haunches, long hind feet flat on the ground */
 ball([s*.45,.55,-.6],[.31,.52,.58],FUR,{k:.045}),limb([s*.55,.14,-.72],[s*.6,.11,.14],.14,.105,0x57504b,{k:.07}),ball([s*.6,.105,.18],[.14,.1,.17],0x716a64,{k:.05}),
 /* sturdy straight forelegs that grow out of the chest */
 limb([s*.26,.82,.42],[s*.27,.19,.74],.25,.13,FUR,{k:.11}),ball([s*.27,.11,.8],[.15,.11,.2],0x716a64,{k:.06}))}
P.push(ball([0,.96,-1.34],[.21,.27,.18],0x302b29,{k:.05}));
const g=new T.Group(),skin=L(0xffffff,{vertexColors:true});
const geo=clay.mesh(P,{cell:.032,paint:(c,x,y,z,nx,ny)=>{
 if(ny>.45&&y>.85)c.lerp(DARK,clamp((ny-.45)*2,0,.8));
 if(ny<-.35&&y>.3)c.lerp(PALE,clamp((-.35-ny)*1.8,0,.85));
 if(z<-1.36&&y<.95)c.lerp(PALE,clamp((.95-y)*7,0,.85)*clamp((-1.36-z)*14,0,1))}});
const body=M(geo,skin);g.add(body);const F=clay.field(P);
/* everything above the shoulders turns together, so there is no join to open */
const PIVOT=[0,1.2,.66],ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const bend=clay.rig(geo,{head:{at:PIVOT,w:(x,y,z)=>ss(.05,.62,(y-1.0)+(z-.58)*.8)}});
const neck=new T.Group();neck.position.set(...PIVOT);g.add(neck);const head=new T.Group();head.position.set(-PIVOT[0],1.5-PIVOT[1],.9-PIVOT[2]);neck.add(head);
/* where the skin of the face lies, out sideways or forwards from a point inside the head */
const out=(y,z,a)=>clay.reach(F,0,1.5+y,.9+z,a);
const add=(par,geo_,mat,x=0,y=0,z=0)=>{const m=M(geo_,mat);m.position.set(x,y,z);par.add(m);return m};
const eyeM_=Ph(0x1a0f0a,{shininess:120,specular:0x999999});
const ears=[],nose=new T.Group();
/* a smooth surface from f(u,v) -> [point, colour], closed around u */
const sheet=(nu,nv,f)=>{const pos=[],col=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const[q,c]=f(i/nu,j/nv);pos.push(q.x,q.y,q.z);col.push(c.r,c.g,c.b)}
 for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,e=c+1;idx.push(a,b,c,b,e,c)}
 const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(pos,3));s.setAttribute('color',new T.Float32BufferAttribute(col,3));s.setIndex(idx);s.computeVertexNormals();
 const n=s.attributes.normal;for(let j=0;j<=nv;j++){const a=j*(nu+1),b=a+nu,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)}return s};
const WIDE=[.13,.17,.23,.24,.2,.115,0],wide=v=>{const i=Math.min(5,v*6|0),t=v*6-i;return lerp(WIDE[i],WIDE[i+1],t)};
/* the point of the face in direction d from the middle of the head, and which way the skin faces there */
const socket=(d,sink)=>{let lo=0,hi=.7;for(let i=0;i<18;i++){const m=(lo+hi)/2;F(d.x*m,1.5+d.y*m,.9+d.z*m)<0?lo=m:hi=m}
 const p=d.clone().multiplyScalar(lo),q=[p.x,1.5+p.y,.9+p.z],h=.02,n=V(F(q[0]+h,q[1],q[2])-F(q[0]-h,q[1],q[2]),F(q[0],q[1]+h,q[2])-F(q[0],q[1]-h,q[2]),F(q[0],q[1],q[2]+h)-F(q[0],q[1],q[2]-h)).normalize();
 return{p:p.addScaledVector(n,-sink),n}};
for(const s of[-1,1]){const{p,n}=socket(V(s*.88,.24,.4).normalize(),.022),eye=new T.Group();eye.position.copy(p);eye.quaternion.setFromUnitVectors(V(0,0,1),n);head.add(eye);
 /* a dark eye set into the skull, in a soft rim */
 add(eye,Sph(.062,18,14),eyeM_).scale.z=.55;add(eye,new T.TorusGeometry(.064,.011,8,24),L(0x756b62),0,0,.016);add(eye,Sph(.012,6,5),B(0xffffff),-s*.014,.022,.033);
 /* a long cupped ear: dark at the back and round the rim, warmer inside */
 const ear=new T.Group();ear.position.set(s*.2,.27,-.08);ear.rotation.set(-.14,-s*.25,-s*.19);head.add(ear);ears.push(ear);
 add(ear,sheet(20,24,(u,v)=>{const a=u*TAU,w=wide(v),c=Math.cos(a),front=c>0;return[V(Math.sin(a)*w,v*1.12,front?c*w*.14-.03*Math.sin(v*Math.PI):c*w*.45),front&&Math.abs(Math.sin(a))<.72&&v>.08&&v<.9?mix(SKIN,SOFT,v):v>.82||Math.abs(Math.sin(a))>.9?DARK:fur]}),skin)}
nose.position.set(0,-.08,out(-.08,0,0)+.006);head.add(nose);const line=L(0x2a1c1a);
for(const s of[-1,1])add(nose,new T.BoxGeometry(.085,.018,.014),line,s*.032,.012,0).rotation.z=s*.55;
add(nose,new T.BoxGeometry(.016,.075,.014),line,0,-.05,-.004);
let d=11;const dice=()=>(d=d*16807%2147483647)/2147483647;const wp=[];for(const s of[-1,1])for(let i=0;i<5;i++)wp.push(s*.2,-.12-i*.016,.5,s*(.6+dice()*.14),-.1-i*.07+dice()*.04,.38+dice()*.1);
const wg=new T.BufferGeometry();wg.setAttribute('position',new T.Float32BufferAttribute(wp,3));head.add(new T.LineSegments(wg,new T.LineBasicMaterial({color:0xe8e2da,transparent:true,opacity:.7,depthWrite:false})));
const turn=a=>{neck.rotation.y=a;bend({head:[0,a,0]})};
return{g,body,head,ears,nose,turn}};
