/* ===== Magnús's bug study: one spring he sinks a pitfall trap (a plastic cup in the ground, with no lid, so bugs
   just wander in) among the rocks on The Hill. Whoever is playing checks it on three different mornings, names what fell in and lets
   it all go, then Magnús reads out his findings.
   S.q.bugs={s:1 trap set, 2 and 3 one and two hauls in, 4 all three in, 5 written up; d: day of the last visit;
   g:1 if the glow-worm has been seen} ===== */
{const study=()=>S.q.bugs||{},T_={x:HILL.x+1.05,z:HILL.z+.8};/* a gap between the rockery stones */
/* flush with the soil: just above the highest ground it covers, so the hill never shows through the bottom */
const TOP=Math.max(...[0,1,2,3,4,5,6,7].map(i=>groundAt(T_.x+Math.cos(i*.785)*.4,T_.z+Math.sin(i*.785)*.4,0)))+.004;
{const before=clearOf;clearOf=(x,z,pad)=>Math.hypot(x-T_.x,z-T_.z)>pad+1&&before(x,z,pad)}

/* --- the trap --- */
const trap=new T.Group(),cupG=new T.Group();trap.position.set(T_.x,TOP,T_.z);trap.visible=false;scene.add(trap);trap.add(cupG);
{/* a ring of dug earth, no wider than the gap */
prop(cupG,new T.CylinderGeometry(.46,.52,.3,24),L(0x7a5a3c,{map:sandT}),0,-.155,0);
/* a red party cup, white inside, with its lip just clear of the soil */
const red=Ph(0xe0402c,{shininess:90,specular:0xaaaaaa,side:T.DoubleSide});
prop(cupG,new T.CircleGeometry(.36,28).rotateX(-Math.PI/2),L(0xf2ece0),0,.006,0);
prop(cupG,new T.CylinderGeometry(.385,.37,.05,32,1,true),red,0,.022,0);
prop(cupG,new T.TorusGeometry(.39,.022,8,36).rotateX(Math.PI/2),red,0,.047,0);
/* a dead leaf to hide under */
const leaf=prop(cupG,Sph(.11,10,6),L(0xa87838),-.15,.02,-.14);leaf.scale.set(1.3,.12,.75);leaf.rotation.y=.7;
shad(cupG,true)}

/* --- what falls in. Every creature is built facing +z and about .2 long, so it shows on a phone --- */
const shine=c=>Ph(c,{shininess:110,specular:0xaaaaaa});
const rodGeo=new T.CylinderGeometry(1,1,1,5),ballGeo=Sph(1,12,9);/* every leg and body is one of these, stretched */
function mkBug(kind){const g=new T.Group(),dark=shine(0x1c1620);
const blob=(m,r,x,y,z,sx=1,sy=1,sz=1)=>{const o=prop(g,ballGeo,m,x,y,z);o.scale.set(r*sx,r*sy,r*sz);return o};
const stick=(m,x0,y0,z0,x1,y1,z1,r=.008)=>{const a=new T.Vector3(x0,y0,z0),b=new T.Vector3(x1,y1,z1),o=prop(g,rodGeo,m,0,0,0);o.scale.set(r,a.distanceTo(b),r);o.position.copy(a).add(b).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())};
const legs=(m,n,len,from,to,r)=>{for(const s of[-1,1])for(let i=0;i<n;i++){const z=lerp(from,to,n>1?i/(n-1):0),out=(i/(n-1||1)-.5)*len*.9;stick(m,s*.02,.04,z,s*len*.6,.06,z+out*.4,r);stick(m,s*len*.6,.06,z+out*.4,s*len,.006,z+out,r)}};
const feelers=(m,z,len=.07)=>{for(const s of[-1,1])stick(m,s*.02,.06,z,s*.07,.09,z+len,.005)};
if(kind==='beetle'||kind==='bloody'||kind==='chafer'){const m=shine({beetle:0x34206a,bloody:0x17131c,chafer:0x2fa050}[kind]),fat=kind==='beetle'?.85:1.15;
 blob(m,.085,0,.065,-.03,fat,.65,1.25);blob(m,.05,0,.06,.08,1.15,.7,.85);blob(dark,.033,0,.055,.135);stick(shine(kind==='chafer'?0xa8e090:0x9070e0),0,.121,-.11,0,.121,.035,.004);
 legs(dark,3,.14,.07,-.06);feelers(dark,.15);if(kind==='bloody')blob(shine(0xe02828),.024,0,.04,.172)}
else if(kind==='louse'){const m=L(0x8b8d9c),e=L(0x62646f);for(let i=0;i<6;i++){const k=1-Math.abs(i-2.5)*.14;blob(i%2?m:e,.058*k,0,.035,i*.033-.085,1.2,.75,.55)}legs(e,5,.09,.07,-.07,.006);feelers(e,.085,.04)}
else if(kind==='millipede'||kind==='centipede'){const c=kind==='centipede',m=shine(c?0xe07a28:0x2a2430),n=13;
 for(let i=0;i<n;i++){const z=.14-i*.024,x=Math.sin(i*.55)*.04;blob(m,c?.025:.028,x,.032,z,c?1.2:1,.8,1);for(const s of[-1,1])stick(c?m:dark,x,.028,z,x+s*(c?.07:.038),.004,z-(c?.02:0),c?.006:.004)}
 feelers(m,.15,c?.09:.04)}
else if(kind==='coach'){blob(dark,.042,0,.055,.02,1,.7,1.5);blob(dark,.036,0,.055,.1);for(let i=0;i<5;i++)blob(dark,.032-i*.003,0,.055+i*i*.008,-.04-i*.03+i*i*.003);legs(dark,3,.12,.07,-.02);
 for(const s of[-1,1])stick(dark,s*.015,.05,.125,s*.045,.05,.17,.009);feelers(dark,.12)}
else if(kind==='spider'){const m=L(0x7a5636),d=L(0x4a3220);blob(m,.06,0,.065,-.055,.95,.8,1.2);blob(d,.043,0,.06,.04);stick(L(0xe0c8a0),0,.114,-.11,0,.114,-.01,.006);
 legs(d,4,.16,.075,0,.009);for(const s of[-1,1])blob(shine(0x0c0808),.013,s*.018,.085,.072)}
else{/* glow-worm */const m=L(0x6a4c38);for(let i=0;i<6;i++)blob(m,.032,0,.035,.09-i*.033,1.1,.7,.8);legs(m,3,.07,.09,.04,.005);
 const lamp=B(0xd8ff70);blob(lamp,.04,0,.037,-.11,1.1,.75,1.1);const halo=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xc8ff60,transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending}));halo.position.set(0,.06,-.11);halo.scale.setScalar(.34);g.add(halo)}
g.scale.setScalar(1.15);return g}

/* one haul a visit: who is in the cup, the one to be named, the clue, three guesses (the first is right) and
   what the notebook says */
const HAULS=[
 {in:['beetle','louse','millipede','louse'],clue:'A long black walker with a purple shine all round the edges. It is in a great hurry.',names:['Violet ground beetle','Plum beetle','Very small car'],
  note:'Violet ground beetle! It hunts slugs at night. Also two woodlice and a millipede, who did not have a thousand legs. You counted.'},
 {in:['coach','spider','louse'],clue:'Thin and black. When your nose gets close, it curls its tail up over its back and opens its jaws.',names:["Devil's coach horse",'Pocket scorpion','Cross earwig'],
  note:"Devil's coach horse! All show: it only wants to look enormous. Also a wolf spider, who carries no web and chases dinner on foot."},
 {in:['bloody','chafer','centipede'],clue:'Round, slow and black. It has dribbled a bright red drop from its mouth, to tell you off.',names:['Bloody-nosed beetle','Jam beetle','Vampire beetle'],
  note:'Bloody-nosed beetle! The red is only for frightening birds. Also a shiny green rose chafer, and a centipede who left first.'}];

/* the creatures in the jar: each wanders in its own patch, and runs for it when let out */
let crowd=[],fleeing=-1,peeking=false;
const clear=()=>{crowd.forEach(c=>cupG.remove(c.g));crowd=[];fleeing=-1};
function fill(kinds){clear();crowd=kinds.map((k,i)=>{const g=mkBug(k),a=i/kinds.length*Math.PI*2+.6,r=kinds.length>1?.19:0;cupG.add(g);return{g,x:Math.sin(a)*r,z:Math.cos(a)*r,a,i,glow:k==='glow'}})}
function moveBugs(dt){if(fleeing>=0)fleeing+=dt;for(const c of crowd){const t=now*(.7+c.i*.13)+c.i*2;
 if(fleeing>=0){const d=Math.max(0,fleeing-c.i*.18)*.75;c.g.position.set(c.x+Math.sin(c.a)*d,.012-Math.max(0,d-.45)*.5,c.z+Math.cos(c.a)*d);c.g.rotation.y=c.a;c.g.visible=d<1}
 else{c.g.position.set(c.x+Math.sin(t)*.035,.012,c.z+Math.cos(t*1.3)*.035);c.g.rotation.y=c.a+2.2+Math.sin(t*.8)*.9}}}

/* --- looking in --- */
const V=(x,y,z)=>new T.Vector3(x,y,z),STAND={x:T_.x-.05,z:T_.z-.95};
const view={p:V(T_.x-2.1,TOP+2.5,T_.z+.1),l:V(T_.x-.8,TOP-.1,T_.z)};
function shut(){peeking=false;camOv=null;cat.scene=null;clear()}
async function look(){const b=S.q.bugs;tgt=null;pl.vx=pl.vz=0;
 if(b.d>=S.day){sfx.pop();return narrate(pickOne(['Nothing new in the cup yet. A good trap needs a night.','Just the leaf. Bugs do their walking after bedtime. Try again tomorrow.','Empty for now. Magnús says science is mostly waiting.']))}
 const h=HAULS[b.s-1],glow=isNight()&&!b.g;mode='busy';peeking=true;pl.x=STAND.x;pl.z=STAND.z;pl.y=groundAt(STAND.x,STAND.z,0);pl.ang=Math.atan2(T_.x-pl.x,T_.z-pl.z);
 fill(glow?[...h.in,'glow']:h.in);camOv=view;
 /* Erika's cat would sit in the cup, given half a chance */
 if(S.q.cat){const q=rvA(T_.x,T_.z,1.42,-1.68);cat.scene={x:q.x,z:q.z,ang:-.6}}sfx.dig();await wait(.9);sfx.magic();burst(T_.x,TOP+.2,T_.z,[0xfff6d0,0xc8f080],10,{spd:1,up:1.6,life:.7,sz:.7});await wait(.5);
 if(!peeking)return;
 const order=[0,1,2].sort(()=>Math.random()-.5),i=await ask('Field notebook',h.clue+' What will you write down?',order.map(k=>h.names[k]));
 sfx[order[i]?'hmph':'ok']();
 await say([['Field notebook',(order[i]?'Hmm. You check the picture in the book. ':'Spot on. ')+h.note]].concat(glow?[['','And something is shining under the leaf, small and green. A glow-worm! You would never have seen that by day.']]:[]));
 endTalk();mode='busy';if(glow)b.g=1;
 fleeing=0;sfx.pop();await wait(1.7);
 b.s++;b.d=S.day;save(true);shut();mode='play';
 if(b.s>=4){sfx.fanfare();banner('Study finished!','Take the notebook to Magnús')}else hint(`Everybody out and home safe. That is ${b.s-1} of 3 for the study.`,4)}

spot({x:T_.x,z:T_.z,r:1.1,label:'Look',on:()=>area==='top'&&trap.visible&&!peeking,act:look});
onSeason.push(()=>{if(peeking)shut()});
let glint=2;
perFrame.push(dt=>{const s=study().s;trap.visible=area==='top'&&(peeking||season==='spring'&&s>=1&&s<=3||trapShow);
 if(!trap.visible)return;if(crowd.length)moveBugs(dt);
 /* a glint when there is something new to see */
 if(!peeking&&mode==='play'&&s>=1&&s<=3&&study().d<S.day){glint-=dt;if(glint<=0){glint=rand(1.8,3);if(Math.hypot(pl.x-T_.x,pl.z-T_.z)<9)burst(T_.x,TOP+.45,T_.z,0xfff0a0,3,{spd:.4,up:1,life:.8,g:0,sz:.8})}}});

/* --- Magnús sets it up, and later reads out what was found --- */
let trapShow=false,lifted=[];
/* people in a story stand at sea level, and this one is half way up a hill: lift them on to the grass */
{const before=animActors;animActors=dt=>{if(inCut)lifted.forEach(A=>A.y=groundAt(A.x,A.z,0));before(dt)}}
async function bugStart(){const who=S.ng?'Erika':'Gus',back={x:pl.x,z:pl.z,y:pl.y,ang:pl.ang};
 const cast=[[MAG,1.3,-1.68,-.7],[ERI,-.57,.9,2.3],[GUS,-.95,.19,1.6]];
 lifted=cast.map(c=>c[0]).filter(A=>A!==HERO);
 await storyStart(T_.x,T_.z,[.2,TOP+3.4,5.4],[0,TOP+.3,0],cast,CYAW,[-1.23,1.25]);
 trapShow=true;sfx.dig();burst(T_.x,TOP+.2,T_.z,[0x8a6a48,0x6a5038],20,{spd:1.5,up:2.5,life:.7});
 await say([[SM,'I am doing a STUDY. On bugs. This is a pitfall trap.'],[SE,'That is a cup from a party.'],[SM,'It WAS. Now it is sunk up to its neck. No lid. Bugs wander along, and plop.'],
  [SE,'Does it hurt them?'],[SM,'No. There is a leaf to hide under. We look every day, and we let them go.'],
  [SM,`I need three good mornings of bugs. ${who}, you are my field assistant. You have the knees for it.`]]);
 S.q.bugs={s:1,d:S.day};save(true);banner('A Bug Study!',"Magnús's field assistant");await wait(1);
 endTalk();heroCut=false;await fadeOut();Object.assign(pl,back);HERO.x=back.x;HERO.z=back.z;HERO.y=back.y;HERO.ang=back.ang;trapShow=false;await cutEnd();lifted=[];
 hint('The trap is in the rockery on The Hill. Give it a night.',5)}
async function bugReport(){const b=S.q.bugs,who=S.ng?'Erika':'Gus';
 await say([[SM,'The notebook! Give it here. Ahem.'],[SM,'“A Study Of Bugs In The Rockery, by Professor Magnús.” '],[SE,'You are not a professor.'],
  [SM,'“Finding one. Most bugs are going somewhere. Finding two. Nobody knows where.”'],[SM,'“Finding three. Woodlice come to everything.”']]
  .concat(b.g?[[SM,'“Finding four. THERE IS A GLOW-WORM.” I have underlined it five times.']]:[])
  .concat([[SM,`“With thanks to ${who}, who did the kneeling.” Here. This is your half of the research money.`]]));
 b.s=5;const coins=b.g?40:25;S.coins+=coins;updHud();save(true);sfx.fanfare();confetti(pl.x,pl.y+2.4,pl.z,45);banner('Science!',`Bug study complete: ${coins} coins`);endTalk()}
/* one moment to a chat, after the others have had their turns */
{const before=storyNext;storyNext=()=>{const n=before();if(n||!S.intro)return n;const s=study().s;
 if(s===4)return bugReport;return!s&&season==='spring'&&S.day>=2&&found()>=3&&S.wx!=='rain'&&!isNight()?bugStart:null}}

/* kept with the club badges once written up */
{const before=renderClub;renderClub=(grid,det)=>{before(grid,det);const list=grid.querySelector('.badges');if(study().s!==5||!list)return;const d=document.createElement('div');d.className='bd';const i=document.createElement('i');i.style.background='#6a48b0';d.append(i,'Bug study');list.appendChild(d)}}

/* New Game+ journal (the order is part of the save code: only ever add to the end), and its picture */
FINDS.push(['bugs','game','Bug study','Counted, named and let go.',()=>study().s===5]);
var FIND_BUG=mkBug;
ART.bugs=[()=>{const g=new T.Group(),h=new T.Group(),m=mkBug('beetle');m.scale.setScalar(4);m.position.y=-.2;h.add(m);h.rotation.y=-.6;g.add(h);g.rotation.x=.85;return g},1]}
