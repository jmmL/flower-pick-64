/* ===== urchin shells: what is left of an urchin, bare of spines, lying on the reef =====
   A collection of its own, not flowers: they are not in the journal's count, cannot be sold or planted, and
   nothing needs them. A few wash up each day. S.q.shellDay is the day they came, S.q.shellsHere the ones still
   lying there as [spot, kind], and S.q.shells how many have been collected of each kind. */
const SHELLS={
 g:{name:'Green Urchin Shell',lat:'Paracentrotus lividus',col:'#8fbf6a',dark:'#5c8c48',bead:'#e2f2c4',chance:.83,desc:'Light as an eggshell once the spines have dropped off.'},
 p:{name:'Pink Urchin Shell',lat:'Echinus melo',col:'#f07888',dark:'#c23c54',bead:'#ffdcd8',chance:.15,desc:'Rosy as the inside of a seashell. Not one you see every day.'},
 v:{name:'Purple Urchin Shell',lat:'Sphaerechinus granularis',col:'#9a62d0',dark:'#62349c',bead:'#ecd8ff',chance:.02,desc:'Hardly anybody ever finds one of these.'}};
/* open sand, clear of the live urchins (which prick), the seaweeds and the rocks */
const SHELL_SPOTS=[[-3.2,1.2],[3.8,-2.2],[-1,6],[-5.8,3.2],[1.2,-4.4],[4.6,6],[-2.6,-6],[.2,-1.4],[-6.4,-6.6],[6.6,-2]];
const shellKind=r=>r<SHELLS.v.chance?'v':r<SHELLS.v.chance+SHELLS.p.chance?'p':'g';

/* a flattened dome in ten stripes, each wide one with two rows of little beads, and a hole on top */
function shellGeo(k){const s=SHELLS[k],R_=.4,H=.6,g=new T.SphereGeometry(R_,40,16,0,Math.PI*2,0,Math.PI*.58).scale(1,H,1),p=g.attributes.position,col=[],C=new T.Color();
for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i));C.set(Math.floor((a/(Math.PI*2)+1)*20+.5)%4===0?s.dark:s.col);col.push(C.r,C.g,C.b)}
g.setAttribute('color',new T.Float32BufferAttribute(col,3));
const parts=[g,tint(new T.CircleGeometry(.085,12).rotateX(-Math.PI/2).translate(0,R_*H+.004,0),0x3a2a22),tint(new T.TorusGeometry(.09,.022,5,14).rotateX(Math.PI/2).translate(0,R_*H-.004,0),s.bead)];
for(let m=0;m<10;m++)for(const side of[-.11,.11])for(let j=1;j<6;j++){const a=m/10*Math.PI*2+side+.31,t=.2+j*.25,r=Math.sin(t)*R_;
parts.push(tint(Sph(.022+.008*Math.sin(t),5,4).translate(Math.cos(a)*r,Math.cos(t)*R_*H,Math.sin(a)*r),s.bead))}
return merge(parts)}
/* one of each kind ready at every place a shell can lie in a day, and they are only shown and hidden */
const SHELL_M=L(0xffffff,{vertexColors:true}),SHELL_G={};
for(const k in SHELLS)SHELL_G[k]=shellGeo(k);
const shellMesh=k=>{const m=M(SHELL_G[k],SHELL_M);shad(m);return m};
const shellSlots=[0,1,2].map(()=>{const o={g:new T.Group(),m:{}};for(const k in SHELLS){o.m[k]=shellMesh(k);o.g.add(o.m[k])}o.g.visible=false;reefG.add(o.g);return o});

const shellsHere=()=>S.q.shellsHere||[];
function washUpShells(){if(S.q.shellDay===S.day)return;S.q.shellDay=S.day;
const free=SHELL_SPOTS.map((_,i)=>i),n=2+(Math.random()<.5?1:0);
S.q.shellsHere=Array.from({length:n},()=>[free.splice(Math.random()*free.length|0,1)[0],shellKind(Math.random())])}
function showShells(){shellSlots.forEach((o,i)=>{const e=shellsHere()[i];o.g.visible=!!e;if(!e)return;
const s=SHELL_SPOTS[e[0]],q=rAt(s[0],s[1]);o.g.position.set(q.x,RF.floor+.05,q.z);o.g.rotation.set(.12,e[0]*2.1,.08);for(const k in o.m)o.m[k].visible=k===e[1]})}
{let was=false;perFrame.push(()=>{const on=area==='reef';if(on&&!was){washUpShells();showShells();save()}was=on})}

/* --- the picture for the card and the journal --- */
function drawShell(c,k){const s=SHELLS[k],g=c.getContext('2d'),w=c.width;g.setTransform(w/100,0,0,w/100,0,0);g.clearRect(0,0,100,100);
g.lineWidth=3;g.strokeStyle='#4a2e20';g.fillStyle=s.col;g.beginPath();g.ellipse(50,54,40,33,0,0,Math.PI*2);g.fill();g.save();g.clip();
for(let m=-2;m<=2;m++){g.strokeStyle=s.dark;g.lineWidth=5-Math.abs(m);g.beginPath();g.moveTo(50,32);g.quadraticCurveTo(50+m*25,42,50+m*19,90);g.stroke();
g.fillStyle=s.bead;for(let j=1;j<6;j++){const t=j/6,u=1-t;for(const d of[-5,5]){const x=u*u*50+2*u*t*(50+m*25)+t*t*(50+m*19)+d*(.3+t*(1-Math.abs(m)*.2)),y=u*u*32+2*u*t*42+t*t*90;g.beginPath();g.arc(x,y,2,0,7);g.fill()}}}
g.restore();g.strokeStyle='#4a2e20';g.lineWidth=3;g.beginPath();g.ellipse(50,54,40,33,0,0,Math.PI*2);g.stroke();
g.fillStyle='#3a2a22';g.strokeStyle=s.bead;g.beginPath();g.ellipse(50,30,8,4.5,0,0,Math.PI*2);g.fill();g.stroke()}

/* --- picking one up: he ducks for it as he does for a seaweed --- */
let shellDive=null,shellHeld=null;
{const base=updNear;updNear=()=>{base();if(area!=='reef'||mode!=='play')return;let best=null,s=near&&near.k==='flower'?near.s:1;
shellsHere().forEach((e,i)=>{const q=shellSlots[i].g.position,d=Math.hypot(q.x-pl.x,q.z-pl.z)/1.9;if(d<s){s=d;best=e}});
if(best){near={k:'shell',s,e:best};setLabels()}}}
{const base=setLabels;setLabels=()=>{base();if(area!=='reef'||mode!=='play'||!near||near.k!=='shell')return;$('la').textContent=labA='Pick'}}
{const base=act;act=()=>{if(area!=='reef'||mode!=='play'||!near||near.k!=='shell')return base();
const e=near.e,q=shellSlots[shellsHere().indexOf(e)].g.position;mode='busy';tgt=null;pl.vx=pl.vz=0;pl.ang=Math.atan2(q.x-pl.x,q.z-pl.z)||pl.ang;sfx.dive();
dive={t:0,len:1.1,f:e};shellDive={e,d:dive}}}
/* reef.js sets got on the dive when he reaches the bottom; a prickle or a new season swaps the dive for another */
perFrame.push(()=>{if(!shellDive)return;const{e,d}=shellDive;if(d.got){shellDive=null;takeShell(e)}else if(dive!==d)shellDive=null});

function takeShell(e){const i=shellsHere().indexOf(e);if(i<0)return;const k=e[1],s=SHELLS[k],have=S.q.shells||(S.q.shells={}),first=!have[k];
have[k]=(have[k]||0)+1;S.q.shellsHere.splice(i,1);showShells();
mode='card';pl.vx=pl.vz=0;tgt=null;marker.visible=false;pl.pose='show';
shellHeld=shellMesh(k);shellHeld.position.set(0,HERO===GUS?.1:.4,0);shellHeld.rotation.x=.5;(HERO===GUS?GUS.held:ERI.hold).add(shellHeld);
drawShell($('cic'),k);$('cnew').hidden=!first;$('cname').textContent=s.name;$('clat').textContent=s.lat;$('cstars').textContent='';
$('cgrade').textContent=have[k]===1?'Your first':`You have ${have[k]}`;$('cnote').textContent=first?s.desc:'';
$('card').hidden=false;sfx.get(k==='v'?4:k==='p'?3:1,first);burst(pl.x,pl.y+2.6,pl.z,[s.col,0xfff6d0],18,{spd:2.5,up:4});save(true)}
{const base=closeCard;closeCard=()=>{if(shellHeld){shellHeld.parent&&shellHeld.parent.remove(shellHeld);shellHeld=null}base()}}

/* --- the collection, under Club in the journal: only the kinds that have been found are shown --- */
{const base=renderClub;renderClub=(grid,det)=>{base(grid,det);const have=S.q.shells;if(!have)return;const w=grid.querySelector('.club'),h=document.createElement('h3'),row=document.createElement('div');
h.textContent='Shell collection';row.className='shells';
for(const k in SHELLS)if(have[k]){const d=document.createElement('div'),c=document.createElement('canvas');c.width=c.height=104;drawShell(c,k);d.append(c,`${SHELLS[k].name.replace(' Urchin Shell','')} × ${have[k]}`);row.appendChild(d)}
const at=w.querySelector('.badges').nextSibling;w.insertBefore(h,at);w.insertBefore(row,at)}}
document.head.appendChild(document.createElement('style')).textContent='.shells{display:flex;gap:14px;flex-wrap:wrap}.shells div{display:flex;flex-direction:column;align-items:center}.shells canvas{width:52px;height:52px}';
