/* ===== models of the small things the journal has pictures of, shared by the island and the journal ===== */
const at_=(o,x,y,z)=>{o.position.set(x,y,z);return o};
const part=(g,geo,m,x=0,y=0,z=0)=>{const o=at_(M(geo,m),x,y,z);g.add(o);return o};

/* an old key, lying along x, about 1.6 long: a ring with four knobs, collars on the shaft and a cut bit */
function keyModel(m){const g=new T.Group();part(g,new T.TorusGeometry(.24,.08,8,24),m,-.48,0,0);
for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;part(g,Sph(.065,8,6),m,-.48+Math.cos(a)*.31,Math.sin(a)*.31,0)}
part(g,new T.CylinderGeometry(.075,.075,.9,10),m,.18,0,0).rotation.z=Math.PI/2;
for(const x of[-.17,-.08])part(g,new T.TorusGeometry(.085,.03,6,14),m,x,0,0).rotation.y=Math.PI/2;
part(g,Sph(.085,10,8),m,.64,0,0);
for(const[x,h]of[[.53,.3],[.36,.2]])part(g,new T.BoxGeometry(.1,h,.07),m,x,-h/2-.04,0);
part(g,new T.BoxGeometry(.07,.07,.07),m,.445,-.1,0);return g}

/* A sea chest, 1.3 wide, stood on y=0 and facing +z: planks with dark seams, iron bands and corners studded with
   brass, and a domed lid hinged at the back (lid.rotation.x: 0 shut, -1.9 open). wood is a material. */
function chestModel(wood){const box=new T.Group(),lid=new T.Group(),seam=L(0x4a2a18),iron=Ph(0x4a4a52,{shininess:60}),brass=Ph(0xc89a48,{shininess:90,specular:0xffffff});
part(box,new T.BoxGeometry(1.3,.12,.8),wood,0,.06,0);for(const z of[-.36,.36])part(box,new T.BoxGeometry(1.3,.55,.09),wood,0,.36,z);for(const x of[-.61,.61])part(box,new T.BoxGeometry(.09,.55,.8),wood,x,.36,0);
for(const y of[.27,.46]){part(box,new T.BoxGeometry(1.31,.018,.012),seam,0,y,.405);for(const x of[-.655,.655])part(box,new T.BoxGeometry(.012,.018,.8),seam,x,y,0)}
const stud=Sph(.022,6,5);
for(const x of[-.45,.45])for(const z of[-.415,.415]){part(box,new T.BoxGeometry(.11,.6,.03),iron,x,.34,z);for(const y of[.12,.35,.56])part(box,stud,brass,x,y,z+Math.sign(z)*.018)}
for(const x of[-.63,.63])for(const z of[-.38,.38]){part(box,new T.BoxGeometry(.1,.62,.1),iron,x,.34,z);part(box,Sph(.045,8,6),brass,x,.65,z)}
/* drop handles at the ends */
for(const x of[-.67,.67])part(box,new T.TorusGeometry(.1,.018,6,14,Math.PI),brass,x,.45,0).rotation.set(0,Math.PI/2,Math.PI);
const inside=part(box,new T.PlaneGeometry(1.14,.64).rotateX(-Math.PI/2),B(0x2a1a10),0,.14,0);
lid.position.set(0,.63,-.4);box.add(lid);
const half=(r,w,m,x=0,o)=>{const c=part(lid,new T.CylinderGeometry(r,r,w,20,1,false,0,Math.PI),m,x,0,.4);c.rotation.z=Math.PI/2;c.scale.x=.75;return c};
half(.42,1.3,wood);half(.428,.03,seam,0);
for(const x of[-.63,.63])half(.435,.06,iron,x);
for(const x of[-.45,.45]){const b=part(lid,new T.TorusGeometry(.43,.04,6,20,Math.PI),iron,x,0,.4);b.rotation.y=Math.PI/2;b.scale.y=.75;
for(const a of[.5,1.57,2.64])part(lid,stud,brass,x,Math.sin(a)*.34,.4-Math.cos(a)*.455)}
/* the seams run the length of the dome, and the hasp hangs over the lock */
for(const a of[.8,2.35])part(lid,new T.BoxGeometry(1.24,.016,.016),seam,0,Math.sin(a)*.315,.4-Math.cos(a)*.42);
part(lid,new T.BoxGeometry(.12,.17,.03),brass,0,-.02,.825);
part(box,new T.BoxGeometry(.26,.28,.05),brass,0,.47,.43);for(const x of[-.09,.09])for(const y of[.37,.57])part(box,stud,iron,x,y,.455);
part(box,new T.CircleGeometry(.045,12),B(0x1a100a),0,.5,.458);part(box,new T.BoxGeometry(.035,.1,.01),B(0x1a100a),0,.44,.457);
return{box,lid,inside}}

/* an old nest of crossed twigs, about .9 across, and the coins in it */
function nestModel(){const nest=new T.Group(),coins=new T.Group(),woods=[0x8b6b4c,0x6a4a30,0xb08a5c].map(c=>L(c));
for(let i=0;i<3;i++)part(nest,new T.TorusGeometry(.32-i*.025,.038,5,18).rotateX(Math.PI/2),woods[(i+1)%3],(i-1)*.025,.045+i*.06,0);
for(let i=0;i<84;i++){const a=i*2.39996,r=.29+((i*5)%7)*.015,y=.03+((i*3)%11)*.018;
const t=part(nest,new T.CylinderGeometry(.009,.015,.3+((i*7)%5)*.03,4),woods[i%3],Math.cos(a)*r,y,Math.sin(a)*r);t.rotation.order='YXZ';t.rotation.set(Math.PI/2+((i%5)-2)*.13,-a+((i%3)-1)*.4,0)}
const gold=Ph(0xf2c25c,{shininess:120,specular:0xffffff,emissive:0x664400,emissiveIntensity:.4}),deep=Ph(0xd89c34,{shininess:100,specular:0xffffff,emissive:0x4a2c00,emissiveIntensity:.4});
for(let i=0;i<13;i++){const c=new T.Group();part(c,new T.CylinderGeometry(.1,.1,.028,16),gold);part(c,new T.TorusGeometry(.072,.011,5,16).rotateX(Math.PI/2),deep,0,.016,0);
at_(c,Math.cos(i*2.4)*.055*Math.sqrt(i),.1+i*.012,Math.sin(i*2.4)*.055*Math.sqrt(i));c.rotation.set(Math.sin(i)*.35,i,Math.cos(i*1.7)*.35);coins.add(c)}
nest.add(coins);return{nest,coins}}

/* a burrow: a ring of dug earth heaped round a dark hole, with clods thrown out of it, about 1.8 across */
const moundModel=(()=>{let geo,clods;const earth=()=>L(0xffffff,{vertexColors:true,side:T.DoubleSide});
return()=>{if(!geo){geo=turnedGeo([[.84,0,0x8a6440],[.76,.09,0x9a7048],[.63,.17,0xac8258],[.52,.15,0x8a6040],[.46,.075,0x5a3c28],[.44,.04,0x2a1a10]],{seg:40,
warp:(x,y,z,a)=>{const k=1+.07*Math.sin(a*7)+.045*Math.sin(a*13+1);return[x*k,y*(1+.3*Math.sin(a*5+2)),z*k*.72]}});
clods=merge(Array.from({length:14},(_,i)=>{const a=i*2.39996,r=.8+((i*3)%5)*.055,s=.045+((i*7)%4)*.018;return tint(new T.IcosahedronGeometry(s,0),[0x8a6040,0x9a7048,0x6a4830][i%3]).translate(Math.cos(a)*r,s*.5,Math.sin(a)*r*.74)}))}
const g=new T.Group(),hole=part(g,new T.CircleGeometry(.5,28).rotateX(-Math.PI/2),B(0x1a100a),0,.05,0);hole.scale.z=.72;
const rim=part(g,geo,earth(),0,0,0);part(g,clods,earth(),0,0,0);return{g,rim}}})();

/* one crystal: a six-sided shaft with a pointed tip, stood on y=0, w wide and h tall in all */
function crystalGeo(w,h){const prof=[[.001,0],[w*.82,0],[w,h*.68],[.001,h]],g=new T.LatheGeometry(prof.map(p=>new T.Vector2(...p)),6).toNonIndexed();
g.computeVertexNormals();g.setIndex([...Array(g.attributes.position.count).keys()]);return g}

/* an ivy leaf cluster about .5 across, facing -x; every clump of ivy on a wall is one of these */
const ivyGeo=(()=>{let geo;return()=>{if(geo)return geo;const s=new T.Shape();s.moveTo(0,-.1);
[[.05,-.04],[.12,-.045],[.075,.02],[.09,.085],[.03,.065],[0,.14],[-.03,.065],[-.09,.085],[-.075,.02],[-.12,-.045],[-.05,-.04]].forEach(p=>s.lineTo(...p));
const leaf=new T.ShapeGeometry(s).rotateY(-Math.PI/2),list=[];
for(let i=0;i<9;i++){const a=i*2.39996,r=.21*Math.sqrt((i+.3)/9);list.push(leaf.clone().rotateX(a*1.7).rotateY(Math.sin(i*3)*.5).rotateZ(Math.cos(i*2)*.4).translate(-.04-(i%3)*.035,Math.sin(a)*r,Math.cos(a)*r))}
return geo=merge(list)}})();

/* an artist's easel with a half-finished view on it, a palette hung from the ledge and a jar of brushes */
function easelModel(){const g=new T.Group(),wood=L(0x8b6b4c),dark=L(0x6a4a30),leg=(x,z,rx,rz)=>part(g,new T.CylinderGeometry(.03,.04,1.7,8),wood,x,.8,z).rotation.set(rx,0,rz);
leg(-.32,.05,0,-.17);leg(.32,.05,0,.17);leg(0,-.3,.34,0);
part(g,new T.BoxGeometry(.94,.06,.13),wood,0,.74,.12);part(g,new T.BoxGeometry(.94,.035,.02),dark,0,.785,.18);part(g,new T.BoxGeometry(.2,.07,.09),dark,0,1.56,.04);
const c=new T.Group();at_(c,0,1.14,.09);c.rotation.x=-.08;g.add(c);
part(c,new T.BoxGeometry(.92,.72,.05),L(0xfffaf0));const front=(geo,col,x,y,z)=>part(c,geo,L(col),x,y,z);
front(new T.PlaneGeometry(.82,.62),0x9ad0f4,0,0,.027);
const hill=(x,r,h,col,z)=>{const m=front(new T.CircleGeometry(r,24,0,Math.PI),col,x,-.31,z);m.scale.y=h/r};
hill(-.17,.24,.34,0x86b04e,.029);hill(.18,.23,.24,0x6c9a44,.031);
front(new T.CircleGeometry(.07,20),0xffd23c,.22,.17,.03);
for(const[x,y,col]of[[-.26,-.2,0xf2769c],[-.04,-.26,0xfbf8f2],[.14,-.2,0xf2c25c],[.3,-.25,0xe8845f],[-.34,-.28,0xb088e0]])front(Sph(.028,8,6),col,x,y,.035).scale.z=.4;
for(const[x,y,w]of[[-.2,.19,.09],[-.11,.21,.07]])front(Sph(w,10,8),0xffffff,x,y,.03).scale.set(1,.55,.15);
const pal=new T.Group();at_(pal,-.46,.56,.18);pal.rotation.set(.1,.2,.35);g.add(pal);
part(pal,new T.CylinderGeometry(.16,.16,.022,20).rotateX(Math.PI/2),L(0xc89a6a)).scale.y=.75;
[0xe0564a,0xf4d040,0x4a98e0,0x6cc060,0xfbf8f2].forEach((col,i)=>{const a=.3+i*.62;part(pal,Sph(.03,8,6),L(col),Math.cos(a)*.105,Math.sin(a)*.075,.016).scale.z=.5});
part(g,new T.CylinderGeometry(.065,.055,.13,14),L(0x6f9ac8),.36,.84,.12);
[[0xe0564a,-.25],[0x4a98e0,.05],[0xf4d040,.32]].forEach(([col,rz],i)=>{const b=new T.Group();at_(b,.36+(i-1)*.02,.88,.12);b.rotation.z=-rz;g.add(b);part(b,new T.CylinderGeometry(.01,.01,.2,5),dark,0,.08,0);part(b,Sph(.022,8,6),L(col),0,.19,0).scale.y=1.6});
return g}

/* the picnic laid on the table: a blue-rimmed plate for each with bread and an apple, and a jug */
function picnicSpread(){const g=new T.Group(),china=L(0xfbf6ea),blue=L(0x6f9ac8),crust=L(0xc8813c),crumb=L(0xf4dca8),red=L(0xd83a30),leaf=L(0x6c9a44),stalk=L(0x6a4428),
dish=new T.LatheGeometry([[.001,0],[.15,0],[.215,.04],[.2,.045],[.14,.018],[.001,.018]].map(p=>new T.Vector2(...p)),22),
slice=r=>new T.CylinderGeometry(r,r,.045,3);
for(const[x,z,a]of[[-1,.05,.3],[0,1,1.4],[1,.05,2.6]]){const p=new T.Group();at_(p,x,0,z);p.rotation.y=a;g.add(p);
part(p,dish,china);part(p,new T.TorusGeometry(.19,.009,5,24).rotateX(Math.PI/2),blue,0,.045,0);
part(p,slice(.085),crust,-.05,.04,.01);part(p,slice(.068),crumb,-.05,.066,.01);
part(p,Sph(.055,12,9),red,.085,.07,-.02).scale.y=.92;part(p,new T.CylinderGeometry(.006,.006,.04,5),stalk,.085,.135,-.02);part(p,Sph(.02,8,6),leaf,.105,.135,-.02).scale.set(1.5,.35,.8)}
const jug=new T.Group();at_(jug,.25,0,.45);g.add(jug);
part(jug,new T.LatheGeometry([[.001,0],[.1,0],[.145,.08],[.135,.17],[.085,.24],[.1,.3],[.085,.3],[.001,.27]].map(p=>new T.Vector2(...p)),20),blue);
part(jug,new T.TorusGeometry(.1,.018,7,14,Math.PI),blue,-.115,.17,0).rotation.z=Math.PI/2;
part(jug,new T.TorusGeometry(.14,.009,5,24).rotateX(Math.PI/2),china,0,.115,0);
return g}
/* an apple about .84 across, round its middle */
const appleGeo=(green)=>turnedGeo((green?[0x6f9430,0x7aa838,0x8cbc3c,0x9ccc44,0xb4d850,0xc6dc62,0xa8c844,0x7c9a34]:[0xc22c2c,0xc22c2c,0xd83a30,0xe04a38,0xee6a48,0xf08a50,0xe0583c,0xc23830]).map((c,i)=>[...[[.001,-.3],[.16,-.36],[.34,-.24],[.42,0],[.39,.2],[.27,.32],[.1,.31],[.001,.25]][i],c]),
{seg:30,warp:(x,y,z,a)=>{const k=1+.035*Math.cos(a*5);return[x*k,y,z*k]}});

/* a ribbed pumpkin about 1.1 across, round its middle, with a twisted stalk */
const pumpkinGeo=(()=>{let geo;return()=>{if(geo)return geo;const o=0xf28a1c,body=turnedGeo([[.001,-.34,o],[.3,-.38,o],[.52,-.2,o],[.55,.06,o],[.46,.3,o],[.22,.38,o],[.001,.32,o]],{seg:72,
warp:(x,y,z,a)=>{const k=1+.1*(Math.pow(Math.abs(Math.sin(a*4.5)),.6)-.7);return[x*k,y,z*k]},col:(c,a)=>shade(c,.82+.18*Math.pow(Math.abs(Math.sin(a*4.5)),.5))});
const stalk=tint(tubeGeo([[0,.3,0],[.01,.47,0],[.1,.56,.01]],.055,8),0x6c7a34),curl=tint(tubeGeo([[0,.36,.02],[.14,.43,.08],[.24,.38,.1],[.19,.33,.11],[.16,.38,.11]],.012,20),0x7a9a3c);
return geo=merge([body,stalk,curl])}})();
