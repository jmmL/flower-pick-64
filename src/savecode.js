/* ===== save codes: the whole journal as a few groups of letters that can be written down =====
   The lists below are part of the code format. Only ever ADD to the end of them: each code says how far down
   each list it goes, so old codes keep working. A new field needs a new VERSION, read only when the code is at
   least that new. Version 1 codes are longer and capitals only, and people have them on paper: keep reading them. */
const CODE={
 VERSION:20,
 /* numbers, capitals and the small letters that cannot be taken for their capital or a number.
    No 0 O 1 I, nor B S Z U which look like 8 5 2 V */
 ABC:'23456789ACDEFGHJKLMNPQRTVWXYadefhnrt',
 OLD_ABC:'23456789ACDEFGHJKMNPQRTVWXY',
 flowers:'poppy butter corn daisy fox thrift violet edel saxi moon truffle pansy snowdrop aconite crocus xrose lotus yule harebell puddle rainbow mist stardrop selene snowstar crystal deepglow primrose tulip bluebell blossom dandelion magnolia michaelmas saffron heather lantern toadlily ghost lavender sunflower padina wineglass harpoon mallow carnwhite carnpink carnred bluepoppy'.split(' '),
 hats:'party beret pith prop top wizard crown captain bee cap'.split(' '),
 holes:'meadow hill pond wood orchard far beach'.split(' '),
 /* weather the Wizard Hat has ordered for tomorrow */
 /* who has been to see the garden (visitors.js), from version 3 */
 guests:'butterflies bees moths frog robin bunny squirrel hedgehog'.split(' '),
 spells:['clear','rain','fog','stars','fullmoon','snow'],
 fish:['Admiral Bubbles','Marmalade','Sir Splash'],
 cat:['Liquorice','Midnight','Soot'],
 /* yes-or-no things, in order */
 flags:[['intro',s=>s.intro,s=>s.intro=true],['erika',s=>s.erika,s=>s.erika=true],['credits',s=>s.credits,s=>s.credits=1],['firstSnow',s=>s.firstSnow,s=>s.firstSnow=true],
  ['tooth',s=>s.badges.tooth,s=>s.badges.tooth=1],
  ...['crownAsk','crownDone','fairAsk','fairDone','walled','dived','reefSeen','snork'].map(k=>[k,s=>s.q[k],s=>s.q[k]=1]),
  ['turtle',s=>s.q.turtle,s=>s.q.turtle=1],
  ...['crumbleKnown','frogsMet','jamPaid','key','firstRain'].map(k=>[k,s=>s.q4&&s.q4[k],s=>s.q4[k]=1]),
  ['opal',s=>s.stats.vis['Opal Butterfly'],s=>s.stats.vis['Opal Butterfly']=1],['robin',s=>s.stats.vis.Robin,s=>s.stats.vis.Robin=1],['nest',s=>s.q.nest,s=>s.q.nest=1],
  ...['robinCured','robinPaid'].map(k=>[k,s=>s.q4&&s.q4[k],s=>s.q4[k]=1]),
  ['handheld',s=>s.q.handheld,s=>s.q.handheld=1],
  /* Professor Hoot's doll's house (dollhouse.js) */
  ['dolls',s=>s.q.dolls,s=>s.q.dolls=1]]};
/* the check: extra letters on the end that catch any one wrong letter and any two neighbours swapped.
   New codes have two and start with an L, which version 1 never used; version 1 has three */
const checker=(abc,mod,size)=>body=>{let sum=body.length,w=1;for(const ch of body){w=w*31%mod;sum=(sum+(abc.indexOf(ch)+1)*w)%mod}
 let out='';for(let i=0;i<size;i++){out+=abc[sum%abc.length];sum=sum/abc.length|0}return out};
const checkOf=checker(CODE.ABC,1291,2),oldCheckOf=checker(CODE.OLD_ABC,19681,3);
const toBig=(body,abc)=>{let n=0n;for(const c of body)n=n*BigInt(abc.length)+BigInt(abc.indexOf(c));return n};

function makeCode(s,seasonNow){let bits='';
 const put=(v,n)=>{bits+=Math.max(0,Math.min(v|0,2**n-1)).toString(2).padStart(n,'0')};
 /* small numbers take few bits: four at a time, with one more to say whether there is more */
 const num=v=>{v=Math.max(0,Math.floor(v||0));do{const low=v%16;v=Math.floor(v/16);put(v?1:0,1);put(low,4)}while(v)};
 /* a list of yes and no: how far down the last yes is, then one bit each that far */
 const list=(yes,n)=>{let last=0;yes.forEach((y,i)=>{if(y)last=i+1});put(last,n);for(let i=0;i<last;i++)put(yes[i]?1:0,1);return last};
 /* most journals have not got to everything: one bit says a whole group is there at all */
 const group=there=>{put(there?1:0,1);return there};
 const q=s.q,f=s.q4||{},sue=f.sue||{};
 put(Math.min(CODE.VERSION,7),3);put(SORDER.indexOf(seasonNow),2);num(s.day);num(s.coins);put(s.rank,2);
 list(CODE.flags.map(([,get])=>get(s)),5);
 /* flowers: which are found (unless it is every one that far), then whether a Perfect one has been taken */
 const got=CODE.flowers.map(id=>s.journal[id]);let last=0;got.forEach((j,i)=>{if(j)last=i+1});
 put(last,6);if(!group(got.slice(0,last).every(Boolean)))got.slice(0,last).forEach(j=>put(j?1:0,1));
 got.forEach(j=>{if(j)put(j.best==='S'?1:0,1)});
 if(list(CODE.hats.map(id=>s.hats.includes(id)),4))put(CODE.hats.indexOf(s.hat)+1,4);
 list(CODE.holes.map(id=>q.holes&&q.holes[id]),4);
 const fish=CODE.fish.indexOf(q.fish)+1,cat=CODE.cat.indexOf(q.cat)+1;
 if(group(fish||cat||q.stall||q.lights)){put(fish,2);put(cat,2);put(q.stall?1:0,1);put(q.lights||0,2)}
 const spell=q.spellDay===s.day?CODE.spells.indexOf(q.spell)+1:0;
 if(group(f.chest||f.crumble||f.crumbles||f.golfWins||sue.ask||spell)){put(f.chest||0,2);put(f.crumble||0,2);num(f.crumbles);num(f.golfWins);
  if(group(sue.ask)){put(sue.eye?1:0,1);put(sue.fluff||0,3);put(sue.thread?1:0,1);put(sue.done?1:0,1)}put(spell,3)}
 if(group(s.stats.sold||s.stats.best)){num(s.stats.sold);num(Math.round((s.stats.best||0)*20))}
 if(group(s.garden.length))for(let bed=0;bed<9;bed++){const e=s.garden.find(g=>g.i===bed),k=e?CODE.flowers.indexOf(e.id):-1;if(group(k>=0)){put(k,6);put(e.g==='S'?1:0,1)}}
 list(CODE.guests.map(id=>q.guests&&q.guests[id]),4);
 /* from version 4: wishes granted, and the flowers in Erika's jam jars */
 if(group(q.wishes)){const jars=(q.jars||[]).map(id=>CODE.flowers.indexOf(id)).filter(k=>k>=0);num(q.wishes);put(jars.length,3);jars.forEach(k=>put(k,6))}
 /* from version 5: the flowers the robin has told the way to */
 const tips=CODE.flowers.map(id=>(q.tips||[]).includes(id));if(group(tips.some(Boolean)))list(tips,6);
 /* from version 6: the urchin shells collected, green, pink and purple */
 if(group(q.shells))['g','p','v'].forEach(k=>num(q.shells[k]));
 /* from version 7: coins earned in all */
 num(s.earned);
 /* the version at the front has only three bits, so from 8 on the rest of it is written here. Add new fields
    at the end, read with v */
 num(CODE.VERSION-7);
 /* from version 8: whether this is a New Game+ journal, and if so its finds (ngplus.js) */
 if(group(s.ng))list(FINDS.map(f=>(s.notes||{})[f[0]]),7);
 /* from version 9: studies with Professor Hoot (tutor.js) */
 const t=q.tutor,fe=q.feathers||{};if(group(t)){const l=t.lessons||{};[t.met,l.perfect,l.guests,t.grad].forEach(y=>put(y?1:0,1));put(t.exam||0,2);put(t.quill||0,2);['robin','pigeon','duck','owl'].forEach(k=>put(fe[k]?1:0,1))}
 /* from version 11: which flowers the duck has tasted (what it thought of each is always the same) */
 const tasted=CODE.flowers.map(id=>q.duck&&q.duck[id]);if(group(tasted.some(Boolean)))list(tasted,6);
 /* from version 12: the velvet and feather of the Merchant's Cap (cap.js) */
 if(group(q.cap)){put(q.cap.v,3);put(q.cap.f,3)}
 /* from version 13: Erika's hamster, and whether the grumpy rabbit is coming along (pets.js) */
 const h=q.ham;if(group(h)){put(Math.max(0,HAMNAMES.indexOf(h.n))%4,2);put(h.s,2);put(h.c,2);num(h.d)}put(q.lop?1:0,1);
 /* from version 14: how many of Magnús's birthdays have been played, which decides race or water fight (birthday.js) */
 if(group(q.bday&&q.bday.n))num(q.bday.n);
 /* from version 15: Sue's secret garden (vineyard.js): weeds pulled, how far the vines are, days until the
    next glass, and whether the duck has had wine or grapes */
 const vn=q.vine;if(group(vn)){put(vn.w,8);put(vn.v,2);put(Math.max(0,5-(s.day-(vn.d||-9))),3);['wine','grape'].forEach(k=>put(q.duck&&q.duck[k]?1:0,1))}
 /* from version 16: how far Magnús's bug study has got, and whether the glow-worm was seen (bugs.js) */
 const b=q.bugs;if(group(b&&b.s)){put(b.s,3);put(b.g?1:0,1)}
 /* from version 17: how many summers Sue's vines have grown */
 if(group(vn&&vn.y>1))num(vn.y);
 /* from version 18: the winter stargazing and the spring torch walk (skywalk.js) */
 const st=q.stars,tw=q.torch;if(group(st)){put(st.c||0,4);put(st.w?1:0,1);put(st.a?1:0,1);put(st.met?1:0,1)}
 if(group(tw)){put(tw.b||0,2);put(tw.w?1:0,1);num(tw.n||0)}
 /* from version 19: the hamster's name is further down the list than the two bits of version 13 reach */
 if(h)put(Math.max(0,HAMNAMES.indexOf(h.n))>>2,2);
 /* from version 20: flowers the grumpy rabbit has enjoyed, and his name once he is yours (pets.js) */
 if(group(q.lopf||q.lopn)){put(q.lopf||0,4);put(LOPNAMES.indexOf(q.lopn)+1,2)}
 let n=BigInt('0b1'+bits),body='';const base=BigInt(CODE.ABC.length);while(n){body=CODE.ABC[Number(n%base)]+body;n/=base}
 return 'L'+body+checkOf(body)}

/* what someone typed, tidied: spaces and dashes do not count, and the usual mix-ups are put right.
   In new codes capitals matter only for A D E F H N R T, so the rest may be typed either way */
const bare=t=>t.replace(/[\s\-_.]/g,''),mixUps=t=>t.replace(/B/g,'8').replace(/[Ss]/g,'5').replace(/[Zz]/g,'2').replace(/[Uu]/g,'V');
const tidyCode=t=>mixUps(bare(t)).replace(/[cgjklmpqvwxy]/g,c=>c.toUpperCase());
const tidyOld=t=>bare(t).toUpperCase().replace(/B/g,'8').replace(/S/g,'5').replace(/Z/g,'2').replace(/U/g,'V');
const WRONG='Something is not quite right. Check each group against your note.';
/* gives {save,season}, or a sentence saying what is wrong */
function readCode(typed){const old=!/^l/i.test(bare(typed)),t=old?tidyOld(typed):tidyCode(typed),abc=old?CODE.OLD_ABC:CODE.ABC,
 size=old?3:2,body=t.slice(old?0:1,-size);
 if(t.length<10)return 'That is too short to be a save code.';
 const odd=[...t.slice(old?0:1)].find(c=>!abc.includes(c));if(odd)return `Save codes never use "${odd}". Check that letter.`;
 if((old?oldCheckOf:checkOf)(body)!==t.slice(-size))return WRONG;
 const bits=toBig(body,abc).toString(2).slice(1);let at=0;
 const get=k=>{if(at+k>bits.length)throw 0;const v=parseInt(bits.slice(at,at+k),2)||0;at+=k;return v};
 const num=()=>{let v=0,m=1,more=1;while(more){more=get(1);v+=get(4)*m;m*=16;if(m>1e9)throw 0}return v};
 try{const version=get(old?4:3);if(old?version!==1:version<2)throw 0;
  const season=SORDER[get(2)],s=fresh(),q=s.q,f=s.q4={apples:0,berries:0,crumbles:0,acorns:0};
  const list=n=>{const out=[];for(let i=0,k=get(n);i<k;i++)if(get(1))out.push(i);return out},group=()=>old||get(1);
  const flower=(id,perfect)=>{if(SPI[id])s.journal[id]={n:1,best:perfect?'S':'B',cm:SPI[id].cm,day:1}};
  s.day=Math.max(1,num());s.coins=num();s.rank=get(2);
  list(old?6:5).forEach(i=>CODE.flags[i]&&CODE.flags[i][2](s));
  if(old){for(let i=0,k=get(7);i<k;i++)if(get(1))flower(CODE.flowers[i],get(1))}
  else{const k=get(6),all=get(1),found=CODE.flowers.slice(0,k).filter(()=>all||get(1));found.forEach(id=>flower(id,get(1)))}
  const hats=list(old?5:4);hats.forEach(i=>CODE.hats[i]&&s.hats.push(CODE.hats[i]));
  if(old)s.hat=CODE.hats[get(5)-1]||'auto';else if(hats.length)s.hat=CODE.hats[get(4)-1]||'auto';
  q.holes={};list(4).forEach(i=>{if(CODE.holes[i])q.holes[CODE.holes[i]]=1});
  if(group()){const a=get(2),b=get(2);if(a)q.fish=CODE.fish[a-1];if(b)q.cat=CODE.cat[b-1];
   if(get(1)){q.stall=Math.max(1,s.day-1);s.seen.shop=1}
   const l=get(2);if(l)q.lights=l}
  const spell=()=>{const w=get(3);if(w){q.spell=CODE.spells[w-1];q.spellDay=s.day}};
  if(group()){const c=get(2),r=get(2);if(c)f.chest=c;if(c===2)f.chestTold=1;if(r)f.crumble=r;
   f.crumbles=num();f.golfWins=num();
   if(get(1))f.sue={ask:1,eye:get(1),fluff:get(3),thread:get(1),done:get(1)};
   /* version 1 kept the spell outside this group */
   if(!old)spell()}
  if(old)spell();
  if(group()){s.stats.sold=num();s.stats.best=num()/20}
  if(get(1))for(let bed=0;bed<9;bed++)if(get(1)){const id=CODE.flowers[get(old?7:6)],g=get(1)?'S':'B';if(SPI[id])s.garden.push({i:bed,id,g,cm:SPI[id].cm,day:s.day})}
  if(version>=3)list(4).forEach(i=>{if(CODE.guests[i])(q.guests||(q.guests={}))[CODE.guests[i]]=1});
  if(version>=4&&get(1)){q.wishes=num();q.jars=[];for(let i=0,k=get(3);i<k;i++){const id=CODE.flowers[get(6)];if(SPI[id])q.jars.push(id)}}
  if(version>=5&&get(1))q.tips=list(6).map(i=>CODE.flowers[i]).filter(id=>SPI[id]);
  if(version>=6&&get(1)){q.shells={};['g','p','v'].forEach(k=>{const n=num();if(n)q.shells[k]=n})}
  if(version>=7)s.earned=num();
  /* a code made at version 7 ends here */
  const v=version===7&&at<bits.length?7+num():version;
  if(v>CODE.VERSION)return 'This code is from a newer game. Refresh the page and try again.';
  if(v>=8&&get(1)){s.ng=1;s.erika=true;s.notes={};list(7).forEach(i=>{if(FINDS[i])s.notes[FINDS[i][0]]=s.day});for(const k of['feast','fp64'])if(s.notes[k])q[k]=1}
  if(v>=9&&get(1)){const t=q.tutor={lessons:{},exam:0};if(get(1))t.met=1;for(const k of['perfect','guests'])if(get(1))t.lessons[k]=1;if(get(1))t.grad=1;t.exam=get(2);t.quill=get(2);
   for(const k of['robin','pigeon','duck','owl'])if(get(1))(q.feathers||(q.feathers={}))[k]=1}
  if(v>=11&&get(1)){q.duck={};list(6).forEach(i=>{const id=CODE.flowers[i];if(SPI[id])q.duck[id]=(TASTE[id]||[3])[0]})}
  if(v>=12&&get(1))q.cap={v:get(3),f:get(3)};
  if(v>=13){if(get(1))q.ham={n:HAMNAMES[get(2)]||HAMNAMES[0],s:get(2),c:get(2),d:num()};if(get(1))q.lop=1}
  if(v>=14&&get(1))q.bday={n:num()};
  if(v>=15&&get(1)){q.vine={w:get(8),v:get(2)};const left=get(3);if(left)q.vine.d=s.day-5+left;for(const k of['wine','grape'])if(get(1))(q.duck||(q.duck={}))[k]=TASTE[k][0]}
  if(v>=16&&get(1)){q.bugs={s:get(3),d:0};if(get(1))q.bugs.g=1}
  if(v>=17&&get(1))(q.vine||(q.vine={w:0,v:0})).y=num();
  /* the summer a code was written in has already been counted */
  if(q.vine&&q.vine.v&&season==='summer')q.vine.u=1;
  if(v>=18){if(get(1))q.stars={c:get(4),w:get(1),a:get(1),met:get(1)};if(get(1)){q.torch={b:get(2),w:get(1),n:num()};q.torch.d=s.day-1}}
  if(v>=19&&q.ham)q.ham.n=HAMNAMES[HAMNAMES.indexOf(q.ham.n)+4*get(2)]||HAMNAMES[0];
  if(v>=20&&get(1)){q.lopf=get(4);const n=LOPNAMES[get(2)-1];if(n)q.lopn=n}
  return{save:s,season}}
 catch(e){return 'That code is not complete. Check that no group is missing.'}}

/* --- the two screens --- */
const codeGroups=c=>c.match(/.{1,4}/g).join(' ').replace(/ (.)$/,'$1');/* a lone last letter is easy to miss */
const codeOpen=()=>!$('code').hidden;
function closeCode(){$('codeIn').blur();$('code').hidden=true}
function openCodeBox(entry){$('codeT').textContent=entry?'Enter a save code':'Your save code';
 $('codeP').textContent=entry?'Type the letters from your note. Spaces do not matter.':'Copy capitals and small letters as they are. To use it, choose "Enter code" on the title screen.';
 $('codeOut').hidden=entry;$('codeIn').hidden=!entry;$('codeMsg').textContent=entry?'':'It keeps your flowers, coins, hats, garden and story. Not your paintings, satchel, carried fruit or drawn map.';
 /* a quiet word, only here: a home screen copy is what Safari does not clear out */
 $('codeHome').hidden=entry||!MOBILE||navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
 $('codeGo').textContent=entry?'Load':'Copy';$('codeX').textContent=entry?'Cancel':'Done';$('code').hidden=false;$('code').firstElementChild.scrollTop=0}
function showCode(){S.tday=tday;save();
/* ask the browser to keep the save even when short of space; it is free to say no */
try{navigator.storage.persist().catch(()=>{})}catch(e){}
openCodeBox(false);$('codeOut').textContent=codeGroups(makeCode(S,season))}
function enterCode(){openCodeBox(true);$('codeIn').value='';$('codeIn').focus()}
function loadCode(){const r=readCode($('codeIn').value);if(typeof r==='string'){$('codeMsg').textContent=r;sfx.hmph();return}
 /* a code goes back into the journal it came from, and leaves the other one alone */
 const into=r.save.ng?'plus':'';
 const go=()=>{try{localStorage.setItem(keyOf(into),JSON.stringify(r.save));if(!into)localStorage.setItem('fp64as','gus')}catch(e){$('codeMsg').textContent='This browser will not let the game save, so the code cannot be loaded.';$('code').hidden=false;return}
  setSlot(into);playAs='gus';applySeason(r.season);begin(false);hint('Your journal is back!',4)};
 closeCode();
 if(readSave(into))askSure('Replace your journal?',into?'The New Game+ journal on this device will be erased and the one from your code put in its place. Your first game is not touched.':'The journal on this device, paintings and all, will be erased and the one from your code put in its place.','Keep this one','Replace it',go);else go()}
async function copyCode(){const t=$('codeOut').textContent;let ok=false;
 try{await navigator.clipboard.writeText(t);ok=true}catch(e){const r=document.createRange();r.selectNodeContents($('codeOut'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);try{ok=document.execCommand('copy')}catch(_){}}
 $('codeMsg').textContent=ok?'Copied!':'Could not copy. Press and hold the code instead.'}
$('codeGo').addEventListener('click',()=>$('codeIn').hidden?copyCode():loadCode());
$('codeX').addEventListener('click',()=>{sfx.close();closeCode()});
$('codeIn').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();loadCode()}else if(e.key==='Escape')closeCode()});

document.head.appendChild(document.createElement('style')).textContent=`
#code{position:fixed;inset:0;z-index:9;display:flex;align-items:flex-start;justify-content:center;padding:max(12px,env(safe-area-inset-top)) 12px 12px;background:rgba(30,18,12,.6);touch-action:pan-y}
#code .box{width:min(440px,100%);max-height:100%;overflow-y:auto;padding:16px 18px;background:var(--l-paper);color:var(--l-ink);text-align:center;touch-action:pan-y}
#code h3{margin:0 0 6px;font-weight:800;font-size:21px;color:var(--l-heading)}
#code p{margin:0 0 10px;font-weight:700;font-size:15px}
#codeOut,#codeIn{display:block;width:100%;margin:0 0 10px;padding:10px 8px;border:2px solid var(--l-ink);border-radius:12px;background:#fff;color:var(--l-ink);font:700 22px/1.5 ui-monospace,Menlo,monospace;letter-spacing:1px;word-spacing:6px;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default}
#codeIn{resize:none;font-size:20px;height:120px}
#codeHome{font-size:13px!important;color:var(--l-small)}
@media(orientation:landscape) and (max-height:500px){#code{padding-top:8px}#code .box{width:min(520px,100%);padding:8px 16px 12px}#code h3{font-size:18px;margin-bottom:2px}#code p{font-size:13px;margin-bottom:6px}#codeHome{font-size:12px!important}
#codeOut,#codeIn{margin-bottom:6px;padding:6px 8px;font-size:18px}#codeIn{height:66px}.cf button{min-height:40px}}
#codeMsg:empty{display:none}
.cf{display:flex;gap:10px}.cf button{flex:1;min-height:46px;border:2px solid var(--l-ink);border-radius:999px;background:#fff;color:var(--l-ink);box-shadow:0 2px 0 var(--l-ink);font-size:17px}
#codeGo{background:var(--l-accent);color:#fff}`;
