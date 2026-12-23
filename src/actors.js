/* ===== actors ===== */
const furM=L(0xb67d4e),furL=L(0xc8925e),creamM=L(0xf4dfc0),eyeM=Ph(0x2a1c16,{shininess:100,specular:0xffffff});
const HAT_LIST=[{id:'party',n:'Party Hat',p:25,d:'For celebrating. Who else likes a party?'},{id:'beret',n:'Beret',p:40,d:'Very artistic. When did you last look at a view?'},{id:'pith',n:'Explorer Helmet',p:60,d:'Great-Uncle Digby swore it used to hum.'},{id:'prop',n:'Propeller Cap',p:80,d:'It spins when you run. Only when you run?'},{id:'top',n:'Top Hat',p:120,d:'For serious negotiations.'},{id:'wizard',n:'Wizard Hat',p:150,d:'Pointy. It has opinions about tomorrow.'},{id:'crown',n:'Bargain Crown',p:300,d:'For the king of haggling.'},{id:'bee',n:"Beekeeper's Hat",p:100,d:'Someone small and stripy might approve.'}];
/* what each hat does to his ears: how far round they are pushed, and whether they are flattened under it */
const EARS={straw:[.5],pith:[.5],top:[.5],wizard:[.5],captain:[.5],beret:[.45],bee:[.45],crown:[.2],party:[0],beanie:[0,1],prop:[0,1]};
function mkGus(){const A={kind:'gus',name:'Gus'},g=new T.Group(),b=new T.Group();g.add(b);A.g=g;A.b=b;
/* body, head, cheeks, ears and tail are one skin, so nothing sits on top of anything else */
const{ball,limb}=clay,fur=0xb67d4e,cream=0xf4dfc0,P=[ball([0,.72,0],[.62,.635,.59],fur),ball([0,1.38,0],[.5,.5,.5],fur,{k:.1}),
 ball([0,1.28,.37],[.325,.22,.21],cream,{k:.035}),ball([0,.36,-.56],[.14,.14,.14],fur,{k:.07})];
for(const s of[-1,1])P.push(ball([s*.27,1.25,.27],[.2,.19,.19],0xc8925e,{k:.04}),ball([s*.35,1.73,0],[.125,.125,.075],fur,{k:.05}));
const creamC=new T.Color(cream),blush=new T.Color(0xee8f86),geo=clay.mesh(P,{cell:.032,paint:(c,x,y,z)=>{if(z>.2&&y<1.05)c.lerp(creamC,clay.ss(1.12,.95,Math.hypot(x/.37,(y-.63)/.39)));
 if(z>.2)c.lerp(blush,.75*clay.ss(1,.45,Math.hypot((Math.abs(x)-.34)/.11,(y-1.29)/.075)))}});
b.add(M(geo,clay.skin));const bend=clay.rig(geo,{head:{at:[0,1.38,0],w:(x,y)=>clay.ss(1.0,1.2,y)},tail:{at:[0,.36,-.44],w:(x,y,z)=>clay.ss(-.5,-.6,z)*clay.ss(.62,.46,y)}});
const head=new T.Group();head.position.y=1.38;b.add(head);A.head=head;
/* His ears make way for whatever he has on. Under a brim they are pushed round and down his head so they stick out
   below it; under a close cap they lie flat inside it. Both the skin and the pink insides move together. */
const pinks=[],ears={now:''},EAR=[.35,.35];
const fitEars=()=>{const id=Object.keys(A.hats).find(k=>A.hats[k].visible)||'',[tilt,flat]=EARS[id]||[0,0];if(id===ears.now)return;ears.now=id;
pinks.forEach((o,i)=>{o.rotation.z=(i?-1:1)*tilt;o.visible=!flat});
bend.reshape((p,n)=>{for(let i=0;i<p.length;i+=3){const x=p[i],y=p[i+1]-1.38,z=p[i+2],s=x<0?-1:1,w=clay.ss(.24,.15,Math.hypot(x-s*EAR[0],y-EAR[1],z));if(!w)continue;
 const a=-s*tilt*w,c=Math.cos(a),q=Math.sin(a),turn=(v,j,vx,vy)=>{v[j]=vx*c-vy*q;v[j+1]=vx*q+vy*c};
 turn(p,i,x,y);turn(n,i,n[i],n[i+1]);
 const r=Math.hypot(p[i],p[i+1],p[i+2]),k=flat&&r>.49?1-w*(1-.49/r):1;p[i]*=k;p[i+1]=p[i+1]*k+1.38;p[i+2]*=k;
 if(flat){const l=Math.hypot(p[i],p[i+1]-1.38,p[i+2]);n[i]+=(p[i]/l-n[i])*w;n[i+1]+=((p[i+1]-1.38)/l-n[i+1])*w;n[i+2]+=(p[i+2]/l-n[i+2])*w}}})};
A.bend=(wag=0)=>{fitEars();bend({head:[head.rotation.x,head.rotation.y,0],tail:[0,wag,0]})};
/* The face is fitted to the skin: skinAt finds the surface in front of a point on the head, and which way it faces */
const F=clay.field(P),V=(x,y,z)=>new T.Vector3(x,y,z),FWD=V(0,0,1);
const skinAt=(x,y,off=0)=>{const Y=y+1.38,z=clay.reach(F,x,Y,0,0),h=.02,n=V(F(x+h,Y,z)-F(x-h,Y,z),F(x,Y+h,z)-F(x,Y-h,z),F(x,Y,z+h)-F(x,Y,z-h)).normalize();return{p:V(x,y,z).addScaledVector(n,off),n}};
const add=(par,geo_,mat,x=0,y=0,z=0)=>{const m=M(geo_,mat);m.position.set(x,y,z);par.add(m);return m};
/* a soft-cornered box, for teeth and the satchel */
const soft=(w,h,d,r)=>{const geo=new T.BoxGeometry(w,h,d,8,8,8),P=geo.attributes.position,N=geo.attributes.normal,c=new T.Vector3(),n=new T.Vector3(),half=new T.Vector3(w/2-r,h/2-r,d/2-r),low=half.clone().negate();
for(let k=0;k<P.count;k++){n.fromBufferAttribute(P,k);c.copy(n).clamp(low,half);n.sub(c).normalize();N.setXYZ(k,n.x,n.y,n.z);c.addScaledVector(n,r);P.setXYZ(k,c.x,c.y,c.z)}return geo};
/* Eyes: big glossy beads set into the face. Each has a large round glint up to one side and a small one low on
   the other, both lying flat on the eye so they never hang off it. Shut, each is a single curved line. */
const eyes=new T.Group(),lids=new T.Group(),happy=new T.Group();head.add(eyes,lids,happy);A.eyes=eyes;
const lineM=B(0x3a241a),white=B(0xffffff),EW=.082,EH=.098,ED=.05;
const onEye=(e,x,y,r,mat,lift=0)=>{const z=ED*Math.sqrt(1-(x/EW)**2-(y/EH)**2),n=V(x/EW**2,y/EH**2,z/ED**2).normalize(),m=add(e,Sph(r,14,10),mat);m.position.set(x,y,z).addScaledVector(n,lift);m.quaternion.setFromUnitVectors(FWD,n);m.scale.z=.22;return m};
for(const s of[-1,1]){const{p,n}=skinAt(s*.185,.095,-.008),q=new T.Quaternion().setFromUnitVectors(FWD,n.lerp(FWD,.35).normalize());
const at=par=>{const e=new T.Group();e.position.copy(p);e.quaternion.copy(q);par.add(e);return e};
const e=at(eyes),ball_=add(e,Sph(1,18,14),eyeM);ball_.scale.set(EW,EH,ED);
onEye(e,0,-.05,.037,L(0x5c3424)).scale.set(1.15,.55,.16);onEye(e,-.026,.036,.029,white,.002);onEye(e,.03,-.038,.012,white,.003);
const arc=(par,up)=>{const m=add(at(par),new T.TorusGeometry(.066,.014,8,20,Math.PI*.8),lineM,0,up?-.035:.04,.034);m.rotation.z=up?Math.PI*.1:Math.PI*1.1};arc(lids,false);arc(happy,true)}
lids.visible=happy.visible=false;
/* 'open', 'blink' or 'happy' */
A.look=how=>{eyes.visible=how==='open';lids.visible=how==='blink';happy.visible=how==='happy'};
/* a small soft nose, the line down from it and the little smile under that */
const nose=add(head,Sph(.066,16,12),Ph(0x6b3b2e,{shininess:60}),0,-.025,.588);nose.scale.set(1.2,.85,.8);
add(head,Sph(.014,8,6),L(0xc9968a),-.022,-.002,.636).scale.set(1.4,.8,.4);
const stroke=(pts,r,mat)=>add(head,new T.TubeGeometry(new T.CatmullRomCurve3(pts),12,r,5),mat);
const onFace=pts=>pts.map(([x,y])=>skinAt(x,y,.006).p);
stroke(onFace([[0,-.075],[0,-.11],[0,-.145]]),.008,lineM);
for(const s of[-1,1])stroke(onFace([[0,-.145],[s*.045,-.175],[s*.095,-.168],[s*.125,-.135]]),.008,lineM);
/* two teeth that hang from the smile and lie against the chin */
A.toothM=Ph(0xfffbf2,{shininess:40});
{const{p,n}=skinAt(0,-.205,.008),t=new T.Group();t.position.copy(p);t.quaternion.setFromUnitVectors(FWD,n);head.add(t);for(const s of[-1,1])add(t,soft(.052,.078,.034,.016),A.toothM,s*.028,-.004,0)}
/* whiskers grow out of the muzzle and droop at the tips */
const whM=B(0x6a4a36,{transparent:true,depthWrite:false});
for(const s of[-1,1])for(const[y,end,tip]of[[-.075,-.05,.6],[-.125,-.17,.57]]){const from=skinAt(s*.2,y).p;
stroke([from,V(s*.4,lerp(y,end,.35)+.02,from.z+.02),V(s*tip,end,from.z-.06)],.0048,whM)}
for(const s of[-1,1]){const pk=new T.Group(),ei=add(pk,Sph(.066,10,8),L(0xe9a49a),s*.35,.35,.072);ei.scale.z=.4;head.add(pk);pinks.push(pk)}
A.hats={};const hatAdd=(id,o)=>{o.visible=false;head.add(o);A.hats[id]=o};
{const h=new T.Group();h.position.set(0,.34,-.02);h.rotation.z=.1;h.add(M(new T.CylinderGeometry(.68,.68,.07,24),L(0xecd08a)));const cr=M(new T.CylinderGeometry(.39,.44,.36,18),L(0xecd08a));cr.position.y=.19;h.add(cr);const bd=M(new T.CylinderGeometry(.445,.45,.1,18),L(0xc9675e));bd.position.y=.07;h.add(bd);const hf=M(Sph(.11,10,8),L(0xe9a0bd));hf.position.set(.4,.14,.19);h.add(hf);hatAdd('straw',h)}
{const h=new T.Group();h.position.y=.18;h.add(M(new T.SphereGeometry(.47,20,12,0,Math.PI*2,0,Math.PI*.5),L(0xcf5148)));const bb=M(new T.CylinderGeometry(.5,.5,.14,24),L(0xfbf8f2));bb.position.y=.02;h.add(bb);const pp=M(Sph(.14,12,8),L(0xfbf8f2));pp.position.y=.5;h.add(pp);hatAdd('beanie',h)}
{const h=new T.Group(),bl=L(0x2a2430);h.position.y=.36;h.add(M(new T.CylinderGeometry(.52,.52,.05,24),bl));const c=M(new T.CylinderGeometry(.36,.36,.6,20),bl);c.position.y=.3;h.add(c);const bd=M(new T.CylinderGeometry(.365,.365,.1,20),L(0xc4523f));bd.position.y=.08;h.add(bd);h.rotation.z=-.08;hatAdd('top',h)}
{const h=new T.Group(),k=L(0xd8c89a);h.position.y=.31;const d=M(new T.SphereGeometry(.46,20,12,0,Math.PI*2,0,Math.PI*.5),k);d.scale.y=.88;h.add(d);const br=M(new T.CylinderGeometry(.68,.68,.04,24),k);br.position.y=.02;h.add(br);const bd=M(new T.CylinderGeometry(.462,.465,.08,20),L(0x8a6a44));bd.position.y=.06;h.add(bd);hatAdd('pith',h)}
{const h=new T.Group();h.position.set(.04,.41,0);h.rotation.z=-.22;const d=M(Sph(.47,20,12),L(0x8a4a6a));d.scale.y=.32;h.add(d);const st=M(new T.CylinderGeometry(.03,.03,.1,6),L(0x8a4a6a));st.position.y=.17;h.add(st);hatAdd('beret',h)}
{const h=new T.Group();h.position.y=.2;const sT=ctex(64,16,c=>{['#e05050','#f2c25c','#4a78d4','#3f9a5c'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(i*16,0,16,16)})});h.add(M(new T.SphereGeometry(.48,20,12,0,Math.PI*2,0,Math.PI*.5),L(0xffffff,{map:sT})));const vis=M(new T.CylinderGeometry(.3,.3,.03,16,1,false,0,Math.PI),L(0x4a78d4));vis.position.set(0,.02,.32);vis.rotation.y=-Math.PI/2;h.add(vis);
const pr=new T.Group();pr.position.y=.56;const bl=M(new T.BoxGeometry(.7,.02,.1),L(0xf2c25c));pr.add(bl);const bl2=bl.clone();bl2.rotation.y=Math.PI/2;pr.add(bl2);const ax=M(new T.CylinderGeometry(.025,.025,.12,6),L(0x888888));ax.position.y=-.06;pr.add(ax);h.add(pr);A.prop=pr;hatAdd('prop',h)}
{const h=new T.Group(),bl=L(0x4a5ab0);h.position.y=.32;h.add(M(new T.CylinderGeometry(.64,.64,.04,24),bl));const c=M(new T.ConeGeometry(.45,1.14,20),bl);c.position.y=.57;h.add(c);for(let i=0;i<6;i++){const s=M(new T.OctahedronGeometry(.05,0),B(0xffe080));const y=.2+i*.12,r=.45*(1-y/1.14)+.008;s.position.set(Math.cos(i*1.1)*r,y,Math.sin(i*1.1)*r);h.add(s)}h.rotation.z=-.1;hatAdd('wizard',h)}
{const h=new T.Group();h.position.set(-.02,.455,0);h.rotation.z=.16;const t=stripeT(['#f2c25c','#e8845f','#6f94d6']);const c=M(new T.ConeGeometry(.21,.62,20),L(0xffffff,{map:t}));c.position.y=.31;h.add(c);const pp=M(Sph(.08,10,8),L(0xfff6e6));pp.position.y=.64;h.add(pp);hatAdd('party',h)}
{const h=new T.Group(),gold=Ph(0xf2c25c,{shininess:120,specular:0xffffff,emissive:0x664400,emissiveIntensity:.3});h.position.y=.54;const c=M(new T.CylinderGeometry(.3,.275,.22,20,1,true),gold);c.material.side=T.DoubleSide;h.add(c);for(let i=0;i<6;i++){const a=i/6*Math.PI*2,p=M(new T.ConeGeometry(.07,.18,6),gold);p.position.set(Math.cos(a)*.29,.19,Math.sin(a)*.29);h.add(p);const gm=M(Sph(.045,8,6),Ph([0xe04050,0x4a78d4,0x3f9a5c][i%3],{shininess:120,specular:0xffffff}));gm.position.set(Math.cos(a)*.295,0,Math.sin(a)*.295);h.add(gm)}hatAdd('crown',h)}
const scarf=wi(M(new T.TorusGeometry(.44,.11,10,24),L(0x4f8a62)));scarf.rotation.x=Math.PI/2;scarf.position.y=1.05;b.add(scarf);
const stail=wi(M(new T.BoxGeometry(.18,.45,.08),L(0x4f8a62)));stail.position.set(.22,.82,.42);stail.rotation.z=.2;b.add(stail);A.stail=stail;
A.arms=[];A.feet=[];
const armG=new T.CylinderGeometry(.098,.16,1,14),sleeves=[];
/* mitten paws with three toes and a thumb, and long flat feet with three toes */
const pawG=s=>clay.mesh([ball([0,0,0],[.135,.125,.135],fur,{k:.03}),...[-1,0,1].map(i=>ball([i*.068,-.042+(i?0:-.012),.105],[.044,.044,.05],0xc8925e,{k:.022})),ball([-s*.105,.02,.05],[.045,.045,.055],0xc8925e,{k:.025})],{cell:.024,paint:(c,x,y,z)=>c.lerp(paler,clay.ss(.01,.13,z-y*.3)*.8)});
const footG=clay.mesh([ball([0,0,-.02],[.16,.102,.2],0x8e5c3a,{k:.04}),...[-1,0,1].map(i=>ball([i*.086,-.028,.175+(i?0:.02)],[.053,.058,.066],0x8e5c3a,{k:.014}))],{cell:.025});
const paler=new T.Color(0xd8a06c);
for(const s of[-1,1]){/* a paw, and an arm that always reaches from the shoulder to wherever the paw is */
const a=M(pawG(s),clay.skin);a.position.set(s*.64,.9,.2);b.add(a);A.arms.push(a);
const arm=M(armG,furM);b.add(arm);sleeves.push({arm,a,at:new T.Vector3(s*.44,1.03,.05)});
const f=M(footG,clay.skin);f.position.set(s*.27,.11,.05);b.add(f);A.feet.push(f)}
const up=new T.Vector3(0,1,0),dir=new T.Vector3();
A.reachArms=()=>sleeves.forEach(({arm,a,at})=>{dir.subVectors(a.position,at);const n=dir.length()||1;arm.position.copy(at).addScaledVector(dir,.5);arm.scale.y=n;arm.quaternion.setFromUnitVectors(up,dir.divideScalar(n))});A.reachArms();
/* His satchel: a soft leather bag with a flap and a brass button, on a strap that crosses from the other shoulder.
   The strap lies on the outside of his fur all the way round, so the bag can be seen to hang from something. */
const leather=L(0x8a5a36),flapM=L(0x6e4428);
const satch=new T.Group();satch.position.set(.64,.6,-.04);satch.rotation.z=.12;b.add(satch);A.satch=satch;
satch.add(M(soft(.2,.3,.36,.08),leather));const flap=M(soft(.22,.16,.38,.055),flapM);flap.position.set(.008,.085,0);satch.add(flap);
const stud=M(Sph(.03,8,6),Ph(0xf2c25c,{shininess:120,specular:0xffffff}));stud.position.set(.12,.02,0);satch.add(stud);weld(satch);
{const N=72,W=.042,pos=[],idx=[],y=a=>.86-.2*Math.sin(a);
for(let k=0;k<=N;k++){const a=k/N*Math.PI*2;for(const e of[-1,1]){const h=y(a)+e*W,r=clay.reach(F,0,h,0,a)+.014;pos.push(Math.sin(a)*r,h,Math.cos(a)*r)}
if(k){const q=k*2;idx.push(q-2,q,q-1,q,q+1,q-1)}}
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();b.add(M(geo,flapM))}
A.badge=new T.Group();A.badgeM=Ph(0x86a85a,{shininess:90,specular:0xffffff});const bd=M(new T.CylinderGeometry(.11,.11,.04,16),A.badgeM);bd.rotation.x=Math.PI/2;A.badge.add(bd);const bs=M(new T.OctahedronGeometry(.06,0),B(0xfff6e6));bs.scale.z=.3;bs.position.z=.03;A.badge.add(bs);A.badge.position.set(-.26,.98,.52);A.badge.rotation.x=-.25;b.add(A.badge);
A.held=new T.Group();A.held.position.set(0,2.45,0);b.add(A.held);
A.shadow=blob(.75);shad(g);g.traverse(m=>{if(m.isMesh&&m.material.transparent)m.castShadow=false});
recolours(A.toothM,A.badgeM);weld(eyes);weld(lids);weld(happy);weld(head,[eyes,lids,happy,...pinks,...Object.values(A.hats)]);Object.values(A.hats).forEach(h=>weld(h,A.prop?[A.prop]:[]));
scene.add(g);return A}
const GUS=mkGus();

const kSkin=L(0xf7d6bc),hairM=L(0xf0d27c),creamT=L(0xfff6e6);
/* The children are built in pieces that move, each one smooth and round-ended so no join shows: a lathe for
   anything made of cloth (its material changes with the season) and clay for hands, shoes, hair and head. */
const turned=(pts,n=24)=>new T.LatheGeometry(pts.map(([r,y])=>new T.Vector2(r,y)),n);
/* a limb that hangs from its joint: r0 at the top, r1 a length L below, domed at both ends */
const hang=(r0,r1,L_)=>turned([[0,-L_-r1*.9],[r1*.72,-L_-r1*.62],[r1,-L_],[lerp(r1,r0,.5),-L_/2],[r0,0],[r0*.72,r0*.62],[0,r0*.9]],14);
const thighG=hang(.093,.077,.26),shinG=hang(.077,.06,.22),upperG=hang(.083,.066,.26),foreG=hang(.066,.052,.23),
 shortG=turned([[0,-.17],[.1,-.165],[.112,-.14],[.108,0],[.08,.07],[0,.09]],14),puffG=turned([[0,-.14],[.07,-.135],[.098,-.1],[.11,-.02],[.085,.07],[0,.095]],14),
 cuffG=new T.TorusGeometry(.058,.017,8,16).rotateX(Math.PI/2),sockG=turned([[.061,-.225],[.075,-.215],[.074,-.16],[.064,-.15]],14);
/* a mitten with a thumb on the side nearest the body, and a rounded shoe with a paler sole and a strap */
const handG=sx=>clay.mesh([clay.ball([0,-.018,0],[.07,.085,.062],0xf7d6bc,{k:.02}),clay.ball([-sx*.058,.006,.028],[.031,.045,.031],0xf7d6bc,{k:.022})],{cell:.021});
const shoeG=(()=>{const{ball}=clay,sole=new T.Color(0xe8d2ae),strap=new T.Color(0x5a3c2c);return clay.mesh([ball([0,.005,.015],[.108,.082,.16],0x8a5c40,{k:.03}),ball([0,.035,-.05],[.085,.075,.085],0x8a5c40,{k:.05}),ball([0,-.005,.1],[.098,.07,.085],0x8a5c40,{k:.04})],
 {cell:.025,paint:(c,x,y,z)=>{c.lerp(strap,clay.ss(.016,.008,Math.abs(z+.005))*clay.ss(.03,.05,y));c.lerp(sole,clay.ss(-.042,-.05,y))}})})();
const headG=(()=>{const{ball}=clay,skin=0xf7d6bc,blush=new T.Color(0xf29c94),P=[ball([0,0,0],[.4,.395,.4],skin),ball([0,-.1,.05],[.37,.27,.35],skin,{k:.12}),ball([0,-.055,.398],[.036,.029,.034],0xf2c4a6,{k:.022})];
 for(const s of[-1,1])P.push(ball([s*.39,-.04,-.01],[.055,.085,.065],skin,{k:.03}));
 return clay.mesh(P,{cell:.031,paint:(c,x,y,z)=>{if(z>.15)c.lerp(blush,.38*clay.ss(1.35,.35,Math.hypot((Math.abs(x)-.245)/.082,(y+.095)/.058)))}})})();
/* Hair is a shell with the face cut out of it: a fringe that falls in points, and grooves combed into it.
   line(x) is how low the fringe hangs across the face. */
const hairShell=(girl)=>{const tip=(x,at,w)=>Math.max(0,1-Math.abs(x-at)/w),N=96,M_=22,pos=[],idx=[];
 /* Magnús: a tousled fringe swept to one side. Erika: a parting, and two soft swoops away from it */
 const front=girl?x=>.34+.3*Math.max(0,1-Math.abs(x-.18)/.3)-.12*clay.ss(.25,.85,Math.abs(x-.18))
  :x=>.56-.13*Math.max(tip(x,-.62,.28),tip(x,-.22,.3),tip(x,.18,.26)*.9,tip(x,.56,.24)*.8)-.1*clay.ss(.5,.9,Math.abs(x));
 const line=(x,z)=>lerp(girl?-.66:-.34,front(x),clay.ss(-.3,.5,z));
 /* each strip runs from the crown down to exactly where the fringe ends, so the edge is clean, then tucks under */
 for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,sa=Math.sin(a),ca=Math.cos(a);let lo=0,hi=Math.PI*.95;
  for(let k=0;k<20;k++){const t=(lo+hi)/2,st=Math.sin(t);Math.cos(t)>line(st*sa,st*ca)?lo=t:hi=t}
  for(let j=0;j<=M_+2;j++){const t=lo*Math.min(1,j/M_),y=Math.cos(t),st=Math.sin(t),x=st*sa,z=st*ca,
   comb=.016*(1-Math.pow(Math.abs(Math.sin(a*11+y*(girl?1.2:2.4))),.5))*clay.ss(0,.35,st),r=j<=M_?.438-comb:j===M_+1?.418:.36;pos.push(x*r,y*r,z*r)}}
 const R=M_+3;for(let i=0;i<N;i++)for(let j=0;j<R-1;j++){const p=i*R+j,q=p+R;idx.push(p,p+1,q,q,p+1,q+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g};
/* a lock of hair that tapers along a curve */
const lock=(pts,r,cell=.02)=>{const P=[];for(let i=1;i<pts.length;i++)P.push(clay.limb(pts[i-1],pts[i],r[i-1],r[i],0xf0d27c,{k:.04}));return clay.mesh(P,{cell})};
function mkKid(o){const g=new T.Group(),b=new T.Group();g.add(b);
const put=(par,geo,mat,x=0,y=0,z=0)=>{const m=M(geo,mat);m.position.set(x,y,z);par.add(m);return m};
const F_=o.fit,legM=o.legM||kSkin,legs=[],knees=[],shoes=[];for(const sx of[-1,1]){const lg=new T.Group(),kn=new T.Group();lg.position.set(sx*.13,.58,0);if(!F_){put(lg,thighG,legM);if(!o.girl)put(lg,shortG,o.botM)}
kn.position.y=-.26;if(!F_){put(kn,shinG,legM);if(!o.girl)put(kn,sockG,creamT)}
let sh;if(F_){sh=mkShoe(F_.shoe,sx);sh.position.set(0,-.25,.04);kn.add(sh)}else sh=put(kn,shoeG,clay.skin,0,-.25,.04);lg.add(kn);b.add(lg);legs.push(lg);knees.push(kn);shoes.push(sh)}
if(!F_){if(o.girl){/* a bell of a dress, its hem falling in soft folds, under a round collar */
const d=turned([[0,.5],[.38,.49],[.47,.475],[.485,.5],[.45,.56],[.34,.74],[.25,.92],[.215,1.04],[.225,1.13],[.2,1.21],[.13,1.26],[0,1.27]],48),P=d.attributes.position;
for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),k=1+.055*Math.sin(Math.atan2(x,z)*10)*clay.ss(.8,.48,P.getY(i));P.setXYZ(i,x*k,P.getY(i),z*k)}
d.computeVertexNormals();put(b,d,o.topM);
for(const sx of[-1,1]){const c=put(b,Sph(.1,16,10),creamT,sx*.085,1.215,.15);c.scale.set(1,.3,.85);c.rotation.set(.55,0,-sx*.3)}
put(b,new T.TorusGeometry(.228,.022,8,32).rotateX(Math.PI/2),creamT,0,.98,0)}
else{/* a soft jumper with a ribbed hem, a stripe across it, and shorts below */
put(b,turned([[0,.7],[.305,.71],[.33,.75],[.312,.8],[.318,.9],[.31,1.02],[.295,1.13],[.255,1.21],[.17,1.27],[.1,1.29],[0,1.29]]),o.topM);
put(b,turned([[.308,.925],[.323,.94],[.32,1.015],[.3,1.035]]),o.stripeM);
put(b,new T.TorusGeometry(.318,.028,8,32).rotateX(Math.PI/2),o.stripeM,0,.748,0);
put(b,new T.TorusGeometry(.125,.032,8,24).rotateX(Math.PI/2),o.stripeM,0,1.272,0);
put(b,turned([[0,.55],[.18,.56],[.262,.6],[.29,.68],[.29,.73],[0,.74]]),o.botM)}}
const arms=[],elbows=[],hands=[];for(const sx of[-1,1]){const ag=new T.Group(),el=new T.Group();ag.position.set(sx*(o.girl?.24:.31),1.17,0);
if(!F_){if(o.girl){put(ag,puffG,o.topM);put(ag,upperG,kSkin)}else put(ag,upperG,o.topM)}
el.position.y=-.26;if(!F_){put(el,foreG,o.girl?kSkin:o.topM);if(!o.girl)put(el,cuffG,o.stripeM,0,-.215,0)}
const h=put(el,handG(sx),clay.skin,0,-.27,0);ag.add(el);ag.rotation.z=sx*(o.girl?.42:.15);b.add(ag);arms.push(ag);elbows.push(el);hands.push(h)}
if(F_)dress90(o,{b,legs,knees,arms,elbows,put});
const hd=new T.Group();hd.position.y=1.62;b.add(hd);put(hd,headG,clay.skin);
put(hd,hairShell(o.girl),hairM);
const F=clay.field([clay.ball([0,0,0],[.4,.395,.4],0),clay.ball([0,-.1,.05],[.37,.27,.35],0,{k:.12})]),V=(x,y,z)=>new T.Vector3(x,y,z),FWD=V(0,0,1);
/* sit a piece flat on the face at (x,y), turned to lie along the skin */
const onFace=(par,m,x,y,off=0,oy=0)=>{const z=clay.reach(F,x,y,0,0),h=.02,n=V(F(x+h,y,z)-F(x-h,y,z),F(x,y+h,z)-F(x,y-h,z),F(x,y,z+h)-F(x,y,z-h)).normalize();m.position.set(x,y-oy,z).addScaledVector(n,off);m.quaternion.setFromUnitVectors(FWD,n);par.add(m);return m};
/* big bright eyes, each with a large glint up to one side and a small one low on the other */
const eyes=new T.Group();eyes.position.y=.005;hd.add(eyes);
for(const sx of[-1,1]){const e=new T.Group();onFace(eyes,e,sx*.138,.005,-.008,.005);
const bead=put(e,Sph(1,14,10),eyeM);bead.scale.set(.049,.064,.03);
put(e,Sph(.014,8,6),B(0xffffff),.014,.024,.027).scale.z=.3;
/* short, faint brows */
const brow=M(new T.TorusGeometry(.055,.006,6,10,Math.PI*.38),L(0xd9b060));brow.geometry.rotateZ(Math.PI*.31).translate(0,-.055,0);onFace(hd,brow,sx*.14,.11,.018)}
/* a mouth that is a small smile at rest and opens wide, round side down, to talk (animKid sets its height) */
const lip=new T.Shape();lip.moveTo(-.048,.008);lip.quadraticCurveTo(0,-.006,.048,.008);lip.bezierCurveTo(.038,-.074,-.038,-.074,-.048,.008);
const mouth=M(new T.ExtrudeGeometry(lip,{depth:.02,bevelEnabled:false,curveSegments:10}).translate(0,0,-.01),B(0x7a4636));onFace(hd,mouth,0,-.158,.004);mouth.scale.y=.45;
if(o.girl){/* two bunches that fall from their ties and curl out at the ends */
for(const sx of[-1,1]){put(hd,lock([[sx*.4,.02,-.09],[sx*.5,-.12,-.08],[sx*.49,-.27,-.06],[sx*.55,-.35,-.04]],[.1,.125,.085,.03]),hairM);
 const bow=new T.Group();su(bow);bow.position.set(sx*.45,.09,.03);bow.rotation.z=-sx*.75;hd.add(bow);
 put(bow,Sph(.038,10,8),L(F_?F_.bow[0]:0xd8607c));for(const t of[-1,1])put(bow,Sph(.068,12,8),L(F_?F_.bow[1]:0xe98aa0),t*.075,.005,0).scale.set(1,.68,.5)}
}
else{/* a tuft that will not lie down (under the beanie in winter) */
const tuft=su(new T.Group());hd.add(tuft);for(const[a,c,d]of[[[-.02,.39,-.04],[.03,.5,-.02],[.13,.51,.02]],[[-.04,.39,-.02],[-.09,.47,.01],[-.08,.52,.07]]])put(tuft,lock([a,c,d],[.05,.026,.002],.013),hairM)}
const hb=wi(new T.Group());hb.position.y=.13;hd.add(hb);hb.add(M(new T.SphereGeometry(.452,24,14,0,Math.PI*2,0,Math.PI*.5),o.hatM));put(hb,new T.TorusGeometry(.442,.055,10,36).rotateX(Math.PI/2),L(0xfbf8f2),0,.03,0);put(hb,Sph(.12,16,12),L(0xfbf8f2),0,.48,0);
const sc=wi(M(new T.TorusGeometry(.2,.082,10,24),o.scarfM));sc.rotation.x=Math.PI/2;sc.position.y=1.255;b.add(sc);
const crown=new T.Group();{const r=M(new T.TorusGeometry(.4,.05,8,24),L(0x6f9a4c));r.rotation.x=Math.PI/2;crown.add(r);const FC=[0xe0604c,0xf2c94c,0x6f94d6,0xf8f2e4,0xb87ab8,0xeea0b8];for(let i=0;i<12;i++){const a=i/12*Math.PI*2,f=M(Sph(.075,10,8),L(FC[i%6]));f.position.set(Math.cos(a)*.4,.03,Math.sin(a)*.4);crown.add(f);const c=M(Sph(.03,6,4),L(0xf2c25c));c.position.set(Math.cos(a)*.45,.06,Math.sin(a)*.45);crown.add(c)}crown.position.y=.3;crown.rotation.x=-.2;crown.visible=false;hd.add(crown)}
const ros=new T.Group();{const d=M(new T.CylinderGeometry(.11,.11,.04,16),L(0x4a78d4));d.rotation.x=Math.PI/2;ros.add(d);const c=M(new T.CylinderGeometry(.05,.05,.05,12),L(0xf2c25c));c.rotation.x=Math.PI/2;c.position.z=.02;ros.add(c);for(const sx of[-1,1]){const t=M(new T.BoxGeometry(.06,.18,.02),L(0x4a78d4));t.position.set(sx*.04,-.14,0);t.rotation.z=sx*.25;ros.add(t)}ros.position.set(-.16,1.11,.29);ros.visible=false;b.add(ros)}
const hold=new T.Group();hold.position.set(0,1.05,.42);b.add(hold);
const shadow=blob(.55,0,0,g);g.scale.setScalar(o.s);shad(g);g.traverse(m=>{if(m.isMesh&&m.material.transparent)m.castShadow=false});scene.add(g);
[eyes,hb,crown,ros].forEach(p=>weld(p));weld(hd,[eyes,mouth,hb,crown,ros]);weld(b,[hd,hold,ros,...legs,...arms]);
legs.forEach((l,i)=>{weld(knees[i],[shoes[i]]);if(F_)weld(shoes[i]);weld(l,[knees[i]])});arms.forEach((a,i)=>{weld(elbows[i],[hands[i]]);weld(a,[elbows[i]])});
return Object.assign({kind:'kid',g,b,legs,knees,shoes,arms,elbows,hands,eyes,hd,mouth,hold,crown,ros,shadow,x:o.bx,z:o.bz,ang:0,ph:0,st:'base',talk:0,hop:0,pout:0},o)}
const mTop=L(0x86a85a),mStr=L(0xfff3dc),mBot=L(0x5f6f92),eTop=L(0xec9ea0);recolours(mTop,eTop,mBot);
const MAG=mkKid({name:'Magnús',s:1.18,topM:mTop,stripeM:mStr,botM:mBot,hatM:L(0x4f8a62),scarfM:L(0xcf5148),bx:rvA(BASE.x,BASE.z,-.9,-.3).x,bz:rvA(BASE.x,BASE.z,-.9,-.3).z});
const ERI=mkKid({name:'Erika',s:.95,girl:1,topM:eTop,hatM:L(0xe9a0bd),scarfM:L(0xfff3dc),legM:L(0xf3e3d0),bx:rvA(BASE.x,BASE.z,.5,.4).x,bz:rvA(BASE.x,BASE.z,.5,.4).z});
Object.assign(GUS,{x:ERI.bx,z:ERI.bz,bx:ERI.bx,bz:ERI.bz,ang:0,ph:0,st:'base',talk:0,hop:0,pout:0});
const DOOR=cot(0,2.4),TALK=rvA(BASE.x,BASE.z,2.0,.7);

/* bunnies: one little skin, shared by both */
const buns=[],bunBase=new T.Color(0xc9a27e),bunM=(m=>(recolours(m),m))(L(0xffffff,{vertexColors:true})),bunP=(()=>{const{ball,limb}=clay,fur=0xc9a27e,P=[ball([0,.34,-.04],[.35,.31,.43],fur),ball([0,.45,.18],[.22,.23,.22],fur,{k:.1}),ball([0,.7,.3],[.27,.25,.26],fur,{k:.07}),
 ball([0,.64,.5],[.11,.08,.09],0xf6efe4,{k:.05}),ball([-.07,.65,.49],[.09,.08,.075],0xf6efe4,{k:.03}),ball([.07,.65,.49],[.09,.08,.075],0xf6efe4,{k:.03}),ball([0,.42,.34],[.16,.17,.11],0xf6efe4,{k:.07}),ball([0,.42,-.48],[.13,.13,.13],0xf6efe4,{k:.03})];
for(const s of[-1,1])P.push(limb([s*.1,.88,.27],[s*.14,1.1,.23],.075,.105,fur,{k:.05}),limb([s*.14,1.1,.23],[s*.175,1.31,.19],.105,.05,fur,{k:.02}),ball([s*.24,.25,-.16],[.14,.22,.24],fur,{k:.045}),
 limb([s*.25,.075,-.18],[s*.27,.065,.19],.09,.072,0xf6efe4,{k:.05}),limb([s*.125,.38,.3],[s*.135,.09,.42],.11,.082,fur,{k:.06}),ball([s*.135,.065,.47],[.088,.062,.105],0xf6efe4,{k:.035}));return P})();
const bunF=clay.field(bunP),bunPink=new T.Color(0xf0b8b8),bunGeo=clay.mesh(bunP,{cell:.026,paint:(c,x,y,z,nx,ny,nz)=>{/* pink only down the middle of each ear, so fur frames it */const ax=.1+(y-.88)*.175;c.lerp(bunPink,clay.ss(.45,.75,nz)*clay.ss(1.15,.8,Math.hypot((Math.abs(x)-ax)/.058,(y-1.11)/.19)))}});
/* A bunny's face, fitted to the skin: bright eyes, a pink nose, the little split mouth and whiskers. Returns the nose. */
const bunFace=b=>{const V=(x,y,z)=>new T.Vector3(x,y,z),line=B(0x5a3a2c),white=B(0xffffff),wh=B(0xfffaf0,{transparent:true,depthWrite:false});
const curve=(pts,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(pts),8,r,4),tube=(pts,r,m)=>b.add(M(curve(pts,r),m)),whiskers=[],front=(x,y,off=.008)=>V(x,y,clay.reach(bunF,x,y,0,0)+off);
for(const s of[-1,1]){const a=s*.98,d=clay.reach(bunF,0,.735,.33,a)-.022,e=new T.Group();e.position.set(Math.sin(a)*d,.735,.33+Math.cos(a)*d);e.rotation.y=a;b.add(e);
const bead=M(Sph(1,14,12),eyeM);bead.scale.set(.052,.062,.036);e.add(bead);for(const[x,y,r]of[[-s*.014,.022,.018],[s*.016,-.024,.008]]){const gl=M(Sph(r,8,6),white);gl.position.set(x,y,.033);gl.scale.z=.35;e.add(gl)}
tube([front(0,.6),front(s*.024,.577),front(s*.058,.588)],.0065,line);
for(const[y,dy,l]of[[.645,.035,.34],[.615,-.03,.31]])whiskers.push(curve([front(s*.085,y),V(s*.21,y+dy*.45,.56),V(s*l,y+dy,.49)],.0035))}
tube([front(0,.655),front(0,.6)],.0065,line);
{const pos=[],idx=[];for(const g of whiskers){const o=pos.length/3;pos.push(...g.attributes.position.array);for(const i of g.index.array)idx.push(i+o)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);b.add(M(g,wh))}
const nz=M(Sph(.036,12,10),B(0xe98a94));nz.scale.set(1.2,.85,.7);nz.position.copy(front(0,.668,.004));b.add(nz);return nz};
for(let n=0;n<2;n++){const g=new T.Group(),b=new T.Group();g.add(b);
const geo=bunGeo.clone();b.add(M(geo,bunM));
/* ears and feet bend out of the one skin (see motion.js) */
const ear=s=>({at:[s*.1,.9,.27],w:(x,y)=>x*s>0?clay.ss(.9,1.08,y):0});
const bend=clay.rig(geo,{earL:ear(-1),earR:ear(1),
 hind:{at:[0,.27,-.18],w:(x,y,z)=>clay.ss(.15,.21,Math.abs(x))*clay.ss(.27,.13,y)*clay.ss(.27,.17,z)},
 fore:{at:[0,.36,.32],w:(x,y,z)=>clay.ss(.26,.21,Math.abs(x))*clay.ss(.34,.14,y)*clay.ss(.27,.35,z)}});
const nz=bunFace(b);
const rib=new T.Group();b.add(rib);
blob(.45,0,0,g);shad(g);scene.add(g);weld(b,[rib,nz]);buns.push({g,b,bend,nose:nz,u:0,go:0,amp:0,still:0,sit:0,x:n?12:-16,z:n?20:6,tx:0,tz:0,t:0,ph:0,run:0,st:'wander',ang:0})}

/* bee */
const bee={g:new T.Group(),on:false,x:0,y:2,z:0,tgt:null,t:30,st:'off',wing:[]};
{const b=bee.g,{ball,limb,ss}=clay,gold=0xf4c438,dark=0x3a241a,P=[ball([0,.02,.07],[.125,.125,.11],0xc88a30),ball([0,.01,-.15],[.15,.14,.19],gold,{k:.025}),ball([0,.015,.21],[.115,.11,.095],0xd8a040,{k:.02}),limb([0,0,-.3],[0,-.02,-.38],.04,.006,dark,{k:.03})];
for(const s of[-1,1]){P.push(limb([s*.04,.09,.25],[s*.1,.21,.33],.014,.012,dark,{k:.02}),ball([s*.1,.215,.335],.028,dark,{k:.01}));
 for(const z of[.13,.02,-.1])P.push(limb([s*.08,-.07,z],[s*.14,-.17,z-.02],.022,.016,dark,{k:.02}))}
const brown=new T.Color(dark);
b.add(M(clay.mesh(P,{cell:.011,paint:(c,x,y,z)=>{if(y>-.12&&z<.04)c.lerp(brown,Math.max(ss(.02,.005,Math.abs(z+.09)-.028),ss(.02,.005,Math.abs(z+.23)-.028)))}}),clay.skin));
for(const s of[-1,1]){const e=M(Sph(.058,12,10),eyeM);e.scale.set(.8,1.15,.85);e.position.set(s*.07,.035,.282);b.add(e);const gl=M(Sph(.014,6,4),B(0xffffff));gl.position.set(s*.092,.066,.327);b.add(gl)}
/* two rounded wings a side, swinging from where they join the back */
const wm=Ph(0xeef6ff,{transparent:true,opacity:.78,shininess:100,specular:0xffffff,emissive:0x222c38,side:T.DoubleSide,depthWrite:false});
for(const s of[-1,1]){const w=new T.Group();w.position.set(s*.05,.12,.03);
 for(const[x,z,l,wd,a]of[[.19,.01,.21,.11,.25],[.14,-.11,.14,.08,.65]]){const m=M(new T.CircleGeometry(1,14).rotateX(-Math.PI/2).scale(l,1,wd),wm);m.position.set(s*x,.004,z);m.rotation.y=s*a;w.add(m)}
 b.add(w);bee.wing.push(w)}
b.visible=false;scene.add(b)}
/* visitors: Opal butterfly (summer) and robin (winter) */
const vis={on:false,st:'off',t:20,f:null,x:0,y:3,z:0};
const opal=new T.Group(),robin=new T.Group();
{const b=mkButterfly('opal',.48);opal.add(b.g);opal.userData.fly=b;opal.visible=false;scene.add(opal)}
{const{ball,limb}=clay,brown=0x8a6448,P=[ball([0,0,0],[.165,.17,.21],brown),ball([0,.11,.12],[.125,.12,.12],brown,{k:.07}),limb([0,.01,-.16],[0,.07,-.34],.07,.032,0x6a4a38,{k:.05})];
for(const s of[-1,1])P.push(ball([s*.14,.005,-.05],[.05,.095,.16],0x6e4e3a,{k:.02}));
const red=new T.Color(0xe0582e),F=clay.field(P);robin.add(M(clay.mesh(P,{cell:.014,paint:(c,x,y,z)=>{c.lerp(red,clay.ss(.04,.08,z)*clay.ss(.15,.11,y)*clay.ss(.15,.11,Math.abs(x)))}}),clay.skin));
const bk=M(new T.ConeGeometry(.032,.095,8),L(0xe8b040));bk.rotation.x=Math.PI/2;bk.position.set(0,.11,clay.reach(F,0,.11,0,0)+.035);robin.add(bk);
for(const s of[-1,1]){const x=clay.reach(F,0,.145,.17,s*Math.PI/2),e=M(Sph(.022,8,6),eyeM);e.position.set(s*(x-.006),.145,.17);robin.add(e);const gl=M(Sph(.007,6,4),B(0xffffff));gl.position.set(s*(x+.006),.153,.186);robin.add(gl);
 const leg=M(new T.CylinderGeometry(.012,.012,.11,5),L(0x5a3c2c));leg.position.set(s*.06,-.19,.02);robin.add(leg);for(const[a,l]of[[-.6,.07],[0,.08],[.6,.07],[Math.PI,.045]]){const toe=M(new T.CylinderGeometry(.005,.01,l,5).rotateX(Math.PI/2).translate(0,0,l/2),L(0x5a3c2c));toe.position.set(s*.06,-.243,.02);toe.rotation.y=a;robin.add(toe)}}
robin.visible=false;scene.add(robin)}
/* Professor Hoot */
/* mkOwl() gives a Hoot: g is the owl, live(dt,talking) moves him */
const owlSkin=(()=>{const{ball,limb}=clay,brown=0x9a7a5a,P=[ball([0,.5,0],[.44,.5,.4],brown),ball([0,.9,.02],[.37,.33,.33],brown,{k:.14})];
for(const s of[-1,1])P.push(limb([s*.23,1.1,0],[s*.34,1.34,-.02],.1,.015,0x7a5e44,{k:.06}),ball([s*.41,.5,-.02],[.09,.28,.22],0x86684a,{k:.025}),limb([s*.15,.06,.12],[s*.16,.045,.36],.065,.04,0xe8b040,{k:.02}));
const belly=new T.Color(0xe8d8b8);return clay.mesh(P,{cell:.026,paint:(c,x,y,z)=>{if(z>.1)c.lerp(belly,clay.ss(1.08,.94,Math.hypot(x/.3,(y-.47)/.32)))}})})();
const mkOwl=()=>{const g=new T.Group(),geo=owlSkin.clone(),skin=M(geo,clay.skin);g.add(skin);
const wing=s=>({at:[s*.34,.72,0],w:(x,y)=>clay.ss(.34,.44,x*s)*clay.ss(.82,.68,y)});
const bend=clay.rig(geo,{head:{at:[0,.8,0],w:(x,y)=>clay.ss(.6,.82,y)*(y<.8?1-clay.ss(.3,.36,Math.abs(x)):1)},wl:wing(-1),wr:wing(1)});
const head=new T.Group();head.position.y=.8;g.add(head);const on=(m,x,y,z,to=head)=>{m.position.set(x,y-(to===head?.8:.9),z);to.add(m);return m};
const eyes=new T.Group();eyes.position.y=.1;head.add(eyes);
for(const s of[-1,1]){on(M(Sph(.165,18,14),L(0xf2e8d0)),s*.155,.9,.3).scale.z=.3;on(M(Sph(.08,12,10),Ph(0xf2c25c,{shininess:100})),s*.155,.9,.35,eyes).scale.z=.6;on(M(Sph(.045,10,8),eyeM),s*.155,.9,.39,eyes).scale.z=.6;
 on(M(Sph(.012,6,4),B(0xffffff)),s*.155+.018,.92,.42,eyes);on(M(new T.TorusGeometry(.135,.012,6,20),L(0x3a241a)),s*.155,.9,.4)}
on(M(new T.BoxGeometry(.05,.012,.012),L(0x3a241a)),0,.93,.41);
on(M(new T.ConeGeometry(.05,.13,8),L(0xe8b040)),0,.775,.38).rotation.x=Math.PI/2+.5;
/* the lower half of his beak, hinged where it meets his face */
const jaw=new T.Group();jaw.position.set(0,-.04,.34);head.add(jaw);{const m=M(new T.ConeGeometry(.034,.09,8),L(0xc89030));m.rotation.x=Math.PI/2+.75;m.position.set(0,-.012,.028);jaw.add(m)}
/* the mortarboard sits down on his head */
on(M(new T.CylinderGeometry(.17,.21,.11,18),L(0x2a2430)),0,1.2,0);
on(M(new T.BoxGeometry(.46,.045,.46),L(0x2a2430)),0,1.27,0).rotation.y=.785;on(M(new T.CylinderGeometry(.012,.012,.2,5),L(0xf2c25c)),.24,1.17,.07);on(M(Sph(.03,8,6),L(0xf2c25c)),.24,1.06,.07);
shad(g);weld(eyes);weld(head,[eyes,jaw]);
let yaw=0,talk=0,look=0,hold=1;
/* He swivels his head to look about, blinks and ruffles. Talking, he nods, opens his beak and waves a wing. */
const live=(dt,talking)=>{talk+=((talking?1:0)-talk)*Math.min(1,dt*6);hold-=dt;if(hold<=0){hold=rand(1.5,4);look=pickOne([-.75,-.4,0,0,.4,.75])}
yaw+=((talking?0:look)-yaw)*Math.min(1,dt*7);const nod=Math.sin(now*9)*.09*talk,tilt=Math.sin(now*3.4)*.16*talk,puff=now%8<.5?Math.sin(now%8/.5*Math.PI):0,flap=puff*Math.abs(Math.sin(now*22))*.5;
head.rotation.set(nod,yaw,tilt,'YXZ');bend({head:[nod,yaw,tilt],wl:[0,0,-flap-talk*.12],wr:[0,0,flap+talk*(.85+Math.sin(now*7)*.45)]});
jaw.rotation.x=talk*Math.abs(Math.sin(now*15))*.55;eyes.scale.y=now%3.3<.13?.1:1;
const s=1+Math.sin(now*2.2)*.012+puff*.05;g.children[0].scale.set(s,1+Math.sin(now*2.2)*.012,s);g.children[0].position.y=Math.abs(Math.sin(now*4.5))*.03*talk};
return{g,live}};
const HOOT=mkOwl(),OWL=HOOT.g;OWL.visible=false;scene.add(OWL);
/* snails */
const snails=[];{const{ball,limb}=clay,skin=0xc4cc90,P=[ball([0,.055,.02],[.095,.06,.2],skin),limb([0,.05,-.1],[0,.022,-.34],.055,.012,skin,{k:.05}),limb([0,.06,.13],[0,.14,.25],.07,.058,skin,{k:.05})];
for(const s of[-1,1])P.push(limb([s*.03,.17,.26],[s*.085,.31,.31],.018,.014,skin,{k:.025}),ball([s*.085,.315,.312],.03,skin,{k:.012}),limb([s*.025,.12,.3],[s*.06,.1,.37],.014,.01,skin,{k:.02}));
const body=clay.mesh(P,{cell:.011});
/* the shell is one coiled tube, getting thinner as it winds in */
const shell=(()=>{const N=110,K=14,pos=[],col=[],idx=[],a0=new T.Color(0xd8a05c),a1=new T.Color(0x8a5428),c=new T.Color();
for(let i=0;i<=N;i++){const t=i/N*Math.PI*5.2,f=Math.exp(-.16*t),R=.14*f,r=.098*f,an=-Math.PI/2-t,sn=Math.sin(an),cs=Math.cos(an),x=.045*(1-f),cy=.235-.01*(1-f),cz=-.07;
 for(let k=0;k<=K;k++){const q=k/K*Math.PI*2,o=Math.cos(q)*r;pos.push(x+Math.sin(q)*r*.95,cy+sn*(R+o),cz+cs*(R+o));
  c.copy(a0).lerp(a1,clay.ss(.55,.9,Math.abs(Math.sin(t*3.2+Math.cos(q)))));if(Math.cos(q)<-.7)c.lerp(a1,.6);col.push(c.r,c.g,c.b)}}
for(let i=0;i<N;i++)for(let k=0;k<K;k++){const a=i*(K+1)+k,b=a+K+1;idx.push(a,a+1,b,a+1,b+1,b)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g})();
for(let i=0;i<3;i++){const g=new T.Group();g.add(M(body,clay.skin),M(shell,clay.skin));for(const s of[-1,1]){const e=M(Sph(.017,8,6),eyeM);e.position.set(s*.09,.33,.33);g.add(e)}g.visible=false;shad(g);scene.add(g);snails.push({g,x:0,z:0,a:0})}}
