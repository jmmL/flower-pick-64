/* ===== Erika's jam jars: each wish Gus grants is kept, in a jar on a shelf at the corner of the cottage.
   S.q.wishes counts them all; S.q.jars holds the newest few, oldest first, which are the ones on show.
   Nothing is there until the first wish, so the shelf arrives with its first jar. ===== */
const JARS=6;
function keepWish(id){S.q.wishes=(S.q.wishes||0)+1;S.q.jars=[...(S.q.jars||[]),id].slice(-JARS)}
{const g=new T.Group(),held=new T.Group(),snow=new T.Group(),wood=L(0x8a5a36),dark=L(0x6a4228),white=L(0xfbf8f2);
recolours(wood,dark,white);
/* a shelf under the eaves, along the front wall above the door and windows. x runs along the wall and z
   stands out from it, in the cottage's own measurements */
const Y=1.99,Z=1.98,GAP=.4,W=JARS*GAP+.1,q=cot(0,Z);
prop(g,new T.BoxGeometry(W,.07,.34),wood,0,Y,0);
for(const x of[-W/2+.06,-.6,.6,W/2-.06])prop(g,new T.BoxGeometry(.07,.16,.2),dark,x,Y-.1,-.07);
prop(snow,new T.BoxGeometry(W,.035,.1),white,0,Y+.05,.12);
const glass=L(0xbfe6ee,{transparent:true,opacity:.42,depthWrite:false}),water=L(0x7cc4d8,{transparent:true,opacity:.5,depthWrite:false}),
 band=L(0xfff3dc),tie=L(0xe9a0bd);
const jarG=new T.CylinderGeometry(.12,.12,.26,12).translate(0,.13,0),neckG=new T.CylinderGeometry(.095,.12,.05,12).translate(0,.285,0),
 waterG=new T.CylinderGeometry(.11,.11,.14,12).translate(0,.08,0),tieG=new T.TorusGeometry(.1,.022,6,14).rotateX(Math.PI/2).translate(0,.3,0),
 labelG=new T.CylinderGeometry(.123,.123,.07,12,1,true,-.8,1.6).translate(0,.11,0);
g.add(held,snow);g.position.set(q.x,0,q.z);g.rotation.y=CYAW;g.visible=false;shad(g,true);scene.add(g);
/* these fade with the cottage when Gus is behind it; the glass keeps its own see-through */
cotMs.push(wood,dark,white,band,tie);
const fill=ids=>{held.clear();ids.forEach((id,i)=>{const s=SPI[id];if(!s)return;const j=new T.Group();
j.position.set((i-(JARS-1)/2)*GAP,Y+.035,0);
/* every kind is cut down to the same size of posy, however tall or wide it grows */
const f=mkFlowerModel(s);f.scale.setScalar(1);f.position.y=0;const b=new T.Box3().setFromObject(f),
k=Math.min(.66/Math.max(.01,b.max.y),.38/Math.max(.01,b.max.x-b.min.x,b.max.z-b.min.z));f.scale.setScalar(k);
/* and lifted, if it is a short one, until its head clears the neck of the jar */
f.position.y=Math.max(.02,.54-b.max.y*k);
/* a wide or drooping head is raised a little further up its stalk, to sit clear of the rim */
f.updateWorldMatrix(true,true);const low=new T.Box3().setFromObject(f.children[1]).min.y;f.children[1].position.y+=clamp(.34-low,0,.12)/k;j.add(f);
for(const[geo,m]of[[waterG,water],[jarG,glass],[neckG,glass],[tieG,tie],[labelG,band]])j.add(M(geo,m));
j.traverse(o=>{if(o.isMesh)o.castShadow=!o.material.transparent});held.add(j)})};
let shown='';
perFrame.push(()=>{const ids=S.q.jars||[],key=ids.join();if(key!==shown){shown=key;g.visible=!!ids.length;fill(ids)}});
onSeason.push(s=>{snow.visible=s==='winter'});
/* looked at from under the right-hand window, clear of the door, where the autumn oven is */
const at=cot(1.5,2.9);
spot({x:at.x,z:at.z,r:1.3,label:'Look',on:()=>g.visible&&area==='top',act:()=>{const ids=(S.q.jars||[]).filter(id=>SPI[id]),n=S.q.wishes||ids.length,o=cot(0,1),c=cot(0,0);
 admire({title:"Erika's jam jars",note:`${n===1?'One wish':n+' wishes'} granted so far.${n>ids.length?' The newest are on show.':''}`,from:{x:o.x-c.x,z:o.z-c.z},high:-.12,low:-.08,glow:2,
 /* the winter lights along the eaves hang between you and the shelf */
 hide:season==='winter'?bulbs:null,
  items:held.children.map((j,i)=>({obj:j,turn:j.children[0],name:SPI[ids[i]].name,note:SPI[ids[i]].desc}))})}})}
