/* ===== New Game+: a fresh journal played as Erika, with Gus behind the stall =====
   It is a second save kept beside the first game (game1.js). S.ng=1 marks it. Nearly everything it changes is
   here: who says what, what Gus sells and buys, hats on Erika, and the wider journal (finds). */

/* Gus stands beside his stall, on the garden side where the awning does not hide him, and the player in front of him */
const stallAt=(x,z)=>{const a=CYAW+.35;return{x:STALL.x+x*Math.cos(a)+z*Math.sin(a),z:STALL.z-x*Math.sin(a)+z*Math.cos(a)}};
const STALLSPOT=stallAt(1.95,.35),STALLFRONT=stallAt(2.1,1.8);

/* a new one: nothing found yet, but the hats come along, and Gus's stall is open from the first day */
function freshPlus(){const a=readSave('')||{},s=fresh();s.ng=1;s.erika=true;s.hats=[...(a.hats||[])];s.hat=a.hat||'auto';s.q={stall:1};s.seen={shop:1,disc:1};s.earned=0;return s}
function startPlus(){const go=()=>{setSlot('plus');if(load())begin(false);else begin(true)};
askSure('Start New Game+?','You play as Erika, and Gus runs the stall. Your journal starts empty. Your hats come too. Your first game is kept, and you can switch back at any time.','Not yet','Start',go)}

/* --- lines from the scenes both games share, put right for New Game+: [who,what] --- */
const NGL={
 "Erika says she's never taking the crown off. Not even in the bath.":[SM,'Gus says he is not taking the crown off. Not even in the bath.'],
 "WE WON! Gus! Half this ribbon is yours!":[SM,'WE WON! Erika! Half this ribbon is yours!'],
 "I'll take my half in coins.":['Erika',"I'll take the top half."],
 "...You can't haggle over a RIBBON.":[SM,"...You can't cut a RIBBON in half."],
 "Thirty coins.":['Erika','Thirty coins, then.'],
 "Gus has had SO many coins off us. I did a sum.":[SE,'How much have you saved up? I did a sum.'],
 "No touching. You have soil on your paws.":[SM,'No touching. You have jam on your fingers.'],
 "I helped! I held the jar!":[SG,'I held the jar. No charge.'],
 "Partner.":['Erika','Partner.'],
 "Gus. Gus! Close your eyes. No peeking.":[SM,'Erika. Erika! Close your eyes. No peeking.'],
 "He needs a name. You choose, Gus.":[SM,'He needs a name. You choose, Erika.'],
 "Can I keep her? I am keeping her. Gus, what is her name?":[SE,'Can I keep her? I am keeping her. What shall her name be?'],
 "No charge. This once.":[SG,'I did not bring anything. I am only here for the crumbs.'],
 "Write that down, Erika. Gus gave something away.":[SM,'Write that down. Erika shared.'],
 "Mum is never going to believe this.":[SM,'Mum is never going to believe this.'],
 "Blackberries! One, two, three... Gus, you can have the squashed one.":[SM,'Blackberries! One, two, three... Gus, you can have the squashed one.']};
/* and the words on the screen, which all speak to Erika */
const NGS={
 'Gus! You have got an APPLE. Picnic at the well? Please please please?':'Erika! You have got an APPLE. Picnic at the well? Please?',
 'Gus! Your paws are all purple. Blackberries! Picnic at the well?':'Erika! Your fingers are all purple. Blackberries! Picnic at the well?',
 'Erika: "Is that something to eat? Gus! Come and talk to us!"':'Magnús: "Is that something to eat? Erika! Come here!"',
 'Erika: "AGAIN! Again, Gus!"':'Magnús: "AGAIN? Have you got springs in your wellies?"',
 'Was that a tail? Gophers can hold their breath, but not with their eyes open.':'Was that a tail? You are very good at holding your breath, but not with your eyes open.',
 "Erika isn't a gopher... but she's very small. Where to?":'You are not a gopher... but you are very small. Where to?',
 'Your paws are full of clover!':'Your hands are full of clover!',
 'The duck peers hopefully at your empty paws. Quack?':'The duck peers hopefully at your empty hands. Quack?',
 'These berries have been in the cold for weeks. One sniff and your whiskers go fizzy.':'These berries have been in the cold for weeks. One sniff and your nose goes fizzy.',
 '"Hoo HOOO hoo," says a pigeon, to a snowball. It thinks you are two gophers.':'"Hoo HOOO hoo," says a pigeon, to a snowball. It thinks you are two little girls.'};
/* the few things elsewhere that are worded for a gopher */
{const lav=SPI.lavender,paws=lav.desc,truffle=TASTE.truffle[1];
Object.defineProperty(lav,'desc',{get:()=>S.ng?paws.replace('your paws','your fingers'):paws});
Object.defineProperty(TASTE.truffle,1,{get:()=>S.ng?'Muddy, nutty, lovely. Somebody has been digging.':truffle})}
const ngLine=(w,t)=>{if(!S.ng)return[w,t];if(NGL[t])return NGL[t];if(NGS[t])return[w,NGS[t]];
 return[w,t.replace('Collected by Magnús, and his assistant, Gus.','Collected by Magnús, and his sister, Erika.')]};
{const before=showLine;showLine=(w,t,o)=>{const[a,b]=ngLine(w,t);before(a,b,o)}}
{const before=hint;hint=(t,d)=>before(S.ng&&NGS[t]||t,d)}

/* --- Magnús at the blanket: the Club, the crown, the fair --- */
const ngBye=async()=>{await say(pickOne([[[SE,'I am off to find things.'],[SM,'Stay where Mum can see you.']],[[SE,'Bye! Do not look in my journal.'],[SM,'I made your journal.']],[[SE,'Back later. Guard the biscuits.'],[SM,'Guard them from who? You are leaving.']]]));endTalk()};
/* what the two of them say over the blanket */
const CHAT=[[[SM,'How is the journal going?'],[SE,'Better than yours.']],[[SM,'Found anything good? Show me.'],[SE,'You can look. No touching. You have jam on you.']],
 [[SM,'Has Gus got all your pocket money yet?'],[SE,'Some of it. I am getting it back.']],[[SM,'I am guarding the blanket. It is important work.'],[SE,'When I was little I thought that was a real job.'],[SM,'When you were little. Last week.']],
 [[SM,'You walk a long way for someone with short legs.'],[SE,'I do it in lots of goes.']]];
async function ngIntro(){S.intro=true;save();await say([[SM,"Erika! You're up. I've made you a new journal. It's completely empty. I checked."],[SE,"I'm going to fill ALL of it."],
 [SM,"Not just flowers this time. Anything good that happens goes in the back. Rainbows, games, hats. Secrets."],
 [SM,"Gus has the stall by the cottage now. He buys flowers, and he sells hats and hints. Count your change."],
 [SE,'He is VERY good at haggling.'],[SM,'So are you. You have been watching him for ages.']]);endTalk();hint('Walk to a flower and press A. Gus is at the stall by the cottage.',6)}
async function ngRank(r){const k=RANKS[r];await say([[SM,'Erika! Stand still. This is official Club business.'],[SE,'Ahem!']]);
 S.rank=r;applyLook();save(true);sfx.fanfare();burst(pl.x,pl.y+1.2,pl.z+.5,[k.c,0xfff6d0,0xffffff],34,{spd:2.5,up:4});banner(k.n+'!',"Young Naturalist's Club");
 await say([[],[[SM,'Eight species! That makes you a SENIOR Naturalist.'],[SE,"Is the badge silver? It's silver!"]],
  [[SM,'Sixteen species. Erika... you are a MASTER Naturalist.'],[SE,"That's the best one!"],[SM,"There's one more. You know which."]],
  [[SM,'Twenty-seven species. GRAND Naturalist. My own little sister.'],[SE,'Are you crying?'],[SM,'It is pollen.']]][r]);
 if(r===3){endTalk();await rollCredits();return'exit'}}
async function ngCrown(){const need=CROWN[season],miss=need.filter(id=>!S.satchel.some(x=>x.id===id));
 if(miss.length){await say([[SM,`You still need a ${miss.map(id=>SPI[id].name).join(' and a ')}.`],[SM,'Bring them in your satchel. Any size is fine.']]);return}
 need.forEach(id=>S.satchel.splice(S.satchel.findIndex(x=>x.id===id),1));
 await say([[SE,'I found them ALL!'],[SM,'Lovely. Sit still, then, and I will tie it on you.'],[SE,"It's not for me. Every May Day needs a May Queen."],[SE,'GUS!']]);
 S.q.crownDone=1;applyLook();save(true);sfx.magic();burst(GUS.x,2.4,GUS.z,[0xfff6d0,0xffc0d8,0xf2c25c],30,{spd:1.6,up:2.5});
 await say([[SG,'...I will need to charge for this.'],[SE,'You look SO pretty.'],[SG,'I do look very pretty. No charge. Do not tell anyone.'],[SE,"May Queen Gus! It's time for the MAYPOLE!"]]);await maypoleDance(true);return'exit'}
async function ngTalkKids(){if(storyDue())return storyMoment();
 if(!S.intro)return ngIntro();
 while(rankDue()>S.rank){if(await ngRank(S.rank+1)==='exit')return}
 if(!S.q.fairAsk&&found()>=3&&S.stats.sold>=1){S.q.fairAsk=1;save();await say([[SM,"Erika, it's the Junior Science Fair soon. Professor Hoot is judging."],[SM,"Last year I brought a rock. This year I want a PERFECT specimen. Three stars or rarer."],[SE,"I'll find it. You can hold the jar."]])}
 else if(!S.q.crownAsk&&found()>=5){S.q.crownAsk=1;save();const need=CROWN[season].map(id=>SPI[id].name);await say([[SE,'Magnús, I want to make a flower crown.'],[SM,`You'd need a ${need.slice(0,-1).join(', ')} and a ${need[need.length-1]}. Then I suppose there has to be a maypole.`],[SE,'And EVERYONE has to dance.']])}
 else if(!S.seen.perf){S.seen.perf=1;save();await say([[SM,"You're a Grand Naturalist already, so here is the grown-up part. Every flower has a PERFECT one."],[SM,"A bud that glints gold is going to be Perfect. Wait till it's wide open."],[SM,"Or plant one and water it on three different days. Perfect things like being looked after."],[SE,'Like me.'],[SM,'You get a gold star in your journal for each one.']])}
 else await say(pickOne(CHAT));
 for(;;){const o=[];
  if(S.q.crownAsk&&!S.q.crownDone)o.push(['Make the flower crown',ngCrown]);
  if(S.q.fairAsk&&!S.q.fairDone)o.push(['Give Magnús a perfect specimen',giveFair]);
  if(S.q.crownDone)o.push(['Maypole dance!',()=>maypoleDance(false)]);
  if(picnicFood())o.push(['Picnic at the well',picnic]);
  if(!o.length){endTalk();return}
  o.push(['See you later!',null]);const i=await ask(SM,'What shall we do?',o.map(x=>x[0]));
  if(!o[i][1])return ngBye();
  let res;try{res=await o[i][1]()}catch(e){console.error(e);endTalk();return}if(res==='exit')return}}
{const before=kidsTalk;kidsTalk=async()=>{if(!S.ng)return before();sfx.open();talkCam=true;openBox();return ngTalkKids()}}

/* --- Gus at his stall: he buys, and he sells hats, a mask and secrets --- */
async function ngHint(){const pool=SP.filter(s=>inSeason(s)&&!S.journal[s.id]&&(!s.sea||hasMask()));
 if(!pool.length){await say([[SG,'You have found everything this season has. I have nothing left to sell you. It is very upsetting.']]);return}
 if(S.coins<10){await say([[SG,'Hints are ten coins.'],[SE,'Five!'],[SG,'Ten. I see what you are doing.']]);return}
 const s=pool.sort((a,b)=>a.r-b.r)[S.hintN%pool.length];S.hintN++;S.coins-=10;sfx.coin();updHud();save();
 await say([[SG,'Ten coins. A pleasure. Lean in...'],[SG,s.id==='violet'?'Tiny purple things hide where the trees crowd out the sun. So I hear.':s.id==='pansy'?'I am told that fairies like dancers.':HINTS[s.id].replace('Grandma says','My grandmother said').replace('Grandpa says','My grandfather said')],[SE,pickOne(['I knew that. I nearly knew that.','Ten coins for THAT? ...Which way was it?','I will write it down. In my best letters.'])]])}
async function ngSell(){if(!S.satchel.length){await say([[SG,'Your satchel is empty, small human.']]);return}
 while(S.satchel.length){const i=await pickSale();if(i<0)return;await haggle(i)}}
async function ngHats(){for(;;){const o=[{t:'No hat',r:S.hat==='auto'?'Wearing':'Free'}].concat(HAT_LIST.map(x=>({t:x.n,r:S.hat===x.id?'Wearing':S.hats.includes(x.id)?'Owned':x.p+' coins',hat:x.id})));
  const mask=S.q.reefSeen&&!S.q.snork;if(mask)o.push({t:'Mask and snorkel',r:PRICE+' coins'});o.push('Done');
  const i=await ask(SG,'Hats. Every one a bargain, for me.',o);if(i===o.length-1)return;
  if(mask&&i===o.length-2){if(S.coins<PRICE){await say([[SG,`The mask is ${PRICE} coins. You are short. In two ways.`]]);continue}
   if(await ask(SG,`${PRICE} coins, and you can put your face in the sea.`,['Buy it','Not today']))continue;
   S.coins-=PRICE;S.q.snork=1;sfx.deal();updHud();save(true);await say([[SG,'Breathe through the tube. Not the other way round.']]);continue}
  if(i===0){S.hat='auto';applyLook();save();sfx.ok();continue}
  const x=HAT_LIST[i-1];if(x.id==='cap'){await capDress();continue}if(S.hats.includes(x.id)){S.hat=x.id;applyLook();save();await say([[SG,pickOne(['Very dashing.','It suits you. It suited me better.','No charge for looking in the mirror.'])]]);continue}
  if(S.coins<x.p){await say([[SG,`The ${x.n} is ${x.p} coins. Come back richer.`]]);continue}
  await say([[SG,`The ${x.n}. ${x.d}`]]);if(await ask(SG,`${x.p} coins. I don't haggle on my own stall.`,['Buy it','Not today']))continue;
  S.coins-=x.p;S.hats.push(x.id);S.hat=x.id;sfx.deal();applyLook();updHud();save(true);burst(pl.x,2.4,pl.z,[0xf2c25c,0xffffff],14);
  await say([[SG,pickOne(['Sold. I will miss it. Briefly.','Sold to the small human.','An excellent choice. The most expensive one I could have hoped for.'])]]);
  if(!S.seen.stand){S.seen.stand=1;save();await say([[SG,'Your spare ones go on the hatstand by the house. No rent. This week.']])}}}
async function ngStall(){sfx.open();openBox();
 await say([[SG,pickOne(['Ah, Erika. Open for business.','Erika! My favourite customer. My only customer.','Hello, small human. Buying or selling?'])]]);
 for(;;){const o=[['Sell to Gus',ngSell],["Gus's Hat Stall",ngHats],['Buy a hint (10 coins)',ngHint],['Bye!',null]];
  const i=await ask(SG,'What will it be?',o.map(x=>x[0]));
  if(!o[i][1]){await say([[SE,pickOne(['Bye, Gussy.','I will be back. With BETTER flowers.','Do not spend it all at once.'])],[SG,'Farewell. Come back richer. In flowers.']]);endTalk();return}
  try{await o[i][1]()}catch(e){console.error(e);endTalk();return}}}
spot({x:STALLFRONT.x,z:STALLFRONT.z,r:1.9,label:'Shop',on:()=>!!S.ng&&area==='top'&&!isNight()&&PART.st==='base',act:ngStall});

/* --- Gus haggles back, hard. A tap in the middle of the green is his only weakness: any other gets some of it
   talked down again, a miss costs money, and walking off once the price is fair gets the bluff called --- */
function ngOpen(s){const first=!S.seen.hard;S.seen.hard=1;showLine(SG,first?`A ${s.name}. ${H.offer} coins. I shall haggle back. Only dead centre gets past me.`:pickOne([`A ${s.name}. Slightly bent. ${H.offer} coins.`,`A ${s.name}. I have seen better on a compost heap. ${H.offer}.`,`A ${s.name}. Times are hard, small human. ${H.offer} coins.`,`A ${s.name}. Is that a nibble on that leaf? ${H.offer}.`]))}
function ngClaw(inc){const h=H,back=Math.floor(inc/2);if(!back)return;after(.8,()=>{if(H!==h||h.end)return;h.offer=Math.max(1,h.offer-back);GUS.talk=1;sfx.hmph();
 showLine(SG,pickOne(['Less the dent in that petal.','Less my handling fee.','Less a little for the soil.','Did I say that? I meant less.'])+` ${h.offer}.`);renderHag()})}
function ngMiss(){showLine(SG,pickOne(['No. And now it is wilting.','You blinked. The price went down.','Absolutely not. I am taking some back.','Gus raises one eyebrow and lowers one price.'])+` ${H.offer}.`)}
function ngBluff(){const h=H;showLine(SE,"Then I'll sell it to Magnús instead!");after(1,()=>{if(H!==h||h.end)return;h.offer=Math.max(1,h.offer-Math.round(h.V*.1));sfx.hmph();
 showLine(SG,`Magnús has no coins left. I have them. ${h.offer}.`);renderHag()});renderHag()}
/* how it went, as the two of them see it */
async function ngSold(amt,V){const r=amt/V;await say([[SG,r<1?`${amt} coins. Pleasure doing business. All mine.`:`${amt} coins. You are robbing a poor gopher.`],
 [SE,r>=1.5?pickOne(['I got LOTS more than it is worth. I counted.','You taught me that. Sorry.']):r>=1?pickOne(['Deal. I am counting it twice.','That is fair. I checked your paws for extra coins.']):pickOne(['You got me. Next time, Gus.','I wanted more than that. I am doing a face at you.'])]])}

/* the Merchant's Cap (cap.js), when Erika beats him at his own game */
{const before=haggle;haggle=async i=>{await before(i);if(!S.ng||S.badges.tooth||S.stats.best<2)return;
 await say([[SG,'Twice what it is worth. Out of MY pocket.'],[SG,'This was my cap, from my merchant days. I kept it for somebody who could do that. I did not think it would be somebody so short.']]);
 S.badges.tooth=1;save(true);sfx.fanfare();burst(pl.x,pl.y+1.2,pl.z+.5,[0xf2c25c,0xfff6d0],30,{spd:2.5,up:4});banner("A Merchant's Cap!",'Hardest Bargainer in the Whole World');
 capSync();S.hat='cap';applyLook();save(true);
 await say([[SE,'It has a FEATHER. I accept this honour. For a small fee.'],[SG,'...She learned that from me.']]);await capDress();endTalk()}}

/* --- hats on Erika: copies of Gus's, sat on her head --- */
const ERIHAT={at:[0,-.04,0],s:.86};const eriHats={};
function eriHat(id){if(!eriHats[id]&&GUS.hats[id]){const c=GUS.hats[id].clone();c.position.multiplyScalar(ERIHAT.s);c.position.add(new T.Vector3(...ERIHAT.at));c.scale.multiplyScalar(ERIHAT.s);ERI.hd.add(c);eriHats[id]=c}return eriHats[id]}
{const before=applyLook;applyLook=()=>{const hat=S.hat;
 /* Gus keeps his own old hat on behind the counter; the player's is on Erika */
 if(S.ng)S.hat='auto';before();S.hat=hat;
 artBox.querySelector('img').alt=S.ng?'A painting by Erika':'A painting by Gus';
 if(S.ng){GUS.toothM.color.setHex(0xfffbf2);GUS.toothM.emissive.setHex(0)}
 if(S.ng&&hat!=='auto')eriHat(hat);
 for(const id in eriHats)eriHats[id].visible=!!S.ng&&id===hat}}
/* the May Queen: the crown Erika makes goes on Gus, not on her. It sits round his head, between his ears */
let gusCrown=null;
{const before=applyLook;applyLook=()=>{before();const queen=!!(S.ng&&S.q.crownDone);if(S.ng)ERI.crown.visible=false;
 if(queen&&!gusCrown){gusCrown=ERI.crown.clone();gusCrown.position.set(0,.4,.02);gusCrown.rotation.set(-.12,0,0);gusCrown.scale.setScalar(1.05);GUS.head.add(gusCrown)}
 if(gusCrown)gusCrown.visible=queen;if(queen)for(const k in GUS.hats)GUS.hats[k].visible=false}}
/* the ones that move on his head move on hers, and nothing is worn over a swimming mask */
perFrame.push(()=>{if(!S.ng){for(const id in eriHats)eriHats[id].visible=false;return}
 const c=eriHats[S.hat];if(!c)return;c.visible=area!=='reef';if(area!=='reef'&&ERI.hat)ERI.hat.visible=false;
 const from=GUS.hats[S.hat];c.quaternion.copy(from.quaternion);
 const copy=(a,b)=>a.children.forEach((o,i)=>{const p=b.children[i];if(p){p.quaternion.copy(o.quaternion);copy(o,p)}});copy(from,c)});

/* --- the wider journal: everything that is not a flower. S.notes={id:day}. A find that has not happened yet
   shows only ???, so nothing is given away. The order is part of the save code: only ever ADD to the end --- */
const GROUPS={sight:['Rare sights','Something you only see if you are lucky.'],guest:['Garden visitors','Somebody might come, if the garden suits them.'],
 game:['Games and wins','There is something to win, or finish, somewhere.'],hat:['Hats','There is a hat you do not have.'],secret:['Secrets','Something is tucked away.'],shell:['Shells','Look on the sea floor.'],console:["Magnús's games",'He is saving up. It helps if money is going round.'],
 feather:['Feathers','Birds leave things behind.'],study:['Studies','Somebody teaches after dark.'],
 fish:['Sea creatures','Dive close, and you will know its name.']};
const sawVis=k=>()=>S.stats.vis[k],hadGuest=id=>()=>S.q.guests&&S.q.guests[id],onTop=f=>()=>area==='top'&&f();
const FINDS=[
 ['rainbow','sight','Rainbow','All the colours at once, after the rain.',onTop(()=>WX.bow>.4)],
 ['star','sight','Fallen star','A shooting star came all the way down.',onTop(()=>WX.landed)],
 ['moon','sight','Full moon','Round, white and looking in at every window.',onTop(()=>WX.type==='fullmoon'&&isNight())],
 ['snow','sight','Snowfall','The whole island went quiet.',onTop(()=>season==='winter'&&WX.type==='snow')],
 ['turtle','sight','Sea turtle','Hardly anyone sees one.',()=>S.q.turtle],
 ['opal','sight','Opal Butterfly','It only rests on cornflowers.',sawVis('Opal Butterfly')],
 ['robin','sight','Robin','A red breast on a white day.',sawVis('Robin')],
 ['ring','sight','Fairy ring','Somebody danced, and something came up.',onTop(()=>flowers.some(f=>f.sp.id==='pansy'))],
 ['cat','sight','Black cat','Found in the snow, and staying.',()=>S.q.cat],
 ['fish','sight','Goldfish','He goes round.',()=>S.q.fish],
 ['butterflies','guest','Butterflies','They came to the garden.',hadGuest('butterflies')],['bees','guest','Bees','Busy in the beds.',hadGuest('bees')],['moths','guest','Moths','Soft visitors after dark.',hadGuest('moths')],['frog','guest','Frog','It sat very still.',hadGuest('frog')],
 ['redbreast','guest','Garden robin','He inspected every bed.',hadGuest('robin')],['bunny','guest','Bunny','Not there for the view.',hadGuest('bunny')],['squirrel','guest','Squirrel','It buried something and left.',hadGuest('squirrel')],['hedgehog','guest','Hedgehog','Snuffled about, then curled up.',hadGuest('hedgehog')],
 ['duck','guest','Duck supper','The duck told you what it thought.',()=>Object.keys(S.q.duck||{}).length],
 ['golf','game','Egg golf','You beat a giant rabbit.',()=>q4().golfWins],
 ['apples','game','Apple bobbing','Caught with your teeth.',()=>q4().apples],
 ['pumpkin','game','Pumpkin carving','A face for the dark evenings.',()=>(q4().pumpkins||[]).length],
 ['frogs','game','Frog choir','Three fed frogs, three splashes.',()=>q4().frogDay],
 ['maypole','game','Maypole dance','Everyone had to dance.',()=>S.q.crownDone],
 ['fair','game','Science fair','First prize, blue ribbon.',()=>S.q.fairDone],
 ['crumble','game','Crumble','Blackberry and apple, still warm.',()=>q4().crumbles],
 ['picnic','game','Picnic at the well','Cut three ways, and measured.',()=>S.q.picnicked],
 ['stream','game','Unblocking the stream','Sorry, beaver.',()=>q4().jamPaid],
 ['tooth','game',"Merchant's Cap",'Velvet and gold thread. You out-haggled Gus.',()=>S.badges.tooth],
 ...['party','beret','pith','prop','top','wizard','crown','captain','bee'].map(id=>['hat-'+id,'hat',null,'',()=>S.hats.includes(id),id]),
 ['cave','secret','Crystal cave','Deep under the island.',()=>S.seen.cave],
 ['walled','secret','Secret garden','Behind the old walls.',()=>S.q.walled],
 ['reef','secret','Coral reef','A whole garden under the sea.',()=>S.q.dived],
 ['key','secret','Rusty key','Under somewhere the woodlice liked.',()=>q4().key],
 ['chest','secret','Sea chest','The flood dug it up.',()=>q4().chest===2],
 ['stash','secret','Tall stone stash','A hundred coins, high up.',()=>S.q.nest],
 ['burrows','secret','Every burrow','You can get anywhere underground.',()=>TUN.every(t=>t.id==='cave'||holeKnown(t))],
 ['sue','secret','Sue, mended','Plump again.',()=>q4().sue&&q4().sue.done],
 ['painting','secret','A painting','The view, the way you saw it.',()=>(S.art||[]).length],
 ['spell','secret','A weather spell','Tomorrow, ordered in advance.',()=>S.q.spellDay],
 ...['g','p','v'].map(k=>['shell-'+k,'shell',SHELLS[k].name,SHELLS[k].desc,()=>S.q.shells&&S.q.shells[k],k]),
 ['germ','console','Germ Warfare','You are a white blood cell. Zap.',()=>S.q.handheld],
 ['feast','console','Hundred-Year Feast','A very long dinner.',()=>S.q.feast],
 ['fp64','console','Flower Pick 64','A gopher, looking for flowers. It seems familiar.',()=>S.q.fp64],
 ...[['robin','Robin feather','From a red waistcoat.'],['pigeon','Pigeon feather','Grey, with a little green shine.'],['duck','Duck feather','Perfectly waterproof.'],['owl','Professor Hoot\u2019s feather','He has been saving it since his own graduation.']].map(([k,n,d])=>['feather-'+k,'feather',n,d,()=>S.q.feathers&&S.q.feathers[k],k]),
 ['grad','study','Scholar of the Night','Three papers, three carnations.',()=>S.q.tutor&&S.q.tutor.grad],
 ...[['Ornate wrasse','Green, with a red head scribbled in blue.'],['Damselfish','Dark little fish that hang about in a cloud.'],['Young damselfish','Electric blue, until they grow up.'],
  ['Salema','A silver shoal with golden stripes.'],['Saddled seabream','It wears a black spot by its tail.'],['Two-banded seabream','A black collar and a black band.'],
  ['Red mullet','It noses along the sand for its supper.'],['Bogue','A slim silver fish with big eyes, always in company.'],['Crab','Sideways, and in no mood to chat.']].map(([n,d])=>['fish:'+seaId(n),'fish',n,d,()=>S.q.sea&&S.q.sea[seaId(n)]])];
{const before=picnic;picnic=async()=>{const out=await before();S.q.picnicked=1;save();return out}}
const findName=f=>f[2]||(HAT_LIST.find(h=>h.id===f[5])||{n:f[5]==='captain'?"Captain's Hat":'Hat'}).n;
const notes=()=>S.notes||(S.notes={});
const findsGot=()=>FINDS.filter(f=>notes()[f[0]]).length;

/* noticed as they happen. What a new journal starts with (the hats) goes in without a fuss */
const fresh_=[];let seenS=null,findT=0;
perFrame.push(dt=>{if(!S.ng||mode==='title'){return}findT-=dt;
 if(findT<=0){findT=.5;const quiet=seenS!==S;seenS=S;let got=false;
  for(const f of FINDS)if(!notes()[f[0]]&&f[4]()){S.notes[f[0]]=S.day;got=true;if(!quiet)fresh_.push(findName(f))}
  if(got)save()}
 if(fresh_.length&&mode==='play'&&hintT<=0&&!$('banner'))hint(`New in your journal: ${fresh_.shift()}`,3)});

/* small drawings for the cards */
function findIcon(c,f,have){const g=c.getContext('2d'),W=c.width;g.clearRect(0,0,W,W);
 if(f[1]==='hat'&&have){drawHat(c,f[5]);return}
 if(f[1]==='shell'&&have){drawShell(c,f[5]);return}
 g.save();g.scale(W/96,W/96);g.lineWidth=4;g.strokeStyle='#3a241a';g.lineJoin=g.lineCap='round';
 const fill=col=>{g.fillStyle=have?col:'#b7a893';g.fill();g.stroke()},circ=(x,y,r,col)=>{g.beginPath();g.arc(x,y,r,0,7);fill(col)};
 if(!have){circ(48,48,30,'');g.fillStyle='#fbefd6';g.font='800 40px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('?',48,51)}
 else if(f[1]==='sight'){g.beginPath();for(let i=0;i<10;i++){const a=i/10*Math.PI*2-Math.PI/2,r=i%2?17:38;g[i?'lineTo':'moveTo'](48+Math.cos(a)*r,50+Math.sin(a)*r)}g.closePath();fill('#f2c25c')}
 else if(f[1]==='feather'){g.translate(48,48);g.rotate(.7);g.beginPath();g.moveTo(0,-38);g.bezierCurveTo(24,-18,18,16,0,26);g.bezierCurveTo(-18,16,-24,-18,0,-38);fill({robin:'#d8583a',pigeon:'#8a94a8',duck:'#f4f2ec',owl:'#9a7a5a'}[f[5]]);g.beginPath();g.moveTo(0,-26);g.lineTo(0,40);g.stroke()}
 else if(f[1]==='fish'){g.beginPath();g.ellipse(42,48,27,18,0,0,7);fill('#4aa8b8');g.beginPath();g.moveTo(66,48);g.lineTo(86,31);g.lineTo(86,65);g.closePath();fill('#4aa8b8');g.fillStyle='#3a241a';g.beginPath();g.arc(29,43,4,0,7);g.fill()}
 else if(f[1]==='console'){g.beginPath();g.rect(22,14,52,32);fill('#3f6fb5');g.beginPath();g.rect(18,50,60,34);fill('#4a7cc4');g.fillStyle='#22242c';g.fillRect(31,20,34,20);g.fillRect(34,56,28,20);g.fillRect(22,64,9,3);g.fillRect(25,61,3,9);circ(70,66,3,'#e0564a')}
 else if(f[1]==='guest'){g.beginPath();g.ellipse(48,62,20,17,0,0,7);fill('#c98a5a');for(const[x,y]of[[22,42],[38,26],[58,26],[74,42]])circ(x,y,9,'#c98a5a')}
 else if(f[1]==='game'){g.beginPath();g.moveTo(28,18);g.lineTo(68,18);g.quadraticCurveTo(68,56,48,58);g.quadraticCurveTo(28,56,28,18);fill('#f2c25c');for(const s of[-1,1]){g.beginPath();g.arc(48+s*24,30,10,s>0?-1.5:4.64,s>0?1.7:1.44,s<0);g.stroke()}g.beginPath();g.rect(43,58,10,14);fill('#f2c25c');g.beginPath();g.rect(30,72,36,10);fill('#a9744c')}
 else{g.beginPath();g.arc(48,48,32,0,7);fill('#8fb3c4');g.beginPath();g.arc(48,39,9,0,7);g.moveTo(43,45);g.lineTo(39,66);g.lineTo(57,66);g.lineTo(53,45);g.closePath();g.fillStyle='#3a241a';g.fill()}
 g.restore()}

let findSel=null;
function renderFinds(grid,det){const at=grid.dataset.tab==='fi'?grid.scrollTop:0;grid.dataset.tab='fi';grid.innerHTML='';det.innerHTML='';det.hidden=false;
 let group='';for(const f of FINDS){const have=!!notes()[f[0]];if(f[1]!==group){group=f[1];const h=document.createElement('h3');h.className='fgroup';const list=FINDS.filter(x=>x[1]===group);h.textContent=`${GROUPS[group][0]} · ${list.filter(x=>notes()[x[0]]).length} of ${list.length}`;grid.appendChild(h)}
  const d=document.createElement('button');d.className='jc'+(findSel===f[0]?' sel':'');d.dataset.find=f[0];const c=document.createElement('canvas');c.width=c.height=104;findIcon(c,f,have);const n=document.createElement('div');n.textContent=have?findName(f):'???';d.append(c,n);
  d.addEventListener('click',()=>{findSel=f[0];renderFinds(grid,det)});grid.appendChild(d)}
 grid.scrollTop=at;
 const f=FINDS.find(x=>x[0]===findSel)||FINDS.find(x=>notes()[x[0]])||FINDS[0],have=!!notes()[f[0]],pic=document.createElement('canvas');pic.className='art';pic.width=pic.height=192;findIcon(pic,f,have);
 const b=document.createElement('b');b.textContent=have?findName(f):'???';det.append(pic,b,document.createElement('br'));det.scrollTop=0;
 det.append(have?`${f[1]==='hat'?'A hat of your own.':f[3]} Noted on day ${notes()[f[0]]}.`:`Not yet. ${GROUPS[f[1]][1]}`)}
const tFi=document.createElement('button');tFi.id='tFi';tFi.textContent='Finds';$('tCl').before(tFi);
tFi.addEventListener('click',()=>{jTab='fi';jSel=0;renderJournal()});
{const before=renderJournal;renderJournal=()=>{tFi.hidden=!S.ng;if(jTab==='fi'&&!S.ng)jTab='fl';tFi.setAttribute('aria-pressed',jTab==='fi');
 before();if(S.ng){$('jcount').textContent=`New Game+ · ${found()} of ${flowerList().length} species · ${findsGot()} of ${FINDS.length} finds · ${S.coins} coins · Day ${S.day}`;
  if(jTab==='fi')renderFinds($('jgrid'),$('jdet'))}}}
/* a badge for the game that came before */
{const before=renderClub;renderClub=(grid,det)=>{before(grid,det);const list=grid.querySelector('.badges');if(!S.ng||!list)return;const d=document.createElement('div');d.className='bd';const i=document.createElement('i');i.style.background='#e8845f';d.append(i,'First journal finished');list.appendChild(d)}}
document.head.appendChild(document.createElement('style')).textContent=`.fgroup{grid-column:1/-1;margin:6px 0 0;font-weight:800;font-size:16px;color:var(--l-heading)}
/* a sixth tab and a longer menu on the narrowest phones */
@media(max-width:359px){.jtabs{gap:3px}.jtabs button{font-size:13px;padding-left:1px;padding-right:1px}}
@media(max-width:700px) and (max-height:600px){#tmenu button{font-size:15px;padding-left:22px;padding-right:4px}}`;

/* --- in New Game+ Magnús buys two more games for his console (handheld.js), as the coins go round --- */
function gameScreens(title,paint){return(a,b,t)=>{paint(a,b,t);a.fillStyle='rgba(30,16,48,.82)';a.fillRect(0,4,GW,36);a.fillStyle='#fff';a.textAlign='center';a.textBaseline='middle';a.font='bold 13px monospace';title.forEach((w,i)=>a.fillText(w,GW/2,14+i*16,GW-4))}}
const drawFeast=gameScreens(['HUNDRED-YEAR','FEAST'],(a,b,t)=>{for(const g of[a,b]){g.fillStyle='#5a3550';g.fillRect(0,0,GW,GH);g.fillStyle='#8a5b3a';g.fillRect(0,48,GW,24);g.fillStyle='#fbefd6';g.fillRect(0,48,GW,4)}
 for(let i=0;i<4;i++){const x=12+i*24;gwDisc(b,x,48,9,'#f4f0e8','#9a8a7a');gwDisc(b,x,44+(i&1),6,['#e8a040','#d85048','#8ab84a','#f2c25c'][i],'#4a2a1a');b.fillStyle='#ffe9a0';b.fillRect(x-1,14+Math.round(Math.sin(t*6+i*2)),3,5);b.fillStyle='#fbefd6';b.fillRect(x-1,20,3,14)}});
const drawSelf=gameScreens(['FLOWER','PICK 64'],(a,b,t)=>{for(const g of[a,b]){g.fillStyle='#7ab8e8';g.fillRect(0,0,GW,GH);g.fillStyle='#86b04e';g.fillRect(0,44,GW,28)}
 for(let i=0;i<6;i++){const x=8+i*17,y=52+(i%3)*7;for(const[dx,dy]of[[-3,0],[3,0],[0,-3],[0,3]])gwDisc(b,x+dx,y+dy,2,'#ffffff','#dddddd');gwDisc(b,x,y,2,'#ffc400','#a07000')}
 const x=48+Math.sin(t*.9)*26,y=36-Math.abs(Math.sin(t*6))*2;gwDisc(b,x,y,11,'#c98a5a','#5a3020');gwDisc(b,x,y+4,6,'#f0d0a8','#c99a70');b.fillStyle='#22140e';b.fillRect(Math.round(x)-5,Math.round(y)-4,2,3);b.fillRect(Math.round(x)+3,Math.round(y)-4,2,3);b.fillStyle='#fff';b.fillRect(Math.round(x)-1,Math.round(y)+5,3,3)});
HANDHELD_GAMES.push({id:'feast',name:'Hundred-Year Feast',has:()=>!!S.q.feast,draw:drawFeast},{id:'fp64',name:'Flower Pick 64',has:()=>!!S.q.fp64,draw:drawSelf});
const NGGAMES=[{k:'feast',at:500,say:[[SM,'Erika. Gus has been VERY generous lately. By accident.'],[SM,'So I got another game. Hundred-Year Feast!'],[SE,'Is there cake?'],[SM,'It has been going for a hundred years. There is bound to be cake.']]},
 {k:'fp64',at:1000,say:[[SM,'A thousand coins have gone round this island. So I bought a new one.'],[SM,'It is called Flower Pick 64. You walk about and pick flowers.'],[SE,'I DO that. Outside.'],[SM,'Yes, but in this one you are a gopher.'],[SG,'Sounds like a masterpiece.']]}];
async function ngGameMoment(g){await storyStart(BASE.x,BASE.z,[.2,2.7,5.2],[0,1,0],[[MAG,.1,.3,0],[ERI,-1.35,.1,.6],[GUS,1.5,.7,-1.2]],CYAW,[-1.6,1.2]);
 S.q[g.k]=1;dsShow=true;sfx.magic();MAG.hop=.6;await wait(.9);showHandheld(true);bleeps();await say(g.say);showHandheld(false);save(true);await storyEnd();dsShow=false}
{const before=storyNext;storyNext=()=>{const n=before();if(n||!S.ng||!S.intro||!S.q.handheld)return n;const g=NGGAMES.find(g=>!S.q[g.k]&&S.earned>=g.at);return g?()=>ngGameMoment(g):null}}
