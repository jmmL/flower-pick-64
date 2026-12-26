/* ===== flora: one hand-built plant per species =====
   Every entry returns hy (height of the head pivot), head (coloured, sways and opens with the bloom) and
   stem (stalk and leaves; its colours multiply the season's stem green). `face` keeps the flower turned
   to the camera, `tilt` leans the head towards it, `shiny` gives glossy petals.
   Heights, silhouettes and colour patterns are deliberately unlike one another so each reads on a phone. */
const paint=(g,c)=>{const n=g.attributes.position.count,a=new Float32Array(n*3),k=Array.isArray(c)?c:(t=>[t.r,t.g,t.b])(new T.Color(c));for(let i=0;i<n;i++)a.set(k,i*3);g.setAttribute('color',new T.BufferAttribute(a,3));return g};
const mix=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),clamp(t,0,1)).getHex();
/* A curved petal or leaf growing from the origin along +x. col(u,v): u runs base to tip, v edge to edge. */
function petal(len,wid,col,o={}){const nu=o.nu||6,nv=4,pos=[],c=[],idx=[],C=new T.Color();
const W={round:u=>Math.pow(Math.sin(Math.PI*(u*.9+.05)),.55),point:u=>Math.pow(Math.sin(Math.PI*(u*.94+.03)),1.1),broad:u=>Math.min(1,u*1.7+.12)*Math.sqrt(Math.max(0,1-Math.pow(u,6)*.93)),strap:u=>u<.85?.9:(1-u)*6+.02,heart:u=>Math.pow(Math.sin(Math.PI*(Math.pow(u,.6)*.93+.04)),.8)}[o.shape||'round'];
for(let i=0;i<=nu;i++){const u=i/nu,w=wid/2*W(u);for(let j=0;j<=nv;j++){const v=j/nv*2-1,fr=o.frill?o.frill*Math.sin(j*2.7+i*1.3)*u:0;
pos.push(u*len+(o.tooth&&i===nu&&j%2?-o.tooth:0),(o.lift||0)*u+(o.curl||0)*u*u+(o.cup||0)*v*v*w+fr,v*w);C.set(typeof col==='function'?col(u,v):col);c.push(C.r,C.g,C.b)}}
for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;idx.push(a,a+1,b,a+1,b+1,b)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(idx);g.computeVertexNormals();return g}
const ring=(n,make,off=0)=>{const a=[];for(let i=0;i<n;i++)a.push(make(i).rotateY((i+off)/n*Math.PI*2));return a};
const ball=(r,c,x=0,y=0,z=0,sy=1,d=0)=>paint(new T.IcosahedronGeometry(r,d).scale(1,sy,1).translate(x,y,z),c);
/* a stalk through a list of points */
function stalk(pts,r,c){const a=[],up=new T.Vector3(0,1,0),m=new T.Matrix4(),q=new T.Quaternion();
for(let i=0;i<pts.length-1;i++){const p=new T.Vector3(...pts[i]),n=new T.Vector3(...pts[i+1]),d=n.clone().sub(p),l=d.length(),g=new T.CylinderGeometry(r*.85,r,l,5).translate(0,l/2,0);
g.applyMatrix4(m.makeRotationFromQuaternion(q.setFromUnitVectors(up,d.normalize())));g.translate(p.x,p.y,p.z);a.push(paint(g,c))}return a}
/* leaf colours multiply the season's stem green */
const LEAF=[1,1,1],PALE=[1.35,1.4,1.1],DARK=[.62,.72,.7],BLUEG=[1.15,1.3,1.75],SILVER=[2.3,2.2,2.6],FELT=[2.9,2.6,3.3];
const leaf=(len,wid,c,x,y,z,az,up=.3,o={})=>paint(petal(len,wid,0xffffff,Object.assign({shape:'point',cup:.25,curl:-len*.15},o)),c).rotateZ(up).rotateY(az).translate(x,y,z);
const stem=(h,r=.035,c=LEAF)=>stalk([[0,0,0],[0,h,0]],r,c);
const GRN=0x4f8a3c;
const place=(parts,x,y,z,tilt=0,s=1,yaw=0)=>parts.map(g=>g.scale(s,s,s).rotateX(tilt).rotateY(yaw).translate(x,y,z));

const FLORA={
/* four huge crinkled scarlet petals with black blotches, on a tall bare hairy stalk */
poppy(){const P=(i)=>petal(.4,.5,(u,v)=>u<.34?0x241018:u<.45?0x8a1420:mix(0xe8261c,0xff5a2a,u-.45),{shape:'broad',cup:.5,lift:i%2?.14:.2,frill:.028}).translate(.02,i%2*.012,0);
const head=[...ring(4,P),ball(.085,0x1c1420,0,.09,0,.8,1)];for(let i=0;i<10;i++){const a=i*.628;head.push(ball(.026,0x2a1830,Math.cos(a)*.14,.11,Math.sin(a)*.14))}
return{hy:1.05,tilt:.6,face:1,head,stem:[...stem(1.05,.026),...stalk([[0,.45,0],[-.2,.68,.02],[-.26,.66,.02]],.015,LEAF),ball(.06,[.9,1,.8],-.27,.62,.02,1.5),
...[0,2.2,4.3].map(a=>leaf(.34,.11,PALE,0,.08,0,a,.55,{frill:.035}))]}},
/* a branching spray of small glossy gold cups */
butter(){const bloom=(x,y,z,s,yaw)=>place([...ring(5,()=>petal(.17,.17,(u)=>mix(0xe8a800,0xffee22,u*1.7),{shape:'broad',cup:.45,lift:.07})),ball(.05,0xc8b020,0,.04,0,.7),...ring(6,()=>ball(.018,0xf09000,.07,.07,0))],x,y,z,.55,s,yaw);
return{hy:.34,face:1,shiny:1,head:[...stalk([[0,0,0],[0,.28,0],[.02,.42,.03]],.018,GRN),...stalk([[0,.1,0],[-.19,.25,0],[-.26,.3,.02]],.015,GRN),...stalk([[0,.16,0],[.2,.27,0],[.26,.2,.05]],.015,GRN),
...bloom(.02,.43,.03,1.4,0),...bloom(-.29,.3,.02,1.15,-.3),...bloom(.29,.21,.05,1.05,.3)],
stem:[...stem(.36,.026),...ring3(leaf,.25,.11,LEAF,.06)]}},
/* a ragged crown of trumpet florets, cobalt outside and violet within, over a scaly knob */
corn(){const tube=(len,r,c1,c2)=>petal(len,r,(u)=>mix(c1,c2,u),{shape:'broad',cup:.7,tooth:len*.28,nu:4});
const head=[...ring(9,i=>tube(.34,.19,0x2a3fb8,0x4f8cff).rotateZ(i%2?.18:.42).translate(.05,0,0)),...ring(7,()=>tube(.18,.09,0x3a1a80,0x8a48d8).rotateZ(.95).translate(.02,.03,0),.5),
ball(.085,[.36,.46,.24],0,-.05,0,1.25,1),...ring(6,()=>ball(.03,[.2,.16,.2],.06,-.01,0))];
return{hy:.95,tilt:.62,face:1,head,stem:[...stem(.95,.022,BLUEG),...stalk([[0,.4,0],[.18,.62,0],[.2,.72,0]],.015,BLUEG),ball(.055,[1,.9,2.2],.2,.76,0,1.3),
...[[.15,0],[.3,2.4],[.48,4.6],[.62,1.2]].map(([y,a])=>leaf(.34,.05,BLUEG,0,y,0,a,.8))]}},
/* wide flat wheel of long white rays with a big domed yolk */
daisy(){const head=[...ring(17,i=>petal(.34,.105,(u)=>u<.18?0xe8e4b0:0xffffff,{lift:i%2?.015:.04,curl:-.03,nu:4}).translate(.1,i%2*.012,0)),ball(.15,0xffc400,0,.02,0,.5,1),ball(.07,0xe09000,0,.085,0,.4,1)];
return{hy:.74,tilt:.7,face:1,head,stem:[...stem(.74,.028),...[0,1.3,2.6,3.9,5.2].map(a=>leaf(.27,.11,DARK,0,.04,0,a,.4,{shape:'broad',frill:.025})),leaf(.18,.05,DARK,0,.38,0,.6,.7)]}},
/* a tall one-sided spire of speckled thimbles, tapering to buds */
fox(){const head=[...stalk([[0,0,0],[0,.82,0],[.03,1.05,.01]],.028,GRN)];
for(let i=0;i<9;i++){const s=1.12-i*.075,y=.06+i*.1,x=(i%2?.085:-.085)*s,z=.075;
const bell=paint(new T.CylinderGeometry(.04,.095,.22,8,1,true),0xc0329a).translate(0,-.11,0),lip=paint(new T.CylinderGeometry(.095,.11,.035,8,1,true),0xffd8f0).translate(0,-.235,0);
head.push(...place([bell,lip,ball(.022,0x4a0840,-.03,-.2,.085),ball(.018,0x4a0840,.035,-.15,.075),ball(.015,0x4a0840,.01,-.215,.095)],x,y+.1,z,-.42,s,x*3))}
for(let i=0;i<4;i++)head.push(ball(.042-i*.006,i<2?0xa8387c:0x8a9a48,(i%2?.04:-.04),.96+i*.065,.03,1.4));
return{hy:.55,face:1,head,stem:[...stem(.55,.045),...[0,1.55,3.1,4.65].map(a=>leaf(.55,.22,[.95,1.05,.9],0,.05,0,a,.45,{shape:'point',frill:.02,nu:8})),leaf(.28,.12,LEAF,0,.34,0,.8,.55)]}},
/* a grassy cushion with bare stalks holding dense pink drumsticks */
thrift(){const head=[],heads=[[-.2,.34,.02,1],[.05,.5,-.04,1.1],[.22,.27,.07,.85]];
for(const [x,y,z,s] of heads){head.push(...stalk([[x*.25,-.14,z*.25],[x,y,z]],.014,0x7a8a50),ball(.1*s,0xf0609a,x,y+.03*s,z,.85,1));
for(let i=0;i<14;i++){const a=i*2.4,t=i/14*1.5,r=.105*s;head.push(ball(.03*s,i%3?0xff8ab8:0xffd0e4,x+Math.sin(t)*Math.cos(a)*r,y+.03*s+Math.cos(t)*r*.85,z+Math.sin(t)*Math.sin(a)*r))}
head.push(ball(.045*s,0xa08060,x,y-.06*s,z,.7))}
const tuft=[ball(.13,DARK,0,.02,0,.75,1)];for(let i=0;i<28;i++){const a=i*2.4;tuft.push(leaf(.2+(i%3)*.05,.03,i%2?DARK:LEAF,0,.04,0,a,.25+(i%4)*.3,{shape:'strap'}))}
return{hy:.16,face:1,head,stem:tuft}}
,
/* low heart-shaped leaves with small deep-purple faces tucked among them */
violet(){const bloom=(x,y,z,s,yaw)=>{const p=(a,len,w,c)=>petal(len,w,(u,v)=>u<.25?0xfff4c0:u<.62&&Math.abs(v)<.2?0x2a0868:c,{shape:'broad',cup:.15,lift:.03,nu:6}).rotateY(a);
return place([p(2.15,.17,.14,0x6a22c8),p(1.0,.17,.14,0x6a22c8),p(3.45,.16,.12,0x8038e0),p(-.3,.16,.12,0x8038e0),p(-Math.PI/2,.2,.17,0x9a58f0),ball(.028,0xffa000,0,.03,0)],x,y,z,1.05,s,yaw)};
return{hy:.14,face:1,head:[...stalk([[0,-.08,0],[-.11,.14,.02],[-.14,.17,.06]],.013,GRN),...stalk([[0,-.08,0],[.12,.07,.06],[.15,.09,.1]],.013,GRN),...bloom(-.16,.2,.07,1.45,-.2),...bloom(.19,.11,.12,1.2,.25)],
stem:[0,1.25,2.5,3.8,5.1].map((a,i)=>leaf(.27,.25,DARK,Math.cos(a)*.03,.05+i%2*.05,-Math.sin(a)*.03,a,.3,{shape:'heart',cup:.4}))}},
/* a flat woolly white starfish with a button cluster of yellow-green knobs */
edel(){const len=[.38,.27,.34,.3,.4,.26,.36,.31,.28];
const head=[...ring(9,i=>petal(len[i],.13,(u,v)=>Math.abs(v)<.3&&u>.5?0xd8dcc0:0xfbf8ec,{shape:'point',lift:.02,frill:.014}).translate(.04,i%3*.012,0)),...ring(6,i=>petal(.19,.09,0xffffff,{shape:'point',lift:.07}).translate(.03,.035,0),.5),
ball(.05,0xd8c430,0,.075,0,.8),...ring(6,()=>ball(.042,0xc8b820,.09,.065,0,.8)),...ring(6,()=>ball(.018,0x807820,.09,.1,0),.5)];
return{hy:.42,tilt:.72,face:1,head,stem:[...stem(.42,.034,FELT),...[0,1.7,3.3,4.9].map((a,i)=>leaf(.24,.07,SILVER,0,.04+i*.06,0,a,.55))]}},
/* a tight silvery mat studded with many tiny rose stars on red stems */
saxi(){const head=[],spots=[[0,.2,0],[-.2,.13,.06],[.19,.14,.05],[-.09,.16,-.16],[.12,.12,-.14],[.02,.09,.2],[-.22,.07,-.1]];
spots.forEach(([x,y,z],i)=>{head.push(...stalk([[x*.5,-.06,z*.5],[x,y,z]],.012,0x9a3040),...place([...ring(5,()=>petal(.1,.08,(u)=>u<.35?0xa00838:mix(0xf04080,0xff98b8,u),{shape:'round',lift:.015,nu:4})),ball(.026,0xffd030,0,.02,0)],x,y,z,.5,i?1:1.25))});
const mat=[ball(.19,[1.1,1.35,1.3],0,0,0,.55,1)];for(let i=0;i<34;i++){const a=i*2.4,r=.06+.19*Math.sqrt(i/34);mat.push(leaf(.09,.055,i%3?BLUEG:SILVER,Math.cos(a)*r,.1-r*.28,-Math.sin(a)*r,a,.5,{nu:3}))}
return{hy:.12,face:1,head,stem:mat}},
/* spring: four wide satin petals of mountain-sky blue round a ruff of gold, nodding on a bristly stalk */
bluepoppy(){const P=(i)=>petal(.36,.44,(u,v)=>u<.2?0x5a2c9c:mix(0x1470e8,0x6fd0ff,(u-.2)*1.1+Math.abs(v)*.15),{shape:'broad',cup:.42,lift:i%2?.1:.17,frill:.022,nu:8}).translate(.02,i%2*.014,0);
const head=[...ring(4,P),ball(.055,0x8a9a50,0,.09,0,1.3,1)];for(let i=0;i<22;i++){const a=i*2.4,r=.09+(i%3)*.022;head.push(ball(.024,i%4?0xffc818:0xffe870,Math.cos(a)*r,.1+(i%2)*.02,Math.sin(a)*r))}
return{hy:.98,tilt:.75,face:1,shiny:1,head,stem:[...stem(.98,.027,PALE),...stalk([[0,.4,0],[.17,.62,.02],[.24,.66,.02]],.015,PALE),ball(.062,[1.2,1.3,1.5],.26,.63,.02,1.5),
...[...Array(12)].map((_,i)=>ball(.009,SILVER,(i%2?.03:-.03),.12+i*.065,0)),
...[0,1.7,3.4,4.9].map((a,i)=>leaf(.4-i*.02,.11,BLUEG,0,.03+i*.07,0,a,.6,{tooth:.035,nu:8}))]}},
/* a shepherd's crook hung with three broad luminous lanterns */
moon(){const bell=(x,y,z,s)=>{const g=[paint(new T.SphereGeometry(.13,10,5,0,7,0,Math.PI/2),0x9ad8ff),paint(new T.CylinderGeometry(.13,.17,.11,10,1,true),0xd8f4ff).translate(0,-.055,0),ball(.04,0xfff2a0,0,-.13,0)];
for(let i=0;i<5;i++)g.push(petal(.09,.12,0xf4fcff,{shape:'point',curl:.02,nu:3}).rotateZ(-.9).translate(.15,-.1,0).rotateY(i*1.256));return place(g,x,y,z,0,s)};
return{hy:.55,face:1,head:[...stalk([[0,0,0],[-.03,.34,0],[.04,.55,0],[.17,.62,0],[.3,.56,0],[.34,.47,0]],.022,0x5a9a8a),...stalk([[-.03,.34,0],[-.2,.4,.04],[-.25,.34,.04]],.016,0x5a9a8a),...stalk([[0,.18,0],[.13,.27,.05],[.15,.2,.06]],.016,0x5a9a8a),
...bell(.34,.34,0,1.15),...bell(-.25,.22,.04,.95),...bell(.15,.09,.06,.8)],
stem:[...stem(.55,.03,BLUEG),...[0,2.5,4.4].map(a=>leaf(.3,.11,BLUEG,0,.06,0,a,.6))]}},
/* a nodding turk's cap: orange petals swept right back, freckled, stamens hanging far below */
truffle(){const tp=(u)=>[.04+.3*Math.sin(u*2.3),-.02-.14*u+.34*u*u*u];
const head=[...ring(6,()=>{const g=petal(1,.17,(u,v)=>Math.abs(v)<.2&&u<.4?0x8a2800:mix(0xff7a10,0xffb040,u-.5),{shape:'point',nu:8}),p=g.attributes.position;for(let i=0;i<p.count;i++){const [x,y]=tp(p.getX(i));p.setXY(i,x,y)}g.computeVertexNormals();return g}),
...ring(6,()=>merge([ball(.022,0x5a1400,...[tp(.45)[0],tp(.45)[1]+.022,.025]),ball(.018,0x5a1400,tp(.64)[0],tp(.64)[1]+.022,-.03)])),
...ring(6,()=>merge([...stalk([[0,0,0],[.09,-.2,0],[.15,-.33,0]],.008,0xd8c060),ball(.032,0x6a1c08,.155,-.345,0,.6)]),.5),ball(.06,0x9a3800,0,-.01,0,1.3)];
const whorl=(y,n,off)=>ring(n,()=>leaf(.28,.07,LEAF,0,0,0,0,.35),off).map(g=>g.translate(0,y,0));
return{hy:1.02,face:1,head:place(head,0,.02,.02,.22),stem:[...stalk([[0,0,0],[0,.98,0],[0,1.1,.02]],.032,[.9,.8,.6]),...whorl(.28,6,0),...whorl(.56,6,.5)]}},
/* a big flat two-tone face with whiskered blotches */
pansy(){const p=(a,len,w,col,y,o={})=>petal(len,w,col,Object.assign({shape:'broad',cup:.12,lift:.02,frill:.012},o)).rotateY(a).translate(0,y,0);
const face=(u,v,c)=>u<.3?0x1c0838:u<.66&&Math.abs(v)<.55&&(Math.abs(v)<.15||u<.48)?0x2a0a50:c;
const top=(u)=>u>.86?0x7a28c0:0x4a1090,side=(u,v)=>face(u,v,u>.82?0xb880f0:0xe8d4ff),low=(u,v)=>face(u,v,u>.85?0xf0a800:0xffd818);
return{hy:.34,tilt:1.0,face:1,head:[p(2.1,.32,.34,top,0),p(1.04,.32,.34,top,.006),p(3.25,.29,.3,side,.02),p(-.11,.29,.3,side,.026),p(-Math.PI/2,.33,.44,low,.045,{nu:8}),ball(.035,0xffee60,0,.07,0),ball(.018,0x70a030,0,.09,.035)],
stem:[...stem(.34,.028),...[0,2.1,4.2].map(a=>leaf(.24,.13,LEAF,0,.03,0,a,.45,{frill:.03,shape:'round'}))]}},
/* one white teardrop dangling from a hooked stalk, between two strap leaves */
snowdrop(){const outer=ring(3,()=>petal(.34,.17,(u)=>u<.12?0xe8f4e8:0xffffff,{shape:'round',cup:.55,nu:6}).rotateZ(-1.17).translate(.025,0,0));
const inner=ring(3,()=>petal(.17,.11,(u,v)=>u>.6&&u<.9?0x2a9a30:0xf4fff0,{cup:.6}).rotateZ(-1.45).translate(.02,0,0),.5);
return{hy:.6,face:1,head:[...stalk([[0,0,0],[.07,.07,0],[.17,.05,0],[.2,-.02,0]],.016,GRN),...place([ball(.055,0x58a838,0,0,0,1.3),...outer,...inner],.2,-.04,0,0,1.25,.5)],
stem:[...stem(.6,.022),leaf(.56,.085,[.7,.95,1.25],-.03,0,0,3.0,1.25,{shape:'strap'}),leaf(.46,.085,[.7,.95,1.25],.02,0,.02,-.9,1.1,{shape:'strap'})]}},
/* a fat golden goblet sitting on its own green ruff, barely off the snow */
aconite(){const head=[...ring(6,i=>petal(.22,.19,(u)=>mix(0xf0a000,0xffe818,u),{shape:'round',cup:.7,lift:0}).rotateZ(i%2?.72:.9).translate(.03,0,0)),ball(.075,0xb8b820,0,.06,0,.8),...ring(8,()=>ball(.022,0xfff080,.085,.11,0)),
...ring(9,i=>petal(.34+(i%2)*.06,.11,(u)=>mix(0x5a9a28,0x2a6a20,u),{shape:'point',lift:-.02,curl:-.03,tooth:.07,nu:4}).translate(.03,-.05,0))];
return{hy:.24,tilt:.3,face:1,shiny:1,head,stem:stem(.22,.045,[1.2,.9,.8])}},
/* a tall striped purple wineglass with flaming orange stigma, straight from the ground */
crocus(){const P=(i,r)=>petal(.46,.22,(u,v)=>u<.22?0xf0e8ff:Math.abs(v)<.1&&u<.85?0x3a1078:Math.abs(Math.abs(v)-.5)<.1&&u<.7?0x6a38b0:0xb080f0,{shape:'broad',cup:.35,curl:r,nu:8}).rotateZ(1.3-i%2*.14).translate(.035,0,0);
const head=[...ring(6,i=>P(i,-.07)),...ring(3,()=>merge([...stalk([[0,0,0],[.02,.3,0],[.09,.52,0]],.012,0xff7000),ball(.038,0xff5000,.095,.54,0,1.5)])),ball(.055,0xe8e0ff,0,.02,0,1.4)];
return{hy:.2,face:1,head,stem:[...stem(.22,.035,[2,1.8,2.6]),...[0,1.1,2.3,3.5,4.6,5.6].map((a,i)=>leaf(.42+(i%2)*.14,.035,DARK,0,0,0,a,1.05-(i%3)*.15,{shape:'strap'}))]}},
/* a broad open saucer of white petals blushing crimson, with a boss of gold stamens */
xrose(){const P=(i)=>petal(.36,.36,(u,v)=>u<.2?0xb8d868:u>.8||Math.abs(v)>.75?0xe0608a:0xfff4ec,{shape:'broad',cup:.28,lift:.07}).translate(.02,i*.008,0);
const head=[...ring(5,P),...ring(7,()=>ball(.026,0xa8c830,.075,.05,0,1.6))];for(let i=0;i<22;i++){const a=i*2.4,r=.04+.13*Math.sqrt(i/22);head.push(...stalk([[0,0,0],[Math.cos(a)*r,.14,Math.sin(a)*r]],.006,0xf0e8b0),ball(.022,0xffc800,Math.cos(a)*r,.15,Math.sin(a)*r))}
const hand=(x,y,z,az)=>[-.65,-.22,.22,.65].map(d=>leaf(.36,.1,[.4,.55,.55],x,y,z,az+d,.28,{frill:.012}));
return{hy:.44,tilt:.75,face:1,head,stem:[...stem(.44,.04,[1.3,.85,.8]),...hand(0,.12,0,.2),...hand(0,.1,0,2.9),...hand(0,.06,0,-1.5)]}},
/* a many-tiered ice chalice lying on a frosted pad */
lotus(){const tier=(n,len,w,up,y,c1,c2,off)=>ring(n,()=>petal(len,w,(u)=>mix(c1,c2,u),{shape:'point',cup:.45,curl:.04}).rotateZ(up).translate(.06,y,0),off);
return{hy:.1,face:1,head:[...tier(10,.5,.19,.22,0,0xffffff,0x60b0f0,0),...tier(8,.42,.17,.65,.04,0xf4fcff,0x80c8ff,.5),...tier(6,.32,.14,1.1,.08,0xffffff,0xa8e0ff,0),ball(.11,0xffe870,0,.13,0,.8,1),...ring(10,()=>ball(.022,0xffc820,.1,.2,0))],
stem:ring(8,()=>petal(.6,.46,(u,v)=>u>.85?0xffffff:0xc8e8e0,{shape:'broad',nu:4}),.5).map(g=>g.translate(0,.03,0))}},
/* an upright golden five-pointed star, a smaller cream one set within, holly-dark leaves */
yule(){const star=(len,w,c1,c2,z,off)=>{const a=[];for(let i=0;i<5;i++)a.push(petal(len,w,(u,v)=>mix(c1,c2,u+Math.abs(v)*.2),{shape:'point',cup:.2,nu:4}).rotateX(Math.PI/2).rotateZ(Math.PI/2+(i+off)*1.2566).translate(0,0,z));return a};
const wide=(len,w,c1,c2,z,off)=>star(len,w,c1,c2,z,off).map(g=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),r=Math.hypot(x,y),a=Math.atan2(y,x),d=Math.PI/2+off*1.2566,m=a-d-Math.round((a-d)/1.2566)*1.2566,k=m*Math.max(0,1.5-r/len*1.5);p.setXY(i,Math.cos(a+k*.7)*r,Math.sin(a+k*.7)*r)}g.computeVertexNormals();return g});
return{hy:.86,tilt:-.25,face:1,head:place([...wide(.42,.2,0xffb000,0xffe040,0,0),...wide(.22,.11,0xffffff,0xfff0a0,.035,.5),ball(.075,0xfff8d8,0,0,.05,1,1),ball(.03,0xe03028,0,0,.125)],0,.08,0),
stem:[...stem(.86,.03,DARK),...[0,3.14,1.4,4.5].map((a,i)=>leaf(.3,.17,[.45,.62,.6],0,.2+i*.1,0,a,.2,{shape:'point',frill:.045,nu:8}))]}},
/* wiry stems with small pleated violet-blue bells, points turned out */
harebell(){const bell=(x,y,z,s)=>{const g=[paint(new T.SphereGeometry(.085,8,4,0,7,0,Math.PI/2),0x4858d8),paint(new T.CylinderGeometry(.085,.1,.1,10,1,true),0x6878f0).translate(0,-.05,0),ball(.018,0xffffff,0,-.19,0,2.5)];
for(let i=0;i<5;i++)g.push(petal(.15,.13,(u)=>mix(0x5868e0,0x8088f8,u),{curl:.06,cup:.2}).rotateZ(-1.05).translate(.085,-.06,0).rotateY(i*1.256));return place(g,x,y,z,0,s)};
return{hy:.55,face:1,head:[...stalk([[0,0,0],[.02,.3,0],[.09,.41,0],[.17,.4,0],[.19,.34,0]],.01,0x5a7a50),...stalk([[0,.05,0],[-.15,.26,.02],[-.23,.27,.02],[-.26,.21,.02]],.01,0x5a7a50),...stalk([[.02,.18,0],[.05,.24,.14],[.06,.2,.18]],.009,0x5a7a50),
...bell(.19,.32,0,1.15),...bell(-.26,.2,.02,1.05),...bell(.06,.18,.18,.85)],
stem:[...stem(.55,.012),...[.3,1.9,3.6,5.1].map((a,i)=>leaf(.26,.028,LEAF,0,.03+i*.07,0,a,.55,{shape:'strap'}))]}},
/* a little pink water lily: upright pointed cup on two round pads */
puddle(){const tier=(n,len,up,off,c)=>ring(n,()=>petal(len,.13,(u)=>mix(0xfff0f4,c,u*1.2),{shape:'point',cup:.5}).rotateZ(up).translate(.035,0,0),off);
const pad=(x,z,r,yaw)=>paint(new T.CircleGeometry(r,14,.35,Math.PI*1.82),[.9,1.1,.8]).rotateX(-Math.PI/2).rotateY(yaw).translate(x,.035,z);
return{hy:.09,face:1,head:[...tier(8,.3,.55,0,0xff5890),...tier(6,.26,1.0,.5,0xff88b0),ball(.075,0xffd020,0,.08,0,.9,1),...ring(7,()=>ball(.022,0xff9800,.06,.14,0))],stem:[pad(-.14,-.04,.3,.6),pad(.22,.12,.19,3.6)]}},
/* a proper iris: three arching standards, three drooping bearded falls, sword leaves */
rainbow(){const std=(i)=>petal(.42,.3,(u)=>mix(RBOW[i*2+1],0xffffff,.3-u),{shape:'broad',cup:.5,curl:-.02,frill:.015}).rotateZ(1.15).translate(.04,.02,0).rotateY(i*2.094+1.571);
const fall=(i)=>petal(.5,.34,(u,v)=>u<.5&&Math.abs(v)<.2?0xffe020:u<.55&&Math.abs(v)<.75?0xffffff:RBOW[i*2],{shape:'broad',lift:.26,curl:-.3,frill:.014,nu:8}).translate(.04,0,0).rotateY(i*2.094-Math.PI/2+.3);
return{hy:1.04,tilt:.45,face:1,head:[...[0,1,2].map(std),...[0,1,2].map(fall),ball(.06,0xfff0c0,0,0,0,1.5)],
stem:[...stem(1.04,.033),ball(.06,[.9,1.1,.9],0,.93,0,1.8),...[[-.1,3.3,1.4,.9],[.08,.1,1.3,.72],[-.03,1.5,1.2,.55]].map(([x,a,u,l])=>leaf(l,.09,BLUEG,x,0,0,a,u,{shape:'point',curl:0}))]}},
/* a tall frothy flat-topped cloud of tiny pale tufts */
mist(){const head=[];for(let i=0;i<26;i++){const a=i*2.4,r=.33*Math.sqrt((i+.5)/26),x=Math.cos(a)*r,z=Math.sin(a)*r*.75,y=.22-r*r*.9+(i%3)*.025;
if(i%3===0)head.push(...stalk([[0,-.02,0],[x,y,z]],.008,0x8a9a98));head.push(ball(.052,i%4===0?0xffffff:i%2?0xd0e0ff:0xe8f0ff,x,y,z,.75));
for(let j=0;j<4;j++){const b=j*1.57+i;head.push(paint(new T.OctahedronGeometry(.02,0),j%2?0xf8fcff:0xb8c8f0).translate(x+Math.cos(b)*.06,y+.03,z+Math.sin(b)*.06))}}
return{hy:.9,face:1,head,stem:[...stem(.9,.03,BLUEG),...[.25,.48,.7].flatMap((y,i)=>[0,1,2].map(k=>leaf(.27,.09,SILVER,0,y,0,k*2.094+i,.3)))]}},
/* a pink star with a comet spray of beaded stamens and fallen starlets about it */
stardrop(){const star=(n,len,w,c1,c2)=>ring(n,()=>petal(len,w,(u)=>mix(c1,c2,u),{shape:'point',cup:.25,lift:len*.18,nu:4}));
const head=[...star(6,.3,.13,0xffffff,0xff70b8),ball(.06,0xfff0a0,0,.03,0,1,1)];
for(let i=0;i<5;i++){const a=i*1.256+.4,x=Math.cos(a)*.2,z=Math.sin(a)*.2;head.push(...stalk([[0,0,0],[x*.6,.27,z*.6],[x*1.25,.31,z*1.25]],.007,0xffd0e8),ball(.033,0xfff060,x*1.3,.31,z*1.3))}
for(const [x,y,z,s] of[[-.34,-.14,.02,1],[.33,-.26,.04,.8]])head.push(...stalk([[0,-.3,0],[x,y,z]],.009,0x6a9a70),...place(star(5,.13,.07,0xfff0a0,0xff98d0),x,y,z,.6,s));
return{hy:.62,tilt:.55,face:1,head,stem:[...stem(.62,.024),...[0,2.1,4.2].map(a=>leaf(.24,.06,PALE,0,.05,0,a,.7))]}},
/* a wide silver trumpet with a pale blue star folded into it, on a twining vine */
selene(){const n=20,funnel=(()=>{const g=new T.CylinderGeometry(1,1,1,n,5,true),p=g.attributes.position,c=[],C=new T.Color();for(let i=0;i<p.count;i++){const u=p.getY(i)+.5,a=Math.atan2(p.getZ(i),p.getX(i)),k=Math.pow(Math.abs(Math.cos(a*2.5)),6),r=.035+.36*Math.pow(u,2.6)*(1+.1*k*u);p.setXYZ(i,Math.cos(a)*r,u*.34,Math.sin(a)*r);C.set(mix(0xf8fcff,0x88a0ff,k*u*1.1));if(u<.35)C.set(0xfff8c0);c.push(C.r,C.g,C.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g})();
const vine=[];const pts=[];for(let i=0;i<=16;i++){const a=i*.9,r=.09*(1-i/32);pts.push([i<16?Math.cos(a)*r:0,i*.04,i<16?Math.sin(a)*r:0])}
vine.push(...stalk([[0,0,0],[0,.62,0]],.02,DARK),...stalk(pts,.014,LEAF),...stalk([[0,.34,0],[.2,.42,0],[.28,.5,0],[.24,.55,0],[.2,.51,0]],.009,PALE));
return{hy:.64,tilt:.9,face:1,head:[funnel,...ring(5,()=>ball(.022,0xffe880,.04,.27,0))],stem:[...vine,...[[.12,3.4],[.28,.4],[.44,2.0]].map(([y,a])=>leaf(.27,.24,DARK,0,y,0,a,.2,{shape:'heart'}))]}},
/* a short spray of clear blue stars with white hearts */
snowstar(){const bloom=(x,y,z,s,yaw)=>place([...ring(6,()=>petal(.19,.1,(u)=>u<.42?0xffffff:mix(0x58a8ff,0x1860e8,u-.42),{shape:'point',lift:.05,cup:.2,nu:5})),ball(.04,0xf8f8ff,0,.03,0),ball(.018,0xffd030,0,.065,0)],x,y,z,.8,s,yaw);
return{hy:.2,face:1,head:[...stalk([[0,0,0],[.02,.34,0]],.016,0x8a5a50),...stalk([[0,.08,0],[-.2,.24,.03]],.013,0x8a5a50),...stalk([[0,.12,0],[.22,.19,.05]],.013,0x8a5a50),...bloom(.02,.36,.01,1.2,0),...bloom(-.21,.25,.05,1.05,-.3),...bloom(.23,.2,.08,.9,.3)],
stem:[...stem(.2,.022),leaf(.44,.08,LEAF,0,0,0,2.7,.95,{shape:'strap'}),leaf(.38,.08,LEAF,0,0,0,-.5,.75,{shape:'strap'})]}},
/* a cluster of faceted shards, cyan and lilac, on a glassy stalk */
crystal(){const shard=(w,h,c,x,z,lx,lz)=>{const g=new T.OctahedronGeometry(1,0).scale(w,h/2,w).translate(0,h/2,0);g.computeVertexNormals();return paint(g,c).rotateX(lx).rotateZ(lz).translate(x,0,z)};
const head=[shard(.12,.66,0xa8f0ff,0,0,0,0)];for(let i=0;i<6;i++){const a=i*1.047;head.push(shard(.085,.4+(i%2)*.08,i%2?0xc890ff:0x58c8ff,Math.cos(a)*.05,Math.sin(a)*.05,Math.sin(a)*.95,-Math.cos(a)*.95))}
return{hy:.55,face:1,crystal:1,head,stem:[...stalk([[0,0,0],[-.05,.2,0],[.04,.38,0],[0,.55,0]],.035,[1.6,2,3]),...[0,2.1,4.2].map(a=>leaf(.3,.12,[1.4,2,3.2],0,.05,0,a,.6,{cup:0,curl:0}))]}},
/* twin long teal trumpets with violet throats, held high */
deepglow(){const trumpet=(x,y,z,s,yaw)=>{const g=ring(6,i=>{const q=petal(1,.16,(u,v)=>u<.3?0x7020d0:u<.55?mix(0x7020d0,0x20e8c0,(u-.3)*4):Math.abs(v)<.15?0xd0fff0:0x30f0c8,{shape:'broad',nu:8}),p=q.attributes.position;for(let k=0;k<p.count;k++){const u=p.getX(k);p.setXY(k,.03+.09*u+.22*Math.pow(u,4),u*.5-.14*Math.pow(u,6))}q.computeVertexNormals();return q});
g.push(...ring(3,()=>merge([...stalk([[0,0,0],[.06,.6,0]],.008,0xc0a0ff),ball(.03,0xfff0ff,.062,.62,0)])));return place(g,x,y,z,.62,s,yaw)};
return{hy:.8,face:1,head:[...stalk([[0,0,0],[0,.22,0],[.1,.34,.02]],.024,0x2a7868),...stalk([[0,0,0],[-.19,.14,0],[-.24,.2,.02]],.022,0x2a7868),...trumpet(.1,.33,.02,1,.45),...trumpet(-.24,.19,.02,.82,-.6)],
stem:[...stem(.8,.036,[.8,1.2,1.8]),...[.1,.3,.5].flatMap((y,i)=>[0,1].map(k=>leaf(.38,.08,[.8,1.3,2],0,y,0,k*3.14+i*1.9,.55)))]}},
/* spring: a rosette of puckered leaves holding flat pale-yellow flowers with orange eyes */
primrose(){const bloom=(x,y,z,s,yaw)=>place([...ring(5,()=>petal(.17,.17,(u)=>u<.38?0xf8a010:0xfff088,{shape:'broad',lift:.025,tooth:.045,nu:4})),ball(.022,0x8a9a20,0,.02,0)],x,y,z,.7,s,yaw);
return{hy:.16,face:1,head:[[-.17,.14,.02,1],[.16,.13,.03,.95],[0,.2,-.06,1.05],[.02,.09,.16,.95]].flatMap(([x,y,z,s])=>[...stalk([[0,-.08,0],[x,y,z]],.014,0xc8d890),...bloom(x,y,z,s,x*2)]),
stem:ring(8,i=>paint(petal(.4+(i%2)*.07,.17,0xffffff,{shape:'broad',curl:-.16,lift:.2,frill:.03,cup:.2,nu:8}),PALE))}},
/* spring: one straight stalk holding a closed scarlet egg-cup between two broad grey leaves */
tulip(){const P=(i)=>petal(.42,.3,(u,v)=>u<.16?0xffe060:Math.abs(v)<.12?0xa80830:mix(0xe81848,0xff5860,u),{shape:'round',cup:.55,curl:-.2,nu:7}).rotateZ(i%2?1.24:1.36).translate(.05+(i%2)*.012,0,0);
return{hy:.74,face:1,shiny:1,head:ring(6,P),stem:[...stem(.74,.042),leaf(.62,.2,BLUEG,0,.04,0,2.9,1.1,{cup:.4}),leaf(.5,.18,BLUEG,0,.04,0,.2,.95,{cup:.4})]}},
/* spring: an arching spike with narrow indigo bells all hanging from one side */
bluebell(){const bell=(x,y,z,s)=>{const g=[paint(new T.CylinderGeometry(.035,.06,.17,8,1,true),0x3038c8).translate(0,-.085,0),ball(.04,0x282098,0,0,0)];for(let i=0;i<6;i++)g.push(petal(.07,.05,0x7078f0,{shape:'point',curl:.04,nu:2}).rotateZ(-.7).translate(.055,-.165,0).rotateY(i*1.047));return place(g,x,y,z,0,s)};
const arc=[[0,0,0],[.01,.22,0],[.08,.37,0],[.2,.43,0],[.33,.39,0],[.4,.3,0]];
return{hy:.42,face:1,head:[...stalk(arc,.018,0x486a50),...bell(.04,.22,.03,1.1),...bell(.13,.31,.04,1.1),...bell(.23,.34,.03,1),...bell(.33,.31,.02,.9),...bell(.41,.24,0,.75)],
stem:[...stem(.42,.028),...[.3,1.9,3.5,5].map((a,i)=>leaf(.5,.06,DARK,0,0,0,a,.85+(i%2)*.3,{shape:'strap'}))]}},
/* spring: a fallen twig crowded with pale pink five-petal flowers and dark buds */
blossom(){const bark=0x6a3828,bloom=(x,y,z,s,yaw)=>place([...ring(5,()=>petal(.13,.13,(u)=>u<.3?0xc82860:0xffcce0,{shape:'broad',lift:.035,tooth:.04,nu:4})),...ring(5,()=>ball(.012,0xffd040,.04,.05,0))],x,y,z,.75,s,yaw);
return{hy:.16,face:1,head:[...stalk([[-.36,-.12,0],[-.08,.04,0],[.16,.06,.02],[.37,.2,0]],.03,bark),...stalk([[-.08,.04,0],[-.16,.22,.01]],.016,bark),...stalk([[.16,.06,.02],[.2,-.03,.14]],.014,bark),
...bloom(-.17,.24,.03,1.1,0),...bloom(.04,.13,.07,1.2,.4),...bloom(.29,.19,.05,1,-.2),...bloom(.2,0,.17,.9,.2),...bloom(-.29,.01,.06,.85,-.3),ball(.04,0xd84878,.39,.24,0,1.3),ball(.035,0xd84878,.1,.22,-.04,1.3)],
stem:[leaf(.2,.1,PALE,-.2,.04,0,2.2,.3),leaf(.18,.09,PALE,.14,.06,0,-.5,.35)]}},
/* spring: a see-through white globe of parachutes on a bare stalk */
dandelion(){const head=[ball(.055,0x9a7a48,0,0,0,1,1)];for(let i=0;i<46;i++){const y=1-2*(i+.5)/46,r=Math.sqrt(1-y*y),a=i*2.4,d=[Math.cos(a)*r,y,Math.sin(a)*r],e=d.map(v=>v*.25);
head.push(...stalk([[0,0,0],e],.004,0xc8c8b8),paint(new T.OctahedronGeometry(.038,0),i%3?0xffffff:0xd8e0f0).translate(...e))}
return{hy:.86,face:1,head,stem:[...stem(.86,.022,PALE),...ring3(leaf,.34,.12,LEAF,.04)]}},
/* spring: a great upright chalice of waxy petals on a bare brown branch */
magnolia(){const P=(n,len,w,up,off)=>ring(n,()=>petal(len,w,(u)=>mix(0xc01870,0xfff4f8,u*1.5-.15),{shape:'broad',cup:.45,curl:-.05,nu:7}).rotateZ(up).translate(.04,0,0),off);
const bark=[1.5,.7,.7];
return{hy:.86,tilt:.2,face:1,shiny:1,head:[...P(6,.46,.26,.82,0),...P(5,.42,.22,1.3,.5),ball(.06,0xd8c050,0,.14,0,2)],
stem:[...stalk([[0,0,0],[.06,.3,0],[-.04,.58,0],[0,.86,0]],.06,bark),...stalk([[.06,.3,0],[.28,.46,0],[.33,.62,.02]],.03,bark),ball(.07,[2.4,1.1,1.4],.33,.68,.02,1.6),...stalk([[-.04,.58,0],[-.26,.66,0]],.025,bark),ball(.06,[1.9,2.2,1.4],-.28,.69,0,1.5)]}},
/* autumn: a bushy head of many small shaggy purple daisies */
michaelmas(){const bloom=(x,y,z,s)=>place([...ring(13,()=>petal(.13,.035,0x9038d8,{lift:.02,nu:3}).translate(.035,0,0)),ball(.045,0xffc020,0,.015,0,.7)],x,y,z,.7,s,x*2);
return{hy:.42,face:1,head:[[0,.45,0,1.1],[-.24,.33,.03,1],[.23,.36,.04,1],[-.13,.2,.13,.9],[.15,.19,.14,.95],[.02,.3,-.14,.9]].flatMap(([x,y,z,s])=>[...stalk([[0,0,0],[x*.7,y*.6,z*.7],[x,y,z]],.011,GRN),...bloom(x,y,z,s)]),
stem:[...stem(.45,.035),...[[.08,0],[.18,2.2],[.28,4.3],[.36,1.1]].map(([y,a])=>leaf(.26,.05,DARK,0,y,0,a,.6))]}},
/* autumn: three bare pink goblets on white tubes, with no leaves at all */
saffron(){const cup=(x,y,z,s,lz)=>place(ring(6,i=>petal(.26,.11,(u)=>mix(0xfff0f8,0xe868b8,u*1.3),{shape:'round',cup:.5,nu:5}).rotateZ(i%2?1.05:1.25).translate(.025,0,0)).concat(ball(.035,0xf89010,0,.13,0,1.8)).map(g=>g.rotateZ(lz)),x,y,z,0,s);
return{hy:.04,face:1,head:[[-.19,.2,.03,1,.3],[.04,.36,-.03,1.1,-.02],[.2,.17,.09,.9,-.34]].flatMap(([x,y,z,s,l])=>[...stalk([[x*.2,-.04,z*.2],[x,y,z]],.022,0xf4ecf0),...cup(x,y,z,s,l)]),stem:[ball(.06,[1.6,1.2,1],0,0,0,.5)]}},
/* autumn: a springy mound of upright sprigs beaded in purple-red */
heather(){const head=[];for(let i=0;i<19;i++){const a=i*2.4,r=.33*Math.sqrt((i+.3)/19),x=Math.cos(a)*r,z=Math.sin(a)*r*.8,h=.46-r*.5+(i%3)*.05;head.push(...stalk([[x*.35,-.08,z*.35],[x,h,z]],.01,0x5a4a30));
for(let j=0;j<6;j++){const t=1-j*.11,b=j*2.2+i;head.push(ball(.032-(j?0:.008),j%3===2?0xe890d0:i%2?0xa82888:0xc040a0,x*(.35+.65*t)+Math.cos(b)*.028,-.08+(h+.08)*t,z*(.35+.65*t)+Math.sin(b)*.028))}}
return{hy:.12,face:1,head,stem:[...ring(9,()=>leaf(.3,.05,DARK,0,.05,0,0,.35,{tooth:.03})),ball(.14,DARK,0,.04,0,.7,1)]}},
/* autumn: papery orange lanterns hung under an arching stem */
lantern(){const lamp=(x,y,z,s)=>{const g=new T.SphereGeometry(.13,10,7),p=g.attributes.position,c=[],C=new T.Color();for(let i=0;i<p.count;i++){const u=p.getY(i)/.13,a=Math.atan2(p.getZ(i),p.getX(i)),rib=Math.abs(Math.cos(a*5)),k=(1+.18*rib)*(u<0?1+u*.45*-u:1);p.setXYZ(i,p.getX(i)*k,p.getY(i)*1.15-(u<-.8?.04:0),p.getZ(i)*k);C.set(rib>.6?0xe84000:0xff8a10);c.push(C.r,C.g,C.b)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return place([g.translate(0,-.17,0),...stalk([[0,0,0],[0,-.03,0]],.012,0x6a7a30)],x,y,z,0,s)};
return{hy:.6,face:1,head:[...stalk([[0,0,0],[0,.17,0],[.16,.27,0],[.32,.23,0]],.02,0x6a7a30),...stalk([[0,.08,0],[-.17,.2,.02],[-.3,.14,.02]],.017,0x6a7a30),...lamp(.32,.23,0,1.15),...lamp(-.3,.14,.02,1),...lamp(.09,.22,.07,.8)],
stem:[...stem(.6,.03),...[[.14,.3],[.28,3.2],[.44,1.7]].map(([y,a])=>leaf(.28,.17,PALE,0,y,0,a,.35,{shape:'heart'}))]}},
/* autumn: a flat white star freckled all over in purple, with a tall fountain of a centre */
toadlily(){const head=[...ring(6,i=>petal(.3,.13,(u)=>u<.2?0xffd840:0xf4ecfc,{shape:'point',lift:.07,curl:.02}).translate(.03,i%2*.012,0))];
for(let i=0;i<30;i++){const a=(i%6)/6*Math.PI*2+((i*.37)%1-.5)*.22,r=.09+(i%5)*.043;head.push(ball(.02,i%4?0x78108a:0xb02890,Math.cos(a)*r,.028+r*r*.6,-Math.sin(a)*r,.5))}
head.push(...stalk([[0,0,0],[0,.2,0]],.018,0xe0b8f0),...[0,1,2].flatMap(i=>{const a=i*2.094,x=Math.cos(a)*.11,z=Math.sin(a)*.11;return[...stalk([[0,.18,0],[x,.27,z],[x*1.4,.22,z*1.4]],.01,0xd090e0),ball(.025,0x78108a,x*1.4,.22,z*1.4)]}));
return{hy:.58,tilt:.65,face:1,head,stem:[...stalk([[0,0,0],[-.05,.3,0],[0,.58,0]],.026,LEAF),...[[.14,.2],[.24,3.3],[.34,.5],[.44,3]].map(([y,a])=>leaf(.27,.11,LEAF,-.03,y,0,a,.25))]}},
/* autumn: a pale floating orchid with wings and two long trailing tails, and no leaves */
ghost(){const c=(u)=>mix(0xa8ffd0,0xfaffff,u*1.6),w=(az,up,len,wid)=>petal(len,wid,c,{shape:'point',cup:.2,curl:.03}).rotateX(Math.PI/2).rotateZ(up).translate(0,0,az);
const tail=(sg)=>{const pts=[[sg*.04,-.08,.04],[sg*.17,-.16,.07],[sg*.2,-.31,.08],[sg*.11,-.43,.08],[sg*.16,-.52,.08]];return stalk(pts,.022,0xd8ffe8)};
return{hy:.74,face:1,head:[w(0,1.57,.3,.13),w(0,.35,.34,.1),w(0,2.79,.34,.1),w(0,-.5,.22,.09),w(0,3.64,.22,.09),petal(.18,.26,c,{shape:'broad',cup:.3}).rotateX(Math.PI/2).rotateZ(-Math.PI/2).translate(0,0,.05),...tail(1),...tail(-1),ball(.045,0xf8ffc0,0,0,.07,1,1)],
stem:[...stalk([[0,0,0],[.09,.3,-.04],[-.06,.55,-.05],[0,.74,-.02]],.013,[1.8,2,2]),...ring(5,()=>merge(stalk([[0,.03,0],[.14,.06,0],[.27,.01,0]],.014,[2.4,2.2,2.2])))]}},
/* autumn: tall velvety spires set with wide pale-pink cups: five veined, notched petals round a column of pollen */
mallow(){const vein=(u,v)=>u<.24?0x8a1456:Math.abs(v)<.08&&u<.8?0xc23c80:Math.abs(Math.abs(v)-.45)<.09&&u<.62?0xd0508e:mix(0xe8609e,0xffd0e6,(u-.24)*1.35);
const bloom=(x,y,z,s,turn=0)=>place([...ring(5,i=>petal(.23,.2,vein,{shape:'heart',cup:.34,lift:.075,curl:-.012,frill:.006,nu:8}).translate(.018,i%2*.012,0),turn),
...ring(5,()=>petal(.1,.05,0x6a8a4a,{shape:'point',lift:.01,nu:3}).translate(.01,-.03,0),turn+.5),
...stalk([[0,0,0],[.008,.075,0],[0,.14,0]],.016,0xfbe4f2),...ring(7,i=>ball(.016,i%2?0xfff4c8:0xf8e0a0,.03,.06+i%3*.022,0)),...ring(5,()=>ball(.012,0x9a2466,.03,.155,0),.3),...stalk([[0,.13,0],[.028,.155,0]],.005,0xfbe4f2)],x,y,z,0,s);
const bud=(x,y,z,s)=>[ball(.04*s,0xd05890,x,y+.012,z,1.45),...ring(5,()=>petal(.075*s,.045*s,0x7a9450,{shape:'point',cup:.6,nu:3}).rotateZ(1.2).translate(.024*s,-.035*s,0)).map(g=>g.translate(x,y,z))];
const spire=(x,h,z)=>stalk([[0,0,0],[x*.6,h*.55,z*.6],[x,h,z]],.022,LEAF);
return{hy:.62,tilt:.72,face:1,head:[...bloom(0,.15,.05,1.22,.1),...bloom(-.27,-.05,.04,.98,.45),...bloom(.26,.0,.02,1.04,.8),...bud(-.11,.31,-.04,1.15),...bud(.13,.28,-.04,.95),...bud(.05,.38,-.06,.75)],
stem:[...spire(0,.74,0),...spire(-.23,.57,.04),...spire(.22,.6,.02),...[[.08,.3],[.2,2.5],[.3,4.4],[.42,1.2],[.5,3.5]].flatMap(([y,a],i)=>[leaf(.29-i*.018,.22-i*.014,i%2?[1.05,1.02,1.15]:[1.3,1.26,1.3],0,y,0,a,.32,{shape:'heart',tooth:.028,nu:7,frill:.012}),
 ...stalk([[0,y,0],[Math.cos(a)*.2,y+.075,-Math.sin(a)*.2]],.007,[1.7,1.6,1.6])])]}},
/* summer: a sheaf of thin grey stalks, each topped with a stacked spike of violet-blue */
lavender(){const head=[];[[-.24,.5,.02],[-.11,.66,-.06],[.02,.76,.02],[.13,.62,.06],[.25,.52,-.02],[0,.54,.12]].forEach(([x,y,z],k)=>{head.push(...stalk([[x*.15,-.1,z*.15],[x,y,z]],.009,0x8aa078));
for(let j=0;j<6;j++){const t=1-j*.07,px=x*(.15+.85*t),py=-.1+(y+.1)*t,pz=z*(.15+.85*t);for(let i=0;i<3;i++){const a=i*2.1+j+k;head.push(ball(.028,j===0?0xb8a8ff:(i+j)%2?0x6a58d8:0x8a70f0,px+Math.cos(a)*.028,py,pz+Math.sin(a)*.028,1.35))}}});
return{hy:.34,face:1,head,stem:[...stem(.24,.03,SILVER),...[...Array(12)].map((_,i)=>leaf(.3,.035,SILVER,0,.02+(i%3)*.07,0,i*2.4,.75,{shape:'strap'}))]}},
/* summer: taller than a gopher, a huge gold wheel round a brown seed disc */
sunflower(){const R1=(n,len,w,lift,y,col,off)=>ring(n,()=>petal(len,w,col,{shape:'point',lift,cup:.2,nu:4}).translate(.2,y,0),off);
const head=[...R1(16,.32,.14,.03,0,(u)=>mix(0xf8a000,0xffd818,u),0),...R1(16,.25,.12,.09,.015,0xffe838,.5),paint(new T.CylinderGeometry(.22,.24,.08,18),0x4a2408).translate(0,.035,0)];
for(let i=0;i<34;i++){const a=i*2.4,r=.205*Math.sqrt((i+.5)/34);head.push(ball(.024,r>.15?0xb86818:i%2?0x7a4010:0x32180a,Math.cos(a)*r,.085,Math.sin(a)*r))}
return{hy:1.5,tilt:1.15,face:1,head,stem:[...stem(1.5,.06),...[[.24,0],[.46,3.1],[.7,.4],[.94,2.8],[1.14,.1]].map(([y,a])=>leaf(.46-y*.1,.3-y*.07,LEAF,0,y,0,a,.2,{shape:'heart',curl:-.14}))]}}
,
/* seaweeds: a clump of banded fans, a little stand of green parasols, and feathery pink tufts */
padina(){/* each fan is one curved sheet, ruffled and striped, its pale rim rolled over, leaning back to show its face */
const fan=(x,z,s,yaw,lean,ph)=>{const nr=24,na=34,pos=[],col=[],idx=[],C=new T.Color(),R0=.5;
for(let i=0;i<=nr;i++){const u=i/nr;for(let j=0;j<=na;j++){const v=j/na,a=Math.PI*(.11+.78*v),edge=1+.045*Math.sin(v*19+ph)+.025*Math.sin(v*43+ph*2),r=u*R0*edge,
 roll=Math.max(0,u-.88)*1.6,zz=.11*(1-Math.sin(Math.PI*v))*u-.055*u*u+Math.sin(v*16+ph)*.022*u+roll*roll*1.6;
 pos.push(Math.cos(a)*r,Math.sin(a)*r-roll*.12,zz);
 const band=Math.floor(u*9.5+Math.sin(v*11+ph)*.18),base=u>.93?0xfffaf0:u<.12?0x6a4a20:[0xb8863c,0xf4dea4,0x9a6e2c,0xe8c878][((band%4)+4)%4];
 C.set(base);if(u<.93&&u>.12&&Math.floor(v*na)%3===0)C.multiplyScalar(.86);col.push(C.r,C.g,C.b)}}
for(let i=0;i<nr;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;idx.push(a,b,a+1,a+1,b,b+1)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
return g.rotateX(-lean).rotateY(yaw).scale(s,s,s).translate(x,.02,z)};
return{hy:.06,face:1,head:[fan(-.04,-.17,1.3,.05,.3,0),fan(-.31,.04,.95,.5,.5,2),fan(.31,.02,1.04,-.45,.48,4),fan(.04,.2,.78,.08,.72,1)],stem:[...stem(.08,.055,PALE),ball(.11,[1.3,1,.7],0,.01,0,.5,1)]}},
wineglass(){const head=[];/* each cup is a fluted parasol of many fused spokes on a thread of a stalk, tipped to show its face */
const cup=(s)=>{const n=44,rows=[[.012,-.075,0x3a9a78],[.04,-.05,0x4ab48a],[.1,-.012,0x6cd4a8],[.165,.018,0x8ae8bc],[.182,.026,0xe4fff0]],pos=[],col=[],idx=[],C=new T.Color();
rows.forEach(([r,y,c],i)=>{for(let j=0;j<n;j++){const a=j/n*Math.PI*2,rib=j%2,q=r*(i===4&&rib?1.07:1);pos.push(Math.cos(a)*q*s,(y+(rib?.011:-.004)*(i/4))*s,Math.sin(a)*q*s);C.set(c);if(rib&&i<4)C.multiplyScalar(.78);col.push(C.r,C.g,C.b)}});
for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;idx.push(a,a+n,b,b,a+n,b+n)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g};
[[0,.66,0,1.2,0,.55],[-.27,.47,.08,1,.32,.6],[.27,.54,.03,1.08,-.3,.5],[.1,.33,.22,.88,-.18,.75],[-.13,.27,-.06,.72,.4,.6]].forEach(([x,y,z,s,rz,rx])=>{head.push(...stalk([[x*.15,0,z*.15],[x*.6,y*.55,z*.7],[x,y-.05*s,z]],.016,0xc8eccc));
head.push(...[cup(s),...ring(8,()=>ball(.011*s,0x2a7a5c,.045*s,.0,0)),ball(.03*s,0x2a8a68,0,-.022*s,0,.7)].map(g=>g.rotateX(rx).rotateZ(rz).translate(x,y,z)))});
return{hy:.05,head,stem:[...stem(.05,.06,PALE),ball(.1,[1.1,1.1,1.1],0,0,0,.45,1)]}},
harpoon(){const head=[];/* soft plumes made of fine threads, and the bare barbed runners it is named for */
const thread=(px,py,pz,dx,dy,dz,len,c)=>{const g=petal(len,.026,(u)=>mix(c,0xffc4da,u),{shape:'point',nu:3});g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(1,0,0),new T.Vector3(dx,dy,dz).normalize())));return g.translate(px,py,pz)};
[[0,.9,0],[-.33,.66,.08],[.35,.72,-.04],[.14,.5,.27],[-.17,.54,-.2]].forEach(([x,y,z],n)=>{head.push(...stalk([[0,0,0],[x*.4,y*.55,z*.4],[x,y,z]],.018,0xa81e54));
for(let i=1;i<=13;i++){const t=.12+i/13*.88,k=t<.55?t/.55:1,px=x*(.4*k+.6*t*t),py=y*t,pz=z*(.4*k+.6*t*t),len=.19*(1.08-t)+.055;
 for(let j=0;j<6;j++){const a=j*1.047+i*.7+n;head.push(thread(px,py,pz,Math.cos(a),.55,Math.sin(a),len,(i+j)%3?0xf0407e:0xd42a68))}}
 head.push(ball(.03,0xffc4da,x,y+.01,z))});
for(const s of[-1,1]){head.push(...stalk([[0,.08,0],[s*.26,.24,.08],[s*.45,.22,.1]],.012,0xc83a6c));for(const [t,u] of [[.3,.23],[.37,.232],[.45,.22]])head.push(...stalk([[s*t,u,.1],[s*(t-.05),u-.06,.11]],.008,0xd85a86))}
return{hy:.05,head,stem:[...stem(.05,.06,DARK),ball(.09,DARK,0,0,0,.5,1)]}}
};
function ring3(f,len,wid,c,y){return[0,2.1,4.2].flatMap(a=>[-.5,0,.5].map(d=>f(len-Math.abs(d)*.1,wid*.6,c,0,y,0,a+d,.35,{tooth:.04})))}

function buildFlora(s){const f=FLORA[s.id]();s.hg=merge(f.head);s.sg=merge(f.stem);s.hy=f.hy;s.tilt=f.tilt||0;s.face=!!f.face;
s.pm=(f.shiny||f.crystal?Ph:L)(0xffffff,{vertexColors:true,side:T.DoubleSide});
if(f.shiny){s.pm.shininess=60;s.pm.specular.setHex(0x886a20)}if(f.crystal){s.pm.shininess=120;s.pm.specular.setHex(0xffffff);s.pm.flatShading=true}
s.pm.emissive.setHex(s.col).multiplyScalar(.08)}

/* Icons are pictures of the real models, so the journal always matches what grows outside.
   An unfound flower shows the same outline filled flat. */
const iconCache={};
/* a portrait of any model on a clear ground, framed to fit */
function portrait3d(g,light=1){const N=256,sc=new T.Scene();sc.add(g);
sc.add(new T.HemisphereLight(0xfff4e0,0x8a8468,.95*light));const d=new T.DirectionalLight(0xffe8c8,.55*light);d.position.set(-2,3,4);sc.add(d);
sc.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(g),c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3()),h=Math.max(sz.x,sz.y)*.54;
const cm=new T.OrthographicCamera(-h,h,h,-h,.1,40);cm.position.set(c.x,c.y,bb.max.z+8);
/* opaque things marked half-opaque only ask for a thin ink line (see look.js): in a portrait they are solid */
const thin=new Set();g.traverse(o=>{const q=o.material;if(q&&!q.transparent&&q.opacity<1){thin.add(q);q.userData.thin=q.opacity;q.opacity=1}});
const rt=new T.WebGLRenderTarget(N,N),px=new Uint8Array(N*N*4),a=R.getClearAlpha();
R.setClearAlpha(0);R.setRenderTarget(rt);R.clear();R.render(sc,cm);R.readRenderTargetPixels(rt,0,0,N,N,px);R.setRenderTarget(null);R.setClearAlpha(a);rt.dispose();thin.forEach(q=>q.opacity=q.userData.thin);
/* see-through parts come out already dimmed by their thinness: undo that, or they are dimmed twice */
for(let i=0;i<px.length;i+=4){const q=px[i+3];if(q>0&&q<255)for(let k=0;k<3;k++)px[i+k]=Math.min(255,px[i+k]*255/q)}
const cv=document.createElement('canvas');cv.width=cv.height=N;const x=cv.getContext('2d'),im=x.createImageData(N,N);for(let y=0;y<N;y++)im.data.set(px.subarray((N-1-y)*N*4,(N-y)*N*4),y*N*4);x.putImageData(im,0,0);return cv}
/* paste a portrait into a journal picture, inked round the edge; sil fills it flat, glow puts a halo behind */
function inked(cv,art,sil,glow){const g=cv.getContext('2d'),W=cv.width,m=W*.05,z=W-m*2;g.clearRect(0,0,W,W);
const flat=c=>{const t=document.createElement('canvas');t.width=t.height=art.width;const x=t.getContext('2d');x.drawImage(art,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,t.width,t.height);return t};
if(!sil&&glow!==undefined){const r=g.createRadialGradient(W/2,W*.45,W*.05,W/2,W*.45,W*.48);r.addColorStop(0,hex(glow)+'99');r.addColorStop(1,hex(glow)+'00');g.fillStyle=r;g.fillRect(0,0,W,W)}
const ink=flat(sil?'#5a4434':'#2a1810'),o=Math.max(1,W/70);for(let i=0;i<8;i++){const a=i*Math.PI/4;g.drawImage(ink,m+Math.cos(a)*o,m+Math.sin(a)*o,z,z)}
/* the ink is only an edge: rubbed out from under the picture, so glass and nets do not turn dark */
if(!sil){g.globalCompositeOperation='destination-out';g.drawImage(art,m,m,z,z);g.globalCompositeOperation='destination-over';g.globalAlpha=.25;g.drawImage(ink,m,m,z,z);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
g.drawImage(sil?ink:art,m,m,z,z)}
/* anything else with a model: make() builds it, turned as it should be seen, the first time only. Broad plain
   things take a softer light than petals, so their colour and shape are not washed out. */
function drawModel(cv,key,make,sil,light=.84){inked(cv,iconCache[key]||(iconCache[key]=portrait3d(make(),light)),sil)}
function iconArt(s){if(iconCache[s.id])return iconCache[s.id];const g=new T.Group(),hd=new T.Group();
g.add(M(s.sg,L(0x4e7f3c,{vertexColors:true,side:T.DoubleSide})));hd.add(M(s.hg,s.pm));hd.position.y=s.hy;hd.rotation.x=s.tilt;g.add(hd);
g.rotation.x=s.iconTilt===undefined?.42:s.iconTilt;const was=s.pm.emissive.getHex();s.pm.emissive.setHex(s.col).multiplyScalar(.12);
const cv=portrait3d(g);s.pm.emissive.setHex(was);return iconCache[s.id]=cv}
function drawIcon(cv,s,sil){inked(cv,iconArt(s),sil,s.glow?s.col:undefined)}
