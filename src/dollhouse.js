/* ===== the doll's house: one winter Professor Hoot gives Erika the cottage and the island, made small =====
   A big parcel waits beside the cottage until somebody opens it. After that the model stands there on its
   table all year. The island in it is measured off the real one, so it stays true if the island is changed here.
   S.q.dolls = the day it was given. */
const DOLLAT=cot(-6.8,-1.6),DOLLK=.0172,DOLLY=.66/* the grass of the little island */;
const DOLL_FOUND=6;/* flowers found before the Professor thinks of it */
const dollDue=()=>!S.q.dolls&&season==='winter'&&S.intro&&found()>=DOLL_FOUND;

let dollM=null;
/* a painted part, ready to be merged: non-indexed boxes and the rest all carry one colour */
const dPart=(list,col,geo,x=0,y=0,z=0,ry=0)=>{list.push(tint(geo.rotateY(ry).translate(x,y,z),col));return geo};
const dBox=(list,col,w,h,d,x,y,z,ry=0)=>dPart(list,col,new T.BoxGeometry(w,h,d),x,y,z,ry);
const dCyl=(list,col,r0,r1,h,x,y,z,n=10)=>dPart(list,col,new T.CylinderGeometry(r0,r1,h,n),x,y,z);
const dBall=(list,col,r,x,y,z,sy=1)=>dPart(list,col,Sph(r,8,6).scale(1,sy,1),x,y,z);
const dMesh=list=>{const g=merge(list);list.forEach(p=>p.dispose());const m=M(g,dollM||(dollM=VC()));m.castShadow=m.receiveShadow=true;return m};

/* the little cottage: about half a metre across, open at the front like any doll's house. Its front is its own
   piece, hinged on the left. Measured from the middle of its floor, facing +z */
const DH={w:.56,d:.27,h:.36};
function dollCottage(){const{w,d,h}=DH,g=new T.Group(),p=[],PLASTER=0xfbf3e2,BEAM=0x2e2420,THATCH=0xd8b260,WOOD=0x8a5a36,t=.018;
/* the shell, papered inside */
dBox(p,PLASTER,w,h,t,0,h/2,-d/2);dBox(p,PLASTER,t,h,d,-w/2,h/2,0);dBox(p,PLASTER,t,h,d,w/2,h/2,0);
for(const x of[-w/4,w/4])dBox(p,x<0?0xc8dcc0:0xf0cdd4,w/2-t,h/2-.022,.004,x,h/4,-d/2+t/2+.002);
for(const x of[-w/4,w/4])dBox(p,x<0?0xf6e0a8:0xc4dcec,w/2-t,h/2-.022,.004,x,h*.75,-d/2+t/2+.002);
for(const y of[.008,h/2,h])dBox(p,0xa87448,w,.016,d,0,y,0);
dBox(p,PLASTER,t,h/2,d*.7,.02,h*.75,-d*.15);
/* timbers on the back and the ends */
for(const x of[-w/2,-w/6,w/6,w/2])dBox(p,BEAM,.014,h,.006,x,h/2,-d/2-t/2);
for(const s of[-1,1]){const x=s*(w/2+t/2);for(const z of[-d/2,0,d/2])dBox(p,BEAM,.006,h,.014,x,h/2,z);for(const y of[.008,h/2,h])dBox(p,BEAM,.006,.016,d,x,y,0)}
/* thatch and its chimney */
const roof=new T.Shape();roof.moveTo(-d/2-.05,0);roof.quadraticCurveTo(-d/2+.02,.04,-.04,.2);roof.quadraticCurveTo(0,.235,.04,.2);roof.quadraticCurveTo(d/2-.02,.04,d/2+.05,0);roof.lineTo(-d/2-.05,0);
dPart(p,THATCH,new T.ExtrudeGeometry(roof,{depth:w+.08,bevelEnabled:false,curveSegments:6}).translate(0,0,-(w+.08)/2).rotateY(Math.PI/2),0,h+.008,0);
dBox(p,0xa87e34,w+.1,.022,.03,0,h+.222,0);
dBox(p,0xa94c36,.055,.13,.055,.15,h+.2,-.04);dCyl(p,0xc86c48,.012,.015,.035,.15,h+.28,-.04,6);
/* Gus's brick extension, with its tiled roof and wide window */
dBox(p,0xb4553c,.25,.2,.22,-w/2-.14,.1,-.02);
for(const s of[-1,1])dPart(p,0x97503f,new T.BoxGeometry(.28,.018,.15).rotateX(s*.55),-w/2-.14,.232,-.02+s*.064);
dBox(p,0xfff9ee,.17,.1,.008,-w/2-.14,.115,.092);dBox(p,0x9fc8dc,.15,.08,.008,-w/2-.14,.115,.096);
/* downstairs: the table and its red cloth, the fire, and Gus with a sun hat on */
dBox(p,0x8b6b4c,.02,.05,.02,-.14,.04,-.03);dBox(p,0xcf5148,.11,.016,.08,-.14,.07,-.03);dCyl(p,0xfff9ee,.014,.01,.02,-.14,.09,-.03,8);
dBox(p,0x8a4432,.1,.11,.03,.17,.07,-d/2+.035);dBox(p,0x2e2420,.06,.06,.008,.17,.048,-d/2+.052);
for(const[x,s,c]of[[.157,1,0xffb040],[.18,.75,0xff7a30]])dPart(p,c,new T.ConeGeometry(.016*s,.045*s,6),x,.04,-d/2+.062);
const who=(x,y,z,body,head,hat)=>{dCyl(p,body,.016,.03,.062,x,y+.031,z,8);dBall(p,head,.027,x,y+.085,z);for(const s of[-1,1])dBall(p,0x2e2420,.0045,x+s*.01,y+.09,z+.026);hat(x,y+.085,z)};
who(.07,.016,.04,0x9a6a44,0xb07c50,(x,y,z)=>{dCyl(p,0xf2d27a,.04,.04,.006,x,y+.022,z,12);dCyl(p,0xf2d27a,.018,.022,.022,x,y+.034,z,10);dCyl(p,0xcf5148,.023,.023,.007,x,y+.027,z,10)});
/* upstairs: two beds, and the children */
for(const[x,c]of[[-.19,0x5a86c8],[.19,0xe9a0bd]]){dBox(p,WOOD,.13,.03,.09,x,h/2+.023,-.06);dBox(p,c,.11,.018,.092,x+(x<0?.014:-.014),h/2+.044,-.06);dBox(p,0xfff9ee,.028,.02,.06,x+(x<0?-.047:.047),h/2+.047,-.06);dBox(p,WOOD,.012,.08,.094,x+(x<0?-.065:.065),h/2+.048,-.06)}
who(.09,h/2+.008,.045,0xe86890,0xf2c4a0,(x,y,z)=>{dBall(p,0x74462a,.029,x,y+.008,z-.008);dBall(p,0x74462a,.014,x,y+.042,z-.012)});
who(-.09,h/2+.008,.045,0x4f8a62,0xf2c4a0,(x,y,z)=>dBall(p,0x8a5a30,.029,x,y+.01,z-.007));
g.add(dMesh(p));
/* the front, on its hinge: the oak door, four leaded windows and the timbers */
const front=new T.Group(),f=[];front.position.set(-w/2,0,d/2+.004);
dBox(f,PLASTER,w,h,.014,w/2,h/2,0);
for(const y of[.009,h/2,h-.008])dBox(f,BEAM,w+.012,.018,.022,w/2,y,0);
for(const x of[0,w*.36,w*.64,w])dBox(f,BEAM,.015,h,.022,x,h/2,0);
dBox(f,WOOD,.09,.14,.024,w/2,.079,0);dBall(f,0xe8c060,.008,w/2+.028,.076,.016);
{const wr=new T.TorusGeometry(.024,.007,6,12);dPart(f,0x4f8a62,wr,w/2,.11,.016);dBall(f,0xcf5148,.007,w/2,.087,.02)}
for(const x of[w*.18,w*.82])for(const y of[h*.26,h*.73]){dBox(f,BEAM,.104,.092,.018,x,y,0);dBox(f,0xffe6a8,.086,.074,.022,x,y,0);dBox(f,BEAM,.007,.074,.025,x,y,0);dBox(f,BEAM,.086,.006,.025,x,y,0)
 if(y<h/2){dBox(f,0x6a4228,.11,.022,.034,x,y-.056,.008);[0xe0604c,0xf2c94c,0xeea0b8].forEach((c,i)=>dBall(f,c,.01,x+(i-1)*.032,y-.04,.016))}}
for(const x of[w*.5,w*.18,w*.82])dBall(f,0xf4f0e0,.006,x,h-.03,.016);
front.add(dMesh(f));g.add(front);g.userData.front=front;return g}

/* the island under it, on a round table. Laid out as the world is, so it reads like the map */
function dollIsland(){const p=[],k=DOLLK,Y=DOLLY,cx=COT.x*k,cz=COT.z*k;
/* the table, with a turned leg */
dCyl(p,0x8b6b4c,1.04,1.02,.05,0,Y-.1,0,40);dCyl(p,0xa87448,.98,.98,.012,0,Y-.072,0,40);
dCyl(p,0x6a4228,.07,.11,Y-.14,0,(Y-.14)/2+.02,0,12);dCyl(p,0x6a4228,.4,.46,.04,0,.02,0,20);
/* sea, sand and grass */
dCyl(p,0x4aa8b8,.95,.95,.012,0,Y-.062,0,48);
const land=(extra,y0,h,col)=>{const s=new T.Shape();for(let i=0;i<=90;i++){const a=i/90*Math.PI*2,r=(coastR(a)+extra)*k;s[i?'lineTo':'moveTo'](Math.cos(a)*r,-Math.sin(a)*r)}
 const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:false}).rotateX(-Math.PI/2);g.deleteAttribute('uv');dPart(p,col,g,0,y0,0)};
land(SAND,Y-.056,.028,0xecd6a0);land(0,Y-.03,.03,0x8fb35f);
/* what the little cottage stands on is left clear: nothing else is made within its footprint */
const clear=(x,z,m=0)=>{const dx=x*k-cx,dz=z*k-cz,lx=dx*CYc-dz*CYs,lz=dx*CYs+dz*CYc;return lx<-DH.w/2-.3-m||lx>DH.w/2+.05+m||Math.abs(lz-.03)>DH.d/2+.07+m};
const at=(x,z)=>[x*k,Y,z*k];
const flat=(col,x,z,r,lift=.004,n=20)=>{dCyl(p,col,r,r,.006,x*k,Y+lift,z*k,n)};
/* the hill, the tall rock and the far rocks */
dPart(p,0x7ea957,new T.SphereGeometry(HILL.r*k,20,8,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1),...at(HILL.x,HILL.z));
for(const[dx,dz,r]of[[-1.75,.25,.016],[2,-3,.02],[4,2,.014]])dPart(p,0xb9ab8f,new T.DodecahedronGeometry(r,0),(HILL.x+dx)*k,Y+HILL.r*k*.5,(HILL.z+dz)*k);
dCyl(p,0x9a9aa0,.022,.034,.09,ROCK.x*k,Y+.045,ROCK.z*k,8);dCyl(p,0x7fa556,.022,.022,.008,ROCK.x*k,Y+.093,ROCK.z*k,8);
/* the pond, its lilies and the duck; the stream down to the beach */
flat(0xb9ab8f,POND.x,POND.z,(POND.r+.7)*k);flat(0x4aa8b8,POND.x,POND.z,POND.r*k,.007);
dBall(p,0xfdeef4,.008,(POND.x-1.4)*k,Y+.014,(POND.z+1)*k);dBall(p,0xfff9ee,.014,(POND.x+1)*k,Y+.02,(POND.z-.5)*k,.8);dBall(p,0xfff9ee,.009,(POND.x+1.6)*k,Y+.033,(POND.z-.5)*k);dBall(p,0xf2a030,.004,(POND.x+2.1)*k,Y+.033,(POND.z-.5)*k);
for(let i=1;i<STREAM.length;i++){const[ax,az]=STREAM[i-1],[bx,bz]=STREAM[i],l=Math.hypot(bx-ax,bz-az)*k;dBox(p,0x5cb8c8,l+.012,.006,.028,(ax+bx)/2*k,Y+.009,(az+bz)/2*k,-Math.atan2(bz-az,bx-ax))}
/* every tree where it stands */
for(const t of TREES){if(!clear(t.x,t.z,.01))continue;const s=t.s;dCyl(p,0x8b6b4c,.004,.005,.018,t.x*k,Y+.009,t.z*k,5);dPart(p,t.x+t.z>0?0x6f9a4c:0x5c8a55,new T.ConeGeometry(.022*s,.062*s,6),t.x*k,Y+.016+.031*s,t.z*k)}
/* Oak Wood's fairy ring */
for(let i=0;i<8;i++){const a=i/8*Math.PI*2,x=RING.x+Math.cos(a)*RING.r*1.3,z=RING.z+Math.sin(a)*RING.r*1.3;dCyl(p,0xfff3dc,.003,.003,.012,x*k,Y+.006,z*k,5);dBall(p,0xd46c5c,.007,x*k,Y+.013,z*k,.7)}
/* the secret garden: its brick wall, open on the right, with the flowers inside */
{const[gx,,gz]=at(GARDENAT.x,GARDENAT.z),r=.1;for(let i=1;i<14;i++){const a=i/14*Math.PI*2;dBox(p,0xb4553c,.05,.045,.014,gx+Math.cos(a)*r,Y+.022,gz+Math.sin(a)*r,-a+Math.PI/2)}
 [0xe0604c,0xf2c94c,0xeea0b8,0x8a6ac8,0xfff6e6,0xe0604c].forEach((c,i)=>dBall(p,c,.01,gx+Math.cos(i*1.1)*.045,Y+.012,gz+Math.sin(i*1.1)*.045))}
/* Gus's garden, the picnic blanket, the hat stall, the well and the maypole */
if(clear(GARDEN.x,GARDEN.z)){dBox(p,0x7a5536,.062,.012,.062,GARDEN.x*k,Y+.006,GARDEN.z*k,CYAW);for(let i=0;i<9;i++){const q=rvA(GARDEN.x,GARDEN.z,(i%3-1),(i/3|0)-1);dBall(p,[0xe0604c,0xf2c94c,0x8a6ac8][i%3],.007,q.x*k,Y+.018,q.z*k)}}
dBox(p,0xcf5148,.055,.006,.044,BASE.x*k,Y+.005,BASE.z*k,CYAW);dBox(p,0xfff6e6,.018,.007,.044,BASE.x*k,Y+.006,BASE.z*k,CYAW);
if(clear(STALL.x,STALL.z)){dBox(p,0xb88a5a,.05,.028,.022,STALL.x*k,Y+.014,STALL.z*k,CYAW+.35);dBox(p,0xe8845f,.064,.01,.036,STALL.x*k,Y+.05,STALL.z*k,CYAW+.35)}
if(clear(WELLAT.x,WELLAT.z)){dCyl(p,0xb9ab8f,.026,.028,.03,WELLAT.x*k,Y+.015,WELLAT.z*k);dPart(p,0x8a4432,new T.ConeGeometry(.038,.03,8),WELLAT.x*k,Y+.072,WELLAT.z*k);for(const s of[-1,1])dCyl(p,0x6a4228,.004,.004,.05,WELLAT.x*k+s*.02,Y+.035,WELLAT.z*k,4)}
dCyl(p,0xfbf6ec,.004,.005,.11,MP.x*k,Y+.055,MP.z*k,6);dBall(p,0xc8342c,.012,MP.x*k,Y+.114,MP.z*k);
/* the Christmas tree with its star */
if(clear(XT.x,XT.z)){for(let i=0;i<3;i++)dPart(p,0x3f7656,new T.ConeGeometry(.038-i*.009,.042,8),XT.x*k,Y+.028+i*.023,XT.z*k);dBall(p,0xf2c75a,.009,XT.x*k,Y+.103,XT.z*k)}
/* the holes Gus travels by, the rock ring by the cove */
for(const t of TUN)if(t.id!=='cave'&&t.id!=='beach'&&clear(t.x,t.z))dBall(p,0xa87c58,.018,t.x*k,Y,t.z*k,.55);
/* stepping stones to the cottage door */
for(const[x,z]of[[.1,2.6],[-.2,3.8],[.15,5]]){const q=rvA(cx,cz,x*.05,.17+(z-2.6)*.05);dCyl(p,0xcbbfa8,.018,.018,.006,q.x,Y+.004,q.z,8)}
return dMesh(p)}

/* both together, as they stand on the table. The cottage is drawn far bigger than the island's scale, or it
   would be no doll's house */
function dollModel(){const g=new T.Group(),isle=dollIsland(),house=dollCottage();
house.position.set(COT.x*DOLLK,DOLLY,COT.z*DOLLK);house.rotation.y=CYAW;house.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true});
g.add(isle,house);g.userData={isle,house,front:house.userData.front};return g}

/* the parcel: red paper, a gold ribbon and a bow far too big */
function dollParcel(){const g=new T.Group(),p=[],red=0xcf5148,gold=0xf2d27a;
dCyl(p,0x8b6b4c,1.04,1.02,.05,0,DOLLY-.1,0,24);dCyl(p,0x6a4228,.07,.11,DOLLY-.14,0,(DOLLY-.14)/2+.02,0,12);dCyl(p,0x6a4228,.4,.46,.04,0,.02,0,20);
dBox(p,red,1.25,.72,1.05,0,DOLLY+.285,0,CYAW);dBox(p,gold,1.27,.73,.14,0,DOLLY+.285,0,CYAW);dBox(p,gold,.14,.73,1.07,0,DOLLY+.285,0,CYAW);
for(const s of[-1,1]){const loop=new T.TorusGeometry(.14,.042,8,18).rotateZ(-s*.55).scale(1,.75,1);dPart(p,gold,loop.translate(s*.14,0,0),0,DOLLY+.77,0,CYAW)}
dBall(p,gold,.065,0,DOLLY+.68,0);
{const q=rv(.34,.55);dBox(p,0xfbf6ec,.24,.16,.012,q.x,DOLLY+.34,q.z,CYAW-.1)}
g.add(dMesh(p));return g}

/* --- on the island --- */
const dollSite=new T.Group();dollSite.position.set(DOLLAT.x,0,DOLLAT.z);scene.add(dollSite);
ao(dollSite,0,0,1.3,1.3,.4);dollSite.visible=false;
const dollCol={x:DOLLAT.x,z:DOLLAT.z,r:1.08,off:true};cols.push(dollCol);
let DOLLS=null,PARCEL=null,dollShow=false/* the scene has the front open */;
const binDoll=o=>{o.traverse(m=>{if(m.isMesh&&m.geometry!==aoG)m.geometry.dispose()});dollSite.remove(o)};
/* made only when somebody is near enough to see it, and put away again after, so it costs nothing elsewhere */
perFrame.push(dt=>{const given=!!S.q.dolls,wait=dollDue(),on=(given||wait)&&area==='top';
dollSite.visible=on;dollCol.off=!(given||wait);
const far=Math.hypot(pl.x-DOLLAT.x,pl.z-DOLLAT.z),near=on&&(mode==='title'?far<60:far<34),gone=!on||far>(mode==='title'?70:42);
if(near&&given&&!DOLLS){DOLLS=dollModel();dollSite.add(DOLLS)}
if(near&&wait&&!PARCEL){PARCEL=dollParcel();dollSite.add(PARCEL)}
if(DOLLS&&(!given||gone)){binDoll(DOLLS);DOLLS=null}
if(PARCEL&&(!wait||gone)){binDoll(PARCEL);PARCEL=null}
if(DOLLS){const open=dollShow||mode==='look'&&admiring&&admiring.doll&&admiring.i===0,f=DOLLS.userData.front,to=open?-2.05:0;
 f.rotation.y+=(to-f.rotation.y)*Math.min(1,dt*3.2)}});

/* a word, once a day, so nobody has to stumble on it */
let dollHinted=0;
perFrame.push(()=>{if(dollHinted===S.day||mode!=='play'||area!=='top'||isNight()||!dollDue()||$('hint').hidden===false)return;
 dollHinted=S.day;sfx.hoot();hint('Hoo! What is that very big parcel beside the cottage?',6)});

async function dollGift(){const q=DOLLAT;
/* flowers may have come up round the table since it was last looked at */
await storyStart(q.x,q.z,[0,3.3,5.6],[0,.85,0],[[ERI,-1.45,.65,.9],[MAG,1.45,-.5,-1.2],[GUS,1.2,1.05,-2.1]]);
/* the Professor stands on a stump behind the table, to be seen over the parcel */
const stump=new T.Group();{const o=rvA(q.x,q.z,-.35,-1.55);prop(stump,new T.CylinderGeometry(.36,.44,.6,12),trunkM,0,.3,0);stump.position.set(o.x,0,o.z);shad(stump);scene.add(stump);
 owlMode='fair';OWL.visible=true;OWL.position.set(o.x,.6,o.z);OWL.rotation.y=CYAW}
await say([[SPH,'Hoo. Erika. Happy Christmas.'],[SPH,'It is for you. It would not fit in my tree.'],[SE,'For ME? It is bigger than I am!'],[SM,'It is not bigger than you. It is wider.'],[SE,'I am opening it. I am opening it NOW.']]);
S.q.dolls=S.day;dollShow=false;DOLLS=dollModel();dollSite.add(DOLLS);if(PARCEL){binDoll(PARCEL);PARCEL=null}
sfx.fanfare();confetti(q.x,2.4,q.z,90);burst(q.x,1.2,q.z,[0xfff6d0,0xf2d27a,0xcf5148],40,{spd:2.4,up:4,life:1});ERI.hop=1.5;startle();banner("A Doll's House!",'The whole island, made small');await wait(1.4);
camOv=dollView(q,[0,2.7,2.9],[0,.75,0]);
await say([[SE,'It is US. It is our cottage! And the pond, and the hill, and every single tree!'],[SM,'There is the secret garden. It is not very secret on a table.'],[SPH,'I counted the trees from above. Twice. Now open the front.']]);
{const h=DOLLS.userData.house.position;camOv=dollView({x:q.x+h.x,z:q.z+h.z},[-.12,1.45,1.55],[-.08,.84,0])}
dollShow=true;sfx.open();await wait(1.6);
await say([[SE,'There is me! Upstairs! And Magnús, and Gus by the fire in his sun hat.'],[SG,'It is a very good likeness. What did it cost?'],[SPH,'It was not for sale.'],[SG,'Everything is for sale.'],[SPH,'Not this. Hoo.'],[SE,'Thank you, Professor. I am going to look at it every single day.'],[SPH,'It may stay out of doors. I have varnished it against the weather. Twice.']]);
dollShow=false;save(true);await storyEnd();OWL.visible=false;owlMode='';stump.children[0].geometry.dispose();scene.remove(stump)}
const dollView=(c,p,l)=>{const a=rvA(c.x,c.z,p[0],p[2]),b=rvA(c.x,c.z,l[0],l[2]);return{p:new T.Vector3(a.x,p[1],a.z),l:new T.Vector3(b.x,l[1],b.z)}};

/* one spot for both: the parcel by daylight, and afterwards the house itself */
const dollSpot=spot({x:DOLLAT.x,z:DOLLAT.z,r:1.95,label:'Look',on:()=>area==='top'&&dollSite.visible&&(!!DOLLS||!!PARCEL&&!owlMode),act:()=>{
 if(dollDue()){if(isNight())return narrate('A very big parcel, tied with a very big bow. The tag says: "For Erika. Open in daylight. Hoo."');
  return dollGift().catch(e=>{console.error(e);endTalk();dollShow=false;owlMode=''})}
 if(!DOLLS)return;const o=rv(0,1),{house,isle}=DOLLS.userData;
 admire({title:"Erika's doll's house",note:'Made by Professor Hoot. Tap the little cottage to open it.',doll:true,from:o,high:.74,low:.34,glow:1.6,
  items:[{obj:house,turn:null,name:'The little cottage',note:'Everybody is at home: Erika and Magnús upstairs, and Gus by the fire.'},
   {obj:isle,turn:null,name:'The little island',note:'The pond, the hill, the stream, the secret garden, and every tree where it stands.'}]})}});
perFrame.push(()=>{dollSpot.label=S.q.dolls?'Look':'Open'});

/* New Game+ journal (the order is part of the save code: only ever add to the end), and its picture */
FINDS.push(['dolls','secret','The doll’s house','The whole island, on a table.',()=>!!S.q.dolls]);
ART.dolls=[()=>{const g=new T.Group(),c=dollCottage();c.position.y=-.25;c.rotation.y=-.45;g.add(c);g.rotation.x=.3;return g},1];
