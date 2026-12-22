/* ===== mini-game panel, winter robin, spring: frogs, flooded nest, egg golf ===== */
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

/* --- winter: a robin singing on the garden post --- */
{const post=new T.Group();prop(post,new T.CylinderGeometry(.09,.11,1.1,8),L(0x8b6b4c),0,.55,0);prop(post,Sph(.14,10,8),L(0xfbf8f2),0,1.12,0).scale.y=.4;
const bird=robin.clone();bird.visible=true;bird.scale.setScalar(1.7);bird.position.set(0,1.4,0);bird.rotation.y=CYAW+.5;post.add(bird);solid(post,-8.6,-6.2,.4,scene);
let t=2;const sing=()=>{[84,88,86,91,88,84].forEach((m,i)=>note(m,i*.17+(i>2?.12:0),.07,'fl'));burst(-8.6,2.1,-6.2,[0xfff6d0,0xffc0b0],8,{spd:.6,up:1.4,life:1.2,g:-.5,sz:.8})};
onSeason.push(s=>post.visible=s==='winter');
perFrame.push(dt=>{if(season!=='winter'||mode!=='play'||area!=='top'||isNight())return;t-=dt;const d=Math.hypot(pl.x+8.6,pl.z+6.2);bird.position.y=1.4+(t>6?Math.abs(Math.sin(now*9))*.06:0);if(t<=0){t=7;if(d<12)sing()}});
spot({x:-8.6,z:-6.2,r:1.7,label:'Listen',on:here('winter'),act:()=>{sing();narrate(pickOne(['The robin puffs out its red chest and sings, just for you.','Tweedle-ee! The robin says winter is not so bad with company.','The robin finishes its song and waits for applause. You clap your paws.']))}})}

/* --- spring: three little speckled frogs on a speckled log --- */
{const P={x:5.2,z:8.6},g=new T.Group(),speck=ctex(64,64,c=>{c.fillStyle='#8a6444';c.fillRect(0,0,64,64);for(let i=0;i<70;i++){c.fillStyle=i%3?'#5a3c28':'#d8c090';c.beginPath();c.arc(rnd()*64,rnd()*64,1+rnd()*2.5,0,7);c.fill()}});
const log=prop(g,new T.CylinderGeometry(.38,.42,2.9,14),L(0xffffff,{map:speck}),0,.4,0);log.rotation.z=Math.PI/2;
const fskin=ctex(32,32,c=>{c.fillStyle='#7ab848';c.fillRect(0,0,32,32);for(let i=0;i<14;i++){c.fillStyle='#3f7a30';c.beginPath();c.arc(rnd()*32,rnd()*32,1+rnd()*2,0,7);c.fill()}}),fm=L(0xffffff,{map:fskin});
const frogs=[-.9,0,.9].map(x=>{const f=new T.Group();prop(f,Sph(.27,14,10),fm,0,.18,0).scale.set(1,.8,1.1);for(const s of[-1,1]){prop(f,Sph(.1,10,8),fm,s*.13,.4,.12);prop(f,Sph(.05,8,6),eyeM,s*.13,.42,.2);prop(f,Sph(.1,8,6),fm,s*.25,.06,-.05).scale.set(1,.6,1.5)}prop(f,Sph(.17,10,8),L(0xf2e8b0),0,.12,.14).scale.set(1,.7,.7);f.position.set(x,.72,0);f.rotation.y=CYAW;g.add(f);return{f,x,in:0,t:0}});
const bug=prop(g,Sph(.09,8,6),B(0x3a241a),0,1.7,0);bug.visible=false;
prop(g,new T.CircleGeometry(1.25,28).rotateX(-Math.PI/2),Ph(0x5f96ac,{shininess:80}),0,.04,1.7);
g.position.set(P.x,0,P.z);shad(g);sprG.add(g);
let game=null;const reset=()=>frogs.forEach(o=>{o.in=0;o.t=0;o.f.position.set(o.x,.72,0)});
const words=n=>['No speckled frogs left on the log. Splish!','One little speckled frog, all alone on the log.','Two little speckled frogs, sat on the speckled log.','Three little speckled frogs, sat on the speckled log.'][n];
const tune=()=>[[72,0],[72,.22],[72,.44],[76,.66],[79,1],[79,1.22],[77,1.55],[76,1.77],[74,1.99],[72,2.33]].forEach(([m,d])=>note(m,d,.09,'clar'));
spot({x:P.x,z:P.z-.9,r:1.9,label:'Sing',on:()=>spring()&&area==='top'&&!game,act:async()=>{await say([['','Three little speckled frogs sit on a speckled log, waiting for lunch.'],['','Press A just as the bug passes a frog. A fed frog is a happy frog, and hops into the cool pool!']]);endTalk();reset();game={t:0,n:3,miss:0};bug.visible=true;tune();hint(words(3),4)}});
const feed=spot({x:P.x,z:P.z-.9,r:4,label:'Feed!',on:()=>spring()&&!!game,act:()=>{const bx=bug.position.x,o=frogs.find(o=>!o.in&&Math.abs(o.x-bx)<.3);
if(!o){game.miss++;sfx.hmph();hint('Snap! Missed. Wait for the bug to reach a frog.',2);return}o.in=1;o.t=0;game.n--;sfx.munch();sfx.pop();tune();hint(words(game.n),3.5);
if(!game.n){const miss=game.miss;game=null;bug.visible=false;after(1.8,async()=>{const first=!q4().frogs;q4().frogs=1;const c=miss?10:20;S.coins+=c;sfx.fanfare();confetti(P.x,2,P.z,40);updHud();save(true);await narrate(`Glug, glug! All three are splashing about. They leave you ${c} coins${first?' and a very damp thank-you':''}.`);reset()})}}});
perFrame.push(dt=>{if(!spring())return;if(game){game.t+=dt;bug.position.set(Math.sin(game.t*2.1)*1.35,1.35+Math.sin(game.t*9)*.08,.15);if(Math.hypot(pl.x-P.x,pl.z-P.z)>5){game=null;bug.visible=false;reset()}}
frogs.forEach(o=>{if(o.in){o.t=Math.min(1,o.t+dt*1.6);o.f.position.set(o.x*(1-o.t*.4),.72*(1-o.t)+Math.sin(o.t*Math.PI)*1.2-o.t*.12,o.t*1.7)}else o.f.position.y=.72+Math.max(0,Math.sin(now*2+o.x*3)-.85)*1.2})});
onSeason.push(()=>{game=null;bug.visible=false;reset()})}

/* --- spring: the robin's nest is flooding. Gophers dig drains. --- */
{const N={x:12.6,z:2.2},g=new T.Group();prop(g,new T.CylinderGeometry(.1,.16,.8,8),trunkM,0,.4,0);prop(g,new T.TorusGeometry(.3,.13,8,16).rotateX(Math.PI/2),L(0x9a7a4a),0,.85,0);
[[-.08,0],[.1,.05],[0,-.1]].forEach(([x,z])=>prop(g,Sph(.08,10,8),Ph(0x9ad0e8),x,.9,z).scale.y=1.3);solid(g,N.x,N.z,.6,sprG);
const water=prop(sprG,new T.CircleGeometry(2.2,32).rotateX(-Math.PI/2),Ph(0x6a9ab4,{transparent:true,opacity:.8,shininess:120}),N.x,.06,N.z);
const bird=robin.clone();bird.visible=true;bird.scale.setScalar(1.6);sprG.add(bird);
const D=[[15.4,2],[17.6,1.4],[19.8,.9]],dug=()=>q4().drain||0;
const trench=D.map(([x,z],i)=>{const t=prop(sprG,new T.BoxGeometry(2.5,.05,.55),L(0x6a4a32),x-1.1,.07,z+.15);t.rotation.y=.24;return t});
const marks=D.map(([x,z])=>prop(sprG,Sph(.45,14,8),digM,x,0,z));marks.forEach(m=>m.scale.y=.5);
const show=()=>{const n=dug();trench.forEach((t,i)=>t.visible=i<n);marks.forEach((m,i)=>m.visible=i>=n);const k=1-n/3;water.visible=k>0;water.scale.setScalar(.35+.65*k)};
onSeason.push(show);
perFrame.push(()=>{if(!spring())return;const done=dug()>=3,a=now*(done?.7:4),r=done?.25:1.1;bird.position.set(N.x+Math.cos(a)*r,done?1.2+Math.abs(Math.sin(now*3))*.08:1.7+Math.sin(now*7)*.25,N.z+Math.sin(a)*r);bird.rotation.y=done?CYAW:-a});
spot({x:N.x-1.6,z:N.z-.6,r:2,label:'Robin',on:here('spring'),act:async()=>{if(dug()>=3){[84,88,91,88,86,91,93].forEach((m,i)=>note(m,i*.15,.08));await narrate('The robin sings you its very best song. The eggs are warm and dry.');return}
q4().robinAsk=1;save();await say([['','Peep! Peep! The robin is in a flap. All this spring rain is filling up the hollow, and the water is nearly at the nest!'],['','Water runs downhill, and you are very good at digging. Dig a drain to the sea, one mound at a time.']]);endTalk()}});
D.forEach(([x,z],i)=>spot({x,z,r:1.3,label:'Dig',on:()=>spring()&&area==='top'&&!!q4().robinAsk&&dug()===i,act:()=>{mode='busy';pl.pose='dig';sfx.dig();burst(x,.3,z,0x8a6040,14,{k:'dirt',spd:2.5,up:5});after(.8,async()=>{pl.pose='';mode='play';q4().drain=i+1;show();save(true);
if(i<2)hint(['Gurgle! Keep going towards the sea.','Nearly there. One more mound!'][i],3);else{S.coins+=25;updHud();save(true);sfx.fanfare();confetti(N.x,2,N.z,40);await narrate('Whoosh! The water rushes away to the sea. The robin drops a shiny treasure at your feet: 25 coins!')}})}}))}

/* --- spring: Erika's egg golf --- */
const EGGCOL=['#f6b0c8','#9ad0f0','#fbe37a','#c0a8f0','#a8e0a0','#fff6e6'];
function eggPath(c,x,y,r){c.beginPath();c.moveTo(x,y-r*1.3);c.bezierCurveTo(x+r*.7,y-r*1.3,x+r,y-r*.35,x+r,y+r*.2);c.bezierCurveTo(x+r,y+r*.8,x+r*.55,y+r*1.1,x,y+r*1.1);c.bezierCurveTo(x-r*.55,y+r*1.1,x-r,y+r*.8,x-r,y+r*.2);c.bezierCurveTo(x-r,y-r*.35,x-r*.7,y-r*1.3,x,y-r*1.3);c.closePath()}
function drawEgg(c,egg,dmg=0){c.save();eggPath(c,300,300,190);c.fillStyle=egg.col;c.fill();c.clip();
egg.marks.forEach(m=>{const k=document.createElement('canvas');k.width=k.height=96;drawIcon(k,SPI[m.id],false);c.drawImage(k,m.x-55,m.y-55,110,110)});
const sh=c.createRadialGradient(230,190,20,300,320,300);sh.addColorStop(0,'rgba(255,255,255,.4)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(60,30,20,.35)');c.fillStyle=sh;c.fillRect(0,0,600,600);
let s=7;const R=()=>(s=s*16807%2147483647)/2147483647;c.strokeStyle='#5a3a2a';c.lineWidth=4;
for(let i=0;i<dmg;i++){let x=150+R()*300,y=110+R()*380;c.beginPath();c.moveTo(x,y);for(let k=0;k<4;k++){x+=R()*70-35;y+=R()*60-20;c.lineTo(x,y)}c.stroke();if(i>5&&i%3===0){c.fillStyle='#fbf0d8';c.beginPath();c.arc(x,y,14+R()*18,0,7);c.fill();c.stroke()}}
c.restore();eggPath(c,300,300,190);c.lineWidth=8;c.strokeStyle='#3a241a';c.stroke()}
function paintEgg(){return new Promise(done=>{const egg={col:EGGCOL[0],marks:[]},ids=Object.keys(S.journal);let st=ids[0];
const draw=()=>{mgx.clearRect(0,0,600,600);drawEgg(mgx,egg)};
openMg({title:'Paint your egg',note:ids.length?'Pick a flower stencil, then tap the egg. Tap the egg itself to stamp.':'No stencils yet! Collect flowers to stamp them. You can still pick a colour.',al:'Wrap it!',bl:'Colour',
a:()=>{closeMg();done(egg)},b:()=>{egg.col=EGGCOL[(EGGCOL.indexOf(egg.col)+1)%EGGCOL.length];draw()},tap:(x,y)=>{if(!st)return;egg.marks.push({id:st,x,y});if(egg.marks.length>14)egg.marks.shift();sfx.ok();draw()}});
mgChips(ids.map(id=>SPI[id]),(c,s)=>drawIcon({width:96,getContext:()=>c},s,false),s=>st=s.id);draw()})}

const FOIL=[0xe8c050,0x70a8e8,0xe87098];
const foilG=(()=>{const g=new T.IcosahedronGeometry(.34,2),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.09*Math.sin(x*41+y*23)+.07*Math.sin(z*37-x*17);p.setXYZ(i,x*f,y*f*1.25,z*f)}g.computeVertexNormals();return g})();
const eggs=FOIL.map(c=>{const m=M(foilG,Ph(c,{shininess:140,specular:0xffffff,flatShading:true,emissive:c,emissiveIntensity:.18}));m.visible=false;m.castShadow=true;scene.add(m);return m});
const club=new T.Group();prop(club,new T.CylinderGeometry(.035,.035,1.4,6),L(0x8b6b4c),0,.7,0);prop(club,new T.BoxGeometry(.34,.14,.14),Ph(0xbbbbcc),.13,.04,0);club.visible=false;scene.add(club);
const arrow=new T.Group();prop(arrow,new T.BoxGeometry(.14,.04,1.5),B(0xfff6e6),0,0,1.3);prop(arrow,new T.ConeGeometry(.28,.5,3).rotateX(Math.PI/2),B(0xfff6e6),0,0,2.3);arrow.visible=false;scene.add(arrow);
const flags=[-16,16].map(x=>{const g=new T.Group();prop(g,new T.CylinderGeometry(.05,.05,2.4,6),L(0xfff6e6),0,1.2,0);prop(g,new T.BoxGeometry(.9,.55,.05),L(x<0?0x86a85a:0xe0604c),.47,2.1,0);g.position.set(x,0,1);shad(g);g.visible=false;scene.add(g);return g});
let G=null;const GOAL=16,NAMES=['Gus','Magnús','Erika'],golfCam={p:new T.Vector3(),l:new T.Vector3()};
const golfLabel=()=>!G?'':G.turn?'':G.st==='aim'?'Aim':G.st==='power'?'Swing':'';
function golfStart(egg){G={egg,b:NAMES.map((n,i)=>({x:-16,z:-1+i*1.6,vx:0,vz:0,hits:0,dmg:0})),turn:0,st:'aim',t:0,a:0,p:0};mode='golf';tgt=null;area='top';camOv=golfCam;
eggs.forEach((e,i)=>{e.visible=true});flags.forEach(f=>f.visible=true);$('hint').hidden=false;golfTurn();golfFrame(0);snapCam()}
function golfTurn(){const b=G.b[G.turn];G.st='aim';G.t=0;G.base=Math.atan2(GOAL+3-b.x,-b.z*.4);
hint(G.turn?`${NAMES[G.turn]} takes a swing...`:`Your shot (hit ${b.hits+1}). A to aim, then A for power.`,99)}
function golfHit(a,p){const b=G.b[G.turn],v=4+p*13;b.vx=Math.sin(a)*v;b.vz=Math.cos(a)*v;b.hits++;b.dmg+=p>.8?2:1;G.st='roll';G.t=0;arrow.visible=false;if(AC)nz(at(0),.09,.3,'bandpass',1500,1,sfxBus);burst(b.x,.3,b.z,0xffffff,6,{spd:2,up:2,life:.4,sz:.6})}
function golfA(){if(!G||G.turn)return;if(G.st==='aim'){G.st='power';G.t=0;sfx.sel()}else if(G.st==='power')golfHit(G.a,G.p)}
function golfStop(){if(!G)return;golfClear();hint('Egg golf put away for now.',3)}
function golfClear(){G=null;camOv=null;mode='play';eggs.forEach(e=>e.visible=false);flags.forEach(f=>f.visible=false);arrow.visible=club.visible=false;snapCam()}
async function golfEnd(w){const me=G.b[0],egg=G.egg,hits=me.hits,dmg=me.dmg;golfClear();const win=w===0,prize=win?40:5;
if(win){S.coins+=prize;q4().golfWins=(q4().golfWins||0)+1;sfx.fanfare();confetti(pl.x,3,pl.z,50)}else{S.coins+=prize;sfx.coin()}updHud();save(true);
await new Promise(r=>{const verdict=dmg<=5?'Barely a scratch. A beautiful egg!':dmg<=10?'A few honourable cracks.':'Oh dear. More crack than egg.';
let k=0;openMg({title:win?'You win!':`${NAMES[w]} wins!`,note:`Unwrap your egg to see how it survived ${hits} hits.`,al:'Unwrap',bl:'Close',a:()=>{if(k){closeMg();r();return}k=1;sfx.magic();mgNote(`${verdict} You get ${prize} coins.`);$('mgA').textContent=MG.al='Done';mgx.clearRect(0,0,600,600);drawEgg(mgx,egg,dmg)},b:()=>{closeMg();r()}});
mgx.clearRect(0,0,600,600);mgx.save();eggPath(mgx,300,300,190);mgx.fillStyle='#e8c050';mgx.fill();mgx.clip();let s=3;const R=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<130;i++){const x=80+R()*440,y=40+R()*500;mgx.beginPath();mgx.moveTo(x,y);mgx.lineTo(x+R()*90-45,y+R()*90-45);mgx.lineTo(x+R()*90-45,y+R()*90-45);mgx.fillStyle=R()<.5?'rgba(255,255,240,.55)':'rgba(150,100,20,.4)';mgx.fill()}mgx.restore()})}
function golfFrame(dt){const b=G.b[G.turn];G.t+=dt;
if(G.st==='aim'){G.a=G.base+(G.turn?0:Math.sin(G.t*1.7)*.85);if(G.turn&&G.t>1)golfHit(G.base+rand(-.4,.4),rand(.35,.85))}
if(G.st==='power')G.p=.5-.5*Math.cos(G.t*3.2);
if(G.st==='roll'){const n=4;for(let i=0;i<n;i++){const d=dt/n;b.x+=b.vx*d;b.z+=b.vz*d;const k=Math.pow(.3,d);b.vx*=k;b.vz*=k;
for(const c of cols){if(c.pass||c.off||c.s==='summer')continue;if(c.s==='winter')continue;const ox=b.x-c.x,oz=b.z-c.z,od=Math.hypot(ox,oz),r=c.r+.3;if(od<r&&od>0){const nx=ox/od,nz_=oz/od,v=b.vx*nx+b.vz*nz_;b.x=c.x+nx*r;b.z=c.z+nz_*r;if(v<0){b.vx-=1.7*v*nx;b.vz-=1.7*v*nz_;if(v<-4){b.dmg++;sfx.land()}}}}
if(Math.hypot(b.x-POND.x,b.z-POND.z)<POND.r){sfx.pop();burst(b.x,.3,b.z,0x9ad8ff,20,{spd:2,up:5});b.x=POND.x-POND.r-.8;b.z=POND.z;b.vx=b.vz=0;if(!G.turn)hint('Splosh! Fished out on the near bank.',3)}
const rr=Math.hypot(b.x,b.z);if(rr>20.5){const nx=b.x/rr,nz_=b.z/rr;b.x=nx*20.5;b.z=nz_*20.5;b.vx*=-.3;b.vz*=-.3}}
if(b.x>=GOAL){golfEnd(G.turn);return}
if(Math.hypot(b.vx,b.vz)<.5&&G.t>.4){b.vx=b.vz=0;G.turn=(G.turn+1)%3;golfTurn()}}
const c=G.b[G.turn];G.b.forEach((o,i)=>{const e=eggs[i];e.position.set(o.x,groundAt(o.x,o.z,0)+.38,o.z);if(Math.hypot(o.vx,o.vz)>.3){e.rotation.x+=o.vz*dt*2;e.rotation.z-=o.vx*dt*2}});
const y=groundAt(c.x,c.z,0);arrow.visible=!G.turn&&G.st!=='roll';arrow.position.set(c.x,y+.12,c.z);arrow.rotation.y=G.a;arrow.scale.set(1,1,G.st==='power'?.5+G.p:1);
if(G.st==='power')hint(`Power ${'▮'.repeat(1+(G.p*9|0))}`,99);
club.visible=G.st!=='roll';club.position.set(c.x-Math.cos(G.a)*.55,y,c.z+Math.sin(G.a)*.55);club.rotation.set(G.st==='power'?-G.p*1.3:0,G.a,0,'YXZ');
if(!G.turn&&G.st!=='roll'){pl.x=c.x-Math.sin(G.a)*.9-Math.cos(G.a)*.7;pl.z=c.z-Math.cos(G.a)*.9+Math.sin(G.a)*.7;pl.ang=G.a}
golfCam.l.set(c.x+2.5,y+.5,c.z-1);golfCam.p.set(c.x-4,y+9,c.z+9.5)}
perFrame.push(dt=>{if(G&&mode==='golf'){hintT=99;golfFrame(dt)}});
onSeason.push(()=>{if(G)golfClear()});
{const P={x:-9.2,z:-4},g=new T.Group();prop(g,new T.BoxGeometry(1.8,.1,.9),L(0xb88a5a),0,.8,0);for(const x of[-.8,.8])prop(g,new T.BoxGeometry(.1,.8,.8),L(0x8b6b4c),x,.4,0);
EGGCOL.slice(0,4).forEach((c,i)=>prop(g,Sph(.14,12,10),Ph(new T.Color(c).getHex(),{shininess:70}),-.6+i*.4,1.03,0).scale.y=1.3);g.rotation.y=CYAW;solid(g,P.x,P.z,1.1,sprG);
spot({x:P.x,z:P.z+1,r:1.9,label:'Egg golf',on:here('spring'),act:async()=>{const i=await ask(SE,'Egg golf! Paint an egg, I wrap it in shiny foil, and we whack it right across the island. First one over wins!',['Paint an egg','What are the rules?','Not now']);
if(i===1){await say([[SE,'Start at the green flag. Finish past the red one. We take turns.'],[SE,'More hits, more cracks! Whopping great hits and bumping into trees crack it too.'],[SM,'And your stencils are the flowers in your journal.']]);endTalk();return}
endTalk();if(i===0)golfStart(await paintEgg())}})}
