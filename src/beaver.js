/* ===== the beaver: low, heavy and all of a piece ===== */
/* mkBeaver() faces +z. walk(phase, amount) swings the legs; tail is for slapping. */
const mkBeaver=()=>{
const {ball,limb}=clay,FUR=0x6a4631,DARK=0x33251f,MUZ=0x9a785a,WEB=0x3a2a23,P=[];
/* a humped back, a thick neck and a blunt head, all one */
P.push(ball([0,.45,-.3],[.44,.42,.48],FUR),ball([0,.47,-.04],[.4,.41,.42],FUR,{k:.16}),ball([0,.43,.22],[.33,.32,.33],FUR,{k:.16}),
 limb([0,.45,.26],[0,.55,.52],.27,.21,FUR,{k:.14}),ball([0,.57,.57],[.245,.225,.25],FUR,{k:.09}),limb([0,.53,.66],[0,.49,.8],.165,.125,MUZ,{k:.05}),
 limb([0,.34,-.62],[0,.17,-.86],.2,.09,0x55392a,{k:.12}));
for(const s of[-1,1])P.push(ball([s*.17,.75,.5],[.065,.07,.045],DARK,{k:.035}),
 /* short thick legs that swell into shoulder and hip */
 limb([s*.2,.36,.24],[s*.27,.09,.44],.15,.07,FUR,{k:.1}),ball([s*.28,.055,.5],[.09,.055,.12],WEB,{k:.045}),
 limb([s*.26,.38,-.32],[s*.39,.1,-.2],.21,.09,FUR,{k:.11}),ball([s*.42,.048,-.08],[.12,.048,.21],WEB,{k:.05}));
const g=new T.Group(),skin=L(0xffffff,{vertexColors:true});
const light=new T.Color(0x80583c),geo=clay.mesh(P,{cell:.024,paint:(c,x,y,z,nx,ny,nz)=>{if(z<.5&&ny<-.3&&y>.14)c.lerp(light,clamp((-.3-ny)*2,0,.8))}});
const body=M(geo,skin);g.add(body);const F=clay.field(P);
const ss=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const leg=(s,z,hip)=>({at:[s*.24,hip,z],w:(x,y,pz)=>ss(.02,.12,x*s)*ss(hip,hip-.22,y)*ss(.3,.16,Math.abs(pz-(z+.1)))});
const bend=clay.rig(geo,{fl:leg(-1,.28,.34),fr:leg(1,.28,.34),hl:leg(-1,-.24,.34),hr:leg(1,-.24,.34)});
const add=(par,geo_,mat,x=0,y=0,z=0)=>{const m=M(geo_,mat);m.position.set(x,y,z);par.add(m);return m};
const eyeM_=Ph(0x1a0f0a,{shininess:120,specular:0x999999}),nose=L(0x2a1c18),tooth=L(0xd98a22);
const face=(y,z,a)=>clay.reach(F,0,y,z,a);
for(const s of[-1,1]){const x=face(.62,.67,s*Math.PI/2)-.027;add(body,Sph(.033,12,10),eyeM_,s*x,.62,.67);add(body,Sph(.008,6,4),B(0xffffff),s*(x+.02),.633,.692);
 add(body,new T.BoxGeometry(.045,.085,.03),tooth,s*.026,.375,.855)}
const n=add(body,Sph(.06,12,10),nose,0,.54,face(.54,0,0)+.005);n.scale.set(1.35,.8,.6);
/* the flat scaly paddle, rooted well inside the rump */
const tail=new T.Group();tail.position.set(0,.16,-.78);g.add(tail);
const T_=[limb([0,.03,.06],[0,0,-.18],.11,.075,DARK),ball([0,0,-.42],[.27,.055,.4],DARK,{k:.1})];
add(tail,clay.mesh(T_,{cell:.018}),skin);
const TF=clay.field(T_),top=(x,z)=>{let lo=0,hi=.2;for(let i=0;i<14;i++){const m=(lo+hi)/2;TF(x,m,z)<0?lo=m:hi=m}return lo+.004},pts=[];
for(const dir of[-1,1])for(let c=-4;c<=4;c++){let last=null;for(let i=0;i<=24;i++){const t=i/24*2-1,x=t*.24,z=-.43+c*.105+dir*t*.2,in_=(x/.215)**2+((z+.43)/.31)**2<1,p=in_?[x,top(x,z),z]:null;if(p&&last)pts.push(...last,...p);last=p}}
const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(pts,3));tail.add(new T.LineSegments(lg,new T.LineBasicMaterial({color:0x6e5648,depthWrite:false})));
const walk=(ph,k)=>{const a=Math.sin(ph)*.45*k;bend({fl:[a,0,0],hr:[a,0,0],fr:[-a,0,0],hl:[-a,0,0]})};
return{g,body,tail,walk}};
