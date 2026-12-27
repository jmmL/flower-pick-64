/* ===== two things to do after dark =====
   Clear winter nights: Professor Hoot's astronomy, stargazing and aurora watching, under his tree.
   One spring night: everybody walks round the island with long beeswax torches. That needs wax, the wax needs
   honey bees, and the bees only trust somebody in the Beekeeper's Hat.
   S.q.stars = {c: constellations found, one bit each; w: has wished; a: has seen the lights}.
   S.q.torch = {b: bees in the hive; d: the day the last one arrived; w: the candles are made; n: walks finished}. */
const sky_=()=>S.q.stars||(S.q.stars={c:0}),hive_=()=>S.q.torch||(S.q.torch={b:0});
const BEES_WANTED=3;

/* ---------- the winter sky ---------- */
/* stars are placed in a square that runs -1 to 1; each line joins two of them */
const CONSTELLATIONS=[
 {n:'The Gopher',clue:'First: a small round somebody with two ears. You may know him.',
  s:[[-.55,-.62],[-.3,-.4],[.02,-.66],[.1,-.3],[.5,.2],[.3,.68],[-.3,.66],[-.45,.12]],l:[[0,1],[2,3],[1,3],[3,4],[4,5],[5,6],[6,7],[7,1]],
  done:['The Gopher. He rises in winter and argues with the Moon about prices.','I have never been up there in my life.']},
 {n:'The Jam Jar',clue:'Next: something to keep a flower in.',
  s:[[-.34,-.64],[.34,-.64],[-.3,-.38],[.3,-.38],[-.52,-.12],[.52,-.12],[-.46,.66],[.46,.66]],l:[[0,1],[0,2],[1,3],[2,3],[2,4],[3,5],[4,6],[5,7],[6,7]],
  done:['The Jam Jar. The ancients say it holds one wish, very tightly.','Somebody should poke holes in the lid.']},
 {n:'The Sun Hat',clue:'Now: something that would keep the sun off. Not that there is any.',
  s:[[-.8,.3],[-.4,.14],[-.3,-.36],[0,-.52],[.3,-.36],[.4,.14],[.8,.3],[0,.42]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],[1,5]],
  done:['The Sun Hat. It only comes out when it is too cold to need one.','Erika would charge forty coins for that.']},
 {n:'The Great Owl',clue:'Last, and by far the most important. Somebody wise.',
  s:[[-.55,-.7],[-.2,-.42],[.2,-.42],[.55,-.7],[-.5,.02],[.5,.02],[0,.72],[0,-.12]],l:[[0,1],[1,2],[2,3],[0,4],[3,5],[4,6],[5,6],[1,7],[2,7]],
  done:['The Great Owl. Magnificent. Wise. Extremely well proportioned.','Did you name that one yourself?']}];
const ALL_STARS=(1<<CONSTELLATIONS.length)-1;
const starNight=()=>season==='winter'&&isNight()&&['clear','stars','fullmoon'].includes(S.wx);

document.head.appendChild(document.createElement('style')).textContent=`
#stars{position:fixed;inset:0;z-index:5;background:#070c28;touch-action:none}#stars[hidden]{display:none}
#stars canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#stars .say{position:absolute;left:50%;transform:translateX(-50%);top:max(12px,env(safe-area-inset-top));width:min(420px,calc(100% - 20px));padding:8px 14px;text-align:center;font-size:17px;line-height:1.3;color:var(--cream);pointer-events:none}
#stars button{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));min-width:104px;min-height:48px;padding:0 18px;border:2px solid var(--l-ink);border-radius:999px;background:var(--l-paper);color:var(--l-ink);box-shadow:0 2px 0 var(--l-ink);font:inherit;font-size:17px}
@media(max-height:500px){#stars .say{left:max(10px,env(safe-area-inset-left));transform:none;width:min(300px,42%);font-size:15px}}`;
const stBox=document.createElement('div');stBox.id='stars';stBox.hidden=true;
const stC=document.createElement('canvas'),stSay=document.createElement('div'),stBtn=document.createElement('button');
stSay.className='say box';stSay.setAttribute('role','status');stC.setAttribute('aria-label','The night sky');stBox.append(stC,stSay,stBtn);document.body.appendChild(stBox);
const stX=stC.getContext('2d');
/* the northern lights are painted small and stretched, which is what makes them soft */
const auC=document.createElement('canvas'),auX=auC.getContext('2d');
const curtain=(a,b)=>{const c=document.createElement('canvas');c.width=1;c.height=128;const g=c.getContext('2d'),r=g.createLinearGradient(0,0,0,128);
 r.addColorStop(0,`rgba(${a},0)`);r.addColorStop(.45,`rgba(${a},.35)`);r.addColorStop(.86,`rgba(${b},.85)`);r.addColorStop(1,`rgba(${b},0)`);g.fillStyle=r;g.fillRect(0,0,1,128);return c};
const CURTAINS=[curtain('140,76,235','40,235,140'),curtain('235,80,170','90,240,190'),curtain('60,110,230','60,225,215')];
/* SKYV: the sitting in progress */
let SKYV=null;
const stLayout=()=>{const W=innerWidth,H=innerHeight,d=Math.min(2,devicePixelRatio||1),wide=W>H*1.3;
 stC.width=W*d;stC.height=H*d;stX.setTransform(d,0,0,d,0,0);auC.width=Math.ceil(W/5);auC.height=Math.ceil(H/5);
 /* the figure sits clear of the words above it (or beside it, with the phone on its side) and the ground below */
 SKYV.W=W;SKYV.H=H;SKYV.cx=W*(wide?.62:.5);SKYV.cy=H*(wide?.42:.45);SKYV.r=Math.min(W*(wide?.22:.42),H*(wide?.34:.24));
 let k=9;const r=()=>(k=k*16807%2147483647)/2147483647;SKYV.field=Array.from({length:150},()=>({x:r()*W,y:r()*H*.82,s:.5+r()*1.2,p:r()*7}))};
const starAt=([x,y])=>({x:SKYV.cx+x*SKYV.r,y:SKYV.cy+y*SKYV.r});
const speak=t=>{stSay.textContent=t};
function openSky(kind,line,n){return new Promise(done=>{SKYV={kind,n,t:0,done,lit:new Set(),meteors:[],next:1,wishes:0,sparks:[],idle:0,end:0,rip:0};
 SKYV.folk=[GUS.g,ERI.g,MAG.g,OWL].map(shapeOf);mode='stars';tgt=null;holding=false;pl.vx=pl.vz=0;$('hint').hidden=true;stBox.hidden=false;stBtn.textContent='Go back';stLayout();speak(line||'');drawSky(0)})}
function closeSky(found){if(!SKYV)return;const v=SKYV;SKYV=null;stBox.hidden=true;mode='play';sfx.close();v.done(!!found)}
stBtn.addEventListener('click',()=>closeSky(SKYV&&(SKYV.end||SKYV.kind==='lights'&&SKYV.t>5)));
stBtn.addEventListener('pointerdown',e=>e.stopPropagation());
addEventListener('resize',()=>{if(SKYV)stLayout()});
addEventListener('keydown',e=>{if(SKYV&&e.key==='Escape')closeSky()});

function lightStar(i){const C=CONSTELLATIONS[SKYV.n];if(SKYV.end||SKYV.lit.has(i))return;SKYV.lit.add(i);SKYV.idle=0;const p=starAt(C.s[i]);spark(p.x,p.y,14);
 tweet(0,520+SKYV.lit.size*70,540+SKYV.lit.size*70,.3,.07);
 if(SKYV.lit.size===C.s.length){SKYV.end=.01;sfx.magic();speak(`${C.n}!`)}else speak(`${C.s.length-SKYV.lit.size} more to find.`)}
function wishOn(m){m.got=1;SKYV.wishes++;spark(m.x,m.y,30);sfx.star();
 speak(['One wish. Keep it to yourself.','Two wishes. You are getting good at this.','Three wishes! That is plenty for one night.'][SKYV.wishes-1]||'');if(SKYV.wishes>=3&&!SKYV.end)SKYV.end=.01}
function spark(x,y,n){for(let i=0;i<n;i++){const a=rand(0,6.3),s=rand(20,90);SKYV.sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:rand(.4,1)})}}
function skyTap(x,y){if(!SKYV)return;
 if(SKYV.kind==='find'){const C=CONSTELLATIONS[SKYV.n];let best=-1,bd_=Math.max(30,SKYV.r*.2);
  C.s.forEach((s,i)=>{if(SKYV.lit.has(i))return;const p=starAt(s),d=Math.hypot(p.x-x,p.y-y);if(d<bd_){bd_=d;best=i}});
  if(best>=0)lightStar(best);else spark(x,y,4)}
 else if(SKYV.kind==='wish'){const m=SKYV.meteors.find(m=>!m.got&&Math.hypot(m.x-x,m.y-y)<70);if(m)wishOn(m);else spark(x,y,4)}
 else{SKYV.rip=1;spark(x,y,8);tweet(0,rand(700,1100),rand(700,1100),.5,.04)}}
stC.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();initAudio();skyTap(e.clientX,e.clientY)});
/* a pad or keyboard: A does the next thing for you, B goes back */
function skyA(){if(!SKYV)return;if(SKYV.kind==='find'){const C=CONSTELLATIONS[SKYV.n],i=C.s.findIndex((_,i)=>!SKYV.lit.has(i));if(i>=0)lightStar(i)}else if(SKYV.kind==='wish'){const m=SKYV.meteors.find(m=>!m.got);if(m)wishOn(m)}else{SKYV.rip=1}}

/* the four of them, seen from behind against the sky: each one the island's own model turned round and filled
   in, with a little moonlight left along the top edge. Made as the sky is opened, so hats are the ones worn now. */
function shapeOf(src){const c=src.clone(true),drop=[];c.visible=true;c.position.set(0,0,0);c.rotation.set(0,Math.PI,0);c.scale.set(1,1,1);
 c.traverse(o=>{if(o.isSprite||o.userData.ao||(o.material&&o.material.map===aoT))drop.push(o)});drop.forEach(o=>o.parent.remove(o));
 const art=portrait3d(c),fill=col=>{const t=document.createElement('canvas');t.width=t.height=art.width;const x=t.getContext('2d');x.drawImage(art,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,t.width,t.height);return t};
 const dark=fill('#080e26');return{dark,rim:fill('#3d5a8c'),box:inkBox(dark)}}
/* the four of them and the snow, along the bottom of the picture */
function drawGround(W,H){const g=stX,b=H,u=Math.min(W,H*1.2)/390,cx=W*(W>H*1.3?.34:.42);
 g.fillStyle='#1d2a55';g.beginPath();g.moveTo(0,b);g.lineTo(0,b-70*u);g.quadraticCurveTo(W*.22,b-112*u,W*.52,b-78*u);g.quadraticCurveTo(W*.8,b-52*u,W,b-96*u);g.lineTo(W,b);g.fill();
 g.fillStyle='#101a3c';
 for(const[x,h]of[[W*.05,150],[W*.13,104],[W*.95,128]]){for(let k=0;k<3;k++){const y=b-(56+k*h*.22)*u,w=(34-k*8)*u;g.beginPath();g.moveTo(x-w,y);g.lineTo(x,y-h*.4*u);g.lineTo(x+w,y);g.fill()}}
 const foot=b-62*u,stand=(f,x,y,tall)=>{const[sx,sy,sw,sh]=f.box,h=tall*u,w=h*sw/sh;g.drawImage(f.rim,sx,sy,sw,sh,x-w/2,y-h-1.5*u,w,h);g.drawImage(f.dark,sx,sy,sw,sh,x-w/2,y-h,w,h)};
 /* Gus, Erika and Magnús in a row, and the Professor up on his stump */
 g.fillStyle='#080e26';g.fillRect(cx+62*u,foot-18*u,32*u,22*u);
 const[gus,eri,mag,owl]=SKYV.folk;stand(gus,cx-44*u,foot,74);stand(eri,cx+4*u,foot,62);stand(mag,cx+40*u,foot,76);stand(owl,cx+78*u,foot-16*u,52)}

function drawSky(dt){const g=stX,W=SKYV.W,H=SKYV.H,t=SKYV.t+=dt;SKYV.rip=Math.max(0,SKYV.rip-dt*.8);
 const bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#050920');bg.addColorStop(.6,'#132450');bg.addColorStop(1,'#2c5676');g.fillStyle=bg;g.fillRect(0,0,W,H);
 /* the northern lights: faint for most of it, and the whole sky when they are what you came for */
 {const lights=SKYV.kind==='lights',w=auC.width,h=auC.height,k=lights?Math.min(1,.35+t*.09):.16;auX.clearRect(0,0,w,h);auX.globalCompositeOperation='lighter';
  CURTAINS.forEach((img,i)=>{for(let x=0;x<w;x++){const u=x/w,base=h*(.4+.11*i)+Math.sin(u*(5+i*2)+t*(.22+i*.07)+i*2)*h*.07+Math.sin(u*13-t*.4+i)*h*.025,
    tall=h*(.24+.12*Math.sin(u*9+t*.3+i*4))*(1+SKYV.rip*.3),ray=.55+.45*Math.sin(u*71+i*9+Math.sin(u*23+t*.9)*2.5);
    auX.globalAlpha=clamp(k*ray*(.75+.25*Math.sin(u*4-t*.5+i))*(1-i*.18)+SKYV.rip*.15,0,1);auX.drawImage(img,x,base-tall,1.5,tall)}});
  auX.globalAlpha=1;g.globalCompositeOperation='lighter';g.drawImage(auC,0,0,W,H);g.globalCompositeOperation='source-over'}
 g.fillStyle='#fff4dc';for(const s of SKYV.field){g.globalAlpha=.35+.45*Math.abs(Math.sin(t*.9+s.p));g.beginPath();g.arc(s.x,s.y,s.s,0,7);g.fill()}g.globalAlpha=1;
 if(SKYV.kind==='find'){const C=CONSTELLATIONS[SKYV.n];SKYV.idle+=dt;
  g.lineCap='round';g.lineWidth=2.5;g.strokeStyle='rgba(255,226,150,.85)';
  for(const[a,b]of C.l){const p=starAt(C.s[a]),q=starAt(C.s[b]);
   if(SKYV.lit.has(a)&&SKYV.lit.has(b)){g.setLineDash([])}else if(SKYV.idle>10){g.setLineDash([2,9])}else continue;
   g.globalAlpha=SKYV.lit.has(a)&&SKYV.lit.has(b)?1:.45;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}
  g.setLineDash([]);g.globalAlpha=1;
  C.s.forEach((s,i)=>{const p=starAt(s),on=SKYV.lit.has(i),pulse=1+Math.sin(t*3+i*1.7)*.18,R=(on?11:7.5)*pulse;
   const halo=g.createRadialGradient(p.x,p.y,0,p.x,p.y,R*3);halo.addColorStop(0,on?'rgba(255,214,120,.8)':'rgba(255,236,190,.42)');halo.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=halo;g.beginPath();g.arc(p.x,p.y,R*3,0,7);g.fill();
   g.fillStyle=on?'#ffe08a':'#fff6e0';g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,r=k%2?R*.34:R;g.lineTo(p.x+Math.cos(a)*r,p.y+Math.sin(a)*r)}g.fill()});
  if(SKYV.end){SKYV.end+=dt;g.fillStyle='#ffe9b0';g.textAlign='center';g.font='700 26px "Lilita One",sans-serif';g.fillText(C.n,SKYV.cx,SKYV.cy+SKYV.r+34)}}
 else if(SKYV.kind==='wish'){SKYV.next-=dt;if(SKYV.next<=0&&!SKYV.end){SKYV.next=rand(1.3,2.2);const dir=Math.random()<.5?-1:1;SKYV.meteors.push({x:W*(.5-dir*rand(.15,.4)),y:H*rand(.2,.36),vx:dir*W*rand(.2,.3),vy:H*rand(.05,.09),l:0})}
  for(let i=SKYV.meteors.length-1;i>=0;i--){const m=SKYV.meteors[i];m.l+=dt;m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.l>2.4||m.got){SKYV.meteors.splice(i,1);continue}
   const len=Math.min(.55,m.l),x=m.x-m.vx*len,y=m.y-m.vy*len,tail=g.createLinearGradient(x,y,m.x,m.y);tail.addColorStop(0,'rgba(255,240,200,0)');tail.addColorStop(1,'rgba(255,240,200,.95)');
   g.globalAlpha=Math.min(1,(2.4-m.l)*1.6);g.strokeStyle=tail;g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(m.x,m.y);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(m.x,m.y,4.5,0,7);g.fill();g.globalAlpha=1}}
 else if(t>14&&!SKYV.end){SKYV.end=.01;stBtn.textContent='Go in';speak('Hoo. Take as long as you like.')}
 for(let i=SKYV.sparks.length-1;i>=0;i--){const p=SKYV.sparks[i];p.l-=dt;if(p.l<=0){SKYV.sparks.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;g.globalAlpha=Math.min(1,p.l*2);g.fillStyle='#ffe9b0';g.fillRect(p.x-2,p.y-2,4,4)}g.globalAlpha=1;
 drawGround(W,H);
 /* a finished figure or a third wish is held for a moment before going back to the Professor */
 if(SKYV.end&&SKYV.kind!=='lights'){if(SKYV.kind==='wish')SKYV.end+=dt;if(SKYV.end>2.6)closeSky(true)}}
perFrame.push(dt=>{if(SKYV){if(mode!=='stars')closeSky();else drawSky(dt)}});

/* --- an evening with the Professor --- */
let nightHeld=null;
perFrame.push(()=>{if(nightHeld!=null)tday=S.tday=nightHeld});
{const tree=TREES[TREES.length-4],other=()=>partnerSays();
const hoot=async lines=>{sfx.hoot();await say(lines.map(l=>[SPH,l]))};
const lookUp=()=>{const o=OWL.position,x=(o.x+pl.x)/2,z=(o.z+pl.z)/2,q=rvA(x,z,0,8.5);camOv={p:new T.Vector3(q.x,4.8,q.z),l:new T.Vector3(x,1.7,z)};pl.ang=Math.atan2(o.x-pl.x,o.z-pl.z)};
async function astronomy(){const v=sky_();let first=true;
 for(;;){let n=CONSTELLATIONS.findIndex((_,i)=>!(v.c>>i&1));const again=n<0;if(again){if(!first)return;n=Math.random()*CONSTELLATIONS.length|0}first=false;
  const C=CONSTELLATIONS[n];endTalk();lookUp();
  const open=openSky('find',again?`An old friend: ${C.n}. Tap its bright stars.`:`${C.clue} Tap its bright stars.`,n);
  if(!await open)return;
  const fresh_=!again;v.c|=1<<n;save(fresh_);
  await hoot([C.done[0]]);await say([[other(),C.done[1]]]);
  if(fresh_&&v.c===ALL_STARS){sfx.fanfare();confetti(pl.x,pl.y+2,pl.z,40);banner('Astronomer!','All four constellations');await hoot(['All four. I have written your name in the margin of a very old book. In pencil.']);return}
  if(again)return;
  if(await ask(SPH,'Shall we find another?',['Another one','Not tonight']))return}}
async function gazing(){const v=sky_();endTalk();lookUp();
 if(!await openSky('wish','Lie back. When a star falls, tap it to wish.'))return;
 const firstWish=!v.w;v.w=1;save(firstWish);await say([[SM,pickOne(['I wished for a bigger slingshot. Do not tell.','I wished for no more baths.','I wished Gus would stop haggling.'])],[other(),HERO===ERI?'I wished for more stock.':pickOne(['I wished for a pony. A small one. For the stall.','I am not telling, or it will not work.'])],[SPH,'Hoo. I wished for quiet. So far, nothing.']])}
async function lights(){const v=sky_();endTalk();lookUp();
 if(!await openSky('lights','The northern lights. Tap the sky, gently.'))return;
 const firstTime=!v.a;v.a=1;save(firstTime);await say([[other(),'It looks like the sky is doing its washing.'],[SPH,pickOne(['Some say it is the old owls, shaking out their feathers.','Hoo. I have seen it a thousand times. I look up every single one.'])]])}
let before=null;/* whatever else A would have done with him: a hello, or a lesson */
async function evening(){sfx.hoot();openBox();nightHeld=tday;talkCam=false;lookUp();const v=sky_();
 if(!v.met){v.met=1;await hoot(['Not a cloud. Do you know what that means? No? Then sit.','Tonight the sky is open, and I have brought my best eyes.'])}
 for(;;){const o=[['Astronomy',astronomy],['Star gazing',gazing],['Watch the aurora',lights]];
  if(before)o.push([S.ng?'A lesson instead':'Just say hoo','other']);o.push(['Goodnight',null]);
  const i=await ask(SPH,'What shall we look at?',o.map(x=>x[0]));
  if(o[i][1]==='other'){endTalk();nightHeld=null;camOv=null;before.act();return}
  if(!o[i][1])break;await o[i][1]();if(mode!=='dialog')openBox();lookUp()}
 await hoot([pickOne(['Mind the ice. Hoo.','Wrap up. Goodnight.','The stars will be here. So, probably, will I.'])]);endTalk();nightHeld=null;camOv=null}
/* he already has a spot under the tree (a hello, or in New Game+ a lesson); on a clear night this one stands in */
const old=SPOTS.filter(s=>s.x===tree.x&&s.z===tree.z&&(s.label==='Hoot'||s.label==='Lesson'));
const clear=()=>starNight()&&area==='top'&&OWL.visible&&!owlMode&&!WALKING()&&S.intro;
old.forEach(s=>{const on=s.on;s.on=()=>!clear()&&on()});
spot({x:tree.x,z:tree.z,r:4.2,label:'Stars',on:clear,act:()=>{before=old.find(s=>s.label===(S.ng?'Lesson':'Hoot'))||null;evening().catch(e=>{console.error(e);closeSky();endTalk();nightHeld=null;camOv=null})}});
let told=0;
perFrame.push(()=>{if(mode!=='play'||!starNight()||area!=='top'||!S.intro||(S.q.stars&&S.q.stars.met)||told===S.day||!$('hint').hidden)return;
 told=S.day;sfx.bigHoot();hint('Not a cloud tonight. What is Professor Hoot looking at, up his tree?',6)})}

/* ---------- the hive by the cottage ---------- */
const HIVEAT=cot(-3.6,3.6),hiveG=new T.Group(),hiveCol={x:HIVEAT.x,z:HIVEAT.z,r:.55,off:true};cols.push(hiveCol);
hiveG.visible=false;
/* built the first time it is wanted, so that nothing is held for it before the hat is bought */
let hiveBuilt=false;
function buildHive(){hiveBuilt=true;const straw=[0xd9ab55,0xc99a48].map(c=>L(c)),wood=L(0x7a5838),dark=L(0x3a241a);
 prop(hiveG,new T.BoxGeometry(1.1,.09,.9),wood,0,.45,0);for(const x of[-.42,.42])for(const z of[-.32,.32])prop(hiveG,new T.BoxGeometry(.1,.45,.1),wood,x,.22,z);
 [.43,.45,.43,.38,.3,.19].forEach((r,i)=>{prop(hiveG,new T.TorusGeometry(Math.max(.05,r-.1),.11,8,22).rotateX(Math.PI/2),straw[i%2],0,.6+i*.14,0)});
 prop(hiveG,new T.CylinderGeometry(.3,.34,.7,14),straw[0],0,.86,0);prop(hiveG,Sph(.13,10,8),straw[1],0,1.39,0).scale.y=.7;
 const door=prop(hiveG,new T.CircleGeometry(.1,12,0,Math.PI),dark,0,.58,.47);door.renderOrder=1;
 hiveG.position.set(HIVEAT.x,0,HIVEAT.z);hiveG.rotation.y=CYAW;shad(hiveG,true);ao(hiveG,0,0,.8,.7,.4);scene.add(hiveG);weld(hiveG)}
const hiveBees=Array.from({length:BEES_WANTED},()=>{const g=bee.g.clone();g.scale.setScalar(.6);g.visible=false;scene.add(g);return{g,wing:g.children.slice(-2)}});
{const before=clearOf;clearOf=(x,z,pad)=>(hiveCol.off||Math.hypot(x-HIVEAT.x,z-HIVEAT.z)>pad+1.8)&&before(x,z,pad)}
const hiveOwned=()=>S.hats.includes('bee');
let hiveSeen=false;
perFrame.push(()=>{const on=hiveOwned();if(on&&!hiveBuilt)buildHive();hiveG.visible=on&&area==='top';hiveCol.off=!on;
 if(on!==hiveSeen){hiveSeen=on;if(on)flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-HIVEAT.x,f.z-HIVEAT.z)<1.8){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}})}
 const n=on&&S.q.torch&&!isNight()&&season!=='winter'&&WX.rain<.3?S.q.torch.b:0;
 hiveBees.forEach((b,i)=>{b.g.visible=i<n&&area==='top';if(!b.g.visible)return;const a=now*(1.6+i*.4)+i*2.1;b.g.position.set(HIVEAT.x+Math.cos(a)*(.8+i*.15),1.2+Math.sin(now*3+i*2)*.25,HIVEAT.z+Math.sin(a)*(.8+i*.15));
  b.g.rotation.y=-a;b.wing.forEach((w,j)=>w.rotation.z=(j?1:-1)*Math.sin(now*60+i)*.6)})});

/* a bee the hat has calmed can be coaxed home */
const catchable=()=>mode==='play'&&area==='top'&&hatOn('bee')&&bee.st==='calm'&&!WALKING()&&(S.q.torch?S.q.torch.b:0)<BEES_WANTED&&Math.hypot(bee.x-pl.x,bee.z-pl.z)<4;
function catchBee(){const h=hive_();h.b++;h.d=S.day;bee.st='off';bee.g.visible=false;buzz(0);bee.t=h.b<BEES_WANTED?rand(7,11):rand(30,50);
 sfx.pop();burst(bee.x,bee.y,bee.z,[0xf4c438,0xfff6d0],18,{spd:1.6,up:2.5,life:.9});HERO.hop=.6;save(true);
 if(h.b<BEES_WANTED){banner('Caught one!',`${h.b} of ${BEES_WANTED} for the hive`);if(h.b===1)after(1.2,()=>hint('Off it goes, to the little hive by your house. It could do with company.',5))}
 else{banner('A full hive!',`${BEES_WANTED} busy bees`);after(1.2,()=>hint('The hive is humming. Give them a night to get to work.',5))}}
const catchSpot={label:'Catch',act:catchBee};
{const near_=updNear;updNear=()=>{near_();if(catchable()){near={k:'spot',sp:catchSpot};setLabels()}}}
perFrame.push(()=>{if(catchable()&&!S.seen.calm){S.seen.calm=1;hint('This one does not mind your hat at all. Would it like a home, I wonder?',5)}});

/* ---------- the torch walk ---------- */
let TW=null;/* the walk in progress */
const WALKING=()=>!!TW;
const waxReady=()=>!!(S.q.torch&&S.q.torch.w);
const walkNight=()=>season==='spring'&&isNight()&&waxReady()&&area==='top';
/* every torch is made of the same six shapes, to stay within the phone's graphics memory */
const TG={wax:new T.CylinderGeometry(.05,.065,.95,10),grip:new T.CylinderGeometry(.085,.085,.07,10),blob:Sph(.085,10,8),tip:new T.ConeGeometry(.055,.16,8)};
function mkTorch(){const g=new T.Group(),wax=L(0xf2d27a,{emissive:0x3a2800});
 prop(g,TG.wax,wax,0,0,0);prop(g,TG.grip,L(0x7a5838),0,-.2,0);
 for(const[y,a]of[[.36,.6],[.22,3.4]])prop(g,TG.blob,wax,Math.cos(a)*.055,y,Math.sin(a)*.055).scale.set(.3,.55,.3);
 const flame=new T.Group();flame.position.y=.6;g.add(flame);
 prop(flame,TG.blob,B(0xff9a2a),0,0,0).scale.set(1,1.7,1);prop(flame,TG.tip,B(0xffb040),0,.18,0);prop(flame,TG.blob,B(0xfff2b0),0,-.02,.05).scale.set(.53,.8,.53);
 const glow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffa040,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.55}));glow.scale.setScalar(2.1);flame.add(glow);
 g.userData={flame,glow};return g}
/* a soft pool of light on the grass round each of them, in place of a real lamp apiece */
const poolM=new T.MeshBasicMaterial({map:glowT,color:0xff9a3c,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.25,polygonOffset:true,polygonOffsetFactor:-3});
/* the Professor comes down from his tree for it; this is the torch he carries */
/* made on the first walk, so that nothing is held for it until then */
let OWL_TORCH=null;
const owlTorch=()=>{if(!OWL_TORCH){OWL_TORCH=mkTorch();OWL_TORCH.position.set(.56,.78,.42);OWL_TORCH.scale.setScalar(.9);OWL.add(OWL_TORCH)}OWL_TORCH.visible=true;return OWL_TORCH};
const pools=Array.from({length:4},()=>{const m=M(aoG,poolM);m.scale.set(5,1,5);m.visible=false;m.renderOrder=2;scene.add(m);return m});

/* the way round, and what is said at each stop */
const walkStops=()=>[
 {x:OAK.x-3.2,z:OAK.z+1,n:'the big oak',say:()=>[[SM,'The big oak! It looks twice as big by candle.'],[partnerSays(),'Goodnight, tree. We are only passing.']]},
 {x:HILL.x-5.5,z:HILL.z+3,n:'the hill',say:()=>[[SPH,'From up there, I am told, a line of torches looks like a very slow dragon.'],[SM,'RAAAH. Slowly.']]},
 {x:POND.x-6,z:POND.z+2,n:'the pond',say:()=>[[SM,'Look! There are two of every torch in the water.'],[partnerSays(),'That is eight torches. We are rich.']]},
 {x:RING.x,z:RING.z+2.4,n:'the fairy ring',say:()=>[[partnerSays(),'Ssh. The fairies will think it is morning.'],[SPH,'Hoo. They have seen stranger things than us. Not many.']]},
 {x:WELL.x+2.4,z:WELL.z+2.6,n:'the well, and home',home:1}];

document.head.appendChild(document.createElement('style')).textContent=`
#walk{position:fixed;left:50%;top:calc(max(10px,env(safe-area-inset-top)) + 108px);transform:translateX(-50%);width:min(340px,calc(100% - 16px));display:flex;align-items:center;gap:8px;padding:5px 8px;font-size:15px;line-height:18px;z-index:4;text-align:center}
#walk[hidden]{display:none}#walk span{flex:1}#walk button{flex:none;min-width:54px;min-height:36px;padding:0 8px;border:2px solid var(--l-ink);border-radius:999px;background:var(--l-paper);color:var(--l-ink);font:inherit}
@media (max-height:500px){#walk{left:max(8px,env(safe-area-inset-left));transform:none;top:auto;bottom:max(8px,env(safe-area-inset-bottom));width:min(280px,calc(50% - 20px));font-size:13px}}`;
const wkBox=document.createElement('div');wkBox.id='walk';wkBox.className='box';wkBox.hidden=true;
const wkSay=document.createElement('span');wkSay.setAttribute('role','status');const wkStop=document.createElement('button');wkStop.textContent='Stop';wkBox.append(wkSay,wkStop);document.body.appendChild(wkBox);
wkStop.addEventListener('pointerdown',e=>e.stopPropagation());wkStop.addEventListener('click',()=>{if(!TW||mode!=='play')return;walkEnd();hint('The candles will keep. Light them from the hive on a spring night.',5)});

const flamesOn=()=>TW.torches.forEach(t=>{const{flame,glow}=t.userData,k=Math.sin(now*13+t.id)*.5+Math.sin(now*31+t.id*2)*.5;flame.scale.set(1-k*.07,1+k*.16,1-k*.07);flame.rotation.z=Math.sin(now*7+t.id)*.1;glow.material.opacity=.5+k*.1});
function walkBegin(){const stops=walkStops(),start=cot(0,7),dir=Math.atan2(stops[0].x-start.x,stops[0].z-start.z),dx=Math.sin(dir),dz=Math.cos(dir);
 const trail=Array.from({length:40},(_,i)=>({x:start.x-dx*i*.35,z:start.z-dz*i*.35}));
 flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-start.x,f.z-start.z)<6){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
 owlMode='fair';OWL.visible=true;bee.st='off';bee.t=20;
 TW={at:0,stops,trail,torches:[owlTorch()],busy:false,
  who:[{A:PART,d:2.2},{A:MAG,d:4.1},{o:HOOT,d:6},{b:buns[0],d:7.8},{b:buns[1],d:9.2}]};
 standHere(start,dir);
 for(const A of[HERO,PART,MAG])TW.torches.push(give(A,mkTorch()));
 props.forEach(t=>t.traverse(m=>m.castShadow=false));
 TW.who.forEach(w=>{const q=trail[Math.round(w.d/.35)];if(w.A)bdPlace(w.A,q,dir);else if(w.o)w.o.g.position.set(q.x,0,q.z);else{w.b.st='cut';w.b.x=q.x;w.b.z=q.z;w.b.ang=dir}w.x=q.x;w.z=q.z});
 area='top';return start}
/* shoulder to shoulder, facing us, for the send-off */
function walkLineUp(){const ROW=[1.7,-1.8,3.4,-3.3,4.7],put=(x,z)=>rvA(COT.x,COT.z,x,z);
 {const q=put(0,7);standHere(q,CYAW)}
 TW.who.forEach((w,i)=>{const q=put(ROW[i],i>2?8:7);if(w.A)bdPlace(w.A,q,CYAW);else if(w.o){w.o.g.position.set(q.x,0,q.z);w.o.g.rotation.y=CYAW}else{Object.assign(w.b,{x:q.x,z:q.z,ang:CYAW,go:0});w.b.g.position.set(q.x,groundAt(q.x,q.z,0),q.z);w.b.g.rotation.y=CYAW}w.x=q.x;w.z=q.z});
 TW.gather=true;walkFrame(0)}
function walkEnd(){if(!TW)return;takeBack();TW=null;wkBox.hidden=true;bdArrow.visible=false;camOv=null;nightHeld=null;
 OWL.visible=false;OWL_TORCH.visible=false;pools.forEach(p=>p.visible=false);owlMode='';
 /* it is past bedtime: the children go straight in, and the bunnies go back to the grass */
 NPCS().forEach(k=>{k.st=isNight()?'inside':'base';k.x=k.bx;k.z=k.bz;k.mv=0;k.pose='';k.hop=0;k.g.visible=!isNight()});
 buns.slice(0,2).forEach(b=>{if(b.st==='cut'){b.st='wander';b.t=1}});labA=labB='?'}
/* everyone behind walks in the footsteps of whoever is leading */
function onTrail(d){let px=pl.x,pz=pl.z;for(const p of TW.trail){const l=Math.hypot(p.x-px,p.z-pz);if(l>=d)return{x:px+(p.x-px)*d/l,z:pz+(p.z-pz)*d/l};d-=l;px=p.x;pz=p.z}return{x:px,z:pz}}
function walkFrame(dt){const t=TW.trail;
 if(TW.gather){[[pl.x,pl.z],...TW.who.slice(0,3).map(w=>[w.x,w.z])].forEach(([x,z],i)=>{pools[i].visible=true;pools[i].position.set(x,groundAt(x,z,0)+.06+i*.004,z)});flamesOn();return}if(Math.hypot(t[0].x-pl.x,t[0].z-pl.z)>.35){t.unshift({x:pl.x,z:pl.z});if(t.length>80)t.pop()}
 TW.who.forEach((w,i)=>{const q=onTrail(w.d),mx=q.x-w.x,mz=q.z-w.z,m=Math.hypot(mx,mz),sp=dt?m/dt:0,moving=sp>.4;w.x=q.x;w.z=q.z;
  const face=moving?Math.atan2(mx,mz):Math.atan2(pl.x-q.x,pl.z-q.z),gy=groundAt(q.x,q.z,0);
  if(w.A){const A=w.A;A.st='cut';A.x=q.x;A.z=q.z;A.y=gy;A.ang=turn(A.ang,face,Math.min(1,dt*10));A.mv=moving?clamp(sp/6,.35,1):0;A.ph+=moving?dt*sp*2.1:0;A.g.visible=true}
  else if(w.o){const g=w.o.g;g.position.set(q.x,gy+(moving?Math.abs(Math.sin(now*8))*.22:0),q.z);g.rotation.y=turn(g.rotation.y,face,Math.min(1,dt*8))}
  else{const b=w.b;b.st='cut';b.x=q.x;b.z=q.z;b.ang=face;b.go=moving?1:0;if(moving)b.ph+=dt*12;b.g.position.set(q.x,gy,q.z);b.g.rotation.y=turn(b.g.rotation.y,face,Math.min(1,dt*10))}});
 [[pl.x,pl.z],...TW.who.slice(0,3).map(w=>[w.x,w.z])].forEach(([x,z],i)=>{pools[i].visible=true;pools[i].position.set(x,groundAt(x,z,0)+.06+i*.004,z)});
 flamesOn()}
async function walkStart(){endTalk();mode='busy';tgt=null;pl.vx=pl.vz=0;await fadeOut();nightHeld=clamp(tday,.76,.86);
 const start=walkBegin(),dir=pl.ang;walkLineUp();camOv={p:new T.Vector3(cot(0,17).x,5.2,cot(0,17).z),l:new T.Vector3(cot(0,6).x,1.1,cot(0,6).z)};snapCam();await fadeIn();banner('The Torch Walk','All round the island');
 await say([[SM,'Long candles of real beeswax. One each. No sword fighting.'],[SPH,'I have been asked to carry mine carefully. I shall carry it magnificently.'],[partnerSays(),HERO===ERI?'You go in front. You know all the best places.':'You go first! We will follow you.']]);
 endTalk();mode='busy';await fadeOut();if(!TW)return;TW.gather=false;standHere(start,dir);camOv=null;wkBox.hidden=false;wkSay.textContent=`Lead everyone to ${TW.stops[TW.at].n}.`;walkFrame(0);snapCam();await fadeIn();mode='play';hint('Follow the arrow round the island. Everyone will follow you.',5)}
async function walkStop(){const s=TW.stops[TW.at];TW.busy=true;mode='busy';tgt=null;pl.vx=pl.vz=0;bdArrow.visible=false;
 if(!s.home){sfx.ok();await say(s.say());endTalk();if(!TW)return;TW.at++;TW.busy=false;return}
 /* home again */
 const h=hive_(),first=!h.n;h.n=(h.n||0)+1;save(true);sfx.fanfare();confetti(pl.x,3,pl.z,70);banner('Home again!','Not one torch blown out');
 await say([[SM,'The well! Everyone make a wish. Do not drop your torch in it.'],[SM,'We went ALL the way round. In the dark. On purpose.'],[partnerSays(),first?'Can we do it again? Can we do it every night?':'It was even better than last time.'],[SPH,'Once each spring is plenty. Twice, possibly. Hoo.'],[SG,HERO===GUS?'No charge for leading. This once.':'I have kept the wax drips. They are very valuable.']]);
 endTalk();await fadeOut();walkEnd();standHere(cot(.5,5.5),pl.ang);mode='play';snapCam();await fadeIn()}
perFrame.push(dt=>{if(!TW)return;
 if(mode==='title'||season!=='spring'){const m=mode;walkEnd();mode=m;return}
 walkFrame(mode==='play'||mode==='dialog'||mode==='busy'?dt:0);if(mode!=='play'||TW.busy)return;
 bee.st='off';bee.t=Math.max(bee.t,8);
 const s=TW.stops[TW.at],dx=s.x-pl.x,dz=s.z-pl.z,d=Math.hypot(dx,dz);
 bdArrow.visible=d>4;if(d>4){bdArrow.position.set(pl.x+dx/d*1.9,groundAt(pl.x,pl.z,pl.y)+.25,pl.z+dz/d*1.9);bdArrow.rotation.y=Math.atan2(dx,dz);bdArrow.scale.setScalar(1+Math.sin(now*6)*.12)}
 const say_=s.home?'Last of all, the well by home.':`Lead everyone to ${s.n}.`;if(wkSay.textContent!==say_)wkSay.textContent=say_;
 if(d<3.6)walkStop().catch(e=>{console.error(e);endTalk();walkEnd();mode='play'})});
/* while it is on, A has nothing to pick up or open, and the book waits */
{const near_=updNear,a=act,c=actS;
 updNear=()=>{if(!TW)return near_();near=null;if(mode!=='play')return setLabels();if(labA!==''){labA='';$('la').textContent='';$('bA').classList.add('dim')}if(labB!=='Jump'){labB='Jump';$('lb').textContent='Jump';$('bB').classList.remove('dim')}};
 act=()=>{if(sure||codeOpen())return a();if(mode==='stars')return skyA();if(TW&&mode==='play')return;a()};
 actS=()=>{if(sure||codeOpen())return c();if(mode==='stars')return closeSky();if(TW&&mode==='play')return;c()};
 const b=actB;actB=()=>{if(sure||codeOpen()||mode!=='stars')return b();closeSky()}}

/* --- the hive: what it says, and what it gives --- */
async function lookHive(){const h=hive_();sfx.pop();
 if(h.b<BEES_WANTED)return narrate(h.b?pickOne([`A little straw hive. ${h.b===1?'One bee is':h.b+' bees are'} rattling about in it, looking lonely.`,'It hums, but only a little. There is room for more.']):'A little straw hive with nobody home. Who might you persuade, with a hat like that?');
 if(!h.w){if(S.day<=h.d)return narrate('Hummm. Busy, busy. Come back another day.');
  h.w=1;S.coins+=30;updHud();save(true);sfx.fanfare();banner('Honey and wax!','Long beeswax candles');burst(HIVEAT.x,1.6,HIVEAT.z,[0xf4c438,0xfff6d0],24,{spd:1.5,up:3});
  await say([[SM,'HONEY! And a great big lump of wax. I will take the honey to be tested.'],[partnerSays(),'You have licked it already. Here, thirty coins for the spare jar.'],[SM,'And the wax makes candles. Long ones. Torches!'],[SPH,'Hoo. A spring night would be the time to carry those.']]);endTalk();return}
 if(walkNight()){if(await ask(SM,'It is a fine spring night. Light the torches?',['Light them!','Not yet'])){endTalk();return}return walkStart()}
 return narrate(h.n?'The bees are dozing. The candles are waiting for a spring night.':'The candles are rolled and ready. All they need is a spring night.')}
{const front=rvA(HIVEAT.x,HIVEAT.z,0,.9);spot({x:front.x,z:front.z,r:1.3,label:'Hive',on:()=>hiveG.visible&&!TW,act:()=>{lookHive().catch(e=>{console.error(e);endTalk()})}})}
/* the first time there is a spring night and candles to burn, Magnús says so */
let walkAsked=0;
perFrame.push(()=>{if(TW||mode!=='play'||!walkNight()||!S.intro||(S.q.torch.n)||walkAsked===S.day||!pl.gr)return;walkAsked=S.day;sfx.cheer();
 (async()=>{tgt=null;pl.vx=pl.vz=0;const no=await ask(SM,'Psst! It is dark, it is spring, and we have CANDLES. Torch walk?',['Yes! Light them','Not tonight']);
  if(no){await say([[SM,'All right. Look at the hive when you are ready.']]);endTalk();return}await walkStart()})().catch(e=>{console.error(e);endTalk();walkEnd();mode='play'})});

/* New Game+ journal (the order is part of the save code: only ever add to the end) */
FINDS.push(['stargazer','sight','Constellations','Four shapes, joined up with the Professor.',()=>S.q.stars&&S.q.stars.c===ALL_STARS],
 ['torchwalk','game','The torch walk','All round the island by candlelight.',()=>S.q.torch&&S.q.torch.n>0]);
