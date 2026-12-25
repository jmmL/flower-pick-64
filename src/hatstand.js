/* ===== the hatstand: a big wooden one in front of the cottage, where Gus's spare hats hang.
   It arrives with his first bought hat. A there swaps hats without a walk to Erika's stall.
   The hat he has on leaves its peg empty, and so does every hat he has not got yet. ===== */
{const at=cot(-6.8,1.8),g=new T.Group(),held=new T.Group(),snow=new T.Group(),wood=L(0x9a6a40),dark=L(0x6a4228),white=L(0xfbf8f2);
const col={x:at.x,z:at.z,r:.6,off:1};cols.push(col);
/* a tree of pegs, fanned across the view so no hat hides another: four low, three, two, and the best one on top.
   Each entry is x, height, how far forward */
const PEGS=[[0,3.55,0],[-.68,2.65,.12],[.68,2.65,.12],[-1.3,1.78,.2],[0,1.78,.55],[1.3,1.78,.2],[-1.95,.9,.28],[-.66,.9,.6],[.66,.9,.6],[1.95,.9,.28]];
prop(g,new T.CylinderGeometry(.09,.13,3.5,10),wood,0,1.75,0);
prop(g,new T.CylinderGeometry(.62,.72,.14,18),dark,0,.07,0);prop(g,new T.CylinderGeometry(.34,.4,.14,14),wood,0,.2,0);
const up=new T.Vector3(0,1,0),limb=(a,b,r)=>{const d=b.clone().sub(a),o=prop(g,new T.CylinderGeometry(r,r*1.25,d.length(),8),wood,0,0,0);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(up,d.normalize())};
PEGS.forEach(([x,y,z])=>{const tip=new T.Vector3(x,y,z);if(x||z)limb(new T.Vector3(0,y-.42,0),tip,.045);
prop(g,Sph(.085,10,8),dark,x,y,z);const s=prop(snow,Sph(.1,8,6),white,x,y+.06,z);s.scale.y=.45});
g.add(held,snow);g.position.set(at.x,0,at.z);g.rotation.y=CYAW;g.scale.setScalar(1.2);g.visible=false;shad(g,true);ao(g,0,0,1.5,1,.4);scene.add(g);weld(g,[held,snow]);weld(snow);

/* every hat Gus has: the free one first, then the bought ones in the order he got them */
const free=()=>season==='winter'?'beanie':'straw';
const owned=()=>['auto',...S.hats.filter(id=>GUS.hats[id])];
const nameOf=id=>id==='auto'?(season==='winter'?'Woolly beanie':'Straw hat'):(HAT_LIST.find(h=>h.id===id)||{n:'Hat'}).n;
let shown='',made=[];
function fill(){made.forEach(o=>o.geometry.dispose());held.clear();
/* each hat keeps the peg of its place in the list, so the others do not shuffle along when he swaps */
owned().forEach((id,i)=>{if(id===S.hat||i>=PEGS.length)return;const k=id==='auto'?free():id,src=GUS.hats[k],c=src.clone(),[x,y,z]=PEGS[i];
c.visible=true;c.position.set(0,0,0);c.rotation.set(0,0,0);c.scale.setScalar(.8);
const box=new T.Box3().setFromObject(c);/* sit its underside on the knob; the bee veil hangs down round it */
c.position.set(x,y-(k==='bee'?-.02:box.min.y)+.02,z);c.rotation.x=-.22;held.add(c)});
held.traverse(o=>{if(o.isMesh)o.castShadow=!o.material.transparent});
made=weld(held)}
perFrame.push(()=>{const on=S.hats.length>0,key=on?S.hats.join()+'|'+S.hat+'|'+free():'';if(key===shown)return;shown=key;
g.visible=on;col.off=on?0:1;if(!on)return;
flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-at.x,f.z-at.z)<2.6){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});fill()});
onSeason.push(s=>{snow.visible=s==='winter'});
{const before=clearOf;clearOf=(x,z,pad)=>(col.off||Math.hypot(x-at.x,z-at.z)>pad+2.2)&&before(x,z,pad)}

async function swap(){sfx.open();const ids=owned();if(!ids.includes(S.hat))ids.push(S.hat);
const opts=ids.map(id=>({t:nameOf(id),r:id===S.hat?'Wearing':'',hat:id==='auto'?'straw':id}));opts.push('Leave it');
const i=await ask('','Which hat today?',opts);endTalk();
if(i>=ids.length||ids[i]===S.hat)return;S.hat=ids[i];applyLook();save();sfx.pop();HERO.hop=.8;burst(pl.x,pl.y+2.4,pl.z,[0xf2c25c,0xffffff],12)}
const front=cot(-6.8,3.1);
spot({x:front.x,z:front.z,r:1.7,label:'Hats',on:()=>g.visible&&area==='top'&&(HERO===GUS||!!S.ng),act:swap})}
