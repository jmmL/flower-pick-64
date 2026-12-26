/* ===== Perfect flowers, New Game+ =====
   A Grand Naturalist collects a Perfect one of every flower: S.journal[id].best==='S'. A bud that will be
   Perfect glints gold while it opens, so it is worth waiting for, and any flower that can be planted turns
   Perfect if it is watered on three different days. */
const perfectCount=()=>Object.values(S.journal).filter(j=>j.best==='S').length;
const WATER_DAYS=3;

{const before=sparkle;sparkle=(f,dt)=>{before(f,dt);
 if(!S.ng||f.garden||!f.perfect||f.bloom>=1||Math.hypot(f.x-pl.x,f.z-pl.z)>(area==='reef'?8:12))return;
 if(Math.random()<dt*1.4)burst(f.x+rand(-.2,.2),f.y+f.sp.hy*f.sc+rand(.1,.35),f.z+rand(-.2,.2),SHINE.perfect,1,{k:'shine',spd:.1,up:.5,life:.6,g:.5,sz:.42});
 if(!S.seen.budp&&mode==='play'&&hintT<=0&&Math.hypot(f.x-pl.x,f.z-pl.z)<6){S.seen.budp=1;save();hint('That bud is glinting gold. Wait until it opens fully, then pick it.',6)}}}

/* called when a planted flower is watered (tendAt, game2.js) */
function waterPerfect(e,spot){if(!S.ng||e.g==='S'||e.wet===S.day)return;
 e.wet=S.day;e.n=(e.n||0)+1;const name=SPI[e.id].name,x=spot.x,z=spot.z;
 if(e.n<WATER_DAYS){save(true);hint(`${name}: watered on ${e.n} of ${WATER_DAYS} days.`,4);return}
 e.g='S';const j=S.journal[e.id]||(S.journal[e.id]={n:1,best:'B',cm:e.cm,day:S.day});j.best='S';
 if(spot.f){spot.f.perfect=true;spot.f.bloom=1}
 save(true);sfx.magic();burst(x,1.2,z,[SHINE.perfect,0xfff6d0],30,{spd:1.8,up:3});banner('Perfect!',`Your ${name} has a gold star`)}
const waterNote=e=>!S.ng||e.g==='S'?'':` Watered on ${e.n||0} of ${WATER_DAYS} days.`;

/* gold stars in the journal */
const howPerfect=s=>s.sea?'Watch for a bud that glints gold, and pick it once it is wide open.':'Watch for a bud that glints gold, or plant one and water it on three different days.';
{const before=renderJournal;renderJournal=()=>{before();if(!S.ng)return;
 const n=document.createElement('span');n.id='jperfect';n.textContent=` · ${perfectCount()} Perfect`;$('jcount').appendChild(n);
 if(jTab!=='fl')return;const list=flowerList();
 [...$('jgrid').children].forEach((d,i)=>{const s=list[i],j=s&&S.journal[s.id];if(!j||j.best!=='S')return;const b=document.createElement('i');b.className='pf';b.textContent='★';b.title='Perfect';d.appendChild(b)});
 const s=list[jSel],j=s&&S.journal[s.id];if(!j)return;
 const line=document.createElement('div');line.className='pfline';line.textContent=j.best==='S'?'★ You have a Perfect one.':'No Perfect one yet. '+howPerfect(s);const br=$('jdet').querySelector('br');$('jdet').insertBefore(line,br&&br.nextSibling)}}
document.head.appendChild(document.createElement('style')).textContent=`.jc{position:relative}.pf{position:absolute;top:1px;right:5px;font:normal 900 20px sans-serif;color:#f2b51c;-webkit-text-stroke:1.5px #3a241a;pointer-events:none}
.pfline{margin-top:5px;font-weight:800}`;
