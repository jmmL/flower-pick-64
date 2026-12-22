/* ===== save codes: the whole journal as a few groups of letters that can be written down =====
   The lists below are part of the code format. Only ever ADD to the end of them: each code says how long its lists
   were, so old codes keep working. A new field needs a new VERSION, read only when the code is at least that new. */
const CODE={
 VERSION:1,
 /* no 0 O 1 I L, nor B S Z U which look like 8 5 2 V */
 ABC:'23456789ACDEFGHJKMNPQRTVWXY',
 flowers:'poppy butter corn daisy fox thrift violet edel saxi moon truffle pansy snowdrop aconite crocus xrose lotus yule harebell puddle rainbow mist stardrop selene snowstar crystal deepglow primrose tulip bluebell blossom dandelion magnolia michaelmas saffron heather lantern toadlily ghost lavender sunflower padina wineglass harpoon'.split(' '),
 hats:'party beret pith prop top wizard crown captain bee'.split(' '),
 holes:'meadow hill pond wood orchard far beach'.split(' '),
 /* weather the Wizard Hat has ordered for tomorrow */
 spells:['clear','rain','fog','stars','fullmoon','snow'],
 fish:['Admiral Bubbles','Marmalade','Sir Splash'],
 cat:['Liquorice','Midnight','Soot'],
 /* yes-or-no things, in order */
 flags:[['intro',s=>s.intro,s=>s.intro=true],['erika',s=>s.erika,s=>s.erika=true],['credits',s=>s.credits,s=>s.credits=1],['firstSnow',s=>s.firstSnow,s=>s.firstSnow=true],
  ['tooth',s=>s.badges.tooth,s=>s.badges.tooth=1],
  ...['crownAsk','crownDone','fairAsk','fairDone','walled','dived','reefSeen','snork'].map(k=>[k,s=>s.q[k],s=>s.q[k]=1]),
  ['turtle',s=>s.q.turtle,s=>s.q.turtle=1],
  ...['crumbleKnown','frogsMet','jamPaid','key','firstRain'].map(k=>[k,s=>s.q4&&s.q4[k],s=>s.q4[k]=1]),
  ['opal',s=>s.stats.vis['Opal Butterfly'],s=>s.stats.vis['Opal Butterfly']=1],['robin',s=>s.stats.vis.Robin,s=>s.stats.vis.Robin=1],['nest',s=>s.q.nest,s=>s.q.nest=1]]};
/* the check: three more letters that catch any one wrong letter and any two neighbours swapped */
const CHECK_M=19681,checkOf=body=>{let sum=body.length,w=1;for(const ch of body){w=w*31%CHECK_M;sum=(sum+(CODE.ABC.indexOf(ch)+1)*w)%CHECK_M}
 let out='';for(let i=0;i<3;i++){out+=CODE.ABC[sum%27];sum=sum/27|0}return out};

function makeCode(s,seasonNow){let bits='';
 const put=(v,n)=>{bits+=Math.max(0,Math.min(v|0,2**n-1)).toString(2).padStart(n,'0')};
 /* small numbers take few bits: four at a time, with one more to say whether there is more */
 const num=v=>{v=Math.max(0,Math.floor(v||0));do{const low=v%16;v=Math.floor(v/16);put(v?1:0,1);put(low,4)}while(v)};
 const q=s.q,f=s.q4||{},sue=f.sue||{};
 put(CODE.VERSION,4);put(SORDER.indexOf(seasonNow),2);num(s.day);num(s.coins);put(s.rank,2);
 put(CODE.flags.length,6);CODE.flags.forEach(([,get])=>put(get(s)?1:0,1));
 /* flowers: found or not, then for each one found whether a Perfect one has been taken */
 let last=0;CODE.flowers.forEach((id,i)=>{if(s.journal[id])last=i+1});
 put(last,7);CODE.flowers.slice(0,last).forEach(id=>{const j=s.journal[id];put(j?1:0,1);if(j)put(j.best==='S'?1:0,1)});
 put(CODE.hats.length,5);CODE.hats.forEach(id=>put(s.hats.includes(id)?1:0,1));put(CODE.hats.indexOf(s.hat)+1,5);
 put(CODE.holes.length,4);CODE.holes.forEach(id=>put(q.holes&&q.holes[id]?1:0,1));
 put(CODE.fish.indexOf(q.fish)+1,2);put(CODE.cat.indexOf(q.cat)+1,2);put(q.stall?1:0,1);put(q.lights||0,2);
 put(f.chest||0,2);put(f.crumble||0,2);num(f.crumbles);num(f.golfWins);
 put(sue.ask?1:0,1);if(sue.ask){put(sue.eye?1:0,1);put(sue.fluff||0,3);put(sue.thread?1:0,1);put(sue.done?1:0,1)}
 put(q.spellDay===s.day?CODE.spells.indexOf(q.spell)+1:0,3);
 num(s.stats.sold);num(Math.round((s.stats.best||0)*20));
 put(s.garden.length?1:0,1);if(s.garden.length)for(let bed=0;bed<9;bed++){const e=s.garden.find(g=>g.i===bed),k=e?CODE.flowers.indexOf(e.id):-1;put(k>=0?1:0,1);if(k>=0){put(k,7);put(e.g==='S'?1:0,1)}}
 let n=BigInt('0b1'+bits),body='';while(n){body=CODE.ABC[Number(n%27n)]+body;n/=27n}
 return body+checkOf(body)}

/* what someone typed, tidied: spaces and dashes do not count, and the usual mix-ups are put right */
const tidyCode=t=>t.toUpperCase().replace(/[\s\-_.]/g,'').replace(/B/g,'8').replace(/S/g,'5').replace(/Z/g,'2').replace(/U/g,'V');
/* gives {save,season}, or a sentence saying what is wrong */
function readCode(typed){const t=tidyCode(typed),body=t.slice(0,-3);
 if(t.length<12)return 'That is too short to be a save code.';
 const odd=[...t].find(c=>!CODE.ABC.includes(c));if(odd)return `Save codes never use "${odd}". Check that letter.`;
 if(checkOf(body)!==t.slice(-3))return 'Something is not quite right. Check each group against your note.';
 let n=0n;for(const c of body)n=n*27n+BigInt(CODE.ABC.indexOf(c));
 const bits=n.toString(2).slice(1);let at=0;
 const get=k=>{if(at+k>bits.length)throw 0;const v=parseInt(bits.slice(at,at+k),2);at+=k;return v};
 const num=()=>{let v=0,m=1,more=1;while(more){more=get(1);v+=get(4)*m;m*=16;if(m>1e9)throw 0}return v};
 try{const version=get(4);if(version>CODE.VERSION)return 'This code is from a newer game. Refresh the page and try again.';if(!version)throw 0;
  const season=SORDER[get(2)],s=fresh(),q=s.q,f=s.q4={apples:0,berries:0,crumbles:0,acorns:0};
  s.day=Math.max(1,num());s.coins=num();s.rank=get(2);
  for(let i=0,k=get(6);i<k;i++)if(get(1)&&CODE.flags[i])CODE.flags[i][2](s);
  for(let i=0,k=get(7);i<k;i++)if(get(1)){const best=get(1)?'S':'B',id=CODE.flowers[i];if(SPI[id])s.journal[id]={n:1,best,cm:SPI[id].cm,day:1}}
  for(let i=0,k=get(5);i<k;i++)if(get(1)&&CODE.hats[i])s.hats.push(CODE.hats[i]);
  s.hat=CODE.hats[get(5)-1]||'auto';
  q.holes={};for(let i=0,k=get(4);i<k;i++)if(get(1)&&CODE.holes[i])q.holes[CODE.holes[i]]=1;
  {const a=get(2),b=get(2);if(a)q.fish=CODE.fish[a-1];if(b)q.cat=CODE.cat[b-1]}
  if(get(1)){q.stall=Math.max(1,s.day-1);s.seen.shop=1}
  {const l=get(2);if(l)q.lights=l}
  {const c=get(2);if(c)f.chest=c;if(c===2)f.chestTold=1}
  {const c=get(2);if(c)f.crumble=c}f.crumbles=num();f.golfWins=num();
  if(get(1))f.sue={ask:1,eye:get(1),fluff:get(3),thread:get(1),done:get(1)};
  {const w=get(3);if(w){q.spell=CODE.spells[w-1];q.spellDay=s.day}}
  s.stats.sold=num();s.stats.best=num()/20;
  if(get(1))for(let bed=0;bed<9;bed++)if(get(1)){const id=CODE.flowers[get(7)],g=get(1)?'S':'B';if(SPI[id])s.garden.push({i:bed,id,g,cm:SPI[id].cm,day:s.day})}
  return{save:s,season}}
 catch(e){return 'That code is not complete. Check that no group is missing.'}}

/* --- the two screens --- */
const codeGroups=c=>c.match(/.{1,4}/g).join(' ').replace(/ (.)$/,'$1');/* a lone last letter is easy to miss */
const codeOpen=()=>!$('code').hidden;
function closeCode(){$('codeIn').blur();$('code').hidden=true}
function openCodeBox(entry){$('codeT').textContent=entry?'Enter a save code':'Your save code';
 $('codeP').textContent=entry?'Type the letters from your note. Spaces do not matter.':'Write it down exactly. To use it, choose "Enter code" on the title screen.';
 $('codeOut').hidden=entry;$('codeIn').hidden=!entry;$('codeMsg').textContent=entry?'':'It keeps your flowers, coins, hats, garden and story. Not your satchel, carried fruit or drawn map.';
 /* a quiet word, only here: a home screen copy is what Safari does not clear out */
 $('codeHome').hidden=entry||!MOBILE||navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
 $('codeGo').textContent=entry?'Load':'Copy';$('codeX').textContent=entry?'Cancel':'Done';$('code').hidden=false;$('code').firstElementChild.scrollTop=0}
function showCode(){S.tday=tday;openCodeBox(false);$('codeOut').textContent=codeGroups(makeCode(S,season))}
function enterCode(){openCodeBox(true);$('codeIn').value='';$('codeIn').focus()}
function loadCode(){const r=readCode($('codeIn').value);if(typeof r==='string'){$('codeMsg').textContent=r;sfx.hmph();return}
 const go=()=>{try{localStorage.setItem('fp64save',JSON.stringify(r.save));localStorage.setItem('fp64as','gus')}catch(e){$('codeMsg').textContent='This browser will not let the game save, so the code cannot be loaded.';$('code').hidden=false;return}
  playAs='gus';applySeason(r.season);begin(false);hint('Your journal is back!',4)};
 closeCode();
 if(hasSave())askSure('Replace your journal?','The journal on this device will be erased and the one from your code put in its place.','Keep this one','Replace it',go);else go()}
async function copyCode(){const t=$('codeOut').textContent;let ok=false;
 try{await navigator.clipboard.writeText(t);ok=true}catch(e){const r=document.createRange();r.selectNodeContents($('codeOut'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);try{ok=document.execCommand('copy')}catch(_){}}
 $('codeMsg').textContent=ok?'Copied!':'Could not copy. Press and hold the code instead.'}
$('codeGo').addEventListener('click',()=>$('codeIn').hidden?copyCode():loadCode());
$('codeX').addEventListener('click',()=>{sfx.close();closeCode()});
$('codeIn').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();loadCode()}else if(e.key==='Escape')closeCode()});

/* the Save button: the game saves by itself, and this says for certain that it has */
function saveNow(){S.tday=tday;save(true);
/* ask the browser to keep it even when short of space; it is free to say no */
try{navigator.storage.persist().catch(()=>{})}catch(e){}let ok=false;try{ok=localStorage.getItem('fp64save')===JSON.stringify(S)}catch(e){}sfx[ok?'ok':'hmph']();return ok}

document.head.appendChild(document.createElement('style')).textContent=`
#code{position:fixed;inset:0;z-index:9;display:flex;align-items:flex-start;justify-content:center;padding:max(12px,env(safe-area-inset-top)) 12px 12px;background:rgba(30,18,12,.6);touch-action:pan-y}
#code .box{width:min(440px,100%);max-height:100%;overflow-y:auto;padding:16px 18px;background:var(--l-paper);color:var(--l-ink);text-align:center;touch-action:pan-y}
#code h3{margin:0 0 6px;font-weight:800;font-size:21px;color:var(--l-heading)}
#code p{margin:0 0 10px;font-weight:700;font-size:15px}
#codeOut,#codeIn{display:block;width:100%;margin:0 0 10px;padding:10px 8px;border:2px solid var(--l-ink);border-radius:12px;background:#fff;color:var(--l-ink);font:700 22px/1.5 ui-monospace,Menlo,monospace;letter-spacing:1px;word-spacing:6px;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default}
#codeIn{text-transform:uppercase;resize:none;font-size:20px;height:120px}
#codeHome{font-size:13px!important;color:var(--l-small)}
@media(orientation:landscape) and (max-height:500px){#code{padding-top:8px}#code .box{width:min(520px,100%);padding:8px 16px 12px}#code h3{font-size:18px;margin-bottom:2px}#code p{font-size:13px;margin-bottom:6px}#codeHome{font-size:12px!important}
#codeOut,#codeIn{margin-bottom:6px;padding:6px 8px;font-size:18px}#codeIn{height:66px}.cf button{min-height:40px}}
#codeMsg:empty{display:none}
.cf{display:flex;gap:10px}.cf button{flex:1;min-height:46px;border:2px solid var(--l-ink);border-radius:999px;background:#fff;color:var(--l-ink);box-shadow:0 2px 0 var(--l-ink);font-size:17px}
#codeGo{background:var(--l-accent);color:#fff}`;
