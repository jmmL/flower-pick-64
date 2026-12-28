/* ===== winter: ice hockey. On some winter days Magnús and his playmate are out on the ice past the big oak,
   with Professor Hoot cheering. Join in: it is you and your partner against Magnús, first to three.
   Drag to skate, A to shoot. q4().hockeySeen: it has been found. q4().hockeyWins: matches won. ===== */
const RINK={x:5,z:27},HK_W=3.9,HK_H=5.8,HK_GOAL=1.35,HK_WIN=3;
const hkAt=(u,v)=>rvA(RINK.x,RINK.z,u,v);
/* "Occasionally": every winter day until you have come across it, then about one in two */
const hockeyDay=()=>season==='winter'&&!isNight()&&(!q4().hockeySeen||(x=>x-Math.floor(x))(Math.sin(S.day*91.7+2.3)*43758.5453)<.5);

/* --- the rink: ice, low boards and two goals. It is there all winter --- */
const rinkG=new T.Group();
{const ice=ctex(256,384,c=>{c.fillStyle='#d3ecf8';c.fillRect(0,0,256,384);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;for(let i=0;i<60;i++){const x=rnd()*256,y=rnd()*384;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+rnd()*30-15,y+rnd()*30-15,x+rnd()*50-25,y+rnd()*40-20);c.stroke()}
  c.strokeStyle='#d8605a';c.lineWidth=7;c.beginPath();c.moveTo(0,192);c.lineTo(256,192);c.stroke();c.strokeStyle='#5a86c8';c.lineWidth=5;c.beginPath();c.arc(128,192,46,0,7);c.stroke();for(const y of[26,358]){c.beginPath();c.arc(128,y,50,y<192?0:Math.PI,y<192?Math.PI:0);c.stroke()}});
 const sheet=prop(rinkG,new T.PlaneGeometry(HK_W*2,HK_H*2).rotateX(-Math.PI/2),Ph(0xffffff,{map:ice,shininess:70,specular:0x445566}),0,.045,0);sheet.receiveShadow=true;
 const wood=L(0xb88a5a),red=L(0xcf5148),net=B(0xffffff,{transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false}),side=(HK_W-HK_GOAL);
 for(const s of[-1,1]){prop(rinkG,new T.BoxGeometry(.16,.24,HK_H*2+.16),wood,s*HK_W,.12,0);
  for(const e of[-1,1])prop(rinkG,new T.BoxGeometry(side,.24,.16),wood,e*(HK_GOAL+side/2),.12,s*HK_H);
  for(const e of[-1,1])prop(rinkG,new T.CylinderGeometry(.07,.07,.9,8),red,e*HK_GOAL,.45,s*HK_H);
  prop(rinkG,new T.BoxGeometry(HK_GOAL*2,.1,.1),red,0,.88,s*HK_H);
  prop(rinkG,new T.PlaneGeometry(HK_GOAL*2,1.05),net,0,.42,s*(HK_H+.35)).rotation.x=s*.7}
 rinkG.position.set(RINK.x,0,RINK.z);rinkG.rotation.y=CYAW;rinkG.traverse(m=>{if(m.isMesh&&m.material!==net&&m!==sheet)m.castShadow=true});scene.add(rinkG)}
{const before=clearOf;clearOf=(x,z,pad)=>(season!=='winter'||Math.hypot(x-RINK.x,z-RINK.z)>pad+HK_H+1.2)&&before(x,z,pad)}

/* --- sticks, puck and the one-owl crowd --- */
/* one shape each: the shaft runs down and forward into a curved-up blade, wrapped in tape at both ends */
const hkSticks=[0x2e8ad0,0x3a9a5a,0xcf5148].map((paint,i)=>{const g=new T.Group(),wood=0xc89a62,tape=0x3a241a,lean=-.55,along=(t,r,l,c)=>tint(new T.CylinderGeometry(r,r,l,8).translate(0,t,0).rotateX(lean).translate(0,.57,-.31),c);
const blade=new T.Shape();blade.moveTo(-.07,0);blade.lineTo(.28,0);blade.quadraticCurveTo(.36,.01,.35,.1);blade.quadraticCurveTo(.3,.14,.22,.11);blade.lineTo(.04,.11);blade.lineTo(.02,.17);blade.lineTo(-.07,.15);blade.closePath();
prop(g,merge([along(0,.035,1.2,wood),along(.5,.045,.22,paint),along(.2,.038,.12,paint),along(.63,.052,.05,tape),
tint(new T.ExtrudeGeometry(blade,{depth:.06,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:6}).translate(0,.01,-.03),tape),tint(new T.BoxGeometry(.09,.116,.09).translate(.15,.068,0),0xf8f2e6)]),VC(),0,0,.05);
g.rotation.order='YXZ';g.visible=false;shad(g);scene.add(g);return g});
const hkPuck=prop(scene,new T.CylinderGeometry(.24,.24,.13,18),Ph(0x26222a,{shininess:60}),0,.12,0);hkPuck.visible=false;hkPuck.castShadow=true;
const hkOwl=mkOwl();hkOwl.g.visible=false;scene.add(hkOwl.g);
{const q=hkAt(-HK_W-1,-.6);hkOwl.g.position.set(q.x,0,q.z);const c=hkAt(0,0);hkOwl.g.rotation.y=Math.atan2(c.x-q.x,c.z-q.z)*.55+CYAW*.45}
const hkCheer=[speech('HOO-RAY!','#ffe8a8'),speech('TOO-WHIT!','#e8f4ff'),speech('GOAL!','#ffd0c0')];hkCheer.forEach(s=>{s.material.depthTest=false;s.renderOrder=6;s.visible=false;scene.add(s)});
let hkShout=null,hkShoutT=0,hkFlap=0;
function hkHoot(i){hkCheer.forEach(s=>s.visible=false);hkShout=hkCheer[i];hkShoutT=1.5;hkFlap=1.8;const o=hkOwl.g.position;hkShout.position.set(o.x,2.3,o.z);hkShout.visible=true;tweet(0,420,330,.22,.08);tweet(.28,420,300,.4,.09)}

/* --- the match, in the rink's own measurements: u across the screen, v towards you. Your goal is at v=+H --- */
let hk=null;/* {play:whether you are in it, p:players, puck} */
const hkSpeed=()=>({hero:6,mate:3.6,mag:4.1});
function hkFaceOff(m,toward=0){Object.assign(m.puck,{u:0,v:toward,vu:0,vv:0});const at={hero:[0,2.6],mate:[-2.2,1],mag:[.4,-2.6]};
 m.p.forEach(p=>{[p.u,p.v]=at[p.role];if(!m.play&&p.role==='mate')[p.u,p.v]=[0,2.4];p.vu=p.vv=0;p.cool=.5})}
function hkNew(play){const actors=play?[['hero',HERO],['mate',PART],['mag',MAG]]:[['mate',PART],['mag',MAG]];
 const m={play,p:actors.map(([role,A])=>({role,A,u:0,v:0,vu:0,vv:0,face:role==='mag'?0:Math.PI,cool:0,swing:0,ph:0})),puck:{u:0,v:0,vu:0,vv:0},us:0,them:0,wait:1.2,say:'',sayT:0,quit:0,over:false};hkFaceOff(m);return m}
const hkSay=(t,s=1.8)=>{hk.say=t;hk.sayT=s};
function hkHit(p,u,v,speed,wild){const k=hk.puck,du=u-k.u,dv=v-k.v,d=Math.hypot(du,dv)||1,a=Math.atan2(du/d,dv/d)+rand(-wild,wild);k.vu=Math.sin(a)*speed;k.vv=Math.cos(a)*speed;p.swing=.28;p.face=Math.atan2(du,dv);
 if(AC){nz(at(0),.06,.22,'bandpass',1800,1,sfxBus)}}
/* where someone wants to skate to: behind the puck, on the side away from where they mean to send it */
function hkBehind(p,gu,gv){const k=hk.puck,du=gu-k.u,dv=gv-k.v,d=Math.hypot(du,dv)||1,nu=du/d,nv=dv/d,ahead=(p.u-k.u)*nu+(p.v-k.v)*nv;
 if(ahead>0){/* on the wrong side of it: go round, not through */const side=(p.u-k.u)*nv-(p.v-k.v)*nu<0?-1:1;return[k.u+side*nv*1.3-nu*.5,k.v-side*nu*1.3-nv*.5]}
 return[k.u-nu*.6,k.v-nv*.6]}
function hkThink(p){const k=hk.puck,reach=Math.hypot(k.u-p.u,k.v-p.v)<1.05;
 if(p.role==='mag'){if(reach&&!p.cool&&p.v<k.v+.2){hkHit(p,clamp(k.u*.3,-1,1),HK_H,hk.play?6.5:7,.34);p.cool=hk.play?2.2:1.6}
  /* he hangs back when it is up your end, so there is a way past him */
  return hk.play&&k.v>1.6?[k.u*.5,-.6]:hkBehind(p,0,HK_H)}
 /* your partner: goes for it when nearer than you, and otherwise waits up front for a pass */
 const me=hk.p.find(o=>o.role==='hero'),mine=!me||Math.hypot(k.u-p.u,k.v-p.v)+.5<Math.hypot(k.u-me.u,k.v-me.v);
 if(reach&&!p.cool&&p.v>k.v-.2){hkHit(p,rand(-.8,.8),-HK_H,hk.play?6:7,.3);p.cool=1.9}
 return mine?hkBehind(p,0,-HK_H):[clamp(-k.u*.7,-2.6,2.6),clamp(k.v-2.2,-3.6,3)]}
function hkStep(dt,want){const m=hk,k=m.puck,speeds=hkSpeed();
 m.p.forEach(p=>{p.cool=Math.max(0,p.cool-dt);p.swing=Math.max(0,p.swing-dt);let tu=0,tv=0;
  if(m.wait<=0&&!m.over){if(p.role==='hero'){if(want){tu=want.u*speeds.hero;tv=want.v*speeds.hero}}
   else{const[x,y]=hkThink(p),du=x-p.u,dv=y-p.v,d=Math.hypot(du,dv),s=speeds[p.role]*Math.min(1,d/.5);if(d>.05){tu=du/d*s;tv=dv/d*s}}}
  /* skates: slow to get going and slow to stop, but not for the player, who should feel in charge */
  const grip=Math.min(1,dt*(p.role==='hero'?9:4));p.vu+=(tu-p.vu)*grip;p.vv+=(tv-p.vv)*grip;
  p.u=clamp(p.u+p.vu*dt,-HK_W+.45,HK_W-.45);p.v=clamp(p.v+p.vv*dt,-HK_H+.45,HK_H-.45)});
 for(let i=0;i<m.p.length;i++)for(let j=i+1;j<m.p.length;j++){const a=m.p[i],b=m.p[j],du=b.u-a.u,dv=b.v-a.v,d=Math.hypot(du,dv);if(d<.95&&d>0){const push=(.95-d)/2;a.u-=du/d*push;a.v-=dv/d*push;b.u+=du/d*push;b.v+=dv/d*push}}
 if(m.wait>0){m.wait-=dt;return 0}
 const n=Math.ceil(dt/.012);for(let s=0;s<n;s++){const d=dt/n;k.u+=k.vu*d;k.v+=k.vv*d;const f=Math.pow(.55,d);k.vu*=f;k.vv*=f;
  for(const p of m.p){const du=k.u-p.u,dv=k.v-p.v,r=Math.hypot(du,dv);if(r<.72&&r>0){const nu=du/r,nv=dv/r;k.u=p.u+nu*.72;k.v=p.v+nv*.72;const into=(p.vu-k.vu)*nu+(p.vv-k.vv)*nv;if(into>-1){const push=Math.max(0,into)+1.1;k.vu+=nu*push;k.vv+=nv*push}}}
  const wall=HK_W-.3;if(Math.abs(k.u)>wall){k.u=clamp(k.u,-wall,wall);k.vu*=-.75}
  if(Math.abs(k.v)>HK_H-.3){if(Math.abs(k.u)<HK_GOAL-.1){if(Math.abs(k.v)>HK_H+.1){const who=k.v<0?1:-1;k.vu=k.vv=0;return who}}else{k.v=clamp(k.v,-HK_H+.3,HK_H-.3);k.vv*=-.75}}
  /* never left stuck in a corner */
  if(Math.abs(k.u)>wall-.35&&Math.abs(k.v)>HK_H-.8&&Math.hypot(k.vu,k.vv)<1.2){k.vu=-Math.sign(k.u)*2.5;k.vv=-Math.sign(k.v)*2.5}}
 const sp=Math.hypot(k.vu,k.vv);if(sp>13){k.vu*=13/sp;k.vv*=13/sp}
 return 0}
/* put everybody where the match says they are */
function hkShow(dt){const m=hk;
 m.p.forEach((p,i)=>{const s=Math.hypot(p.vu,p.vv),A=p.A,q=hkAt(p.u,p.v);if(s>.6&&!p.swing)p.face=turn(p.face,Math.atan2(p.vu,p.vv),Math.min(1,dt*10));p.ph+=s*dt*1.7;
  const ang=p.face+CYAW;
  if(p.role==='hero'){pl.x=q.x;pl.z=q.z;pl.y=0;pl.ang=ang;pl.vx=pl.vz=0;A.g.position.set(q.x,0,q.z);A.g.rotation.y=ang}
  A.x=q.x;A.z=q.z;A.y=0;A.ang=ang;A.mv=Math.min(.6,s/8);A.ph=p.ph;A.air=false;A.pose='';if(p.role!=='hero'){A.g.visible=area==='top';A.g.position.set(q.x,0,q.z);A.g.rotation.y=ang}
  const stick=hkSticks[p.role==='hero'?0:p.role==='mate'?1:2],f=p.role==='hero'?.74:.68,side=p.role==='hero'?.48:.42,swing=p.swing>0?Math.sin(p.swing/.28*Math.PI*2)*1.1:0;
  stick.visible=area==='top';stick.position.set(q.x+Math.sin(ang)*f+Math.cos(ang)*side,.02,q.z+Math.cos(ang)*f-Math.sin(ang)*side);stick.rotation.set(0,ang-swing*.5,0)});
 const q=hkAt(m.puck.u,m.puck.v);hkPuck.position.set(q.x,.12,q.z);hkPuck.visible=area==='top'}
function hkHide(){hkSticks.forEach(s=>s.visible=false);hkPuck.visible=false}
/* send the players back to the club */
function hkRelease(){if(!hk)return;hk.p.forEach(p=>{if(p.role==='hero')return;const k=p.A;if(k.st==='cut'){k.st='base';k.x=k.bx;k.z=k.bz;k.pose='';k.mv=0}});hk=null;hkHide()}

/* --- joining in --- */
let hkPress=null;
const hkView={p:new T.Vector3(),l:new T.Vector3()};
function hkWant(){const kx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),kv=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);
 if(kx||kv){const d=Math.hypot(kx,kv);return{u:kx/d,v:kv/d}}
 const g=padRead();if(g.m>PAD_DEAD)return{u:g.x/g.m,v:g.y/g.m};
 if(!hkPress||!hkPress.drag)return null;
 const x=hkPress.x-hkPress.ax,y=hkPress.y-hkPress.ay,d=Math.hypot(x,y);if(d<8)return null;const c=Math.min(1,(d-8)/44);
 const h=Math.hypot(x,y*1.3);return{u:x/h*c,v:y*1.3/h*c}}
/* A: a shot at goal if the puck is in reach, with a little help with the aim. Otherwise a dash for it */
function hockeyShoot(){if(!hk||!hk.play||hk.over||hk.wait>0)return;const me=hk.p[0],k=hk.puck;if(me.cool)return;
 if(Math.hypot(k.u-me.u,k.v-me.v)<1.45){hkHit(me,clamp(me.vu*.22,-1,1),-HK_H,11,.08);me.cool=.5}
 else{const du=k.u-me.u,dv=k.v-me.v,d=Math.hypot(du,dv)||1;me.vu=du/d*9;me.vv=dv/d*9;me.cool=.8;sfx.jump()}}
function hockeyStop(){if(!hk||!hk.play)return;if(hk.quit>0||hk.over){hockeyLeave();hint('Magnús says that counts as a win for him.',3)}else{hk.quit=2.5;sfx.sel()}}
function hockeyLeave(){hkRelease();hkPress=null;stickEl.hidden=true;heroCut=false;camOv=null;mode='play';caption('');const q=hkAt(0,HK_H+1.3);pl.x=q.x;pl.z=q.z;pl.ang=CYAW+Math.PI;snapCam()}
function hockeyStart(){flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-RINK.x,f.z-RINK.z)<HK_H+3){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 hkRelease();q4().hockeySeen=1;save();hk=hkNew(true);[MAG,PART].forEach(k=>{k.st='cut';k.pose=''});mode='hockey';tgt=null;holding=false;pl.vx=pl.vz=0;heroCut=true;$('hint').hidden=true;
 camOv=hkView;hkCamera();hkShow(0);snapCam();hkSay(`You and ${PART.name} against Magnús. First to ${HK_WIN}!`,3.5);hkHoot(1)}
/* looking down the rink from behind your own goal; lower and wider when the phone is on its side */
function hkCamera(){const low=innerHeight<500,a=hkAt(0,low?11:11.4),b=hkAt(0,low?.2:.9);hkView.p.set(a.x,low?11.4:12.6,a.z);hkView.l.set(b.x,0,b.z)}
async function hockeyEnd(){const m=hk,win=m.us>=HK_WIN;m.over=true;const c=win&&daily('hockeyDay')?20:0;if(win)q4().hockeyWins=(q4().hockeyWins||0)+1;S.coins+=c;updHud();save(true);
 if(win){sfx.fanfare();confetti(RINK.x,3,RINK.z,60);hkHoot(0)}else hkHoot(1);
 await wait(1.6);if(hk!==m)return;hockeyLeave();
 await narrate(win?`You win, ${m.us} goals to ${m.them}!${c?` Magnús pays up ${c} coins, very slowly.`:''} Professor Hoot gives it full marks.`:`Magnús wins, ${m.them} goals to ${m.us}. Professor Hoot says it was the taking part, then asks for a rematch.`)}

cv.addEventListener('pointerdown',e=>{if(mode!=='hockey'||hkPress)return;e.preventDefault();initAudio();try{cv.setPointerCapture(e.pointerId)}catch(_){}hkPress={id:e.pointerId,ax:e.clientX,ay:e.clientY,x:e.clientX,y:e.clientY,drag:true}});
cv.addEventListener('pointermove',e=>{const p=hkPress;if(!p||e.pointerId!==p.id)return;p.x=e.clientX;p.y=e.clientY;const x=p.x-p.ax,y=p.y-p.ay,d=Math.hypot(x,y);if(d>REACH){p.ax+=x*(1-REACH/d);p.ay+=y*(1-REACH/d)}});
{const up=e=>{if(hkPress&&e.pointerId===hkPress.id){hkPress=null;if(mode==='hockey')stickEl.hidden=true}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}

perFrame.push(dt=>{const winterTop=season==='winter'&&area==='top';rinkG.visible=season==='winter';
 if(hk&&hk.play&&mode!=='hockey'){const was=mode;hockeyLeave();mode=was}
 const near=Math.hypot(pl.x-RINK.x,pl.z-RINK.z),day=hockeyDay();
 /* when you are close by on a hockey day, the two of them are out there playing */
 if(!hk&&winterTop&&day&&near<20&&mode==='play'&&S.intro&&MAG.st==='base'&&PART.st==='base'){hk=hkNew(false);[MAG,PART].forEach(k=>{k.st='cut';k.pose=''})}
 if(hk&&!hk.play&&(!winterTop||!day||near>22||mode==='title'||hk.p.some(p=>p.A.st!=='cut')))hkRelease();
 if(hk&&!hk.play&&!q4().hockeySeen&&near<11){q4().hockeySeen=1;save();hint('Ice hockey! I wonder if they need another player.',4)}
 /* otherwise, one nudge a day to go and look */
 if(day&&mode==='play'&&area==='top'&&S.intro&&kidsHere()&&q4().hockeyTold!==S.day&&Math.hypot(pl.x-MAG.x,pl.z-MAG.z)<9&&$('hint').hidden&&!$('banner')){q4().hockeyTold=S.day;hint('Clack... clack... What is that noise, out past the big oak?',4)}
 if(hk){
  if(hk.play){hkCamera();hk.quit=Math.max(0,hk.quit-dt);hk.sayT=Math.max(0,hk.sayT-dt);const want=hk.over?null:hkWant();
   stickEl.hidden=!hkPress;if(hkPress){stickEl.style.transform=`translate(${hkPress.ax}px,${hkPress.ay}px)`;const x=hkPress.x-hkPress.ax,y=hkPress.y-hkPress.ay,c=Math.min(1,FULL/(Math.hypot(x,y)||1));knobEl.style.transform=`translate(${x*c}px,${y*c}px)`}
   const goal=hk.over?0:hkStep(dt,want);
   if(goal){if(goal>0)hk.us++;else hk.them++;sfx.pop();burst(hkPuck.position.x,.8,hkPuck.position.z,[0xfff6d0,0x9ad8ff,0xffc0d8],30,{spd:2.5,up:4});
    hkSay(goal>0?pickOne(['GOAL! What a shot!','GOAL! Right in the net!']):pickOne(['Magnús scores! He does a lap.','Magnús scores! Insufferable.']),2);hkHoot(goal>0?2:1);
    if(hk.us>=HK_WIN||hk.them>=HK_WIN)hockeyEnd();else{hkFaceOff(hk,goal>0?-.8:.8);hk.wait=1.6}}
   if(hk){hkShow(dt);caption(`${hk.quit>0?'Tap Stop again to leave the game.':hk.sayT>0?hk.say:'Drag to skate. Shoot at the far goal!'}  Us ${hk.us} : ${hk.them} Magnús`)}}
  else{const goal=hkStep(dt);if(goal){hkHoot(2);hkFaceOff(hk);hk.wait=2;hk.p.forEach(p=>{if(p.role===(goal>0?'mate':'mag'))p.A.hop=1.2})}hkShow(dt)}}
 /* Professor Hoot watches from the side */
 hkOwl.g.visible=winterTop&&!!hk;if(hkOwl.g.visible){hkFlap=Math.max(0,hkFlap-dt);hkOwl.live(dt,hkFlap>0);hkOwl.g.position.y=hkFlap>0?Math.abs(Math.sin(now*9))*.3:0}
 if(hkShout){hkShoutT-=dt;if(hkShoutT<=0||!hk){hkShout.visible=false;hkShout=null}}});
onSeason.push(()=>{if(hk&&hk.play)hockeyLeave();else hkRelease();rinkG.visible=season==='winter'});
spot({x:RINK.x,z:RINK.z,r:HK_H+.6,label:'Join in',on:()=>season==='winter'&&area==='top'&&!!hk&&!hk.play,act:async()=>{
 if(!q4().hockeyMet){q4().hockeyMet=1;q4().hockeySeen=1;save();await say([[SM,'You want to play? Fine. Two against one. I am still going to win.'],['','Drag to skate. A shoots at the far goal, or dashes for the puck. First to three.']]);endTalk()}
 hockeyStart()}});
