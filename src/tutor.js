/* ===== New Game+: Professor Hoot takes Erika on as his student =====
   After dark, at his tree: night school, three exams (a carnation each) and graduation.
   S.q.tutor: met, lessons {perfect,guests}, exam (how many passed), grad, quill (the feather quest: 1 asked, 2 done).
   S.q.feathers: robin, pigeon, duck, owl. */
const CARNATION=['carnwhite','carnpink','carnred'];/* species ids; a paper is offered only once its carnation exists */
{const tutoring=()=>!!S.ng,st=()=>S.q.tutor||(S.q.tutor={lessons:{},exam:0});
const tree=TREES[TREES.length-4];
const tell=async lines=>{sfx.hoot();await say(lines.map(l=>[SPH,l]))};

/* --- the lessons. Clear about what to look for; the garden's recipes stay his little riddles --- */
const LESSONS={
perfect:{name:'Lesson: Perfect flowers',lines:['Tonight: perfection. How to know it, wait for it and keep it.',
 'To know it: a Perfect flower sparkles gold. Gold AND new to your journal, and it sparkles orange.',
 'To wait for it: a bud is only ever a bud. Let it open fully, and watch for the gold.',
 'Not every flower has it in her. About one common flower in eight, and one rare one in four. If yours stays dull once open, pick it, and let another come up.',
 'To keep it: plant it in the garden. What goes into the bed Perfect stays Perfect. Hoo.',
 /* these two come with the carnations' release */
 ...(SPI[CARNATION[0]]?['To foresee it: a bud with a Perfect flower in it gives small, slow glints of gold. Wait for that one.',
  'To cultivate it: water a flower in your garden on three different days, and it will make itself Perfect.']:[])]},
guests:{name:'Lesson: garden visitors',lines:['Tonight: company. A garden is an invitation, and what you plant decides who accepts.',
 'Those who flutter like a mixture. Those who buzz are fond of gold, and one gold flower is not enough for them.',
 'Some like wet feet. Some like seeds. Some only keep my hours.',
 'The sign by the garden will ask you about anyone you have yet to meet. Answer it with a trowel.']}};

/* --- the exams: white for the first paper, pink for the middle one, red for the last --- */
const WHERE=['White. There is a garden with a wall about it. What might wake there when the moon is perfectly round?',
 'Pink. Somewhere it is always night, and nobody need wait for dark.',
 'Red. Do any flowers grow where a student must hold her breath?'];
const PAPERS=[
 [['Which flower does an Opal Butterfly rest upon?','Cornflower','Buttercup','Foxglove'],['Which little white flower do robins love?','Snowdrop','Ox-eye Daisy','Christmas Rose']],
 [['Where does a Truffle Lily come from?','Sparkling soil','The top of a tree','The sea'],['Which flower is called the stone-breaker?','Cliff Saxifrage','Sea Thrift','Hilltop Edelweiss']],
 [['What gave the robin back his voice?','A Marsh Mallow','A blackberry','A spoonful of crumble'],['What might you find where a star has landed?','A Stardrop','A Moonbell','A Fairy Pansy']]];
const shuffled=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
/* one question from her own journal: where did she find one of these? */
function fromJournal(){const got=SP.filter(s=>S.journal[s.id]&&!s.common&&!CARNATION.includes(s.id));if(!got.length)return null;const s=pickOne(got);
 const others=shuffled([...new Set(SP.map(x=>x.where).filter(w=>w!==s.where))]).slice(0,2);return[`Your own journal, now. Where does the ${s.name} grow?`,s.where,...others]}
async function sit_(k){const paper=[...PAPERS[k]],own=fromJournal();if(own)paper.push(own);
 await tell([['The first paper.','The middle paper.','The final paper.'][k]+' Eyes on your own acorns.']);
 for(const[q,right,...wrong]of paper){const opts=shuffled([right,...wrong]),i=await ask(SPH,q,opts);
  if(opts[i]!==right){await tell(['Hoo. Not quite. Have a think, and sit it again whenever you like.']);return false}
  sfx.ok()}
 st().exam=k+1;save(true);sfx.fanfare();confetti(pl.x,pl.y+2,pl.z,40);banner('Passed!',['First paper','Middle paper','Final paper'][k]);
 await tell([['Hoo! A pass. Wear that white with pride.','Hoo-hoo! A pass. You are pinker than the flower.','Hoo... HOO! Full marks. I have something in my eye.'][k]]);return true}

/* --- the quill: a one-time quest. Three birds drop a feather for somebody polite; the fourth is his own --- */
const FEATHERS={robin:{col:0xd8583a,hint:'Somebody in a red waistcoat lives over the water. Have you said hello?'},
 pigeon:{col:0x8a94a8,hint:'The wood pigeons like to be noticed. Can you answer one back, I wonder?'},
 duck:{col:0xf4f2ec,hint:'There is one on the pond with very firm opinions. She likes to be greeted.'}};
const have=k=>!!(S.q.feathers&&S.q.feathers[k]),wanted=k=>tutoring()&&!!S.q.tutor&&S.q.tutor.quill===1&&!have(k);
const down={};
for(const[k,f]of Object.entries(FEATHERS)){const g=new T.Group(),m=L(f.col,{emissive:f.col,emissiveIntensity:.25});
 prop(g,Sph(.2,12,8),m,0,0,0).scale.set(.45,.12,1.5);prop(g,new T.CylinderGeometry(.012,.012,.78,5),L(0x5a3c2c),0,.02,.08).rotation.x=Math.PI/2;g.visible=false;scene.add(g);
 const sp=spot({x:0,z:0,r:1.3,label:'Pick up',on:()=>wanted(k)&&area==='top'&&down[k].g.visible,act:()=>{(S.q.feathers||(S.q.feathers={}))[k]=1;g.visible=false;sfx.magic();burst(sp.x,.8,sp.z,[f.col,0xfff6d0],18,{spd:1.6,up:3});save(true);hint(`A ${k==='pigeon'?'pigeon':k} feather!`,3)}});
 down[k]={g,sp,fall:0}}
/* it drifts down from the bird and lands just beyond her, on the far side from it, so it is never in the water */
function drop(k,x,y,z){const d=down[k];if(!wanted(k)||d.g.visible)return;const dx=pl.x-x,dz=pl.z-z,l=Math.hypot(dx,dz)||1,q={x:pl.x+dx/l*.9,z:pl.z+dz/l*.9};Object.assign(d,{from:[x,y,z],fall:1.6});d.sp.x=q.x;d.sp.z=q.z;d.g.visible=true;d.g.position.set(x,y,z)}
perFrame.push(dt=>{for(const k in down){const d=down[k];if(!d.g.visible)continue;if(!wanted(k)){d.g.visible=false;continue}
 d.fall=Math.max(0,d.fall-dt);const u=d.fall/1.6,[x,y,z]=d.from,gy=groundAt(d.sp.x,d.sp.z,99)+.35;
 d.g.position.set(lerp(d.sp.x,x,u)+Math.sin(now*4)*.5*u,lerp(gy,y,u)+(u?0:Math.sin(now*2.5)*.08),lerp(d.sp.z,z,u));d.g.rotation.set(Math.sin(now*4)*.6*u,now*(u?3:.8),0);
 if(!u&&Math.random()<dt*3)burst(d.sp.x+rand(-.3,.3),gy+.2,d.sp.z+rand(-.3,.3),0xfff6d0,1,{k:'shine',spd:.2,up:.8,life:.8,sz:.6})}});
/* saying hello is what does it */
const after_=(sp,f)=>{const act=sp.act;sp.act=(...a)=>{f();return act(...a)}};
after_(duckSpot,()=>drop('duck',duck.x,1,duck.z));
{const sp=SPOTS.find(s=>s.label==='Robin');after_(sp,()=>drop('robin',sp.x-1,2.8,sp.z+.3))}
after_(SPOTS.find(s=>s.label==='Look'&&s.x===-21&&s.z===15),()=>drop('pigeon',-21,2.2,15));
perFrame.push(()=>{if(cooing&&wanted('pigeon')){const b=cooing.list[0];drop('pigeon',b.x,groundAt(b.x,b.z,0)+1.6,b.z)}});

async function quill(){const s=st();
 if(!s.quill){s.quill=1;save();await tell(['As it happens, yes. I am writing your report, and my quill has given out.','A good report wants good company. One feather from the robin, one from a wood pigeon, one from the duck.','No plucking. They drop them for the polite.']);return}
 const left=Object.keys(FEATHERS).filter(k=>!have(k));
 if(left.length){await tell(left.map(k=>FEATHERS[k].hint));return}
 await tell(['Three! And none of them plucked, I trust.','Yet a scholar\u2019s report wants a fourth.','Here. One of mine. I have been saving it since my own graduation.']);
 S.q.feathers.owl=1;s.quill=2;S.coins+=100;updHud();save(true);sfx.fanfare();confetti(pl.x,pl.y+2,pl.z,40);banner('A full set!','Four feathers, and 100 coins')}

/* --- mortarboards: one for Erika, and one for Gus, who insists he earned it too --- */
const mortarboard=()=>{const h=new T.Group(),black=L(0x2a2430),gold=L(0xf2c25c);
 prop(h,new T.CylinderGeometry(.19,.23,.11,18),black,0,0,0);prop(h,new T.BoxGeometry(.52,.045,.52),black,0,.075,0).rotation.y=.785;
 prop(h,new T.CylinderGeometry(.012,.012,.22,5),gold,.27,-.03,.06);prop(h,Sph(.035,8,6),gold,.27,-.15,.06);h.visible=false;shad(h);return h};
const capE=mortarboard(),capG=mortarboard();capE.position.y=.45;ERI.hd.add(capE);capG.position.y=.56;GUS.head.add(capG);
perFrame.push(()=>{const on=tutoring()&&!!(S.q.tutor&&S.q.tutor.grad);capE.visible=on&&S.hat==='auto';capG.visible=on&&area!=='reef';
 if(capG.visible)Object.values(GUS.hats).forEach(o=>o.visible=false)});

async function graduation(){endTalk();const q=rvA(tree.x,tree.z,0,3.6),h=rvA(q.x,q.z,0,-.6);
 const stump=new T.Group();prop(stump,new T.CylinderGeometry(.42,.5,.6,12),trunkM,0,.3,0);stump.position.set(h.x,0,h.z);shad(stump);scene.add(stump);
 held=.7;/* sunset: dark enough for an owl, light enough to see the hats */
 await storyStart(q.x,q.z,[0,3.6,7.4],[0,1.35,0],[[ERI,-1.25,.35,.35],[GUS,1.3,.45,-.4]]);
 owlMode='fair';OWL.visible=true;OWL.position.set(h.x,.6,h.z);OWL.rotation.y=CYAW;
 await tell(['Friends. Trees. Gopher.','Three papers, three carnations, and not one answer copied from a squirrel.']);
 st().grad=1;save(true);sfx.fanfare();confetti(q.x,3.5,q.z,80);ERI.hop=1.5;banner('Graduation!','Erika, Scholar of the Night');await wait(1.6);
 await say([[SPH,'Erika: Grand Naturalist, and now my finest scholar. Hoo.'],[SG,'And Gus.'],[SPH,'You did not sit a single paper.'],[SG,'I sold the pencils.'],[SPH,'...Hoo. Very well. One each.']]);
 await storyEnd();owlMode='';scene.remove(stump)}

/* --- while he is talking it stays night, however long the lesson --- */
let held=null;
perFrame.push(()=>{if(held!=null)tday=held});
function lookAtHim(){const o=OWL.position,x=(o.x+pl.x)/2,z=(o.z+pl.z)/2,q=rvA(x,z,0,8.5);camOv={p:new T.Vector3(q.x,4.8,q.z),l:new T.Vector3(x,1.7,z)};pl.ang=Math.atan2(o.x-pl.x,o.z-pl.z)}

/* --- an evening with the Professor --- */
async function lesson(){sfx.hoot();openBox();held=tday;talkCam=false;lookAtHim();const s=st();
 if(!s.met){s.met=1;save();await tell(['Ah. A Grand Naturalist, out after bedtime.','You have found a great many things. Now would you like to understand them?',
  'Then you are my student. I teach after dark, under this tree. Hoo.'])}
 for(;;){const o=Object.entries(LESSONS).map(([k,l])=>[l.name,async()=>{await tell(l.lines);s.lessons[k]=1;save()}]);
  const k=s.exam;if(k<3&&SPI[CARNATION[k]])o.push([`Sit the ${['first','middle','final'][k]} exam`,async()=>{
   if(!S.journal[CARNATION[k]]){await tell(['A candidate sits wearing a carnation. You have none for this paper.',WHERE[k]]);return}
   if(await sit_(k)&&st().exam===3){await graduation();leave();return'exit'}}]);
  if(s.quill!==2)o.push([s.quill?'About those feathers':'Can I help you, Professor?',quill]);
  o.push(['Goodnight',null]);
  const i=await ask(SPH,'What shall it be?',o.map(x=>x[0]));
  if(!o[i][1]){await tell([pickOne(['Goodnight, student. Hoo.','Mind the roots on your way.','Sleep well. I shall not.'])]);break}
  if(await o[i][1]()==='exit')return}
 endTalk();leave()}
const leave=()=>{held=null;camOv=null};
spot({x:tree.x,z:tree.z,r:4.2,label:'Lesson',on:()=>tutoring()&&area==='top'&&OWL.visible&&!owlMode,act:()=>{lesson().catch(e=>{console.error(e);endTalk();owlMode='';leave()})}});

/* the first night, he calls her over */
let called=0;
perFrame.push(()=>{if(!tutoring()||mode!=='play'||area!=='top'||!isNight()||(S.q.tutor&&S.q.tutor.met)||called===S.day)return;
 called=S.day;sfx.bigHoot();hint('Professor Hoot is calling for you, from his tree.',6)})}
