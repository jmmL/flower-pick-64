/* ===== the squirrel model: soft, round, holding an acorn; one wears a matte linen jacket ===== */
/* mkSquirrel(coat, jacket) faces +z and stands about 1 unit tall. set(k) sets its figure: -1 is a
   skinny spring squirrel, 0 comfortably plump, 1 as round as a squirrel can get. The head stays small. */
const mkSquirrel=(()=>{
const COATS={russet:{fur:0xb4602a,dark:0x8a4420,tip:0xe09a58,cream:0xf6e3c4},
 grey:{fur:0x8f837a,dark:0x6c615a,tip:0xd8d0c6,cream:0xf4ede0},
 chestnut:{fur:0x8c5232,dark:0x653820,tip:0xc99466,cream:0xf3dfbe}};
const V=(x,y,z)=>new T.Vector3(x,y,z),TAU=Math.PI*2,C=h=>new T.Color(h);
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
/* short strokes of fur, and the cross-threads and slubs of linen; both are tinted by the colours under them */
let fs=7;const fr=()=>(fs=fs*16807%2147483647)/2147483647; // its own dice, so the island is laid out as before
const furTex=ctex(128,128,g=>{g.fillStyle='#ececec';g.fillRect(0,0,128,128);g.lineWidth=1.3;g.lineCap='round';for(let i=0;i<900;i++){const x=fr()*128,y=fr()*128,l=3+fr()*5;g.strokeStyle=fr()<.5?'rgba(255,255,255,.9)':'rgba(150,140,135,.4)';for(const dx of[-128,0,128])for(const dy of[-128,0,128]){g.beginPath();g.moveTo(x+dx,y+dy);g.lineTo(x+dx+(fr()-.5),y+dy+l);g.stroke()}}},3,3);
const linenTex=ctex(128,128,g=>{g.fillStyle='#e6e6e6';g.fillRect(0,0,128,128);for(const across of[0,1])for(let p=0;p<128;p+=3){g.fillStyle=fr()<.5?`rgba(255,255,255,${.2+fr()*.4})`:`rgba(90,60,60,${.05+fr()*.13})`;across?g.fillRect(0,p,128,1.5):g.fillRect(p,0,1.5,128)}
for(let i=0;i<60;i++){g.fillStyle=fr()<.5?'rgba(255,255,255,.7)':'rgba(80,50,50,.3)';const x=fr()*116,y=fr()*126;fr()<.5?g.fillRect(x,y,5+fr()*9,2):g.fillRect(y,x,2,5+fr()*9)}},5,4);
const furMat=L(0xffffff,{vertexColors:true,map:furTex});
const linen=L(0xffffff,{vertexColors:true,map:linenTex,side:T.DoubleSide}); // Lambert only: no shine at all
const RED=C(0xbb2c28),REDD=C(0x84211f),BLACK=C(0x1b181c);
const pink=L(0xd99186),noseM=Ph(0x6e3b36,{shininess:25}),lineM=L(0x4a2a20),black=L(0x1d1a1e),padM=L(0x7a5248),
 whiskM=new T.LineBasicMaterial({color:0xfff2dc,transparent:true,opacity:.45}),glintM=B(0xffffff),
 eyeDark=Ph(0x1c110c,{shininess:90,specular:0x777777}),nutM=L(0xc58a42),cupM=L(0x6e4c2a);

/* a smooth surface from f(u,v) -> [point, colour]; wrap joins u=0 to u=1 without a seam */
function surf(nu,nv,f,wrap){const pos=[],col=[],uv=[],idx=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const[p,c]=f(i/nu,j/nv);pos.push(p.x,p.y,p.z);col.push(c.r,c.g,c.b);uv.push(i/nu,j/nv)}
for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;idx.push(a,b,c,b,d,c)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
const n=g.attributes.normal,mix=(a,b)=>{const x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;n.setXYZ(a,x/l,y/l,z/l);n.setXYZ(b,x/l,y/l,z/l)};
if(wrap)for(let j=0;j<=nv;j++)mix(j*(nu+1),j*(nu+1)+nu);return g}
/* an egg of fur with its own colouring */
const blobby=(rx,ry,rz,colAt)=>surf(20,14,(u,v)=>{const a=u*TAU,e=(v-.5)*Math.PI,d=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));return[V(d.x*rx,d.y*ry,d.z*rz),colAt(d)]},true);
/* a tapering limb along a curve; r(t) is its thickness */
const limb=(pts,r,colAt,t0=0,t1=1,nv=14)=>{const cv=new T.CatmullRomCurve3(pts);return surf(nv>20?36:14,nv,(u,v)=>{const t=lerp(t0,t1,v),p=cv.getPoint(t),tg=cv.getTangent(t),s=V(1,0,0).addScaledVector(tg,-tg.x).normalize(),f=s.clone().cross(tg),a=u*TAU,k=r(t,a);
return[p.addScaledVector(s,Math.sin(a)*k).addScaledVector(f,Math.cos(a)*k),colAt(t,a)]},true)};

/* body cross-sections from bottom to neck: height, half width, front, back */
const PROF=[[.02,.04,.04,.04],[.07,.19,.19,.17],[.15,.265,.26,.23],[.25,.285,.285,.245],[.35,.255,.25,.225],[.45,.205,.195,.185],[.54,.16,.15,.15],[.62,.125,.115,.12],[.70,.06,.06,.06]];
function section(y,k){let i=0;while(i<PROF.length-2&&y>PROF[i+1][0])i++;const a=PROF[Math.max(0,i-1)],b=PROF[i],c=PROF[i+1],d=PROF[Math.min(PROF.length-1,i+2)],lean=Math.min(k,0),fatK=Math.max(k,0),t=clamp((y-b[0])/(c[0]-b[0]),0,1);
const s=n=>.5*(2*b[n]+(c[n]-a[n])*t+(2*a[n]-5*b[n]+4*c[n]-d[n])*t*t+(3*b[n]-a[n]-3*c[n]+d[n])*t*t*t),belly=Math.exp(-Math.pow((y-.24)/.17,2)),hips=Math.exp(-Math.pow((y-.2)/.22,2));
return{w:s(1)*(1+lean*(.25+.17*hips))+fatK*.11*hips,f:s(2)*(1+lean*(.25+.2*belly))+fatK*.13*belly,b:s(3)*(1+lean*.3)+fatK*.05*hips}}
/* a point on the body at height y, angle a (0 is straight ahead), pushed out by o */
const body=(y,a,k,o=0)=>{const q=section(y,k),c=Math.cos(a);return V(Math.sin(a)*(q.w+o),y,c*((c>0?q.f:q.b)+o))};

/* the tunic is one size. TAILOR is the figure it was cut for: baggy below it, straining above */
const TAILOR=-.3,cut=k=>Math.max(k,TAILOR),loose=k=>clamp((TAILOR-k)/(TAILOR+1),0,1),over=k=>clamp((k-TAILOR)/(1-TAILOR),0,1);
function make(coat,jacket){const P=COATS[coat]||COATS.russet,fur=C(P.fur),dark=C(P.dark),tip=C(P.tip),cream=C(P.cream);
const g=new T.Group(),b=new T.Group();g.add(b);
const fat=[],grow=(mesh,fn)=>(fat.push([mesh,fn]),mesh);
const add=(geo,mat,x=0,y=0,z=0,par=b)=>{const m=M(geo,mat);m.position.set(x,y,z);par.add(m);return m};
const mixed=(a,c,t)=>a.clone().lerp(c,clamp(t,0,1));
const coatAt=d=>mixed(fur,dark,ss(-.1,-.9,d.z)*.8+ss(.5,1,d.y)*.35);

grow(add(new T.BufferGeometry(),furMat),k=>surf(40,28,(u,v)=>{const a=u*TAU,y=lerp(.02,.70,v),front=ss(.35,.8,Math.cos(a))*ss(.02,.1,y);return[body(y,a,k),mixed(coatAt(V(Math.sin(a),0,Math.cos(a))),cream,front)]},true));

/* --- head: one soft shape, full cheeks and a short muzzle --- */
const head=new T.Group();head.position.set(0,.73,.05);b.add(head);
const HX=.2,HY=.172,HZ=.18,ang=(d,x,y,z,sharp)=>Math.exp((d.dot(V(x,y,z).normalize())-1)*sharp);
const headAt=(d,k)=>{const cheek=ang(d,.75,-.45,.5,9)+ang(d,-.75,-.45,.5,9),muz=ang(d,0,-.28,1,16),r=1+cheek*(.13+.14*k)+muz*.2+ang(d,0,.5,1,6)*.03;return V(d.x*HX*r,d.y*HY*r,d.z*HZ*r)};
grow(add(new T.BufferGeometry(),furMat,0,0,0,head),k=>surf(40,30,(u,v)=>{const a=u*TAU,e=(v-.5)*Math.PI,d=V(Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e));
const pale=Math.max(ss(.62,.82,d.dot(V(0,-.5,.87).normalize())),ss(.3,.6,-d.y)*ss(-.1,.4,d.z));return[headAt(d,k),mixed(coatAt(d),cream,pale)]},true));
/* things that sit on the face are placed by direction, so they ride out with the cheeks */
const onHead=(mesh,dx,dy,dz,out=0)=>{const d=V(dx,dy,dz).normalize();grow(mesh,null);mesh.userData.at=k=>{mesh.position.copy(headAt(d,k).addScaledVector(d,out));mesh.lookAt(head.localToWorld(mesh.position.clone().add(d)))};return mesh};
const eyes=[];for(const s of[-1,1]){const e=new T.Group();head.add(e);onHead(e,s*.5,.08,.86,-.018);
add(new T.TorusGeometry(.043,.0065,8,24),L(P.tip),0,0,.01,e);const ball=add(Sph(.042,18,14),eyeDark,0,0,0,e);ball.scale.z=.75;
add(Sph(.0105,10,8),glintM,.007,.015,.029,e);add(Sph(.0045,6,4),glintM,-.012,-.012,.031,e);eyes.push(e)}
const nose=add(Sph(.026,12,10),noseM,0,0,0,head);nose.scale.set(1.25,.85,.7);onHead(nose,0,-.17,1,.004);
for(const s of[-1,1]){const m=new T.Group();head.add(m);onHead(m,s*.085,-.4,.91,-.003);const l=add(new T.TorusGeometry(.022,.0045,5,12,Math.PI),lineM,0,0,0,m);l.rotation.z=Math.PI;
const w=new T.Group();head.add(w);onHead(w,s*.32,-.3,.9,0);const pts=[];for(const[dy,dz]of[[.025,.03],[0,.05],[-.025,.03]]){pts.push(V(s*.005,0,0),V(s*.15,dy*1.6,dz-.02))}w.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(pts),whiskM))}
/* ears with long tufts */
const ears=[];for(const s of[-1,1]){const e=new T.Group();e.position.set(s*.115,.13,-.02);e.rotation.z=-s*.28;head.add(e);ears.push(e);
const earG=(w,h,d,col)=>surf(16,10,(u,v)=>{const a=u*TAU,r=Math.pow(Math.cos(v*Math.PI/2),.7)*(1+.25*Math.sin(v*Math.PI));return[V(Math.sin(a)*w*r,v*h,Math.cos(a)*d*r),col(v)]},true);
add(earG(.06,.135,.032,v=>mixed(fur,dark,v)),furMat,0,0,0,e);add(earG(.035,.095,.012,()=>C(0xe0a090)),furMat,0,.012,.028,e);
for(const[dx,h,r]of[[0,.1,0],[-.014,.07,.35],[.014,.07,-.35]]){const t=add(new T.ConeGeometry(.013,h,5),L(P.dark),dx*1.5,.12+h*.35,0,e);t.rotation.z=r}}

/* --- hind legs: round haunches and long soft feet --- */
for(const s of[-1,1]){const h=add(blobby(.115,.14,.17,d=>coatAt(d)),furMat,0,0,0);grow(h,null);h.userData.at=k=>{const q=section(.16,k);h.position.set(s*(q.w-.055),.155,-.01);h.scale.setScalar(1+k*(k<0?.26:.14))};
const f=new T.Group();b.add(f);grow(f,null);f.userData.at=k=>{const q=section(.08,k);f.position.set(s*(q.w*.72),.038,q.f*.55);f.rotation.y=s*.22};
add(blobby(.062,.038,.125,d=>mixed(fur,tip,ss(.2,.9,d.z)*.7)),furMat,0,0,.04,f);for(const x of[-.033,0,.033])add(Sph(.02,8,6),L(P.tip),x,-.012,.155,f).scale.z=1.4}

/* --- tail: one big soft plume, up the back and curling at the tip --- */
const tail=new T.Group();tail.position.set(0,.15,-.2);b.add(tail);
const tpts=[V(0,0,0),V(0,-.01,-.17),V(0,.15,-.31),V(0,.39,-.32),V(0,.62,-.27),V(0,.8,-.3),V(0,.9,-.44),V(0,.93,-.62)];
const tail2=(t,a)=>{const puff=.045+.16*Math.pow(Math.sin(Math.PI*clamp(t*.9+.02,0,1)),.8),tuft=1+.07*Math.sin(a*9+t*4)*Math.sin(a*4-t*9)+.035*Math.sin(a*13+t*17);return puff*tuft*(1-Math.pow(ss(.6,1,t),1.3)*.99)};
add(limb(tpts,tail2,(t,a)=>{const edge=Math.pow(Math.abs(Math.sin(a)),2.5);return mixed(mixed(dark,fur,ss(0,.5,t)+.12*Math.sin(a*9+t*4)),tip,edge*.8+ss(.72,1,t)*.7)},0,1,56),furMat,0,0,0,tail);

/* --- arms, little paws, and the acorn they hold --- */
const nut=new T.Group();b.add(nut);
{const shell=surf(20,14,(u,v)=>{const a=u*TAU,e=(v-.5)*Math.PI,r=Math.cos(e);return[V(Math.sin(a)*r*.058,Math.sin(e)*(e<0?.082:.068),Math.cos(a)*r*.058),C(0xffffff)]},true);add(shell,nutM,0,0,0,nut);
add(new T.SphereGeometry(.066,18,8,0,TAU,0,Math.PI*.48),cupM,0,.018,0,nut);add(new T.CylinderGeometry(.008,.012,.045,6),cupM,0,.09,0,nut).rotation.z=.35;add(Sph(.01,6,4),cupM,0,-.082,0,nut)}
grow(nut,null);nut.userData.at=k=>{nut.position.set(0,.445,section(.44,k).f+.1)};
const arms=[];for(const s of[-1,1]){const arm=new T.Group();b.add(arm);arms.push(arm);
const pts=k=>{const q=section(.49,k),z=section(.44,k).f;return[V(s*(q.w-.05),.53,.02),V(s*(q.w+.025),.45,.09),V(s*(q.w*.58),.405,z+.05),V(s*.072,.432,z+.09)]};
const thin=k=>1+Math.min(k,0)*.16,thick=(t,k)=>lerp(.072,.033,t)*thin(k);
grow(add(new T.BufferGeometry(),furMat,0,0,0,arm),k=>limb(pts(k),t=>thick(t,k),t=>mixed(fur,tip,ss(.75,1,t))));
if(jacket){
/* the sleeves keep their size too: long and roomy on a thin arm, riding up a fat one */
const end=k=>.74+.11*loose(k)-.11*over(k);
const sleeve=(r,col,t0,t1,nv)=>grow(add(new T.BufferGeometry(),linen,0,0,0,arm),k=>{const e=end(k);return limb(pts(k),t=>thick(t,cut(k))+r*(1-.6*ss(e-.02,e+.06,t))+.022*loose(k)*ss(.1,.6,t)*(1-.7*ss(e-.2,e,t))*(1+.25*Math.sin(t*38)),()=>col,t0*e,t1*e,nv)});
sleeve(.016,RED,0,1,18);sleeve(.024,BLACK,.86,1.06,4)}
const paw=new T.Group();arm.add(paw);grow(paw,null);paw.userData.at=k=>paw.position.copy(pts(k)[3]);
add(blobby(.036,.033,.042,()=>tip),furMat,0,0,0,paw);for(let i=0;i<3;i++){const f=add(Sph(.0125,8,6),L(P.tip),-s*.028,.024-i*.024,.022,paw);f.scale.x=1.7}}

/* --- a ceremonial scarlet tunic in matte linen: stand collar, black frogging, epaulettes and belt --- */
if(jacket){
const top=.6,hem=k=>.11-.035*loose(k)+.085*over(k);
/* the rows that are buttoned; between them the front pulls apart once it is too tight */
const ROWS=[.485,.405,.325,.218],held=y=>Math.max(...ROWS.map(r=>Math.exp(-Math.pow((y-r)/.019,2))));
const gape=(y,k)=>.004+Math.pow(over(k),1.3)*(.05+.4*(1-held(y))*ss(.57,.4,y)+.25*ss(.2,.1,y));
const cloth=(y,a,k,o=.02)=>{const l=loose(k),v=over(k),front=ss(.5,1.2,Math.min(a,TAU-a)),low=ss(.42,.14,y);
/* sagging folds when loose; squeezed by the belt, and bulging above it, when tight */
const sag=l*(.01+.02*low+.015*Math.sin(a*7+y*9)*low+.008*Math.sin(y*75+a*2)*ss(.5,.3,y)),
 bulge=v*(.016*Math.exp(-Math.pow((y-.3)/.05,2))-.012*Math.exp(-Math.pow((y-.218)/.03,2)));
return body(y,a,cut(k),o+sag+bulge+.003*Math.sin(a*9+y*31)*low*front)};
const flat=c=>()=>c;
const band=(yOf,a0,a1,o,colAt,nu=40,nv=2)=>grow(add(new T.BufferGeometry(),linen),k=>surf(nu,nv,(u,v)=>{const[y,a]=yOf(u,v,k);return[cloth(y,a,k,o),colAt(u,v,k)]}));
/* the body of the tunic, open down the front by as much as it is strained; pale stress lines at the buttons */
const open=(y,u,k)=>lerp(gape(y,k),TAU-gape(y,k),u);
band((u,v,k)=>{const y=lerp(hem(k),top,v);return[y,open(y,u,k)]},0,0,.02,(u,v,k)=>{const y=lerp(hem(k),top,v),near=Math.min(u,1-u),pull=over(k)*held(y)*ss(.2,.02,near);
return mixed(mixed(RED,REDD,pull*.8+loose(k)*.3*Math.max(0,Math.sin(u*44+y*9))*ss(.4,.2,y)),C(0xe8695c),over(k)*held(y+.014)*ss(.13,.02,near)*.6)},56,48);
/* black piping round the hem and down both front edges */
band((u,v,k)=>{const y=hem(k)+v*.014;return[y,open(y,u,k)]},0,0,.026,flat(BLACK),56,1);
for(const s of[-1,1])band((u,v,k)=>{const y=lerp(hem(k),top,v);return[y,s*(gape(y,k)+u*.05)]},0,0,.026,flat(BLACK),2,48);
/* black frogging across the chest, a button at each end; it was cut short, so it has to stretch */
ROWS.slice(0,3).forEach((y,i)=>{const full=[.82,.7,.56][i],wide=k=>full*(1-.22*over(k));
band((u,v,k)=>[y-.01+v*.02*(1-.3*over(k)),lerp(-wide(k),wide(k),u)],0,0,.029,flat(BLACK),30,1);
for(const s of[-1,0,1]){const bt=add(Sph(s?.022:.019,12,10),black);bt.scale.z=.55;grow(bt,null);
bt.userData.at=k=>{const pp=!s&&i===2&&over(k)>.9,a=s?s*wide(k):gape(y,k)+(pp?.3:.04),pop=i===2&&!s&&over(k)>.9;bt.position.copy(cloth(y,a,k,.036));if(pop)bt.position.y-=.05;bt.rotation.set(pop?.7:0,a,0)}}});
/* a thread left dangling where the lowest button has popped */
const thread=add(new T.CylinderGeometry(.0035,.0035,.05,4),black);grow(thread,null);thread.userData.at=k=>{thread.visible=over(k)>.9;thread.position.copy(cloth(.3,gape(.3,k)+.05,k,.036));thread.rotation.z=.25};
/* belt: slung low and crooked in spring, digging in by late autumn */
const beltY=(a,k)=>.19-.045*loose(k)+.028*loose(k)*Math.sin(a);
band((u,v,k)=>{const a=open(.218,u,k);return[beltY(a,k)+v*.055*(1-.2*over(k)),a]},0,0,.034,flat(BLACK),56,1);
const buckle=add(new T.BoxGeometry(.085,.064,.018),black);grow(buckle,null);buckle.userData.at=k=>{const a=gape(.218,k)*.9;buckle.position.copy(cloth(beltY(0,k)+.028,a,k,.044));buckle.rotation.set(0,a,.12*loose(k))};
add(new T.BoxGeometry(.045,.03,.008),L(0xbb2c28),0,0,.009,buckle);
/* tall stand collar: gapes round a thin neck */
for(const[y0,y1,o]of[[.535,.625,.034],[.615,.634,.041]])band((u,v,k)=>{const y=lerp(y0,y1,v)-.02*loose(k);return[y,lerp(.13+.2*over(k),TAU-.13-.2*over(k),u)]},0,0,o,flat(BLACK),36,2);
/* squared-off shoulders with fringed epaulettes; too wide in spring, they droop */
for(const s of[-1,1]){const ep=new T.Group();b.add(ep);grow(ep,null);ep.userData.at=k=>{const q=section(.49,cut(k));ep.position.set(s*(q.w+.012+.03*loose(k)),.565-.022*loose(k),.012);ep.rotation.z=-s*(.42+.35*loose(k))};
add(new T.BoxGeometry(.13,.028,.11),black,0,0,0,ep);add(new T.BoxGeometry(.085,.01,.07),L(0xb5332c),-s*.008,.018,0,ep);add(Sph(.016,10,8),black,-s*.035,.022,0,ep);
for(let i=0;i<7;i++)add(new T.CylinderGeometry(.0085,.0085,.055,5),black,s*.064,-.028,-.048+i*.016,ep)}}

let at=-1;
const set=k=>{k=Math.round(clamp(k,-1,1)*20)/20;if(k===at)return;at=k;g.updateMatrixWorld(true);
for(const[m,fn]of fat){if(fn){m.geometry.dispose();m.geometry=fn(k)}else m.userData.at(k)}
const bush=1+Math.min(k,0)*.3;tail.scale.set(bush,1,bush)};
set(0);
/* breathing life into it: tail swish, ear flicks, blinks; digging pats the paws down */
const live=(t,o,digging)=>{tail.rotation.x=Math.sin(t*2.1+o)*.05;tail.rotation.z=Math.sin(t*1.4+o*2)*.07;head.rotation.x=digging?.28:Math.sin(t*1.7+o)*.04;head.rotation.z=digging?0:Math.sin(t*.9+o*3)*.09;
ears[0].rotation.x=Math.max(0,Math.sin(t*2.3+o*5)-.93)*4;const shut=(t+o*1.9)%4.1<.12;eyes.forEach(e=>e.scale.y=shut?.12:1);
arms.forEach((a,i)=>{a.position.y=digging?-.16+Math.sin(t*22+i*Math.PI)*.04:0;a.position.z=digging?.04:0})};
return{g,b,nut,set,live}}
return make})();
