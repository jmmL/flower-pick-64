/* ===== the campervan: an old hedgehog, his wife, woozels and a hamburger feast =====
   Some autumn days a campervan is parked out on the lawn. Ralf and Mabel Prickett lend whoever is playing a bag for
   catching woozels, which only fly after dark. Take them one and there is a hamburger feast the next day.
   q4().van = {met, holding (a woozel in the bag), feast (the day it is ready), feasts, first (the first night out is
   sure to have a woozel), tooted}. On the first day of winter they drive away and leave a red tin with a fruit cake in it (after the ones baked in
   Corsicana, Texas). here: they have yet to leave; tin: the tin is in the snow; opened: its lid is off.
   Not in save codes: nothing is lost that cannot be had again. */
VOX.Ralf=[150,1.15];VOX.Mabel=[290,1.2];
SPEECH.Ralf=[138,8,.8,[3,3,0,2],[0,-2,1,-3]];SPEECH.Mabel=[288,7,1.08,[1,0,4,2],[2,3,-1,1,-2]];
{const VAN={x:-24.2,z:2.6},at=(x,z)=>rvA(VAN.x,VAN.z,x,z);
const state=()=>q4().van||(q4().van={});
const luck=(d,n)=>{const x=Math.sin(d*51.331+n)*43758.5453;return x-Math.floor(x)};
/* here every autumn day until met, then about one day in three, and whenever something is owed either way */
const due=()=>{const v=state();return autumn()&&(!v.met||!!v.holding||!!v.feast||v.stay===S.day||luck(S.day,1)<.34)};
const who=()=>playAs==='erika'?'Erika':'Gus';
const{ball,limb}=clay;

/* --- the van. Local x runs across the screen with the nose to the left; local z is towards the camera --- */
const camp=new T.Group(),lawn=new T.Group();camp.position.set(VAN.x,0,VAN.z);camp.rotation.y=CYAW;
{const sage=Ph(0x7fae8e,{shininess:60}),cream=Ph(0xf6e9c8,{shininess:60}),dark=L(0x3d342c),chrome=Ph(0xd8d8d0,{shininess:100,specular:0xffffff}),
 glass=Ph(0x5a86a0,{shininess:120,specular:0xddeeff}),red=L(0xc8483c),white=L(0xfbf5e6),tyre=L(0x2c2824),wood=L(0xa9774a),case_=[0x9a5a36,0x4a6a8a,0xb8863c].map(c=>L(c));
const box=(w,h,d,m,x,y,z,p=camp)=>prop(p,new T.BoxGeometry(w,h,d),m,x,y,z);
/* a rounded slab, seen from the side: corners rounded by rt on top and rb underneath */
const slab=(x0,x1,y0,y1,rt,rb,depth,m)=>{const s=new T.Shape();s.moveTo(x0+rb,y0);s.lineTo(x1-rb,y0);s.quadraticCurveTo(x1,y0,x1,y0+rb);s.lineTo(x1,y1-rt);s.quadraticCurveTo(x1,y1,x1-rt,y1);s.lineTo(x0+rt,y1);s.quadraticCurveTo(x0,y1,x0,y1-rt);s.lineTo(x0,y0+rb);s.quadraticCurveTo(x0,y0,x0+rb,y0);
 const g=new T.ExtrudeGeometry(s,{depth:depth-.14,bevelEnabled:true,bevelThickness:.07,bevelSize:.05,bevelSegments:3,curveSegments:10}).translate(0,0,-(depth-.14)/2);return prop(camp,g,m,0,0,0)};
slab(-1.7,1.6,.4,1.18,.04,.22,1.5,sage);slab(-1.66,1.56,1.2,2.16,.5,.02,1.46,cream);
box(3.36,.07,1.58,cream,-.05,1.19,0);box(3.1,.09,.06,chrome,-.05,.5,.77);
for(const x of[-1.74,1.63])box(.12,.14,1.42,chrome,x,.5,0);
/* wheels */
const wheel=new T.CylinderGeometry(.33,.33,.22,20).rotateX(Math.PI/2),hub=new T.CylinderGeometry(.14,.16,.25,14).rotateX(Math.PI/2),arch=new T.TorusGeometry(.38,.055,6,18,Math.PI);
for(const x of[-1.1,1.02])for(const s of[-1,1]){prop(camp,wheel,tyre,x,.33,s*.68);prop(camp,hub,chrome,x,.33,s*.69);prop(camp,arch,cream,x,.34,s*.77)}
/* the windows along the near side, with gingham curtains tied back, and a stable door */
const pane=(x,y,w,h,z)=>{box(w+.09,h+.09,.04,chrome,x,y,z);box(w,h,.05,glass,x,y,z+.005);
 for(const s of[-1,1]){const c=box(w*.2,h*.92,.03,red,x+s*w*.38,y,z+.03);c.rotation.z=s*.13;box(w*.22,.05,.04,white,x+s*w*.34,y-h*.08,z+.035)}};
pane(-1.08,1.6,.58,.48,.74);pane(.98,1.6,.62,.48,.74);
box(.82,1.44,.05,cream,-.1,1.2,.755);box(.74,.62,.05,sage,-.1,.82,.77);pane(-.1,1.58,.46,.42,.765);box(.14,.05,.06,chrome,.17,1.14,.8);box(.9,.08,.3,dark,-.1,.34,.84);
/* the nose: a windscreen, two round lamps, a grin of a bumper and a spare face badge */
box(.05,.56,1.16,glass,-1.72,1.56,0);box(.06,.6,.05,chrome,-1.72,1.56,0);
for(const s of[-1,1]){prop(camp,Sph(.15,14,10),chrome,-1.73,.88,s*.48).scale.x=.6;prop(camp,Sph(.11,12,9),B(0xfff3c0),-1.79,.88,s*.48).scale.x=.6}
prop(camp,new T.TorusGeometry(.14,.025,6,18),chrome,-1.76,.9,0).rotation.y=Math.PI/2;
/* a luggage rack on top, with a rolled tent and two cases */
for(const z of[-.55,.55]){box(2.3,.05,.05,chrome,0,2.31,z);for(const x of[-1.05,0,1.05])box(.05,.16,.05,chrome,x,2.23,z)}
prop(camp,new T.CylinderGeometry(.19,.19,1,12).rotateX(Math.PI/2),L(0xc9764a),-.6,2.42,0);
box(.62,.3,.8,case_[0],.25,2.37,0);box(.46,.22,.55,case_[1],.3,2.63,-.05).rotation.y=.25;box(.34,.3,.6,case_[2],.85,2.37,.05);
shad(camp,true);ao(camp,0,0,2.2,1.3,.5);lawn.add(camp);weld(camp);
/* a striped awning over the door, on two poles. It is its own piece so that it can be rolled up for the feast:
   Gus and his hat are too tall to sit under it */
const awn=new T.Group();
const stripes=ctex(128,32,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#fbf0d8':'#d2703a';g.fillRect(i*16,0,16,32)}});
const aw=prop(awn,new T.PlaneGeometry(2.3,1.02),L(0xffffff,{map:stripes,side:T.DoubleSide}),-.1,2.01,1.24);aw.rotation.x=-Math.PI/2+.22;
for(let i=0;i<9;i++){const f=prop(awn,new T.CircleGeometry(.128,10,Math.PI,Math.PI),L(i%2?0xfbf0d8:0xd2703a,{side:T.DoubleSide}),-1.122+i*.256,1.9,1.74)}
for(const x of[-1.2,1])prop(awn,new T.BoxGeometry(.05,1.9,.05),wood,x,.95,1.72);
shad(awn,true);weld(awn);camp.add(awn);var CAMP_AWNING=awn}

/* --- the camp table, with a lamp and, on the day, a great pile of burgers --- */
const table=new T.Group(),spread=new T.Group(),tea=new T.Group(),TZ=2.45;
{const wood=L(0xb98552),dark=L(0x6e4a2e),cloth=ctex(64,64,g=>{g.fillStyle='#fbf0d8';g.fillRect(0,0,64,64);g.fillStyle='rgba(200,72,60,.55)';for(let i=0;i<4;i++){g.fillRect(i*16,0,8,64);g.fillRect(0,i*16,64,8)}});
prop(table,new T.BoxGeometry(1.7,.07,.78),L(0xffffff,{map:cloth}),0,.66,0);
for(const x of[-.74,.74])for(const z of[-.29,.29])prop(table,new T.CylinderGeometry(.035,.035,.64,6),dark,x,.32,z);
prop(table,new T.CylinderGeometry(.09,.11,.05,10),dark,.68,.72,-.18);prop(table,Sph(.085,10,8),B(0xffe09a),.68,.82,-.18);prop(table,new T.ConeGeometry(.1,.08,10),dark,.68,.92,-.18);
/* a teapot and two mugs for an ordinary day */
const pot=Ph(0x5a84b0,{shininess:80});prop(tea,Sph(.14,14,10),pot,-.15,.81,0).scale.y=.85;prop(tea,new T.CylinderGeometry(.02,.035,.2,8),pot,.02,.84,0).rotation.z=-.9;
prop(tea,new T.TorusGeometry(.07,.02,6,12),pot,-.3,.82,0);prop(tea,Sph(.035,8,6),pot,-.15,.95,0);
for(const[x,c]of[[.27,0xd8a03c],[-.55,0x9a5a8a]])prop(tea,new T.CylinderGeometry(.065,.06,.11,10),Ph(c),x,.76,.1);
/* burgers: bun, lettuce, patty, cheese, tomato, lid and sesame */
const plate=L(0xfbf8f2),bun=Ph(0xd89248,{shininess:25}),leaf=L(0x76ac40),meat=L(0x6a3a22),cheese=L(0xf6c232),tom=Ph(0xd8382a,{shininess:60}),seed=L(0xfdf0c8),cyl=(a,b,h)=>new T.CylinderGeometry(a,b,h,16),dome=Sph(.14,16,8);
const burger=(x,z,y=.7,k=1)=>{const g=new T.Group();prop(g,cyl(.14,.12,.05),bun,0,.03,0);prop(g,cyl(.16,.155,.018),leaf,0,.063,0);prop(g,cyl(.145,.145,.05),meat,0,.095,0);prop(g,new T.BoxGeometry(.22,.014,.22),cheese,0,.127,0).rotation.y=.6;prop(g,cyl(.125,.125,.022),tom,0,.146,0);
 prop(g,dome,bun,0,.165,0).scale.y=.62;for(let i=0;i<7;i++){const a=i*2.4,r=.03+(i%3)*.028;prop(g,Sph(.012,5,4),seed,Math.cos(a)*r,.248-r*r*3,Math.sin(a)*r).scale.y=.5}
 g.position.set(x,y,z);g.scale.setScalar(k);spread.add(g)};
for(const[x,z]of[[-.62,.14],[0,.2],[.56,.14]]){prop(spread,cyl(.2,.18,.015),plate,x,.705,z);burger(x,z,.71)}
prop(spread,cyl(.3,.27,.02),plate,-.18,.71,-.14);burger(-.3,-.14,.72,.95);burger(-.04,-.16,.72,.95);burger(-.17,-.13,.93,.9);
for(const[x,c]of[[.3,0xd8382a],[.42,0xf6c232]]){prop(spread,cyl(.05,.055,.2),Ph(c),x,.8,-.2);prop(spread,new T.ConeGeometry(.035,.09,8),Ph(c),x,.945,-.2)}
for(const x of[-.38,.3])prop(spread,cyl(.06,.05,.14),Ph(0xf2e06a,{transparent:true,opacity:.85}),x,.77,.3);
spread.visible=false;table.add(spread,tea);table.position.z=TZ;shad(table,true);ao(table,0,0,1,.55,.35);camp.add(table);weld(spread);weld(tea);weld(table,[spread,tea])}

/* --- Ralf and Mabel: hedgehogs who stand up. Their quills (critters.js) are combed back off the face and hang down
   behind like a cape, over whatever they are wearing --- */
const V3=(x,y,z)=>new T.Vector3(x,y,z),HOGFACE=0xf0cfa0,HOGPAW=0xd8a47c;
/* the head, its middle at height y: k scales it, cols colours the quills, crown is how high up they go */
const hogHead=(g,y,k,cols,crown)=>{const h=new T.Group(),FUR=0xa87c56,inner=new T.Color(0xe89a90),blush=new T.Color(0xee9c80),nape=new T.Color(cols[1]),{ss}=clay;h.position.y=y;h.scale.setScalar(k);g.add(h);
const P=[ball([0,0,0],[.2,.185,.19],HOGFACE),limb([0,-.03,.12],[0,-.055,.3],.1,.042,HOGFACE,{k:.06})];
for(const s of[-1,1])P.push(ball([s*.165,.15,.035],[.062,.066,.03],FUR,{k:.012}),ball([s*.09,-.07,.12],[.08,.07,.07],HOGFACE,{k:.05}));
prop(h,clay.mesh(P,{cell:.016,paint:(c,x,y,z,nx,ny,nz)=>{c.lerp(inner,ss(1,.6,Math.hypot((Math.abs(x)-.165)/.042,(y-.15)/.045))*ss(.1,.6,nz)*ss(.02,.05,z));
 c.lerp(blush,.75*ss(1,.6,Math.hypot((Math.abs(x)-.132)/.042,(y+.05)/.032))*ss(.05,.09,z));c.lerp(nape,ss(.055,.02,z)*Math.max(ss(.04,.02,z),ss(.85,1,Math.hypot((Math.abs(x)-.165)/.055,(y-.155)/.06))))}}),clay.skin,0,0,0);
for(const s of[-1,1]){prop(h,Sph(.031,12,10),eyeM,s*.085,.035,.172);prop(h,Sph(.01,6,5),B(0xffffff),s*.077,.044,.201);}
prop(h,Sph(.044,12,10),L(0x2a1a14),0,-.045,.335);
prop(h,new T.TubeGeometry(new T.CatmullRomCurve3([V3(-.06,-.088,.21),V3(-.03,-.105,.24),V3(0,-.097,.27),V3(.03,-.105,.24),V3(.06,-.088,.21)]),16,.0065,4,false),B(0x5a3428),0,0,0);
prop(h,quills({c:[0,0,-.03],r:[.2,.185,.18],pole:[0,-.12,1],from:1.12,to:2.75,rows:11,bow:.7,w:.03,len:.14,rise:.095,cols,keep:d=>d.y>-.7&&d.y<crown}),clay.skin,0,0,0);return h};
/* an arm that hangs from the shoulder at (x,y) and can wave */
const hogArm=(g,s,x,y,len,r,sleeve,cuff)=>{const a=new T.Group(),bx=s*len*.3,by=-len*.92,bz=len*.3;a.position.set(s*x,y,.02);
prop(a,clay.mesh([limb([0,0,0],[bx,by,bz],r,r*.72,sleeve)],{cell:.016}),clay.skin,0,0,0);prop(a,Sph(r*.86,10,8),L(cuff),bx*.96,by*.96,bz*.96).scale.y=.7;prop(a,Sph(r*.95,10,8),L(HOGPAW),bx*1.1,by*1.12,bz*1.12);g.add(a);return a};
const elder=make=>{const g=new T.Group(),{arms,keep=[]}=make(g);shad(g);blob(.36,0,0,g);g.scale.setScalar(1.1);camp.add(g);arms.forEach(a=>weld(a));weld(g,[...arms,...keep]);return{g,arms}};
/* a line of piping from point to point */
const cord=(g,pts,r,c,n=14)=>prop(g,tubeGeo(pts,r,n),L(c),0,0,0);

/* Ralf: long and lanky, a good head and shoulders over her. A flat cap, a collar and tie under a mustard waistcoat,
   corduroy trousers, a white moustache, and spectacles with clear rims */
const alf=elder(g=>{const WAIST=0xd8a23c,SHIRT=0xe6eefc,CORD=0x75604a,GREY=[0x6a5c50,0x463a32,0xf6f0e4],{ss}=clay,shirt=new T.Color(SHIRT),cloth=new T.Color(CORD);
const P=[limb([0,.8,0],[0,1.2,-.01],.155,.14,WAIST)];
for(const s of[-1,1])P.push(limb([s*.085,.74,0],[s*.1,.1,.01],.085,.062,CORD,{k:.03}),ball([s*.105,.05,.07],[.075,.055,.125],0x4a3426,{k:.01}));
/* the shirt shows in the V of the waistcoat */
prop(g,clay.mesh(P,{cell:.018,paint:(c,x,y,z)=>{if(y<.745&&y>.13)c.copy(cloth);else if(z>0&&Math.abs(x)<(y-1.06)*.42)c.copy(shirt)}}),clay.skin,0,0,0);
prop(g,new T.TorusGeometry(.147,.018,6,24).rotateX(Math.PI/2),L(0xb8842c),0,.745,0);
for(const s of[-1,1])cord(g,[[s*.004,1.05,.158],[s*.05,1.18,.142],[s*.095,1.3,.075]],.012,0xb8842c,8);
prop(g,new T.ConeGeometry(.03,.17,4),L(0xa83a34),0,1.16,.147).rotation.x=-.1;prop(g,Sph(.026,8,6),L(0xa83a34),0,1.255,.142);
for(const s of[-1,1]){const c=prop(g,new T.ConeGeometry(.05,.1,3),L(SHIRT),s*.055,1.275,.115);c.rotation.set(-.25,0,Math.PI+s*.5);c.scale.z=.35}
for(const y of[1,.91,.82])prop(g,Sph(.019,8,6),L(0x6a4428),0,y,.157+(1-y)*.02);
cord(g,[[.004,.95,.166],[.06,.9,.162],[.11,.95,.125]],.006,0xf2d060);/* his watch chain */
prop(g,quills({c:[0,1.02,-.04],r:[.17,.33,.15],pole:[0,1,.35],from:.75,to:2.35,rows:12,w:.034,len:.16,rise:.06,cols:GREY,keep:d=>d.z<-.12}),clay.skin,0,0,0);
const h=hogHead(g,1.475,1.16,GREY,.42),tweed=L(0x6f7d52),dark=L(0x55613e);
/* flat cap: pulled forward over its peak, with a button on top */
const cap=new T.Group();cap.position.set(0,.135,.0);cap.rotation.x=.1;h.add(cap);
prop(cap,Sph(.205,20,12),tweed,0,.02,-.01).scale.set(1.02,.42,1.05);prop(cap,Sph(.13,16,8),dark,0,-.008,.165).scale.set(1.15,.14,.85);prop(cap,Sph(.02,8,6),dark,0,.105,-.01);
const white=L(0xf6f0e4);for(const s of[-1,1]){const m=prop(h,Sph(.062,12,8),white,s*.058,-.088,.27);m.scale.set(1.25,.5,.6);m.rotation.z=-s*.3;const b=prop(h,Sph(.036,8,6),white,s*.088,.098,.178);b.scale.set(1.3,.4,.6);b.rotation.z=-s*.15}
/* clear rims: thick, see-through and pale, with a glint, so his eyes and the fur behind them still show */
const rims=[],lens=[];for(const s of[-1,1]){rims.push(new T.TorusGeometry(.062,.0125,8,28).translate(s*.083,.038,.245));lens.push(new T.CircleGeometry(.056,24).translate(s*.083,.038,.244));
 rims.push(tubeGeo([[s*.145,.05,.242],[s*.187,.055,.17],[s*.205,.055,.03]],.01,8))}rims.push(tubeGeo([[-.024,.045,.25],[0,.055,.256],[.024,.045,.25]],.01,6));
const clear=prop(h,merge(rims),Ph(0xe4f4fa,{transparent:true,opacity:.5,shininess:140,specular:0xffffff,emissive:0x3a4a50}),0,0,0),glass=prop(h,merge(lens),B(0xffffff,{transparent:true,opacity:.14,depthWrite:false}),0,0,0);
for(const s of[-1,1])cord(h,[[s*.083-.06,.05,.257],[s*.083-.047,.079,.257],[s*.083-.028,.093,.257]],.0045,0xffffff,6);
return{arms:[-1,1].map(s=>hogArm(g,s,.14,1.19,.42,.055,SHIRT,0xcad6ec)),keep:[clear,glass]}});
/* Mabel: small and thin as a twig. A plum cardigan, open over a cream blouse and a heather skirt, and her pearls */
const mabel=elder(g=>{const CARDI=0x9a5a8a,RIB=0x7c4470,BLOUSE=0xe6eefc,SILVER=[0x857870,0x5c504c,0xfffaf0],blouse=new T.Color(BLOUSE);
const P=[];for(const s of[-1,1])P.push(limb([s*.055,.32,0],[s*.062,.08,.01],.032,.026,0xd8b490),ball([s*.064,.036,.05],[.045,.038,.08],0x5a3a2c,{k:.012}));
prop(g,clay.mesh(P,{cell:.014}),clay.skin,0,0,0);
prop(g,turnedGeo([[.001,.24,0x5c6690],[.165,.24,0x5c6690],[.17,.262,0x8c96c0],[.163,.285,0x8c96c0],[.158,.29,0x6c78a8],[.112,.46,0x6c78a8],[.08,.54,0x6c78a8],[.001,.55,0x6c78a8]],{seg:28}),VC(),0,0,0);
prop(g,clay.mesh([limb([0,.53,0],[0,.8,-.01],.13,.088,CARDI)],{cell:.013,paint:(c,x,y,z)=>{if(z>0&&Math.abs(x)<.036+Math.max(0,y-.68)*.18)c.copy(blouse)}}),clay.skin,0,0,0);
/* its ribbed edges, buttons and pockets */
for(const s of[-1,1]){cord(g,[[s*.036,.42,.09],[s*.036,.5,.123],[s*.036,.58,.12],[s*.036,.68,.1],[s*.058,.8,.075],[s*.075,.875,.02]],.0125,RIB);for(const y of[.49,.58,.67])if(s>0)prop(g,Sph(.0135,8,6),L(0xf6e2b0),s*.036,y,.137-(y-.49)*.14);
 const p=prop(g,new T.BoxGeometry(.062,.055,.014),L(0x8a4e7c),s*.088,.5,.094);p.rotation.y=s*.72;const t=prop(g,new T.BoxGeometry(.066,.014,.018),L(RIB),s*.088,.528,.094);t.rotation.y=s*.72}

for(let i=0;i<7;i++){const a=(i/6-.5)*1.5;prop(g,Sph(.0145,8,6),L(0xfffaf0),Math.sin(a)*.082,.835-Math.cos(a)*.028,Math.cos(a)*.088)}
prop(g,quills({c:[0,.7,-.03],r:[.11,.24,.1],pole:[0,1,.35],from:.7,to:2.3,rows:11,w:.028,len:.13,rise:.055,cols:SILVER,keep:d=>d.z<-.15}),clay.skin,0,0,0);
hogHead(g,1.02,.98,SILVER,2);
return{arms:[-1,1].map(s=>hogArm(g,s,.085,.79,.3,.036,CARDI,RIB))}});
alf.g.position.set(-1.47,0,1.95);mabel.g.position.set(1.34,0,1.95);alf.g.rotation.y=.25;mabel.g.rotation.y=-.25;

lawn.visible=false;scene.add(lawn);
const flat=(x,z,r)=>{const p=at(x,z);return{x:p.x,z:p.z,r,get off(){return!lawn.visible}}};
cols.push(flat(-1.1,0,.9),flat(0,0,.9),flat(1.1,0,.9),flat(-.45,TZ,.5),flat(.45,TZ,.5),flat(-1.47,1.95,.25),flat(1.34,1.95,.25));

/* --- the woozel: a plump, fluffy night-flier with far too many wings and a glow at the back --- */
var FIND_ALF=alf,FIND_MABEL=mabel;
const mkWoozel=()=>{const g=new T.Group(),fur=L(0xc8a8f0,{emissive:0x4a2a7a}),pale=L(0xfff0c8,{emissive:0x6a5a30}),ink=B(0x2a1a3a);
prop(g,Sph(.13,14,10),fur,0,0,0);prop(g,Sph(.1,14,10),pale,0,-.04,-.1).scale.set(1,.9,1.25);prop(g,Sph(.095,12,10),fur,0,.07,.11);
for(const s of[-1,1]){prop(g,Sph(.05,10,8),B(0xffffff),s*.055,.095,.18);prop(g,Sph(.026,8,6),ink,s*.058,.095,.222);
 prop(g,new T.TubeGeometry(new T.CatmullRomCurve3([[s*.04,.15,.13],[s*.09,.27,.16],[s*.17,.28,.17],[s*.17,.22,.18]].map(p=>new T.Vector3(...p))),14,.008,4,false),ink,0,0,0);prop(g,Sph(.022,8,6),pale,s*.17,.22,.18)}
const wm=B(0xcff6ff,{transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false}),wings=[];
for(const s of[-1,1])for(const[z,k]of[[.04,1],[-.09,.72]]){const w=new T.Group(),m=prop(w,new T.CircleGeometry(.14*k,16).rotateX(-Math.PI/2),wm,s*.14*k,0,0);m.scale.z=.55;w.position.set(s*.07,.08,z);g.add(w);wings.push({w,s})}
const glow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x9affd8,transparent:true,opacity:.6,depthWrite:false,fog:false,blending:T.AdditiveBlending}));glow.position.set(0,-.03,-.16);glow.scale.setScalar(1.15);g.add(glow);
weld(g,wings.map(o=>o.w));return{g,glow,flap:t=>wings.forEach((o,i)=>o.w.rotation.z=o.s*(.25+Math.sin(t*38+i)*.6))}};
const wz=mkWoozel();wz.g.scale.setScalar(2.2);wz.g.visible=false;scene.add(wz.g);

/* the bag: a soft net on a hoop. It swings when you swoop, and glows at your side with a woozel inside */
const bag=new T.Group(),inBag=new T.Group();
{const rim=Ph(0xb07a3a,{shininess:50}),net=L(0xd8c898,{transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false}),cord=new T.LineBasicMaterial({color:0x8a744a});
prop(bag,new T.TorusGeometry(.2,.022,6,22).rotateX(Math.PI/2),rim,0,0,0);
const sack=new T.SphereGeometry(.2,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1,1.7,1);prop(bag,sack,net,0,0,0);
bag.add(new T.LineSegments(new T.WireframeGeometry(sack),cord));
const glow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0x9affd8,transparent:true,opacity:.75,depthWrite:false,blending:T.AdditiveBlending}));glow.scale.setScalar(.7);glow.position.y=-.17;inBag.add(glow);prop(inBag,Sph(.06,8,6),B(0xd8b8ff),0,-.2,0);
bag.add(inBag);bag.visible=false;scene.add(bag)}

/* --- where the woozel is tonight --- */
const HAUNTS=[
 {x:POND.x-4.5,z:POND.z-4.8,clue:`Now, where would a sleepy duck hear humming?`},
 {x:OAK.x+5,z:OAK.z+5,clue:`Something very old and very tall might like a bit of company after dark...`},
 {x:MOOR.x-2.5,z:MOOR.z-3,clue:`My mam always said heather smells sweetest at night. I wonder who else thinks so?`}];
const haunt=()=>HAUNTS[luck(S.day,5)*HAUNTS.length|0];
const about=()=>{const v=state();return autumn()&&v.met&&!v.holding&&!v.feast&&v.caught!==S.day&&(!v.first||v.first===S.day||luck(S.day,7)<.6)};
/* The van is only about some autumn days, so the phone holds its shapes only while they are on show (there is not
   much graphics memory to spare). Letting go is not for good: three.js sends a shape again when it is next drawn. */
const holder=(...roots)=>{const own=new Set;roots.forEach(r=>r.traverse(m=>{if(m.isMesh&&!m.userData.ao&&m.geometry!==shadowG||m.isLineSegments)own.add(m.geometry)}));
 let held=true;/* loading draws everything once */return on=>{if(held&&!on)own.forEach(g=>g.dispose());held=on}};
const holdCamp=holder(camp),holdCatch=holder(wz.g,bag);
let fly=0,swoop=-1,hit=false,hum=0,up=0,shown=false,feasting=false,wx=0,wy=2,wz_=0;
/* it dips down low for part of each loop: that is when the bag can reach it */
const low=()=>(fly%4.6)<1.9;

const catchSpot=spot({x:0,z:0,r:2.3,label:'Swoop',on:()=>area==='top'&&wz.g.visible&&swoop<0,act:()=>{
 swoop=0;hit=low();pl.ang=Math.atan2(wx-pl.x,wz_-pl.z);sfx.jump();if(!hit)return;
 mode='busy';tgt=null;pl.vx=pl.vz=0;
 after(.45,async()=>{const v=state();v.holding=1;v.caught=S.day;delete v.first;save(true);mode='play';sfx.magic();burst(wx,wy,wz_,[0x9affd8,0xd8b8ff,0xfff0c8],30,{spd:2,up:3,life:1});
  banner('A woozel!','Safe and soft in the bag');await narrate(pickOne(['Swish! Got it. The woozel hums in the bag, not at all cross.','Swoosh! One woozel. It glows through the net and blinks at you.'])+' Somebody by a campervan would love to see this.')})}});

/* --- talking to them --- */
async function meet(){const v=state();
 await say([['Mabel',`Hello, love! Mind the guy rope. I'm Mabel, and this long streak of nothing is Ralf.`],['Ralf',`Fifty-one autumns we've been touring in this van. Looking for woozels.`],
  ['Mabel',`Little flying things. Terribly rare. They only come out of a night.`],['Ralf',`And my knees won't have it any more. Would you take our bag, love?`],
  ['Mabel',`Creep up, wait till it dips down low, then swoop! Fetch us one and I'll do hamburgers.`]]);
 v.met=1;v.first=S.day;v.stay=S.day;save(true);sfx.get(2,true);banner('The woozel bag','Lent to you by Ralf and Mabel')}
async function handOver(){const v=state();
 await say([['Ralf',`Is that...? Mabel. MABEL. Fetch my other specs!`],['Mabel',`Oh, ${who()}. Look at its little face.`],['','Ralf draws it very carefully in a fat old notebook. Then he opens the bag, and the woozel loops away into the sky.'],
  ['Ralf',`Seen it, drawn it, let it go. Well, that was grand.`],['Mabel',`Now, a promise is a promise. Come back tomorrow for your tea. Hamburgers!`]]);
 v.holding=0;v.feast=S.day+1;save(true);sfx.magic();const p=at(0,TZ);burst(p.x,1.6,p.z,[0x9affd8,0xd8b8ff],36,{spd:1.5,up:5,life:1.4})}
async function feast(){const v=state();endTalk();await cutStart();feasting=true;want='day';area='top';
 flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-VAN.x,f.z-VAN.z)<13){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 /* everyone round the near side of the table, with a gap in the middle so the burgers show */
 const face=Math.atan2(-Math.cos(CYAW),Math.sin(CYAW)),seat=(x,z)=>{const p=at(x,z),c=at(0,TZ);return{x:p.x,z:p.z,ang:Math.atan2(c.x-p.x,c.z-p.z)}};
 CAMP_AWNING.visible=false;heroCut=true;{const s=seat(0,1.55);pl.x=s.x;pl.z=s.z;pl.ang=s.ang;pl.y=groundAt(s.x,s.z,0);HERO.pose=''}
 [[MAG,-2.25,2.75],[PART,2.25,2.75]].forEach(([k,x,z])=>{const s=seat(x,z);k.st='cut';k.x=s.x;k.z=s.z;k.ang=s.ang;k.y=0;k.pose='';k.mv=0});
 const e=at(0,8.4),l=at(0,1.9),tall=innerHeight>innerWidth;
 camOv={p:new T.Vector3(tall?at(0,11.4).x:e.x,tall?5.4:3.9,tall?at(0,11.4).z:e.z),l:new T.Vector3(l.x,.75,l.z)};
 delete v.feast;v.feasts=(v.feasts||0)+1;v.ate=S.day;v.stay=S.day;S.q.vanFeast=1;save(true);
 snapCam();await fadeIn();banner('Hamburger feast!');sfx.fanfare();
 const small=playAs==='erika'?SG:SE;
 await say([['Mabel',`Sit yourselves down, the lot of you. There's plenty. There's always plenty.`],[small,playAs==='erika'?'Is this one free? I am asking for a friend. The friend is me.':'I have got sauce on my NOSE.'],
  [SM,'Mine is as tall as my head. I am not going to let that stop me.'],['Ralf',v.feasts>1?`Here's to woozels. We never get sick of them.`:`Here's to the first woozel in eleven years. And to whoever caught it.`]]);
 sfx.munch();confetti(at(0,TZ).x,2.2,at(0,TZ).z,30);
 await say([[small,'Mmmf. Mmm. MMMF.'],['Mabel',`That means seconds. Eat up, nothing goes to waste.`]]);sfx.munch();endTalk();
 heroCut=false;feasting=false;await cutEnd();CAMP_AWNING.visible=true;const p=at(0,4.2);pl.x=p.x;pl.z=p.z;pl.y=groundAt(pl.x,pl.z,0);snapCam()}
async function visit(){const v=state();sfx.open();
 if(!v.met)await meet();
 else if(v.holding)await handOver();
 else if(v.feast&&S.day>=v.feast){const i=await ask('Mabel',`Hamburgers are ready, love! Shall we?`,['Feast!','In a little while']);if(i===0)return feast();await say([['Mabel',`Right you are. I'll keep them warm, love.`]])}
 else if(v.feast)await say([['Mabel',`Tomorrow, love. You can't rush a good hamburger.`],['Ralf',`She means the onions.`]]);
 else if(v.ate===S.day)await say([['Ralf',`Don't ask me to stand up. I've had three. I'm fair full.`]]);
 else if(!about())await say([['Ralf',pickOne([`No humming tonight, I shouldn't think. My whiskers are never wrong. Hardly ever.`,`Put the kettle on, Mabel. We've got company.`,`This van's been to the seaside and back nine hundred times. Give or take.`])]]);
 else await say([['Ralf',isNight()?`Shush a minute... can you hear a wobbly sort of hum?`:`They'll not come out till it's dark. Have a sit down first.`],['Mabel',haunt().clue]]);
 endTalk()}
const chat=at(0,3.4);
spot({x:chat.x,z:chat.z,r:2,label:'Visit',on:()=>area==='top'&&lawn.visible&&!feasting,act:visit});

const toot=()=>{tweet(0,392,392,.16,.09,'square');tweet(.24,330,330,.3,.09,'square')};
perFrame.push(dt=>{const playing=mode!=='title',here=playing&&area==='top'&&(feasting||leaving||due());
lawn.visible=here;holdCamp(here);holdCatch(playing&&autumn());
if(!playing||!autumn()){wz.g.visible=bag.visible=false;swoop=-1;return}
const v=state();
if(here){
 spread.visible=feasting||!!(v.feast&&S.day>=v.feast);tea.visible=!spread.visible;
 /* wild flowers do not come up under the van */
 flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&f.st!=='fade'&&Math.hypot(f.x-VAN.x,f.z-VAN.z)<3.8){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 [alf,mabel].forEach((h,i)=>{h.g.position.y=Math.abs(Math.sin(now*2.1+i*2))*.02;h.arms[0].rotation.z=Math.sin(now*1.3+i)*.08;
  /* a wave to anyone coming */
  const near=Math.hypot(pl.x-VAN.x,pl.z-VAN.z)<9&&!feasting;h.arms[1].rotation.z=near&&Math.sin(now*.9+i*3)>.55?1.9+Math.sin(now*11)*.35:Math.sin(now*1.1+i)*.08})}
if(due()&&v.tooted!==S.day&&mode==='play'&&area==='top'){v.tooted=S.day;save();toot();hint(!v.met?'Toot toot! A campervan has pulled up near the cottage.':v.holding||v.feast?'Toot toot! The campervan is here.':"Toot toot! Ralf and Mabel's campervan is back.",5)}

/* the woozel */
const h=haunt(),out=area==='top'&&isNight()&&about()&&!feasting||swoop>=0&&hit&&swoop<.45;
wz.g.visible=out;
if(out){fly+=dt;const k=low()?.45:1;up+=((low()?1.15:2.7)-up)*Math.min(1,dt*3);
 if(swoop<0){const tx=h.x+Math.sin(fly*1.13)*1.2*k+Math.sin(fly*2.9)*.25,tz=h.z+Math.cos(fly*.83)*1.1*k,x0=wx,z0=wz_;
  wx+=(tx-wx)*Math.min(1,dt*2.5);wz_+=(tz-wz_)*Math.min(1,dt*2.5);if(!shown){wx=tx;wz_=tz}
  wy=groundAt(h.x,h.z,0)+up+Math.sin(fly*7)*.12;wz.g.rotation.y=turn(wz.g.rotation.y,Math.atan2(wx-x0,wz_-z0),Math.min(1,dt*5))}
 wz.g.position.set(wx,wy,wz_);wz.g.rotation.z=Math.sin(fly*6)*.25;wz.flap(now);wz.glow.material.opacity=low()?1:.7;
 catchSpot.x=wx;catchSpot.z=wz_;
 const d=Math.hypot(pl.x-wx,pl.z-wz_);hum-=dt;
 if(d<14&&hum<=0){hum=rand(1.6,2.4);const vol=.05*(1-d/18);tweet(0,330,440,.25,vol,'triangle');tweet(.25,440,300,.3,vol,'triangle');if(d<9)sayAt('wooz...',wx,wy+.6,wz_,'#d8fff0')}
 if(d<8&&!v.seen&&mode==='play'){v.seen=1;save();hint('There! It hums, it glows... wait for it to dip.',5)}}
shown=out;

/* the bag in the air, or at your side */
if(swoop>=0){swoop+=dt;const k=Math.min(1,swoop/.45),a=pl.ang+1.6-k*2.4,r=.8+Math.sin(k*Math.PI)*.5,y=pl.y+.7+Math.sin(k*Math.PI)*1.1;
 bag.position.set(pl.x+Math.sin(a)*r,y,pl.z+Math.cos(a)*r);bag.rotation.set(.4,pl.ang,1.3-k*2.2);bag.visible=true;inBag.visible=hit&&k>.8;
 if(swoop>.6){if(!hit&&mode==='play')hint(low()?'Swish! So close.':'Swish! Too high. Wait for it to dip down.',3);swoop=-1}}
else{const carry=area==='top'&&!!v.holding&&!feasting&&mode!=='cut';bag.visible=carry||out&&Math.hypot(pl.x-wx,pl.z-wz_)<6;inBag.visible=carry;
 if(bag.visible){/* always on the side the camera can see */const side=rv(.72,.3);bag.position.set(pl.x+side.x,pl.y+.8+Math.sin(now*2.4)*.03,pl.z+side.z);bag.rotation.set(0,pl.ang,Math.sin(now*2)*.08)}}});
/* --- goodbye: the van drives off on the first day of winter, and the tin is what is left --- */
const tin=new T.Group(),lid=new T.Group(),TIN={x:2.1,z:2.3}/* to the right of the snowman that stands out here */;
{const red=Ph(0xc4262e,{shininess:90,specular:0x999999,side:T.DoubleSide}),gold=Ph(0xe8bc4c,{shininess:100,specular:0xffffff}),wood=L(0x9a6c44),dark=L(0x6e4a2e),
 crumb=L(0xb87430),crust=L(0x8a4e20),pecan=Ph(0x6e3618,{shininess:40}),cherry=Ph(0xd8182c,{shininess:110,specular:0xffffff}),pine=Ph(0xf4cc48,{shininess:70}),
 cyl=(r,h,open)=>new T.CylinderGeometry(r,r,h,32,1,!!open),ring=r=>new T.TorusGeometry(r,.016,6,36).rotateX(Math.PI/2);
/* left on an upturned crate, so it is not lost in the snow */
prop(tin,new T.BoxGeometry(.8,.34,.8),wood,0,.17,0);for(const y of[.05,.29])prop(tin,new T.BoxGeometry(.84,.06,.84),dark,0,y,0);
prop(tin,cyl(.46,.2,true),red,0,.44,0);prop(tin,cyl(.46,.02),red,0,.35,0);for(const y of[.36,.53])prop(tin,ring(.462),gold,0,y,0);
/* the cake: a ring, thick with pecans, glace cherries and pineapple */
const side=(r,h)=>prop(tin,cyl(r,h,true),crust,0,.36+h/2,0);side(.4,.22);
prop(tin,new T.CylinderGeometry(.12,.12,.22,20,1,true),Ph(0x8a4e20,{side:T.DoubleSide}),0,.47,0);
prop(tin,new T.RingGeometry(.12,.4,36).rotateX(-Math.PI/2),crumb,0,.58,0);
const nut=Sph(.055,10,8),berry=Sph(.042,10,8),chunk=new T.BoxGeometry(.07,.035,.045);
for(let i=0;i<14;i++){const a=i/14*Math.PI*2,m=prop(tin,nut,pecan,Math.cos(a)*.33,.595,Math.sin(a)*.33);m.scale.set(1.25,.5,.7);m.rotation.y=-a+1.57}
for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.2;prop(tin,berry,cherry,Math.cos(a)*.22,.6,Math.sin(a)*.22);const b=a+.45,c=prop(tin,chunk,pine,Math.cos(b)*.23,.6,Math.sin(b)*.23);c.rotation.y=-b}
prop(lid,cyl(.48,.08),red,0,0,0);prop(lid,ring(.48),gold,0,-.035,0);prop(lid,cyl(.3,.012),gold,0,.044,0);prop(lid,cyl(.26,.014),red,0,.046,0);
for(let i=0;i<8;i++){const a=i/8*Math.PI*2;prop(lid,Sph(.03,8,6),gold,Math.cos(a)*.14,.052,Math.sin(a)*.14).scale.y=.3}prop(lid,Sph(.055,10,8),gold,0,.052,0).scale.y=.3;
shad(tin,true);shad(lid);ao(tin,0,0,.75,.75,.4);weld(lid);weld(tin);tin.add(lid)}
/* shut: on the tin. open: leaning against the crate, its top to whoever is looking */
const setLid=open=>{if(open){lid.position.set(.72,.45,.22);lid.rotation.set(1.25,0,-.2)}else{lid.position.set(0,.66,0);lid.rotation.set(0,0,0)}};
{const p=at(TIN.x,TIN.z);tin.position.set(p.x,0,p.z);tin.rotation.y=CYAW;tin.visible=false;setLid(false);scene.add(tin);var FIND_TIN=tin;
 cols.push({x:p.x,z:p.z,r:.55,get off(){return!tin.visible}});
 spot({x:p.x,z:p.z,r:1.8,label:'Open',on:()=>area==='top'&&tin.visible&&!leaving,act:openTin})}
const holdTin=holder(tin);
async function openTin(){const v=state();sfx.open();
 if(!v.opened){await say([['',`A red cake tin, left just so. A label says: "For ${who()}. Cake's for winter, so don't scoff it all at once. Back when the leaves fall. Love, Ralf and Mabel."`]]);
  v.opened=1;setLid(true);save(true);sfx.magic();burst(tin.position.x,.9,tin.position.z,[0xffd36a,0xfff6e6,0xd8182c],30,{spd:1.5,up:4,life:1.1});
  await say([['','Inside is a ring of fruit cake, heavy with pecans, cherries and pineapple. It smells of honey.'],[playAs==='erika'?SG:SE,playAs==='erika'?'That is a very valuable cake. I would not sell it. Much.':'Can I have the bit with the most cherries?']]);sfx.munch()}
 else{await say([['',pickOne(['You cut a thin slice. Very thin. Well, fairly thin. Mmm.','One pecan goes missing. Nobody saw anything.','It is even better today. Fruit cake is like that.'])]]);sfx.munch()}
 endTalk()}
let leaving=false,drive=-1,wait_=0;
async function depart(){const v=state();leaving=true;await cutStart();want='day';area='top';
 flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-VAN.x,f.z-VAN.z)<13){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 {const p=at(4.1,2.9),c=at(0,1);heroCut=true;pl.x=p.x;pl.z=p.z;pl.ang=Math.atan2(c.x-p.x,c.z-p.z);pl.y=groundAt(p.x,p.z,0);HERO.pose=''}
 /* seen from the right, to look round that snowman */
 const e=at(4.6,8.2),l=at(-.2,1.2),far=at(5.6,11),tall=innerHeight>innerWidth;
 camOv={p:new T.Vector3((tall?far:e).x,tall?5.6:3.8,(tall?far:e).z),l:new T.Vector3(l.x,.8,l.z)};
 v.here=0;v.tin=1;delete v.opened;delete v.stay;setLid(false);save(true);
 snapCam();await fadeIn();banner('First day of winter');
 await say([['Mabel',`Frost on the windows, ${who()}. It's perishing! We're off somewhere warm.`],['Ralf',`My knees have had a vote. Look after the island for us.`],['Mabel',`We've left you a little something. Ta-ra, love, till the leaves fall!`]]);endTalk();
 /* in they get, and away */
 alf.g.visible=mabel.g.visible=table.visible=false;burst(at(-1.3,1.6).x,.6,at(-1.3,1.6).z,0xffffff,14,{spd:1,up:2,life:.6});await wait(.7);
 toot();drive=0;await wait(3.6);toot();await wait(.6);
 drive=-1;leaving=false;lawn.visible=false;camp.position.set(VAN.x,0,VAN.z);alf.g.visible=mabel.g.visible=table.visible=true;
 const c=at(TIN.x,TIN.z),q=at(TIN.x+1.2,TIN.z+3.4);camOv={p:new T.Vector3(q.x,2.6,q.z),l:new T.Vector3(c.x,.5,c.z)};await wait(2.2);
 heroCut=false;await cutEnd();{const p=at(TIN.x+1.6,TIN.z+.5);pl.x=p.x;pl.z=p.z;pl.y=groundAt(p.x,p.z,0);snapCam()}
 hint('The campervan has gone. What is that red tin in the snow?',5)}
perFrame.push(dt=>{const v=q4().van,playing=mode!=='title';
 if(v&&playing){if(autumn()&&v.met)v.here=1;
  if(!winter()&&v.tin&&v.opened){delete v.tin;delete v.opened}
  /* once everyone has had a moment to see the snow */
  if(winter()&&v.met&&v.here!==0&&!leaving){wait_=mode==='play'&&area==='top'&&!inCut?wait_+dt:0;if(wait_>1.2){wait_=0;depart()}}}
 if(drive>=0){drive+=dt;const d=drive*drive*1.7,p=at(-d,0);camp.position.set(p.x,Math.abs(Math.sin(drive*17))*.035,p.z);
  if(Math.random()<dt*9){const q=at(1.8-d,0);burst(q.x,.5,q.z,0xd8d8d8,3,{spd:.6,up:1.4,life:.7})}}
 const show=playing&&area==='top'&&winter()&&!!(v&&v.tin)&&v.here===0;if(show&&!tin.visible)setLid(!!v.opened);const on=show&&(!leaving||drive>=0);tin.visible=on;holdTin(on)});}
