/* ===== autumn: apples, squirrels, Sue, pigeons, blackberries, crumble, pumpkins ===== */
const fallen=(x,z,n,r,col)=>{for(let i=0;i<n;i++){const a=rnd()*6.3,d=Math.sqrt(rnd())*r;prop(autG,Sph(.07,8,6),Ph(col,{shininess:60}),x+Math.cos(a)*d,.08,z+Math.sin(a)*d)}};
const tell=t=>narrate(t);
/* fruit for the kitchen: what Gus is carrying, plus what is in the freezer */
const larder=()=>q4().freezer||(q4().freezer={apples:0,berries:0});
const stock=()=>({apples:(q4().picked||0)+larder().apples,berries:(q4().berries||0)+larder().berries});
/* nothing mentions crumble until both fruits have been in your paws at once */
const crumbly=()=>!!q4().crumbleKnown;
perFrame.push(()=>{const q=q4();if(mode!=='play'||q.crumbleKnown)return;const{apples:a,berries:b}=stock();if(!(a&&b||q.crumble||q.crumbles))return;q.crumbleKnown=1;save();if(a&&b&&!q.crumble){sfx.magic();hint('Apples and blackberries together... that sounds like a crumble!',5)}});
/* use the frozen fruit first, then what is in the satchel */
const useFruit=(kind,carried,n)=>{const f=larder(),k=Math.min(n,f[kind]);f[kind]-=k;q4()[carried]=(q4()[carried]||0)-(n-k)};

const winter=()=>season==='winter';
/* a little word that floats over someone's head */
const word=(txt,col)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:ctex(128,64,g=>{g.font='40px "Lilita One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.lineJoin='round';g.strokeStyle='#3a241a';g.strokeText(txt,64,34);g.fillStyle=col;g.fillText(txt,64,34)}),transparent:true,depthWrite:false}));sp.scale.set(1.1,.55,1);return sp};
/* shared 2D drawing for the games */
const auDisc=(c,x,y,r,fill,line=6)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill();if(line){c.lineWidth=line;c.strokeStyle='#3a241a';c.stroke()}};
const label=(c,t,x,y,size=32)=>{c.font=`${size}px "Lilita One",sans-serif`;c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#3a241a';c.strokeText(t,x,y);c.fillStyle='#fbefd6';c.fillText(t,x,y)};

/* a picture of a real model for the games on the panel: made once, edged in ink, and its shapes let go of at once */
const snaps={};
function snap(key,make,light=.9){if(snaps[key])return snaps[key];const g=new T.Group();g.add(make());const cv=document.createElement('canvas');cv.width=cv.height=600;inked(cv,portrait3d(g,light,560),false);g.traverse(o=>{if(o.geometry)o.geometry.dispose()});return snaps[key]=cv}
/* draw one centred on (x,y), w wide */
const put_=(c,cv,x,y,w)=>c.drawImage(cv,x-w/2,y-w/2,w,w);
const bit_=(g,geo,mat,x=0,y=0,z=0)=>prop(g,geo,mat,x,y,z);
const tilted=(o,rx,ry=0)=>{const g=new T.Group(),h=new T.Group();h.add(o);h.rotation.y=ry;g.add(h);g.rotation.x=rx;return g};
/* one blackberry: a tight knot of glossy beads with a green cap */
function berryModel(){const g=new T.Group(),skin=Ph(0x3c1a4e,{shininess:110,specular:0x8878aa}),red=Ph(0x561e52,{shininess:110,specular:0x8878aa}),bead=Sph(.1,12,10);
for(let i=0;i<34;i++){const y=1-2*(i+.5)/34,q=Math.sqrt(1-y*y),a=i*2.39996;bit_(g,bead,i%6?skin:red,Math.cos(a)*q*.22,y*.28,Math.sin(a)*q*.22)}
const leaf=L(0x5c8a3a);for(let i=0;i<5;i++){const l=bit_(g,Sph(.09,8,6),leaf,Math.cos(i*1.26)*.13,.3,Math.sin(i*1.26)*.13);l.scale.set(1.5,.25,.6);l.rotation.y=-i*1.26}
bit_(g,new T.CylinderGeometry(.025,.03,.17,6),L(0x6a7a30),0,.38,0);return tilted(g,.35)}
const redApple=()=>{const g=new T.Group();bit_(g,appleGeo(),VC({shininess:80}));bit_(g,new T.CylinderGeometry(.018,.024,.17,6),L(0x6a4428),0,.36,0).rotation.z=-.3;bit_(g,Sph(.09,10,8),L(0x6c9a44),.12,.37,0).scale.set(1.5,.25,.8);return tilted(g,.3)};
/* a slice of peeled apple with its red skin along the back */
const appleSlice=()=>{const g=new T.Group(),wedge=(r,d,c)=>{const sh=new T.Shape();sh.absarc(0,0,r,.25,Math.PI-.25,false);sh.absarc(0,r*.55,r*.55,Math.PI-.5,.5,true);return new T.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:24}).translate(0,-r*.7,-d/2)};
bit_(g,wedge(.5,.2),L(0xf6e6ae));bit_(g,new T.TorusGeometry(.5,.045,8,32,Math.PI-.5).rotateZ(.25),Ph(0xc8342c,{shininess:70}),0,-.35,0).scale.z=2.4;
return tilted(g,.25,.15)};

/* while the barrel is in play, anyone who trails about keeps out of the picture */
let bobbing=false;
/* --- apple bobbing: dunk when an apple is underneath; some are wasby (Erika's word: there is a wasp in) --- */
{const P={x:-24,z:13},g=new T.Group();
/* bulging staves, two iron hoops and a rolled rim */
const seam=a=>Math.pow(Math.abs(Math.sin(a*8)),.25),stave=(c,a)=>shade(c,(.7+.3*seam(a))*(Math.floor(a*8/Math.PI)%2?.9:1.05)),wood=0x9a6c44;
prop(g,turnedGeo([[.001,.03,wood],[.7,0,wood],[.82,.22,wood],[.87,.46,wood],[.85,.68,wood],[.8,.92,wood],[.76,.92,0x6a4830],[.79,.74,0x6a4830]],{seg:96,col:stave}),VC(),0,0,0);
const iron=Ph(0x55463a,{shininess:50});for(const[y,r]of[[.14,.8],[.28,.845],[.72,.855],[.86,.825]])prop(g,new T.TorusGeometry(r,.028,5,40).rotateX(Math.PI/2),iron,0,y,0);
prop(g,new T.CircleGeometry(.79,32).rotateX(-Math.PI/2),Ph(0x6aa0c0,{shininess:120}),0,.79,0);
for(const r of[.3,.62])prop(g,new T.TorusGeometry(r,.008,3,32,2.4).rotateX(Math.PI/2),B(0xcfeaf6),0,.795,0).rotation.y=r*7;
const stalkM=L(0x6a4428),leafM=L(0x6c9a44),fruit=[appleGeo(),appleGeo(true)];
const ap=[0,1,2,3,4].map(i=>{const a=new T.Group();prop(a,fruit[i%2?0:1],VC(),0,0,0).scale.setScalar(.47);prop(a,new T.CylinderGeometry(.012,.014,.11,5),stalkM,0,.17,0).rotation.z=-.3;
prop(a,Sph(.05,8,6),leafM,.07,.18,0).scale.set(1.5,.3,.8);a.position.y=.83;a.rotation.set(Math.sin(i*2)*.3,i*1.7,Math.cos(i*3)*.3);g.add(a);return a});
g.scale.setScalar(1.2);solid(g,P.x,P.z,1.2,autG);weld(g,ap);
/* A wasp, nothing like the bee: smooth and glossy, a pinched waist, a pointed tail in hard yellow and black
   bands, narrow swept wings and long dangling legs. Faces +z. */
function mkWasp(){const g=new T.Group(),Y=0xf8c418,K=0x231a14,gloss=c=>Ph(c,{shininess:90,specular:0x99896a}),black=gloss(K),yellow=gloss(Y);
const band=[[.001,0,K],[.035,.02,K],[.08,.05,K],[.08,.05,Y],[.112,.11,Y],[.112,.11,K],[.114,.145,K],[.114,.145,Y],[.1,.205,Y],[.1,.205,K],[.088,.235,K],[.088,.235,Y],[.058,.29,Y],[.058,.29,K],[.001,.37,K]];
const tail=prop(g,turnedGeo(band,{seg:24}),VC({shininess:90,specular:0x99896a}),0,0,-.075);tail.rotation.x=-1.9;
prop(g,new T.CylinderGeometry(.014,.014,.09,6).rotateX(Math.PI/2),black,0,0,-.045);
prop(g,Sph(.075,14,10),black,0,.012,.045).scale.set(.95,.9,1.15);
for(const s of[-1,1])prop(g,Sph(.022,8,6),yellow,s*.04,.068,.03).scale.set(1,.5,1.6);
prop(g,Sph(.07,14,10),yellow,0,.018,.165).scale.set(1.1,1,.82);prop(g,Sph(.05,10,8),black,0,.062,.155).scale.set(.9,.6,.8);
for(const s of[-1,1]){prop(g,Sph(.036,10,8),black,s*.056,.028,.19).scale.set(.75,1.35,.9);
prop(g,tubeGeo([[s*.022,.07,.205],[s*.07,.17,.25],[s*.12,.15,.34]],.009,8),black,0,0,0);
for(const[z,kz]of[[.09,.1],[.045,-.01],[0,-.14]])prop(g,tubeGeo([[s*.035,-.03,z],[s*.125,-.055,z+kz*.6],[s*.14,-.17,z+kz]],.01,8),yellow,0,0,0)}
const shape=new T.Shape();shape.moveTo(0,0);shape.bezierCurveTo(.07,.045,.24,.085,.33,.05);shape.bezierCurveTo(.36,.01,.2,-.04,0,0);
const wingG=new T.ShapeGeometry(shape,10).rotateX(Math.PI/2),wingM=B(0xd8ecf6,{transparent:true,opacity:.6,side:T.DoubleSide,depthWrite:false});
const wings=[-1,1].map(s=>{const w=new T.Group();w.position.set(s*.035,.085,.05);const m=prop(w,wingG,wingM,0,0,0);m.scale.x=s;m.rotation.y=s*.8;g.add(w);return w});
wings.forEach((w,i)=>w.name='wing'+i);weld(g,wings);g.scale.setScalar(1.15);g.visible=false;scene.add(g);
return waspFlap(g)}
const waspFlap=g=>{const a=g.getObjectByName('wing0'),b=g.getObjectByName('wing1');return{g,flap(){const k=.35+Math.sin(now*70)*.45;a.rotation.z=-k;b.rotation.z=k}}};
const waspCopy=w=>{const g=w.g.clone();scene.add(g);return waspFlap(g)};
/* the game is played at the barrel itself: whoever you are leans in from the far side and the apples go round */
/* the barrel as anything meeting it sees it: its wall lies between WALL and OUT from the middle, up to RIM.
   Apples ride a ring well inside the wall, and whoever dunks is lifted just enough to clear it. */
const WALL=.88,OUT=1.1,RIM=1.14,APPLE=.24,RING=.62,AY=.83,holeM=B(0x2a160a),rotM=L(0x7a4a20);
/* the wasps and the holes are only made once somebody plays, and their shapes are let go of afterwards: phones
   have little graphics memory to spare. The three wasps share one set of shapes. */
let wasps=null,holes=null,box=null;
const dress=()=>{if(wasps)return;const W=mkWasp();wasps=[W,waspCopy(W),waspCopy(W)];const disc=new T.CircleGeometry(.052,14),rim=new T.TorusGeometry(.056,.016,6,16);
holes=ap.map(a=>{const h=new T.Group();prop(h,disc,holeM,0,0,.004);prop(h,rim,rotM,0,0,0);h.position.set(0,.135,.13);h.rotation.x=-.85;h.visible=false;a.add(h);return h});
box=new T.Mesh(new T.BoxGeometry(.8,1,.6),L(0x8a5e3a));box.receiveShadow=box.castShadow=true;box.visible=false;scene.add(box)};
const undress=()=>[...wasps.map(w=>w.g),...holes,box].forEach(o=>o.traverse(m=>{if(m.geometry)m.geometry.dispose()}));
const at3=(x,y,z)=>{const q=rvA(P.x,P.z,x,z);return new T.Vector3(q.x,y,q.z)},view={p:at3(0,4.7,4.4),l:at3(0,1.55,-.7)},wide={p:at3(0,5,5.2),l:at3(0,2.15,-.9)};/* sideways, the caption needs the top, so the barrel sits lower */
let game=null;
const bzz=()=>{if(!AC)return;const o=osc('sawtooth',190,at(0)),g=gn(.0001,at(0)),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;
for(let i=1;i<=10;i++)o.frequency.linearRampToValueAtTime(i%2?232:184,at(i*.06));g.gain.linearRampToValueAtTime(.07,at(.05));g.gain.linearRampToValueAtTime(.05,at(.45));g.gain.linearRampToValueAtTime(.0001,at(.65));o.connect(lp);lp.connect(g);g.connect(sfxBus);o.start(at(0));o.stop(at(.7))};
/* where the mouth is on each of them, and so how far to lean and how far back to stand to reach the water */
const reachOf=()=>{const kid=HERO!==GUS,h=kid?1.46:1.18,d=kid?.4:.62,lean=kid?.8:.6;return{h,d,lean,back:RING+h*Math.sin(lean)+d*Math.cos(lean)+.1,step:Math.max(0,RIM+APPLE+.02-(h-.17))}};
/* every point of the body, as it stands upright, so that a lean can be checked against the wall */
const bodyOf=()=>{const out=[],v=new T.Vector3(),inv=new T.Matrix4();HERO.b.rotation.x=0;HERO.g.updateMatrixWorld(true);inv.copy(HERO.b.matrixWorld).invert();
HERO.b.traverseVisible(m=>{if(!m.isMesh)return;const q=m.geometry.attributes.position;for(let i=0;i<q.count;i++){v.fromBufferAttribute(q,i).applyMatrix4(m.matrixWorld).applyMatrix4(inv);out.push(v.x,v.y,v.z)}});return out};
const liftFor=(body,lean,back,step)=>{const c=Math.cos(lean),n=Math.sin(lean);let up=step;for(let i=0;i<body.length;i+=3){const y=body[i+1]*c-body[i+2]*n,z=body[i+1]*n+body[i+2]*c,r=Math.hypot(body[i],back-z);if(r>WALL&&r<OUT&&RIM-y>up)up=RIM-y}return up};
const say_=(m,g=game)=>caption(`${m}\nBites ${'●'.repeat(g.tries)}${'○'.repeat(5-g.tries)}`);
const button=(a,b)=>{MG.al=a;MG.bl=b;$('mgA').textContent=a;$('mgB').textContent=b};
const rest=()=>{ap.forEach(a=>{a.visible=true;a.scale.setScalar(1);a.rotation.set(.1,a.rotation.y,0)});holes.forEach(h=>h.visible=false);wasps.forEach(w=>w.g.visible=false);box.visible=false};
const stop=()=>{if(!game)return;game=null;bobbing=false;camOv=null;caption('');evText.style.whiteSpace='';rest();HERO.b.rotation.x=0;undress();snapCam()};
function quit(){stop();closeMg()}
function bob(){stop();dress();const wasby=[1,0,Math.random()<.5,0,0].map(Boolean).sort(()=>Math.random()-.5);
flowers.forEach(f=>{if(!f.hab&&!f.garden&&f.st!=='held'&&Math.hypot(f.x-P.x,f.z-P.z)<6){f.st='fade';f.t=0}});
bobbing=true;game={body:null,spin:0,got:0,tries:5,dunk:0,bitten:true,held:-1,after:0,over:false,wasby,gone:[]};rest();wasby.forEach((w,i)=>holes[i].visible=w);
openMg({title:'',al:'Dunk!',bl:'Stop',a:()=>game&&game.over?bob():bite(),b:quit});$('mg').hidden=true;$('mgt').textContent='Apple bobbing';camOv=innerWidth>innerHeight?wide:view;snapCam();evText.style.whiteSpace='pre-line';
say_(`Dunk when an apple is by ${HERO===ERI?'you':HERO.name}. A dark hole means wasby!`)}
function bite(){const G0=game;if(!G0||G0.over||G0.dunk>0||G0.after>0||!G0.tries)return;G0.tries--;G0.body=null;G0.dunk=.001;G0.bitten=false;G0.held=-1;say_('Splish...');sfx.jump()}
cv.addEventListener('pointerdown',()=>{if(game&&mode==='mg')bite()});
const angle=i=>game.spin+i*Math.PI*.4;
function resolve(){const G0=game;G0.bitten=true;const i=ap.findIndex((a,i)=>!G0.gone[i]&&Math.abs(Math.atan2(Math.sin(angle(i)+Math.PI/2),Math.cos(angle(i)+Math.PI/2)))<.58);
const q=at3(0,0,-RING);burst(q.x,1,q.z,0xbfe4f6,18,{spd:1.6,up:2.6,life:.6,sz:.8});ripple(q.x,.96,q.z,.8);
if(i<0){say_('Splash! Only water.');sfx.hmph();return}G0.gone[i]=true;G0.held=i;sfx.pop();
if(G0.wasby[i]){say_('Bzzz! A wasby apple!');bzz();sfx.hmph()}else{G0.got++;q4().apples++;say_('Crunch! A good one.');sfx.munch();save()}}
function finish(){const G0=game;G0.over=true;button('Again','Done');if(G0.got>2)sfx.fanfare();
caption(`${G0.got?`${G0.got} good apple${G0.got===1?'':'s'}!`:'Not one! Try again?'}\n${crumbly()?'Crumble apples are different: pick those from the tree in summer.':'Nothing beats an apple straight from the barrel.'}`)}
const mouth=new T.Vector3();
perFrame.push(dt=>{const G0=game;if(!G0){if(autumn())ap.forEach((a,i)=>{const t=now*.5+i*1.26;a.position.set(Math.cos(t)*.52,AY+Math.sin(now*3+i)*.05,Math.sin(t)*.52)});return}
if(mode!=='mg'){stop();return}
G0.spin+=dt*1.26;
if(G0.dunk>0){G0.dunk+=dt*1.5;if(!G0.bitten&&G0.dunk>=.5)resolve();if(G0.dunk>=1){G0.dunk=0;if(G0.held>=0)G0.after=G0.wasby[G0.held]?1.4:.6;else if(!G0.tries)finish()}}
/* lean in */
const R0=reachOf(),k=Math.sin(Math.min(1,G0.dunk)*Math.PI),sting=G0.after>0&&G0.wasby[G0.held];
const q=at3(0,0,-R0.back),base=groundAt(q.x,q.z,0);if(!G0.body)G0.body=bodyOf();
const up=liftFor(G0.body,R0.lean*k,R0.back,R0.step);HERO.g.position.set(q.x,base+up,q.z);HERO.g.rotation.y=CYAW+(sting?Math.sin(now*22)*.16:0);HERO.b.position.y=0;HERO.b.rotation.x=R0.lean*k;
box.visible=R0.step>.02;box.position.set(q.x,base+R0.step/2,q.z);box.scale.y=Math.max(.01,R0.step);box.rotation.y=CYAW;
if(HERO===GUS)GUS.shadow.position.set(q.x,groundAt(q.x,q.z,0)+.05,q.z);
HERO.g.updateMatrixWorld(true);mouth.set(0,R0.h-.17,R0.d+.06);HERO.b.localToWorld(mouth);
/* the apples go round, except the one in your teeth */
ap.forEach((a,i)=>{if(i===G0.held){if(Math.hypot(mouth.x-P.x,mouth.z-P.z)>WALL-APPLE)mouth.y=Math.max(mouth.y,RIM+APPLE);a.position.copy(mouth).sub(g.position).divideScalar(1.2);return}
a.visible=!G0.gone[i];const w=rv(Math.cos(angle(i))*RING/1.2,Math.sin(angle(i))*RING/1.2);a.position.set(w.x,AY+Math.sin(now*3+i)*.04,w.z);a.rotation.set(.1,CYAW,0)});
if(G0.after>0){G0.after-=dt;const a=ap[G0.held];if(!G0.wasby[G0.held])a.scale.setScalar(clamp(G0.after/.6,.01,1));
if(G0.after<=0){a.visible=false;a.scale.setScalar(1);holes[G0.held].visible=false;G0.held=-1;if(!G0.tries)finish()}}
/* wasps crawl out, have a look about and go back in; a bitten one comes after you */
let n=0;G0.wasby.forEach((w,i)=>{if(!w)return;const W=wasps[n++],angry=i===G0.held,out=angry||!G0.gone[i]&&Math.sin(now*2.2+i*2)>-.3;W.g.visible=out;if(!out)return;W.flap();
if(angry){const t=now*9;W.g.position.set(mouth.x+Math.cos(t)*.55,mouth.y+.35+Math.sin(t*1.7)*.2,mouth.z+Math.sin(t)*.55);W.g.rotation.y=-t}
else{ap[i].getWorldPosition(W.g.position);W.g.position.x+=Math.sin(now*5+i)*.08;W.g.position.y+=.45+Math.sin(now*7+i)*.07;W.g.position.z+=Math.cos(now*4+i)*.08;W.g.rotation.y=CYAW+1.25+Math.sin(now*1.7+i)*.6}})});
onSeason.push(()=>{if(game)quit()});
spot({x:P.x,z:P.z+1.2,r:1.9,label:'Bob',on:here('autumn'),act:bob})}

/* --- squirrels bury acorns and grow very round. One has a smart red jacket. --- */
const SQUIRRELS=[];
{const SQ=SQUIRRELS,sqG=new T.Group();scene.add(sqG);
/* one shy, skinny squirrel in spring, two in summer, four plump ones in autumn, none in winter */
const sqOut=()=>({spring:1,summer:2,autumn:4}[season]||0),sqK=(f)=>season==='spring'?-1:season==='summer'?-.5:(f-1.1)/.9;
onSeason.push(()=>SQ.forEach((s,i)=>{s.g.visible=i<sqOut();if(s.c){s.x=OAK.x-2.6;s.z=OAK.z+1;leave(s);s.tx=s.x;s.tz=s.z}s.sq.pose(0,0);s.st='go';s.t=3;s.nut.visible=true;s.b.rotation.set(0,0,0);s.b.position.y=0}));
const mounds=Array.from({length:12},()=>{const m=prop(autG,Sph(.22,10,6),L(0x8a6040),0,0,0);m.scale.y=.3;m.visible=false;return m});let mi=0;
const mk=(x,z,coat,jacket)=>{const sq=mkSquirrel(coat,jacket),{g,b,nut}=sq;
g.scale.setScalar(1.55);shad(g);sqG.add(g);SQ.push({sq,g,b,nut,x,z,tx:x,tz:z,t:rand(0,3),st:'go',c:null,d:0,low:0,jacket})};
/* their home is the big oak; the jacket stays on the camera side (-x), where it can be seen */
/* the stream runs close by the oak, and squirrels keep to the oak's side of it */
const dry=(x,z)=>z>10.75-x*.25+1.2&&streamDist(x,z)>1.4;
const oakSpot=(jacket,near=2.6,far=5.2)=>{for(let n=0;n<20;n++){const a=jacket?rand(1.75,3.9):rand(0,6.3),d=rand(near,far),x=OAK.x+Math.cos(a)*d,z=OAK.z+Math.sin(a)*d;if(dry(x,z))return[x,z]}return[OAK.x-2.6,OAK.z+1]};
/* --- up and down the oak. They use the side that faces the camera, two at a time, each to its own lane.
   'to' the foot of the trunk, a 'leap' on to the bark, 'up', a 'perch' to look about, a 'turn', 'down'
   head first and 'off' again. On the bark, c.y is the height and the paws are on the surface. --- */
const LANES=[Math.PI-.05,Math.PI-.95],LOW=1.05,HIGH=2.7,FOOT=2.25,UP=new T.Vector3(0,1,0),
 v3=()=>new T.Vector3(),P=v3(),N=v3(),F=v3(),S=v3(),Q=v3(),mat=new T.Matrix4(),qa=new T.Quaternion(),qb=new T.Quaternion();
const onBark=(a,y,o=v3())=>{const r=OAK.bark(a,y);return o.set(OAK.x+Math.cos(a)*r,y,OAK.z+Math.sin(a)*r)};
/* place and facing on the trunk: dir is 1 heading up, -1 heading down, and anything between while turning */
function cling(a,y,roll,pos,quat){onBark(a,y,pos);
const slope=(OAK.bark(a,y+.45)-OAK.bark(a,y-.45))/.9;N.set(Math.cos(a),-slope,Math.sin(a)).normalize();
F.copy(UP).addScaledVector(N,-N.y).normalize().applyAxisAngle(N,roll);S.crossVectors(N,F);
/* stand off far enough that no bump in the bark comes through the belly or the paws */
let off=0;for(const s of[-.7,-.35,0,.35,.7])for(const w of[-.3,0,.3]){Q.copy(pos).addScaledVector(F,s).addScaledVector(S,w);const dx=Q.x-OAK.x,dz=Q.z-OAK.z,d=OAK.bark(Math.atan2(dz,dx),Q.y)-Math.hypot(dx,dz);off=Math.max(off,d*(N.x*Math.cos(a)+N.z*Math.sin(a)))}
pos.addScaledVector(N,off+.02);quat.setFromRotationMatrix(mat.makeBasis(S,N,F))}
const startClimb=s=>{const busy=SQ.filter(o=>o.c).map(o=>o.c.lane),free=[0,1].filter(i=>!busy.includes(i));if(!free.length)return false;
const lane=free.length>1?(Math.random()<.5?0:1):free[0],a=LANES[lane];s.c={lane,a,ph:'to',t:0,y:LOW,d:0};s.st='tree';s.tx=OAK.x+Math.cos(a)*FOOT;s.tz=OAK.z+Math.sin(a)*FOOT;return true};
const leave=s=>{s.c=null;s.st='go';s.g.quaternion.identity();s.g.rotation.set(0,Math.atan2(s.x-OAK.x,s.z-OAK.z),0)};
/* one squirrel, one frame on the tree; v is how fast it can climb */
function climb(s,dt,v,i){const c=s.c,g=s.g;c.t+=dt;const next=ph=>{c.ph=ph;c.t=0};
const near=Math.hypot(pl.x-s.x,pl.z-s.z)<(s.jacket?2.6:0);
if(c.ph==='to'){const dx=s.tx-s.x,dz=s.tz-s.z,d=Math.hypot(dx,dz),sp=Math.min(d,v*1.3*dt);if(near){leave(s);return}
if(d>.15&&c.t<8){s.x+=dx/d*sp;s.z+=dz/d*sp;pushOut(s);g.rotation.set(0,Math.atan2(dx,dz),0);g.position.set(s.x,groundAt(s.x,s.z,0),s.z);c.d+=sp;s.sq.pose(1,c.d*7)}
else{s.x=s.tx;s.z=s.tz;g.rotation.set(0,Math.atan2(OAK.x-s.x,OAK.z-s.z),0);c.from=g.quaternion.clone();next('leap')}return}
if(c.ph==='leap'||c.ph==='off'){const down=c.ph==='off',u=Math.min(1,c.t/.34),k=down?1-u:u;
cling(c.a,LOW,down?Math.PI:0,P,qa);const gx=OAK.x+Math.cos(c.a)*FOOT,gz=OAK.z+Math.sin(c.a)*FOOT;
qb.setFromAxisAngle(UP,Math.atan2(Math.cos(c.a),Math.sin(c.a))+(down?0:Math.PI));
g.quaternion.copy(qb).slerp(qa,k);g.position.set(lerp(gx,P.x,k),lerp(0,P.y,k)+Math.sin(Math.PI*u)*.35,lerp(gz,P.z,k));s.x=g.position.x;s.z=g.position.z;s.sq.pose(1,down?1+u*4:u*4);
if(u>=1){if(down){s.x=gx;s.z=gz;leave(s);[s.tx,s.tz]=oakSpot(s.jacket);s.t=6;s.nut.visible=true}else next('up')}return}
s.nut.visible=false;let roll=0,r=1,ph=c.d*7;
if(c.ph==='up'){const step=v*dt;c.y+=step;c.d+=step;ph=c.d*7;if(c.y>=HIGH||near){c.y=Math.min(c.y,HIGH);next('perch')}}
else if(c.ph==='perch'){ph=0;if(c.t>(near?.1:1.6))next('turn')}
else if(c.ph==='turn'){const u=Math.min(1,c.t/.4);roll=u*u*(3-2*u)*Math.PI;ph=u*6.28;if(u>=1)next('down')}
else{roll=Math.PI;const step=v*1.15*dt;c.y-=step;c.d+=step;ph=c.d*7;if(c.y<=LOW){c.y=LOW;next('off')}}
/* it weaves a little as it goes */
const a=c.a+.16*Math.sin((c.y-LOW)*3.6+c.lane*2)*Math.sin(Math.PI*(c.y-LOW)/(HIGH-LOW));
cling(a,c.y,roll,g.position,g.quaternion);s.x=g.position.x;s.z=g.position.z;s.sq.pose(r,ph,clamp(r*2-1,0,1));
/* up top: a look to either side and a flick of the tail */
if(c.ph==='perch')s.g.rotateY(Math.sin(c.t*4)*.18)}
mk(OAK.x-3,OAK.z+.8,'chestnut',true);mk(OAK.x-1.6,OAK.z+3.1,'russet');mk(OAK.x+3.4,OAK.z+.4,'grey');mk(OAK.x+1.5,OAK.z+3.4,'russet');
const acorns=new T.Group();autG.add(acorns);
for(let i=0;i<12;i++){const a=rnd()*6.3,d=2.4+rnd()*3;prop(acorns,Sph(.08,8,6),Ph(0xa87838,{shininess:60}),OAK.x+Math.cos(a)*d,.09,OAK.z+Math.sin(a)*d)}
weld(acorns);
/* each autumn starts them trim again: only the acorns buried this autumn fatten them */
onSeason.push(n=>{if(n!=='autumn')q4().autumnFrom=q4().acorns});
const fat=()=>1.1+.9*clamp((q4().acorns-(q4().autumnFrom||0))/240,0,1);
const fatOf=(s,i)=>autumn()?fat()+(s.jacket?0:(i-2)*.06):1,girth=(s,i)=>sqK(fatOf(s,i));
/* make each squirrel's sitting and running shapes while loading, not the first time it moves */
beforeShow.push(()=>SQ.forEach((s,i)=>{if(i>=sqOut())return;s.sq.set(girth(s,i));s.sq.pose(1,0);s.sq.pose(0,0)}));
perFrame.push(dt=>{const out=sqOut();SQ.forEach((s,i)=>{if(i>=out)return;s.t-=dt;const f=fatOf(s,i);s.sq.set(sqK(f));s.sq.live(now,i*1.7,s.st==='bury');
if(s.st==='tree'){climb(s,dt,2.3/Math.max(1,f),i);return}
const pt=partyTarget(s);
if(pt){if(s.st==='bury'){s.st='go';s.nut.visible=true;s.b.rotation.set(0,0,0);s.b.position.y=0}const dx=pt.x-s.x,dz=pt.z-s.z,moving=pt.d>.3;s.low=clamp(s.low+(moving?dt:-dt)*6,0,1);s.tx=s.x;s.tz=s.z;s.t=1;
if(moving){const mv=Math.min(pt.d,pt.sp/Math.max(1,f*.9)*dt);s.x+=dx/pt.d*mv;s.z+=dz/pt.d*mv;s.d+=mv;s.sq.pose(s.low,s.d*7);s.g.rotation.y=Math.atan2(dx,dz);pushOut(s)}else{s.sq.pose(s.low,s.d*7);s.g.rotation.y=Math.atan2(pl.x-s.x,pl.z-s.z)+(pt.dance?Math.sin(now*3+i)*1.1:0);if(pt.dance)s.b.position.y+=Math.abs(Math.sin(now*8+i*1.3))*.22}
s.g.position.set(s.x,groundAt(s.x,s.z,0),s.z);return}
if(s.st==='bury'){s.low+=(.45-s.low)*Math.min(1,dt*9);s.sq.pose(0,0);s.b.rotation.set(s.low,0,0);s.b.position.y=Math.abs(Math.sin(now*16))*.06;if(Math.random()<dt*6)burst(s.x,.15,s.z,0x8a6040,1,{k:'dirt',spd:1,up:2,life:.4,sz:.6});
if(s.t<=0){const m=mounds[mi++%12];m.position.set(s.x+Math.sin(s.g.rotation.y)*.5,groundAt(s.x,s.z,0),s.z+Math.cos(s.g.rotation.y)*.5);m.visible=true;if(mode==='play'){q4().acorns++;save()}s.st='go';s.t=6;s.low=0;s.nut.visible=true;if(!(Math.random()<.6&&startClimb(s)))[s.tx,s.tz]=oakSpot(s.jacket)}}
else{const dx=s.tx-s.x,dz=s.tz-s.z,d=Math.hypot(dx,dz),near=Math.hypot(pl.x-s.x,pl.z-s.z)<(s.jacket?2.6:1.5);const moving=!near&&d>.2&&s.t>0;
/* down on all fours to get anywhere, up on its haunches when it stops */
s.low=clamp(s.low+(moving?dt:-dt)*6,0,1);
if(near){s.sq.pose(s.low,s.d*7);s.g.rotation.y=Math.atan2(pl.x-s.x,pl.z-s.z);s.t=Math.max(s.t,1)}
else if(moving){const sp=(3.4/(f*f))*dt;s.x+=dx/d*sp;s.z+=dz/d*sp;s.d+=sp;s.sq.pose(s.low,s.d*7);s.b.rotation.z=Math.sin(s.d*3.5)*(f-1)*.16;s.g.rotation.y=Math.atan2(dx,dz);pushOut(s)}
else if(autumn()&&s.t>0){s.sq.pose(s.low,0);s.st='bury';s.t=2.2;s.nut.visible=false}
else{s.sq.pose(s.low,s.d*7);if(s.t<-2){s.t=6;if(!(Math.random()<.75&&startClimb(s)))[s.tx,s.tz]=oakSpot(s.jacket)}}}
if(s.st!=='tree')s.g.position.set(s.x,groundAt(s.x,s.z,0),s.z)})});
const R=SQ[0],talk=spot({x:R.x,z:R.z,r:2,label:'Chat',on:()=>!!sqOut()&&area==='top',act:()=>tell(pickOne(season==='spring'?['"Good day! You have spotted me. Hardly anyone does, this early in the year."','"A long winter. Look how much room there is in my tunic."']:season==='summer'?['"Good day! You are admiring the tunic. Everyone does. It is my parade tunic."','"I am keeping trim for the summer. Mostly."']:['"Good day! You are admiring the tunic. Everyone does. It is my burying tunic."',`"I have buried ${q4().acorns+12} acorns this autumn. I remember where nearly three of them are."`,fat()>1.5?'"I am not fat. I am ready for winter. The buttons disagree."':'"Must eat. Must bury. Mostly eat."']))});
perFrame.push(()=>{talk.x=R.x;talk.z=R.z});
}

/* --- Sue, a much-loved panda with hardly any fur left --- */
let sueModel; /* a mended copy, for her journal picture */
const SUE={};/* what vineyard.js needs once she has somewhere to lie */
{const g=new T.Group(),w=L(0xe6dccb),k=L(0x302a2a),patch=L(0xbfa880),thread=L(0x8a7a62);
/* a glove puppet: no legs, only a red dress that hangs open where the hand goes in */
const red=L(0xc8242c),hem=L(0x9a1a24),gown=[[.36,.02],[.34,.18],[.3,.36],[.26,.5],[.2,.61]];
prop(g,new T.LatheGeometry(gown.map(p=>new T.Vector2(...p)),20),red,0,0,0).scale.z=.8;
prop(g,new T.TorusGeometry(.355,.028,6,24).rotateX(Math.PI/2),hem,0,.04,0).scale.z=.8;
prop(g,new T.CircleGeometry(.34,20).rotateX(-Math.PI/2),L(0x4a0c12),0,.035,0).scale.z=.8;
prop(g,Sph(.23,14,10),w,0,.6,0).scale.set(1,.75,.85);const hd=new T.Group();hd.position.y=.93;g.add(hd);prop(hd,Sph(.3,16,12),w,0,0,0);
for(const s of[-1,1]){prop(hd,Sph(.11,10,8),k,s*.23,.25,0);prop(hd,Sph(.095,10,8),k,s*.11,.03,.24).scale.z=.55;}
/* her arms are barely hanging on: they sag away from her body until she is mended */
const[armL,armR]=[-1,1].map(s=>{const a=new T.Group();prop(a,Sph(.12,10,8),k,0,0,0).scale.set(.75,1.3,.75);g.add(a);return a});
const eyeL=prop(hd,Sph(.04,8,6),eyeM,-.11,.04,.31),eyeR=prop(hd,Sph(.06,10,8),Ph(0x4a78d4,{shininess:100}),.11,.04,.3);prop(hd,Sph(.04,8,6),k,0,-.08,.3);
prop(eyeL,Sph(.012,6,4),B(0xffffff),-.012,.012,.036);
/* bald patches, crossed stitches and loose threads: all go once she is mended */
const worn=[prop(g,Sph(.09,8,6),patch,.11,.46,.19),prop(hd,Sph(.1,8,6),patch,-.12,.16,.22),prop(g,Sph(.09,8,6),patch,-.15,.25,.245),prop(hd,Sph(.07,8,6),patch,.19,-.1,.21)];worn.forEach(m=>m.scale.z=.35);
for(const[x,y,z]of[[-.03,.34,.262],[.09,.2,.3]])for(const r of[.8,-.8]){const m=prop(g,new T.BoxGeometry(.14,.022,.022),thread,x,y,z);m.rotation.z=r;worn.push(m)}
for(let i=0;i<14;i++){const a=i*2.4,on=i<8?g:hd,r=i<8?.35:.31,y=i<8?.2+(i%4)*.13:(i%3)*.11-.05,dr=i<8?lerp(.35,.24,(y+.05-.1)/.42):r,m=prop(on,new T.CylinderGeometry(.008,.008,.13,4),thread,Math.cos(a)*dr,y+(i<8?.05:0),Math.sin(a)*dr*.8);m.rotation.set(Math.sin(a)*1.2,0,-Math.cos(a)*1.2);worn.push(m)}
/* the fur on her head is coming out, in tufts */
const bald=prop(hd,Sph(.14,10,8),patch,.02,.25,.1);bald.scale.y=.4;worn.push(bald);
for(const[x,y,z]of[[-.09,.34,.08],[.08,.33,.14],[.14,.31,-.02],[-.02,.38,-.04],[.27,.42,.1],[-.36,.02,.12]]){const m=prop(hd,Sph(.028,6,4),w,x,y,z);worn.push(m,prop(hd,new T.CylinderGeometry(.005,.005,.08,4),thread,x*.94,y-.04,z));}
for(const s of[-1,1])for(const[y0,y1,z]of[[.63,.6,.08],[.57,.54,.12]]){const a=new T.Vector3(s*.2,y0,z),b=new T.Vector3(s*(s<0?.36:.34),y1-(s<0?.08:.04),z+.04),d=b.clone().sub(a),m=prop(g,new T.CylinderGeometry(.009,.009,d.length(),4),thread,0,0,0);m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());worn.push(m)}
/* a cross of thread where the missing eye was */
const socket=new T.Group();hd.add(socket);for(const r of[.8,-.8])prop(socket,new T.BoxGeometry(.075,.016,.016),thread,-.11,.04,.322).rotation.z=r;
const scarf=prop(g,new T.TorusGeometry(.19,.045,8,24).rotateX(Math.PI/2),L(0xf2c25c),0,.7,0);
g.rotation.y=CYAW;const P={x:-10.6,z:-26};solid(g,P.x,P.z,.65,autG);
/* the patches and loose threads are gathered up, so they can still all vanish together when she is mended */
const wornB=new T.Group(),wornH=new T.Group();g.add(wornB);hd.add(wornH);worn.forEach(m=>(m.parent===hd?wornH:wornB).add(m));[wornB,wornH].forEach(w=>weld(w));weld(hd,[eyeL,eyeR,wornH,socket]);weld(g,[hd,wornB,scarf,armL,armR]);
/* worn or mended, with or without the eye she lost */
const look=(done,eye)=>{eyeL.visible=eye||done;socket.visible=!eyeL.visible;wornB.visible=wornH.visible=!done;scarf.visible=done;
 [armL,armR].forEach((a,i)=>{const s=i?1:-1;a.position.set(s*(done?.34:i?.42:.44),done?.52:i?.47:.43,.1);a.rotation.set(-.4,0,done?-s*1.15:-s*.7)})};
const st=()=>q4().sue||(q4().sue={ask:0,eye:0,fluff:0,thread:0,done:0});
const F=[[-26,8],[13,14],[-12,25]],fluff=F.map(([x,z])=>{const f=new T.Group();for(let i=0;i<18;i++)prop(f,Sph(.11,6,4),B(0xffffff),rand(-.27,.27),.55+rand(-.18,.18),rand(-.27,.27));prop(f,paint(new T.CylinderGeometry(.03,.03,.5,4),[1,1,1]),stemM,0,.25,0);f.position.set(x,0,z);autG.add(f);return f});
fluff.forEach(f=>weld(f));
const E={x:1,z:-24.5},eye=new T.Group();prop(eye,Sph(.17,14,10),Ph(0x1a1210,{shininess:120,specular:0xffffff}),0,.15,0).scale.y=.6;prop(eye,Sph(.045,8,6),B(0xffffff),.06,.27,.05);eye.position.set(E.x,0,E.z);autG.add(eye);
const show=()=>{const s=st();look(!!s.done,!!s.eye);g.scale.setScalar(s.done?1.6:1.45);eye.visible=!!s.ask&&!s.eye;fluff.forEach((f,i)=>f.visible=!!s.ask&&!(s.fluff&(1<<i)))};
onSeason.push(show);
sueModel=()=>{look(true,true);const c=g.clone(true);c.children.forEach(o=>{if(o.type==='Group'&&!o.position.x)o.rotation.set(0,0,0)});show();return c};
let glint=0;perFrame.push(dt=>{if(!autumn())return;const done=st().done;hd.rotation.z=done?Math.sin(now*4)*.08:.2+Math.sin(now*1.3)*.1;g.position.y=done?Math.abs(Math.sin(now*4))*.14:0;glint-=dt;if(glint<0){glint=.7;if(eye.visible)burst(E.x,.5,E.z,0xfff6d0,2,{spd:.3,up:1,life:.8,sz:.7})}});
const count=n=>[1,2,4].filter(b=>n&b).length,giver=()=>HERO===ERI?SM:SE;
Object.assign(SUE,{g,show,P,home:autG,col:cols[cols.length-1],away:()=>false});
spot({x:P.x,z:P.z+1.1,r:1.8,label:'Sue',on:()=>autumn()&&area==='top'&&!SUE.away(),act:async()=>{const s=st();
if(s.done){await tell(pickOne(['"Look at me! Hardly a draught anywhere," says Sue.','Sue gives you a very soft, very careful hug.','"Being loved is hard on the fur," says Sue. "Worth it."']));return}
if(!s.ask){s.ask=1;show();save();await say([['Sue','Oh, hello. Don\'t mind me. I\'m Sue. I\'ve been cuddled nearly bald.'],['Sue','I\'ve lost an eye, my stuffing is thin, and my arms are hanging on by a thread.'],['Sue',`My eye rolled off somewhere. Three puffs of thistledown would make lovely stuffing. And I shall need some red thread.`]]);endTalk();return}
if(s.eye&&s.fluff===7&&s.thread){s.done=1;S.coins+=30;updHud();show();save(true);sfx.magic();confetti(P.x,2,P.z,30);burst(P.x,1.4,P.z,[0xfff6d0,0xffc0d0],36,{spd:2,up:4});await say([['',`Stitch, stuff, stitch. ${HERO===ERI?'Small fingers':'Gopher paws'} are very good with a needle.`],['Sue','I feel plump! I feel splendid! Here, I was sitting on these. Thirty coins.']]);endTalk();return}
await say([['Sue',`Still looking for: ${[s.eye?'':'my eye',s.fluff===7?'':`${3-count(s.fluff)} more thistledown`,s.thread?'':'red thread'].filter(Boolean).join(', ')}.`]]);endTalk()}});
spot({x:E.x,z:E.z,r:1.3,label:'Pick up',on:()=>autumn()&&area==='top'&&!!st().ask&&!st().eye,act:()=>{st().eye=1;show();save();sfx.magic();hint("Sue's eye!",3)}});
F.forEach(([x,z],i)=>spot({x,z,r:1.4,label:'Gather',on:()=>autumn()&&area==='top'&&!!st().ask&&!(st().fluff&(1<<i)),act:()=>{st().fluff|=1<<i;show();save();sfx.ok();burst(x,.7,z,0xffffff,16,{k:'petal',spd:1,up:2,life:1.5});hint(`Thistledown ${count(st().fluff)} of 3`,3)}}));
spot({x:-24.9,z:-3.6,r:1.5,label:'Thread?',on:()=>autumn()&&!!st().ask&&!st().thread&&kidsHere(),act:async()=>{st().thread=1;save();await say([[giver(),'Red thread? For SUE? Take the whole reel. Be gentle with her!']]);endTalk()}})}

/* --- wood pigeons, all year round. Autumn and winter berries ferment, so then they are too tiddly to fly: they
   only waddle, very slowly, and will not get out of anyone's way. In spring and summer they clatter off. --- */
let pigeonry;
{const P={x:-21,z:15},flock=new T.Group(),berries=new T.Group(),bm=L(0x8a94a8),wm=L(0x6a7488),nm=Ph(0x5a9a80,{shininess:90}),white=L(0xf4f2ec),birds=[],berry=Ph(0xc81830,{shininess:90}),bg=Sph(.085,8,6);scene.add(flock);flock.add(berries);
for(let i=0;i<20;i++){const a=rnd()*6.3,d=Math.sqrt(rnd())*1.9;prop(berries,bg,berry,P.x+Math.cos(a)*d,.09,P.z+Math.sin(a)*d)}
weld(berries);
const drunk=()=>autumn()||winter(),near=()=>{const a=rand(0,6.3),d=rand(.3,2.1);return{x:P.x+Math.cos(a)*d,z:P.z+Math.sin(a)*d}};
/* body, breast, neck and tail are one skin; the neck bends down to peck */
const{ball,limb}=clay,slate=0x8a94a8,shape=[ball([0,.28,-.03],[.2,.19,.28],slate),ball([0,.32,.11],[.17,.17,.17],slate,{k:.08}),limb([0,.37,.15],[0,.57,.24],.115,.082,0x5a9a80,{k:.06}),limb([0,.3,-.2],[0,.31,-.45],.095,.04,0x6a7488,{k:.06})];
const patchC=new T.Color(0xf4f2ec),birdGeo=clay.mesh(shape,{cell:.016,paint:(c,x,y,z)=>c.lerp(patchC,clay.ss(1.1,.85,Math.hypot((Math.abs(x)-.09)/.04,(y-.47)/.06,(z-.19)/.07)))});
function pigeon(i,roam,house){const g=new T.Group(),b=new T.Group();g.add(b);const geo=birdGeo.clone(),body_=M(geo,clay.skin);b.add(body_);const neck=clay.rig(geo,{neck:{at:[0,.34,.1],w:(x,y,z)=>clay.ss(.36,.52,y)*clay.ss(.02,.1,z)}});
const hd=new T.Group();hd.position.set(0,.6,.25);b.add(hd);prop(hd,Sph(.112,14,12),bm,0,0,0);prop(hd,new T.ConeGeometry(.035,.11,8).rotateX(Math.PI/2),L(0xe8b040),0,-.02,.14);
const wings=[];for(const s of[-1,1]){prop(hd,Sph(.024,8,6),eyeM,s*.085,.028,.066);const leg=L(0xd86a6a);prop(b,new T.CylinderGeometry(.018,.018,.16,5),leg,s*.08,.08,0);prop(b,new T.BoxGeometry(.06,.022,.1),leg,s*.08,.012,.025);
const w=new T.Group();w.position.set(s*.175,.34,0);const m=prop(w,Sph(.14,14,10),wm,s*.02,-.02,-.06);m.scale.set(.25,.6,1.35);b.add(w);wings.push(w)}
const hic=word('hic!','#e8c8ff');hic.position.y=1.15;g.add(hic);g.scale.setScalar(1.35);b.traverse(m=>{if(m.isMesh)m.castShadow=true});flock.add(g);weld(hd);weld(b,[body_,hd,...wings]);
const col={x:0,z:0,r:.15,off:true};cols.push(col);birds.push({g,b,hd,neck,wings,hic,col,o:i*2.4,roam,house,x:0,z:0,y:0,ang:0,st:'walk',t:0,to:null,vx:0,vz:0})}
for(let i=0;i<4;i++)pigeon(i,near);
/* one more has found the firethorn under the cottage window, and stays beside it all winter */
pigeon(4,()=>cot(rand(-3.8,-2.6),rand(1.68,1.9)),true);
const settle=q=>{Object.assign(q,q.roam(),{y:0,st:'walk',t:rand(1,4),to:q.roam()});q.g.visible=!q.house||winter()};
onSeason.push(()=>{birds.forEach(settle);berries.visible=drunk()});

/* the wood pigeon's song: hoo HOOO hoo, hoo-hoo. Slurred when it has been at the berries. It goes through the
   game's sound effects, so the Sound setting applies to it as to everything else. */
function coo(vol,slur){if(!AC)return;const k=slur?1.45:1;let d=0;for(let n=0;n<2;n++)for(const[len,f,v,gap]of[[.22,430,.55,.07],[.48,500,1,.12],[.3,450,.7,.22],[.18,440,.55,.08],[.22,425,.5,.45]]){const t=at(d),L2=len*k,o=osc('sine',f*.93,t),h=osc('triangle',f*.93,t),g=gn(.0001,t),hg=gn(.18,t),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;
for(const x of[o,h]){x.frequency.linearRampToValueAtTime(f*(slur?rand(.94,1.1):1.02),t+L2*.35);x.frequency.linearRampToValueAtTime(f*(slur?rand(.8,.95):.93),t+L2)}
g.gain.linearRampToValueAtTime(vol*v,t+L2*.25);g.gain.linearRampToValueAtTime(vol*v*.7,t+L2*.75);g.gain.linearRampToValueAtTime(.0001,t+L2);o.connect(g);h.connect(hg);hg.connect(g);g.connect(lp);lp.connect(sfxBus);o.start(t);h.start(t);o.stop(t+L2+.05);h.stop(t+L2+.05);
nz(t,L2,vol*v*.12,'bandpass',f*2,3,sfxBus,0);d+=L2+gap*k}}
const clatter=()=>{if(!AC)return;for(let i=0;i<9;i++)nz(at(i*.075+Math.random()*.02),.045,.13*(1-i/12),'bandpass',1500+Math.random()*900,1.2,sfxBus,0)};
let cooT=4;
perFrame.push(dt=>{const boozy=drunk(),slow=winter()?.17:.28;let closest=99;
birds.forEach((q,i)=>{if(q.house&&!winter()){q.col.off=true;q.hic.visible=false;return}const pd=Math.hypot(pl.x-q.x,pl.z-q.z),phase=(now+q.o)%9;let flop=false,peck=false,flap=0,roll=0;
if(!boozy&&q.st==='walk'&&area==='top'&&mode!=='title'&&pd<3.2){const dx=q.x-pl.x,dz=q.z-pl.z,l=Math.hypot(dx,dz)||1,a=Math.atan2(dz/l,dx/l)+rand(-.5,.5);q.st='fly';q.t=2.6;q.vx=Math.cos(a)*6;q.vz=Math.sin(a)*6;clatter()}
if(q.st==='walk'){flop=boozy&&phase>(winter()?6.8:7.8);peck=phase<3.5&&!flop;const dx=q.to.x-q.x,dz=q.to.z-q.z,d=Math.hypot(dx,dz);
if(d<.12){q.t-=dt;if(q.house){q.ang=turn(q.ang,CYAW+Math.PI,Math.min(1,dt*3));peck=!flop&&phase<6}if(q.t<=0){q.to=q.roam();q.t=rand(.5,boozy?4:2)}}else if(!flop&&!(boozy&&pd<.75)){const sp=(boozy?slow:.9)*dt;q.x+=dx/d*sp;q.z+=dz/d*sp;q.ang=turn(q.ang,Math.atan2(dx,dz),Math.min(1,dt*(boozy?2:8)));peck=false;roll=Math.sin(now*(boozy?5:11)+q.o)*(boozy?.45:.1)}
if(boozy&&!roll)roll=Math.sin(now*2.2+q.o)*.2}
else if(q.st==='fly'){q.t-=dt;q.x+=q.vx*dt;q.z+=q.vz*dt;q.y+=(1.5+(2.6-q.t)*2)*dt;q.ang=Math.atan2(q.vx,q.vz);flap=1;if(q.t<=0){q.st='away';q.t=rand(9,18);q.g.visible=false}}
else if(q.st==='away'){q.t-=dt;if(q.t<=0&&Math.hypot(pl.x-P.x,pl.z-P.z)>6){q.st='back';q.t=2.2;q.from={x:P.x+rand(-9,9),z:P.z+rand(-9,9)};q.to=near();q.g.visible=true}}
else{q.t-=dt;const k=clamp(1-q.t/2.2,0,1),x=lerp(q.from.x,q.to.x,k),z=lerp(q.from.z,q.to.z,k);q.ang=Math.atan2(q.to.x-q.from.x,q.to.z-q.from.z);q.x=x;q.z=z;q.y=6*(1-k)*(1-k);flap=k<.95?.7:0;if(k>=1){q.st='walk';q.y=0;q.t=rand(1,3)}}
const down=peck?Math.max(0,Math.sin(now*7+q.o)):0;q.g.position.set(q.x,groundAt(q.x,q.z,0)+q.y,q.z);q.g.rotation.y=q.ang;q.b.rotation.z=flop?1.35:roll;q.b.position.y=flop?.12:0;
const nod=down*1.25;q.neck({neck:[nod,0,0]});q.hd.rotation.x=down*1.1;q.hd.rotation.z=boozy&&!peck?Math.sin(now*3+q.o)*.45:0;q.hd.position.set(0,.34+.26*Math.cos(nod)-.15*Math.sin(nod),.1+.26*Math.sin(nod)+.15*Math.cos(nod));
q.wings.forEach((w,j)=>{const s=j?1:-1;w.rotation.z=flap?s*(1.1+Math.sin(now*28)*.9*flap):flop?s*(.6+Math.sin(now*6)*.3):0;w.scale.x=flap?2.4:1});
q.hic.visible=boozy&&!peck&&(now*1.3+q.o)%2<.7;q.hic.position.y=1.1+((now*1.3+q.o)%2)*.25;
q.col.x=q.x;q.col.z=q.z;q.col.off=!(boozy&&q.st==='walk'&&area==='top');if(q.st==='walk')closest=Math.min(closest,pd)});
cooT-=dt;if(cooT<=0){cooT=rand(11,22);if(closest<14&&area==='top'&&mode==='play'&&!isNight())coo(.2*clamp(1.25-closest/14,.2,1),boozy)}});
pigeonry={birds,coo};
spot({x:P.x,z:P.z,r:2,label:'Look',on:()=>drunk()&&area==='top',act:()=>{coo(.2,true);return tell(pickOne(winter()?['These berries have been in the cold for weeks. One sniff and your whiskers go fizzy.','"Hoo HOOO hoo," says a pigeon, to a snowball. It thinks you are two gophers.','A pigeon tries to take off, thinks better of it, and sits on your foot. It is staying there.']:['The berries are just starting to turn fizzy. One pigeon hiccups and sits down.','A pigeon eats one more berry. "Just the one," it says. It has said that all morning.','You ask the pigeon to budge. The pigeon considers this very slowly, and does not.']))}})}

/* --- the firethorn trained flat against the extension, under its window: white in spring, green berries
   turning in summer, loaded in autumn, and under snow in winter. It is for the birds, so it is not picked. --- */
{const g=new T.Group(),spring=new T.Group(),summer=new T.Group(),fruit=new T.Group(),snowy=new T.Group();
const stem=L(0x5e3f2a),leaf=L(0x3f6e34),lit=L(0x5c8a3c),red=Ph(0xd8341c,{shininess:90,specular:0x886666}),young=L(0xb4bc48),petal=L(0xfff6ea),white=L(0xfbf8f2);
const mats=[stem,leaf,lit,red,young,petal,white];recolours(...mats);cotMs.push(...mats);
const r=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
/* x runs along the wall and z stands out from it, in the cottage's own measurements */
const X0=-3.22,Z0=.9,lg=new T.IcosahedronGeometry(.13,0),bg=Sph(.05,8,6),fg=Sph(.042,6,4);
const twig=(x1,y1,x2,y2,w)=>{const len=Math.hypot(x2-x1,y2-y1),m=prop(g,new T.CylinderGeometry(w*.7,w,len,5),stem,(x1+x2)/2,(y1+y2)/2,Z0+.04);m.rotation.z=Math.atan2(x1-x2,y2-y1)};
twig(X0,0,X0,.72,.055);for(const s of[-1,1]){twig(X0,.16,X0+s*.74,.34,.032);twig(X0,.36,X0+s*.72,.66,.028);twig(X0,.52,X0+s*.32,.8,.022)}
/* leaves in a wide low fan, never higher than the sill */
const spot_=(i,k)=>{const u=(i%9+r(i+k))/9*2-1,v=((i/9|0)+r(i*3+k))/7;return[X0+u*.8*(1-.18*v*v),.12+v*.68]};
for(let i=0;i<63;i++){const[x,y]=spot_(i,1),m=prop(g,lg,i%3?leaf:lit,x,y,Z0+.08+r(i)*.05);m.scale.set(1,.8,.42);m.rotation.z=r(i+9)*3}
/* bunches of berries or blossom, sitting proud of the leaves */
for(let i=0;i<16;i++){const x=X0+((i%6+.2+r(i*7)*.6)/6*2-1)*.72,y=.2+((i/6|0)+r(i*5)*.6)*.21;
for(const[dx,dy,dz]of[[0,0,.02],[.075,.02,0],[-.035,.065,0],[.03,-.065,.01],[-.07,-.02,0]]){const z=Z0+.19+dz;
prop(fruit,bg,red,x+dx,y+dy,z);if(i%2)prop(summer,bg,dx<0?red:young,x+dx,y+dy,z).scale.setScalar(.8);prop(spring,fg,petal,x+dx*1.2,y+dy*1.2,z)}}
/* snow lodged along the top, and berries dropped on the path */
for(let i=0;i<9;i++){const x=X0+(i/8*2-1)*.68,m=prop(snowy,lg,white,x,.77+r(i*11)*.07,Z0+.12);m.scale.set(1.15,.34,.75)}
for(let i=0;i<7;i++)prop(snowy,bg,red,X0+(r(i*13)*2-1)*.75,.045,Z0+.4+r(i*17)*.55);
g.add(spring,summer,fruit,snowy);
const q=cot(0,0);g.position.set(q.x,0,q.z);g.rotation.y=CYAW;shad(g,true);scene.add(g);
for(const o of[spring,summer,fruit,snowy,g])weld(o,o===g?[spring,summer,fruit,snowy]:[]);
for(const x of[-3.65,-2.8]){const p=cot(x,.92);cols.push({x:p.x,z:p.z,r:.32})}
onSeason.push(s=>{spring.visible=s==='spring';summer.visible=s==='summer';fruit.visible=s==='autumn'||s==='winter';snowy.visible=s==='winter';
leaf.color.setHex(s==='autumn'?0x56682c:s==='winter'?0x2f5636:0x3f6e34);lit.color.setHex(s==='spring'?0x78a848:s==='autumn'?0x8c7a30:s==='winter'?0x42704a:0x5c8a3c)})}

/* --- tomatoes in troughs along the extension's west wall, and rosemary and thyme by the doors. Scenery only:
   seedlings in spring, fruit in summer, the last few going over in autumn, bare canes and snow in winter. --- */
{const g=new T.Group(),spring=new T.Group(),summer=new T.Group(),late=new T.Group(),snowy=new T.Group();
const clay_=L(0xb8683e),soil=L(0x5a3d28),cane=L(0xc9a860),vine=L(0x4e8434),ripe=Ph(0xe03a20,{shininess:100,specular:0x886666}),unripe=L(0x9cb840),white=L(0xfbf8f2);
const mats=[clay_,soil,cane,vine,ripe,unripe,white];recolours(...mats);cotMs.push(...mats);
const r=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
const lg=new T.IcosahedronGeometry(.11,0),tg=Sph(.065,8,6),cg=new T.CylinderGeometry(.018,.022,.86,5);
const leafAt=(to,x,y,z,s,n)=>{const m=prop(to,lg,vine,x,y,z);m.scale.set(.7*s,.6*s,s);m.rotation.set(r(n),r(n+1)*3,r(n+2))};
/* x stands out from the west wall and z runs along it, in the cottage's own measurements */
let n=0;for(const zc of[-1.12,.14]){const X=-4.52;
prop(g,new T.BoxGeometry(.4,.28,1.12),clay_,X,.14,zc);prop(g,new T.BoxGeometry(.46,.06,1.18),clay_,X,.3,zc);prop(g,new T.BoxGeometry(.34,.02,1.06),soil,X,.335,zc);
for(const y of[.62,.98])prop(g,new T.BoxGeometry(.025,.025,1.04),cane,X,y,zc);
for(const dz of[-.36,0,.36]){const z=zc+dz;n+=17;prop(g,cg,cane,X,.74,z);
for(let k=0;k<3;k++)leafAt(spring,X+(r(n+k)-.5)*.14,.39+k*.055,z+(r(n+k+5)-.5)*.1,.6,n+k);
for(let k=0;k<9;k++){const y=.4+k*.078,a=k*2.4+n;leafAt(summer,X+Math.cos(a)*.1,y,z+Math.sin(a)*.1,1.1-k*.04,n+k);if(k%3===0)leafAt(late,X+Math.cos(a)*.09,y-.03,z+Math.sin(a)*.09,.8,n+k)}
for(let k=0;k<5;k++){const y=.45+k*.13+r(n+k)*.05,dx=-.13-r(n+k*3)*.06,dz2=(r(n+k*7)-.5)*.2;prop(summer,tg,k>2?unripe:ripe,X+dx,y,z+dz2);if(k===1&&dz>=0)prop(late,tg,dz?unripe:ripe,X+dx,y,z+dz2)}}
prop(snowy,new T.BoxGeometry(.38,.07,1.1),white,X,.37,zc);for(const dz of[-.36,0,.36])prop(snowy,new T.SphereGeometry(.04,6,4),white,X,1.18,zc+dz)}
g.add(spring,summer,late,snowy);const q=cot(0,0);g.position.set(q.x,0,q.z);g.rotation.y=CYAW;shad(g,true);scene.add(g);
for(const o of[spring,summer,late,snowy,g])weld(o,o===g?[spring,summer,late,snowy]:[]);
for(const z of[-1.3,-.5,.3]){const p=cot(-4.5,z);cols.push({x:p.x,z:p.z,r:.3})}
/* herbs: muted and low, with the thin line flowers have, so the flowers still catch the eye first */
const herbs=new T.Group(),frost=new T.Group(),bloom=new T.Group(),rose=L(0x55826a,{opacity:.5}),thyme=L(0x6a8448,{opacity:.5}),mauve=L(0xc0a0c8,{opacity:.5}),spike=new T.ConeGeometry(.085,.62,5).translate(0,.31,0),mound=new T.IcosahedronGeometry(.2,0),dot=new T.IcosahedronGeometry(.04,0);
const rosemary=(x,z,n)=>{for(let i=0;i<17;i++){const a=i*2.4,l=(i%6)/6,m=prop(herbs,spike,rose,x+Math.cos(a)*l*.34,0,z+Math.sin(a)*l*.34);m.rotation.set(Math.sin(a)*l*.6,0,-Math.cos(a)*l*.6);m.scale.y=1.15-l*.45+r(n+i)*.2}
prop(frost,mound,white,x,.66,z).scale.set(.9,.3,.9);cols.push({x,z,r:.25})};
const thymeAt=(x,z,n)=>{for(let i=0;i<8;i++){const a=i*2.4,l=i?.18+r(n+i)*.2:0,m=prop(herbs,mound,thyme,x+Math.cos(a)*l,.08,z+Math.sin(a)*l);m.scale.set(1,.65+r(n+i*2)*.3,1);m.rotation.y=a}
for(let i=0;i<14;i++){const a=i*2.4+n,l=r(n+i*3)*.36;prop(bloom,dot,mauve,x+Math.cos(a)*l,.2+r(n+i)*.07,z+Math.sin(a)*l)}
prop(frost,mound,white,x,.21,z).scale.set(1.1,.25,1.1)};
/* by the cottage, then round the outside of Gus's garden */
const by=(f,x,z,n)=>{const p=cot(x,z);f(p.x,p.z,n)},bed=(f,x,z,n)=>{const p=rvA(GARDEN.x,GARDEN.z,x,z);f(p.x,p.z,n)};
by(rosemary,2.75,2.5,1);by(rosemary,-4.7,-2.4,2);by(thymeAt,-1.5,4.3,3);by(thymeAt,1.15,4.5,4);by(thymeAt,2.9,-1,5);
bed(thymeAt,-2.6,1.5,6);bed(rosemary,2.7,1.3,7);bed(thymeAt,2.6,-1.5,8);
for(const o of[herbs,frost,bloom]){shad(o,true);scene.add(o);weld(o)}
onSeason.push(s=>{spring.visible=s==='spring';summer.visible=s==='summer';late.visible=s==='autumn';snowy.visible=frost.visible=s==='winter';bloom.visible=s==='spring'||s==='summer';vine.color.setHex(s==='autumn'?0x9a8434:0x4e8434)})}

/* --- blackberries: a handful at a time --- */
{const leaf=L(0x4a7236),cane=L(0x6a3040),ripe=Ph(0x2a1038,{shininess:110,specular:0x8888aa}),red=Ph(0xa01c40,{shininess:100}),dg=Sph(.075,8,6);
[[-33,5],[-27,23],[-20,24]].forEach(([x,z])=>{const g=new T.Group();for(let k=0;k<3;k++)prop(g,bushG,leaf,(k-1)*.55,.4,(k%2)*.3-.15).scale.setScalar(.65);
for(let k=0;k<4;k++){const c=prop(g,new T.TorusGeometry(.55,.028,5,16,Math.PI),cane,(k-1.5)*.4,.35,(k%2?.3:-.25));c.rotation.y=k*1.3}
const bunches=[0,1,2].map(n=>{const bunch=new T.Group();for(let k=0;k<6;k++){const b=new T.Group();for(const[dx,dy,dz]of[[0,0,0],[.07,.02,0],[-.06,.03,.03],[.01,.09,0],[0,.02,.07],[.03,-.06,.03]])prop(b,dg,k%5?ripe:red,dx,dy,dz);
const a=(n*6+k)*2.39,e=(k%3)/3+.15;b.position.set(Math.cos(a)*(1-e*.35),.3+e*.75,Math.sin(a)*(.7-e*.25));bunch.add(b)}g.add(bunch);return bunch});
solid(g,x,z,1.3,autG);bunches.forEach(b=>weld(b));weld(g,bunches);let left=3,back=0;
perFrame.push(dt=>{if(back>0){back-=dt;if(back<=0){left=3;bunches.forEach(b=>b.visible=true)}}});
spot({x,z,r:2,label:'Pick',on:()=>autumn()&&area==='top'&&left>0,act:()=>{left--;bunches[left].visible=false;if(!left)back=60;q4().berries++;save();sfx.ok();burst(x,.9,z,0x6a2050,10,{spd:1.5,up:2,life:.7});hint(`Blackberries: ${q4().berries}.${left?'':' Ouch, prickly!'}`,3)}})})}

/* --- crumble for Professor Hoot: fill the dish, rub the topping, bake it golden --- */
{const need={b:3,a:2},D=cot(0,3.2),H0={x:-12.4,z:1};
function bake(){let step=0,fruit=0,rub=0,t=0,q=0,wait=0;const crumbs=[],bits=[...Array(need.b).fill(0),...Array(need.a).fill(1)].sort(()=>Math.random()-.5);
const at=i=>{const[x,y]=[[196,318],[404,322],[300,282],[236,398],[370,396]][i%5];return{x,y}};
/* the pie dish, white enamel with a blue rim, seen from a little above */
const dish=()=>{const g=new T.Group(),white=0xe6ddc8,blue=0x3f6c9e;bit_(g,turnedGeo([[.001,-.02,white],[.66,0,white],[.78,.05,white],[.93,.34,white],[1,.37,blue],[1.02,.34,blue],[.9,.27,white],[.86,-.02,white],[.7,-.14,0xd8d0c0],[.001,-.16,0xd8d0c0]],{seg:72}),VC({shininess:90,specular:0x888888}));
bit_(g,new T.TorusGeometry(.99,.035,8,72).rotateX(Math.PI/2),Ph(blue,{shininess:90,specular:0x888888}),0,.365,0);return tilted(g,.72)};
const crumb=(col,k)=>()=>{const g=new T.Group(),geo=new T.IcosahedronGeometry(.4,1),q=geo.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),f=1+.24*Math.sin(x*17+k*3)*Math.sin(y*13+k)*Math.sin(z*19+k*5)+.12*Math.sin(x*31+z*23);q.setXYZ(i,x*f,y*f*.8,z*f)}geo.computeVertexNormals();bit_(g,geo,L(col));return tilted(g,.6,k*2)};
const crumbPic=(col,i)=>snap('crumb'+col+i%3,crumb(col,i%3+1),.95);
const draw=()=>{const c=mgx;c.clearRect(0,0,600,600);const oven=step===2;
/* a scrubbed table, or the inside of the oven */
c.fillStyle=oven?'#3a1c12':'#b98a5c';c.fillRect(0,0,600,600);
if(oven){const g=c.createRadialGradient(300,520,40,300,420,360),a=.75+Math.sin(t*7)*.1;g.addColorStop(0,`rgba(255,150,50,${a})`);g.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=g;c.fillRect(0,0,600,600);
c.strokeStyle='#8a7a70';c.lineWidth=6;c.beginPath();for(let x=60;x<600;x+=60){c.moveTo(x,470);c.lineTo(300+(x-300)*1.15,530)}c.moveTo(20,470);c.lineTo(580,470);c.moveTo(0,530);c.lineTo(600,530);c.stroke()}
else{c.lineWidth=4;for(let y=0;y<600;y+=100){c.strokeStyle='#96693f';c.beginPath();c.moveTo(0,y);c.lineTo(600,y);c.stroke();c.strokeStyle='rgba(120,80,40,.35)';for(let i=0;i<3;i++){const x=(y*7+i*211)%600;c.beginPath();c.moveTo(x,y+30+i*22);c.quadraticCurveTo(x+60,y+22+i*22,x+130,y+34+i*22);c.stroke()}}}
put_(c,snap('dish',dish,.7),300,395,540);
if(step<2)bits.slice(0,fruit).forEach((apple,i)=>{const p=at(i);if(apple)put_(c,snap('slice',appleSlice,.8),p.x,p.y,180);else for(const[dx,dy,w]of[[-32,-4,88],[34,-14,82],[6,28,92]])put_(c,snap('berry',berryModel),p.x+dx,p.y+dy,w)});
const k=clamp(t/6,0,1),tone=step<2?0:k<.55?0:k<.8?1:2,cols=[0xdcb868,0xb87424,0x4e2810];
if(step===3)tone_(c,q-1);else if(oven)tone_(c,tone);
if(step<2)crumbs.forEach((p,i)=>put_(c,crumbPic(cols[0],i),p.x,p.y,p.r*3.4));
if(oven){c.fillStyle='#3a241a';c.fillRect(56,66,488,44);c.fillStyle='#f4ecd4';c.fillRect(62,72,476,32);c.fillStyle='#7ab848';c.fillRect(62+476*.55,72,476*.25,32);c.fillStyle='#5a3418';c.fillRect(62+476*.8,72,476*.2,32);c.fillStyle='#e8484a';c.fillRect(56+476*k,58,12,60);label(c,k<.55?'Still pale...':k<.8?'GOLDEN!':'Smoky!',300,170,40)}
else label(c,step?`Rub and sprinkle ${rub} of 8`:`Fruit ${fruit} of ${bits.length}`,300,90,38);
if(step===3)label(c,['','A bit pale, but warm.','Perfectly golden!','Crispy round the edges.'][q],300,562,36)};
/* the topping heaped in the dish, in whatever shade the oven has got it to, with a little fruit bubbling through */
const tone_=(c,n)=>{const col=[0xdcb868,0xb87424,0x4e2810][n];c.beginPath();c.ellipse(300,348,196,122,0,0,7);c.fillStyle=['#c9a352','#9c5e1a','#381c0a'][n];c.fill();
/* crumbs spread evenly over the oval, the nearer ones laid over the farther */
Array.from({length:96},(_,i)=>{const r=Math.sqrt((i+.5)/96),a=i*2.39996;return{x:300+Math.cos(a)*r*186,y:344+Math.sin(a)*r*112,i}}).sort((a,b)=>a.y-b.y).forEach(p=>put_(c,crumbPic(col,p.i),p.x,p.y,56+(p.i*7)%22));
for(const[x,y]of[[190,372],[405,398],[300,432]])put_(c,snap('berry',berryModel),x,y,48)};
const set=(al,n)=>{MG.al=al;$('mgA').textContent=al;mgNote(n)};
const done=()=>{const s=q4();const k=t/6;q=k<.55?1:k<.8?2:3;step=3;useFruit('berries','berries',need.b);useFruit('apples','picked',need.a);s.crumble=q;save(true);sfx.magic();set('Lovely!','Take it to Professor Hoot, on the stump past the garden.');MG.bl='Done';$('mgB').textContent='Done';draw()};
const go=()=>{if(wait>0)return;if(step===0){fruit++;sfx.pop();if(fruit===bits.length){step=1;wait=.4;set('Rub!','Tap, tap, tap: flour and butter into crumbs.')}}
else if(step===1){rub++;for(let i=0;i<14;i++){const x=rand(110,490);crumbs.push({x,y:rand(285,405)-Math.abs(x-300)*.08,r:rand(8,17)})}sfx.step('grass',0);if(rub===8){step=2;wait=.8;set('Take it out!','Take it out while the needle is in the green.')}}
else if(step===2)done();else closeMg();draw()};
openMg({title:'Blackberry & apple crumble',note:'Tap to drop the fruit into the dish.',al:'Add fruit',bl:'Stop',a:go,tap:()=>{if(step<3)go()},tick:dt=>{wait-=dt;if(step===2){t+=dt;if(t>6.5){t=6.5;done()}}draw()}});draw()}
const oven=spot({x:D.x,z:D.z,r:1.8,label:'Oven',on:here('autumn'),act:async()=>{const q=q4();if(!crumbly()){await tell('The oven is warm. Something would bake nicely in here, but what?');return}if(q.crumble){await tell('The crumble is made. Professor Hoot is waiting on his stump, past the garden.');return}
const{apples:a,berries:b}=stock();if(a<need.a){await tell(`A crumble needs ${need.a} apples picked in summer and put by. You have ${a}. The apple tree stands near the bobbing barrel.`);return}
if(b<need.b){await tell(`Your ${a} summer apples are ready. Now you need ${need.b} blackberries from the brambles. You have ${b}.`);return}bake()}});
perFrame.push(()=>{oven.label=crumbly()?'Bake':'Oven'});
const stump=new T.Group();prop(stump,new T.CylinderGeometry(.42,.5,.6,12),trunkM,0,.3,0);const stumpOwl=mkOwl(),hoot=stumpOwl.g;hoot.position.set(0,.6,0);hoot.rotation.y=CYAW;stump.add(hoot);perFrame.push(dt=>{if(autumn()&&area==='top'&&Math.hypot(pl.x-H0.x,pl.z-H0.z)<30)stumpOwl.live(dt,hootSpeaking())});solid(stump,H0.x,H0.z,.7,autG);
spot({x:H0.x,z:H0.z+1.1,r:1.7,label:'Hoot',on:here('autumn'),act:async()=>{const q=q4();sfx.hoot();if(!q.crumble){await say(!crumbly()?[[SPH,'Hoo. I have been thinking about pudding.'],[SPH,'Two kinds of fruit. One of them ripens in summer. I shall say no more.']]:stock().apples<need.a?[[SPH,'Hoo. It is crumble weather, and yet I see no apples about you.'],[SPH,'A proper crumble wants summer apples, picked from the tree by the barrel and put by. Bobbed ones go to mush.'],[SPH,'Come summer, gather two. You may turn the season from your journal. I can wait. Not happily.']]:[[SPH,'Hoo. You put summer apples by! Sensible. Now blackberries from the brambles, and the oven at the cottage door. Hoo.']]);endTalk();return}
const how=q.crumble;q.crumble=0;q.crumbles++;const pay=(q.crumbles===1?40:15)+(how===2?10:0);S.coins+=pay;updHud();save(true);sfx.fanfare();confetti(H0.x,2,H0.z,30);
await say([[SPH,'Is that... blackberry AND apple? With the crunchy bits?'],[SPH,how===2?'Hoo-HOO! Golden! First class. Highest marks. No wasps that I can detect.':how===1?'Hoo. A touch pale. I shall eat every bit regardless.':'Hoo. Somewhat... smoky. I shall call it caramelised.'],[SPH,`Take ${pay} coins for your trouble.`]]);endTalk()}})}

/* --- pumpkins to carve with your finger --- */
const CARVE=[
 {name:'Grin',d:c=>{carveTri(c,-55,-35,28);carveTri(c,55,-35,28);c.moveTo(-90,35);c.quadraticCurveTo(0,130,90,35);c.quadraticCurveTo(0,70,-90,35)}},
 {name:'Spooky',d:c=>{c.moveTo(-85,-55);c.lineTo(-30,-30);c.lineTo(-75,-10);c.closePath();c.moveTo(85,-55);c.lineTo(30,-30);c.lineTo(75,-10);c.closePath();c.moveTo(-85,50);[-55,-30,0,30,55,85].forEach((x,i)=>c.lineTo(x,i%2?50:85));c.lineTo(40,100);c.lineTo(-40,100);c.closePath()}},
 {name:'Flower',d:c=>{for(let i=0;i<6;i++){const a=i*1.047;c.moveTo(Math.cos(a)*70+30,Math.sin(a)*70);c.arc(Math.cos(a)*70,Math.sin(a)*70,30,0,7)}c.moveTo(28,0);c.arc(0,0,28,0,7)}},
 {name:'Owl',d:c=>{for(const s of[-1,1]){c.moveTo(s*45+34,-25);c.arc(s*45,-25,34,0,7)}c.moveTo(-18,15);c.lineTo(18,15);c.lineTo(0,55);c.closePath();c.moveTo(-95,-95);c.lineTo(-40,-75);c.lineTo(-80,-55);c.closePath();c.moveTo(95,-95);c.lineTo(40,-75);c.lineTo(80,-55);c.closePath()}},
 {name:'Gopher',d:c=>{for(const s of[-1,1]){c.moveTo(s*45+16,-30);c.arc(s*45,-30,16,0,7)}c.moveTo(22,8);c.ellipse(0,8,22,15,0,0,7);c.rect(-32,45,28,45);c.rect(4,45,28,45)}}];
function carveTri(c,x,y,r){c.moveTo(x,y-r);c.lineTo(x+r,y+r*.7);c.lineTo(x-r,y+r*.7);c.closePath()}
function facePath(c,i,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.beginPath();CARVE[i].d(c);c.fillStyle='#ffe27a';c.strokeStyle='#8a3a0a';c.lineWidth=7;c.stroke();c.fill();c.restore()}
{const pm=VC(),pg=pumpkinGeo();
const pk=(x,z,s)=>{const g=new T.Group();prop(g,pg,pm,0,.4,0);g.scale.setScalar(s);g.position.set(x,0,z);shad(g);ao(g,0,0,.7,.7,.4);autG.add(g);weld(g);return g};
[[-29,19,.9],[-31,20,.7],[-29.5,22,1.15],[-32,22,.65]].forEach(a=>pk(...a));
/* your three newest sit on the cottage doorstep, faces curved round the pumpkin */
const faceG=new T.PlaneGeometry(.82,.76,14,14);{const q=faceG.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i)/.82;q.setZ(i,Math.sqrt(Math.max(0,.36-x*x-y*y))+.045)}}
const lit=[[-1.15,3],[1.15,3],[-2.2,3.1]].map(([x,z])=>{const q=cot(x,z),g=pk(q.x,q.z,1),cv=document.createElement('canvas');cv.width=cv.height=256;const tx=new T.CanvasTexture(cv),face=M(faceG,new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));face.position.y=.47;face.castShadow=false;g.add(face);g.rotation.y=CYAW;return{g,cv,tx,face}});
const show=()=>{const list=q4().pumpkins||[];lit.forEach((p,i)=>{p.g.visible=i<list.length;if(i<list.length){const c=p.cv.getContext('2d');c.clearRect(0,0,256,256);facePath(c,list[i],128,112,.88);p.tx.needsUpdate=true}})};
onSeason.push(show);
perFrame.push(()=>{if(autumn())lit.forEach((p,i)=>p.face.material.color.setScalar(nf>.3?1:.75+Math.sin(now*7+i)*.05))});
let scrape=null;mg.addEventListener('pointermove',e=>{if(mode!=='mg'||MG.tap!==scrape||!e.buttons)return;const r=mg.getBoundingClientRect();scrape((e.clientX-r.left)/r.width*600,(e.clientY-r.top)/r.height*600)});
const FX=300,FY=350,FK=1.5,BR=40,probe=document.createElement('canvas').getContext('2d');
/* points inside a design, used to tell how much of it has been cut */
const inside=i=>{probe.save();probe.translate(FX,FY);probe.scale(FK,FK);probe.beginPath();CARVE[i].d(probe);probe.restore();const out=[];for(let y=150;y<=540;y+=14)for(let x=110;x<=490;x+=14)if(probe.isPointInPath(x,y))out.push({x,y});return out};
function carve(){let sel=0,left,cuts,done;
const reset=i=>{sel=i;left=inside(i);left.total=left.length;cuts=[];done=false;MG.al='Cut for me';$('mgA').textContent=MG.al;mgNote('Rub your finger over the dotted lines to cut out the face.');draw()};
/* the island's own pumpkin, a little taller for carving */
const whole=()=>{const g=new T.Group();bit_(g,pumpkinGeo(),VC({shininess:40,specular:0x553311}));g.scale.set(1,1.12,1);return tilted(g,.12)};
/* a cut: the thick orange wall shows round the edge, and candlelight inside */
const hole=c=>{c.save();c.translate(FX,FY);c.scale(FK,FK);c.beginPath();CARVE[sel].d(c);c.fillStyle='#f6b04a';c.fill();c.clip();
const g=c.createRadialGradient(0,45,8,0,30,120);g.addColorStop(0,'#fff6b0');g.addColorStop(.45,'#ffc830');g.addColorStop(1,'#a84a08');c.translate(0,9);c.beginPath();CARVE[sel].d(c);c.fillStyle=g;c.fill();c.restore();
c.save();c.translate(FX,FY);c.scale(FK,FK);c.beginPath();CARVE[sel].d(c);c.lineWidth=5;c.strokeStyle='#4a1e06';c.stroke();c.restore()};
const draw=()=>{const c=mgx;c.clearRect(0,0,600,600);
/* a shadow on the table under it */
const sh=c.createRadialGradient(300,548,20,300,548,290);sh.addColorStop(0,'rgba(58,36,26,.4)');sh.addColorStop(1,'rgba(58,36,26,0)');c.save();c.translate(0,548*.82);c.scale(1,.18);c.fillStyle=sh;c.fillRect(0,0,600,600);c.restore();
put_(c,snap('pumpkin',whole,.95),300,300,600);
if(done){hole(c);label(c,`A fine ${CARVE[sel].name.toLowerCase()}!`,300,585,36);return}
c.save();c.translate(FX,FY);c.scale(FK,FK);c.beginPath();CARVE[sel].d(c);c.setLineDash([9,8]);c.lineWidth=4;c.strokeStyle='#fff6e6';c.stroke();c.restore();
if(cuts.length){c.save();c.beginPath();cuts.forEach(p=>{c.moveTo(p.x+BR,p.y);c.arc(p.x,p.y,BR,0,7)});c.clip();hole(c);c.restore()}
label(c,`${Math.round(100*(1-left.length/left.total))}%`,70,70,36)};
const cut=(x,y)=>{if(done)return;const n=left.length;for(let i=left.length;i--;)if(Math.hypot(left[i].x-x,left[i].y-y)<BR)left.splice(i,1);const last=cuts[cuts.length-1];if(left.length===n&&(last&&Math.hypot(last.x-x,last.y-y)<12))return;cuts.push({x,y});
if(left.length<n){sfx.step('grass',0);if(left.length<=left.total*.1){done=true;sfx.magic();MG.al='Put it out';$('mgA').textContent=MG.al;mgNote('Lift it onto the doorstep, where it will glow.')}}draw()};
scrape=cut;
openMg({title:'Carve a pumpkin',al:'Cut for me',bl:'Back',tap:cut,a:()=>{if(done){const l=q4().pumpkins||(q4().pumpkins=[]);l.push(sel);if(l.length>3)l.shift();show();save(true);closeMg();sfx.fanfare();hint(`Your ${CARVE[sel].name.toLowerCase()} pumpkin is on the cottage doorstep.`,4);return}const p=left[0];if(p)cut(p.x,p.y)}});
mgChips(CARVE,(c,it)=>facePath(c,CARVE.indexOf(it),48,48,.4),(it,i)=>reset(i));reset(0)}
spot({x:-28,z:19.5,r:1.9,label:'Carve',on:here('autumn'),act:carve})}

/* ===== the apple tree: pick in summer, put by for the autumn crumble ===== */
{const X=-23,Z=17,S0=1.05,g=new T.Group(),mat=L(0x6f9a4c,{vertexColors:true});g.add(leafy(M(trunkG,trunkM)));
const top=leafy(M(crown([[0,2.55,0,1.25],[.95,2.35,.2,.85],[-.9,2.45,-.25,.82],[.1,2.3,.95,.75],[-.15,2.35,-.95,.75],[.2,3.35,0,.8]]),mat));g.add(top);
/* apples hang round the outside of the crown, where they can be seen */
const red=Ph(0xd8302a,{shininess:90,specular:0x886666}),gold=Ph(0xe8a830,{shininess:90}),ag=Sph(.14,12,10),stem=new T.CylinderGeometry(.012,.012,.1,4);
const fruit=Array.from({length:12},(_,i)=>{const f=new T.Group(),a=i*2.39,y=1.75+(i%4)*.34,r=1.45+(i%3)*.14;prop(f,ag,i%5?red:gold,0,0,0).scale.y=.92;prop(f,stem,trunkM,0,.16,0);f.position.set(Math.cos(a)*r,y,Math.sin(a)*r);g.add(f);return f});
g.position.set(X,0,Z);g.scale.setScalar(S0);shad(g);
/* apples ripen and are picked two at a time, so each pair is drawn as one */
const pairs=Array.from({length:6},(_,i)=>{const p=new T.Group();g.add(p);p.add(fruit[i*2],fruit[i*2+1]);weld(p);return p});ao(g,0,0,1.55,1.55,.5);occ(g,X,Z,1.7*S0);scene.add(g);cols.push({x:X,z:Z,r:.6});TREES.push({x:X,z:Z,g,s:S0});
let left=6,back=0,told=false;const ripe=()=>season==='summer',hang=()=>pairs.forEach((p,i)=>p.visible=ripe()&&i<left);
const TINT={spring:0xf6d2dc,summer:0x6f9a4c,autumn:0xb8702c,winter:0x6f9a4c};
onSeason.push(s=>{left=6;back=0;told=false;top.visible=s!=='winter';top.material.color.setHex(TINT[s]);hang()});
perFrame.push(dt=>{if(!ripe())return;if(back>0){back-=dt;if(back<=0){left=6;hang()}}
if(!told&&mode==='play'&&area==='top'&&Math.hypot(pl.x-X,pl.z-Z)<4.5){told=true;hint(crumbly()?'Ripe apples! Pick a few now: an autumn crumble will want them.':'Ripe apples! They look like good keepers.',5)}});
spot({x:X,z:Z,r:2.3,label:'Pick apple',on:()=>ripe()&&area==='top'&&left>0,act:()=>{left--;hang();if(!left)back=90;const q=q4();q.picked=(q.picked||0)+1;save();sfx.pop();burst(X,2.2,Z,0x6f9a4c,10,{k:'petal',spd:1.5,up:2,life:1});
const w=fallenState();w.got=Math.min(6,w.got+1);save();
const n=stock().apples;hint(!crumbly()?(n<2?'One apple put by.':`${n} apples put by.`):n<2?'One apple put by. A crumble needs two.':`${n} apples put by for the autumn crumble.`,3.5)}});

/* --- windfalls: what was not picked in summer lies mouldy under the tree all autumn. The fungus has knitted
   each one to the grass, so it takes several quick heaves to get it up. --- */
/* got: how many this summer's picking took. up: which windfalls have been pulled up. */
function fallenState(){const q=q4();return q.windfall||(q.windfall={got:0,up:0,last:season})}
const HEAVES=6,appleM=VC(),rot=appleGeo().clone(),brown=new T.Color(0x5e4e2a),dark=new T.Color(0x2e2618),tone=new T.Color();
{const c=rot.attributes.color,q=rot.attributes.position;for(let i=0;i<c.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),n=Math.sin(x*17+z*9)*Math.sin(y*19-x*7)+Math.sin(z*23+y*5)*.6;
tone.fromBufferAttribute(c,i).lerp(n>.25?dark:brown,n>.25?.9:.82);c.setXYZ(i,tone.r,tone.g,tone.b)}}
const fuzz=L(0x8fb8a4),thread=L(0xc6c4a4),stalk=L(0x4a3420),fg=new T.IcosahedronGeometry(.055,0),flat=new T.BoxGeometry(1,.008,.018).translate(.5,0,0),strand=new T.CylinderGeometry(.008,.014,1,4).translate(0,.5,0),nub=new T.CylinderGeometry(.012,.014,.1,5);
const mouldy=[[1.8,.4],[1.35,1.6],[.2,2.05],[-1.05,1.75],[-1.9,.7],[-1.95,-.6]].map(([dx,dz],i)=>{const x=X+dx,z=Z+dz,g=new T.Group(),a=new T.Group(),mat=new T.Group();
prop(a,rot,appleM,0,0,0).scale.set(.64,.5,.64);prop(a,nub,stalk,.03,.19,0).rotation.z=-.7;
for(let k=0;k<10;k++){const t=k*2.4+i,h=.03+(k%3)*.06,r=Math.sqrt(Math.max(0,1-(h/.18)**2))*.25;prop(a,fg,fuzz,Math.cos(t)*r,h,Math.sin(t)*r).scale.set(k%3?1:1.6,.6,k%3?1:1.6)}
/* faint threads run out flat over the grass */
for(let k=0;k<9;k++){const t=k*.7+i,m=prop(mat,flat,thread,0,.025,0);m.rotation.y=t;m.scale.x=.32+((k*7+i)%5)*.05}
/* and more hold it down from underneath, stretching as it comes */
const ties=[0,1,2,3,4].map(k=>{const t=k*1.26+i,m=prop(g,strand,thread,Math.cos(t)*.24,0,Math.sin(t)*.24);m.rotation.set(Math.sin(t)*-.35,0,Math.cos(t)*.35);return m});
a.rotation.set(Math.sin(i*2)*.35,i*1.9,Math.cos(i*3)*.35);g.add(a,mat);g.position.set(x,groundAt(x,z,0),z);shad(a);weld(a);weld(mat);autG.add(g);g.visible=false;
const o={g,a,ties,pull:0,x,z};
spot({x,z,r:1.05,label:'Tug',on:()=>autumn()&&area==='top'&&g.visible,act:()=>tug(o,i)});return o});
function tug(o,i){o.pull++;sfx.step('grass',1);burst(o.x,.12,o.z,0x8a6040,3,{k:'dirt',spd:1,up:1.5,life:.4,sz:.5});
if(o.pull<HEAVES){hint(o.pull<2?'It is stuck fast. The mould has grown right into the grass. Keep tugging!':o.pull<4?'Heave!':'It is starting to give. Heave!',2.5);return}
const w=fallenState();w.up|=1<<i;o.pull=0;o.g.visible=false;save();sfx.pop();burst(o.x,.3,o.z,0xc8ceb4,18,{spd:1.6,up:2.5,life:1.1,sz:.7});burst(o.x,.15,o.z,0x6a4a26,10,{k:'dirt',spd:2,up:3,life:.6,sz:.8});
const left=mouldy.filter((_,k)=>k<6-w.got&&!(w.up&(1<<k))).length;hint(left?`Schlorp! Eurgh, it is all squishy. ${left} to go.`:'Schlorp! That is the last one. The grass can breathe again.',3.5)}
let warned=false;onSeason.push(()=>{warned=false;mouldy.forEach(o=>o.pull=0)});
perFrame.push(dt=>{const w=fallenState();
/* a new summer brings a new crop */
if(mode==='play'&&w.last!==season){if(season==='summer'){w.got=0;w.up=0}w.last=season;save()}
if(!autumn())return;
mouldy.forEach((o,i)=>{o.g.visible=i<6-w.got&&!(w.up&(1<<i));if(!o.g.visible)return;
/* let go for a moment and it settles back down */
o.pull=Math.max(0,o.pull-dt*.35);const lift=o.pull/HEAVES*.34;o.a.position.y=.15+lift;o.a.position.x=o.pull?Math.sin(now*40)*.012:0;o.ties.forEach(m=>{m.scale.y=.07+lift;m.scale.x=m.scale.z=1-lift*1.8})});
if(!warned&&mode==='play'&&area==='top'&&mouldy.some(o=>o.g.visible)&&Math.hypot(pl.x-X,pl.z-Z)<4.5){warned=true;hint('Eurgh. The apples nobody picked in summer have fallen and gone mouldy.',5)}})}

/* ===== the upright freezer behind the cottage: fruit not used by the end of a season is kept here, for next season or next year ===== */
{const q=cot(-3.2,-2.3),X=q.x,Z=q.z,g=new T.Group(),white=Ph(0xeef2f4,{shininess:60}),grey=L(0x9aa4ac),blue=L(0x4a8ac8),dark=L(0x4a4e56);
/* upright, its back to the extension's back wall and its doors facing out */
prop(g,new T.BoxGeometry(.98,1.7,.8),white,0,.95,0);prop(g,new T.BoxGeometry(.9,.1,.72),grey,0,.05,0);prop(g,new T.BoxGeometry(.94,.035,.02),grey,0,1.18,-.41);
for(const[y,l]of[[1.45,.36],[.82,.5]])prop(g,new T.BoxGeometry(.06,l,.08),grey,.34,y,-.44);prop(g,Sph(.045,8,6),B(0x58e868),-.3,1.68,-.41);
/* a snowflake on the door and both sides, and coils on the back */
for(let i=0;i<3;i++){prop(g,new T.BoxGeometry(.36,.045,.02),blue,-.08,1.48,-.41).rotation.z=i*Math.PI/3;for(const sx of[-.5,.5])prop(g,new T.BoxGeometry(.02,.045,.36),blue,sx,1.3,0).rotation.x=i*Math.PI/3}
for(let i=0;i<6;i++)prop(g,new T.BoxGeometry(.7,.035,.03),dark,0,.45+i*.2,.41);
g.rotation.y=CYAW;solid(g,X,Z,.8,scene);cols.push({x:X,z:Z,r:.55});weld(g);
/* the open freezer: a frosted inside with two wire shelves, a bag of blackberries and the apples in rows */
const bag=()=>{const g=new T.Group();bit_(g,turnedGeo([[.001,-.42,0xbfdcea],[.4,-.4,0xbfdcea],[.46,-.1,0xcfe8f4],[.34,.24,0xcfe8f4],[.13,.36,0xbfdcea],[.2,.5,0xdff2fa],[.001,.46,0xdff2fa]],{seg:32}),VC({transparent:true,opacity:.45,depthWrite:false}));
for(let i=0;i<12;i++){const b=berryModel();b.scale.setScalar(.52);b.position.set(((i%4)-1.5)*.17+(i%3)*.03,-.28+Math.floor(i/4)*.17,(i%2)*.14);g.add(b)}bit_(g,new T.TorusGeometry(.15,.035,8,24).rotateX(Math.PI/2),L(0xd8524a),0,.36,0);return tilted(g,.15)};
function look(){const f=larder();const draw=()=>{const c=mgx;c.clearRect(0,0,600,600);
const box=(x,y,w,h,r,fill,line=0)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=fill;c.fill();if(line){c.lineWidth=line;c.strokeStyle='#3a241a';c.stroke()}};
box(16,8,568,584,34,'#eef2f4',8);const g=c.createLinearGradient(0,30,0,570);g.addColorStop(0,'#d8eef8');g.addColorStop(1,'#8fb8d0');box(44,34,512,532,20,g,6);
/* frost creeping in from the top corners, and the little lamp */
c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<46;i++){const left=i%2,x=left?50+(i*37)%120:550-(i*41)%120,y=40+(i*i*7)%46;c.beginPath();c.arc(x,y,5+(i%5)*2.4,0,7);c.fill()}
const lamp=c.createRadialGradient(300,40,4,300,40,220);lamp.addColorStop(0,'rgba(255,250,220,.9)');lamp.addColorStop(1,'rgba(255,250,220,0)');c.fillStyle=lamp;c.fillRect(48,38,504,230);
const shelf=y=>{box(44,y,512,22,6,'#f4f8fa',5);c.strokeStyle='#8a9aa4';c.lineWidth=4;c.beginPath();for(let x=70;x<540;x+=34){c.moveTo(x,y+3);c.lineTo(x,y+19)}c.stroke()};shelf(276);shelf(522);
const n=f.apples,b=f.berries;
for(let i=Math.min(n,10)-1;i>=0;i--){const back=i>=5;put_(c,snap('apple',redApple),100+(i%5)*100+(back?36:0),back?172:228,back?100:118)}
for(let i=0;i<Math.min(Math.ceil(b/3),4);i++)put_(c,snap('bag',bag),118+i*122,450,170);
if(!n)label(c,'none yet',300,215,30);if(!b)label(c,'none yet',300,461,30);label(c,`Apples: ${n}`,300,96,40);label(c,`Blackberries: ${b}`,300,340,40)};
openMg({title:'The freezer',note:'Fruit you have not used by the end of a season waits here, as long as you like.',al:'Close',bl:'Back',a:closeMg});draw()}
spot({x:X,z:Z,r:2,label:'Freezer',on:()=>area==='top',act:look});
/* moving the fruit in happens when the season has turned, including between one visit and the next */
let hum=null;
perFrame.push(()=>{const s=q4();if(mode==='play'&&s.kept!==season){const f=larder(),n=(s.picked||0)+(s.berries||0);if(s.kept&&n){f.apples+=s.picked||0;f.berries+=s.berries||0;s.picked=0;s.berries=0;hint('Your leftover fruit is safe in the freezer behind the cottage.',5)}s.kept=season;save()}
/* a low hum, only when you are right beside it; it runs through the sound effects, so Sound Off applies */
if(!AC)return;const d=Math.hypot(pl.x-X,pl.z-Z),vol=area==='top'&&mode!=='title'?.05*clamp((2.2-d)/.8,0,1):0;
if(!hum){if(!vol)return;const t=AC.currentTime,g=gn(0,t),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=420;g.connect(lp);lp.connect(sfxBus);for(const[type,hz,v]of[['sine',100,1],['triangle',150,.5],['sine',201,.35]]){const o=osc(type,hz,t),og=gn(v,t);o.connect(og);og.connect(g);o.start(t)}hum=g}
hum.gain.setTargetAtTime(vol,AC.currentTime,.25)})}

/* ===== the feel of autumn: faded ground, leaf fall underfoot, toadstools, gusts and morning mist ===== */
{const LEAVES=[0x8a5a2b,0x6e4423,0xa97438,0x5a3a22,0xb89253,0x7d4a26,0x9c4a24,0xc08a34];
/* leaves lying on the ground stay close to its colour, so that flowers are what catch the eye */
const FALLEN=[0x8c5e2c,0x764a24,0x9e7434,0x664422,0xac8440,0x825a2c];
Object.assign(SEAS.autumn,{ground:groundTex('#8e8a54',['rgba(126,108,66,.35)','rgba(150,132,78,.3)','rgba(112,116,66,.3)','rgba(160,146,90,.22)'],['#704a28','#9c7c3c','#7a3c24'],55,2.4,1.4),side:sideTex('#8e8a54'),cap:0x8a8448,stem:0x6a6c3a});
const outline=new T.Shape();[[0,-.17],[.05,-.07],[.12,-.04],[.07,.02],[.1,.09],[.03,.07],[0,.17],[-.03,.07],[-.1,.09],[-.07,.02],[-.12,-.04],[-.05,-.07]].forEach(([x,y],i)=>i?outline.lineTo(x,y):outline.moveTo(x,y));
const leafGeo=new T.ShapeGeometry(outline).rotateX(-Math.PI/2),leafMat=L(0xffffff,{side:T.DoubleSide}),o=new T.Object3D(),col=new T.Color();
const put=(mesh,i,x,y,z,s,rx,ry,rz)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(s);o.updateMatrix();mesh.setMatrixAt(i,o.matrix)};
const leaves=(list,parent,cols=LEAVES,size=1,tilt=.5)=>{const m=new T.InstancedMesh(leafGeo,leafMat,list.length);list.forEach(([x,y,z],i)=>{put(m,i,x,y,z,(.8+rnd()*.8)*size,(rnd()-.5)*tilt,rnd()*6.3,(rnd()-.5)*tilt);m.setColorAt(i,col.setHex(cols[rnd()*cols.length|0]))});m.frustumCulled=false;m.receiveShadow=true;parent.add(m);return m};
const bare=(x,z)=>shoreD(x,z)>-.7||Math.hypot(x-POND.x,z-POND.z)<POND.r+.3||Math.hypot(x-GARDEN.x,z-GARDEN.z)<2.2||Math.hypot(x-COT.x,z-COT.z)<3||streamDist(x,z)<.9;
/* a thin, flat drift held close under each broad-leaved tree, and the oak */
const broad=TREES.filter(t=>!t.g.children.some(c=>c.material===cedM)),litter=[];
const carpet=(cx,cz,n,far)=>{for(let i=0;i<n;i++){const a=rnd()*6.3,d=.25+Math.pow(rnd(),1.2)*far,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d;if(!bare(x,z))litter.push([x,groundAt(x,z,0)+.035+rnd()*.01,z])}};
broad.forEach(t=>carpet(t.x,t.z,Math.round(165*t.s),2.5*t.s));carpet(OAK.x,OAK.z,800,6.4);
/* and a light scatter further out */
for(let k=0;k<100;k++){const a=rnd()*6.3,d=Math.sqrt(rnd())*40;carpet(Math.cos(a)*d,Math.sin(a)*d,28,1.3)}
leaves(litter,autG,FALLEN,1,.3).userData.litter=true;
/* one or two floating on the pond */
leaves(Array.from({length:15},()=>{const a=rnd()*6.3,d=Math.sqrt(rnd())*(POND.r-.35);return[POND.x+Math.cos(a)*d,.07,POND.z+Math.sin(a)*d]}),autG,FALLEN,.9,0).userData.litter=true;

/* a few brown toadstools tucked among the roots */
const stalk=new T.CylinderGeometry(.05,.075,.24,8),dome=new T.SphereGeometry(.17,12,8,0,Math.PI*2,0,Math.PI*.55),pale=L(0xd8c8a8),capM=L(0x8c6438);
[{x:OAK.x,z:OAK.z,s:2.1},broad[1],broad[4]].forEach(t=>{if(!t)return;const a=rnd()*6.3,r=1.1*t.s;for(let i=0;i<2;i++){const x=t.x+Math.cos(a+i*.35)*r,z=t.z+Math.sin(a+i*.35)*r;if(bare(x,z))continue;const g=new T.Group();prop(g,stalk,pale,0,.12,0);prop(g,dome,capM,0,.2,0).scale.y=.8;g.position.set(x,groundAt(x,z,0),z);g.scale.setScalar(i?.75:1.1);shad(g);autG.add(g)}});

/* heaps of swept leaves: jump in! */
const heapG=new T.SphereGeometry(1.05,18,8,0,Math.PI*2,0,Math.PI/2),heapM=L(0x7a6038),HEAP=[0x8a5a2b,0x7d4a26,0x8c7a46,0x928250];
const PILES=[[-16.5,9],[-31,-1],[-27,6]].map(([x,z])=>{const list=Array.from({length:150},()=>{const a=rnd()*6.3,d=Math.sqrt(rnd())*1.05;return[Math.cos(a)*d,.06+.68*Math.sqrt(Math.max(0,1-d*d/1.21))-rnd()*.08,Math.sin(a)*d]}),g=new T.Group();prop(g,heapG,heapM,0,0,0).scale.set(1,.62,1);shad(g);leaves(list,g,HEAP);g.position.set(x,0,z);ao(g,0,0,1.15,1.15,.35);autG.add(g);return{g,x,z,flat:0}});
const flurry=(x,y,z,n,spd,up)=>{for(let i=0;i<5;i++)burst(x,y,z,LEAVES[Math.random()*LEAVES.length|0],Math.ceil(n/5),{k:'petal',spd,up,life:1.4,spread:.5,sz:1.3})};
onLand.push(()=>{if(!autumn()||area!=='top')return;const p=PILES.find(p=>Math.hypot(p.x-pl.x,p.z-pl.z)<1.5);if(p){p.flat=1;flurry(p.x,.5,p.z,60,3.2,5);sfx.pop()}});

/* gusts send leaves skittering past */
const N=40,gust=leaves(Array.from({length:N},()=>[0,-5,0]),autG),G=Array.from({length:N},()=>({x:rand(-14,14),z:rand(-14,14),o:rand(0,9)}));
gust.userData.litter=true;
/* low mist in the early morning, clearing as the sun gets up */
const mistM=new T.SpriteMaterial({map:glowT,color:0xf4ece0,transparent:true,depthWrite:false,opacity:0}),mist=[[16,18],[22,10],[-18,26],[-16,36],[-28,4],[30,16],[-30,-12],[12,30],[34,-6],[-8,32],[26,-26],[-24,-22]].map(([x,z],i)=>{const s=new T.Sprite(mistM);s.scale.set(9,2.4,1);s.position.set(x,.6,z);autG.add(s);return{s,x,i}});

onSeason.push(s=>{if(s!=='autumn')return;grassM.color.setHex(0xf0d8a4);driftM.forEach((m,i)=>m.color.setHex([0x8a5a2b,0x6e4423,0xa97438][i]))});
let crunch=0;
perFrame.push(dt=>{if(!autumn())return;pollen.visible=false;flies.forEach(f=>f.g.visible=false);
PILES.forEach(p=>{if(p.flat>0){p.flat=Math.max(0,p.flat-dt/14);p.g.scale.set(1+p.flat*.3,1-p.flat*.75,1+p.flat*.3)}});
crunch-=dt;const sp=Math.hypot(pl.vx,pl.vz);if(area==='top'&&pl.gr&&sp>2.5&&crunch<=0){crunch=.22;if(PILES.some(p=>Math.hypot(p.x-pl.x,p.z-pl.z)<1.3))flurry(pl.x,.15,pl.z,20,1.4,3)}
const blow=Math.pow(Math.max(0,Math.sin(now*.45)),3),show=area==='top';gust.visible=show;if(show){G.forEach((l,i)=>{const v=.25+blow*(4+l.o%2);l.x+=v*dt;l.z+=v*.35*dt+Math.sin(now*2+l.o)*dt*blow;if(l.x>14)l.x-=28;if(l.z>14)l.z-=28;const x=pl.x+l.x,z=pl.z+l.z,hop=Math.abs(Math.sin(now*3+l.o*2))*blow*(l.o%3)*.45,spin=now*(1+blow*5)+l.o;
put(gust,i,x,shoreD(x,z)<0?groundAt(x,z,0)+.1+hop:-9,z,1.1,hop*3*Math.sin(spin),spin,hop*3*Math.cos(spin))});gust.instanceMatrix.needsUpdate=true}
mistM.opacity=.3*clamp((.34-tday)/.14,0,1)*(area==='top'&&mode!=='title'?1:0);mist.forEach(m=>m.s.position.x=m.x+Math.sin(now*.12+m.i)*1.6)})}
