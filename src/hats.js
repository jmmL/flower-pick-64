/* ===== what Erika's hats can do, the beekeeper's hat, and the tall stone =====
   A hat only works on Gus, and only while he has it on. The stall never says what any of them does. */
const hatOn=id=>(HERO===GUS||!!S.ng)&&S.hat===id;

/* --- the beekeeper's hat: a wide straw brim with a veil of fine net hanging from it --- */
const beeHat=new T.Group();
{const s=0xf2dea4,d=0xcfae68;
const add=(geo,m)=>{const o=M(geo,m);beeHat.add(o);return o};
add(turnedGeo([...plait([.42,.4],[.79,.395],5,s,d),[.815,.43,d],[.79,.462,s],...plait([.76,.466],[.475,.47],4,s,d),...plait([.47,.475],[.44,.66],3,s,d),
 [.38,.75,s],[.26,.805,d],[.25,.805,s],[.12,.815,s],[.001,.815,d]],{seg:72,col:weaveCol}),VC());
add(turnedGeo([[.472,.475,0x3a241a],[.488,.487,0x3a241a],[.488,.5,0xf4c438],[.478,.565,0xf4c438],[.466,.575,0x3a241a],[.462,.59,0x3a241a]],{seg:48}),VC());
/* a little enamel bee pinned to the band */
{const b=new T.Group();b.position.set(.2,.535,.455);b.rotation.y=.42;beeHat.add(b);
for(const[x,c]of[[-.045,0xf4c438],[0,0x3a241a],[.045,0xf4c438]]){const q=M(Sph(.052,10,8),L(c));q.position.x=x;q.scale.set(.6,1,.7);b.add(q)}
for(const x of[-.025,.04]){const w=M(Sph(.045,8,6),L(0xeaf6ff));w.position.set(x,.06,0);w.scale.set(.7,1.2,.3);w.rotation.z=x<0?.5:-.5;b.add(w)}}
const net=ctex(32,32,g=>{g.clearRect(0,0,32,32);g.fillStyle='rgba(255,250,235,.1)';g.fillRect(0,0,32,32);g.strokeStyle='rgba(120,100,82,.5)';g.lineWidth=1.3;g.strokeRect(0,0,32,32)},30,7);
/* the veil falls in soft folds to a weighted hem */
const folds=(x,y,z,a)=>{const q=1+Math.sin(a*11)*.035*clamp((.4-y)/.5,0,1);return[x*q,y,z*q]};
const veilG=new T.CylinderGeometry(.73,.75,.78,88,6,true),vp=veilG.attributes.position;for(let i=0;i<vp.count;i++){const x=vp.getX(i),z=vp.getZ(i),a=Math.atan2(x,z),q=folds(x,vp.getY(i)+.03,z,a);vp.setXYZ(i,q[0],q[1]-.03,q[2])}veilG.computeVertexNormals();
const veil=add(veilG,new T.MeshBasicMaterial({map:net,transparent:true,depthWrite:false,side:T.DoubleSide}));veil.position.y=.03;veil.userData.veil=1;
beeHat.visible=false;GUS.head.add(beeHat);shad(beeHat);veil.castShadow=false;weld(beeHat,[veil]);GUS.hats.bee=beeHat}
/* two little bees that keep the wearer company, out in the daytime */
const palBees=[0,1].map(()=>{const g=bee.g.clone();g.visible=false;g.scale.setScalar(.7);scene.add(g);return{g,wing:g.children.slice(-2),x:0,y:2,z:0}});
perFrame.push(dt=>{const on=hatOn('bee')&&season!=='winter'&&!isNight()&&area==='top'&&mode!=='title'&&WX.rain<.3;
palBees.forEach((b,i)=>{if(!on){b.g.visible=false;return}const a=now*(1.3+i*.35)+i*3.1,r=1.25+i*.3,tx=pl.x+Math.cos(a)*r,tz=pl.z+Math.sin(a)*r,ty=pl.y+1.7+Math.sin(now*3+i*2)*.35;
if(!b.g.visible){b.g.visible=true;b.x=tx+4;b.y=ty+3;b.z=tz-3}
const k=Math.min(1,dt*3.5),ox=b.x,oz=b.z;b.x=lerp(b.x,tx,k);b.y=lerp(b.y,ty,k);b.z=lerp(b.z,tz,k);b.g.position.set(b.x,b.y,b.z);if(Math.hypot(b.x-ox,b.z-oz)>.001)b.g.rotation.y=Math.atan2(b.x-ox,b.z-oz);
b.wing.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(now*60+i)*.6)})});

/* --- Propeller Cap: keep Jump held and he floats --- */
let bHeld=null;
$('bB').addEventListener('pointerdown',e=>{bHeld=e.pointerId});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(e.pointerId===bHeld)bHeld=null});
addEventListener('blur',()=>{bHeld=null;keys.x=keys.shift=0});
const floating=()=>mode==='play'&&!pl.gr&&area!=='reef'&&hatOn('prop')&&(bHeld!==null||!!(keys.x||keys.shift));
let whirrT=0;
perFrame.push(dt=>{whirrT-=dt;if(!floating())return;if(GUS.prop)GUS.prop.rotation.y+=40*dt;
if(whirrT<=0){whirrT=.09;tweet(0,170,210,.09,.035,'triangle');if(Math.random()<.5)burst(pl.x,pl.y+2.1,pl.z,0xfff6d0,1,{spd:1.2,up:-.5,life:.4,sz:.5})}});

/* --- the tall stone: too high for an ordinary jump, and something up there shines --- */
const TOR={x:-6,z:30,r:1.15,top:2.9};
{const g=new T.Group(),rock=L(0x9b978a),dark=L(0x857f74),moss=L(0x6f9a4c),g0=new T.DodecahedronGeometry(1,0);
/* stacked slabs, narrowing and widening like something the weather made */
[[0,.45,1.5,.6,rock],[.08,1.15,1.15,.55,dark],[-.08,1.75,1.0,.55,rock],[.05,2.3,1.05,.45,dark],[0,2.68,1.22,.3,rock]].forEach(([dx,y,r,h,m],i)=>{const o=prop(g,g0,m,dx,y,0);o.scale.set(r,h,r);o.rotation.y=i*1.3});
const cap=prop(g,new T.CylinderGeometry(TOR.r,TOR.r*.95,.14,14),moss,0,TOR.top-.07,0);cap.receiveShadow=true;
for(let i=0;i<7;i++){const a=i*.9,o=prop(g,Sph(.22,8,6),moss,Math.cos(a)*1.0,TOR.top-.12-(i%3)*.12,Math.sin(a)*1.0);o.scale.y=.6}
g.position.set(TOR.x,0,TOR.z);shad(g,true);scene.add(g);ao(scene,TOR.x,TOR.z,2.2,2.2,.45);weld(g);PLATS.push(TOR)}
{const before=clearOf;clearOf=(x,z,pad)=>Math.hypot(x-TOR.x,z-TOR.z)>pad+2.2&&before(x,z,pad)}
const nest=new T.Group(),coins=new T.Group();
{const twig=L(0x8b6b4c),gold=Ph(0xf2c25c,{shininess:120,specular:0xffffff,emissive:0x664400,emissiveIntensity:.4});
for(let i=0;i<3;i++)prop(nest,new T.TorusGeometry(.34-i*.03,.06,6,16).rotateX(Math.PI/2),twig,(i-1)*.03,.05+i*.07,0);
for(let i=0;i<7;i++){const c=prop(coins,new T.CylinderGeometry(.11,.11,.035,14),gold,Math.cos(i*2.4)*.05*i**.5*1.3,.09+i*.018,Math.sin(i*2.4)*.05*i**.5*1.3);c.rotation.set(Math.sin(i)*.35,0,Math.cos(i*1.7)*.35)}
nest.add(coins);nest.position.set(TOR.x,TOR.top,TOR.z);shad(nest);scene.add(nest)}
let torGlint=2;
perFrame.push(dt=>{coins.visible=!S.q.nest;if(S.q.nest||area!=='top'||mode!=='play')return;torGlint-=dt;if(torGlint<=0){torGlint=rand(1.5,3.5);if(Math.hypot(pl.x-TOR.x,pl.z-TOR.z)<16)burst(TOR.x+rand(-.2,.2),TOR.top+.45,TOR.z,0xfff0a0,3,{spd:.3,up:.9,life:.8,g:0,sz:.9})}
if(pl.gr&&pl.y>TOR.top-.1&&Math.hypot(pl.x-TOR.x,pl.z-TOR.z)<TOR.r){S.q.nest=1;S.coins+=100;updHud();save(true);sfx.fanfare();confetti(TOR.x,TOR.top+2,TOR.z,40);banner('A secret stash!','100 coins in an old nest')}});
spot({x:TOR.x,z:TOR.z,r:2.6,label:'Look',on:()=>area==='top'&&!S.q.nest&&pl.y<1,act:()=>{sfx.pop();hint('Something shiny, right up on top. Too high to jump... for now.',4)}});

/* --- Wizard Hat: once a day, a say in tomorrow's weather --- */
const spellList=()=>[[season==='winter'?'A crisp clear day':'Sunshine','clear'],season==='winter'?['Snow','snow']:['Rain','rain'],['Fog','fog'],['Shooting stars','stars'],['A full moon','fullmoon']];
async function castSpell(){tgt=null;pl.vx=pl.vz=0;const list=spellList();sfx.magic();burst(pl.x,pl.y+2.9,pl.z,[0xfff0a0,0x9ab8ff],10,{spd:1,up:2,life:1});
const i=await ask('','The hat is tingling. What would you like tomorrow to be?',list.map(x=>x[0]).concat(['Never mind']));endTalk();if(i>=list.length)return;
S.q.spell=list[i][1];S.q.spellDay=S.day;save(true);mode='busy';GUS.hop=1.4;sfx.magic();
for(let k=0;k<6;k++)after(k*.18,()=>{const a=k*1.1;burst(pl.x+Math.cos(a)*1.1,pl.y+.6+k*.4,pl.z+Math.sin(a)*1.1,[0xfff0a0,0xb8a0ff,0x9ad8ff],9,{spd:1,up:1.5,life:1.1})});
after(1.4,()=>{mode='play';hint('Something in the air has changed. Wait and see what the new day brings.',4.5)})}

/* --- Explorer Helmet: it hums, and wobbles, the nearer a rare flower is --- */
/* places that are meant to be found by looking are left out: underground, under the sea and behind the garden walls */
const humHidden=f=>inCaveXZ(f.x,f.z)||inReefXZ(f.x,f.z)||(Math.abs(f.x-GARDENAT.x)<8&&Math.abs(f.z-GARDENAT.z)<9);
const HUM_FAR=18;let humT=0,humK=0;
perFrame.push(dt=>{let k=0,found_=null;if(hatOn('pith')&&area==='top'&&mode==='play'){let best=HUM_FAR;for(const f of flowers){if(f.sp.r<3||f.garden||(f.st!=='idle'&&f.st!=='grow')||humHidden(f))continue;const d=Math.hypot(f.x-pl.x,f.z-pl.z);if(d<best){best=d;found_=f}}
if(found_)k=clamp(1-(best-1.8)/(HUM_FAR-1.8),.04,1)}
humK+=(k-humK)*Math.min(1,dt*5);const h=GUS.hats.pith;h.rotation.z=Math.sin(now*(10+humK*26))*.16*humK;h.rotation.x=Math.cos(now*(8+humK*21))*.08*humK;h.position.y=.31+.09*humK;
if(!found_)return;humT-=dt;if(humT<=0){humT=lerp(1.5,.2,k);tweet(0,200+k*320,230+k*380,.16,.03+k*.05,'triangle');
burst(pl.x,pl.y+2.3,pl.z,k>.75?0xffd860:0xfff6d0,1+(k*4|0),{spd:.5+k,up:1+k*1.5,life:.6,g:0,sz:.5+k*.5});
if(!S.seen.hum){S.seen.hum=1;hint('Is your helmet... humming?',4)}}});

/* --- Party Hat: the bunnies, the squirrels and the duck cannot resist --- */
const party={on:[],trail:[],still:0};
/* where a follower should be, or nothing if it is not following */
function partyTarget(o){const i=party.on.indexOf(o);if(i<0)return null;const n=party.on.length,dance=party.still>.6;let x,z;
if(dance){const a=pl.ang+Math.PI+(i-(n-1)/2)*Math.min(.8,4.6/n);x=pl.x+Math.sin(a)*2.3;z=pl.z+Math.cos(a)*2.3}
else{let want=1.7+i*1.25,px=pl.x,pz=pl.z;for(const p of party.trail){const d=Math.hypot(p.x-px,p.z-pz);if(d>=want){px+=(p.x-px)/d*want;pz+=(p.z-pz)/d*want;want=0;break}want-=d;px=p.x;pz=p.z}x=px;z=pz}
const d=Math.hypot(x-o.x,z-o.z);return{x,z,d,dance:dance&&d<.5,sp:Math.min(8.5,d*3.5)}}
const partyGuests=()=>[duck,...buns,...SQUIRRELS];
const canJoin=o=>o===duck?duck.st!=='eat':buns.includes(o)?o.st==='wander':o.g.visible&&o.st!=='tree';
perFrame.push(dt=>{const t=party.trail,on=hatOn('party')&&area==='top'&&!inCut&&mode!=='title';
if(!on){party.on.length=0;t.length=0;party.still=0}
else{party.still=Math.hypot(pl.vx,pl.vz)<.5?party.still+dt:0;if(!t.length||Math.hypot(t[0].x-pl.x,t[0].z-pl.z)>.35){t.unshift({x:pl.x,z:pl.z});if(t.length>60)t.pop()}
party.on=party.on.filter(o=>canJoin(o)&&Math.hypot(o.x-pl.x,o.z-pl.z)<22);
if(mode==='play')for(const o of partyGuests())if(!party.on.includes(o)&&canJoin(o)&&Math.hypot(o.x-pl.x,o.z-pl.z)<5.5){party.on.push(o);sfx.pop();burst(o.x,1.4,o.z,[0xff9ab0,0xfff0a0],8,{spd:1,up:2.5,life:1});if(!S.seen.party){S.seen.party=1;hint('Somebody likes your hat!',3.5)}}
if(party.on.length&&party.still>.6&&Math.random()<dt*5)burst(pl.x+rand(-2.5,2.5),rand(2,3.5),pl.z+rand(-2.5,2.5),[0xe8845f,0xf2c25c,0x6f94d6,0xeea0b8],2,{k:'petal',spd:.6,up:1,life:2})}
duckSpot.r=party.on.includes(duck)?1.2:3.2});

/* --- Beret: he sets up an easel and paints what he can see --- */
const easel=new T.Group();
{const wood=L(0x8b6b4c),leg=(x,z,rx,rz)=>{const o=prop(easel,new T.CylinderGeometry(.035,.035,1.6,6),wood,x,.75,z);o.rotation.set(rx,0,rz)};
leg(-.3,.05,0,-.16);leg(.3,.05,0,.16);leg(0,-.3,.34,0);prop(easel,new T.BoxGeometry(.8,.06,.1),wood,0,.78,.1);
prop(easel,new T.BoxGeometry(.86,.68,.05),L(0xfffaf0),0,1.15,.07).rotation.x=-.08;
[[-.2,1.3,0x6f94d6],[.12,1.32,0x6f94d6],[-.1,1.06,0x86a85a],[.18,1.02,0x86a85a],[0,1.12,0xe8845f],[.24,1.22,0xf2c25c]].forEach(([x,y,c],i)=>{const d=prop(easel,Sph(.07+i%3*.02,8,6),L(c),x,y,.115);d.scale.set(1.5,.8,.12)});
shad(easel);easel.visible=false;scene.add(easel)}
const artStyle=document.createElement('style');artStyle.textContent=`
#art{position:fixed;inset:0;z-index:11;display:grid;place-items:center;padding:max(14px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom));background:rgba(30,18,12,.62)}
#art[hidden]{display:none}#art .in{display:flex;flex-direction:column;align-items:center;gap:12px;max-height:100%}
#art img{max-width:min(440px,100%);max-height:calc(100vh - 210px);min-height:0;box-shadow:0 8px 24px rgba(0,0,0,.45);border-radius:4px}
#art .side{display:flex;flex-direction:column;align-items:center;gap:12px}#art .row{display:flex;gap:12px}
#art .styles{display:flex;flex-wrap:wrap;justify-content:center;gap:6px}#art .styles[hidden],#art .styles button[hidden]{display:none}#art .styles button{padding:6px 12px;font-size:16px}
#art .styles button[aria-pressed=true]{background:var(--l-accent);color:#fff}#art button{min-height:48px;padding:6px 22px;border:2px solid var(--l-ink);border-radius:999px;background:var(--l-paper);color:var(--l-ink);box-shadow:0 2px 0 var(--l-ink);font-size:17px}
.pics{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pics button{padding:0;border:0;background:none}.pics img{width:100%;display:block;box-shadow:0 2px 6px rgba(58,36,26,.35)}`;
artStyle.textContent+=`
@media(orientation:landscape) and (max-height:500px){#art .in{flex-direction:row;height:100%;justify-content:center}#art img{max-height:calc(100vh - 28px);max-width:calc(100vw - 340px)}#art .styles{display:grid;grid-template-columns:auto auto}#art .side .row{flex-direction:column;align-items:stretch}}`;
document.head.appendChild(artStyle);
const artBox=document.createElement('div');artBox.id='art';artBox.hidden=true;artBox.innerHTML='<div class="in"><img alt="A painting by Gus"><div class="side"><div class="styles" role="group" aria-label="Painting style" hidden></div><div class="row"><button>Save picture</button><button>Close</button></div></div></div>';document.body.appendChild(artBox);
let artData='',artShut=null,artAt=0,artFresh=null;
const artPick=artBox.querySelector('.styles'),artImg=artBox.querySelector('img');
/* while a painting is fresh, its style can be changed; the journal keeps whichever is showing */
const markStyle=id=>{for(const b of artPick.children)b.setAttribute('aria-pressed',b.dataset.id===id)};
for(const st of PAINTINGS){const b=document.createElement('button');b.textContent=st.name;b.dataset.id=st.id;artPick.appendChild(b);
 b.addEventListener('click',()=>{const f=artFresh;if(!f||f.busy||f.shown===st.id)return;sfx.sel();markStyle(st.id);f.busy=true;artImg.style.opacity=.45;
  /* let the button light up before the brush gets to work */
  setTimeout(()=>{if(artFresh!==f)return;try{const data=f.done[st.id]||(f.done[st.id]=mountPainting(f.view,st));const i=(S.art||[]).indexOf(artData);if(i>=0){S.art[i]=data;save(true)}
    f.shown=artStyleId=st.id;try{localStorage.setItem('fp64paint',st.id)}catch(e){}artData=artImg.src=data}catch(e){console.error(e);markStyle(f.shown)}f.busy=false;artImg.style.opacity=''},60)})}
function showArt(data,then,fresh){artFresh=fresh||null;artPick.hidden=!fresh;for(const b of artPick.children)b.hidden=!paintStyles().some(s=>s.id===b.dataset.id);artImg.alt=S.ng?'A painting by Erika':'A painting by Gus';if(fresh)markStyle(fresh.shown);artImg.style.opacity='';artData=data;artShut=then||null;artAt=performance.now();artImg.src=data;artBox.hidden=false}
function closeArt(){/* the tap that opened it must not also shut it */if(artBox.hidden||performance.now()-artAt<400)return;artBox.hidden=true;artFresh=null;sfx.close();const f=artShut;artShut=null;if(f)f()}
function savePicture(){const bin=atob(artData.split(',')[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
const blob=new Blob([a],{type:'image/jpeg'}),name=(S.ng?'erika':'gus')+'-painting.jpg';let file=null;try{file=new File([blob],name,{type:'image/jpeg'})}catch(e){}
if(file&&navigator.canShare&&navigator.canShare({files:[file]})){navigator.share({files:[file]}).catch(()=>{});return}
const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(l.href),5000)}
{const[s,c]=artBox.querySelectorAll('.row button');s.addEventListener('click',savePicture);c.addEventListener('click',closeArt)}
addEventListener('keydown',e=>{if(!artBox.hidden&&e.key==='Escape')closeArt()});
/* the view ahead, taken from just behind him; the brushwork is in paintings.js */
const ART_W=480;
function captureView(){const hide=[HERO.g,easel,marker,bubble,...palBees.map(b=>b.g)],was=hide.map(o=>o.visible),p=cam.position.clone();hide.forEach(o=>o.visible=false);
const from=rvA(pl.x,pl.z,0,portrait?8:6.5),to=rvA(pl.x,pl.z,0,-7);cam.position.set(from.x,pl.y+5,from.z);cam.lookAt(to.x,pl.y+1,to.z);updSky();
const W=ART_W,H=Math.round(W/(portrait?.9:1.35)),ink=compM.uniforms.lInkA,fade=compM.uniforms.lFade,f=scene.fog,was_={ink:ink&&ink.value,near:f.near,far:f.far,fade:fade&&fade.value.clone()};
const grab=()=>{render();const src=$('c'),sh=Math.min(src.height,src.width*H/W),sw=sh*W/H,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(src,(src.width-sw)/2,(src.height-sh)*.42,sw,sh,0,0,W,H);return g.getImageData(0,0,W,H).data};
const view={W,H,season,day:S.day,shots:{}},shot=clearAir=>{if(clearAir&&area==='top'){f.near=Math.max(was_.near,34);f.far=Math.max(was_.far,95);if(fade)fade.value.set(38,70)}
 const inked=grab();if(ink)ink.value=0;const col=grab();if(ink)ink.value=was_.ink;f.near=was_.near;f.far=was_.far;if(fade)fade.value.copy(was_.fade);return{W,H,col,ink:inked}};
try{view.shots.air=shot(false);view.shots.clear=shot(true)}finally{if(ink)ink.value=was_.ink;f.near=was_.near;f.far=was_.far;hide.forEach((o,i)=>o.visible=was[i]);cam.position.copy(p);cam.lookAt(look);updSky();render()}
return view}
/* the picture in one style, mounted on a card with a caption */
function mountPainting(view,style){const{W,H}=view,pic=style.paint(view.shots[style.clearAir?'clear':'air']),out=document.createElement('canvas'),M_=18,FOOT=46;out.width=W+M_*2;out.height=H+M_+FOOT;const g=out.getContext('2d');
g.fillStyle='#fbf4e2';g.fillRect(0,0,out.width,out.height);g.drawImage(pic,M_,M_);
g.fillStyle='#6b4a34';g.textBaseline='middle';g.font=`700 24px ${STYLE.journal.hand},cursive`;g.fillText(`${SNAME[view.season]}, day ${view.day}`,M_,H+M_+FOOT/2);g.textAlign='right';g.fillText(S.ng?'— Erika':'— Gus',out.width-M_,H+M_+FOOT/2);
return out.toDataURL('image/jpeg',.74)}
let artStyleId=PAINTINGS[0].id;try{artStyleId=localStorage.getItem('fp64paint')||artStyleId}catch(e){}
/* a style marked plus is only in Erika's box, in New Game+ */
const paintStyles=()=>PAINTINGS.filter(s=>!s.plus||S.ng);
const paintStyle=()=>paintStyles().find(s=>s.id===artStyleId)||PAINTINGS[0];
const ART_KEPT=6;
if(document.fonts)document.fonts.load("700 22px 'Caveat'").catch(()=>{});
function paintAtEasel(){mode='busy';tgt=null;pl.vx=pl.vz=0;const q=rvA(pl.x,pl.z,1.15,-.35);easel.position.set(q.x,groundAt(q.x,q.z,pl.y),q.z);easel.rotation.y=CYAW-.45;easel.visible=true;pl.ang=Math.atan2(q.x-pl.x,q.z-pl.z);
for(let k=0;k<7;k++)after(.2+k*.22,()=>{sfx.sel();GUS.hop=.2;burst(q.x,easel.position.y+1.2,q.z,[0x6f94d6,0x86a85a,0xe8845f,0xf2c25c][k%4],4,{k:'petal',spd:1.2,up:1.5,life:.7})});
after(1.9,()=>{let data='',view=null;/* the first painting of New Game+ is in the new crayons */
const gift=!S.seen.crayon&&paintStyles().find(s=>s.plus),st=gift||paintStyle();try{view=captureView();data=mountPainting(view,st)}catch(e){console.error(e)}
if(!data){easel.visible=false;mode='play';hint('The paint will not stick today.',3);return}
if(gift){S.seen.crayon=1;artStyleId=st.id;try{localStorage.setItem('fp64paint',st.id)}catch(e){}}
const full=(S.art||[]).length>=ART_KEPT;S.art=[data,...(S.art||[])].slice(0,ART_KEPT);save(true);sfx.fanfare();
showArt(data,()=>{easel.visible=false;mode='play';if(!S.seen.art){S.seen.art=1;hint('Your painting is in the journal, under Club.',4)}else if(full)hint('The oldest painting came down to make room.',3.5)},{view,shown:st.id,done:{[st.id]:data}})})}
/* paintings hang in the journal, on the club page */
{const before=renderClub;renderClub=(grid,det)=>{before(grid,det);const w=grid.querySelector('.club');if(!w||!S.art||!S.art.length)return;const h=document.createElement('h3');h.textContent='Paintings';const list=document.createElement('div');list.className='pics';
S.art.forEach(d=>{const b=document.createElement('button'),i=document.createElement('img');i.src=d;i.alt='A painting';b.appendChild(i);b.addEventListener('click',()=>showArt(d));list.appendChild(b)});w.append(h,list)}}

/* what A does with nothing else to hand */
function hatAct(){if(!pl.gr||area!=='top')return null;
if(hatOn('wizard')&&S.q.spellDay!==S.day)return{k:'spot',sp:{label:'Spell',act:castSpell}};
if(hatOn('beret'))return{k:'spot',sp:{label:'Paint',act:paintAtEasel}};return null}
