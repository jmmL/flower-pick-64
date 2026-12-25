/* ===== a closer look: the flower bed and the jam jars, up close, to admire what you have gathered =====
   It opens on the whole collection. A (or a swipe) goes from flower to flower, a tap picks one out, and B
   goes back to walking. The day holds still while you look. */
let admiring=null;
const admireCard=document.createElement('div');admireCard.id='admire';admireCard.hidden=true;document.body.appendChild(admireCard);
/* `what`: title and note for the whole lot; items: {obj: what to frame, turn: what to turn slowly, name, note};
   from: the way the camera stands off them, along the ground */
function admire(what,at){tgt=null;holding=false;press=null;stickEl.hidden=true;pl.vx=pl.vz=0;mode='look';$('hint').hidden=true;
admiring={...what,i:-1,p:new T.Vector3(),l:new T.Vector3()};camOv={p:admiring.p,l:admiring.l,exact:true};
document.body.classList.add('looking');what.hide?.forEach(o=>o.visible=false);admireCard.hidden=false;admireShow(what.items.length===1?0:at??-1);sfx.open()}
function admireShow(i){const a=admiring;admireStill();a.i=i;const it=a.items[i];
a.turning=it&&it.turn?{o:it.turn,was:it.turn.rotation.y,t:0}:null;
admireCard.innerHTML='';const add=(tag,t)=>{const e=document.createElement(tag);e.textContent=t;admireCard.appendChild(e)};
add('b',it?it.name:a.title);add('span',it?it.note:a.note);if(a.items.length>1)add('small',it?`${i+1} of ${a.items.length}`:'Tap one to look closer');
admireAim()}
function admireStill(){const t=admiring&&admiring.turning;if(t)t.o.rotation.y=t.was}
function admireStep(d){const a=admiring,n=a.items.length;if(n<2)return;admireShow((a.i+1+d+n+1)%(n+1)-1);sfx.sel()}
function admireDone(){if(!admiring)return;admireStill();admiring.hide?.forEach(o=>o.visible=season==='winter');admiring=null;camOv=null;mode='play';document.body.classList.remove('looking');admireCard.hidden=true;
flowers.forEach(f=>{if(f.aside){f.g.visible=true;f.aside=false}});buns.forEach(b=>b.g.visible=true);sfx.close()}
/* stand far enough off that the thing fits, whichever way up the phone is. A long lens, so nothing bulges */
const ADMIRE_FOV=30,admireBox=new T.Box3(),admireOne=new T.Box3();
function admireAim(){const a=admiring,it=a.items[a.i],many=!it;admireStill();
admireBox.makeEmpty();(it?[it]:a.items).forEach(o=>{o.obj.updateWorldMatrix(true,true);admireBox.union(admireOne.setFromObject(o.obj))});
/* one bloom on its own: its head, and only as much stalk as sets it off */
if(it&&it.head){admireBox.setFromObject(it.head);admireBox.min.y-=Math.max(.25,(admireBox.max.y-admireBox.min.y)*.7)}
if(a.turning)a.turning.o.rotation.y=a.turning.was;
const c=admireBox.getCenter(a.l),s=admireBox.getSize(new T.Vector3()),f=a.from,across=Math.abs(s.x*f.z)+Math.abs(s.z*f.x),deep=Math.abs(s.x*f.x)+Math.abs(s.z*f.z),
up=many?a.high:a.low,tan=Math.tan(ADMIRE_FOV*Math.PI/360),tall=s.y*Math.cos(up)+deep*Math.sin(up),
d=clamp(Math.max(tall/2/tan/(portrait?.56:.76),across/2/tan/cam.aspect/.84),1.6,30)+deep/2;
a.p.set(c.x+f.x*Math.cos(up)*d,c.y+Math.sin(up)*d,c.z+f.z*Math.cos(up)*d)}
perFrame.push(dt=>{const on=mode==='look'&&!!admiring,want=on?ADMIRE_FOV:portrait?60:48;
if(cam.fov!==want){cam.fov+=(want-cam.fov)*Math.min(1,dt*3.5);if(Math.abs(cam.fov-want)<.05)cam.fov=want;cam.updateProjectionMatrix()}
if(!on){if(admiring){/* something else took over, such as a new game */admiring=null;document.body.classList.remove('looking');admireCard.hidden=true}return}
const a=admiring,it=a.items[a.i];
/* the one in front of you turns slowly from side to side, so you see all of it */
if(a.turning){a.turning.t+=dt;a.turning.o.rotation.y=a.turning.was+Math.sin(a.turning.t*.7)*.7}
if(SW!==a.w||SH!==a.h){a.w=SW;a.h=SH;admireAim()}
/* nobody stands in the way, and the cottage stays solid behind its jars */
[GUS,MAG,ERI].forEach(k=>{if(k.g.visible&&Math.hypot(k.g.position.x-a.l.x,k.g.position.z-a.l.z)<14){k.g.visible=false;if(k.shadow)k.shadow.visible=false}});
buns.forEach(b=>b.g.visible=Math.hypot(b.x-a.l.x,b.z-a.l.z)>6);
/* a little more light at night, to see the colours by (only brighter lamps: a new one would stall the phone) */
if(area==='top'){hemi.intensity*=1+(admiring.glow||.8)*nf;fill.intensity*=1+1.5*nf}
cotMs.forEach(m=>{m.opacity=1;m.transparent=false;m.depthWrite=true});
/* nor does another flower: close up, only the one you are looking at is left standing anywhere near */
const c=cam.position,dx=a.l.x-c.x,dz=a.l.z-c.z,len=Math.hypot(dx,dz)||1;
flowers.forEach(f=>{if(f.st==='held')return;let hide=false;
 if(!it||it.obj!==f.g){const x=f.x-c.x,z=f.z-c.z,u=(x*dx+z*dz)/len,v=Math.abs(x*dz-z*dx)/len;
  hide=it&&it.head?Math.hypot(f.x-a.l.x,f.z-a.l.z)<4||u<len&&v<2:!it&&!f.garden&&u<len&&v<3}
 if(hide){if(f.g.visible){f.g.visible=false;f.aside=true}}else if(f.aside){f.g.visible=true;f.aside=false}});
const s=typeof padRead==='function'?padRead():null,push=s&&Math.abs(s.x)>.6?Math.sign(s.x):0;if(push&&push!==a.push)admireStep(push);a.push=push});
/* swipe to go along, tap a flower to pick it out, tap anywhere else to see them all again */
{let from=null;const v=new T.Vector3();
cv.addEventListener('pointerdown',e=>{if(mode==='look'){e.preventDefault();from={x:e.clientX,y:e.clientY,id:e.pointerId}}});
cv.addEventListener('pointerup',e=>{const p=from;from=null;const a=admiring;if(!p||!a||mode!=='look'||e.pointerId!==p.id)return;
const x=e.clientX-p.x,y=e.clientY-p.y;if(Math.abs(x)>40&&Math.abs(x)>Math.abs(y)){admireStep(x<0?1:-1);return}
if(Math.hypot(x,y)>SLOP||a.items.length<2)return;
let best=-1,near_=70;a.items.forEach((it,i)=>{admireOne.setFromObject(it.obj).getCenter(v).project(cam);if(v.z>1)return;
 const d=Math.hypot((v.x+1)/2*SW-e.clientX,(1-v.y)/2*SH-e.clientY);if(d<near_){near_=d;best=i}});
if(best===a.i&&a.i>=0)return;if(best>=0||a.i>=0){admireShow(best);sfx.sel()}});}
addEventListener('keydown',e=>{if(mode!=='look')return;const k=e.key.toLowerCase();if(k==='arrowright'||k==='d')admireStep(1);else if(k==='arrowleft'||k==='a')admireStep(-1)});
{const a=act,b=actB,c=actS;act=()=>mode==='look'?admireStep(1):a();actB=()=>mode==='look'?admireDone():b();actS=()=>mode==='look'?admireDone():c()}
/* the flower bed: what is planted, row by row from the back */
function admireBed(plot){const o=rv(0,1),r=rv(1,0),list=S.garden.map(e=>({e,f:gardenSpots[e.i].f})).filter(x=>x.f),
along=(x,d)=>(x.f.x-GARDEN.x)*d.x+(x.f.z-GARDEN.z)*d.z;
list.sort((p,q)=>Math.round(along(p,o))-Math.round(along(q,o))||along(p,r)-along(q,r));
admire({title:'Your flower bed',note:`${list.length} of ${gardenSpots.length} spaces planted.`,from:o,high:.72,low:.36,
 items:list.map(({e,f})=>({obj:f.g,turn:f.g,head:f.hd,name:SPI[e.id].name,note:`${GR[e.g][0]} · ${e.cm} cm · planted on day ${e.day}`}))},
 plot==null?null:list.findIndex(x=>x.e.i===plot))}
/* from anywhere round the bed, or between its plants. Right on a plot, Tend and Plant come first */
spot({x:GARDEN.x,z:GARDEN.z,r:3.2,label:'Look',on:()=>area==='top'&&S.garden.length>0&&!gardenSpots.some(s=>Math.hypot(s.x-pl.x,s.z-pl.z)<.55),act:()=>admireBed()});
document.head.appendChild(document.createElement('style')).textContent=`
#admire{position:fixed;left:50%;top:max(12px,env(safe-area-inset-top));transform:translateX(-50%);width:max-content;max-width:min(440px,calc(100% - 24px));display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 18px;text-align:center;pointer-events:none;background:var(--l-paper);color:var(--l-ink);border:2px solid var(--l-ink);border-radius:18px;box-shadow:0 3px 0 var(--l-ink);font-family:var(--l-font)}
#admire b{font-size:21px;color:var(--l-heading)}
#admire span{font-weight:700;font-size:15px}
#admire small{font-size:13px;opacity:.7}
body.looking #hud .tl,body.looking #hud .tr,body.looking #bS,body.looking #banner{visibility:hidden}
/* sideways there is height to spare for nothing, so the card stands to one side */
@media(orientation:landscape) and (max-height:500px){#admire{left:max(12px,env(safe-area-inset-left));transform:none;max-width:25vw;padding:8px 12px}}`;
