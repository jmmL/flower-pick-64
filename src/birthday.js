/* ===== Magnús's summer birthday: a water race the first time, a water fight in the years after =====
   S.q.bday={n: birthdays played to the end, held: this summer's is done, day: the day it was,
   told: Magnús has announced this one}. A "year" here is one visit to summer: leaving summer readies the
   next birthday, and so does a long enough summer (BDAY_AGAIN days). On the day itself it can be replayed. */
const BDAY_AGAIN=20,BDAY_A={x:-20,z:8},BDAY_B={x:9,z:-6},ARENA={x:-6,z:1,r:11.5},NEED=3,TOSCORE=12;
const bd=()=>S.q.bday||(S.q.bday={n:0});
const bdayToday=()=>!!bd().held&&bd().day===S.day;
const bdayDue=()=>season==='summer'&&S.intro&&S.day>=2&&(!bd().held||S.day>=bd().day+BDAY_AGAIN);
/* which game this birthday is: the race until one has been finished, the fight ever after */
const bdayKind=()=>bd().n-(bdayToday()?1:0)>0?'fight':'race';
const bdayOn=()=>season==='summer'&&S.intro&&S.day>=2&&!isNight()&&(bdayDue()||bdayToday());
const partnerSays=()=>PART===ERI?SE:SG;
let WG=null;/* the game being played */

/* --- the party corner: a tub of water, balloons and a carrot cake --- */
const bdayG=new T.Group(),bdayCol={x:BDAY_A.x,z:BDAY_A.z,r:.8,off:true};cols.push(bdayCol);
const bdWaterM=Ph(0x5cc0e8,{shininess:120,specular:0xffffff}),balloons=[];
const tub=(r,h,body,band)=>{const g=new T.Group();prop(g,new T.CylinderGeometry(r,r*.86,h,20,1,true),Ph(body,{side:T.DoubleSide,shininess:30}),0,h/2,0);prop(g,new T.CircleGeometry(r*.86,20).rotateX(-Math.PI/2),L(body),0,.03,0);
for(const y of[h*.2,h])prop(g,new T.TorusGeometry(y===h?r:r*.9,.045,6,28).rotateX(Math.PI/2),L(band),0,y,0);return g};
{const t=tub(.75,.6,0xb88a5a,0x55463a);prop(t,new T.CircleGeometry(.71,24).rotateX(-Math.PI/2),bdWaterM,0,.5,0);bdayG.add(t);
const cake=new T.Group();prop(cake,new T.BoxGeometry(.9,.1,.9),L(0xb88a5a),0,.62,0);for(const x of[-.36,.36])for(const z of[-.36,.36])prop(cake,new T.BoxGeometry(.08,.6,.08),L(0x8b6b4c),x,.3,z);
/* a carrot cake: two ginger-brown layers flecked with carrot and walnut, cream cheese between and on top, three little carrots */
{const sponge=L(0xbd7430),cream=L(0xfff3d8),orange=L(0xf07a1e),layer=(r,h,m,y)=>prop(cake,new T.CylinderGeometry(r,r,h,20),m,0,y,0);
layer(.34,.11,sponge,.725);layer(.345,.04,cream,.8);layer(.34,.11,sponge,.875);layer(.355,.07,cream,.95);
for(let i=0;i<22;i++){const a=i*2.4;prop(cake,Sph(.017,6,5),i%3?orange:L(0x6e3f1c),Math.cos(a)*.338,(i%2?.71:.87)+(i%5-2)*.012,Math.sin(a)*.338)}
for(const a of[.45,2.25,4.05]){const c=new T.Group();prop(c,new T.ConeGeometry(.042,.16,10).rotateZ(Math.PI/2),orange,0,0,0);
for(const k of[-.6,0,.6])prop(c,new T.ConeGeometry(.016,.07,6).rotateZ(-Math.PI/2).translate(.03,0,0).rotateY(k),L(0x4f9a3a),.08,0,0);
c.position.set(Math.cos(a)*.095,1.02,Math.sin(a)*.095);c.rotation.y=-a;cake.add(c)}}
for(let i=0;i<7;i++){const a=i*.9,x=Math.cos(a)*.22,z=Math.sin(a)*.22;prop(cake,new T.CylinderGeometry(.018,.018,.18,6),L([0xe0604c,0x6f94d6,0xf2c94c][i%3]),x,1.07,z);prop(cake,Sph(.032,8,6),B(0xffd860),x,1.19,z).scale.y=1.5}
const q=rv(-1.6,.2);cake.position.set(q.x,0,q.z);cake.rotation.y=CYAW;bdayG.add(cake);
[[1.05,2.3,0xe0604c],[1.4,2.0,0x6f94d6],[1.2,2.75,0xf2c94c]].forEach(([x,y,col],i)=>{const g=new T.Group(),p=rv(x,-.3);prop(g,Sph(.27,14,12),Ph(col,{shininess:100,specular:0xffffff}),0,0,0).scale.y=1.22;
prop(g,new T.CylinderGeometry(.006,.006,y-.3,4),L(0xfff6e6),0,-y/2-.15,0);g.position.set(p.x,y,p.z);bdayG.add(g);balloons.push({g,y,i})})}
bdayG.position.set(BDAY_A.x,0,BDAY_A.z);shad(bdayG);bdayG.visible=false;scene.add(bdayG);

/* the three jugs to be filled, at the far side of the island, each with a flag in its owner's colour */
const jugs=[0xf2c25c,0x4a78d4,0xe87098].map((col,i)=>{const g=tub(.55,1,0xcfe8f4,col);const w=prop(g,new T.CircleGeometry(.5,20).rotateX(-Math.PI/2),bdWaterM,0,.06,0);
g.children[0].material=Ph(0xdff4ff,{transparent:true,opacity:.35,depthWrite:false,side:T.DoubleSide,shininess:140});
const fill=prop(g,new T.CylinderGeometry(.47,.45,1,20),Ph(0x5cc0e8,{transparent:true,opacity:.85,shininess:100}),0,0,0);
prop(g,new T.CylinderGeometry(.035,.035,2.4,6),L(0xfff6e6),0,1.2,-.7);prop(g,new T.BoxGeometry(.7,.42,.04),L(col),.37,2.18,-.7);
const q=rvA(BDAY_B.x,BDAY_B.z,[0,-1.9,1.9][i],i?.3:-.3);g.position.set(q.x,0,q.z);g.rotation.y=CYAW;g.visible=false;scene.add(g);return{g,w,fill,x:q.x,z:q.z}});
const setJug=(j,k)=>{k=clamp(k,0,1);j.fill.visible=k>0;j.fill.scale.y=Math.max(.001,k*.92);j.fill.position.y=.04+k*.46;j.w.position.y=.06+k*.92};

/* --- things to hold: a cup of water, and water pistols --- */
function mkCup(){const g=new T.Group();prop(g,new T.CylinderGeometry(.19,.14,.36,14,1,true),Ph(0xfff6e6,{transparent:true,opacity:.55,side:T.DoubleSide,depthWrite:false,shininess:120}),0,.18,0);
const w=prop(g,new T.CylinderGeometry(.165,.13,1,14),bdWaterM,0,0,0);prop(g,new T.TorusGeometry(.19,.018,6,18).rotateX(Math.PI/2),L(0xe0604c),0,.36,0);
g.scale.setScalar(1.3);g.userData.set=k=>{w.visible=k>.02;w.scale.y=Math.max(.001,k*.32);w.position.y=k*.16+.01};return g}
/* a proper pump-action water blaster: a rounded body, a fat bottle of water on top, a long barrel with an
   orange tip, a pump grip under it and a trigger. Faces +z. All but the bottle is one shape. */
function mkSoaker(big,col){const g=new T.Group(),k=big?1.75:1,trim=0xf2c94c,tip=0xf08a32;
const side=new T.Shape();side.moveTo(-.2,-.02);side.quadraticCurveTo(-.2,.09,-.08,.09);side.lineTo(.24,.08);side.quadraticCurveTo(.34,.07,.34,.01);side.quadraticCurveTo(.33,-.06,.22,-.06);side.lineTo(.07,-.065);side.lineTo(.02,-.2);side.quadraticCurveTo(0,-.23,-.06,-.22);side.quadraticCurveTo(-.1,-.2,-.08,-.15);side.lineTo(-.06,-.07);side.quadraticCurveTo(-.2,-.08,-.2,-.02);
const tube=(r0,r1,l,c,y,z)=>tint(new T.CylinderGeometry(r0,r1,l,14).rotateX(Math.PI/2).translate(0,y,z),c);
const body=merge([tint(new T.ExtrudeGeometry(side,{depth:.07,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:8}).translate(0,0,-.035).rotateY(-Math.PI/2),col),
tube(.038,.038,.34,trim,.025,.47),tube(.052,.052,.07,tip,.025,.66),tube(.022,.022,.3,0xdde4ea,-.055,.42),tube(.055,.055,.16,trim,-.055,.46),
tint(new T.TorusGeometry(.055,.014,6,14,Math.PI*1.2).rotateY(Math.PI/2).rotateX(Math.PI*.9).translate(0,-.08,.075),tip),tint(new T.BoxGeometry(.022,.07,.025).translate(0,-.09,.05),tip),
tube(.05,.05,.05,tip,.14,.25),tint(new T.BoxGeometry(.05,.05,.12).translate(0,.1,-.06),trim)]);
prop(g,body,VC({shininess:80}),0,0,0).scale.setScalar(k);
prop(g,turnedGeo([[.001,-.19,0x7ed0f0],[.07,-.18,0x7ed0f0],[.105,-.13,0x7ed0f0],[.105,.11,0x7ed0f0],[.07,.16,0x7ed0f0],[.035,.18,0x7ed0f0],[.035,.21,0x7ed0f0]],{seg:18}).rotateX(Math.PI/2),VC({transparent:true,opacity:.75,shininess:140}),0,.19*k,.03).scale.setScalar(k);return g}
function mkTank(){const g=new T.Group(),m=Ph(0x7ed0f0,{transparent:true,opacity:.85,shininess:140}),cap=L(0xe0604c);
for(const x of[-.17,.17]){prop(g,new T.CylinderGeometry(.16,.16,.66,14),m,x,0,0);for(const y of[-.33,.33])prop(g,Sph(.16,14,10),m,x,y,0).scale.y=.6;prop(g,new T.CylinderGeometry(.06,.06,.1,8),cap,x,.45,0)}
prop(g,new T.BoxGeometry(.5,.07,.36),cap,0,.05,0);return g}
let props=[];
/* put something in a player's paws or hands; it is taken away again when the game ends */
function give(A,o,back){if(back){o.position.set(0,.98,-.42);A.b.add(o)}/* out to one side, so it shows from behind as well */else if(A.kind==='gus'){o.position.set(.68,.86,.42);A.b.add(o)}else{o.position.set(.42,-.05,-.12);A.hold.add(o)}shad(o);props.push(o);return o}
function takeBack(){props.forEach(o=>o.parent&&o.parent.remove(o));props=[]}

/* --- the panel along the top: how everyone is doing, and Stop --- */
const bdBox=document.createElement('div');bdBox.id='bday';bdBox.className='box';bdBox.hidden=true;
document.head.appendChild(document.createElement('style')).textContent=`#bday{position:fixed;left:50%;top:calc(max(10px,env(safe-area-inset-top)) + 108px);transform:translateX(-50%);width:min(340px,calc(100% - 16px));padding:5px 8px 6px;font-size:14px;z-index:4;text-align:center}
#bday[hidden]{display:none}#bday .say{min-height:34px;display:flex;align-items:center;justify-content:center;line-height:17px}
#bday .rows{display:flex;flex-wrap:wrap;align-items:center;gap:3px 8px}
#bday .r{display:flex;flex-direction:column;flex:1;min-width:0}#bday .r span{white-space:nowrap}
#bday .r i{height:10px;border:2px solid var(--ink);border-radius:8px;background:#fff6e6;overflow:hidden}#bday .r i b{display:block;height:100%;width:0;background:#4ab0e0}
#bday .r.mine{flex:1 0 100%;flex-direction:row;align-items:center;gap:7px}#bday .r.mine i{flex:1}#bday .r.mine b{background:#2a86c8}
#bday button{flex:none;min-width:54px;min-height:36px;padding:0 8px;border:2px solid var(--l-ink);border-radius:999px;background:var(--l-paper);color:var(--l-ink);font:inherit}
@media (max-height:500px){#bday{left:max(8px,env(safe-area-inset-left));transform:none;top:auto;bottom:max(8px,env(safe-area-inset-bottom));width:min(280px,calc(50% - 20px));font-size:12px;padding:3px 6px 5px}#bday .say{min-height:30px;line-height:15px}#bday button{min-height:30px;min-width:44px}}`;
const bdSay=document.createElement('div');bdSay.className='say';bdSay.setAttribute('role','status');const bdRows=document.createElement('div');
const bdStop=document.createElement('button');bdStop.textContent='Stop';bdRows.className='rows';bdBox.append(bdSay,bdRows);document.body.appendChild(bdBox);
bdStop.addEventListener('pointerdown',e=>e.stopPropagation());bdStop.addEventListener('click',()=>{if(!WG)return;bdEnd();hint('The water will keep.',3)});
/* the first is your own cup or tank, across the top; the others are side by side under it, with Stop */
function bdBars(names){bdRows.innerHTML='';const bars=names.map((n,i)=>{const r=document.createElement('div');r.className='r'+(i?'':' mine');const s=document.createElement('span'),m=document.createElement('i'),b=document.createElement('b');s.textContent=n;m.appendChild(b);r.append(s,m);bdRows.appendChild(r);
let was='';return(k,t='')=>{b.style.width=clamp(k,0,1)*100+'%';const label=t?`${n} ${t}`:n;if(was!==label)s.textContent=was=label}});bdRows.appendChild(bdStop);return bars}
const tell_=(t,secs=1.6)=>{if(!WG)return;bdSay.textContent=t;WG.msgT=secs};

/* --- the pointer on the grass: which way to go --- */
const bdArrow=new T.Group();{const m=B(0xfff6e6,{depthTest:false,transparent:true,opacity:.9});prop(bdArrow,new T.ConeGeometry(.34,.7,3).rotateX(Math.PI/2),m,0,0,0).renderOrder=4}bdArrow.visible=false;scene.add(bdArrow);

/* --- both games --- */
/* the others are walked by hand; they go round things rather than through them */
function bdWalk(k,dt,tx,tz,sp){const A=k.A,dx=tx-A.x,dz=tz-A.z,d=Math.hypot(dx,dz),mv=Math.min(d,sp*dt);
if(d>.05){const x0=A.x,z0=A.z;A.x+=dx/d*mv;A.z+=dz/d*mv;pushOut(A);/* stuck on something: slide round it */if(Math.hypot(A.x-x0,A.z-z0)<mv*.5){A.x+=-dz/d*mv;A.z+=dx/d*mv;pushOut(A)}
A.ang=turn(A.ang,Math.atan2(A.x-x0,A.z-z0),Math.min(1,dt*10))}
const moving=d>.15&&sp>0;A.mv=moving?clamp(sp/6,.35,1):0;A.ph+=moving?dt*sp*2.1:0;A.st='cut';A.y=0;A.g.visible=true;return d}
const bdPlace=(A,p,ang)=>{A.st='cut';A.x=p.x;A.z=p.z;A.y=0;A.ang=ang;A.pose='';A.mv=0;A.g.visible=true};
const standHere=(p,ang)=>{Object.assign(pl,{x:p.x,z:p.z,y:groundAt(p.x,p.z,0),vx:0,vz:0,vy:0,ang,pose:''});tgt=null;holding=false;HERO.x=pl.x;HERO.z=pl.z;HERO.y=pl.y;HERO.ang=ang};
/* nothing to tread on or pick while the game is on */
const bdClear=(x,z,r)=>flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-x,f.z-z)<r){f.st='fade';f.t=0;if(f.hab)f.hab.t=60}});

function bdBegin(kind){const others=[MAG,PART];
WG={kind,t:0,msgT:0,day:tday,ready:2.4,over:false,others:others.map((A,i)=>({A,i,name:A.name}))};
area='top';mode='play';bdBox.hidden=false;$('hint').hidden=true;
kind==='race'?raceBegin():fightBegin();snapCam()}
function bdEnd(){if(!WG)return;takeBack();const race=WG.kind==='race';WG=null;bdBox.hidden=true;bdArrow.visible=false;jugs.forEach(j=>j.g.visible=false);shots.forEach(s=>{s.on=false;s.m.visible=false});
NPCS().forEach(k=>{k.st='base';k.x=k.bx;k.z=k.bz;k.mv=0;k.pose='';k.hop=0});const q=rvA(BDAY_A.x,BDAY_A.z,.3,1.8);standHere(q,pl.ang);mode='play';snapCam();
/* the labels on the buttons are worked out afresh */labA=labB='?'}
/* a finished game, won or not, is a birthday kept */
function bdDone(winner){const b=bd(),kind=WG.kind,first=!bdayToday(),me=winner===-1;
if(first){b.n++;b.held=1;b.day=S.day}
const coins=first?me?25:10:0;S.coins+=coins;if(S.notes||S.ng)(S.notes||(S.notes={})).bday=S.notes.bday||S.day;
const w=me?null:WG.others[winner],partner=PART;bdEnd();updHud();save(true);
if(me){sfx.fanfare();confetti(pl.x,2.5,pl.z,60)}else sfx.coin();
banner(me?'You Win!':`${w.name} Wins!`,coins?`Party bag: ${coins} coins`:'Happy birthday, Magnús!');
after(1.6,async()=>{if(mode!=='play')return;const P=partner===ERI?SE:SG;
await say(kind==='race'?(me?[[SM,'You did it! You barely spilled any. Well. You spilled some.'],[P,'My socks are full of race.'],[SM,'Best birthday. Next year I am choosing something even wetter.']]
 :winner===0?[[SM,'I WON! On my own birthday! Nobody let me. Did anybody let me?'],[P,'Nobody let you. I tried very hard not to.'],[SM,'Next year I am choosing something even wetter.']]
 :[[P,'Mine is full! Mine is full! Sorry, birthday boy.'],[SM,'It is fine. I was mostly carrying it for the exercise.']])
 :(me?[[SM,'You got me! Me! With the big one! I am soaked to the middle.'],[P,'It was a very small squirt for such a big shout.'],[SM,'Best birthday. Carrot cake now. Wet carrot cake.']]
 :winner===0?[[SM,'VICTORY! The tank never lies.'],[P,'The tank nearly tipped you over twice.'],[SM,'Carrot cake now. Winners first.']]
 :[[P,'I win! Small pistol. Very sneaky.'],[SM,'You hid behind the cake. There are rules about cake.']]));endTalk()})}

/* --- the race. Run, and it slops; walk with care and it stays in. --- */
const spillRate=v=>v<.06?0:.01+Math.pow(Math.max(0,v-.45),2)*.85;
function raceBegin(){const toB=Math.atan2(BDAY_B.x-BDAY_A.x,BDAY_B.z-BDAY_A.z),dx=Math.sin(toB),dz=Math.cos(toB),side=k=>({x:BDAY_A.x+dx*1.9-dz*k,z:BDAY_A.z+dz*1.9+dx*k});
for(let i=0;i<=20;i++){const x=lerp(BDAY_A.x,BDAY_B.x,i/20),z=lerp(BDAY_A.z,BDAY_B.z,i/20);bdClear(x,z,3.2)}
Object.assign(WG,{cup:1,jug:0,tip:false,bump:0,vx:0,vz:0,dir:toB});standHere(side(0),toB);
WG.cupG=give(HERO,mkCup());
WG.others.forEach((o,i)=>{const lane=i?2:-2;bdPlace(o.A,side(lane),toB);
Object.assign(o,{lane,cup:1,jug:0,full:1,spd:i?4.1:4.4,wait:0,cupG:give(o.A,mkCup())})});
jugs.forEach(j=>{j.g.visible=true;setJug(j,0)});
WG.bars=bdBars(['Your cup','Your jug',...WG.others.map(o=>o.name)]);tell_('Ready, steady...',2.4)}
function raceFrame(dt){const A=BDAY_A,Bp=BDAY_B,go=WG.ready<=0;
/* the player */
if(go){const v=Math.hypot(pl.vx,pl.vz)/6.4,jerk=Math.hypot(pl.vx-WG.vx,pl.vz-WG.vz)/6.4;
if(WG.cup>0){const was=WG.cup;WG.cup-=spillRate(v)*dt+Math.max(0,jerk-dt*3.5)*.09*v;
 WG.bump-=dt;if(WG.bump<=0&&v>.5&&Math.hypot(pl.x-WG.px,pl.z-WG.pz)<v*6.4*dt*.45){WG.bump=1;WG.cup-=.14;tell_('Bump! Slosh!');sfx.hmph()}
 WG.cup=Math.max(0,WG.cup);if(was>0&&!WG.cup)tell_('Empty! Back to the tub.',2.5)}
if(v>.72&&WG.cup>0&&Math.random()<dt*14)burst(pl.x,pl.y+1.4,pl.z,0x9ad8ff,1,{spd:1.4,up:2,life:.5,sz:.8})}
WG.vx=pl.vx;WG.vz=pl.vz;WG.px=pl.x;WG.pz=pl.z;
const mine=jugs[0],atTub=Math.hypot(pl.x-A.x,pl.z-A.z)<2.1,atJug=Math.hypot(pl.x-mine.x,pl.z-mine.z)<1.9;
if(go&&atTub&&WG.cup<.999){WG.cup=1;sfx.pop();burst(A.x,.9,A.z,0x9ad8ff,14,{spd:1.5,up:3,life:.7});tell_('Full to the brim!')}
if(go&&atJug&&WG.cup>.02){const k=WG.cup;WG.jug+=k;WG.cup=0;sfx.coin();burst(mine.x,1.3,mine.z,0x9ad8ff,18,{spd:1.5,up:3,life:.8});
 tell_(k>.85?'Splendid! Hardly a drop lost.':k>.5?'In it goes. Back for more!':'Only a dribble. Gently does it!',2.2);setJug(mine,WG.jug/NEED)}
/* the others */
if(go)for(const o of WG.others){const j=jugs[o.i+1];if(o.wait>0){o.wait-=dt;bdWalk(o,dt,o.A.x,o.A.z,0);continue}
const off=o.lane,dx=Bp.x-A.x,dz=Bp.z-A.z,d=Math.hypot(dx,dz),nx=-dz/d,nz_=dx/d;
let tx=o.full?j.x:A.x+nx*off,tz=o.full?j.z:A.z+nz_*off;
const left=bdWalk(o,dt,tx,tz,o.full?o.spd*(1+Math.sin(WG.t*.7+o.i*2)*.14):o.spd+1);
if(o.full)o.cup=Math.max(.1,o.cup-dt*(.045+o.i*.008)*(1+Math.sin(WG.t*1.9+o.i)));
if(left<(o.full?1.3:.9)){if(o.full){o.jug+=o.cup;setJug(j,o.jug/NEED);o.cup=0;o.full=0}else{o.cup=1;o.full=1}o.wait=1;burst(o.A.x,1.2,o.A.z,0x9ad8ff,8,{spd:1,up:2,life:.6})}}
else WG.others.forEach(o=>bdWalk(o,dt,o.A.x,o.A.z,0));
WG.cupG.userData.set(WG.cup);WG.others.forEach(o=>o.cupG.userData.set(o.cup));
WG.bars[0](WG.cup,Math.round(WG.cup*100)+'%');WG.bars[1](WG.jug/NEED,WG.jug.toFixed(1));WG.others.forEach((o,i)=>WG.bars[i+2](o.jug/NEED,o.jug.toFixed(1)));
const goal=WG.cup>.02?mine:A;pointAt(goal);
if(go&&WG.msgT<=0)bdSay.textContent=WG.cup<=.02?'Refill at the tub, by the balloons.':Math.hypot(pl.vx,pl.vz)/6.4>.72?'Slow down, it is slopping!':WG.tip?'Tiptoeing. Carry it to your yellow jug.':'Carry it to your yellow jug.';
if(go){if(WG.jug>=NEED-.001)return bdDone(-1);const w=WG.others.findIndex(o=>o.jug>=NEED-.001);if(w>=0)bdDone(w)}}
function pointAt(goal){const dx=goal.x-pl.x,dz=goal.z-pl.z,d=Math.hypot(dx,dz);bdArrow.visible=d>4;if(d>4){bdArrow.position.set(pl.x+dx/d*1.9,groundAt(pl.x,pl.z,pl.y)+.25,pl.z+dz/d*1.9);bdArrow.rotation.y=Math.atan2(dx,dz);bdArrow.scale.setScalar(1+Math.sin(now*6)*.12)}}

/* --- the fight. Everyone has a water pistol; Magnús has by far the biggest, and a tank on his back. --- */
const shots=Array.from({length:60},()=>{const m=M(Sph(.13,8,6),B(0x9ae0ff));m.visible=false;scene.add(m);return{m,on:false}});
const TANK=[8,6],squirtSound=()=>{if(AC)nz(at(0),.16,.18,'bandpass',2600,1,sfxBus)};
function fire(who,x,y,z,ang,big){let drops=big?5:3;for(const s of shots){if(!drops)break;if(s.on)continue;drops--;const a=ang+(big?rand(-.09,.09):rand(-.02,.02)),sp=(big?15:14)-drops*.9;
Object.assign(s,{on:true,who,x:x+Math.sin(ang)*.7,z:z+Math.cos(ang)*.7,y:y+1.1,vx:Math.sin(a)*sp,vz:Math.cos(a)*sp,vy:1.6,t:0,id:WG.volley,big});s.m.visible=true;s.m.scale.setScalar(big?1.4:1)}
WG.volley++;squirtSound()}
function fightBegin(){bdClear(ARENA.x,ARENA.z,ARENA.r+1);const at_=(x,z)=>rvA(ARENA.x,ARENA.z,x,z),toward=p=>Math.atan2(ARENA.x-p.x,ARENA.z-p.z);
Object.assign(WG,{tank:TANK[0],score:0,cool:0,volley:1,safe:0,hit:{}});
const me=at_(0,7);standHere(me,toward(me));give(HERO,mkSoaker(false,0x5fa04a));
WG.others.forEach((o,i)=>{const p=at_(i?6:-6,-5);bdPlace(o.A,p,toward(p));give(o.A,mkSoaker(!i,i?0xe87098:0x4a78d4));
Object.assign(o,{score:0,tank:i?6:14,max:i?6:14,fire:1+i*.6,go:null,goT:0,safe:0,spd:i?5.2:4.2})});
give(MAG,mkTank(),true);
const t=tub(1,.55,0x6f94d6,0xf2c94c);prop(t,new T.CircleGeometry(.95,24).rotateX(-Math.PI/2),bdWaterM,0,.45,0);t.position.set(ARENA.x,0,ARENA.z);scene.add(t);shad(t);props.push(t);
WG.col={x:ARENA.x,z:ARENA.z,r:.6};
WG.bars=bdBars(['Your tank','You',...WG.others.map(o=>o.name)]);tell_('Ready, steady...',2.4)}
/* who a squirt goes for: the nearest of them in front and in reach */
function aimAt(){let best=null,score=1e9;for(const o of WG.others){const dx=o.A.x-pl.x,dz=o.A.z-pl.z,d=Math.hypot(dx,dz);let a=Math.atan2(dx,dz)-pl.ang;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));if(d<8&&a<1.25&&d+a*3<score){score=d+a*3;best={o,d,a:Math.atan2(dx,dz)}}}return best}
function squirt(){if(!WG||WG.kind!=='fight'||WG.ready>0||WG.cool>0)return;if(!WG.tank){tell_('Empty! Run to the tub to fill up.');sfx.hmph();return}
WG.tank--;WG.cool=.6;const t=aimAt();if(t){pl.ang=t.a}fire(-1,pl.x,pl.y,pl.z,pl.ang,false)}
function fightFrame(dt){const go=WG.ready<=0,inRing=p=>{const dx=p.x-ARENA.x,dz=p.z-ARENA.z,d=Math.hypot(dx,dz);if(d>ARENA.r){p.x=ARENA.x+dx/d*ARENA.r;p.z=ARENA.z+dz/d*ARENA.r}else if(d<1.4&&d>.01){p.x=ARENA.x+dx/d*1.4;p.z=ARENA.z+dz/d*1.4}};
inRing(pl);HERO.x=pl.x;HERO.z=pl.z;WG.cool-=dt;WG.safe-=dt;
if(go&&Math.hypot(pl.x-ARENA.x,pl.z-ARENA.z)<2.1&&WG.tank<TANK[0]){WG.tank=TANK[0];sfx.pop();burst(ARENA.x,.9,ARENA.z,0x9ad8ff,14,{spd:1.5,up:3,life:.7});tell_('Tank full!')}
const people=[{x:pl.x,y:pl.y,z:pl.z},...WG.others.map(o=>o.A)];
for(const o of WG.others){const A=o.A,big=!o.i;if(!go){bdWalk(o,dt,A.x,A.z,0);continue}
o.goT-=dt;const dry=!o.tank;
if(dry){o.go={x:ARENA.x,z:ARENA.z}}else if(!o.go||o.goT<=0){o.goT=rand(.8,1.8);const a=rand(0,6.3),d=rand(3.5,7.5);o.go={x:pl.x+Math.sin(a)*d,z:pl.z+Math.cos(a)*d};inRing(o.go)}
o.safe-=dt;const left=bdWalk(o,dt,o.go.x,o.go.z,o.safe>0?o.spd+1.5:o.spd);inRing(A);
if(dry&&Math.hypot(A.x-ARENA.x,A.z-ARENA.z)<2.2){o.tank=o.max;o.go=null;continue}
o.fire-=dt;if(o.fire<=0&&!dry){/* mostly they go for the player, sometimes for each other */
const k=Math.random()<.8?0:2-o.i,p=people[k],/* a little ahead of anyone running */dx=p.x+(k?0:pl.vx*.25)-A.x,dz=p.z+(k?0:pl.vz*.25)-A.z,d=Math.hypot(dx,dz);
if(d<(big?11:8.5)){const ang=Math.atan2(dx,dz)+rand(-.08,.08);A.ang=ang;o.tank--;o.fire=big?rand(1.2,1.9):rand(1.3,2.1);fire(o.i,A.x,0,A.z,ang,big)}else o.fire=.25}
else if(left<.5)A.ang=turn(A.ang,Math.atan2(pl.x-A.x,pl.z-A.z),Math.min(1,dt*6))}
for(const s of shots){if(!s.on)continue;s.t+=dt;s.x+=s.vx*dt;s.z+=s.vz*dt;s.vy-=5*dt;s.y+=s.vy*dt;s.m.position.set(s.x,s.y,s.z);
let hit=-2;people.forEach((p,k)=>{const id=k-1;/* just soaked: a moment to get away */if(id===s.who||hit>-2||(id<0?WG.safe:WG.others[id].safe)>0&&!WG.hit[s.id+':'+id])return;/* a good jump goes clean over it */if(Math.hypot(p.x-s.x,p.z-s.z)<.75&&s.y-(p.y||0)>.05&&s.y-(p.y||0)<2.3&&!(id<0&&!pl.gr&&pl.y-groundAt(pl.x,pl.z,0)>.7))hit=id});
if(hit>-2){s.on=false;s.m.visible=false;burst(s.x,s.y,s.z,0x9ae0ff,10,{spd:2,up:2,life:.5});
 /* one squirt is one soaking, however many drops of it land */
 const key=s.id+':'+hit;if(!WG.hit[key]){WG.hit[key]=1;if(s.who<0)WG.score++;else WG.others[s.who].score++;
 if(hit<0){WG.safe=1;sfx.pop();tell_(s.who?'Splat! A small one, right in the ear.':'SPLOOSH! That was the big one.')}else{const o=WG.others[hit];o.safe=1.3;o.goT=0;o.go=null;o.A.hop=.5;if(s.who<0){sfx.ok();tell_(hit?`Got ${o.name}!`:'Got the birthday boy!')}}}}
else if(s.y<0||s.t>1){s.on=false;s.m.visible=false}}
bdArrow.visible=false;if(!WG.tank)pointAt(ARENA);
WG.bars[0](WG.tank/TANK[0],String(WG.tank));WG.bars[1](WG.score/TOSCORE,String(WG.score));WG.others.forEach((o,i)=>WG.bars[i+2](o.score/TOSCORE,String(o.score)));
if(go&&WG.msgT<=0)bdSay.textContent=!WG.tank?'Empty! Run to the tub in the middle.':`First to ${TOSCORE} soakings wins.`;
if(go){if(WG.score>=TOSCORE)return bdDone(-1);const w=WG.others.findIndex(o=>o.score>=TOSCORE);if(w>=0)bdDone(w)}}

perFrame.push(dt=>{if(!WG)return;
if(mode==='title'||season!=='summer'){const m=mode;bdEnd();mode=m;return}
if(mode!=='play')return;
/* the sun waits until the game is over */
tday=S.tday=WG.day;WG.t+=dt;WG.msgT-=dt;
/* no bee calls in the middle of a game */
bee.st='off';bee.t=Math.max(bee.t,8);
if(WG.ready>0){WG.ready-=dt;pl.vx=pl.vz=0;tgt=null;if(WG.ready<=0){tell_('GO!',1.2);sfx.fanfare()}}
WG.kind==='race'?raceFrame(dt):fightFrame(dt)});

/* --- the buttons, while a game is on: A squirts, B tiptoes in the race and jumps in the fight --- */
{const move=updPlayer,near_=updNear,a=act,b=actB,s=actS;
updPlayer=dt=>{if(!WG)return move(dt);const x0=pl.x,z0=pl.z;if(WG.ready>0){keys.x=0;tgt=null}
move(dt);if(WG.ready>0){pl.x=x0;pl.z=z0;pl.vx=pl.vz=0}
else if(WG.tip){const d=Math.hypot(pl.x-x0,pl.z-z0),cap=6.4*.46*dt;if(d>cap){const k=cap/d;pl.x=x0+(pl.x-x0)*k;pl.z=z0+(pl.z-z0)*k;pl.vx*=k;pl.vz*=k;pl.ph-=Math.hypot(pl.vx,pl.vz)*dt*.8}}
HERO.x=pl.x;HERO.z=pl.z;HERO.mv=Math.min(1,Math.hypot(pl.vx,pl.vz)/6.4)};
const labels=(la,lb)=>{if(la!==labA){labA=la;$('la').textContent=la;$('bA').classList.toggle('dim',!la)}if(lb!==labB){labB=lb;$('lb').textContent=lb;$('bB').classList.toggle('dim',!lb)}if(labS){labS='';$('ls').textContent=''}};
updNear=()=>{if(!WG)return near_();near=null;if(mode!=='play')return setLabels();
WG.kind==='race'?labels('',WG.tip?'Walk':'Tiptoe'):labels('Squirt','Jump')};
act=()=>{if(!WG||sure||mode!=='play')return a();squirt()};
actB=()=>{if(!WG||sure||mode!=='play')return b();if(WG.kind==='race'){WG.tip=!WG.tip;sfx.sel()}else b()};
actS=()=>{if(!WG||sure||mode!=='play')return s();tell_('The book can wait. Stop is just here.')}}

/* --- Magnús says what he wants to do, and the spot by the tub --- */
async function bdayAnnounce(){const b=bd(),b_=b.n>0;if(b.held){b.held=0;delete b.day}b.told=1;save();
await say(b_?[[SM,'Guess what day it is. Go on. It is my BIRTHDAY. Again!'],[SM,'Last year was carrying water. This year we THROW it.'],[partnerSays(),'Why is your water pistol bigger than you?'],[SM,'It is not bigger. It is the same size. Plus the tank.'],['','Find the balloons, past the picnic, when you are ready.']]
:[[SM,'Guess what day it is. Go on. It is my BIRTHDAY!'],[SM,'I have invented a race. Cups of water, right across the island, into a jug.'],[partnerSays(),'What if we spill it?'],[SM,'Then you go back for more. That is the beauty of it.'],['','Find the balloons, past the picnic, when you are ready.']]);
endTalk()}
async function bdayPlay(){const b=bd(),kind=bdayKind();if(!bdayToday()&&!b.told)await bdayAnnounce();
for(;;){const i=await ask(SM,kind==='race'?'The water race! Are you ready?':'The great water fight! Are you ready?',['Ready!','How do we play?','Not yet']);
if(i===1){await say(kind==='race'?[[SM,'Fill your cup at this tub and pour it in your jug, the one with the yellow flag.'],[SM,'Run and it slops everywhere. Walk gently, or use Tiptoe.'],[SM,'First jug with three cups of water in it wins.']]
 :[[SM,'Press Squirt. It aims at whoever is in front of you.'],[SM,'Fill up at the tub in the middle. Jump to dodge.'],[SM,`First to ${TOSCORE} soakings wins. It will be me.`]]);continue}
endTalk();if(i===0){b.told=0;bdBegin(kind)}return}}
/* one announcement to a chat, after the others have had their turns */
{const before=storyNext;storyNext=()=>{const n=before();if(n||!S.intro)return n;return bdayDue()&&!bd().told&&!isNight()?bdayAnnounce:null}}
spot({x:BDAY_A.x,z:BDAY_A.z,r:2.3,label:'Party',on:()=>area==='top'&&bdayG.visible&&!WG,act:()=>{sfx.pop();bdayPlay()}});
perFrame.push(()=>{const b=S.q.bday;
/* leaving summer readies the next birthday */
if(mode==='play'&&season!=='summer'&&b&&(b.held||b.told)){b.held=0;b.told=0;delete b.day}
const on=!!WG||(mode!=='title'&&bdayOn());bdayG.visible=on&&area==='top';bdayCol.off=!on;
/* wild flowers do not come up through the party */
if(bdayG.visible)flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&f.st!=='fade'&&Math.hypot(f.x-BDAY_A.x,f.z-BDAY_A.z)<2.6){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
if(bdayG.visible)balloons.forEach(q=>{q.g.position.y=q.y+Math.sin(now*1.4+q.i*2)*.08;q.g.rotation.z=Math.sin(now*.9+q.i)*.08})});

/* New Game+ journal (the order is part of the save code: only ever add to the end) */
FINDS.push(['bday','game','Magnús’s birthday','Wet all over, and worth it.',()=>bd().n>0]);
