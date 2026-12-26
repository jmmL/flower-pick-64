/* ===== Gus's hats: one built-up model each =====
   The journal and the stall show pictures of these very models (see drawHat). Each keeps the height, width and
   seat of the hat it replaced, so his ears still fit it (see EARS in actors.js). All are welded into a piece or
   two, so detail here costs the phone very little. */
const VC=o=>L(0xffffff,Object.assign({vertexColors:true,side:T.DoubleSide},o||{}));
/* A shape turned on a lathe. prof is [radius, height, colour] from the underside round to the top; a point given
   twice with two colours makes a crisp edge. o.a0/a1 turn only part of the way, o.twist winds it as it rises, and
   o.warp(x,y,z,angle,i) moves each point. */
function turnedGeo(prof,o={}){const full=o.a0===undefined,a0=o.a0||0,a1=full?Math.PI*2:o.a1,n=o.seg||48,cols=full?n:n+1,pos=[],col=[],idx=[],C=new T.Color();
prof.forEach(([r,y,c],i)=>{for(let j=0;j<cols;j++){const a=a0+(a1-a0)*j/n,t=a+(o.twist||0)*y;let p=[Math.sin(t)*r,y,Math.cos(t)*r];if(o.warp)p=o.warp(...p,t,i);
pos.push(...p);C.set(o.col?o.col(c,t,i):c);col.push(C.r,C.g,C.b)}});
for(let i=0;i<prof.length-1;i++)for(let j=0;j<n;j++){const a=i*cols+j,b=i*cols+(j+1)%cols,d=a+cols,e=b+cols;idx.push(a,b,d,b,e,d)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g}
const shade=(c,k)=>new T.Color(c).multiplyScalar(k).getHex();
/* a flat shape with a little thickness, facing +z: star or crescent */
function starGeo(r,d=.014,n=5,inner=.45){const s=new T.Shape();for(let i=0;i<=n*2;i++){const a=i/(n*2)*Math.PI*2+Math.PI/2,q=i%2?r*inner:r;s[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false})}
function moonGeo(r,d=.014){const s=new T.Shape();s.absarc(0,0,r,.6,Math.PI*2-.6,false);s.absarc(r*.55,0,r*.72,Math.PI*2-1,1,true);return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:10})}
/* stand a flat thing on a turned surface, looking outwards at angle a */
function pin(h,geo,mat,a,r,y,lean=0){const m=M(geo,mat);m.position.set(Math.sin(a)*r,y,Math.cos(a)*r);m.rotation.set(lean,a,0,'YXZ');h.add(m);return m}
/* a fluffy ball of tufts */
function pompom(r,c,n=42){const gs=[tint(Sph(r*.82,12,9),shade(c,.9))];for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,q=Math.sqrt(1-y*y),a=i*2.39996;gs.push(tint(new T.IcosahedronGeometry(r*.3,0).translate(Math.cos(a)*q*r*.86,y*r*.86,Math.sin(a)*q*r*.86),i%3?c:shade(c,.93)))}return merge(gs)}
const tubeGeo=(pts,r,seg=16)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),seg,r,7);
const hoop=(r,t,y,c)=>tint(new T.TorusGeometry(r,t,6,48).rotateX(Math.PI/2).translate(0,y,0),c);
/* plaited straw: rings of two tones, each a little proud of the next */
const plait=(from,to,n,light,dark)=>{const out=[];for(let i=0;i<n;i++){const at=k=>[lerp(from[0],to[0],k),lerp(from[1],to[1],k)];
out.push([...at(i/n),dark],[...at((i+.3)/n),light],[...at((i+1)/n),light])}return out};
const weaveCol=(c,a)=>shade(c,1+.045*Math.sign(Math.sin(a*36)));

const HAT_MODELS={
/* a wide plaited sun hat with a wavy brim, a red ribbon with two tails and a daisy tucked in */
straw(){const h=new T.Group(),s=0xf0d48c,d=0xd2a85c;h.position.set(0,.34,-.02);h.rotation.z=.1;
const prof=[...plait([.37,-.03],[.66,-.045],4,shade(s,.92),shade(d,.9)),[.695,-.02,d],[.7,0,d],[.685,.022,s],...plait([.66,.035],[.45,.03],4,s,d),
...plait([.445,.035],[.4,.31],5,s,d),[.36,.37,s],[.27,.4,d],[.25,.4,s],[.13,.385,s],[.001,.375,d]];
const brim=(x,y,z)=>{const r=Math.hypot(x,z),k=clamp((r-.45)/.25,0,1),a=Math.atan2(x,z);return[x,y+k*k*(.04*Math.sin(a*3+.6)-.012),z]};
h.add(M(turnedGeo(prof,{seg:72,warp:brim,col:weaveCol}),VC()));
h.add(M(turnedGeo([[.446,.04,0xa84840],[.455,.05,0xd8645c],[.448,.135,0xd8645c],[.436,.145,0xa84840]],{seg:48}),VC()));
for(const[dx,rz]of[[-.05,-.35],[.07,.28]]){const t=M(new T.BoxGeometry(.085,.3,.02),L(0xc9554e));t.position.set(dx-.12,-.01,-.555);t.rotation.set(.7,-.2,rz);h.add(t)}
for(const q of[-1,1]){const b=M(Sph(.07,10,8),L(0xc9554e));b.position.set(-.12+q*.07,.09,-.44);b.scale.set(1.3,.75,.55);h.add(b)}
const f=new T.Group();f.position.set(.38,.13,.27);f.rotation.set(-.25,.95,0,'YXZ');h.add(f);
for(let i=0;i<9;i++){const a=i/9*Math.PI*2,p=M(Sph(.065,8,6),L(i%2?0xfff8f0:0xf6b8cc));p.position.set(Math.cos(a)*.085,Math.sin(a)*.085,.012);p.scale.set(1.5,.7,.35);p.rotation.z=a;f.add(p)}
const c=M(Sph(.055,10,8),L(0xf4b420));c.scale.z=.6;c.position.z=.04;f.add(c);
for(const[a,rz]of[[1.25,.5],[.65,-.6]]){const l=M(Sph(.075,8,6),L(0x6c9a44));l.scale.set(1.5,.6,.25);pin(h,l.geometry,l.material,a,.46,.09).scale.copy(l.scale);h.children[h.children.length-1].rotation.z=rz}
return h},
/* a ribbed knitted beanie with a turned-up cuff and a fat bobble */
beanie(){const h=new T.Group(),red=0xd2524a,white=0xfbf6ee;h.position.y=.18;
const rib=(k,n)=>(x,y,z,a)=>{const q=1+k*(Math.abs(Math.sin(a*n/2))-.6);return[x*q,y,z*q]};
const prof=[];for(let i=0;i<=14;i++){const t=i/14*Math.PI/2;const c=i===8||i===9?white:red;prof.push([Math.max(.001,Math.cos(t)*.475),Math.sin(t)*.475,c])}
h.add(M(turnedGeo(prof,{seg:120,warp:rib(.05,30),col:(c,a)=>shade(c,.86+.14*Math.abs(Math.sin(a*15)))}),VC()));
h.add(M(turnedGeo([[.46,-.06,white],[.515,-.065,white],[.54,-.03,white],[.54,.05,white],[.515,.085,white],[.47,.09,white]],{seg:120,warp:rib(.045,30),col:(c,a)=>shade(c,.84+.16*Math.abs(Math.sin(a*15)))}),VC()));
const p=M(pompom(.15,white),VC());p.position.y=.56;h.add(p);return h},
/* a tall silk hat: a flared crown, a brim curled up at the sides, a red band with a brass buckle */
top(){const h=new T.Group(),silk=0x342c40,sheen=0x54486a;h.position.y=.36;h.rotation.z=-.08;
const prof=[[.3,-.028,silk],[.5,-.03,silk],[.55,-.014,silk],[.56,.008,sheen],[.545,.028,sheen],[.5,.03,silk],[.37,.028,silk],[.352,.06,silk],[.34,.24,silk],[.352,.42,silk],[.385,.57,silk],[.394,.6,sheen],[.375,.62,sheen],[.3,.628,silk],[.001,.635,silk]];
const curl=(x,y,z)=>{const r=Math.hypot(x,z),k=clamp((r-.38)/.18,0,1);return[x,y+k*k*(.085*(x*x/(r*r||1))-.02),z]};
h.add(M(turnedGeo(prof,{seg:48,warp:curl,col:(c,a)=>shade(c,1+.22*Math.pow(Math.max(0,Math.cos(a+.7)),12))}),VC()));
h.add(M(turnedGeo([[.352,.055,0x8c2c28],[.368,.062,0xcc4c42],[.362,.175,0xcc4c42],[.345,.185,0x8c2c28]],{seg:48}),VC()));
const gold=L(0xf2c25c);for(const[w,hh,x,y]of[[.15,.028,0,.065],[.15,.028,0,-.065],[.028,.15,-.065,0],[.028,.15,.065,0],[.012,.14,0,0]]){const b=M(new T.BoxGeometry(w,hh,.022),gold);b.position.set(x,.12+y,.371);h.add(b)}
return h},
/* an explorer's helmet: six stitched panels, a drooping peak all round, a leather band and a brass badge */
pith(){const h=new T.Group(),k=0xcdb67c,dk=0x8c7648;h.position.y=.31;
const prof=[[.44,-.02,dk],[.64,-.055,dk],[.69,-.05,dk],[.695,-.032,k],[.68,-.015,k],[.58,.012,k],[.49,.045,k],[.465,.06,k]];
for(let i=1;i<=10;i++){const t=i/10*Math.PI/2;prof.push([Math.max(.001,Math.cos(t)*.465),.06+Math.sin(t)*.36,k])}
const long=(x,y,z)=>{const r=Math.hypot(x,z),w=clamp((r-.47)/.22,0,1);return[x*(1-.02*w),y-w*.035*Math.max(0,-z/(r||1)),z*(1+.07*w)]};
h.add(M(turnedGeo(prof,{seg:48,warp:long}),VC()));
for(let i=0;i<6;i++){const a=i/6*Math.PI*2+Math.PI/6,pts=[];for(let j=0;j<=6;j++){const t=j/6*Math.PI/2;pts.push([Math.sin(a)*Math.cos(t)*.468,.065+Math.sin(t)*.362,Math.cos(a)*Math.cos(t)*.468])}h.add(M(tubeGeo(pts,.012,12),L(0xa89058)))}
h.add(M(turnedGeo([[.468,.055,0x6a4a2a],[.482,.068,0x8a6038],[.472,.14,0x8a6038],[.455,.15,0x6a4a2a]],{seg:48}),VC()));
const n=M(Sph(.055,10,8),L(dk));n.position.y=.425;n.scale.y=.6;h.add(n);
pin(h,new T.CylinderGeometry(.075,.075,.025,16).rotateX(Math.PI/2),Ph(0xf2c25c,{shininess:90,specular:0xffffff}),0,.478,.115,-.2);
pin(h,starGeo(.048),L(0x8a5a2a),0,.486,.115,-.2);return h},
/* a soft puffy beret slouched to one side, on a leather rim, with its little stalk */
beret(){const h=new T.Group(),p=0x955174,d=0x6e3656;h.position.set(.04,.41,0);h.rotation.z=-.22;
const prof=[[.3,-.11,0x4a2a38],[.41,-.1,0x4a2a38],[.425,-.075,0x6a4030],[.415,-.05,0x6a4030],[.43,-.045,d],[.52,-.02,d],[.55,.035,p],[.52,.095,p],[.42,.14,p],[.28,.163,p],[.13,.17,p],[.001,.17,p]];
const slouch=(x,y,z)=>{const r=Math.hypot(x,z),k=clamp((r-.4)/.15,0,1),side=x/(r||1);return[x*(1+.1*k*Math.max(0,side)),y-k*.05*Math.max(0,side),z]};
h.add(M(turnedGeo(prof,{seg:56,warp:slouch}),VC()));
for(let i=0;i<8;i++){const a=i/8*Math.PI*2,at=(r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r];h.add(M(tubeGeo([at(.06,.172),at(.28,.166),at(.43,.14),at(.525,.094)],.006,8),L(0x7e4262)))}
h.add(M(tubeGeo([[0,.16,0],[0,.215,0],[.025,.255,0],[.065,.265,0]],.024,8),L(d)));return h},
/* a school cap in four colours with a button, a peak and a twirling propeller */
prop(A){const h=new T.Group(),cs=[0xe05050,0xf2c25c,0x4a78d4,0x3f9a5c,0xf2c25c,0x4a78d4];h.position.y=.2;
const dome=[];for(let i=0;i<=10;i++){const t=i/10*Math.PI/2;dome.push([Math.max(.02,Math.cos(t)*.485),Math.sin(t)*.47,0xffffff])}
const sector=Math.PI*2/6;for(let i=0;i<6;i++){h.add(M(turnedGeo(dome,{a0:i*sector,a1:(i+1)*sector,seg:8,col:()=>cs[i]}),VC()));
const pts=dome.map(([r,y])=>[Math.sin(i*sector)*(r+.004),y+.004,Math.cos(i*sector)*(r+.004)]);h.add(M(tubeGeo(pts,.008,12),L(0x3a2a22)))}
h.add(M(hoop(.485,.026,.012,0x4a2e20),VC()));
h.add(M(turnedGeo([[.47,.02,0x2f58a8],[.73,-.005,0x2f58a8],[.75,.012,0x6a98ec],[.73,.028,0x4a78d4],[.47,.05,0x4a78d4]],{a0:-.95,a1:.95,seg:20,warp:(x,y,z,a,i)=>{const e=1-Math.pow(Math.abs(a)/.95,4),r=Math.hypot(x,z),q=.47+(r-.47)*Math.max(.04,e);return[x/r*q,y,z/r*q]}}),VC()));
const b=M(Sph(.07,12,8),L(0xe05050));b.position.y=.475;b.scale.y=.7;h.add(b);
const pr=new T.Group();pr.position.y=.6;const ax=M(new T.CylinderGeometry(.022,.022,.13,8),L(0x9a9aa4));ax.position.y=-.06;pr.add(ax);
[0xf2c25c,0xe05050,0x4a78d4].forEach((c,i)=>{const arm=new T.Group();arm.rotation.y=i/3*Math.PI*2;const bl=M(Sph(.17,14,8),L(c));bl.position.x=.21;bl.scale.set(1.25,.1,.44);bl.rotation.x=.45;arm.add(bl);pr.add(arm)});
const nut=M(Sph(.045,10,8),Ph(0xf2c25c,{shininess:90}));nut.position.y=.02;pr.add(nut);h.add(pr);if(A)A.prop=pr;return h},
/* a tall crooked wizard's hat with a wavy brim, a buckled band, gold stars and a moon */
wizard(){const h=new T.Group(),b=0x4f5cbc,d=0x37408e;h.position.y=.32;h.rotation.z=-.1;
const prof=[[.4,-.028,d],[.62,-.035,d],[.66,-.018,d],[.665,.004,0x7884dc],[.645,.022,b],[.5,.032,b],[.45,.045,b]];
const R_=y=>.445*Math.pow(1-clamp((y-.04)/1.18,0,1),1.05)+.004;for(let i=0;i<=20;i++){const y=.05+i/20*1.17;prof.push([R_(y),y,b])}
const bend=y=>{const k=clamp((y-.55)/.67,0,1);return[k*k*.3,-k*k*k*.2,-k*k*.08]};
const warp=(x,y,z,a)=>{const r=Math.hypot(x,z),w=clamp((r-.46)/.2,0,1),[dx,dy,dz]=bend(y),crease=y>.42&&y<.75?Math.max(0,Math.sin((y-.42)*19))*.022*Math.max(0,Math.cos(a-1.4)):0;
return[x*(1-crease/(r||1)*2)+dx,y+dy+w*w*.045*Math.sin(a*3-.5),z+dz]};
h.add(M(turnedGeo(prof,{seg:56,warp}),VC()));
h.add(M(turnedGeo([[.448,.052,0x8a6a2a],[.458,.062,0xe0b04c],[.41,.16,0xe0b04c],[.392,.168,0x8a6a2a]],{seg:56}),VC()));
const gold=B(0xffe27a);for(const[a,y,s]of[[.45,.34,.085],[-.75,.5,.06],[.9,.68,.052],[-.3,.82,.045],[2.4,.4,.07],[-2.2,.62,.06]]){const[dx,dy,dz]=bend(y),m=pin(h,starGeo(s),gold,a,R_(y)+.004,y,-.34);m.position.x+=dx;m.position.y+=dy;m.position.z+=dz}
pin(h,moonGeo(.085),gold,-.3,R_(.46)+.004,.46,-.34);
for(const[w,hh,x,y]of[[.14,.026,0,.06],[.14,.026,0,-.06],[.026,.14,-.058,0],[.026,.14,.058,0]]){const q=M(new T.BoxGeometry(w,hh,.022),L(0xfbf2d0));q.position.set(x,.108+y,.438);q.rotation.x=-.34;h.add(q)}
const t=M(starGeo(.075,.03),B(0xffe27a)),[dx,dy,dz]=bend(1.22);t.position.set(dx,1.22+dy,dz-.015);h.add(t);return h},
/* a party cone wound with stripes, with a frill round the bottom and a fluffy top */
party(){const h=new T.Group(),cs=[0xf2c25c,0xe8667a,0xf2c25c,0x5a86dc];h.position.set(-.02,.455,0);h.rotation.z=.16;
const cone=[];for(let i=0;i<=12;i++){const t=i/12;cone.push([Math.max(.006,.23*(1-t)),t*.64,0xffffff])}
const sector=Math.PI*2/8;for(let i=0;i<8;i++)h.add(M(turnedGeo(cone,{a0:i*sector,a1:(i+1)*sector,seg:5,twist:4.2,col:()=>cs[i%4]}),VC()));
for(let i=0;i<12;i++){const y=.07+(i%5)*.095,a=i*2.39996,d=M(Sph(.021,8,6),L(0xfff6e6));d.position.set(Math.sin(a)*.228*(1-y/.64),y,Math.cos(a)*.228*(1-y/.64));h.add(d)}
h.add(M(turnedGeo([[.2,-.012,0x3f9a5c],[.285,-.02,0x5cc07c],[.265,.022,0x5cc07c],[.222,.04,0x3f9a5c]],{seg:96,warp:(x,y,z,a)=>{const k=1+.11*Math.abs(Math.sin(a*7)),r=Math.hypot(x,z),q=r>.23?k:1;return[x*q,y,z*q]}}),VC()));
const p=M(pompom(.09,0xfff6e6,28),VC());p.position.y=.66;h.add(p);return h},
/* a gold crown: curved points with balls, chased rims, jewels in settings and a red velvet cap */
crown(){const h=new T.Group(),gold=Ph(0xf2c25c,{shininess:120,specular:0xffffff,emissive:0x664400,emissiveIntensity:.3,side:T.DoubleSide});h.position.y=.54;
const n=96,pts=6,pos=[],idx=[];for(let j=0;j<=n;j++){const a=j/n*Math.PI*2,u=(a*pts/(Math.PI*2))%1,peak=.1+.19*Math.pow(1-Math.abs(u*2-1),1.7);
for(const[r,y]of[[.275,-.115],[.3,.04],[.3+(peak-.1)*.22,peak]])pos.push(Math.sin(a)*r,y,Math.cos(a)*r);
if(j<n){const q=j*3;for(let i=0;i<2;i++)idx.push(q+i,q+i+3,q+i+1,q+i+3,q+i+4,q+i+1)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();h.add(M(g,gold));
for(const[r,t,y]of[[.278,.026,-.11],[.296,.014,.02]]){const m=M(new T.TorusGeometry(r,t,8,48),gold);m.rotation.x=Math.PI/2;m.position.y=y;h.add(m)}
for(let i=0;i<pts;i++){const a=(i+.5)/pts*Math.PI*2,b=M(Sph(.045,10,8),gold);b.position.set(Math.sin(a)*.342,.315,Math.cos(a)*.342);h.add(b)}
for(let i=0;i<pts;i++){const c=[0xe0344c,0x3a68d4,0x2f9a5c][i%3],a=i/pts*Math.PI*2,j=M(new T.OctahedronGeometry(.062,0),Ph(c,{shininess:120,specular:0xffffff,flatShading:true,emissive:shade(c,.25)}));
j.position.set(Math.sin(a)*.296,-.046,Math.cos(a)*.296);j.rotation.y=a;j.scale.set(.85,1.05,.55);h.add(j);pin(h,new T.TorusGeometry(.055,.011,6,14),gold,a,.3,-.046);
const s=M(Sph(.022,8,6),L(0xfff8ee));s.position.set(Math.sin(a+Math.PI/pts)*.305,-.046,Math.cos(a+Math.PI/pts)*.305);h.add(s)}
h.add(M(turnedGeo([[.268,-.09,0x9a2038],[.262,.04,0xb82c48],[.22,.13,0xc23450],[.12,.19,0xc23450],[.001,.2,0xc23450]],{seg:48,warp:(x,y,z,a)=>{const k=1+.05*Math.abs(Math.sin(a*3))*clamp(y/.2,0,1);return[x*k,y,z*k]}}),VC()));
const k=M(Sph(.05,10,8),gold);k.position.y=.22;h.add(k);return h}};
