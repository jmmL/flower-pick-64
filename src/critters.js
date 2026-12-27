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

/* ----- quills: a hedgehog's coat, for the small one and for the two with the campervan -----
   Spines have the same trouble as hair in a game. Hundreds of thin ones, each with a light side and a dark side
   and a line round it, turn to speckle on a phone. So this borrows from the way hair is made, and from wood carving:
   - slim spines in close rows that overlap like roof tiles, each row lying over the roots of the row behind it;
   - every spine follows the curve of the body as it lies back, rising a little towards its point, so the coat has
     one shape and does not bristle;
   - it takes its light from the smooth body underneath (own is how much of its own shape shows), so the coat has
     one clean lit side and one shaded side;
   - each is dark for most of its length and pale at the tip, so a row stands out against the row behind it.
   The coat grows on an oval: c centre, r radii, pole the way to the middle of the face. Rows are rings round the
   pole, `from` to `to` radians away from it, on every side where keep(direction) is true, counting out from the
   middle of the back. bow tips the rings as they go, so that the last of them, where the points crowd together, is
   tucked down out of sight. w and len are a spine's width and length, rise how far its point stands off the body. */
const quills=o=>{o=Object.assign({pole:[0,0,1],from:1,to:3,rows:14,bow:0,w:.036,len:.165,rise:.095,own:.12,tip:.7,keep:()=>true,cols:[0x5a3c2a,0x3a261c,0xecd2a2]},o);
const V=(x,y,z)=>new T.Vector3(x,y,z),ex=V(1,0,0),tip0=Math.atan2(o.pole[1],o.pole[2]),[root,dark,tip]=o.cols.map(c=>new T.Color(c)),pos=[],nor=[],col=[],idx=[];
const dir=(th,ph)=>{const a=tip0+o.bow*clamp((th-o.from)/(o.to-o.from),0,1),y=Math.sin(th)*Math.cos(ph),z=Math.cos(th);return V(Math.sin(th)*Math.sin(ph),y*Math.cos(a)+z*Math.sin(a),z*Math.cos(a)-y*Math.sin(a))};
const on=(th,ph)=>{const d=dir(th,ph);return V(o.c[0]+d.x*o.r[0],o.c[1]+d.y*o.r[1],o.c[2]+d.z*o.r[2])},out=(th,ph)=>{const d=dir(th,ph);return V(d.x/o.r[0],d.y/o.r[1],d.z/o.r[2]).normalize()};
/* how far round each side a row runs */
const reach=th=>{for(let a=Math.PI;a>0;a-=.03)if(o.keep(dir(th,a)))return a;return 0};
const spine=(th,ph,k,tone)=>{const p=on(th,ph),n=out(th,ph),q=on(th+.03,ph),turn=.03/q.distanceTo(p),side=V().crossVectors(q.sub(p),n).normalize(),base=pos.length/3;
/* rings from the root to the point: [how far along, how wide, colour], each a left edge, a ridge and a right edge. */
[[0,.8,root],[.4,1,dark],[o.tip,.78,dark],[o.tip+.08,.62,tip],[1,0,tip]].forEach(([t,wide,c],i)=>{
 const a=Math.min(th+turn*o.len*k*t,3)/* never past the far pole */,at=on(a,ph).addScaledVector(out(a,ph),-.012+(o.rise+.012)*k*t),w=wide*o.w*k/2;
 for(const x of i<4?[-1,0,1]:[0]){const v=at.clone().addScaledVector(side,x*w).addScaledVector(n,x?-w*.35:w*.75),m=n.clone().addScaledVector(side,x*o.own*2).normalize();
  pos.push(v.x,v.y,v.z);nor.push(m.x,m.y,m.z);const s=(i<3?tone:.5+tone*.5)*(x?.86:1);col.push(c.r*s,c.g*s,c.b*s)}});
for(let j=0;j<3;j++){const e=(j+1)%3;for(let i=0;i<9;i+=3)idx.push(base+i+j,base+i+3+j,base+i+e,base+i+e,base+i+3+j,base+i+3+e);idx.push(base+9+j,base+12,base+9+e)}};
for(let i=0;i<o.rows;i++){const th=lerp(o.from,o.to,i/(o.rows-1)),max=reach(th),round=Math.sin(th)*(o.r[0]+o.r[1])/2,n=Math.max(1,Math.round(2*max*round/(o.w*1.15)));
 for(let j=0;j<n;j++){const u=(j+(i%2?.75:.25))/n*2-1,h=Math.sin(i*12.9+j*78.2)*43758.5,luck=h-Math.floor(h);if(o.keep(dir(th,u*max)))spine(th+(luck-.5)*.05,u*max,(i?.9:.75)+luck*.22,.82+luck*.3)}}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);return g};

/* A hedgehog about .8 long, stood on y=0 and facing +z: a round back under a coat of quills, a pale face, and
   ears that sit just in front of the first row. */
const hedgehogModel=()=>{const{ball,limb,ss}=clay,FACE=0xf0cfa0,FUR=0xa87c56,PAW=0xd8a47c,V=(x,y,z)=>new T.Vector3(x,y,z),g=new T.Group();
const P=[ball([0,.265,-.08],[.285,.235,.335],0x5a4030),ball([0,.17,-.02],[.27,.13,.32],FUR,{k:.05}),ball([0,.235,.2],[.19,.175,.16],FACE,{k:.06}),limb([0,.2,.28],[0,.175,.45],.1,.04,FACE,{k:.06})];
for(const s of[-1,1]){P.push(ball([s*.155,.375,.215],[.062,.066,.03],FUR,{k:.012}),ball([s*.1,.165,.28],[.08,.07,.08],FACE,{k:.05}));
for(const[x,z]of[[.15,.17],[.17,-.22]]){P.push(limb([s*x,.14,z-.02],[s*(x+.012),.045,z+.015],.062,.044,PAW,{k:.03}),ball([s*(x+.012),.032,z+.04],[.056,.034,.066],PAW,{k:.015}));
for(const t of[-.034,0,.034])P.push(limb([s*(x+.012)+t*.8,.024,z+.08],[s*(x+.012)+t*1.2,.018,z+.108],.02,.014,PAW,{k:.008}))}}
const inner=new T.Color(0xe89a90),blush=new T.Color(0xee9c80);
prop(g,clay.mesh(P,{cell:.015,paint:(c,x,y,z,nx,ny,nz)=>{c.lerp(inner,ss(1,.6,Math.hypot((Math.abs(x)-.155)/.042,(y-.375)/.045))*ss(.1,.6,nz)*ss(.2,.23,z));
 c.lerp(blush,.75*ss(1,.6,Math.hypot((Math.abs(x)-.13)/.044,(y-.195)/.034))*ss(.2,.25,z))}}),clay.skin,0,0,0);
for(const s of[-1,1]){prop(g,Sph(.034,14,10),eyeM,s*.092,.265,.335);prop(g,Sph(.011,6,5),B(0xffffff),s*.086,.281,.363)}
prop(g,Sph(.045,14,10),L(0x2a1a14),0,.19,.49);
prop(g,new T.TubeGeometry(new T.CatmullRomCurve3([V(-.055,.128,.385),V(0,.128,.43),V(.055,.128,.385)]),10,.007,4,false),B(0x5a3428),0,0,0);
prop(g,quills({c:[0,.27,-.08],r:[.285,.24,.34],pole:[0,-.32,1],from:.98,to:2.65,rows:14,bow:.95,keep:d=>d.y>-.3}),clay.skin,0,0,0);
weld(g);return g};
