/* ===== settings, "are you sure?", the scrapbook map and lists that scroll ===== */

/* a question before anything that cannot be taken back. The safe answer is the one already chosen */
let sure=null,sureSel=false,sureAt=0;
function surePick(yes){sureSel=yes;$('sureYes').classList.toggle('sel',yes);$('sureNo').classList.toggle('sel',!yes)}
function askSure(title,text,no,yes,f){sure=f;sureAt=performance.now();$('sureT').textContent=title;$('sureP').textContent=text;$('sureNo').textContent=no;$('sureYes').textContent=yes;surePick(false);$('sure').hidden=false}
function sureEnd(yes){/* a double tap must not answer before the question has been read */if(yes&&performance.now()-sureAt<400)return;const f=sure;sure=null;$('sure').hidden=true;sfx[yes?'ok':'close']();if(yes&&f)f()}
const sureAct=()=>sureEnd(sureSel);
$('sureNo').addEventListener('click',()=>sureEnd(false));$('sureYes').addEventListener('click',()=>sureEnd(true));

function toggleSound(){muted=!muted;audioSession();if(master)master.gain.value=muted?0:.8;try{localStorage.setItem('fp64mute',muted?'1':'0')}catch(e){}}

function renderSettings(grid,det){const w=document.createElement('div');w.className='sets';
const add=(t,f)=>{const b=document.createElement('button');b.textContent=t;b.addEventListener('click',f);w.appendChild(b)};
const note=document.createElement('p');note.className='mapnote';note.textContent='Your journal saves itself as you play.';det.hidden=true;
add('Get a save code',showCode);
add('Sound: '+(muted?'Off':'On'),()=>{toggleSound();sfx.ok();renderJournal()});
{const next=nextSeason();add('Season: '+SNAME[season],()=>askSure(`Change to ${SNAME[next].toLowerCase()}?`,'The whole island changes, and so do its flowers. Your journal is kept.',`Stay in ${SNAME[season].toLowerCase()}`,'Change',()=>{applySeason(next);renderJournal()}))}
if(S.ng||readSave('plus'))add(S.ng?'Switch to first game':'Switch to New Game+',()=>{S.tday=tday;save();if(!hasSave()){note.textContent='This browser will not let the game save, so leaving now would lose your journal.';return}setSlot(S.ng?'':'plus');location.reload()});
add('Back to title screen',()=>{S.tday=tday;save();if(!hasSave()){note.textContent='This browser will not let the game save, so leaving now would lose your journal.';return}location.reload()});
w.appendChild(note);grid.appendChild(w)}

/* --- the map: a page that draws itself in as you walk about --- */
/* S.q.map is one character for each square of ground, '1' once you have been near it */
const MAP={cell:4,n:32,see:11},mapSeen=()=>{if(!S.q.map||S.q.map.length!==MAP.n*MAP.n){S.q.map='0'.repeat(MAP.n*MAP.n);
 /* an older journal already knows its way to the burrows it has found */
 mapReveal(BASE.x,BASE.z);TUN.forEach(t=>{if(t.id!=='cave'&&holeKnown(t))mapReveal(t.x,t.z)})}return S.q.map};
const mapXZ=i=>(i+.5)*MAP.cell-MAP.n*MAP.cell/2,mapI=v=>clamp(Math.floor(v/MAP.cell+MAP.n/2),0,MAP.n-1);
function mapReveal(x,z){const a=S.q.map.split(''),r=MAP.see;let changed=false;
for(let i=mapI(x-r);i<=mapI(x+r);i++)for(let j=mapI(z-r);j<=mapI(z+r);j++){const k=j*MAP.n+i;if(a[k]==='0'&&Math.hypot(mapXZ(i)-x,mapXZ(j)-z)<=r){a[k]='1';changed=true}}
if(changed)S.q.map=a.join('')}
const mapKnows=(x,z)=>mapSeen()[mapI(z)*MAP.n+mapI(x)]==='1';
{let last=null,book=null;perFrame.push(()=>{if(mode!=='play'||area!=='top')return;
 /* the secret garden is only drawn once you have been inside its walls */
 if(!S.q.walled&&Math.abs(pl.x-GARDENAT.x)<4.6&&Math.abs(pl.z-GARDENAT.z)<5.6)S.q.walled=1;
 mapSeen();if(book===S&&last&&Math.hypot(pl.x-last.x,pl.z-last.z)<2)return;book=S;last={x:pl.x,z:pl.z};mapReveal(pl.x,pl.z)})}
/* the map is turned the same way as the camera: up the page is ahead of you */
const MAPW=720,MAPR=57,mapPt=(x,z)=>[(x*CYc-z*CYs)/MAPR*MAPW/2+MAPW/2,(x*CYs+z*CYc)/MAPR*MAPW/2+MAPW/2],mapS=d=>d/MAPR*MAPW/2;
function drawMap(c){const g=c.getContext('2d'),ink='#6b4a34',winter=season==='winter';g.clearRect(0,0,MAPW,MAPW);g.lineJoin=g.lineCap='round';
const path=(pts,close)=>{g.beginPath();pts.forEach(([x,z],i)=>g[i?'lineTo':'moveTo'](...mapPt(x,z)));if(close)g.closePath()};
const coast=out=>Array.from({length:120},(_,i)=>{const a=i/120*Math.PI*2,r=coastR(a)+out;return[Math.cos(a)*r,Math.sin(a)*r]});
const dot=(x,z,r,fill,line=2.5)=>{const[u,v]=mapPt(x,z);g.beginPath();g.arc(u,v,mapS(r),0,7);g.fillStyle=fill;g.fill();if(line){g.lineWidth=line;g.strokeStyle=ink;g.stroke()}};
path(coast(SAND),true);g.fillStyle=winter?'#e8e6e0':'#efd9a4';g.fill();g.lineWidth=3;g.strokeStyle=ink;g.stroke();
path(coast(0),true);g.fillStyle=winter?'#f7f4ee':'#b9d182';g.fill();g.lineWidth=2;g.stroke();
dot(MOOR.x,MOOR.z,MOOR.r,winter?'#e6e0e4':'#c4a2b4',0);
path(STREAM);g.lineWidth=mapS(2.6);g.strokeStyle=ink;g.stroke();g.lineWidth=mapS(2.6)-4;g.strokeStyle='#8fc4d4';g.stroke();
dot(HILL.x,HILL.z,HILL.r,winter?'#ece8e0':'#a4c070');dot(HILL.x,HILL.z,HILL.r*.5,winter?'#f4f1ea':'#b4cc80',2);
dot(POND.x,POND.z,POND.r,'#8fc4d4');
[256,263,271,279,286].forEach(d=>{const p=shoreAt(d,3.4);dot(p.x,p.z,1.3,'#8fc4d4')});
const walled=(x,z)=>Math.abs(x-GARDENAT.x)<13&&Math.abs(z-GARDENAT.z)<10;
TREES.forEach(t=>{if(S.q.walled||!walled(t.x,t.z))dot(t.x,t.z,1.25,winter?'#8fae98':'#6f9a55',2)});
if(S.q.walled){path([[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[GARDENAT.x+a*5,GARDENAT.z+b*6]),true);g.fillStyle='#d8d0b8';g.fill();g.lineWidth=5;g.strokeStyle=ink;g.stroke();
 [[-2,-2,'#d9776a'],[1,1,'#c8a0d0'],[2,-3,'#f2c25c'],[-1,3,'#fff6e0']].forEach(([x,z,f])=>dot(GARDENAT.x+x,GARDENAT.z+z,.7,f,1.5))}
dot(OAK.x,OAK.z,3.4,winter?'#8fae98':'#5d8a45',3);
dot(ROCK.x,ROCK.z,1.9,'#b5a994');
/* little buildings */
const house=(x,z,w,roof)=>{const[u,v]=mapPt(x,z),s=mapS(w);g.fillStyle='#fbefd6';g.strokeStyle=ink;g.lineWidth=2.5;g.fillRect(u-s/2,v-s*.2,s,s*.6);g.strokeRect(u-s/2,v-s*.2,s,s*.6);g.beginPath();g.moveTo(u-s*.65,v-s*.2);g.lineTo(u,v-s*.75);g.lineTo(u+s*.65,v-s*.2);g.closePath();g.fillStyle=roof;g.fill();g.stroke()};
house(COT.x,COT.z,5,'#d8b260');house(STALL.x,STALL.z,2.2,'#e8845f');
{const[u,v]=mapPt(BASE.x,BASE.z),s=mapS(2);g.fillStyle='#d9776a';g.fillRect(u-s/2,v-s/2,s,s);g.fillStyle='#f7e8cf';g.fillRect(u-s/2,v-s/2,s/2,s/2);g.fillRect(u,v,s/2,s/2);g.strokeRect(u-s/2,v-s/2,s,s)}
path([[GARDEN.x-1.6,GARDEN.z-1.6],[GARDEN.x+1.6,GARDEN.z-1.6],[GARDEN.x+1.6,GARDEN.z+1.6],[GARDEN.x-1.6,GARDEN.z+1.6]],true);g.fillStyle='#a87b55';g.fill();g.stroke();
TUN.forEach(t=>{if(t.id!=='cave'&&holeKnown(t))dot(t.x,t.z,.9,'#3a241a',0)});
/* only the parts you have walked past stay on the page */
const mask=document.createElement('canvas');mask.width=mask.height=MAPW;const m=mask.getContext('2d'),seen=mapSeen();
for(let j=0;j<MAP.n;j++)for(let i=0;i<MAP.n;i++)if(seen[j*MAP.n+i]==='1'){const[u,v]=mapPt(mapXZ(i),mapXZ(j)),r=mapS(MAP.cell*1.15),q=m.createRadialGradient(u,v,r*.55,u,v,r);q.addColorStop(0,'#000');q.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=q;m.fillRect(u-r,v-r,r*2,r*2)}
g.globalCompositeOperation='destination-in';g.drawImage(mask,0,0);g.globalCompositeOperation='source-over';
/* handwritten names, once you have been there */
g.font=`700 30px ${STYLE.journal.hand},cursive`;g.textAlign='center';g.textBaseline='middle';
const name=(t,x,z,dy=0,show=mapKnows(x,z))=>{if(!show)return;const[u,v]=mapPt(x,z);g.lineWidth=7;g.strokeStyle='rgba(255,248,231,.92)';g.strokeText(t,u,v+dy);g.fillStyle='#3a241a';g.fillText(t,u,v+dy)};
name('Cottage',COT.x,COT.z,-34);name('Great Oak',OAK.x,OAK.z,42);name('Pond',POND.x,POND.z,38);name('The Hill',HILL.x,HILL.z);name('Oak Wood',4,-26);name('Orchard',-28,9,20);
name('Far Rock',ROCK.x,ROCK.z,-28);name('Heather Moor',MOOR.x-3,MOOR.z-2);name('Rock Pools',shoreAt(271,0).x,shoreAt(271,0).z,mapS(6));name('The Cove',BEACH.x,BEACH.z,-24);
name('Coral Reef',BAY.x,BAY.z,-20,!!S.q.dived);
name('Secret Garden',GARDENAT.x,GARDENAT.z,-mapS(7),!!S.q.walled);
if(area==='top'){const[u,v]=mapPt(pl.x,pl.z);g.beginPath();g.arc(u,v,13,0,7);g.fillStyle='#e8553c';g.fill();g.lineWidth=5;g.strokeStyle='#fffdf6';g.stroke();g.lineWidth=2;g.strokeStyle=ink;g.beginPath();g.arc(u,v,16,0,7);g.stroke()}}
function renderMap(grid){const c=document.createElement('canvas');c.id='jmap';c.width=c.height=MAPW;drawMap(c);grid.appendChild(c);
const p=document.createElement('p');p.className='mapnote';p.textContent=area==='top'?'The red dot is you. Walk about to draw more.':area==='reef'?'You are out swimming. The map shows the island.':'You are underground. The map shows the island above.';grid.appendChild(p)}

/* lists that carry on past the bottom (or top) fade out there, so you know to scroll */
{const lists=['dopts','sgrid','jgrid','jdet','mgo'].map($);let t=0;const mark=el=>{const up=el.scrollTop>4,down=el.scrollHeight-el.scrollTop-el.clientHeight>4;el.classList.toggle('more-up',up);el.classList.toggle('more-down',down)};
lists.forEach(el=>el.addEventListener('scroll',()=>mark(el),{passive:true}));
perFrame.push(dt=>{t-=dt;if(t>0)return;t=.15;lists.forEach(el=>{if(el.clientHeight)mark(el)})})}

document.head.appendChild(document.createElement('style')).textContent=`
.more-down{-webkit-mask-image:linear-gradient(#000 calc(100% - 26px),transparent);mask-image:linear-gradient(#000 calc(100% - 26px),transparent)}
.more-up{-webkit-mask-image:linear-gradient(transparent,#000 20px);mask-image:linear-gradient(transparent,#000 20px)}
.more-up.more-down{-webkit-mask-image:linear-gradient(transparent,#000 30px,#000 calc(100% - 26px),transparent);mask-image:linear-gradient(transparent,#000 30px,#000 calc(100% - 26px),transparent)}
.jtabs{flex-wrap:nowrap;gap:5px}.jtabs button{flex:1 1 auto;padding-left:4px;padding-right:4px;white-space:nowrap}
#jSet[aria-pressed=true]{background:var(--l-accent);color:#fff}
.sets{grid-column:1/-1;display:flex;flex-direction:column;gap:9px;padding:4px 2px;font-family:var(--l-font)}
.sets button{min-height:44px;border:2px solid var(--l-ink);border-radius:999px;background:var(--l-paper);color:var(--l-ink);box-shadow:0 2px 0 var(--l-ink);font-size:17px}
#jmap{grid-column:1/-1;justify-self:center;width:min(100%,56vh);height:auto;aspect-ratio:1;background:var(--l-card);border-radius:4px;box-shadow:0 1px 1px rgba(58,36,26,.3),0 3px 7px rgba(58,36,26,.14)}
.mapnote{grid-column:1/-1;margin:0;text-align:center;color:var(--l-ink);font:700 18px/1.1 ${STYLE.journal.hand},cursive}
/* two rows of three flowers at a time on a phone */
@media(max-width:600px),(max-height:500px){
#jgrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 8px;min-height:272px}
.jc{min-height:112px;padding:4px 2px;font-size:16px}.jc canvas{width:54px;height:54px}.jc .st{font-size:11px}.jc .ss{font-size:13px}}
@media(max-width:600px) and (orientation:portrait){#jdet{height:auto;max-height:none;min-height:56px;flex:0 1 150px}#jdet .art{width:64px;height:64px}}
@media(max-height:600px) and (orientation:portrait){#jgrid{min-height:232px}.jc{min-height:94px}.jc canvas{width:42px;height:42px}.jp.box{gap:5px}.jh h2{font-size:26px}.jtabs button,.jf button{min-height:36px;padding-top:3px;padding-bottom:3px}}
@media(orientation:landscape) and (max-height:500px){#jgrid{min-height:0;gap:10px 8px}.jc{min-height:96px}.jc canvas{width:44px;height:44px}#jgrid[data-tab=ma],#jgrid[data-tab=se]{grid-area:3/1/4/3}.jp:has(#jgrid[data-tab=ma]) .jf,.jp:has(#jgrid[data-tab=se]) .jf{grid-column:1/-1}.jf{flex-wrap:nowrap}.jf button{white-space:nowrap;padding-left:10px;padding-right:10px}.sets{display:grid;grid-template-columns:1fr 1fr;align-content:start;gap:8px}.sets .mapnote{grid-column:1/-1}#jmap{width:min(100%,58vh)}.mapnote{font-size:16px}.jtabs button,.jf button{min-height:36px}}
#sure{position:fixed;inset:0;z-index:10;display:grid;place-items:center;padding:14px;background:rgba(30,18,12,.55)}
#sure .box{width:min(360px,100%);padding:18px 20px;background:var(--l-paper);color:var(--l-ink);text-align:center}
#sure h3{margin:0 0 8px;font-weight:800;font-size:21px;color:var(--l-heading)}
#sure p{margin:0 0 16px;font-weight:700;font-size:16px}
.sf{display:flex;flex-direction:column;gap:10px}
.sf button{min-height:48px;border:2px solid var(--l-ink);border-radius:999px;background:#fff;color:var(--l-ink);box-shadow:0 2px 0 var(--l-ink);font-size:17px}
#sureYes{color:var(--l-heading)}
.sf button.sel{background:var(--l-accent);color:#fff}`;
