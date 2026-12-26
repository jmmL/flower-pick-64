/* ===== the hatstand: an old-fashioned one by the cottage, with a chest of hats beside it.
   It arrives with his first bought hat. Four hats hang on the stand (S.q.stand says which, and he can change them);
   the rest are tumbling out of the chest. The hat he has on is in neither. A there swaps hats. ===== */
{const at=cot(-5.9,2),g=new T.Group(),held=new T.Group(),snow=new T.Group(),wood=L(0x7a4a2a),dark=L(0x55331d),brass=L(0xd9a441),white=L(0xfbf8f2);
const CHEST=-1.45;/* how far to the left of the pole the chest sits */
const colAt=[[0,0,.4],[CHEST,.35,.6]].map(([x,z,r])=>{const p=rvA(at.x,at.z,x,z),c={x:p.x,z:p.z,r,off:1};cols.push(c);return c});
/* the stand: a turned pole on four splayed feet, two pairs of curling hooks and a knob on top */
const tube=(pts,r,m)=>prop(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),14,r,7),m,0,0,0);
prop(g,new T.CylinderGeometry(.065,.085,2.5,10),wood,0,1.4,0);
for(const[y,r]of[[.55,.12],[1.3,.11],[2.2,.1]])prop(g,Sph(r,12,8),dark,0,y,0).scale.y=.7;
prop(g,Sph(.12,12,10),dark,0,2.72,0);
for(let k=0;k<4;k++){const a=k*Math.PI/2+.5,c=Math.cos(a),n=Math.sin(a);tube([[0,.55,0],[c*.2,.34,n*.2],[c*.42,.08,n*.42],[c*.6,.06,n*.6]],.05,dark);prop(g,Sph(.07,8,6),dark,c*.6,.06,n*.6)}
/* where the four hats rest: x, height, how far forward */
const HOOKS=[[-.6,2.35,.08],[.6,2.35,.08],[-.66,1.5,.32],[.66,1.5,.32]];
for(const[x,y,z]of HOOKS){tube([[0,y-.38,0],[x*.45,y-.34,z*.5],[x*.85,y-.2,z*.9],[x,y,z]],.035,wood);prop(g,Sph(.065,10,8),brass,x,y,z);prop(snow,Sph(.08,8,6),white,x,y+.05,z).scale.y=.45}
prop(snow,Sph(.13,10,6),white,0,2.82,0).scale.y=.4;
/* the chest, open, with its lid leaning back */
{const box=(w,h,d,m,x,y,z)=>prop(g,new T.BoxGeometry(w,h,d),m,CHEST+x,y,.35+z);
box(1.1,.08,.72,dark,0,.06,0);for(const z of[-.34,.34])box(1.1,.46,.07,wood,0,.31,z);for(const x of[-.52,.52])box(.07,.46,.62,wood,x,.31,0);
for(const x of[-.36,.36])box(.09,.5,.77,dark,x,.3,0);box(.16,.14,.05,brass,0,.4,.4);
const lid=box(1.1,.09,.72,wood,0,.83,-.57);lid.rotation.x=1.9;for(const x of[-.36,.36]){const b=box(.09,.11,.75,dark,x,.83,-.57);b.rotation.x=1.9}}
/* hats in the chest: x from its middle, height, forward, lean sideways, lean forward. Heaped inside first, then over the side */
const HEAP=[[-.22,.55,-.05,.3,.25],[.26,.55,.05,-.35,.2],[.02,.68,-.15,.1,-.1],[-.68,.22,.45,.9,.2],[.3,.12,.72,-.3,.35],[-.25,.1,.78,.2,-.3],[.05,.55,.32,-.1,.75]];
g.add(held,snow);g.position.set(at.x,0,at.z);g.rotation.y=CYAW;g.visible=false;shad(g,true);ao(g,0,0,.8,.8,.4);ao(g,CHEST,.35,.9,.65,.4);scene.add(g);weld(g,[held,snow]);weld(snow);

/* every hat Gus has: the free one first, then the bought ones in the order he got them */
const free=()=>season==='winter'?'beanie':'straw';
const owned=()=>['auto',...S.hats.filter(id=>GUS.hats[id])];
const nameOf=id=>id==='auto'?(season==='winter'?'Woolly beanie':'Straw hat'):(HAT_LIST.find(h=>h.id===id)||{n:'Hat'}).n;
/* which four hang on the stand. When he changes hats, here or at the stall, the one he took off
   goes to the place the new one left, or to a free hook, or else into the chest */
const arrange=()=>{const have=owned();if(!S.q.stand)S.q.stand=have.filter(id=>id!==S.hat).slice(0,HOOKS.length);
const up=S.q.stand;for(let i=0;i<up.length;i++)if(up[i]&&!have.includes(up[i]))up[i]=null;
if(worn!==null&&worn!==S.hat&&have.includes(worn)&&!up.includes(worn)){let i=up.indexOf(S.hat);if(i<0)i=up.indexOf(null);if(i<0&&up.length<HOOKS.length)i=up.length;if(i>=0)up[i]=worn}
for(let i=0;i<up.length;i++)if(up[i]===S.hat)up[i]=null;worn=S.hat;return up};
let worn=null,shown='',made=[];
function hang(id,x,y,z,lx,lz,size,sit){const k=id==='auto'?free():id,c=GUS.hats[k].clone();
c.visible=true;c.position.set(0,0,0);c.rotation.set(0,0,0);c.scale.setScalar(size);const box=new T.Box3().setFromObject(c);
c.position.set(x,y-(sit?k==='bee'?0:box.min.y:0),z);c.rotation.set(lz,0,lx);held.add(c)}
function fill(){made.forEach(o=>o.geometry.dispose());held.clear();const up=S.q.stand;
up.forEach((id,i)=>{if(id){const[x,y,z]=HOOKS[i];hang(id,x,y+.02,z,-x*.2,-.15,.66,true)}});
owned().filter(id=>id!==S.hat&&!up.includes(id)).forEach((id,i)=>{if(i>=HEAP.length)return;const[x,y,z,lx,lz]=HEAP[i];hang(id,CHEST+x,y,.35+z,lx,lz,.56,false)});
held.traverse(o=>{if(o.isMesh)o.castShadow=!o.material.transparent});
made=weld(held)}
perFrame.push(()=>{const on=S.hats.length>0,key=on?[S.hats,S.hat,free(),S.q.stand].join('|'):'';if(key===shown&&(!on||S.q.stand))return;
g.visible=on;colAt.forEach(c=>c.off=on?0:1);if(!on){shown=key;worn=null;return}
arrange();shown=[S.hats,S.hat,free(),S.q.stand].join('|');
flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-at.x,f.z-at.z)<3){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});fill()});
onSeason.push(s=>{snow.visible=s==='winter'});
{const before=clearOf;clearOf=(x,z,pad)=>(colAt[0].off||Math.hypot(x-at.x,z-at.z)>pad+2.6)&&before(x,z,pad)}

const opt=(id,r)=>({t:nameOf(id),r,hat:id==='auto'?'straw':id}),where=id=>S.q.stand.includes(id)?'On the stand':'In the chest';
/* the list shows at once, and stays where he was in it */
const pick=(q,opts,at=0)=>{const p=ask('',q,opts);advance();optIdx=at;markOpt();return p};
async function choose(){let at=0,full=false;
for(;;){const up=arrange(),ids=owned().filter(id=>id!==S.hat),n=up.filter(Boolean).length;
const q=full?'The stand is full. Take one down first.':`Tap a hat to hang it up or take it down. ${n} of ${HOOKS.length} on the stand.`;full=false;
const i=await pick(q,ids.map(id=>opt(id,where(id))).concat({t:'Done'}),at);if(i>=ids.length)return;at=i;
const id=ids[i],j=up.indexOf(id);if(j>=0)up[j]=null;else{let k=up.indexOf(null);if(k<0&&up.length<HOOKS.length)k=up.length;if(k<0){full=true;continue}up[k]=id}
sfx.sel();save()}}
async function swap(){sfx.open();arrange();const ids=owned();
const opts=[{t:"Choose the stand's hats"}].concat(capOwned()?[{t:"Change the cap's velvet and feather",hat:'cap'}]:[],ids.map(id=>opt(id,id===S.hat?'Wearing':where(id))),{t:'Leave it'});
const i=await ask('','Which hat today?',opts),skip=opts.length-ids.length-1;
if(i===0){await choose();endTalk();return}if(i<skip){await capDress();endTalk();return}endTalk();
const id=ids[i-skip];if(!id||id===S.hat)return;S.hat=id;arrange();applyLook();save();sfx.pop();HERO.hop=.8;burst(pl.x,pl.y+2.4,pl.z,[0xf2c25c,0xffffff],12)}
const front=rvA(at.x,at.z,-.6,1.4);
spot({x:front.x,z:front.z,r:1.9,label:'Hats',on:()=>g.visible&&area==='top'&&(HERO===GUS||!!S.ng),act:swap})}
