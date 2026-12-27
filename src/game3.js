/* ===== seasons & time ===== */
const C=h=>new T.Color(h);
const PAL={summer:{day:{fog:C(0xf2e1c2),hs:C(0xffe8c4),hg:C(0x7a7448),hi:.66,dc:C(0xffd49a),di:.86},
 dusk:{fog:C(0xe6b896),hs:C(0xffc89a),hg:C(0x6a5a48),hi:.7,dc:C(0xff9a60),di:.55},
 night:{fog:C(0x2e3858),hs:C(0x8090c8),hg:C(0x34344a),hi:.6,dc:C(0x9ab0f0),di:.32}},
 winter:{day:{fog:C(0xe4e6ee),hs:C(0xeef2ff),hg:C(0x969cb4),hi:.6,dc:C(0xfff0e2),di:.46},
 dusk:{fog:C(0xe4c4bc),hs:C(0xffd0b8),hg:C(0x7a7088),hi:.54,dc:C(0xffa080),di:.36},
 night:{fog:C(0x2c3656),hs:C(0x90a0d8),hg:C(0x3a3a52),hi:.46,dc:C(0xa0b4f0),di:.22}}};
/* lighting and fog for spring and autumn; their skies are in sky.js */
PAL.spring={day:{fog:C(0xe4efe0),hs:C(0xfff0e4),hg:C(0x74804c),hi:.68,dc:C(0xffdcb4),di:.84},
 dusk:{fog:C(0xf0c4bc),hs:C(0xffc4bc),hg:C(0x6a5a58),hi:.72,dc:C(0xff9c80),di:.52},
 night:{fog:C(0x363a66),hs:C(0x9090d0),hg:C(0x343450),hi:.62,dc:C(0xaab0f4),di:.32}};
PAL.autumn={day:{fog:C(0xeed6b4),hs:C(0xffdcb0),hg:C(0x7e6440),hi:.66,dc:C(0xffc080),di:.86},
 dusk:{fog:C(0xdca07c),hs:C(0xffb484),hg:C(0x6a4c3c),hi:.7,dc:C(0xff8444),di:.55},
 night:{fog:C(0x2e2c4a),hs:C(0x8886b8),hg:C(0x38303c),hi:.6,dc:C(0xa4a8e0),di:.32}};
const RAINP={fog:C(0xa8b0b4),hs:C(0xd0d8e0),hg:C(0x6a7068),hi:.8,dc:C(0xc0c8d0),di:.25};
const SEAS={summer:{ground:grassT,side:dirtT,shore:sandT,shoreC:0xdcc28c,water:waterT,pond:pondT,leaf:[0x6f9a4c,0x7ea957,0x8fb35f],ced:0x5c8a55,bun:0xc9a27e,roof:0xffffff,stem:0x4e7f3c,cap:0x7fa556,dig:0x9a7050},
 winter:{ground:snowT,side:snowSideT,shore:icyT,shoreC:0xe6e8ec,water:iceT,pond:pondIceT,leaf:[0xe6ece8,0xeef2ee,0xf6f7f4],ced:0x3f7656,bun:0xf6f2ec,roof:0xded8d4,stem:0x4f7d52,cap:0xfbf8f2,dig:0xe4e0dc}};
let planted='';
function applySeason(s){season=s;const Q=SEAS[s];document.body.classList.toggle('winter',s==='winter');
topM.map=Q.ground;sideM.map=Q.side;shoreM.map=Q.shore;shoreSideM.color.setHex(Q.shoreC);waterM.map=Q.water;pondM.map=Q.pond;[topM,sideM,shoreM,waterM,pondM].forEach(m=>m.needsUpdate=true);
leafM.forEach((m,i)=>m.color.setHex(Q.leaf[i]));cedM.color.setHex(Q.ced);bunM.color.setHex(Q.bun);bunM.color.r/=bunBase.r;bunM.color.g/=bunBase.g;bunM.color.b/=bunBase.b;/* the season's coat, over the painted skin */roofM.color.setHex(Q.roof);stemM.color.setHex(Q.stem);capM.color.setHex(Q.cap);digM.color.setHex(Q.dig);
seaU.sh.value.setHex(s==="winter"?0xc8dce8:0x5cbcb6);seaU.dp.value.setHex(s==="winter"?0x6a8cae:0x2a6898);OCC.forEach(o=>o.g.traverse(m=>{const r=m.userData.src;if(r){m.material.color.copy(r.color);m.material.map=r.map;m.material.needsUpdate=true}}));SUM.forEach(o=>o.visible=s!=='winter');WIN.forEach(o=>o.visible=s==='winter');
/* the meadow stays put unless the season changes, so pressing Start does not replant it before your eyes */
{const keep=f=>f.st==='held'||(s===planted&&!f.hab&&!f.garden);flowers.forEach(f=>{if(!keep(f))scene.remove(f.g)});flowers=flowers.filter(keep);planted=s}HAB.forEach(h=>{h.f=null;h.t=rand(0,2)});clearDyn(['harebell']);
onSeason.forEach(f=>f(s));plantMeadow();spawnGarden();setupWeather();applyLook();
try{localStorage.setItem('fp64season',s)}catch(e){}updHud()}
function cyc(t){if(t<.6)return['day','day',0];if(t<.68)return['day','dusk',(t-.6)/.08];if(t<.74)return['dusk','night',(t-.68)/.06];if(t<.9)return['night','night',0];if(t<.95)return['night','dusk',(t-.9)/.05];return['dusk','day',(t-.95)/.05]}
const tc1=new T.Color(),tc2=new T.Color(),tc3=new T.Color();let tday=.08;
/* 1 in full daylight, 0 at dusk and night: cloud leaves the pink evenings and their long shadows alone */
const daylight=t=>{const[a,b,k]=cyc(t);return(a==='day'?1-k:0)+(b==='day'?k:0)};
function applyTime(t){const[a,b,k]=cyc(t),P=PAL[season],A=P[a],Bp=P[b],rw=WX.rain*.8*(1-nf*.7);
const mix=(key,out)=>{out.copy(A[key]).lerp(Bp[key],k);if(rw>0)out.lerp(RAINP[key],rw);return out},mixN=key=>lerp(lerp(A[key],Bp[key],k),RAINP[key],rw);
nf=t<.68?0:t<.74?(t-.68)/.06:t<.9?1:t<.95?1-(t-.9)/.05:0;
mix('fog',scene.fog.color);if(WX.fog>0)scene.fog.color.lerp(tc3.set(nf>.5?0x5a6480:0xe8e8e4),WX.fog*.7);
mix('hs',hemi.color);mix('hg',hemi.groundColor);hemi.intensity=mixN('hi');mix('dc',dl.color);dl.intensity=mixN('di');fill.intensity=.22;
scene.fog.near=lerp(lerp(34,18,WX.rain),5,WX.fog);scene.fog.far=lerp(lerp(95,70,WX.rain),34,WX.fog);
aimSun(t);
skyColours(a,b,k,rw,season==='winter'?WX.heavy*.5*daylight(t):0);
setSky(t);ffM.opacity=nf*.9*(1-WX.rain);
winM.emissive.setHex(0xe09040).multiplyScalar(.12+.9*Math.max(nf,WX.rain*.5));win60M.emissive.copy(winM.emissive);
SP.forEach(s=>{if(s.glow)s.pm.emissive.setHex(s.col).multiplyScalar(.08+s.glow*Math.max(nf,area==='cave'?1:0,WX.fog*.4))});
const wn=season==="winter";brightM.uniforms.th.value=lerp(wn?.95:.88,wn?.8:.55,nf);compM.uniforms.k.value=lerp(wn?.1:.38,wn?.3:.9,nf);compM.uniforms.warm.value=season==='winter'?.05:.5;compM.uniforms.cave.value=0;
skyGrp.visible=true;
if(area==='cave'){scene.fog.color.setHex(0x07040d);scene.fog.near=7;scene.fog.far=34;hemi.color.setHex(0x7a6aaa);hemi.groundColor.setHex(0x201830);hemi.intensity=.24;dl.intensity=0;fill.intensity=.02;skyGrp.visible=false;brightM.uniforms.th.value=.78;compM.uniforms.k.value=.35;compM.uniforms.cave.value=.6}
R.setClearColor(scene.fog.color)}
const SEASON_SONG={spring:'spring',summer:'day',autumn:'autumn',winter:'win'};
const autoSong=()=>area==='cave'?'cave':area==='reef'?'reef':isNight()?'night':WX.rain>.3?'rain':SEASON_SONG[season];

/* ===== movement & animation ===== */
/* A finger (or the mouse) on the view walks Gus. A tap sends him to the spot. Drag, and he goes the way you
   drag, faster the further you pull, so walking towards you needs no room below him. Holding still walks to
   the spot under the finger. The anchor trails a long drag, so turning back takes only a short pull. */
const SLOP=12,FULL=60,REACH=70,HOLD=180;
let press=null,padWalk=null;/* set by pad.js while its stick is pushed */
const stickEl=$('stick'),knobEl=stickEl.firstElementChild;
function steer(){if(press&&(mode!=='play'||!holding)){press=null;holding=false}
if(padWalk){press=null;holding=false;stickEl.hidden=true;return padWalk}
const on=!!press&&press.drag;stickEl.hidden=!on;if(!press)return null;
if(!on){if(!press.walk&&performance.now()-press.t>HOLD){press.walk=true;tgt=ground(press)}return null}
const x=press.clientX-press.ax,y=press.clientY-press.ay,d=Math.hypot(x,y);
stickEl.style.transform=`translate(${press.ax}px,${press.ay}px)`;const c=Math.min(1,FULL/(d||1));knobEl.style.transform=`translate(${x*c}px,${y*c}px)`;
if(d<SLOP)return{x:0,z:0,sp:0};
/* the ground is seen at a slant, so up and down the screen count for more: he goes where the finger points */
const h=Math.hypot(x,y*1.4),v=rv(x/h,y*1.4/h);return{x:v.x,z:v.z,sp:Math.min(1,.3+.7*(d-SLOP)/(FULL-SLOP))}}
/* rocks Gus can jump onto: a helping hand once he has jumped high enough, so it takes timing but not precision */
const LIP=.25,plat=(x,z,pad)=>PLATS.find(p=>Math.hypot(x-p.x,z-p.z)<p.r+pad);
let teeter=0,takeoff=0;
function rockHelp(dt){if(pl.gr){takeoff=pl.y;return}
const p=plat(pl.x,pl.z,.8);if(!p||pl.y<p.top-.3||takeoff>=p.top-.3)return;/* too low, or he is jumping off it */
const ox=p.x-pl.x,oz=p.z-pl.z,d=Math.hypot(ox,oz);
if(d>p.r*.6){if((Math.sin(pl.ang)*ox+Math.cos(pl.ang)*oz)/d>.5){pl.x+=ox/d*3*dt;pl.z+=oz/d*3*dt}}/* facing it: drift in */
else{const k=Math.exp(-dt*9);pl.vx*=k;pl.vz*=k}}/* over the middle: don't sail past */
/* on top he walks carefully, and teeters at the edge for a moment before stepping off */
function rockEdge(dt,x0,z0){const p=pl.gr&&plat(x0,z0,LIP);if(!p||Math.abs(pl.y-p.top)>.05){teeter=0;return}
const ox=pl.x-p.x,oz=pl.z-p.z,d=Math.hypot(ox,oz),r=p.r+LIP-.01;if(d<=r){teeter=0;return}
if((teeter+=dt)<.45){pl.x=p.x+ox/d*r;pl.z=p.z+oz/d*r}}
const marker=M(new T.RingGeometry(.35,.55,24),B(0xfff6e6,{transparent:true,opacity:.8,depthWrite:false}));marker.rotation.x=-Math.PI/2;marker.visible=false;scene.add(marker);
/* things that stand in the way but are built where nothing outside can name them: {g, r} */
const MOVERS=[];
function pushOut(o,y=0){for(const c of cols){if(c.pass||c.off||(c.s&&c.s!==(season==='winter'?'winter':'summer')))continue;const ox=o.x-c.x,oz=o.z-c.z,od=Math.hypot(ox,oz),r=c.r+.45;if(od<r&&od>0){o.x=c.x+ox/od*r;o.z=c.z+oz/od*r}}
for(const p of PLATS)if(y<p.top-.3){const ox=o.x-p.x,oz=o.z-p.z,od=Math.hypot(ox,oz),r=p.r+.5;if(od<r&&od>0){o.x=p.x+ox/od*r;o.z=p.z+oz/od*r}}
if(inCaveXZ(o.x,o.z)){const dx=o.x-CAVE.x,dz=o.z-CAVE.z,d=Math.hypot(dx,dz),Rr=CAVE.r-.6;if(d>Rr){o.x=CAVE.x+dx/d*Rr;o.z=CAVE.z+dz/d*Rr}}
else if(inReefXZ(o.x,o.z)){const dx=o.x-RF.x,dz=o.z-RF.z,d=Math.hypot(dx,dz);if(d>RF.r){o.x=RF.x+dx/d*RF.r;o.z=RF.z+dz/d*RF.r}}
else{const pr=Math.hypot(o.x,o.z),lim=coastR(Math.atan2(o.z,o.x))+WALK;if(pr>lim){o.x*=lim/pr;o.z*=lim/pr}}}
const turn=(a,b,k)=>{let d=b-a;d=Math.atan2(Math.sin(d),Math.cos(d));return a+d*k};
let lastStep=0;
function footSurface(){if(area==='cave')return 'stone';if(inRockPool(pl.x,pl.z))return 'water';return season==='winter'?'snow':'grass'}
function updPlayer(dt){const A=HERO,st8=steer();
if(heroCut){A.x=pl.x;A.z=pl.z;A.y=groundAt(pl.x,pl.z,pl.y);A.ang=pl.ang;A.air=false;return}
let dx=0,dz=0,sp=0;const kx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),kz=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);
if(mode==='play'){if(kx||kz){const kv=rv(kx,kz);dx=kv.x;dz=kv.z;tgt=null;sp=1}else if(st8){dx=st8.x;dz=st8.z;sp=st8.sp}else if(tgt){dx=tgt.x-pl.x;dz=tgt.z-pl.z;const d=Math.hypot(dx,dz);if(d<.2){if(!holding)tgt=null}else sp=Math.min(1,d/.8)}}
else if(talkCam&&(mode==='dialog'||mode==='haggle')){dx=TALK.x-pl.x;dz=TALK.z-pl.z;const d=Math.hypot(dx,dz);sp=d>.1?Math.min(.6,d):0}
const d=Math.hypot(dx,dz)||1,SPD=area==='reef'?3.8:pl.gr&&pl.y>1&&plat(pl.x,pl.z,LIP)?3.5:6.4;pl.vx+=(dx/d*SPD*sp-pl.vx)*Math.min(1,dt*11);pl.vz+=(dz/d*SPD*sp-pl.vz)*Math.min(1,dt*11);
if(pl.pose==='dive'||pl.pose==='dig'||mode==='busy'&&pl.gr){pl.vx*=.8;pl.vz*=.8}
const ox0=pl.x,oz0=pl.z;pl.x+=pl.vx*dt;pl.z+=pl.vz*dt;pushOut(pl,pl.y);if(area==='reef')reefSlide(pl,ox0,oz0);rockEdge(dt,ox0,oz0);rockHelp(dt);
if(tgt&&!holding&&mode==='play'&&sp>.5){stuck=Math.hypot(pl.x-ox0,pl.z-oz0)<dt*1.5?stuck+dt:0;if(stuck>.35){tgt=null;stuck=0}}
const g=groundAt(pl.x,pl.z,pl.y),prevY=pl.y;let landed=false;
if(pl.pose==='dive'){pl.y-=dt*3.2;pl.vy=0}else{const fl=floating();pl.vy-=(fl&&pl.vy>0?17:28)*dt;if(fl&&pl.vy<-1.5)pl.vy=-1.5;pl.y+=pl.vy*dt;
if(pl.y<=g||(pl.gr&&pl.vy<=0&&pl.y-g<.45)){if(!pl.gr){
 landed=true;
 if(area!=='reef'&&(prevY>=g||pl.y>g-.5))sfx.land(footSurface(),clamp(-pl.vy/12,0,1));
 if(pl.y>g-.5){ringCheck();onLand.forEach(f=>f())}
}pl.y=g;pl.vy=0;pl.gr=true}else pl.gr=false}
const s=Math.hypot(pl.vx,pl.vz),speed=Math.min(1,s/SPD);if(talkCam&&mode!=='play'&&s<.5)pl.ang=turn(pl.ang,turn(Math.atan2(MAG.x-pl.x,MAG.z-pl.z),CYAW,.5),Math.min(1,dt*8));else if(s>.6)pl.ang=turn(pl.ang,Math.atan2(pl.vx,pl.vz),Math.min(1,dt*14));
pl.ph+=s*dt*2.6;const st=Math.floor(pl.ph/Math.PI);
if(landed){lastStep=st;footprint(-1);footprint(1)}
else if(st!==lastStep&&pl.gr&&s>1&&area!=='reef'){lastStep=st;sfx.step(footSurface(),speed);footprint(st&1?-1:1)}
if(s>3&&pl.gr&&area!=='reef'&&Math.random()<dt*6)burst(pl.x,pl.y+.1,pl.z,area==='cave'?0x6a5a7a:season==='winter'?0xffffff:0xd8c49a,1,{k:'dirt',spd:.6,up:1.2,life:.35,sz:.7});
A.x=pl.x;A.y=pl.y;A.z=pl.z;A.ang=pl.ang;A.mv=speed;A.ph=pl.ph;A.air=!pl.gr;A.pose=pl.pose;
if(tgt&&mode==='play'){marker.visible=true;marker.position.set(tgt.x,groundAt(tgt.x,tgt.z,99)+.05,tgt.z);marker.scale.setScalar(1+Math.sin(now*10)*.15)}else marker.visible=false}
function updNPCs(dt){const night=isNight();NPCS().forEach((k,i)=>{k.hop=Math.max(0,k.hop-dt);k.pout=Math.max(0,k.pout-dt);k.talk=Math.max(0,k.talk-dt);if(k.walkAway)k.walkAway=Math.max(0,k.walkAway-dt);
if(k.st==='cut'){k.y=0;return}
let tx=k.bx,tz=k.bz,spd=1.6;if(night&&(k.st==='base'||k.st==='back'))k.st='home';
if(k.st==='home'){tx=DOOR.x+(i?.4:-.4);tz=DOOR.z;spd=2.4;if(Math.hypot(tx-k.x,tz-k.z)<.2)k.st='inside'}
if(k.st==='inside'){if(!night){k.st='back';k.x=DOOR.x;k.z=DOOR.z}else{k.g.visible=false;return}}
k.g.visible=area==='top';
if(k.st==='back'&&Math.hypot(k.bx-k.x,k.bz-k.z)<.15)k.st='base';
/* someone is standing on their spot: they wait beside them rather than barge */
if(k.st!=='home'&&Math.hypot(pl.x-k.bx,pl.z-k.bz)<.9&&Math.hypot(k.bx-k.x,k.bz-k.z)<1.6){tx=k.x;tz=k.z}
const dx=tx-k.x,dz=tz-k.z,d=Math.hypot(dx,dz),mv=Math.min(d,spd*dt);if(d>.05){k.x+=dx/d*mv;k.z+=dz/d*mv}
const moving=d>.1;k.ph+=moving?dt*spd*2.6:0;k.mv=moving?.5:0;k.y=0;
const face=moving?Math.atan2(dx,dz):talkCam&&mode!=="play"?turn(Math.atan2(pl.x-k.x,pl.z-k.z),CYAW,.45):Math.atan2(pl.x-k.x,pl.z-k.z);k.ang=turn(k.ang,face,Math.min(1,dt*6))})}
const HAT_TOP={cap:2.95,top:2.37,wizard:2.79,party:2.58,captain:2.43,bee:2.45};
/* A waddle: one foot swings through while the other stands, the body rolls onto the standing one, the paws swing
   against the feet and everything gives a little as each foot lands. Standing still he breathes, blinks and looks
   about. It is all for show: how fast he goes and turns is decided in updPlayer and is untouched by any of it. */
function animGus(A,dt){const b=A.b,pose=A.pose||'',ra=area==='reef'?0:A.mv||0,walk=A.air?0:ra,sn=Math.sin(A.ph),cs=Math.cos(A.ph),ease=(k,to,r)=>A[k]=(A[k]||0)+(to-(A[k]||0))*Math.min(1,dt*r);
if(A.was&&!A.air)A.thud=.22;A.was=A.air;A.thud=Math.max(0,(A.thud||0)-dt);const thud=A.thud>0?Math.sin(A.thud/.22*Math.PI):0;
let swing=A.ang-(A.ang0??A.ang);swing=Math.atan2(Math.sin(swing),Math.cos(swing));A.ang0=A.ang;ease('lean',clamp(dt>0?swing/dt*.02*ra:0,-.13,.13),8);
let by=Math.abs(sn)*.12*ra,rx=ra*.14+(A.air?-.15:0),busy=false;
if(pose==='dig'){by=Math.abs(Math.sin(now*18))*.08;rx=.5;busy=true}else if(pose==='dance'){by=Math.abs(Math.sin(now*9))*.3;rx=.05;busy=true}else if(pose==='cheer'||A.hop>0){by=Math.max(by,Math.abs(Math.sin(now*11))*.35);busy=true}else if(pose==='dive'){rx=1.3;busy=true}else if(pose==='picnic'){by=.4;rx=0;busy=true}
if(mode==='title'&&A===HERO){by=Math.abs(Math.sin(now*4))*.1}
const yaw=-cs*.09*walk,give=Math.pow(1-Math.abs(sn),3)*walk,sy=1+Math.sin(now*2.4)*.014*(1-ra)-.08*give+.03*Math.abs(sn)*walk-.14*thud+(A.air&&!busy?.07:0),sx=1+(1-sy)*.6;
b.position.y=by;b.scale.set(sx,sy,sx);b.rotation.x=rx;b.rotation.y=(A.walkAway>0?Math.min(1,(1.5-A.walkAway)*3)*Math.PI*.8:0)+yaw;b.rotation.z=-sn*.085*walk-A.lean;
A.feet.forEach((f,i)=>{const s=i?-1:1,up=Math.max(0,s*sn)*walk;f.position.set(i?.27:-.27,.11+up*.17+(A.air?.1:0),.05-s*cs*.27*ra);f.rotation.x=-up*.45+(A.air?.35:0);if(pose==='picnic'){f.position.set(i?.27:-.27,.36,.52);f.rotation.x=-.5}});
A.arms.forEach((a,i)=>{const sx=i?1:-1,s=i?-1:1;if(pose==='show')a.position.set(sx*.98,1.68,.08);else if(pose==='dig')a.position.set(sx*.4,.5+Math.abs(Math.sin(now*18+i*1.5))*.25,.45);
else if(pose==='dance'||pose==='cheer')a.position.set(sx*.9,1.36+Math.sin(now*9+i*Math.PI)*.18,.2);else a.position.set(sx*(.58+(A.air?.14:0)),.95+(A.air?.35:0)+Math.abs(cs)*.09*ra+Math.sin(now*2.4)*.012*(1-ra),.18+s*cs*.3*ra)});
if(mode==='title'&&A===HERO)A.arms[1].position.y=1.3+Math.sin(now*8)*.2;
/* left alone for a few seconds, he has a look round */
A.still=ra<.03&&!busy&&!A.air&&!A.talk&&mode==='play'&&!pose?(A.still||0)+dt:0;const t=(A.still-3)%8;ease('glance',A.still<3?0:t<1.8?.5:t>3.4&&t<5?-.5:0,6);
A.reachArms();A.head.rotation.x=A.talk>0?Math.sin(now*16)*.07:Math.sin(A.ph*2)*.045*walk+thud*.12;A.head.rotation.y=A.pout>0?Math.sin(now*14)*.3:A.glance-yaw*.7;A.bend(Math.sin(now*11)*.45*walk+(now%5<.5?Math.sin(now*25)*.3:0));
A.look(pose==='cheer'||pose==='dance'||pose==='show'||A.hop>0?'happy':now%3.7<.11?'blink':'open');A.stail.rotation.x=-(.25+Math.sin(A.ph*2)*.12)*ra;A.satch.rotation.z=.15+sn*.14*ra;A.held.visible=pose==='show';
/* held things sit on top of whichever hat is on, not through it */
if(pose==='show')A.held.position.y=Math.max(2.3,(HAT_TOP[Object.keys(A.hats).find(k=>A.hats[k].visible)]||2.2)+.12);
if(A.prop)A.prop.rotation.y+=(ra*28+1.5)*dt;
A.shadow.position.set(A.x,groundAt(A.x,A.z,A.y)+.03,A.z);A.shadow.scale.setScalar(.95/(1+Math.max(0,A.y-groundAt(A.x,A.z,A.y))*.3));A.shadow.visible=A.g.visible}
/* A walk with bent knees and arms that swing against the legs. Left alone they breathe, blink, look about and have
   little habits of their own: Magnús scratches his head, Erika rocks on her heels with her hands behind her. */
function animKid(k,dt){const swim=area==='reef'&&k===HERO,ra=swim?0:Math.min(1,(k.mv||0)*1.8),pose=k.pose||'',cheer=k.hop>0||pose==='cheer',hold=k.hold.children.length>0,dance=pose==='dance',dig=pose==='dig',air=!!k.air&&!swim,walk=air?0:ra;
const s=Math.sin(k.ph),c=Math.cos(k.ph),girl=!!k.girl,off=girl?0:3.7;
if(k.was&&!air)k.thud=.24;k.was=air;k.thud=Math.max(0,(k.thud||0)-dt);const thud=k.thud>0?Math.sin(k.thud/.24*Math.PI):0;
const idle=!walk&&!cheer&&!dance&&!pose&&!hold&&!air&&!swim&&!(k.talk>0)&&!(k.pout>0);k.still=idle?(k.still||0)+dt:0;
const t=(k.still+off)%9,ease=(key,to,r)=>k[key]=(k[key]||0)+(to-(k[key]||0))*Math.min(1,dt*r);
const habit=ease('habit',idle&&k.still>2&&t>4&&t<6.8?1:0,7),glance=ease('glance',idle&&k.still>1?(t<1.6?.55:t>2.2&&t<3.6?-.55:0):0,6);
const bounce=cheer?Math.abs(Math.sin(now*12)):0;
k.legs.forEach((leg,i)=>{const sg=i?-1:1;let hip=sg*s*.62*ra,knee=Math.max(0,-c*sg)*1.15*walk+.04;
if(pose==='picnic'){hip=-1.45;knee=1.45}else if(air){hip=i?.2:-.55;knee=i?.7:1.1}else if(dig){hip=-.75;knee=1.4}else if(dance){const up=Math.max(0,Math.sin(now*9+i*Math.PI));hip=-up*.6;knee=up}else if(cheer||thud){const low=Math.max(1-bounce*(cheer?1:0),0)*(cheer?.45:0)+thud*.7;hip=-low*.6;knee=low*1.2}
leg.rotation.x=hip;k.knees[i].rotation.x=knee;k.shoes[i].rotation.x=-(hip+knee)*.6});
k.arms.forEach((a,j)=>{const sx=j?1:-1,out=girl?.42:.15,el=k.elbows[j];let x=sx*s*.65*ra,z=sx*(out+Math.sin(now*2.4+j)*.03*(1-ra)),ex=-.14-.45*ra-Math.max(0,-sx*s)*.35*ra,ez=0;
if(pose==='show'){x=-2.8;z=sx*.8;ex=-.25}else if(dance){x=-2.4+Math.sin(now*9+j*Math.PI)*.3;z=sx*.4;ex=-.5+Math.sin(now*9+j*Math.PI)*.4}
else if(dig){x=-1.1+Math.sin(now*18+j*1.6)*.3;ex=-.6}else if(hold){x=-.75;z=sx*out*.5;ex=-.8}
else if(k.pout>0){/* hands on hips */x=.15;z=sx*.85;ex=0;ez=-sx*1.6}else if(cheer){x=0;z=sx*2.5;ez=sx*(.3+Math.sin(now*14+j*2)*.35)}else if(air){x=-2.3;z=sx*.6;ex=-.3}
else if(k.talk>0&&!walk&&j===(girl?0:1)){x=-.55+Math.sin(now*5)*.2;z=sx*.45;ex=-1.2+Math.sin(now*7.5)*.4}
else if(habit>.001){if(girl){x=lerp(x,.5,habit);z=lerp(z,sx*.12,habit);ez=lerp(ez,-sx*.45,habit)}else if(j){x=lerp(x,-.25,habit);z=lerp(z,1.95,habit);ex=lerp(ex,0,habit);ez=lerp(ez,1.85+Math.sin(now*17)*.14,habit)}}
a.rotation.x=x;a.rotation.z=z;el.rotation.x=ex;el.rotation.z=ez;
if(mode==='title'&&j===1&&k===ERI){a.rotation.x=0;a.rotation.z=2.2+Math.sin(now*3.5)*.08;el.rotation.x=0;el.rotation.z=.55+Math.sin(now*7)*.45}});
k.b.position.y=cheer?bounce*.35:dance?Math.abs(Math.sin(now*9))*.3:Math.abs(c)*.07*walk-(dig?.14:0)-thud*.08+(pose==='picnic'?(girl?.05:-.08):0);
k.b.rotation.x=.09*walk+(girl?Math.sin(now*3.2)*.055*habit:0);k.b.rotation.y=s*.1*walk;k.b.rotation.z=s*.035*walk+(!girl?-.05*habit:0);
k.b.scale.y=1+Math.sin(now*2.4+off)*.012*(1-ra)-thud*.06;
k.hd.rotation.y=k.pout>0?Math.sin(now*14)*.35:glance-s*.1*walk;k.hd.rotation.x=k.pout>0?.25:k.talk>0?Math.sin(now*9)*.07:Math.abs(s)*.04*walk;k.hd.rotation.z=girl?Math.sin(now*3.2)*.1*habit:.16*habit;
k.eyes.scale.y=(now+off)%4.2<.12?.12:1;
k.mouth.scale.y=k.talk>0?.45+Math.abs(Math.sin(now*22))*1.1:cheer||dance?1.2:.45;
if(k===HERO&&pose==='show'){k.hold.position.set(0,2.35,.1)}else k.hold.position.set(0,1.05,.42)}
function animActors(dt){[GUS,MAG,ERI].forEach(A=>{if(A!==HERO&&!NPCS().includes(A))return;A.g.position.set(A.x,A.y||0,A.z);A.g.rotation.y=A.ang;if(A===HERO)A.g.visible=pl.y>-1.1||pl.pose!=='dive';A.kind==='gus'?animGus(A,dt):animKid(A,dt)});
GUS.g.scale.setScalar(1)}

/* ===== flowers & habitats ===== */
let habT=0;
/* A flower sparkles silver if its kind is not in the journal yet, gold if it is Perfect and fully open, and mythic
   orange if both. Common flowers only do it near Gus, or a new island would be nothing but sparkles. */
const SHINE={fresh:0xc4dcff,perfect:0xffc014,both:0xff6400};
function sparkle(f,dt){if(f.garden)return;const fresh=!S.journal[f.sp.id],perfect=f.perfect&&f.bloom>=1,rare=f.sp.r>=3;
if(!fresh&&!perfect||!rare&&Math.hypot(f.x-pl.x,f.z-pl.z)>24)return;
if(Math.random()<dt*(rare||fresh&&perfect?3:2))burst(f.x+rand(-.4,.4),f.y+f.sp.hy*f.sc+rand(.15,.6),f.z+rand(-.4,.4),fresh?perfect?SHINE.both:SHINE.fresh:SHINE.perfect,1,{k:'shine',spd:.3,up:1,life:.9,g:1,sz:.75})}
function updFlowers(dt){for(const f of flowers){f.t+=dt;const g=f.g;if(f.st==='held')continue;
if(f.st==='grow'){if(f.t>0){const k=Math.min(1,f.t/.4),e=1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);g.scale.setScalar(Math.max(.001,e*f.sc));if(k>=1){f.st='idle';f.t=0}}}
else if(f.st==='idle'){f.bloom=Math.min(1,f.bloom+dt/45);f.hd.rotation.z=Math.sin(now*2+f.ph)*.15+(WX.rain>.3?Math.sin(now*9+f.ph)*.05:0);f.hd.scale.setScalar(.4+.6*f.bloom);
if(f.hop){f.hop=Math.max(0,f.hop-dt);g.scale.setScalar(f.sc*(1+Math.sin(f.hop*14)*.1*f.hop))}
sparkle(f,dt)}
else if(f.st==='fade'){const k=Math.min(1,f.t/.5);g.scale.setScalar(f.sc*(1-k)+.001);if(k>=1)f.st='gone'}}
const gone=flowers.filter(f=>f.st==='gone');if(gone.length){gone.forEach(f=>scene.remove(f.g));flowers=flowers.filter(f=>f.st!=='gone')}
/* nothing sprouts during a set piece, or it comes up through whoever is standing there */
if(!inCut&&(mode==='title'||mode==='play'||mode==='sit'||mode==='dialog'||mode==='busy')){habT-=dt;if(habT<=0){habT=.5;
/* far flowers cast no shadow: too small to see at that range, and a third of what they cost to draw */
flowers.forEach(f=>{const sh=Math.hypot(f.x-pl.x,f.z-pl.z)<28;if(f.sh!==sh){f.sh=sh;f.g.traverse(m=>{if(m.isMesh&&!m.userData.ao)m.castShadow=sh})}});
/* keep the meadow full; what is picked comes up again somewhere out of sight */
for(let k=0;k<3&&commons()<MEADOW;k++)spawnCommon(false);
for(let i=HAB.length-1;i>=0;i--){const h=HAB[i],ok=inSeason(h.sp)&&h.cond();if(h.f&&h.f.st!=='idle'&&h.f.st!=='grow')h.f=null;
if(!ok){if(h.f){h.f.st='fade';h.f.t=0;h.f=null}if(h.dyn){HAB.splice(i,1);continue}h.t=Math.max(h.t,2)}
else if(!h.f){h.t-=.5;if(h.t<=0){if(Math.random()<h.chance){/* a wild flower already growing on its spot gives way */flowers.forEach(f=>{if(!f.hab&&!f.garden&&f.st!=='held'&&f.st!=='fade'&&Math.hypot(f.x-h.x,f.z-h.z)<.9){f.st='fade';f.t=0}});h.f=mkFlower(h.sp,h.x,h.z,{hab:h,y:h.y})}else h.t=rand(15,30)}}}
digs.forEach(d=>{if(!d.on){d.t-=.5;if(d.t<=0)placeDig(d)}});clovers.forEach(c=>{if(!c.on){c.t-=.5;if(c.t<=0)placeClover(c)}});if(pansyCD>0)pansyCD-=.5}}
if(Math.random()<dt*6){const d=pickOne(digs);if(d.on)burst(d.x+rand(-.3,.3),d.g.position.y+.5,d.z+rand(-.3,.3),0xfff6d0,1,{spd:.4,up:2,life:.6,sz:.8})}}

/* ===== near & labels ===== */
function updNear(){near=null;if(mode!=='play')return setLabels();const c=[];const add=(k,d,r,o)=>{if(d<r)c.push(Object.assign({k,s:d/r},o))};
for(const f of flowers){if(f.st!=='idle'&&f.st!=='grow')continue;if(f.garden)continue;add('flower',Math.hypot(f.x-pl.x,f.z-pl.z)+(Math.abs(f.y-pl.y)>1&&!f.sp.sea?9:0),f.sp.sea?1.9:1.4,{f})}
for(const d of digs)if(d.on)add('dig',Math.hypot(d.x-pl.x,d.z-pl.z),1.3,{d});
for(const t of TUN)add('tunnel',Math.hypot(t.x-pl.x,t.z-pl.z),1.1,{t});
gardenSpots.forEach((s,i)=>add(S.garden.some(g=>g.i===i)?'tend':'plant',Math.hypot(s.x-pl.x,s.z-pl.z),.55,{i}));
for(const cl of clovers)if(cl.on)add('clover',Math.hypot(cl.x-pl.x,cl.z-pl.z),1.1,{cl});
if(clover>0)for(const b of buns)if(!b.lop&&b.st!=='lead'&&b.st!=='wait'&&b.st!=='munch'&&b.st!=='cut')add('feed',Math.hypot(b.x-pl.x,b.z-pl.z),1.8,{b});
for(const sp of SPOTS)if(sp.on())add('spot',Math.hypot(sp.x-pl.x,sp.z-pl.z),sp.r,{sp});
if(kidsHere())add('talk',Math.min(Math.hypot(MAG.x-pl.x,MAG.z-pl.z),S.ng?99:Math.hypot(PART.x-pl.x,PART.z-pl.z)),2.4,{});
c.sort((a,b)=>a.s-b.s);near=c[0]||hatAct();setLabels()}
let labA='',labB='',labS='';
function setLabels(){let a='',b='',s='';
if(mode==='play'){a=near?{flower:'Sample',dig:'Dig',talk:'Talk',tunnel:'Burrow',plant:'Plant',tend:'Tend',clover:'Pick',feed:'Feed',spot:near.sp&&near.sp.label}[near.k]:'';b='Jump'}
else if(mode==='dialog'){a=optOn?'Choose':'Next';b=optOn?'Back':''}
else if(mode==='haggle'){a='Haggle';b=H&&!H.end?'Deal':'';s=H&&!H.walk&&!H.end?'Walk away':''}
else if(mode==='card')a='OK';else if(mode==='golf'){a=golfLabel();b='Stop'}else if(mode==='hockey'){a='Shoot!';b='Stop'}else if(mode==='mg'){a=MG.al;b=MG.bl}else if(mode==='sit')a='Get up';else if(mode==='look'){a=admiring.items.length>1?'Next':'';b='Done'}else if(mode==='credits')a=creditsT>4?'Skip':'';
if(a!==labA){labA=a;$('la').textContent=a;$('bA').classList.toggle('dim',!a)}if(b!==labB){labB=b;$('lb').textContent=b;$('bB').classList.toggle('dim',!b)}if(s!==labS){labS=s;$('ls').textContent=s}}

/* ===== haggle meter ===== */
function updHaggle(dt){if(mode!=='haggle'||!H)return;if(H.lock>0)H.lock-=dt;else if(!H.end){H.pos+=H.dir*H.sp*dt;if(H.pos>1){H.pos=1;H.dir=-1}if(H.pos<0){H.pos=0;H.dir=1}}$('needle').style.left=H.pos*100+'%'}

/* ===== camera ===== */
/* walking towards you, the camera looks further that way, so you can see where he is going */
let camLead=0;
function leadCam(dt){if(Math.hypot(pl.vx,pl.vz)<1)return;/* stopped: the view stays put under your finger */
const o=rv(0,1),k=clamp((pl.vx*o.x+pl.vz*o.z)/6.4,0,1);camLead+=(k*(area==='cave'?2.5:portrait?6:3.5)-camLead)*Math.min(1,dt*1.6)}
const camP=new T.Vector3(0,10,30),look=new T.Vector3(),lookT=new T.Vector3(),camT=new T.Vector3();
function camTarget(){
if(camOv){const wide=camOv.exact?1:clamp(.68/cam.aspect,1,1.5);// tall phones stand further back so a whole cutscene fits across
if(camOv.orbit){const a=now*camOv.sp,o=camOv.orbit;camT.set(o.x+Math.sin(a)*camOv.r,camOv.h,o.z+Math.cos(a)*camOv.r);lookT.set(o.x,camOv.ly,o.z)}else{camT.copy(camOv.p);lookT.copy(camOv.l)}camT.sub(lookT).multiplyScalar(wide).add(lookT);return}
if(mode==='title'){titleCam();return}
if(talkCam&&(mode==='dialog'||mode==='haggle')){const mx=(TALK.x+BASE.x)/2,mz=(TALK.z+BASE.z)/2,c=rvA(mx,mz,portrait?.35:-.2,portrait?11:7.4),l=rvA(mx,mz,portrait?.35:-.2,0);camT.set(c.x,portrait?4:3.1,c.z);lookT.set(l.x,portrait?-.4:.7,l.z);return}
const cv=area==='cave',cx=cv?CAVE.x:0,cz=cv?CAVE.z:0,off=cv?(portrait?[0,8.5,9.5,-2.5]:[0,7,9,-2.5]):portrait?[0,13,12.5,-3.5]:[0,10,11.5,-3];
const R=rv(1,0),O=rv(0,1),rx=pl.x-cx,rz=pl.z-cz,a=rx*R.x+rz*R.z,b=rx*O.x+rz*O.z,cb=b*(cv?.85:1);
const fa=cv?.85:1,fl=cv?.9:1;camT.set(cx+R.x*a*fa+O.x*(cb+off[2]+camLead),off[1]+pl.y*.7,cz+R.z*a*fa+O.z*(cb+off[2]+camLead));lookT.set(cx+R.x*a*fl+O.x*(b+off[3]+camLead),1+pl.y*.7,cz+R.z*a*fl+O.z*(b+off[3]+camLead))}
function updCam(dt){leadCam(dt);camTarget();const k=Math.min(1,dt*(mode==='sit'?1.6:mode==='title'||mode==='credits'?2:3.5));camP.lerp(camT,k);look.lerp(lookT,k);cam.position.copy(camP);cam.lookAt(look);updSky()}
function snapCam(){camTarget();camP.copy(camT);look.copy(lookT);cam.position.copy(camP);cam.lookAt(look)}

/* ===== world animation ===== */
const bubT=ctex(64,64,g=>{g.fillStyle='#fffaf0';g.strokeStyle='#3a241a';g.lineWidth=4;g.beginPath();g.arc(32,28,22,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(26,46);g.lineTo(32,60);g.lineTo(38,46);g.fill();g.fillStyle='#e8845f';g.font='bold 34px sans-serif';g.textAlign='center';g.fillText('!',32,41)});
const bubble=new T.Sprite(new T.SpriteMaterial({map:bubT,transparent:true,depthTest:false}));bubble.scale.set(.8,.8,1);bubble.renderOrder=5;scene.add(bubble);
let hootT=8;
const hootSpeaking=()=>!$('dlg').hidden&&$('dname').textContent===SPH&&!(dCur&&dCur.done);
/* keep a drifting thing within `h` of the player, wherever on the island they are */
const wrapBy=(v,c,h)=>c+((v-c+h)%(2*h)+2*h)%(2*h)-h;
function updWorld(dt){windU.value=now;waterT.offset.x+=dt*.025;waterT.offset.y+=dt*.01;iceT.offset.x+=dt*.004;pondT.offset.x+=dt*.015;foam.scale.setScalar(1+Math.sin(now*1.5)*.005);foam2.scale.setScalar(1+Math.sin(now*1.5+1.4)*.006);

puffs.forEach(p=>{p.t+=dt;if(p.t>4)p.t-=4;const k=p.t/4;{const q=cot(1.2+Math.sin(k*4+p.i)*.4*k+k*k*2.4,-.4-k*1.6);p.m.position.set(q.x,6.1+k*3,q.z)}p.m.scale.setScalar(.6+k*1.3);p.m.material.opacity=(1-k)*.5*Math.min(1,k*6)*clamp((p.m.position.distanceTo(cam.position)-9)/8,0,1)});
const cvx=cam.position.x-pl.x,cvz=cam.position.z-pl.z,cl=Math.hypot(cvx,cvz)||1,qx=COT.x-pl.x,qz=COT.z-pl.z,tt=(qx*cvx+qz*cvz)/cl,pp=Math.abs(qx*cvz-qz*cvx)/cl,behind=tt>-1&&tt<cl&&pp<4.3&&mode!=='title'&&area==='top';cotMs.forEach(m=>{const o=lerp(m.opacity,behind?.1:1,Math.min(1,dt*6));m.transparent=o<.99;m.depthWrite=o>=.99;m.opacity=o});
if(season!=='winter'){flies.forEach(f=>{if(Math.abs(f.cx-pl.x)>34||Math.abs(f.cz-pl.z)>34){const a=rand(0,6.3),d=rand(22,30);f.cx=pl.x+Math.cos(a)*d;f.cz=pl.z+Math.sin(a)*d}/* a wandering loop with a smaller jink on top; it faces the way it is going */
const at=a=>[f.cx+Math.sin(a)*4+Math.sin(a*3.1+f.o)*.7,1.4+Math.sin(a*3)*.4+Math.sin(a*7)*.08,f.cz+Math.sin(a*1.3)*3+Math.cos(a*2.3)*.6],a=now*.45+f.o,p=at(a),q=at(a+.05);
f.g.position.set(...p);f.face=turn(f.face,Math.atan2(q[0]-p[0],q[2]-p[2]),Math.min(1,dt*6));f.g.rotation.y=f.face;f.b.flutter(dt,now+f.o,false);f.g.visible=nf<.5&&WX.rain<.3});
if(nf>0){const p=ffGeo.attributes.position.array;ffO.forEach((o,i)=>{o.x=wrapBy(o.x,pl.x,32);o.z=wrapBy(o.z,pl.z,32);p[i*3]=o.x+Math.sin(now*.4+o.o)*2;p[i*3+1]=.6+Math.sin(now*1.3+o.o*2)*.5+.4;p[i*3+2]=o.z+Math.cos(now*.33+o.o)*2});ffGeo.attributes.position.needsUpdate=true}}
else{const p=snowGeo.attributes.position.array,sp=1+WX.heavy*1.2;for(let i=0;i<SN;i++){p[i*3+1]-=dt*(1.1+(i%5)*.18)*sp;p[i*3]+=Math.sin(now*.7+i)*dt*(.35+WX.heavy*.8);if(p[i*3+1]<0){p[i*3+1]=22;p[i*3]=pl.x+rand(-30,30);p[i*3+2]=pl.z+rand(-30,24)}}snowGeo.attributes.position.needsUpdate=true;
const tw=Math.floor(now*2);bulbs.forEach((b,i)=>b.material.color.setHex((i+tw)%3?b.userData.c:0xfff6e6));dancer.rotation.y+=dt*1.2;dancerGlow.forEach(([m,day,more])=>m.emissiveIntensity=day+more*nf)}
snow.visible=season==='winter'&&area==='top';
pollen.visible=season!=='winter'&&nf<.5&&WX.rain<.3&&area==='top';if(pollen.visible){const p=poGeo.attributes.position.array;poO.forEach((o,i)=>{o.x=wrapBy(o.x,pl.x,32);o.z=wrapBy(o.z,pl.z,32);p[i*3]=o.x+Math.sin(now*.2+o.o)*3;p[i*3+1]=o.y+Math.sin(now*.5+o.o)*.6;p[i*3+2]=o.z+Math.cos(now*.17+o.o)*3});poGeo.attributes.position.needsUpdate=true}
if(area==='cave'){caveCrys.forEach((c,i)=>{c.position.y=Math.sin(now*1.3+i)*.05;c.rotation.y+=dt*.1});caveShrooms.forEach((s,i)=>s.children[1].scale.y=1+Math.sin(now*2+i)*.08);caveL1.intensity=.16+Math.sin(now*1.7)*.03;caveL2.intensity=.14+Math.sin(now*1.3+1)*.03;if(AC&&Math.random()<dt*.8)INST.glock(pickOne([96,98,103,105]),at(0),.1,.008,sfxBus,rand(-.8,.8))}
if(owlMode!=='fair'){const nt=TREES[TREES.length-4];OWL.visible=isNight()&&area==='top'&&mode!=='title';if(OWL.visible){{const q=rvA(nt.x,nt.z,.2,.6);OWL.position.set(q.x,3.75,q.z)}OWL.rotation.y=CYAW+Math.sin(now*.4)*.6;hootT-=dt;if(hootT<=0){hootT=rand(9,18);if(Math.hypot(pl.x-nt.x,pl.z-nt.z)<14)sfx.hoot()}}}
if(OWL.visible)HOOT.live(dt,hootSpeaking())
bubble.visible=pending()&&kidsHere()&&mode==='play'&&(playAs!=='erika'||S.ng);if(bubble.visible)bubble.position.set(MAG.x,3.1+Math.abs(Math.sin(now*4))*.15,MAG.z);
clovers.forEach(c=>{if(c.on)c.m.rotation.y=Math.sin(now+c.x)*.2});
{const cx=cam.position.x,cz=cam.position.z,vx=look.x-cx,vz=look.z-cz,vl=Math.hypot(vx,vz)||1,on=area==='top'&&mode!=='title';for(const o of OCC){const qx=o.x-cx,qz=o.z-cz,t=(qx*vx+qz*vz)/vl,p=Math.abs(qx*vz-qz*vx)/vl,near=on&&Math.hypot(qx,qz)<o.r+2.5,hide=on&&t>-1&&t<vl-.6&&p<o.r+1,tg=near?0:hide?(mode==='sit'?0:.22):1;if(Math.abs(o.o-tg)>.005){o.o=Math.abs(o.o-tg)<.02?tg:lerp(o.o,tg,Math.min(1,dt*8));o.g.traverse(m=>{if(m.userData.src){m.material.transparent=o.o<.99;m.material.opacity=o.o;m.material.depthWrite=o.o>=.99;m.material.colorWrite=o.o>.03}else if(m.userData.ao)m.visible=o.o>.03})}}}}
let ambT=0;
function updAmb(dt){if(!AC)return;const top=area==='top'&&mode!=='title';ambRain.g.gain.setTargetAtTime(top?WX.rain*.11:0,AC.currentTime,.3);ambWind.g.gain.setTargetAtTime(top&&season==='winter'?.02+WX.heavy*.04:area==='cave'?.012:0,AC.currentTime,.5);ambWind.fl.frequency.value=400+Math.sin(now*.3)*150;
revOut.gain.setTargetAtTime(area==='cave'?.6:.32,AC.currentTime,.5);
ambT-=dt;if(ambT<=0&&top&&mode!=='credits'){ambT=rand(1.2,4);if(nf<.4&&WX.rain<.3&&season!=='winter')chirp();else if(nf<.4&&season==='winter'&&Math.random()<.3)chirp();else if(nf>.6&&season!=='winter'&&WX.rain<.3){cricket();if(Math.random()<.5)after(.4,cricket)}}}

/* ===== journal ===== */
let jTab='fl',jSel=0;
function openJournal(){mode='journal';sfx.open();$('jour').hidden=false;renderJournal()}
function closeJournal(){$('jour').hidden=true;mode='play';sfx.close()}
function renderJournal(){$('jcount').textContent=`${found()} of ${flowerList().length} species · ${S.coins} coins · Day ${S.day}`;
['fl','sa','ma','cl','se'].forEach(t=>$({fl:'tFl',sa:'tSa',ma:'tMa',cl:'tCl',se:'jSet'}[t]).setAttribute('aria-pressed',jTab===t));const grid=$('jgrid'),at=grid.dataset.tab===jTab?grid.scrollTop:0;grid.dataset.tab=jTab;grid.innerHTML='';const det=$('jdet');det.innerHTML='';det.hidden=jTab==='ma';
if(jTab==='ma')return renderMap(grid);
if(jTab==='se')return renderSettings(grid,det);
if(jTab==='cl')return renderClub(grid,det);
const list=jTab==='fl'?flowerList().map(s=>({s,j:S.journal[s.id]})):S.satchel.map(x=>({s:SPI[x.id],x}));
if(!list.length){const e=document.createElement('div');e.className='jc';e.style.gridColumn='1/-1';e.style.minHeight='60px';e.textContent='Your satchel is empty. Samples you take go here until you sell or plant them.';grid.appendChild(e)}
list.forEach((it,i)=>{const d=document.createElement('button');d.className='jc'+(i===jSel?' sel':'');const c=document.createElement('canvas');c.width=104;c.height=104;const show=jTab==='sa'||it.j;drawIcon(c,it.s,!show);d.appendChild(c);
const nm=document.createElement('div');nm.textContent=show||toldTip(it.s.id)?it.s.name:'???';d.appendChild(nm);
const st=document.createElement('div');st.className='st';st.textContent=jTab==='sa'?GR[it.x.g][0]+' · '+it.x.cm+'cm'+(it.x.vis?' ★':''):'★'.repeat(it.s.r);d.appendChild(st);
const ss=document.createElement('div');ss.className='ss';ss.textContent=jTab==='sa'?'':seasonLabel(it.s);d.appendChild(ss);
d.addEventListener('click',()=>{jSel=i;renderJournal()});grid.appendChild(d)});grid.scrollTop=at;/* choosing a flower leaves the page where it was */
const it=list[jSel];if(!it)return;
const pic=document.createElement('canvas');pic.className='art';pic.width=pic.height=192;drawIcon(pic,it.s,jTab==='fl'&&!it.j);det.appendChild(pic);det.scrollTop=0;
if(jTab==='fl'&&!it.j){const tip=toldTip(it.s.id),b=document.createElement('b');b.textContent=tip?it.s.name:'???';det.appendChild(b);det.appendChild(document.createElement('br'));det.append(tip?`Not yet found. The robin says: "${tipText(it.s)}"`:`Not yet found. ${seasonNote(it.s)} ${S.ng?'Gus sells':'Magnús and Erika sell'} hints.`);return}
const b=document.createElement('b');b.textContent=it.s.name+' ';det.appendChild(b);const la=document.createElement('i');la.textContent=it.s.lat;det.appendChild(la);det.appendChild(document.createElement('br'));
det.append(it.s.desc+' Habitat: '+it.s.where+'.'+(it.j?` Samples taken: ${it.j.n}. Best: ${GR[it.j.best][0]}. Largest: ${it.j.cm} cm.`:'')+duckNote(it.s.id))}
function renderClub(grid,det){const w=document.createElement('div');w.className='club';const r=RANKS[S.rank],nx=RANKS[S.rank+1];
const h=document.createElement('h3');h.textContent=r.n;w.appendChild(h);const p=document.createElement('div');p.textContent=nx?`${found()} species found. ${nx.n} at ${nx.at}${rankDue()>S.rank?' — go and see '+(S.ng?'Magnús':'Magnús and Erika')+'!':'.'}`:'The highest rank there is. Well done, Grand Naturalist.';w.appendChild(p);
const bs=document.createElement('div');bs.className='badges';const badge=(name,have,col)=>{const d=document.createElement('div');d.className='bd'+(have?'':' no');const i=document.createElement('i');i.style.background=col;d.appendChild(i);d.append(have?name:'???');bs.appendChild(d)};
RANKS.forEach((k,i)=>badge(k.n,S.rank>=i,hex(k.c)));badge(S.ng?"Merchant's Cap":'Golden Tooth',!!S.badges.tooth,S.ng?'#80152f':'#f2c25c');badge('Science Fair Partner',!!S.q.fairDone,'#4a78d4');badge('Sea Turtle',!!S.q.turtle,'#a85a2c');badge('Flower Crown',!!S.q.crownDone,'#eea0b8');badge('Opal Butterfly card',!!S.stats.vis['Opal Butterfly'],'#9ad8ff');badge('Robin card',!!S.stats.vis.Robin,'#d8583a');
const bh=document.createElement('h3');bh.textContent='Badges';w.appendChild(bh);w.appendChild(bs);
const sh=document.createElement('h3');sh.textContent='Records';w.appendChild(sh);const st=document.createElement('div');st.textContent=`Samples sold: ${S.stats.sold}. Best bargain: ${S.stats.best?S.stats.best.toFixed(2)+'× what it was worth':'none yet'}. Hats owned: ${S.hats.length} of ${HAT_LIST.length}. Garden: ${S.garden.length} of 9 beds planted.`;w.appendChild(st);
grid.appendChild(w);det.textContent=S.q.crownAsk&&!S.q.crownDone?`${S.ng?'Your':"Erika's"} crown needs: ${CROWN[season].map(id=>SPI[id].name).join(', ')}.`:S.q.fairAsk&&!S.q.fairDone?'Magnús needs a Perfect specimen of a 3★ or rarer flower for the science fair.':S.ng?'Talk to Magnús at the picnic blanket, or to Gus at his stall.':'Talk to Magnús and Erika at the picnic blanket.'}
$('tFl').addEventListener('click',()=>{jTab='fl';jSel=0;renderJournal()});$('tSa').addEventListener('click',()=>{jTab='sa';jSel=0;renderJournal()});$('tCl').addEventListener('click',()=>{jTab='cl';jSel=0;renderJournal()});
$('tMa').addEventListener('click',()=>{jTab='ma';renderJournal()});$('jSet').addEventListener('click',()=>{jTab='se';renderJournal()});
$('jClose').addEventListener('click',closeJournal);

/* ===== input ===== */
function act(){if(sure)return sureAct();if(codeOpen())return;if(mode==='play'){if(!near)return;const n=near;
if(n.k==='flower')takeSample(n.f);else if(n.k==='dig')doDig(n.d);else if(n.k==='talk')kidsTalk();else if(n.k==='tunnel')burrow(n.t);else if(n.k==='plant')plantAt(n.i);else if(n.k==='tend')tendAt(n.i);
else if(n.k==='clover'){if(clover>=3){hint('Your paws are full of clover!',2);return}clover++;n.cl.on=false;n.cl.m.visible=false;n.cl.t=40;sfx.ok();burst(n.cl.x,.4,n.cl.z,0x5fa04a,6,{k:'petal',spd:1,up:2,life:1});updHud();if(!S.seen.clv){S.seen.clv=1;hint('Clover. I wonder if anything eats this?',4)}}
else if(n.k==='feed')feedBunny(n.b);else if(n.k==='spot')n.sp.act()}
else if(mode==='golf')golfA();else if(mode==='hockey')hockeyShoot();else if(mode==='mg')MG.a()
else if(mode==='dialog'){if(optOn)pickOpt(optIdx);else advance()}
else if(mode==='sell')sellAct();else if(mode==='haggle')hagTap();else if(mode==='card')closeCard();else if(mode==='journal')closeJournal();else if(mode==='title')titleA();else if(mode==='credits')skipCredits()}
function actB(){if(sure)return sureEnd(false);if(codeOpen())return closeCode();if(mode==='play'){if(pl.gr&&pl.pose===''){pl.vy=10.6;pl.gr=false;sfx.jump()}}
else if(mode==='golf')golfStop();else if(mode==='hockey')hockeyStop();else if(mode==='mg')MG.b()
else if(mode==='dialog'){if(optOn)pickOpt(dCur.o.length-1);else advance()}
else if(mode==='sell')sellDone();else if(mode==='haggle'){if(H&&!H.end&&H.lock<=0)deal()}
else if(mode==='card')closeCard();else if(mode==='journal')closeJournal();else if(mode==='credits')skipCredits()}
function actS(){if(sure)return sureEnd(false);if(codeOpen())return closeCode();if(mode==='play')openJournal();else if(mode==='journal')closeJournal();else if(mode==='title')titleA();else if(mode==='sell')sellDone();else if(mode==='haggle')walkAway();else if(mode==='credits')skipCredits()}
$('bA').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();initAudio();act()});
$('bB').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();actB()});
$('bS').addEventListener('click',e=>{e.stopPropagation();actS()});
$('dlg').addEventListener('pointerdown',()=>{if(mode==='dialog'&&!optOn)advance()});
$('card').addEventListener('pointerdown',()=>{if(mode==='card')closeCard()});
const ray=new T.Raycaster(),gp=new T.Plane(new T.Vector3(0,1,0),0),hit=new T.Vector3(),nd=new T.Vector2(),iv=new T.Vector3(),wq=new T.Vector3();
function ground(e){nd.set(e.clientX/SW*2-1,-(e.clientY/SH)*2+1);ray.setFromCamera(nd,cam);
if(!BEND){if(!ray.ray.intersectPlane(gp,hit))return null;return{x:hit.x,z:hit.z}}
iv.copy(ray.ray.direction).transformDirection(cam.matrixWorldInverse);
const yAt=s=>{const z=iv.z*s;wq.set(iv.x*s,iv.y*s+BEND*z*z,z).applyMatrix4(cam.matrixWorld);return wq.y};
let a=0,b=-1;for(let s=.5;s<=160;s+=.5){if(yAt(s)<=0){b=s;a=s-.5;break}}if(b<0)return null;
for(let i=0;i<18;i++){const m=(a+b)/2;if(yAt(m)>0)a=m;else b=m}yAt(b);return{x:wq.x,z:wq.z}}
const cv=$('c');
cv.addEventListener('pointerdown',e=>{initAudio();if(mode==='dialog'){if(!optOn)advance();return}if(mode==='card'){closeCard();return}if(mode!=='play')return;e.preventDefault();
if(press&&holding)return;/* one finger steers; another on the view does nothing */
holding=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}press={id:e.pointerId,clientX:e.clientX,clientY:e.clientY,ax:e.clientX,ay:e.clientY,t:performance.now(),drag:false,walk:false}});
cv.addEventListener('pointermove',e=>{const p=press;if(!p||e.pointerId!==p.id||!holding||mode!=='play')return;p.clientX=e.clientX;p.clientY=e.clientY;
const x=p.clientX-p.ax,y=p.clientY-p.ay,d=Math.hypot(x,y);
if(!p.drag&&d>SLOP){p.drag=true;tgt=null}
if(p.drag&&d>REACH){p.ax+=x*(1-REACH/d);p.ay+=y*(1-REACH/d)}
else if(!p.drag&&p.walk){const g=ground(p);if(g)tgt=g}});
const up=e=>{const p=press;if(!p||e.pointerId!==p.id)return;/* a tap, over before the hold began: walk there */
if(e.type==='pointerup'&&holding&&mode==='play'&&!p.drag&&!p.walk){const g=ground(e);if(g)tgt=g}
press=null;holding=false;stickEl.hidden=true};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(codeOpen()&&!sure){if(k==='escape')closeCode();return}if(keys[k])return;keys[k]=1;initAudio();
if(sure){e.preventDefault();if(k.startsWith('arrow')||'awsd'.includes(k))surePick(!sureSel);else if(k===' '||k==='z'||k==='enter')sureAct();else if(k==='escape'||k==='x'||k==='j')sureEnd(false);return}
const ud=k==='arrowup'||k==='arrowdown'||k==='w'||k==='s',dir=k==='arrowup'||k==='w'?-1:1;
if(mode==='title'&&!$('tmenu').hidden&&ud){tSel=(tSel+dir+tOpts.length)%tOpts.length;renderTitle();sfx.sel();return}
if(optOn&&ud){const n=dCur.o.length;optIdx=(optIdx+dir+n)%n;markOpt();sfx.sel();e.preventDefault();return}
if(mode==='sell'){const d={arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0],arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1]}[k];if(d){e.preventDefault();sellKey(...d);return}if(k==='enter'){e.preventDefault();act();return}}
if(k===' '||k==='z'){e.preventDefault();act()}else if(k==='x'||k==='shift')actB();else if(k==='enter'||k==='escape'||k==='j'){if(mode==='dialog'&&k==='enter')act();else actS()}});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(AC)AC.suspend();if(mode!=='title'){S.tday=tday;save()}}else if(AC)AC.resume()});

/* ===== title ===== */
let tSel=0,tOpts=[];
function renderTitle(){const m=$('tmenu');m.innerHTML='';tOpts.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o.t();b.className=i===tSel?'sel':'';b.addEventListener('click',()=>{tSel=i;titleA()});b.addEventListener('pointerenter',()=>{tSel=i;[...m.children].forEach((c,j)=>c.className=j===i?'sel':'')});m.appendChild(b)})}
function titleA(){initAudio();if(AC&&AC.state==='suspended')AC.resume();musicOn=true;want=SEASON_SONG[season];
if($('tmenu').hidden){$('press').hidden=true;$('tmenu').hidden=false;sfx.ok();tSel=0;tOpts=[];const sv=hasSave();const first=readSave('')||{},unlocked=!!(first.erika||first.credits),plus=slot==='plus',hasPlus=!!readSave('plus');
if(sv)tOpts.push({t:()=>'Continue',f:()=>begin(false)});tOpts.push({t:()=>sv?'New journal':'Start',f:()=>sv?askSure('Start a new journal?',plus?'Your New Game+ journal will be erased for good. Your first game is not touched.':'Your flowers, coins, hats, paintings and garden will be erased for good.','Keep my journal','Erase it',()=>begin(true)):begin(true)});
if(hasPlus||plus)tOpts.push({t:()=>'Game: '+(slot==='plus'?'NG+':'First'),f:()=>{setSlot(slot==='plus'?'':'plus');$('tmenu').hidden=true;titleA();tSel=tOpts.findIndex(o=>o.t().startsWith('Game:'));renderTitle()}});
else if(unlocked)tOpts.push({t:()=>'New Game+',f:startPlus});tOpts.push({t:()=>'Season: '+SNAME[season],f:()=>{applySeason(nextSeason());want=SEASON_SONG[season];renderTitle()}});
if(unlocked&&!plus)tOpts.push({t:()=>'Play as: '+(playAs==='erika'?'Erika':'Gus'),f:()=>{playAs=playAs==='erika'?'gus':'erika';try{localStorage.setItem('fp64as',playAs)}catch(e){}renderTitle()}});
tOpts.push({t:()=>'Enter code',f:enterCode});
tOpts.push({t:()=>'Sound: '+(muted?'Off':'On'),f:()=>{toggleSound();renderTitle()}});renderTitle();return}
sfx.sel();tOpts[tSel].f()}
$('press').addEventListener('click',titleA);
function begin(isNew){const plus=slot==='plus',as=plus?'erika':playAs;if(isNew||!load()){const keepE=S.erika;if(plus)S=freshPlus();else{S=fresh();S.erika=keepE&&!isNew?keepE:false}}playAs=as;setRoles();
$('title').hidden=true;$('hud').hidden=false;mode='play';musicOn=true;tday=S.tday;area='top';clover=0;
{const q=rvA(BASE.x,BASE.z,2.6,1.4);Object.assign(pl,{x:q.x,z:q.z,y:0,vx:0,vz:0,vy:0,ang:CYAW+Math.PI,pose:''})}NPCS().forEach(k=>{k.x=k.bx;k.z=k.bz;k.st='base';k.pose='';k.g.visible=true});
digs.forEach(d=>{d.on=false;d.g.visible=false;d.t=rand(1,6)});clovers.forEach((c,i)=>{c.on=false;c.m.visible=false;c.t=i*.5});
applySeason(season);WX.rain=WX.type==='rain'&&tday>.1&&tday<.42?1:0;applyTime(tday);updHud();snapCam();want=autoSong();
if(!S.intro)after(.7,()=>{if(mode==='play')kidsTalk()});else hint(S.ng?'New Game+. Gus is waiting at his stall.':playAs==='erika'?'Playing as Erika! Gus is buying today...':'Welcome back! The little book is your journal',4)}

/* ===== main loop ===== */
let last=performance.now(),saveT=0;const DAYLEN=300;
const WXNAME={clear:'A fine day',rain:'Rain on the way',fog:'A foggy morning',stars:'Clear skies tonight',fullmoon:'Full moon tonight',snow:'Snowy day'};
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000);last=t;now+=dt;
for(let i=timers.length-1;i>=0;i--){const x=timers[i];x.t-=dt;if(x.t<=0){timers.splice(i,1);x.r()}}
if(['play','dialog','haggle','busy','card','sit'].includes(mode)){const pt=tday;tday+=dt/DAYLEN*sitPace();if(tday>=1)tday-=1;S.tday=tday;
if(pt<.93&&tday>=.93){S.day++;rollWeather();save();if((mode==='play'||mode==='sit')&&area==='top')banner('Day '+S.day,WX.first?'First snow!':WXNAME[S.wx])}}
if(mode==='credits')creditsT+=dt;
if(mode!=='title'){updWeather(dt)}
applyTime(mode==='title'?.3:tday);updWorld(dt);
updPlayer(dt);updNPCs(dt);if(dancers.length&&(dancing||inCut))placeDancers(dt);animActors(dt);updFlowers(dt);updBuns(dt);updBee(dt);updVis(dt);updParts(dt);updHaggle(dt);updDlg(dt);dlgWatch(dt);updNear();perFrame.forEach(f=>f(dt));
const ha=tday*360;$('hand').style.transform=`rotate(${ha+180}deg)`;
if(hintT>0&&!$('banner')){hintT-=dt;if(hintT<=0)$('hint').hidden=true}if(savedT>0){savedT-=dt;if(savedT<=0)$('saved').classList.remove('on')}
saveT+=dt;if(saveT>20&&mode==='play'){saveT=0;save()}
if(!inCut&&!['haggle','title','credits'].includes(mode))want=autoSong();
document.body.classList.toggle("mplay",mode==="play");if(mode!=="haggle"&&!$("hag").hidden)$("hag").hidden=true;music();updAmb(dt);updCam(dt);render()}
