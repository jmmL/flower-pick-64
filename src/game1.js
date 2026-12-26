/* ===== game state ===== */
const pl={x:-24.6,z:-1.5,y:0,vy:0,vx:0,vz:0,ang:Math.PI,ph:0,gr:true,pose:''};
let mode='title',near=null,tgt=null,holding=false,now=0,area='top',inCut=false,camOv=null,stuck=0,talkCam=false,clover=0,dancing=false,danceT=0;
const keys={};
let playAs='gus';try{playAs=localStorage.getItem('fp64as')||'gus'}catch(e){}
let HERO=GUS,PART=ERI;
function setRoles(){if(playAs==='erika'&&!S.erika)playAs='gus';HERO=playAs==='erika'?ERI:GUS;PART=playAs==='erika'?GUS:ERI;
{const q=S.ng?STALLSPOT:rvA(BASE.x,BASE.z,.5,.4);Object.assign(PART,{bx:q.x,bz:q.z,x:q.x,z:q.z,st:'base'})}GUS.shadow.visible=true;GUS.g.scale.setScalar(1)}
const NPCS=()=>[MAG,PART];
const fresh=()=>({coins:0,journal:{},satchel:[],wish:null,intro:false,hintN:0,day:1,tday:.08,hat:'auto',hats:[],garden:[],q:{},rank:0,badges:{},stats:{sold:0,best:0,vis:{}},wx:'clear',firstSnow:false,credits:false,erika:false,seen:{}});
let S=fresh();
/* two journals are kept side by side: the first game, and New Game+ (ngplus.js). slot says which to open.
   A journal is always saved back where it belongs (S.ng), never by slot: switching reloads the page, and the
   save made as it goes away must not land on the other journal */
let slot='';try{slot=localStorage.getItem('fp64slot')||''}catch(e){}
const keyOf=s=>s==='plus'?'fp64plus':'fp64save',readSave=s=>{try{return JSON.parse(localStorage.getItem(keyOf(s))||'null')}catch(e){return null}};
function setSlot(s){slot=s;try{localStorage.setItem('fp64slot',s)}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(keyOf(slot))||'null');if(!d)return false;S=Object.assign(fresh(),d);S.q=S.q||{};S.badges=S.badges||{};S.stats=Object.assign({sold:0,best:0,vis:{}},S.stats);S.seen=S.seen||{};return true}catch(e){return false}}
let savedT=0;function save(show){try{localStorage.setItem(keyOf(S.ng?'plus':''),JSON.stringify(S));if(show){$('saved').classList.add('on');savedT=1.6}}catch(e){}}
const hasSave=()=>{try{return!!localStorage.getItem(keyOf(slot))}catch(e){return false}};
const RANKS=[{n:'Young Naturalist',c:0x86a85a,at:0},{n:'Senior Naturalist',c:0xc8ccd8,at:8},{n:'Master Naturalist',c:0xf2c25c,at:16},{n:'Grand Naturalist',c:0xe98aa0,at:27}];
const found=()=>Object.keys(S.journal).length;
const rankDue=()=>{let r=0;RANKS.forEach((k,i)=>{if(found()>=k.at)r=i});return r};
const CROWN={spring:['primrose','tulip','bluebell','daisy','violet'],autumn:['michaelmas','saffron','heather','daisy','thrift'],summer:['poppy','butter','corn','daisy','fox'],winter:['snowdrop','aconite','crocus','daisy','xrose']};
const pending=()=>!S.intro||rankDue()>S.rank||(!S.q.crownAsk&&found()>=5)||(!S.q.fairAsk&&found()>=3&&S.stats.sold>=1)||storyDue();
function updHud(){$('sc').textContent=S.coins;$('spc').textContent=found()+'/'+flowerList().length;$('clvw').hidden=!clover;$('clvn').textContent=clover;
const w={clear:season==='winter'?'Crisp':isNight()?'Clear':'Sunny',rain:'Rainy',fog:'Foggy',stars:'Starry',fullmoon:'Full moon',snow:'Snowy'}[S.wx]||'';$('dayl').textContent='Day '+S.day+(w?' · '+w:'')}
let hintT=0;function hint(t,d=4){$('hint').textContent=t;$('hint').hidden=!t;hintT=d}
function banner(big,small){const old=$('banner');if(old)old.remove();const d=document.createElement('div');d.id='banner';const b=document.createElement('b');b.textContent=big;d.appendChild(b);if(small){const s=document.createElement('small');s.textContent=small;d.appendChild(s)}document.body.appendChild(d);setTimeout(()=>d.remove(),3500)}
function applyLook(){const h=S.hat==='auto'?(season==='winter'?'beanie':'straw'):S.hat;Object.entries(GUS.hats).forEach(([k,o])=>o.visible=k===h);
GUS.badgeM.color.setHex(RANKS[S.rank].c);const gold=!!S.badges.tooth;GUS.toothM.color.setHex(gold?0xf2c25c:0xfffbf2);GUS.toothM.emissive.setHex(gold?0x553300:0);GUS.toothM.shininess=gold?140:40;GUS.toothM.specular.setHex(gold?0xffffff:0x333333);
ERI.crown.visible=!!S.q.crownDone;MAG.ros.visible=!!S.q.fairDone;maypole.visible=!!S.q.crownDone;mpCol.off=!maypole.visible;if(S.q.crownDone&&!dancing)mpWrap.scale.y=1}
{['top','party','beret'].forEach((id,i)=>{const c=GUS.hats[id].clone();c.visible=true;c.position.set((i-1)*.8,0,0);c.rotation.set(0,0,0);c.scale.setScalar(.55);stallHats.add(c)})}

/* ===== timers & cutscene helpers ===== */
const timers=[];const wait=s=>new Promise(r=>timers.push({t:s,r}));const after=(s,f)=>timers.push({t:s,r:f});
async function fadeOut(){$('fade').classList.add('on');await wait(.5)}
async function fadeIn(){$('fade').classList.remove('on');await wait(.35)}
const cine=on=>document.body.classList.toggle('cine',on);
async function cutStart(){inCut=true;mode='cut';tgt=null;holding=false;pl.vx=pl.vz=0;$('dlg').hidden=true;await fadeOut();cine(true);talkCam=false}
async function cutEnd(){await fadeOut();cine(false);camOv=null;NPCS().forEach(k=>{if(k.st==='cut'){k.st='base';k.x=k.bx;k.z=k.bz;k.pose=''}});buns.forEach(b=>{if(b.st==='cut')b.st='wander'});pl.pose='';HERO.pose='';cat.scene=null;cat.on=false;
inCut=false;mode='play';want=autoSong();snapCam();await fadeIn()}
const kidTalkAnim=(w,t)=>{const A=[GUS,MAG,ERI].find(a=>a.name===w);if(A)A.talk=Math.min(2.4,t.length*.045)};

/* ===== dialogue ===== */
let dq=[],dCur=null,dN=0,dRes=null,optOn=false,optIdx=0,optRes=null,optAt=0,stuckT=0;
function openBox(){if(mode!=='haggle')mode='dialog';$('dlg').hidden=false;$('hint').hidden=true;hintT=0;liftPad()}
function showLine(w,t,o){dCur={w,t,o};dN=0;$('dname').textContent=w;$('dname').hidden=!w;$('dname').className=w==='Gus'?'g':w==='Professor Hoot'?'h':'';$('dtext').textContent='';$('dmore').hidden=true;$('dopts').hidden=true;optOn=false;kidTalkAnim(w,t);liftPad()}
function say(lines){return new Promise(r=>{openBox();dq=lines.slice();dRes=r;nextLine()})}
function nextLine(){if(!dq.length){const r=dRes;dRes=null;if(dCur)dCur.done=true;if(r)r();return}const l=dq.shift();showLine(l[0],l[1],null)}
function ask(w,t,opts){return new Promise(r=>{openBox();dq=[];dRes=null;showLine(w,t,opts);optRes=r})}
function endTalk(){$('dlg').hidden=true;$('hag').hidden=true;dCur=null;optOn=false;mode=inCut?'cut':'play';talkCam=false;liftPad()}
async function narrate(t){await say([['',t]]);endTalk()}
function showOpts(){if(optOn)return;optOn=true;optIdx=0;optAt=performance.now();const box=$('dopts');box.innerHTML='';
dCur.o.forEach((o,i)=>{const b=document.createElement('button');if(o.icon||o.hat){const c=document.createElement('canvas');c.width=60;c.height=60;o.hat?drawHat(c,o.hat):drawIcon(c,o.icon,false);b.appendChild(c)}const sp=document.createElement('span');sp.textContent=o.t||o;b.appendChild(sp);if(o.r){const r=document.createElement('small');r.textContent=o.r;b.appendChild(r)}
b.addEventListener('click',e=>{e.stopPropagation();if(performance.now()-optAt<350)return;pickOpt(i)});b.addEventListener('pointerenter',()=>{optIdx=i;markOpt()});box.appendChild(b)});box.hidden=false;markOpt();liftPad()}
function markOpt(){[...$('dopts').children].forEach((b,i)=>b.classList.toggle('sel',i===optIdx));const s=$('dopts').children[optIdx];if(s)s.scrollIntoView({block:'nearest'})}
function pickOpt(i){if(!optOn)return;optOn=false;sfx.ok();$('dopts').hidden=true;const r=optRes;optRes=null;if(dCur)dCur.done=true;if(r)r(i)}
function advance(){if(!dCur||optOn)return;if(dN<dCur.t.length){dN=dCur.t.length;$('dtext').textContent=dCur.t;if(dCur.o)showOpts();return}if(dCur.o||dCur.done)return;nextLine()}
function updDlg(dt){if((mode!=='dialog'&&mode!=='haggle'&&mode!=='cut')||!dCur||$('dlg').hidden)return;if(dN<dCur.t.length){const b=Math.floor(dN/3);dN+=dt*44;if(Math.floor(dN/3)>b&&/[\p{L}\p{N}]/u.test(dCur.t.charAt(Math.floor(dN))))voice(dCur.w);$('dtext').textContent=dCur.t.slice(0,Math.ceil(dN));if(dN>=dCur.t.length&&dCur.o)showOpts()}
$('dmore').hidden=!(dN>=dCur.t.length)||!!dCur.o||!!dCur.done||mode==='haggle'}
function dlgWatch(dt){const waiting=dRes||optRes||optOn||dq.length||(dCur&&!dCur.done);if(mode==='dialog'&&!inCut&&(!waiting||$('dlg').hidden)){stuckT+=dt;if(stuckT>1.2){stuckT=0;console.warn('dialogue recovered');endTalk()}}else stuckT=0}
addEventListener('unhandledrejection',e=>console.error('unhandled',e.reason));
function liftPad(){requestAnimationFrame(()=>{const d=$('dlg');document.documentElement.style.setProperty('--lift',d.hidden?'0px':(d.offsetHeight+14)+'px')})}

/* ===== conversations ===== */
const SM='Magnús',SE='Erika',SG='Gus',SPH='Professor Hoot';
const kidsHere=()=>!isNight()&&MAG.st==='base'&&area==='top';
function wishFor(){const pool=SP.filter(s=>inSeason(s)&&!s.sea&&s.r<=3&&!['moon','harebell','puddle','mist','crystal'].includes(s.id));const f=pool.filter(s=>S.journal[s.id]);return pickOne(f.length&&Math.random()<.6?f:pool).id}
function greet(){if(!S.wish||!inSeason(SPI[S.wish]))S.wish=wishFor();const hatId=S.hat!=='auto'?S.hat:null,hat=HAT_LIST.find(h=>h.id===hatId);
const m=season==='winter'?['Brrr! Hi Gus! Found anything frosty?',"Oh no, it's Gus. Erika, hide the piggy bank!",'Gus! Did you see the Christmas tree? There is a ballerina on top!',"Hi Gus. I've been practising my haggling. In the mirror."]
:['Hi Gus! Find anything good?',"Oh no, it's Gus. Erika, hide the piggy bank!","Gus! We're having lemonade. No, you can't buy it.","Hey Gus! I've been practising my haggling. In the mirror."];
const sl={spring:['Look, blossom! It is snowing pink!','I saw a duck! A real one!'],autumn:['I found the BIGGEST leaf.','Sue needs a cuddle, I think.']}[season];const e=sl&&Math.random()<.6?sl:hat&&Math.random()<.6?[`Ooh, your ${hat.n}! I made that!`]:season==='winter'?['My hat has a pom-pom!','I can see my breath! Hahh!','Is it nearly Christmas?']:['Hi Gussy!','I found a ladybird! It flew away.','Can I see your flowers?','I like your whiskers.'];
return[[SM,pickOne(m)],[SE,pickOne(e)]]}
async function kidsTalk(){sfx.open();talkCam=true;openBox();
if(storyDue())return storyMoment();
if(playAs==='erika')return erikaTalk();
if(!S.intro)return introTalk();
while(rankDue()>S.rank){const r=await rankCeremony(S.rank+1);if(r==='exit')return}
if(!S.q.fairAsk&&found()>=3&&S.stats.sold>=1){S.q.fairAsk=1;save();await say([[SM,"Gus, I need your help. It's the Junior Science Fair soon."],[SM,"Professor Hoot is judging. Last year I brought a rock. It came third. Out of three."],[SM,"This year I want to bring a PERFECT specimen. Three stars or rarer."],[SE,"Perfect ones sparkle gold! Or orange, if we've never had one before."]]);return kidsMenu(false)}
if(!S.q.crownAsk&&found()>=5){S.q.crownAsk=1;save();const need=CROWN[season].map(id=>SPI[id].name);await say([[SE,'Gus... can you help me with something? It\'s really important.'],[SE,`I want to make a flower crown! I need a ${need.slice(0,-1).join(', ')} and a ${need[need.length-1]}.`],[SM,"If she gets a crown, she wants a maypole dance. With ribbons. And everyone has to dance."],[SE,'EVERYONE.']]);return kidsMenu(false)}
return kidsMenu(true)}
async function kidsMenu(first){if(first)await say(greet());
for(;;){const o=[['Sell a sample',sellFlow]];if(S.q.stall)o.push(["Erika's Hat Stall",hatShop]);
if(S.q.crownAsk&&!S.q.crownDone)o.push(['Give Erika the crown flowers',giveCrown]);
if(S.q.fairAsk&&!S.q.fairDone)o.push(['Give Magnús a perfect specimen',giveFair]);
if(S.q.crownDone)o.push(['Maypole dance!',()=>maypoleDance(false)]);
if(picnicFood())o.push(['Picnic at the well',picnic]);
if(S.q.handheld)o.push(["Peek at Magnús's game",peekGame]);
o.push(['Buy a hint (10 coins)',buyHint],["What's Erika wishing for?",askWish],['See you later!',null]);
const i=await ask(SM,first?'What can we do for you?':'Anything else?',o.map(x=>x[0]));first=false;
if(!o[i][1]){await say([[SE,pickOne(['Bye bye!','See you, Gus!','Bring pretty ones!','Bye Gussy!'])]]);endTalk();return}
let res;try{res=await o[i][1]()}catch(err){console.error(err);endTalk();return}if(res==='exit')return}}
async function introTalk(){S.intro=true;save();await say([[SM,"Hi Gus! It's me, Magnús. And this is my little sister, Erika."],[SE,"I'm five!"],
[SM,"We started a club. The Young Naturalist's Club! You can be a member. You're a gopher, so you're good at finding things."],
[SM,"Walk up to a flower and press A to take a sample. It goes in your Flora Journal. Tap the little book to read it."],
[SE,'Some flowers are super duper rare! They hide in funny places. And some only come out in rain, or fog, or at night!'],
[SM,"Bring us your samples and we'll buy them. Mum says never haggle with a gopher, but how bad can it be?"],[SE,'Bad.'],
[SE,"If you get stuck, we sell secrets! Ten coins! And I am making hats!"],[SM,"There's no hurry. Have fun exploring, Gus!"]]);endTalk();hint('Walk to a flower and press A to take a sample',6)}
async function askWish(){const s=SPI[S.wish];await say([[SE,`I really really want a ${s.name}!`],[SM,`If you bring her one, we'll pay extra. Please don't haggle too hard. It's for her.`],[SM,S.journal[s.id]?`Our book says: "${s.where}."`:"We haven't found one yet, so our book has an empty page."]])}
const HINTS={fox:"Foxgloves like shade. Look right up against the tree trunks.",thrift:"Some flowers like to hear the waves.",violet:"Erika says tiny purple things hide where the trees crowd out the sun.",edel:"Something white likes to look down on everybody.",saxi:"Stone-breaker grows where no one can walk. Could anyone jump there?",moon:"Something by the water only wakes when we are asleep.",truffle:"Not every flower grows upwards to begin with. A gopher would know.",pansy:"Grandma says fairies like dancers.",snowdrop:"Snowdrops grow all over the snow. Look for little white bells.",aconite:"Little yellow cups pop up through the snow.",crocus:"There are purple crocuses in the snow somewhere, but not many.",xrose:"Some presents under the tree are not wrapped.",lotus:"When you can walk on the water, look in the middle.",yule:"One star fell. It likes high places and cold nights.",poppy:"Red poppies are everywhere in summer.",butter:"Yellow buttercups grow all over the meadow.",corn:"The blue frilly ones are cornflowers. They're all over.",daisy:"Daisies grow everywhere, even in winter!",
harebell:"Somebody small and hoppy knows where something blue hides. But they only think about food.",puddle:"Some flowers only drink from the ground on the wettest days.",rainbow:"Grandpa says there is treasure where the colours end.",mist:"Something pale hides when you can hardly see your own nose.",stardrop:"Make a wish on a falling star. Then go and see where it went.",selene:"When the night is at its roundest, climb.",snowstar:"In the thickest snow, look for scraps of blue sky on the ground.",crystal:"Not every garden has a sky. Gophers know the way down.",deepglow:"It's very dark down in that cave. Dark, and ever so shiny."};
async function buyHint(){const pool=flowerList().filter(s=>inSeason(s)&&!S.journal[s.id]&&(!s.sea||hasMask()));if(!pool.length){await say([[SM,"You've found every flower there is this season! You're a real naturalist, Gus."],[SE,'Try the other season! Ask the snow!']]);return}
if(S.coins<10){await say([[SM,'Hints cost ten coins. Club rules.'],[SG,'Five.'],[SM,"Ten. Don't start."]]);return}
const s=pool.sort((a,b)=>a.r-b.r)[S.hintN%pool.length];S.hintN++;S.coins-=10;sfx.coin();updHud();save();
await say([[SM,'Ten coins, thank you. Okay, lean in...'],[SM,HINTS[s.id]],[SE,"Shh! It's a secret!"]]);await petSiteTale()}
async function sellFlow(){if(!S.satchel.length){await say([[SM,"Your satchel's empty, Gus! Go and find some flowers."]]);return}
/* stay at the page until there is nothing left, or Done */
while(S.satchel.length){const i=await pickSale();if(i<0)return;await haggle(i)}}
async function hatShop(){if(!S.seen.shop){S.seen.shop=1;await say([[SE,'Welcome to my hat stall! I made them all myself.'],[SM,'Mostly with glue.']])}
for(;;){const h=S.hat==='auto'?(season==='winter'?'beanie':'straw'):null;const opts=[{t:season==='winter'?'Woolly beanie':'Straw hat',r:S.hat==='auto'?'Wearing':'Free',hat:season==='winter'?'party':'straw'}].concat(HAT_LIST.map(x=>({t:x.n,r:S.hat===x.id?'Wearing':S.hats.includes(x.id)?'Owned':x.p+' coins',hat:x.id})));opts[0].hat='straw';const mask=S.q.reefSeen&&!S.q.snork;if(mask)opts.push({t:'Mask and snorkel',r:PRICE+' coins'});opts.push('Done');
const i=await ask(SE,'Which one do you like?',opts);if(i===opts.length-1)return;
if(mask&&i===opts.length-2){await say([[SE,'A mask and snorkel! So you can look at things with your face in the sea.']]);
if(S.coins<PRICE){await say([[SE,`It is ${PRICE} coins. You need more!`]]);continue}
if(await ask(SE,`That's ${PRICE} coins, please.`,['Buy it','Not today']))continue;
S.coins-=PRICE;S.q.snork=1;sfx.deal();updHud();save(true);await say([[SE,'Breathe through the tube. Not the other way round.'],[SM,'And do not touch the spiky ones.']]);continue}
if(i===0){S.hat='auto';applyLook();save();sfx.ok();continue}
const x=HAT_LIST[i-1];if(S.hats.includes(x.id)){S.hat=x.id;applyLook();save();await say([[SE,pickOne(['Lovely!','So handsome!','Ooh la la!'])]]);continue}
if(S.coins<x.p){await say([[SE,`The ${x.n} is ${x.p} coins. You need more!`]]);continue}
await say([[SE,`The ${x.n}! ${x.d}`]]);const yes=await ask(SE,`That's ${x.p} coins, please.`,['Buy it','Not today']);if(yes)continue;
if(!S.seen.disc){S.seen.disc=1;await say([[SG,'How about-'],[SM,"Don't even try. Erika already gave you the Gus discount."],[SE,"It's the same as the normal price."],[SM,'Shh!']])}
S.coins-=x.p;S.hats.push(x.id);S.hat=x.id;sfx.deal();applyLook();updHud();save(true);burst(pl.x,2.4,pl.z,[0xf2c25c,0xffffff],14);
await say([[SE,x.id==='crown'?'The Bargain Crown! For the king of haggling!':'It suits you!'],[SM,x.id==='crown'?'He is the king of haggling. It hurts to admit.':'Very dashing, Gus.']]);
if(!S.seen.stand){S.seen.stand=1;save();await say([[SE,'Dad put a hatstand and a chest by your house. For your spare ones!']])}}}
async function giveCrown(){const need=CROWN[season],miss=need.filter(id=>!S.satchel.some(x=>x.id===id));
if(miss.length){await say([[SE,`I still need a ${miss.map(id=>SPI[id].name).join(' and a ')}.`],[SE,'Bring them in your satchel! Any size is okay.']]);return}
need.forEach(id=>{const k=S.satchel.findIndex(x=>x.id===id);S.satchel.splice(k,1)});S.q.crownDone=1;save();
await say([[SE,'You found them ALL!'],[SE,'Magnús, hold still, I need to tie them... there!'],[SM,'She looks like a flower queen.'],[SE,"It's time for the MAYPOLE!"]]);await maypoleDance(true);return'exit'}
async function giveFair(){const c=S.satchel.map((x,i)=>({x,i})).filter(o=>o.x.g==='S'&&SPI[o.x.id].r>=3);
if(!c.length){await say([[SM,"I need a Perfect specimen. Three stars or rarer. Look for the ones sparkling gold or orange!"]]);return}
const i=await ask(SM,'Which one should we enter?',c.map(o=>({t:SPI[o.x.id].name,r:'Perfect · '+o.x.cm+'cm',icon:SPI[o.x.id]})).concat(['Not yet']));if(i>=c.length)return;
const it=S.satchel.splice(c[i].i,1)[0];S.q.fairDone=1;save();await scienceFair(it);return'exit'}

/* ===== haggling: Gus is very, very good at it ===== */
let H=null,hagRes=null;const HEART='<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="#e8845f" stroke="#3a241a" stroke-width="2.4" stroke-linejoin="round"/></svg>';
const GUSL=['Hmm. I couldn\'t possibly.','Look at these petals, Magnús. LOOK at them.','My final offer is your final offer. Plus five.','I\'ll throw in a friendly wave.','Gus strokes his whiskers thoughtfully.','A shame. My cousin pays double.','Did I mention it\'s organic?'];
const KIDHIT=[[SM,'Hmm... OFFER?'],[SM,'Okay, OFFER. That\'s my pocket money!'],[SE,'Pleeease Magnús! Give OFFER!'],[SM,'How does he DO that? OFFER.'],[SM,"Erika, don't look at his eyes! ...OFFER."]];
const KIDMISS=[[SM,'No way!'],[SE,'Too much, Gus!'],[SE,'Hmph!'],[SM,'Nope! Nice try.'],[SM,"Ha! I've been practising!"]];
const GBUYL=["I'll give you three coins and a compliment.",'Hmm. You\'ve been practising.','A respectable counter. For a five-year-old.','Fine. FINE. You drive a hard bargain, small human.'];
/* what a sample is worth to whoever is buying */
const worth=x=>Math.round(VAL[SPI[x.id].r]*GR[x.g][1]*(x.id===S.wish&&playAs!=='erika'?1.6:1)*(x.vis?2:1));
function haggle(i){return new Promise(r=>{hagRes=r;const x=S.satchel[i],s=SPI[x.id],isW=x.id===S.wish&&playAs!=='erika',gb=playAs==='erika';const V=worth(x);
H={i,V,offer:Math.max(1,Math.round(V*(gb?(S.ng?.5:.55):.75))),max:Math.round(V*(gb&&!S.ng?1.5:2.3)),hearts:3,zw:gb?.28:.4,zc:.5,pos:0,dir:1,sp:gb?.9:.7,lock:0,end:0,streak:0,walk:false,isW,gb};newZone();
mode='haggle';want='haggle';$('dlg').hidden=false;$('dopts').hidden=true;$('hag').hidden=false;renderHag();liftPad();
if(gb&&S.ng)ngOpen(s);else if(gb)showLine(SG,`A ${s.name}. Hmm. I'll give you ${H.offer} coins. Generous, frankly.`);
else showLine(SM,isW?`A ${s.name}?! Erika, look! Okay, okay... ${H.offer} coins.`:`A ${s.name}, ${GR[x.g][0].toLowerCase()} one. I'll give you ${H.offer} coins.`);
if(isW)ERI.hop=1.2})}
function newZone(){H.zc=rand(H.zw/2+.04,1-H.zw/2-.04)}
function renderHag(){$('ofv').textContent=H.offer;$('wv').textContent=H.V;$('hearts').innerHTML=[0,1,2].map(i=>`<span class="${i<H.hearts?'':'gone'}">${HEART}</span>`).join('');$('zone').style.left=(H.zc-H.zw/2)*100+'%';$('zone').style.width=H.zw*100+'%';$('streak').textContent=H.streak?'Streak ×'+H.streak:''}
const kidSay=(p,off)=>showLine(p[0]===SE?PART.name:p[0],p[1].replace('OFFER',off));
function hagTap(){if(!H||H.lock>0||H.end)return;const d=Math.abs(H.pos-H.zc);
if(d<=H.zw/2){const perf=d<=H.zw*.2,inc=Math.max(1,Math.round(H.V*(perf?.28:.15)));H.streak=perf?H.streak+1:0;H.lock=1.1;H.zw=Math.max(.12,H.zw*.85);H.sp*=1.15;newZone();
if(H.gb){H.offer=Math.min(H.max,H.offer+inc);showLine(SG,pickOne(GBUYL)+` ${H.offer}.`);sfx.coin();if(H.offer>=H.max){H.end=1;after(1.4,deal)}else if(S.ng&&!perf)ngClaw(inc);renderHag();return}
showLine(SG,pickOne(GUSL));GUS.talk=1;
after(.85,()=>{if(!H||H.end)return;H.offer=Math.min(H.max,H.offer+inc);sfx.coin();NPCS().forEach(k=>k.hop=.4);
if(H.streak>=2){H.streak=0;H.offer=Math.min(H.max,H.offer+Math.round(H.V*.35));banner('Gus Special!','The kids are sweating');sfx.magic();showLine(SM,pickOne([`WHAT?! ${H.offer}?! How did that happen?!`,`I... I don't know what just happened. ${H.offer}.`,`Erika, he did the eyebrow thing. ${H.offer}.`]))}
else kidSay(pickOne(KIDHIT),H.offer);
if(H.offer>=H.max){H.end=1;showLine(SM,`That's ALL our coins! ${H.offer}! Final offer!`);after(1.6,deal)}renderHag()})}
else{H.hearts--;H.streak=0;H.lock=.6;sfx.hmph();(H.gb&&!S.ng?MAG:ERI).pout=1.2;if(S.ng)H.offer=Math.max(1,H.offer-Math.round(H.V*.1));
if(H.hearts<=0){H.offer=Math.max(1,Math.round(H.offer*(S.ng?.8:.95)));H.end=1;if(H.gb)showLine(SG,`Ha! Nice try, kid. ${H.offer}, take it or leave it.`);else showLine(SE,`Hmph! We only have ${H.offer} now. Take it or leave it!`);after(1.7,deal)}
else if(S.ng)ngMiss();else if(H.gb)showLine(SG,pickOne(['Ha! Nice try, kid.','No.','Absolutely not.','Gus raises one eyebrow.']));else kidSay(pickOne(KIDMISS),H.offer)}
renderHag()}
function walkAway(){if(!H||H.walk||H.lock>0||H.end)return;H.walk=true;H.lock=1.8;
if(S.ng&&H.offer>=H.V){ngBluff();return}
if(H.gb){showLine(SE,"Then I'll sell it to Magnús instead!");after(1,()=>{if(!H)return;H.offer=Math.min(H.max,H.offer+Math.round(H.V*.15));showLine(SG,`...Fine. ${H.offer}. Don't tell anyone I did that.`);sfx.coin();renderHag()});renderHag();return}
showLine(SG,pickOne(["Well. I suppose I'll take it elsewhere.","Gus sighs, and slowly turns to leave..."]));GUS.walkAway=1.5;
after(1.15,()=>{if(!H)return;H.offer=Math.min(H.max,H.offer+Math.round(H.V*.25));sfx.coin();NPCS().forEach(k=>k.hop=.5);showLine(SM,pickOne([`WAIT! Come back! ${H.offer} coins!`,`Okay okay okay! ${H.offer}! Don't go!`]));renderHag()})}
async function deal(){if(!H||H.done)return;H.done=1;H.end=1;const x=S.satchel.splice(H.i,1)[0],s=SPI[x.id];S.coins+=H.offer;S.stats.sold++;sfx.deal();updHud();
const ratio=H.offer/H.V;if(ratio>S.stats.best)S.stats.best=+ratio.toFixed(2);const wasW=H.isW,gb=H.gb,amt=H.offer,V=H.V;if(wasW){keepWish(x.id);S.wish=wishFor()}save(true);
NPCS().forEach(k=>k.hop=1.2);const f=mkFlowerModel(s);const holder=S.ng?GUS.held:gb?MAG.hold:ERI.hold;holder.add(f);after(4,()=>holder.remove(f));
H=null;$('hag').hidden=true;mode='dialog';want=autoSong();
if(S.ng)await ngSold(amt,V);else if(gb)await say([[SG,`${amt} coins. Pleasure doing business. Mostly mine.`],[SM,'Erika, you did really well!']]);
else{await say([[SM,amt>=V*2?`${amt} coins. That's... more than double what it's worth.`:amt>V*1.3?`${amt} coins. You drive a hard bargain, Gus!`:pickOne([`Deal! ${amt} coins.`,`Pleasure doing business! ${amt} coins.`])],[SE,wasW?`My ${s.name}! I'm going to keep it forever, in a jam jar by the cottage!`:pickOne(['Yaaay! Flowers!','Thank you, Mr Gopher!','I love it!'])]]);
if(amt>=V*2&&!S.badges.tooth)await toothCeremony()}
const r=hagRes;hagRes=null;if(r)r()}
function mkFlowerModel(s){const g=new T.Group(),hd=new T.Group();g.add(M(s.sg,stemM));hd.add(M(s.hg,s.pm));hd.position.y=s.hy;hd.rotation.x=s.tilt;g.add(hd);g.scale.setScalar(.9);g.position.y=-.35;return g}
async function toothCeremony(){await say([[SE,'Magnús, he did it AGAIN!'],[SM,'Fine. FINE. Erika, get the thing.'],[SE,'Ta-daa!']]);
S.badges.tooth=1;applyLook();save(true);sfx.fanfare();burst(pl.x,pl.y+1.2,pl.z+.5,[0xf2c25c,0xfff6d0],30,{spd:2.5,up:4});banner('Golden Tooth!','Hardest Bargainer in the Whole World');
await say([[SE,'The Golden Tooth! For the hardest bargainer in the whole entire world!'],[SG,'I accept this honour. Reluctantly. For a small fee.'],[SM,'NO fee!']])}
async function rankCeremony(r){const k=RANKS[r];await say([[SM,'Gus! Stand still. This is official Club business.'],[SE,'Ahem!']]);
S.rank=r;applyLook();save(true);sfx.fanfare();burst(pl.x,pl.y+1.2,pl.z+.5,[k.c,0xfff6d0,0xffffff],34,{spd:2.5,up:4});NPCS().forEach(n=>n.hop=1.5);banner(k.n+'!',"Young Naturalist's Club");
const L=[[],[[SM,'Eight species! That makes you a SENIOR Naturalist.'],[SE,"You get a shiny badge! It's silver! Ish."]],
[[SM,'Sixteen species. Gus... you are a MASTER Naturalist.'],[SE,"That's the best one!"],[SM,"There's one more rank. But nobody's ever got it."]],
[[SM,'Twenty-seven species! Nobody has ever found so many.'],[SE,'That is SO many!'],[SM,'Gus, you are the first ever GRAND Naturalist.'],[SE,"*sniff* I'm not crying. YOU'RE crying."],[SG,'I am not crying. It is pollen.']]][r];
await say(L);if(r===3){endTalk();await rollCredits();return'exit'}}
async function erikaTalk(){await say([[SG,pickOne(['Ah, Erika. Bring me flowers. I have coins. Some coins.','Erika! My favourite supplier.','Hello, small human. Business?'])],[SM,'Careful, Erika. He is VERY good at this.']]);
for(;;){const o=['Sell to Gus'];if(S.q.crownDone)o.push('Maypole dance!');o.push('Bye!');const i=await ask(SM,'What do you need?',o);
if(o[i]==='Bye!'){await say([[SG,'Farewell. Come back richer. In flowers.']]);endTalk();return}
if(o[i]==='Maypole dance!'){await maypoleDance(false);return}
if(!S.satchel.length){await say([[SG,'Your basket is empty, small human.']]);continue}
while(S.satchel.length){const k=await pickSale();if(k<0)break;await haggle(k)}}}
