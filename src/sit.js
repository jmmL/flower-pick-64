/* ===== places to sit =====
   Four seats with something to look at. Sitting, the buttons fade, the camera drifts back, the day goes by a
   little faster and whoever is about comes to keep you company. There is nothing to win: any tap gets you up. */
/* f is the way you face (0 looks along +z); back and up are where the camera ends, to the side it stands off;
   turn swings what it looks at away from f, to the left, without moving him */
const SEATS=[
 {id:'hill',n:'on the hill',x:HILL.x-5.2,z:HILL.z-.5,f:-1.7,h:.4,back:4.8,up:4.6,side:-2},
 {id:'pond',n:'by the pond',x:POND.x-5.6,z:POND.z+1.2,f:1.78,h:.42,back:6.4,up:4.4,side:1.9},
 {id:'oak',n:'under the big oak',x:OAK.x-.4,z:OAK.z+5.6,f:-1.62,h:.34,back:6.2,up:4.4,side:-1.5,turn:.55},/* turned, so the oak is not half the picture */
 {id:'shore',n:'by the sea',...shoreAt(158,2.6),f:0,h:.36,back:6.6,up:4.2,side:-2}];
{const s=SEATS[3];s.f=Math.atan2(s.x,s.z)}
const sit={on:null,t:0,guests:[],out:0};
/* how much faster the clock runs: not at all to begin with, then more the longer you stay */
function sitPace(){return mode==='sit'?1+4*clamp((sit.t-3)/5,0,1):1}

{const wood=L(0xa47a4e),dark=L(0x7a5838),bark=L(0x8b6b4c,{map:barkT}),cut=L(0xd8b888),pale=L(0xb4a690),stone=L(0xa29d8e);
const bench=g=>{for(const z of[-.2,.06])prop(g,new T.BoxGeometry(1.9,.08,.23),wood,0,.4,z);for(const y of[.72,.95])prop(g,new T.BoxGeometry(1.9,.16,.06),wood,0,y,-.36-(y-.72)*.2).rotation.x=-.16;
 for(const x of[-.76,.76]){prop(g,new T.BoxGeometry(.1,.4,.5),dark,x,.2,-.08);prop(g,new T.BoxGeometry(.1,.72,.08),dark,x,.7,-.42).rotation.x=-.16}};
const log=(g,m,r)=>{prop(g,new T.CylinderGeometry(r,r*1.08,2.1,14),m,0,r*.86,-.05).rotation.z=Math.PI/2;for(const x of[-1.06,1.06])prop(g,new T.CylinderGeometry(r*.86,r*.86,.02,14),cut,x,r*.86,-.05).rotation.z=Math.PI/2;
 const knot=prop(g,new T.CylinderGeometry(.06,.09,.3,8),m,.72,r*1.7,-.12);knot.rotation.z=-.5};
const slab=g=>{const d=new T.DodecahedronGeometry(1,1);for(const[x,s]of[[-.55,.3],[.55,.27]])prop(g,d,stone,x,.14,-.05).scale.set(s,.24,.3);prop(g,new T.CylinderGeometry(1,1.04,.15,9),stone,0,.36,-.05).scale.set(1.02,1,.44)};
SEATS.splice(0).forEach(s=>{const g=new T.Group();s.id==='pond'?bench(g):s.id==='hill'?slab(g):log(g,s.id==='shore'?pale:bark,.21);
 addSeat(s,[-.6,0,.6]);g.position.set(s.x,s.y,s.z);g.rotation.y=s.f;shad(g,true);ao(g,0,-.05,1.3,.6,.4);scene.add(g);weld(g);})}
/* Makes a seat of something already drawn: addSeat({id,n:'by the well',x,z,f,h:.4,back:6,up:4.4,side:1.5}).
   n finishes "We saw you sitting ...". solids: how far along the seat, to either side of its middle, to put
   something solid that lets go while he sits; leave it out for one in the middle, or give [] for none. If the
   seat already has its own entries in cols, give them as s.cols instead. on: when it can be used, if not always.
   off: how far forward he steps to get up, less than nothing to step off the back. eye and look: a fixed view as
   [x,y,z], in place of back, up, side and turn. settle: where company waits, as [x,z] places, if not in front.
   round: {x,z,r}, something they walk round, not through.
   Call it from a file that build.sh puts after sit. */
function addSeat(s,solids=[0]){s.y=groundAt(s.x,s.z,0);s.dx=Math.sin(s.f);s.dz=Math.cos(s.f);/* the way it faces; to its right is (-dz,dx) */
 if(!s.cols)s.cols=solids.map(k=>{const c={x:s.x-s.dz*k-s.dx*.05,z:s.z+s.dx*k-s.dz*.05,r:.32};cols.push(c);return c});
 SEATS.push(s);s.spot=spot({x:s.x,z:s.z,r:s.r||1.7,label:'Sit',on:()=>area==='top'&&!sit.on&&(!s.on||s.on()),act:()=>sitDown(s)});return s}

/* The four benches round the well face the table, so he steps off the back of them. Each is looked at from behind
   him and to one side, high enough to see over the table, so that he is never behind the roof or off the screen.
   Company waits either side, out of the camera's way. */
for(let k=0;k<4;k++){const a=WELL_TURN+k*Math.PI/2,at=(t,r)=>[WELL.x+Math.cos(a+t)*r,WELL.z-Math.sin(a+t)*r],[x,z]=at(0,1.86),[ex,ez]=at(.8,7),y=groundAt(x,z,0);
 addSeat({id:'well'+k,n:'by the well',x,z,f:Math.atan2(WELL.x-x,WELL.z-z),h:.51,r:1.15,off:-1.05,round:{x:WELL.x,z:WELL.z,r:3},
  cols:cols.filter(c=>Math.hypot(c.x-WELL.x,c.z-WELL.z)<.01||Math.hypot(c.x-x,c.z-z)<.9),
  eye:[ex,y+5.2,ez],look:[WELL.x,y+1.6,WELL.z],settle:[at(-.6,2.9),at(1.2,3.8),at(-1.3,3.2)]})}

function sitDown(s){sit.on=s;sit.t=0;sit.out=0;tgt=null;holding=false;mode='sit';pl.vx=pl.vz=pl.vy=0;pl.pose='sit';pl.ang=s.f;pl.x=s.x+s.dx*.12;pl.z=s.z+s.dz*.12;pl.y=s.y;pl.gr=true;s.cols.forEach(c=>c.off=true);sfx.land(footSurface(),.3);
 camOv={p:new T.Vector3(),l:new T.Vector3()};
 /* the two nearest bunnies and squirrels. One a long way off sets out from just behind the camera instead */
 const near=l=>l.map(o=>({o,d:Math.hypot(o.x-pl.x,o.z-pl.z)})).sort((a,b)=>a.d-b.d);
 sit.guests=near(buns.filter(b=>!b.lop&&b.st==='wander')).slice(0,2).concat(near(SQUIRRELS.filter(q=>q.g.visible&&q.st!=='tree')).filter(q=>q.d<14).slice(0,1)).map(({o,d})=>{
  if(d>15){o.x=s.x-s.dx*13+s.dz*3*(o===buns[0]?1:-1);o.z=s.z-s.dz*13-s.dx*3*(o===buns[0]?1:-1)}return o});
 sitFrame(0);$('hint').hidden=true;if(!S.seen.sit){S.seen.sit=1;hint('Tap anywhere to get up',3.5)}}
function standUp(){const s=sit.on;if(!s||sit.t<.4)return;/* the tap that sat him down must not get him up */
 s.cols.forEach(c=>c.off=false);if(sit.t>=20&&HERO===GUS)noteMemory('sat',{at:s.n});
 const off=s.off||.95;pl.x=s.x+s.dx*off;pl.z=s.z+s.dz*off;pl.y=groundAt(pl.x,pl.z,s.y);pl.pose='';sit.on=null;sit.guests=[];camOv=null;mode='play';flowers.forEach(f=>f.g.visible=true);sfx.ok()}
/* where a guest settles: either side of the seat and a little in front, where the camera can see them */
const SETTLE=[[1.75,.9],[-1.6,1.15],[.7,2.3]];
/* one bit of the way round a thing, towards (x,z), if it is on the far side of it */
function skirt(o,x,z,c){const a=Math.atan2(o.z-c.z,o.x-c.x),t=Math.atan2(z-c.z,x-c.x),d=Math.atan2(Math.sin(t-a),Math.cos(t-a));
 return Math.abs(d)<.7?[x,z]:[c.x+Math.cos(a+Math.sign(d)*.6)*c.r,c.z+Math.sin(a+Math.sign(d)*.6)*c.r]}
{const before=partyTarget;partyTarget=o=>{const i=sit.on?sit.guests.indexOf(o):-1;if(i<0)return before(o);
 const s=sit.on,[a,b]=SETTLE[i],wait=sit.t<2+i*2.5;let[gx,gz]=s.settle?s.settle[i]:[s.x-s.dz*a+s.dx*b,s.z+s.dx*a+s.dz*b];if(s.round)[gx,gz]=skirt(o,gx,gz,s.round);
 const x=wait?o.x:gx,z=wait?o.z:gz,d=Math.hypot(x-o.x,z-o.z);return{x,z,d,dance:false,sp:Math.min(2.6,.8+d*.6)}}}
/* the camera starts a little close and eases back, high behind him, so the view shows over his head */
function sitFrame(t){const s=sit.on,k=.8+.2*(1-Math.exp(-t/7)),y=pl.y;
 if(s.eye){camOv.l.set(...s.look);camOv.p.set(...s.eye).sub(camOv.l).multiplyScalar(k).add(camOv.l)}
 else{const v=s.f+(s.turn||0),dx=Math.sin(v),dz=Math.cos(v),b=s.back*k;
  camOv.p.set(s.x-dx*b-dz*s.side*k,y+s.up*k+.3,s.z-dz*b+dx*s.side*k);camOv.l.set(s.x+dx*4,y+1.3,s.z+dz*4)}
 /* nothing in bloom right in front of the lens, or standing tall between it and him */
 const cx=cam.position.x,cz=cam.position.z,ax=pl.x-cx,az=pl.z-cz,len2=ax*ax+az*az||1;
 flowers.forEach(f=>{const fx=f.x-cx,fz=f.z-cz,u=clamp((fx*ax+fz*az)/len2,0,1);f.g.visible=Math.hypot(fx,fz)>4.6&&(u>.9||Math.hypot(fx-ax*u,fz-az*u)>1.8)})}
perFrame.push(dt=>{const on=mode==='sit'&&!!sit.on;document.body.classList.toggle('sitting',on);
 if(!on){/* anything that takes over from under him, such as a new game */if(sit.on&&mode!=='sit'){sit.on.cols.forEach(c=>c.off=false);sit.on=null;sit.guests=[];flowers.forEach(f=>f.g.visible=true);if(pl.pose==='sit')pl.pose='';if(!inCut)camOv=null}return}
 const s=sit.on;sit.t+=dt;sitFrame(sit.t);document.body.classList.toggle('settled',sit.t>2.5);
 const A=HERO,b=A.b,slow=Math.sin(now*.35),nod=isNight()?.16+Math.sin(now*1.2)*.04:0;A.g.position.y=s.y+s.h;A.shadow.position.y=s.y+s.h+.04;
 b.position.y=0;b.rotation.set(-.05,0,Math.sin(now*.9)*.02);
 if(A.kind==='gus'){A.feet.forEach((f,i)=>{f.position.set(i?.24:-.24,.1,.5);f.rotation.x=-1.05+Math.sin(now*1.7+i*1.3)*.16});
  A.arms.forEach((a,i)=>a.position.set((i?1:-1)*.42,.6,.42));A.reachArms();A.head.rotation.y=slow*.45;A.head.rotation.x=nod-.06;A.held.visible=false}
 else{A.g.position.y=s.y+s.h-.42;A.legs.forEach((l,i)=>{l.rotation.x=-1.45;A.knees[i].rotation.x=1.15+Math.sin(now*2.2+i*1.6)*.3;A.shoes[i].rotation.x=0});
  A.arms.forEach((a,j)=>{a.rotation.x=-.5;a.rotation.z=(j?1:-1)*.12;A.elbows[j].rotation.set(-.5,0,0)});A.hd.rotation.y=slow*.45;A.hd.rotation.x=nod}
 if(keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright||keys.w||keys.a||keys.s||keys.d)standUp()});

{const a=act,b=actB,c=actS,or=f=>()=>mode==='sit'?standUp():f();act=or(a);actB=or(b);actS=or(c)}
cv.addEventListener('pointerdown',e=>{if(mode==='sit'){e.preventDefault();standUp()}});
document.head.appendChild(document.createElement('style')).textContent=`
#hud .tl,#hud .pad,#bS,#hud .tr{transition:opacity 1.2s,bottom .2s}
body.sitting.settled #hud .tl,body.sitting.settled #hud .pad,body.sitting.settled #bS{opacity:0}
body.sitting.settled #hud button{pointer-events:none}
body.sitting.settled #hud .tr{opacity:.7}
body.sitting:not(.settled) #hint{opacity:1}`;
