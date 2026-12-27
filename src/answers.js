/* ===== the world answers =====
   Small things to try that get something back: talk to the owl or the pigeons, call down the well or in the cave,
   knock on the great oak, and jump beside someone. Nothing is explained and nothing pays; finding out is the fun. */

/* the words float up as well, so an answer can be seen with the sound off */
/* a floating word as wide as what it says */
const speech=(txt,col)=>{const w=Math.ceil(txt.length*24+24),c=ctex(w,64,g=>{g.clearRect(0,0,w,64);g.font='40px "Lilita One",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=9;g.lineJoin='round';g.strokeStyle='#3a241a';g.strokeText(txt,w/2,34);g.fillStyle=col;g.fillText(txt,w/2,34)});c.wrapS=c.wrapT=T.ClampToEdgeWrapping;c.minFilter=T.LinearFilter;c.generateMipmaps=false;
const s=new T.Sprite(new T.SpriteMaterial({map:c,transparent:true,depthWrite:false,fog:false}));s.scale.set(w/64*.75,.75,1);return s};
/* a word said near the edge of the picture slides in far enough to be read; one said well out of sight stays there */
const sayV=new T.Vector3();
function keepOnScreen(s){const v=sayV.copy(s.position).applyMatrix4(cam.matrixWorldInverse);if(v.z>-1)return;
 const half=-v.z*Math.tan(cam.fov*Math.PI/360)/cam.zoom*cam.aspect,w=s.scale.x/2,fit=Math.max(0,half*.96-w);
 if(Math.abs(v.x)<=fit||Math.abs(v.x)>half+w)return;v.x=clamp(v.x,-fit,fit);s.position.copy(v.applyMatrix4(cam.matrixWorld))}
const sayPool=new Map();const saying=[];
function sayAt(text,x,y,z,col='#fff6d0',d=0){after(d,()=>{let list=sayPool.get(text+col);if(!list)sayPool.set(text+col,list=[]);let s=list.find(s=>!s.visible);
if(!s){s=speech(text,col);s.material.depthTest=false;s.renderOrder=6;list.push(s);scene.add(s)}
s.position.set(x,y,z);s.visible=true;s.material.opacity=1;saying.push({s,t:1.3,x,y,z,up:0})})}
perFrame.push(dt=>{for(let i=saying.length;i--;){const w=saying[i];w.t-=dt;w.up+=dt*.55;w.s.position.set(w.x,w.y+w.up,w.z);keepOnScreen(w.s);w.s.material.opacity=clamp(w.t*2.5,0,1);if(w.t<=0){w.s.visible=false;saying.splice(i,1)}}});

/* a little jump laid on top of wherever a creature already is this frame */
const hops=[];
function hopUp(o,d=0,h=.45,dur=.45){after(d,()=>{if(!hops.some(p=>p.o===o))hops.push({o,h,dur,t:0})})}
perFrame.push(dt=>{if(inCut){hops.length=0;return}for(let i=hops.length;i--;){const p=hops[i];p.t+=dt;if(p.t>=p.dur){hops.splice(i,1);continue}p.o.position.y+=Math.sin(p.t/p.dur*Math.PI)*p.h}});

/* asking the same thing again and again, without a long gap, is worth something extra */
const asked={};
function again(key){const a=asked[key]||(asked[key]={n:0,at:-99});a.n=now-a.at<8?a.n+1:1;a.at=now;return a.n}
/* he stops, speaks up, and is not asked again until the answer has had time to arrive */
let answerAt=0;
function callOut(tx,tz){tgt=null;pl.vx=pl.vz=0;pl.ang=Math.atan2(tx-pl.x,tz-pl.z);HERO.talk=.6}
const quiet=()=>now>=answerAt;

/* --- the owl, at night --- */
let owlTurn=0,owlSpin=0;
{const tree=TREES[TREES.length-4];
spot({x:tree.x,z:tree.z,r:4.2,label:'Hoot',on:()=>area==='top'&&!S.ng&&OWL.visible&&!owlMode&&quiet(),act:()=>{const n=again('owl'),o=OWL.position;answerAt=now+1.6;callOut(o.x,o.z);hootT=Math.max(hootT,9);
tweet(0,540,480,.22,.09,'triangle');tweet(.3,600,470,.32,.09,'triangle');sayAt('Hoo-hoo?',pl.x,pl.y+2.9,pl.z);
owlTurn=3;after(1,()=>{if(!OWL.visible)return;sfx.hoot();sayAt(n>=3?'HOO-HOO-HOOOO!':'Hoo! Hoo!',o.x,o.y+1.9,o.z,'#e8c8ff');for(let i=0;i<3;i++)puffNote(o.x,o.y+1.4+i*.25,o.z);
if(n>=3){owlSpin=1;after(.75,sfx.hoot);burst(o.x,o.y+1,o.z,[0xb89870,0xf0e4c8],14,{k:'petal',spd:1.2,up:1,life:2});asked.owl.n=0}})}})}
perFrame.push(dt=>{if(!OWL.visible){owlTurn=owlSpin=0;return}
if(owlTurn>0){owlTurn-=dt;OWL.rotation.y=Math.atan2(pl.x-OWL.position.x,pl.z-OWL.position.z)}
if(owlSpin>0){owlSpin=Math.max(0,owlSpin-dt*.8);OWL.rotation.y+=owlSpin*Math.PI*2}});

/* --- the wood pigeons, while they are sober enough to fly off: coo from a polite distance --- */
let cooing=null;
const cooBird=()=>{if(season!=='spring'&&season!=='summer')return null;let best=null,bd=7.5;for(const q of pigeonry.birds){if(q.st!=='walk'||!q.g.visible)continue;const d=Math.hypot(pl.x-q.x,pl.z-q.z);if(d<3.4)return null;if(d<bd){bd=d;best=q}}return best};
const cooSpot=spot({x:0,z:0,r:7.5,label:'Coo',on:()=>area==='top'&&quiet()&&!!cooBird(),act:()=>{const q=cooBird();if(!q)return;const n=again('coo');answerAt=now+2.4;callOut(q.x,q.z);
tweet(0,400,460,.18,.1);tweet(.22,480,430,.34,.1);sayAt('Coo?',pl.x,pl.y+2.9,pl.z);
after(1,()=>{const all=pigeonry.birds.filter(b=>b.st==='walk'&&b.g.visible&&Math.hypot(b.x-q.x,b.z-q.z)<6);if(!all.length)return;cooing={list:all,t:2.2};pigeonry.coo(.18,false);
(n>=3?all:all.slice(0,1)).forEach((b,i)=>sayAt('Hoo HOOO hoo',b.x,groundAt(b.x,b.z,0)+1.4,b.z,'#cfe0ff',i*.3))})}});
/* it is offered from arm's length and no nearer, so that anything close enough to touch comes first */
perFrame.push(dt=>{cooSpot.x=pl.x+6.5;cooSpot.z=pl.z;
if(cooing){cooing.t-=dt;cooing.list.forEach((b,i)=>{if(b.st!=='walk')return;b.to={x:b.x,z:b.z};b.t=1;b.ang=Math.atan2(pl.x-b.x,pl.z-b.z);b.g.rotation.y=b.ang;b.g.position.y+=Math.abs(Math.sin(now*9+i))*.16});if(cooing.t<=0)cooing=null}});

/* --- the well: call down it, from under the table --- */
{const q=WELLAT;
spot({x:q.x,z:q.z,r:2.9,label:'Call',on:()=>area==='top'&&quiet(),act:()=>{const n=again('well');answerAt=now+3;callOut(q.x,q.z);
tweet(0,330,500,.3,.1,'triangle');sayAt('Hello?',pl.x,pl.y+2.9,pl.z);
if(n>=3){/* someone down there has had enough */asked.well.n=0;after(1.3,()=>{tweet(0,150,110,.35,.12,'sawtooth');sayAt('SHHH!',q.x,2.2,q.z,'#ffb0a0');burst(q.x,1.1,q.z,0x9ad8ff,22,{spd:1.6,up:4,life:1})});return}
['Hello?','...ello?','...lo?'].forEach((t,i)=>{tweet(1+i*.55,300,450,.26,.055/(i+1));sayAt(t,q.x,2.7+i*.35,q.z,'#bfe6ff',1+i*.55)})}})}

/* --- the great oak: knock, and see what comes down --- */
const knock=(d,v=.3)=>{for(const k of[0,.22])after(d+k,()=>{if(AC)nz(AC.currentTime,.09,v,'lowpass',420,1.4,sfxBus)})};
const acorn=new T.Group();{prop(acorn,Sph(.15,12,10),L(0xc08a48),0,0,0).scale.y=1.25;prop(acorn,new T.SphereGeometry(.17,12,8,0,Math.PI*2,0,Math.PI*.5),L(0x6e4a2e),0,.05,0);prop(acorn,new T.CylinderGeometry(.02,.02,.1,5),L(0x6e4a2e),0,.25,0);acorn.visible=false;shad(acorn);scene.add(acorn)}
let fall=null;
spot({x:OAK.x,z:OAK.z,r:2.3,label:'Knock',on:()=>area==='top'&&quiet()&&!fall,act:()=>{const n=again('oak');answerAt=now+2.6;callOut(OAK.x,OAK.z);HERO.talk=0;knock(0);sayAt('knock knock',pl.x,pl.y+2.9,pl.z);
after(1,()=>{const x=pl.x,z=pl.z,top=pl.y+2.3;
if(season==='winter'){burst(x,6,z,0xffffff,70,{k:'petal',spd:.8,up:-1,life:1.8,spread:.9,g:6});after(.55,()=>{sfx.hmph();burst(x,top,z,0xffffff,30,{k:'dirt',spd:2,up:2,life:.6});sayAt('FLUMP',x,top+.6,z,'#dff0ff')});return}
burst(x,5.5,z,season==='autumn'?[0xd8642e,0xe39a2f]:0x7ea957,22,{k:'petal',spd:1,up:-.5,life:2.4,spread:1.2});
if(n>=3){asked.oak.n=0;for(let i=0;i<5;i++)after(i*.12,()=>tweet(0,1500-i*60,900,.08,.07,'square'));sayAt('Chk-chk-chk!',OAK.x,4.4,OAK.z,'#ffd8a0');return}
fall={t:0,x,z,top,bounced:false};acorn.visible=true})}});
perFrame.push(dt=>{if(!fall)return;fall.t+=dt;const t=fall.t;
if(t<.55){acorn.position.set(fall.x,lerp(7,fall.top,(t/.55)**2),fall.z)}
else{if(!fall.bounced){fall.bounced=true;sfx.pop();HERO.hop=.3;sayAt('bonk',fall.x,fall.top+.5,fall.z,'#ffd8a0')}const k=(t-.55)/.7,a=rv(1,.5);acorn.position.set(fall.x+a.x*k*1.3,lerp(fall.top,.15,k*k)+Math.sin(Math.min(1,k)*Math.PI)*.8,fall.z+a.z*k*1.3)}
acorn.rotation.z=t*9;if(t>2||area!=='top'){fall=null;acorn.visible=false}});

/* --- the cave echoes, when there is nothing else to do down there --- */
function caveCall(){answerAt=now+3;tgt=null;pl.vx=pl.vz=0;HERO.talk=.6;const n=again('cave');
tweet(0,330,500,.3,.1,'triangle');sayAt('Hello?',pl.x,pl.y+2.9,pl.z);
const back=n>=3?['Hello?','Hello?','Goodbye?']:['Hello?','...ello?','...lo?'];if(n>=3)asked.cave.n=0;
back.forEach((t,i)=>{/* from somewhere further in, each on a different side */
const{x,z}=rvA(pl.x,pl.z,[-2.4,2.4,-.6][i],-2-i);tweet(1+i*.6,300,i>1&&n>=3?220:450,.3,.06/(i+1));sayAt(t,x,2.4+i*.3,z,'#c8b0ff',1+i*.6);after(1+i*.6,()=>{if(area==='cave')burst(x,1.6,z,[0xb8a0ff,0x9ad8ff],10,{spd:.8,up:1,life:1.2,g:0})})})}
{const before=hatAct;hatAct=()=>before()||(area==='cave'&&pl.gr&&quiet()?{k:'spot',sp:{label:'Call',act:caveCall}}:null)}

/* --- jump beside somebody, and they jump too --- */
let jumps=0,jumpAt=-99;
const beside=(x,z,r)=>Math.hypot(x-pl.x,z-pl.z)<r;
onLand.push(()=>{if(area!=='top'||mode!=='play')return;
let kids=0;NPCS().forEach((k,i)=>{if(k.st==='base'&&k.g.visible&&beside(k.x,k.z,3.6)){kids++;after(.25+i*.18,()=>{k.hop=.55;burst(k.x,2.3,k.z,0xfff0a0,4,{spd:.7,up:2,life:.6})})}});
if(kids){jumps=now-jumpAt<4?jumps+1:1;jumpAt=now;if(jumps===3)after(.8,()=>{if(mode==='play'){sfx.cheer();hint(pickOne(['Magnús: "Are we all jumping now? Is this a Club rule?"','Erika: "AGAIN! Again, Gus!"']),3.5)}})}
buns.forEach((b,i)=>{if(!b.lop&&b.st==='wander'&&beside(b.x,b.z,4.5)){hopUp(b.g,.2+i*.15,.9,.55);after(.2+i*.15,()=>burst(b.x,1.2,b.z,0xff9ab0,4,{spd:.6,up:2,life:.8}))}});
SQUIRRELS.forEach((s,i)=>{if(s.g.visible&&s.st!=='tree'&&beside(s.x,s.z,4))hopUp(s.g,.22+i*.12,.6)});
if(duck.st!=='eat'&&beside(duck.x,duck.z,5.5)){hopUp(duckG,.3,.7,.55);after(.3,()=>{quack(2,.15);burst(duck.x,.3,duck.z,season==='winter'?0xffffff:0x9ad8ff,14,{spd:1.6,up:3,life:.7})})}
if(S.q.cat&&catG.visible&&HERO!==ERI&&beside(cat.x,cat.z,3.5)){hopUp(catG,.3,.55);after(.3,miaow)}
if(S.q.fish&&beside(FP.x,FP.z,3.2)){hopUp(fishA,.25,.75,.7);after(.95,()=>{sfx.splash();burst(FP.x,1.25,FP.z,0x9ad8ff,12,{spd:1,up:2,life:.5,sz:.6})})}});

/* Erika wonders aloud now and then, which is as much of a clue as anyone gives */
{const before=greet;greet=()=>{const r=before();if(Math.random()<.2)r[1]=[SE,pickOne(['Gus, do owls ever talk back?','I said hello to the well. Guess what!','If I jump, will the duck jump?','Is anybody home inside the big oak?'])];return r}}
