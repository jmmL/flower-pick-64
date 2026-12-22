/* ===== mini-game panel, spring: frog choir, egg golf ===== */
const spot=o=>(SPOTS.push(Object.assign({r:1.6},o)),SPOTS[SPOTS.length-1]);
const here=s=>()=>season===s&&area==='top';
const prop=(parent,geo,mat,x,y,z)=>{const m=M(geo,mat);m.position.set(x,y,z);parent.add(m);return m};
const solid=(g,x,z,r,parent)=>{g.position.set(x,0,z);shad(g);ao(g,0,0,r,r,.4);parent.add(g);return g};
const mg=$('mgc'),mgx=mg.getContext('2d');
const MG={al:'',bl:'',a(){},b(){},tap(){},tick:null};
function openMg(o){mode='mg';tgt=null;pl.vx=pl.vz=0;Object.assign(MG,{al:'OK',bl:'Back',a(){},b:closeMg,tap(){},tick:null},o);$('mg').hidden=false;$('hint').hidden=true;$('mgt').textContent=o.title;mgNote(o.note||'');$('mgo').innerHTML='';$('mgA').textContent=MG.al;$('mgB').textContent=MG.bl}
function closeMg(){$('mg').hidden=true;MG.tick=null;mode='play'}
const mgNote=t=>$('mgs').textContent=t;
function mgChips(list,draw,pick){const box=$('mgo');box.innerHTML='';list.forEach((it,i)=>{const b=document.createElement('button'),c=document.createElement('canvas');c.width=c.height=96;draw(c.getContext('2d'),it);b.appendChild(c);b.setAttribute('aria-label',it.name||String(i+1));b.addEventListener('click',()=>{[...box.children].forEach(x=>x.classList.remove('sel'));b.classList.add('sel');pick(it,i)});box.appendChild(b)});if(box.firstChild)box.firstChild.classList.add('sel')}
$('mgA').addEventListener('click',()=>{if(mode==='mg')MG.a()});$('mgB').addEventListener('click',()=>{if(mode==='mg')MG.b()});
mg.addEventListener('pointerdown',e=>{if(mode!=='mg')return;const r=mg.getBoundingClientRect();MG.tap((e.clientX-r.left)/r.width*600,(e.clientY-r.top)/r.height*600)});
perFrame.push(dt=>{if(mode==='mg'&&MG.tick)MG.tick(dt)});
const note=(m,d,v=.1,inst='fl')=>{if(AC)INST[inst](m,at(d),.22,v,sfxBus,0)};

/* a caption for the games here: the game's own hint line is hidden outside free play */
const evBox=document.createElement('div');evBox.className='box';evBox.hidden=true;evBox.setAttribute('role','status');
evBox.style.cssText='position:fixed;left:50%;top:calc(max(10px,env(safe-area-inset-top)) + 112px);transform:translateX(-50%);width:min(340px,calc(100% - 24px));padding:7px 12px;text-align:center;font-size:17px;z-index:4;pointer-events:none';
const evText=document.createElement('div'),evMeter=document.createElement('div'),evFill=document.createElement('div');
evMeter.style.cssText='position:relative;height:18px;margin-top:6px;border:2px solid var(--cream);border-radius:7px;overflow:hidden;background:linear-gradient(90deg,#5a3c2c 80%,#b8402e 80%)';
evFill.style.cssText='position:absolute;left:0;top:0;bottom:0;background:var(--honey)';evMeter.appendChild(evFill);evBox.append(evText,evMeter);document.body.appendChild(evBox);
function caption(t,power){evBox.hidden=!t;if(evText.textContent!==t)evText.textContent=t;evBox.style.top=innerHeight<500?'max(8px,env(safe-area-inset-top))':'calc(max(10px,env(safe-area-inset-top)) + 112px)';evMeter.hidden=power==null;if(power!=null)evFill.style.width=Math.round(power*100)+'%'}
/* a bird or frog voice: one note that slides from f1 to f2 */
function tweet(d,f1,f2,len,v=.09,type='sine'){if(!AC)return;const t=at(d),o=osc(type,f1,t),g=gn(.0001,t);o.frequency.exponentialRampToValueAtTime(f2,t+len);g.gain.linearRampToValueAtTime(v,t+len*.2);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(sfxBus);o.start(t);o.stop(t+len+.02)}
/* little music notes that float up from a singer */
const noteT=ctex(64,64,g=>{g.font='bold 52px sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=7;g.strokeStyle='#3a241a';g.strokeText('\u266a',32,34);g.fillStyle='#fff6d0';g.fillText('\u266a',32,34)});
const floats=Array.from({length:14},()=>{const m=new T.Sprite(new T.SpriteMaterial({map:noteT,transparent:true,depthWrite:false}));m.visible=false;scene.add(m);return{m,t:0,o:0}});let floatI=0;
function puffNote(x,y,z){const f=floats[floatI++%floats.length];f.t=1.4;f.o=rand(0,6);f.m.position.set(x+rand(-.2,.2),y,z+rand(-.2,.2));f.m.scale.setScalar(.42);f.m.visible=true}
perFrame.push(dt=>floats.forEach(f=>{if(f.t<=0)return;f.t-=dt;f.m.position.y+=dt*.9;f.m.position.x+=Math.sin(now*4+f.o)*dt*.3;f.m.material.opacity=Math.min(1,f.t*1.6);if(f.t<=0)f.m.visible=false}));
/* coins in full once a day, so the games are for fun and not a money press */
const daily=key=>{if(q4()[key]===S.day)return false;q4()[key]=S.day;return true};

/* --- spring: the frog choir. Three little speckled frogs, sat on a speckled log. --- */
{const P={x:5.2,z:8.6},g=new T.Group(),speckle=(base,dot,n,r)=>ctex(64,64,c=>{c.fillStyle=base;c.fillRect(0,0,64,64);for(let i=0;i<n;i++){c.fillStyle=dot[i%dot.length];c.beginPath();c.arc(rnd()*64,rnd()*64,1+rnd()*r,0,7);c.fill()}});
const logM=L(0xffffff,{map:speckle('#8a6444',['#5a3c28','#5a3c28','#d8c090'],70,2.5)});prop(g,new T.CylinderGeometry(.38,.42,3,14),logM,0,.4,0).rotation.z=Math.PI/2;
for(const s of[-1,1])prop(g,new T.CircleGeometry(.39,16),L(0xd0a870),s*1.51,.4,0).rotation.y=s*Math.PI/2;
const fm=L(0xffffff,{map:speckle('#7ab848',['#3f7a30'],26,2.5)}),belly=L(0xf2e8b0),mouthM=B(0x7a2a30);
/* the log lies across the screen, facing the camera: local x is screen right, local z is towards you */
const frogs=[-.95,0,.95].map((x,i)=>{const f=new T.Group();prop(f,Sph(.3,14,10),fm,0,.2,0).scale.set(1,.85,1.05);
for(const s of[-1,1]){prop(f,Sph(.11,10,8),fm,s*.14,.46,.1);prop(f,Sph(.075,8,6),B(0xffffff),s*.14,.49,.17);prop(f,Sph(.042,8,6),eyeM,s*.14,.49,.235);prop(f,Sph(.11,8,6),fm,s*.27,.05,-.02).scale.set(1,.6,1.5)}
const throat=prop(f,Sph(.17,10,8),belly,0,.12,.16);throat.scale.set(1,.7,.7);const mouth=prop(f,Sph(.1,10,8),mouthM,0,.27,.285);mouth.scale.set(1.3,.14,.4);
f.position.set(x,.74,0);g.add(f);return{f,x,i,throat,mouth,in:0,t:0,croak:0}});
const bug=new T.Group();prop(bug,Sph(.11,10,8),Ph(0x3a241a,{shininess:80}),0,0,0).scale.z=1.3;for(const s of[-1,1])prop(bug,Sph(.09,8,6),B(0xeaf6ff,{transparent:true,opacity:.8}),s*.11,.09,0).scale.y=.25;bug.visible=false;g.add(bug);
prop(g,new T.CircleGeometry(1.35,28).rotateX(-Math.PI/2),Ph(0x5f96ac,{shininess:80}),0,.05,1.75);
prop(g,new T.TorusGeometry(1.4,.12,8,36).rotateX(Math.PI/2),L(0xb9ab8f),0,.06,1.75).scale.y=.6;
for(const [x,z,r] of[[-.8,2.3,.32],[.75,1.5,.26]])prop(g,new T.CircleGeometry(r,14,.4,5.5).rotateX(-Math.PI/2),L(0x6f9a4c),x,.07,z);
g.position.set(P.x,0,P.z);g.rotation.y=CYAW;shad(g);sprG.add(g);
const front=rvA(P.x,P.z,0,1.7),at3=(x,y,z)=>{const q=rvA(P.x,P.z,x,z);return new T.Vector3(q.x,y,q.z)},view={p:at3(0,3.3,6.4),l:at3(0,.75,.4)};
let game=null;
const reset=()=>frogs.forEach(o=>{o.in=0;o.t=0;o.croak=0;o.f.position.set(o.x,.74,0)});
const COUNT=['no','one','two','three'],frogsLeft=n=>`${COUNT[n]} little speckled frog${n===1?'':'s'}`;
const croak=(o,d)=>{after(d,()=>{if(season!=='spring')return;o.croak=.28;const q=o.f.getWorldPosition(new T.Vector3());puffNote(q.x,q.y+.8,q.z)});const f=[190,240,300][o.i];tweet(d,f,f*1.5,.09,.11,'square');tweet(d+.11,f*1.5,f*.9,.14,.1,'square')};
/* each line is sung by whoever is still on the log, one frog after another */
function singLine(text,notes){caption(text);const on=frogs.filter(o=>!o.in);notes.forEach((m,k)=>{note(m,k*.24,.08,'clar');if(on.length)croak(on[k%on.length],k*.24)})}
const stop=()=>{game=null;camOv=null;bug.visible=false;caption('');reset()};
function quit(){stop();closeMg();hint('The frogs will wait.',3)}
function feed(){const G0=game;if(!G0||G0.wait>0)return;const bx=bug.position.x,o=frogs.find(o=>!o.in&&Math.abs(o.x-bx)<.36);G0.snap=.2;
if(!o){G0.miss++;sfx.hmph();caption('Snap! Missed. Wait for the bug to be right by a frog.');G0.say=1.6;return}
o.in=1;o.t=0;G0.n--;G0.wait=2.6;G0.say=0;bug.visible=false;sfx.munch();caption('Yum! One hops into the pool, where it is nice and cool.');
after(1,()=>{if(game!==G0)return;sfx.pop();const q=o.f.getWorldPosition(new T.Vector3());burst(q.x,.3,q.z,0x9ad8ff,20,{spd:2,up:4})});
after(1.5,()=>{if(game!==G0)return;singLine(`Then there were ${frogsLeft(G0.n)}. Glub, glub!`,[79,76,72])});
if(!G0.n)after(3.4,async()=>{if(game!==G0)return;stop();closeMg();const c=daily('frogDay')?(G0.miss?10:20):0;S.coins+=c;sfx.fanfare();confetti(P.x,2,P.z,40);updHud();save(true);
await narrate(c?`Glug, glug! All three are splashing about. The choir pays you ${c} coins and a damp round of applause.`:'Glug, glug! All three are splashing about. What a concert!')})}
function start(){flowers.forEach(f=>{if(!f.hab&&!f.garden&&f.st!=='held'&&Math.hypot(f.x-P.x,f.z-P.z)<4.5){f.st='fade';f.t=0}});reset();game={t:0,n:3,miss:0,wait:3.2,say:0,snap:0};openMg({title:'',al:'Feed!',bl:'Stop',a:feed,b:quit});$('mg').hidden=true;camOv=view;
singLine('Three little speckled frogs, sat on a speckled log...',[72,76,79,79,81,79,76,72]);$('mgt').textContent='Frog choir'}
cv.addEventListener('pointerdown',()=>{if(game&&mode==='mg')feed()});
spot({x:front.x,z:front.z,r:2.2,label:'Sing',on:here('spring'),act:async()=>{if(!q4().frogsMet){q4().frogsMet=1;save();await say([['','Three little speckled frogs sit on a speckled log. The frog choir! They sing best on a full tummy.'],['','Tap when the bug is right by a frog, and that frog gets lunch.']]);endTalk()}start()}});
perFrame.push(dt=>{if(season!=='spring')return;
if(game){if(mode!=='mg'){stop()}else{HERO.g.visible=false;if(HERO===GUS)GUS.shadow.visible=false;
game.snap=Math.max(0,game.snap-dt);if(game.wait>0){game.wait-=dt;if(game.wait<=0&&game.n){bug.visible=true;caption('Tap when the bug is by a frog!')}}
else{game.t+=dt;bug.position.set(Math.sin(game.t*1.8)*1.4,1.38+Math.sin(game.t*9)*.07,.3);if(game.say>0){game.say-=dt;if(game.say<=0)caption('Tap when the bug is by a frog!')}}}}
frogs.forEach(o=>{o.croak=Math.max(0,o.croak-dt);const k=o.croak>0?Math.sin(o.croak/.28*Math.PI):0;o.mouth.scale.y=.14+k*.75;o.throat.scale.set(1+k*.55,.7+k*.5,.7+k*.55);
if(o.in){o.t=Math.min(1,o.t+dt*1.1);o.f.position.set(o.x*(1-o.t*.35),.74*(1-o.t)+Math.sin(o.t*Math.PI)*1.2-o.t*.22,o.t*1.75)}else o.f.position.y=.74+k*.08+Math.max(0,Math.sin(now*2+o.i*2.1)-.9)*1.4})});
onSeason.push(()=>{if(game){stop();closeMg()}else reset()})}

/* --- spring: egg golf, presided over by Barnaby, a very large Flemish rabbit --- */
/* Where it all happens: the rabbit, the painting table and the tee. Move TEE and everything follows. */
const TEE={x:-16,z:0},HOST='Barnaby';
const EGGCOL=['#f6b0c8','#9ad0f0','#fbe37a','#c0a8f0','#a8e0a0','#fff6e6'],PAINT=['#c8243c','#2f6fc0','#2f8a4c','#7a3ab0','#e07818','#fffaf0'],FOILC=['#e8c050','#70a8e8','#e87098'];
function eggPath(c,x,y,r){c.beginPath();c.moveTo(x,y-r*1.3);c.bezierCurveTo(x+r*.7,y-r*1.3,x+r,y-r*.35,x+r,y+r*.2);c.bezierCurveTo(x+r,y+r*.8,x+r*.55,y+r*1.1,x,y+r*1.1);c.bezierCurveTo(x-r*.55,y+r*1.1,x-r,y+r*.8,x-r,y+r*.2);c.bezierCurveTo(x-r,y-r*.35,x-r*.7,y-r*1.3,x,y-r*1.3);c.closePath()}
/* a flower stencil: the flower's shape, painted in one colour */
const stencils={};
function stencil(id,col){const key=id+col;if(!stencils[key]){const k=document.createElement('canvas');k.width=k.height=120;drawIcon(k,SPI[id],false);const c=k.getContext('2d');c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,120,120);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<60;i++){c.beginPath();c.arc((i*47)%120,(i*71)%120,1.6,0,7);c.fill()}stencils[key]=k}return stencils[key]}
/* one hit, one crack; a really battered egg loses bits of shell */
function drawEgg(c,egg,dmg=0){c.save();eggPath(c,300,300,190);c.fillStyle=egg.col;c.fill();c.clip();
egg.marks.forEach(m=>c.drawImage(stencil(m.id,m.col),m.x-60,m.y-60,120,120));
const sh=c.createRadialGradient(230,190,20,300,320,300);sh.addColorStop(0,'rgba(255,255,255,.4)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(60,30,20,.35)');c.fillStyle=sh;c.fillRect(0,0,600,600);
let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;c.strokeStyle='#5a3a2a';c.lineWidth=4;c.lineJoin='round';
for(let i=0;i<dmg;i++){let x=170+R()*260,y=130+R()*340;c.beginPath();c.moveTo(x,y);for(let k=0;k<5;k++){x+=R()*76-38;y+=R()*64-22;c.lineTo(x,y)}c.stroke();if(i>=5){c.fillStyle='#fbf0d8';c.beginPath();for(let k=0;k<7;k++){const a=k*.9,r=12+R()*26;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.closePath();c.fill();c.stroke()}}
c.restore();eggPath(c,300,300,190);c.lineWidth=8;c.strokeStyle='#3a241a';c.stroke()}
/* crinkly foil over the egg: k runs from 0 (bare) to 1 (all wrapped) */
function drawFoil(c,col,k){let s=11;const R=()=>(s=s*16807%2147483647)/2147483647,X=8,Y=10,pt=[];for(let j=0;j<=Y;j++)for(let i=0;i<=X;i++)pt.push([100+i*400/X+R()*36-18,45+j*470/Y+R()*36-18]);
const tri=[];for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const a=j*(X+1)+i;tri.push([a,a+1,a+X+2],[a,a+X+2,a+X+1])}
c.save();eggPath(c,300,300,196);c.clip();c.lineWidth=1.5;tri.forEach((t,n)=>{const order=(n*67)%tri.length;const shade=R();if(order/tri.length>=k)return;c.beginPath();t.forEach(i=>c.lineTo(pt[i][0],pt[i][1]));c.closePath();c.fillStyle=col;c.fill();c.fillStyle=shade<.5?`rgba(255,255,240,${.75-shade})`:`rgba(90,60,20,${(shade-.5)*.8})`;c.fill();c.strokeStyle='rgba(255,255,255,.55)';c.stroke()});c.restore();
if(k>=1){eggPath(c,300,300,196);c.lineWidth=8;c.strokeStyle='#3a241a';c.stroke()}}
const crinkle=()=>{if(AC)for(let i=0;i<9;i++)nz(at(i*.09+Math.random()*.04),.05,.14,'highpass',3500+Math.random()*3000,1,sfxBus)};
function paintEgg(){return new Promise(done=>{const egg={col:EGGCOL[0],marks:[]},ids=Object.keys(S.journal);let st=ids[0],ink=PAINT[0];
const draw=()=>{mgx.clearRect(0,0,600,600);drawEgg(mgx,egg)};
function wrap(){let k=0;crinkle();openMg({title:'Wrap it up',note:'Scrunch, scrunch. Nobody peeks until the end!',al:'Tee off!',bl:'Back',a:()=>{closeMg();done(egg)},b:paint,tick:dt=>{if(k>=1)return;k=Math.min(1,k+dt*.8);draw();drawFoil(mgx,FOILC[0],k)}});draw()}
function paint(){openMg({title:'Paint your egg',note:ids.length?'Pick a colour and a flower stencil, then tap the egg.':'No stencils yet! Collect flowers to stamp them. You can still colour your egg.',al:'Wrap it!',bl:'Egg colour',
a:wrap,b:()=>{egg.col=EGGCOL[(EGGCOL.indexOf(egg.col)+1)%EGGCOL.length];draw()},tap:(x,y)=>{if(!st||Math.hypot(x-300,(y-290)/1.25)>200)return;egg.marks.push({id:st,col:ink,x,y});if(egg.marks.length>24)egg.marks.shift();sfx.ok();draw()}});
if(ids.length){mgChips(ids.map(id=>SPI[id]),(c,s)=>drawIcon({width:96,getContext:()=>c},s,false),s=>st=s.id);st=ids[0];
const row=document.createElement('div');row.style.cssText='display:flex;gap:4px;width:100%;justify-content:center;padding:2px 0';PAINT.forEach((col,i)=>{const b=document.createElement('button');b.style.background=col;b.setAttribute('aria-label',['Red','Blue','Green','Purple','Orange','White'][i]+' paint');if(col===ink)b.className='sel';b.addEventListener('click',()=>{ink=col;[...row.children].forEach(x=>x.classList.toggle('sel',x===b))});row.appendChild(b)});$('mgo').prepend(row)}
draw()}
paint()})}

const foilG=(()=>{const g=new T.IcosahedronGeometry(.36,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.09*Math.sin(x*41+y*23)+.07*Math.sin(z*37-x*17);p.setXYZ(i,x*f,y*f*1.25,z*f)}g.computeVertexNormals();return g})();
const eggs=FOILC.map(col=>{const c=new T.Color(col),m=M(foilG,Ph(c,{shininess:140,specular:0xffffff,flatShading:true,emissive:c,emissiveIntensity:.18}));m.visible=false;m.castShadow=true;scene.add(m);return m});
const clubs=[0,1,2].map(()=>{const g=new T.Group();prop(g,new T.CylinderGeometry(.035,.035,1.4,6),L(0x8b6b4c),0,.7,0);prop(g,new T.BoxGeometry(.34,.14,.14),Ph(0xbbbbcc),.13,.05,0);g.visible=false;g.rotation.order='YXZ';scene.add(g);return g});
const arrow=new T.Group();const arrowM=B(0xfff6e6,{depthTest:false,transparent:true,opacity:.9});prop(arrow,new T.BoxGeometry(.26,.04,2),arrowM,0,0,1.7).renderOrder=4;prop(arrow,new T.ConeGeometry(.5,.8,3).rotateX(Math.PI/2),arrowM,0,0,3.1).renderOrder=4;arrow.visible=false;scene.add(arrow);
let G=null;const GOAL=16,START=TEE.x,golfCam={p:new T.Vector3(),l:new T.Vector3()};
/* a flag at the start, one at the finish, and a chequered line to cross */
const course=new T.Group();course.visible=false;scene.add(course);
[[START-1.2,0x86a85a],[GOAL,0xe0604c]].forEach(([x,col])=>{for(const z of x>0?[-6,6]:[TEE.z-5]){const f=new T.Group();prop(f,new T.CylinderGeometry(.06,.06,2.6,6),L(0xfff6e6),0,1.3,0);prop(f,new T.BoxGeometry(.05,.6,1),L(col),0,2.25,.52);f.position.set(x,0,z);shad(f);course.add(f)}});
for(let i=0;i<24;i++)for(let j=0;j<2;j++){const sq=prop(course,new T.PlaneGeometry(.5,.5).rotateX(-Math.PI/2),B((i+j)%2?0x3a241a:0xfff6e6),GOAL+j*.5,.05,-5.75+i*.5)}
const golfLabel=()=>!G||G.turn?'':G.st==='aim'?'Swing':G.st==='power'?'Hit!':'';
const onGreen=()=>G&&mode==='golf';
function golfStart(egg){const names=[HERO.name,MAG.name,PART.name];
G={egg,names,b:names.map((n,i)=>({x:START,z:TEE.z+[0,-3.2,3.2][i],vx:0,vz:0,hits:0,bumps:0,a:Math.PI/2,stuck:0,px:START})),turn:0,st:'aim',t:0,a:Math.PI/2,p:0,quit:0,msg:''};
mode='golf';tgt=null;holding=false;area='top';camOv=golfCam;course.visible=true;eggs.forEach(e=>e.visible=true);golfTurn();golfFrame(0);snapCam()}
function golfTurn(){const b=G.b[G.turn];G.st='aim';G.t=0;G.a=Math.atan2(GOAL+3-b.x,-b.z*.5);if(G.turn){const stuck=b.hits&&b.x-b.px<3;b.stuck=stuck?b.stuck+1:0;G.aim=G.a+rand(-.3,.3)+(b.stuck%2?(Math.random()<.5?-1:1)*rand(.5,1.1):0);G.pw=rand(.42,.76)}b.px=b.x}
function golfHit(a,p){const b=G.b[G.turn],v=5+p*19;b.a=a;b.vx=Math.sin(a)*v;b.vz=Math.cos(a)*v;b.hits++;if(p>.8)b.bumps++;G.st='roll';G.t=0;G.msg='';arrow.visible=false;
if(AC){nz(at(0),.09,.3,'bandpass',1500,1,sfxBus);if(p>.8)nz(at(.02),.18,.2,'highpass',3000,1,sfxBus)}burst(b.x,.4,b.z,0xffffff,8,{spd:2,up:2,life:.4,sz:.7})}
function golfA(){if(!G||G.turn)return;if(G.st==='aim'){G.st='power';G.t=0;sfx.sel()}else if(G.st==='power')golfHit(G.a,G.p)}
function golfStop(){if(!G)return;if(!G.turn&&G.st==='power'){G.st='aim';sfx.close();return}if(G.quit>0){golfClear();hint('Egg golf put away for now.',3)}else{G.quit=2.5;sfx.sel()}}
function golfClear(){G=null;camOv=null;mode='play';course.visible=false;eggs.forEach(e=>e.visible=false);clubs.forEach(c=>c.visible=false);arrow.visible=false;caption('');
NPCS().forEach(k=>{k.st='base';k.x=k.bx;k.z=k.bz;k.mv=0});pl.x=FRONT.x;pl.z=FRONT.z;pl.y=groundAt(pl.x,pl.z,0);snapCam()}
function golfEnd(w){const me=G.b[0],egg=G.egg,hits=me.hits,dmg=me.hits+me.bumps,names=G.names;golfClear();const win=w===0,first=win&&daily('golfDay'),prize=first?40:5;
S.coins+=prize;if(win){q4().golfWins=(q4().golfWins||0)+1;sfx.fanfare();confetti(pl.x,3,pl.z,50)}else sfx.coin();updHud();save(true);
const verdict=dmg<=1?'Barely a scratch!':dmg<=3?'Just a few little cracks. Still a beautiful egg!':dmg<=5?'Quite a few cracks, but holding together.':dmg<=7?'Rather battered, but still an egg.':'Oh dear. More crack than egg.';
let k=1,opening=false,done=false;
openMg({title:win?'You win!':`${names[w]} wins!`,note:`${HOST} declares ${win?'you':names[w]} the winner. You hit your egg ${hits} time${hits===1?'':'s'}. Unwrap it to see how it survived.`,al:'Unwrap',bl:'Close',b:closeMg,
a:()=>{if(done){closeMg();return}if(!opening){opening=true;crinkle()}},
tick:dt=>{if(!opening||done)return;k=Math.max(0,k-dt*.8);mgx.clearRect(0,0,600,600);drawEgg(mgx,egg,dmg);drawFoil(mgx,FOILC[0],k);if(!k){done=true;sfx.magic();mgNote(`${HOST} peers through the monocle. ${verdict} You get ${prize} coins.`);$('mgA').textContent=MG.al='Done'}}});
mgx.clearRect(0,0,600,600);drawFoil(mgx,FOILC[0],1)}
function golfRoll(b,dt){const n=Math.ceil(dt/.008);for(let i=0;i<n;i++){const d=dt/n;b.x+=b.vx*d;b.z+=b.vz*d;const k=Math.pow(.2,d);b.vx*=k;b.vz*=k;
for(const c of cols){if(c.pass||c.off||c.s)continue;const ox=b.x-c.x,oz=b.z-c.z,od=Math.hypot(ox,oz),r=c.r+.3;if(od<r&&od>0){const nx=ox/od,nz_=oz/od,v=b.vx*nx+b.vz*nz_;b.x=c.x+nx*r;b.z=c.z+nz_*r;if(v<0){b.vx-=1.7*v*nx;b.vz-=1.7*v*nz_;if(v<-7){b.bumps++;sfx.land();if(!G.turn)G.msg='Bonk! That will have cracked it.'}}}}
if(Math.hypot(b.x-POND.x,b.z-POND.z)<POND.r){sfx.pop();burst(b.x,.3,b.z,0x9ad8ff,20,{spd:2,up:5});b.x=POND.x-1;b.z=POND.z-POND.r-1;b.vx=b.vz=0;if(!G.turn)G.msg='Splosh! Fished out onto the bank.'}
const rr=Math.hypot(b.x,b.z);if(rr>20.5){const nx=b.x/rr,nz_=b.z/rr;b.x=nx*20.5;b.z=nz_*20.5;const v=b.vx*nx+b.vz*nz_;if(v>0){b.vx-=1.4*v*nx;b.vz-=1.4*v*nz_}}}}
function golfFrame(dt){let b=G.b[G.turn];G.t+=dt;G.quit=Math.max(0,G.quit-dt);
if(G.st==='aim'){if(!G.turn){const turnKey=(keys.arrowleft||keys.a?1:0)-(keys.arrowright||keys.d?1:0);G.a+=turnKey*dt*1.6}else{G.a=G.aim;if(G.t>.7)golfHit(G.aim,G.pw)}}
if(G.st==='power')G.p=.5-.5*Math.cos(G.t*3);
if(G.st==='roll'){golfRoll(b,G.turn?dt*1.6:dt);
if(b.x>=GOAL){golfEnd(G.turn);return}
if(Math.hypot(b.vx,b.vz)<.6&&G.t>.3){b.vx=b.vz=0;G.turn=(G.turn+1)%3;golfTurn();b=G.b[G.turn]}}
G.b.forEach((o,i)=>{const e=eggs[i],y=groundAt(o.x,o.z,0);e.position.set(o.x,y+.4,o.z);if(Math.hypot(o.vx,o.vz)>.3){e.rotation.x+=o.vz*dt*2;e.rotation.z-=o.vx*dt*2}
/* each golfer walks along beside their egg with a club, and swings it on their turn */
const up=i===G.turn&&G.st!=='roll',a=up?G.a:o.a,side=i===G.turn?1.4:i===2?-1.6:1.6,sx=o.x-Math.sin(a)*(up?.2:.6)+Math.cos(a)*side,sz=o.z-Math.cos(a)*(up?.2:.6)-Math.sin(a)*side,sy=groundAt(sx,sz,0),swing=up?(G.st==='power'?-G.p*1.4:0):i===G.turn&&G.t<.5?1.1*(1-G.t*2):0,cl=clubs[i];
cl.visible=true;cl.position.set(sx-Math.cos(a)*.5,sy+.05,sz+Math.sin(a)*.5);cl.rotation.set(swing,a,0);
const k=[null,MAG,PART][i];if(k){const far=Math.hypot(sx-k.x,sz-k.z);k.st='cut';const step=Math.min(1,dt*(far>.3?5:12));k.x+=(sx-k.x)*step;k.z+=(sz-k.z)*step;k.mv=far>.3?1:0;k.ph+=far>.3?dt*11:0;k.ang=a-Math.PI/2*(far>.3?0:1);k.g.visible=true;k.g.position.set(k.x,groundAt(k.x,k.z,0),k.z);k.g.rotation.y=k.ang}
else{pl.x=sx;pl.z=sz;pl.y=sy;pl.ang=a-Math.PI/2;pl.vx=pl.vz=0;HERO.g.position.set(sx,sy,sz);HERO.g.rotation.y=pl.ang}});
const y=groundAt(b.x,b.z,0),a=G.st==='roll'?b.a:G.a,fx=Math.sin(a),fz=Math.cos(a);
arrow.visible=!G.turn&&G.st!=='roll';arrow.position.set(b.x,y+.14,b.z);arrow.rotation.y=G.a;arrow.scale.set(1,1,G.st==='power'?.5+G.p:1);
golfCam.l.set(b.x+fx*3.5,y+.3,b.z+fz*3.5);golfCam.p.set(b.x-fx*6,y+9.5,b.z-fz*6);
const togo=Math.max(1,Math.round(GOAL-b.x));
caption(G.quit>0?'Tap Stop again to give up the game.':G.turn?`${G.names[G.turn]} takes a swing...`:G.st==='aim'?(G.msg||`Hit ${b.hits+1}, ${togo} paces to go. Drag to aim, then Swing.`):G.st==='power'?(G.p>.8?'Whopper! That will crack the shell.':'Hit! when the bar is where you want it.'):(G.msg||'Wheee!'),!G.turn&&G.st==='power'?G.p:null)}
perFrame.push(dt=>{if(onGreen())golfFrame(dt);else if(G){const m=mode;golfClear();mode=m}});
{let drag=null;cv.addEventListener('pointerdown',e=>{if(onGreen()){drag=e.clientX;try{cv.setPointerCapture(e.pointerId)}catch(_){}}});cv.addEventListener('pointermove',e=>{if(drag==null)return;if(onGreen()&&!G.turn&&G.st==='aim'){G.a-=(e.clientX-drag)/SW*2.4;G.msg=''}drag=e.clientX});const end=()=>drag=null;cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end)}
onSeason.push(()=>{if(G)golfClear()});
/* the rabbit: a Flemish Giant in a waistcoat, bigger than any of the players, sitting up to judge */
const RAB={x:TEE.x-.9,z:TEE.z+2},FRONT=rvA(RAB.x,RAB.z,-.7,1.6);
const rabbit=new T.Group(),rHead=new T.Group(),rEars=[],rNose=new T.Group(),rBody=new T.Group();
{const fur=L(0xa98260),dark=L(0x8a6648),pale=L(0xf2e6d2),pink=L(0xe8a8a4),vest=L(0x3f7a58),red=L(0xd8483a),gold=Ph(0xf2c25c,{shininess:110,specular:0xffffff,emissive:0x553300,emissiveIntensity:.4});
const ball=(par,r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=prop(par,Sph(r,18,14),m,x,y,z);o.scale.set(sx,sy,sz);return o};
rabbit.add(rBody);ball(rBody,.95,fur,0,.98,-.1,1,1.06,.95);ball(rBody,.66,pale,0,.9,.38,.92,1.1,.7);
for(const s of[-1,1]){ball(rabbit,.55,dark,s*.68,.55,-.15,.8,1,1.15);ball(rabbit,.3,fur,s*.6,.16,.62,.95,.55,1.8);for(const t of[-.11,.11])ball(rabbit,.09,pale,s*.6+t,.15,1.14);
ball(rBody,.2,fur,s*.4,.98,.82,.85,1.5,.85);ball(rBody,.15,pale,s*.38,.72,.9)}
ball(rabbit,.34,pale,0,.6,-1.04);
/* waistcoat, with buttons, a red bow tie and the judge's rosette */
const coat=prop(rBody,new T.CylinderGeometry(.7,.98,.8,24,1,true,.55,Math.PI*2-1.1),L(0x3f7a58,{side:T.DoubleSide}),0,1.14,-.06);coat.scale.z=.98;
for(const y of[.92,1.14,1.36])ball(rBody,.055,gold,-.4,y,.79-(y-.92)*.2);
for(const s of[-1,1]){const w=prop(rBody,new T.ConeGeometry(.17,.34,4),red,s*.17,1.68,.76);w.rotation.z=s*Math.PI/2}ball(rBody,.09,red,0,1.68,.8);
prop(rBody,new T.CircleGeometry(.17,14),red,.5,1.3,.82).rotation.y=.45;prop(rBody,new T.CircleGeometry(.08,12),gold,.505,1.3,.835).rotation.y=.45;
for(const s of[-1,1])prop(rBody,new T.PlaneGeometry(.1,.3),red,.5+s*.07,1.06,.84).rotation.set(0,.45,s*.25);
rHead.position.set(0,2.08,.12);rBody.add(rHead);ball(rHead,.56,fur,0,.1,0,1,.95,.95);ball(rHead,.34,fur,0,-.26,.22,1.35,.8,1);/* the dewlap */
for(const s of[-1,1]){ball(rHead,.2,pale,s*.15,-.08,.46,1,.85,.75);ball(rHead,.14,pale,s*.27,.22,.42,1,1,.55);ball(rHead,.085,eyeM,s*.27,.22,.5);ball(rHead,.028,B(0xffffff),s*.27+.03,.26,.575);
for(const y of[-.06,-.14])prop(rHead,new T.BoxGeometry(.42,.012,.012),pale,s*.5,y,.5).rotation.z=s*(y+.1)*3;
const ear=new T.Group();ear.position.set(s*.24,.5,-.05);ear.rotation.z=-s*.2;rHead.add(ear);ball(ear,.2,fur,0,.55,0,.95,3.1,.5);ball(ear,.12,pink,0,.55,.07,.9,3.8,.4);ball(ear,.1,dark,0,1.1,0,1.1,1,.55);rEars.push(ear)}
rNose.position.set(0,.02,.62);rHead.add(rNose);ball(rNose,.075,pink,0,0,0,1.2,.8,.7);prop(rHead,new T.BoxGeometry(.09,.11,.04),B(0xfff8ee),0,-.22,.6);
/* a gold monocle on a ribbon */
prop(rHead,new T.TorusGeometry(.135,.018,8,24),gold,.27,.22,.6);prop(rHead,new T.BoxGeometry(.012,.6,.012),L(0x3a241a),.45,-.08,.52).rotation.z=.2}
rabbit.scale.setScalar(1.15);rabbit.position.set(RAB.x,groundAt(RAB.x,RAB.z,0),RAB.z);rabbit.rotation.y=CYAW;shad(rabbit);ao(rabbit,0,0,1.3,1.2,.4);sprG.add(rabbit);
cols.push({x:RAB.x,z:RAB.z,r:1,get off(){return season!=='spring'}});
{const before=clearOf;clearOf=(x,z,pad)=>Math.hypot(x-RAB.x,z-RAB.z)>pad+2.2&&before(x,z,pad)}
/* breathing, a twitching nose, an ear that flicks, and a head that follows whoever it is watching */
perFrame.push(dt=>{if(season!=='spring')return;const b=1+Math.sin(now*1.7)*.012;rBody.scale.set(1,b,1);rNose.scale.setScalar(1+Math.max(0,Math.sin(now*9))*.18*(Math.sin(now*.9)>0?1:0));
rEars[1].rotation.x=Math.max(0,Math.sin(now*.7)-.92)*5*Math.sin(now*22);rEars[0].rotation.x=Math.sin(now*1.1)*.05;
const o=G?G.b[G.turn]:pl;let a=Math.atan2(o.x-RAB.x,o.z-RAB.z)-CYAW;a=Math.atan2(Math.sin(a),Math.cos(a));const want=Math.hypot(o.x-RAB.x,o.z-RAB.z)<14?clamp(a,-.6,.6):0;rHead.rotation.y+=(want-rHead.rotation.y)*Math.min(1,dt*3)});
{const P=rvA(RAB.x,RAB.z,1.8,.8),g=new T.Group();prop(g,new T.BoxGeometry(1.8,.1,.8),L(0xb88a5a),0,.8,0);for(const x of[-.8,.8])prop(g,new T.BoxGeometry(.1,.8,.7),L(0x8b6b4c),x,.4,0);
EGGCOL.slice(0,4).forEach((c,i)=>prop(g,Sph(.14,12,10),Ph(new T.Color(c).getHex(),{shininess:70}),-.6+i*.4,1.03,0).scale.y=1.3);
const signT=ctex(256,64,c=>{c.fillStyle='#fbefd6';c.fillRect(0,0,256,64);c.strokeStyle='#3a241a';c.lineWidth=5;c.strokeRect(3,3,250,58);c.fillStyle='#c4523f';c.font='36px "Lilita One",sans-serif';c.textAlign='center';c.fillText('EGG GOLF',128,45,236)});
prop(g,new T.PlaneGeometry(1.4,.35),L(0xffffff,{map:signT}),0,.55,.42);g.position.y=0;g.rotation.y=CYAW;solid(g,P.x,P.z,1,sprG);
spot({x:FRONT.x,z:FRONT.z,r:1.9,label:'Egg golf',on:()=>spring()&&area==='top',act:async()=>{
if(!kidsHere()){await say([[HOST,'Eggs are judged in daylight, my dear. Come back when everyone is up.']]);endTalk();return}
camOv={p:new T.Vector3(RAB.x-7.5,4.6,RAB.z-.5),l:new T.Vector3(RAB.x,.4,RAB.z-.5)};
const i=await ask(HOST,'Welcome to the Easter egg games! I am Barnaby, and I shall preside. Paint an egg, I wrap it in shiny foil, and you all whack it across the island.',['Paint an egg','What are the rules?','Not now']);
if(i===1){await say([[HOST,'Start at the green flag and get over the chequered line. You take turns.'],[HOST,'Every hit is a crack. Great big whacks and bonking into trees crack it even more.'],[HOST,'Your stencils are the flowers in your journal. I do admire a well-painted egg.']]);endTalk();camOv=null;return}
endTalk();camOv=null;if(i===0)golfStart(await paintEgg())}})}
