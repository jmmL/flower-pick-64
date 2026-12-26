/* ===== the frog and the hedgehog, shared by the garden, the frog choir and the journal ===== */
/* A frog about .7 across, sat on y=0 and facing +z. Returns its group, with the throat that puffs and the
   mouth that opens (scale.y .14 is shut). Every frog shares one skin. */
const frogModel=(()=>{let geo,extra;
const V=(x,y,z)=>new T.Vector3(x,y,z),G=0x74b446,DK=0x3f7a30,BELLY=0xf4ecb4;
const skin=()=>{const{ball,limb,ss}=clay,P=[ball([0,.2,-.04],[.25,.2,.29],G),ball([0,.29,.13],[.26,.16,.19],G,{k:.08})];
for(const s of[-1,1])P.push(ball([s*.145,.43,.13],[.108,.108,.1],G,{k:.04}),
/* folded back legs: a thigh along each side, the shin doubled under it and a long foot */
limb([s*.17,.14,-.2],[s*.3,.2,.02],.085,.065,G,{k:.035}),limb([s*.3,.2,.02],[s*.31,.055,-.17],.058,.038,G,{k:.015}),limb([s*.31,.05,-.17],[s*.34,.028,.07],.034,.026,G,{k:.02}),
/* front legs, turned in at the elbow */
limb([s*.15,.17,.18],[s*.235,.085,.22],.058,.042,G,{k:.035}),limb([s*.235,.085,.22],[s*.18,.028,.31],.04,.028,G,{k:.02}));
/* toes, spread wide, each ending in a round pad */
for(const s of[-1,1])for(const[x0,z0,list]of[[s*.34,.07,[[.42,.15],[.35,.2],[.27,.18]]],[s*.18,.31,[[.245,.38],[.17,.405],[.1,.375]]]])for(const[tx,tz]of list)P.push(limb([x0,.026,z0],[s*tx,.018,tz],.022,.014,G,{k:.012}),ball([s*tx,.02,tz],[.026,.019,.026],0x9fcc5c,{k:.008}));
const dark=new T.Color(DK),pale=new T.Color(BELLY),line=new T.Color(0xc8e070),spots=[[.11,.4,-.1,.06],[-.15,.33,-.19,.065],[.19,.28,-.14,.05],[-.21,.25,.01,.045],[.02,.33,-.27,.055],[.29,.2,-.05,.04],[-.3,.19,-.06,.042],[-.09,.41,-.02,.035]];
return clay.mesh(P,{cell:.014,paint:(c,x,y,z,nx,ny,nz)=>{
for(const[a,b,d,r]of spots)c.lerp(dark,ss(1.15,.75,Math.hypot(x-a,y-b,z-d)/r));
/* a pale stripe down the back and a cream front */
c.lerp(line,ss(.026,.012,Math.abs(x))*ss(.2,.6,ny)*ss(.14,.04,z));
c.lerp(pale,ss(.27,.19,y)*ss(.12,.2,z)*ss(.22,.14,Math.abs(x))*ss(-.1,.35,nz))}})};
const bits=()=>{const tube=(pts,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),16,r,5,false);
return{lips:tube([[-.19,.285,.245],[-.1,.262,.305],[0,.258,.322],[.1,.262,.305],[.19,.285,.245]],.0085),
lid:new T.TorusGeometry(.072,.017,6,18,Math.PI)}};
return()=>{geo=geo||skin();extra=extra||bits();const g=new T.Group();prop(g,geo,clay.skin,0,0,0);
const gold=Ph(0xf4c531,{shininess:100,specular:0xffffff}),lidM=L(0x5e9a38);
for(const s of[-1,1]){const e=new T.Group();e.position.set(s*.148,.452,.19);e.rotation.y=s*.3;g.add(e);
prop(e,Sph(.068,14,12),gold,0,0,0);prop(e,Sph(1,10,8),eyeM,0,-.002,.05).scale.set(.042,.027,.022);prop(e,Sph(.013,6,5),B(0xffffff),.018,.02,.066);
prop(e,extra.lid,lidM,0,.004,.016).rotation.x=-.25;
prop(g,Sph(.012,6,5),B(0x2a4020),s*.045,.34,.315)}
prop(g,extra.lips,B(0x2f5a24),0,0,0);
const throat=prop(g,Sph(.15,14,10),L(BELLY),0,.14,.15);throat.scale.set(1,.7,.7);
const mouth=prop(g,Sph(.1,12,9),B(0x7a2a30),0,.255,.255);mouth.scale.set(1.25,.14,.4);
return{g,throat,mouth}}})();

/* A hedgehog about .8 long, stood on y=0 and facing +z: a soft brown skin under a coat of spines, each dark
   at the root and pale at the tip, lying back from the face. */
const hedgehogModel=()=>{const{ball,limb,ss}=clay,FACE=0xe0bc90,FUR=0x9a7456,V=(x,y,z)=>new T.Vector3(x,y,z),g=new T.Group();
const P=[ball([0,.24,-.06],[.28,.22,.35],0x6a5040),ball([0,.17,.02],[.25,.13,.3],FUR,{k:.05}),ball([0,.2,.23],[.165,.15,.16],FACE,{k:.07}),limb([0,.19,.3],[0,.165,.49],.098,.033,FACE,{k:.05})];
for(const s of[-1,1]){P.push(ball([s*.125,.335,.24],[.052,.056,.025],FUR,{k:.015}),ball([s*.09,.15,.29],[.07,.06,.07],FACE,{k:.04}));
for(const[x,z]of[[.15,.19],[.18,-.2]]){P.push(limb([s*x,.14,z-.02],[s*(x+.01),.04,z+.01],.055,.035,0x8a6448,{k:.03}),ball([s*(x+.01),.03,z+.035],[.052,.03,.06],0xd0a078,{k:.015}));
for(const t of[-.03,0,.03])P.push(limb([s*(x+.01)+t*.7,.022,z+.07],[s*(x+.01)+t*1.25,.014,z+.11],.016,.01,0xd0a078,{k:.008}))}}
const mask=new T.Color(0x8a6448),inner=new T.Color(0xd89088);
prop(g,clay.mesh(P,{cell:.014,paint:(c,x,y,z,nx,ny,nz)=>{const ax=Math.abs(x);
/* a darker patch round each eye, running back to the ear, and pink inside the ears */
c.lerp(mask,ss(1.2,.7,Math.hypot((ax-.09)/.06,(y-.245)/.045,(z-.33)/.09)));
c.lerp(inner,ss(1,.6,Math.hypot((ax-.125)/.035,(y-.335)/.038))*ss(.1,.6,nz)*ss(.2,.23,z))}}),clay.skin,0,0,0);
for(const s of[-1,1]){prop(g,Sph(.032,12,10),eyeM,s*.082,.247,.372);prop(g,Sph(.01,6,5),B(0xffffff),s*.076,.26,.401)}
prop(g,Sph(.038,12,10),Ph(0x2a1a14,{shininess:110,specular:0x888888}),0,.174,.522);
prop(g,new T.TubeGeometry(new T.CatmullRomCurve3([V(-.05,.12,.4),V(0,.128,.455),V(.05,.12,.4)]),10,.006,4,false),B(0x5a3428),0,0,0);
/* the coat */
const spine=new T.ConeGeometry(.022,.15,5,3).translate(0,.055,0),sp=spine.attributes.position,shade_=[[0x4a3428,0x8b6b4c,0xf4e2c0],[0x3a281e,0x6a5040,0xc8a878],[0x5a4030,0xa8845f,0xfbf0d8]].map(cs=>{const a=[];
for(let i=0;i<sp.count;i++){const t=clamp((sp.getY(i)+.02)/.15,0,1),c=new T.Color(cs[t<.3?0:t<.7?1:2]);a.push(c.r,c.g,c.b)}return new T.Float32BufferAttribute(a,3)});
const up=V(0,1,0),list=[],m=new T.Matrix4(),q=new T.Quaternion(),N=520;
for(let i=0;i<N;i++){const y=1-i/N*1.25,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996,d=V(Math.cos(a)*r,y,Math.sin(a)*r);if(d.z>.66||d.z>.28&&d.y<.6||d.y<-.2)continue;
const p=V(d.x*.265,.24+d.y*.205,-.06+d.z*.335),n=V(d.x,Math.max(d.y,.05),d.z-1.05).normalize(),k=.82+.3*((i*7)%5)/5,c=spine.clone();c.setAttribute('color',shade_[i%3]);
list.push(c.applyMatrix4(m.compose(p,q.setFromUnitVectors(up,n),V(1,k,1))))}
prop(g,merge(list),L(0xffffff,{vertexColors:true,opacity:.5}),0,0,0);
return g};
