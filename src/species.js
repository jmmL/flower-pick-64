/* ===== species ===== */
const SP=[
{id:'poppy',name:'Meadow Poppy',lat:'Papaver pratense',r:1,s:'s',type:'round',n:5,col:0xe0604c,cen:0x3b2a22,cm:9,common:1,where:'Open meadow',desc:'Papery red petals that flutter in the lightest breeze.'},
{id:'butter',name:'Buttercup',lat:'Ranunculus aureus',r:1,s:'s',type:'round',n:5,col:0xf2c94c,cen:0xd98a2e,cm:6,common:1,where:'Open meadow',desc:'So glossy it shines a little gold onto your chin.'},
{id:'corn',name:'Cornflower',lat:'Centaurea caerulea',r:1,s:'s',type:'narrow',n:9,col:0x6f94d6,cen:0x4a5ea0,cm:8,common:1,where:'Open meadow',desc:'A frilly blue that bees adore. Opal Butterflies rest on nothing else.'},
{id:'daisy',name:'Ox-eye Daisy',lat:'Leucanthemum bovis',r:1,s:'b',type:'narrow',n:13,col:0xf8f2e4,cen:0xf0c040,cm:7,common:1,where:'Open meadow, even in snow',desc:'The cheerful one. Hardy enough to peep through winter snow.'},
{id:'fox',name:'Foxglove',lat:'Digitalis vulpina',r:2,s:'s',type:'spike',col:0xb87ab8,cen:0xf4e0f0,cm:30,where:'In the shade beside trees',desc:'Tall spires of speckled bells. Likes a tree to lean on.'},
{id:'thrift',name:'Sea Thrift',lat:'Armeria maritima',r:3,s:'s',type:'pompom',col:0xeea0b8,cen:0xeea0b8,cm:10,where:'Down on the sandy shore',desc:'Pink pom-poms that grow where salt spray falls.'},
{id:'violet',name:'Shade Violet',lat:'Viola umbrosa',r:3,s:'s',type:'round',n:5,col:0x8a6ac8,cen:0xf2d27a,cm:5,where:'Hidden behind the cottage',desc:'Shy and small. Never seen where the sun can reach it.'},
{id:'edel',name:'Hilltop Edelweiss',lat:'Leontopodium colli',r:3,s:'b',type:'star',n:9,col:0xf4f0e6,cen:0xe6d27a,cm:6,where:'Top of the little hill',desc:'Woolly white stars that only grow up high.'},
{id:'saxi',name:'Cliff Saxifrage',lat:'Saxifraga rupestris',r:3,s:'s',type:'star',n:5,col:0xf2a0a8,cen:0xe8c060,cm:5,where:'On top of the tall rock',desc:'"Stone-breaker". Grows where nobody can step on it.'},
{id:'moon',name:'Moonbell',lat:'Campanula lunaris',r:3,s:'b',type:'bell',col:0xbfe0ff,cen:0xf6f0c0,cm:12,glow:1.1,where:'Around the pond, only at night',desc:'Glows softly after dark. Closes up and hides by morning.'},
{id:'truffle',name:'Truffle Lily',lat:'Lilium subterraneum',r:3,s:'b',type:'lily',col:0xec9a52,cen:0x8a4a2a,cm:14,where:'Dug up from sparkling soil',desc:'Its bulb grows deep underground. A gopher speciality!'},
{id:'pansy',name:'Fairy Pansy',lat:'Viola mystica',r:4,s:'s',type:'pansy',col:0x8a5ac0,cen:0xf6d36a,cm:6,where:'Inside the mushroom ring',desc:'Appears in a fairy ring when somebody dances in it.'},
{id:'snowdrop',name:'Snowdrop',lat:'Galanthus nivalis',r:1,s:'w',type:'bell',col:0xfbfbf6,cen:0x9fc87a,cm:9,common:1,where:'Open meadow in winter',desc:'Nods its little head as if it is shy of the cold. Robins love it.'},
{id:'aconite',name:'Winter Aconite',lat:'Eranthis hyemalis',r:1,s:'w',type:'cup',n:6,col:0xf2c94c,cen:0xd98a2e,cm:6,common:1,where:'Open meadow in winter',desc:'A little cup of sunshine sitting on the snow.'},
{id:'crocus',name:'Frost Crocus',lat:'Crocus glacialis',r:2,s:'w',type:'cup',n:6,col:0xa08ad8,cen:0xf2a040,cm:8,common:1,where:'Open meadow in winter',desc:'Purple goblets that open on bright frosty days.'},
{id:'xrose',name:'Christmas Rose',lat:'Helleborus natalis',r:3,s:'w',type:'round',n:5,col:0xf6e2e6,cen:0xe6c34a,cm:8,where:'Beneath the Christmas tree',desc:'Blooms in the deepest winter, right on time for presents.'},
{id:'lotus',name:'Frost Lotus',lat:'Nymphaea crystallina',r:4,s:'w',type:'lily',col:0xbcd8f0,cen:0xf6f0d0,cm:16,glow:.35,where:'Middle of the frozen pond',desc:'Grows up through the ice. Only reachable once the pond freezes.'},
{id:'yule',name:'Star of Yule',lat:'Stella hiemalis',r:4,s:'w',type:'star',n:5,col:0xf6cf5a,cen:0xfff6d0,cm:7,glow:.8,where:'On the tall rock, on winter nights',desc:'Some say it is a star that fell to look at the snow.'},
{id:'harebell',name:'Harebell',lat:'Campanula leporis',r:3,s:'b',type:'bell',col:0xa8a0e8,cen:0xf4f0ff,cm:10,where:'Where a well-fed bunny leads you',desc:'Bunnies keep its hiding places secret. Clover loosens their lips.'},
{id:'puddle',name:'Puddle Lily',lat:'Nymphaea pluvia',r:3,s:'s',type:'cup',n:8,col:0xf6b0c8,cen:0xf2d060,cm:7,where:'In puddles, on rainy days',desc:'Pops up in puddles and vanishes when they dry.'},
{id:'rainbow',name:'Rainbow Iris',lat:'Iris arcuata',r:4,s:'s',type:'rainbow',col:0xe0a0e0,cen:0xfff6d0,cm:11,glow:.15,where:"At the rainbow's end, after rain",desc:'Grows exactly where a rainbow touches the ground. Never twice in the same place.'},
{id:'mist',name:'Mistflower',lat:'Eupatorium nebulae',r:3,s:'b',type:'narrow',n:16,col:0xc8d8f0,cen:0xe8f0ff,cm:8,where:'In the meadow on foggy mornings',desc:'So pale it hides inside the fog. Gone by lunchtime.'},
{id:'stardrop',name:'Stardrop',lat:'Stella caduca',r:4,s:'b',type:'star',n:6,col:0xf8c8e0,cen:0xfff0a0,cm:7,glow:.9,where:'Where a shooting star lands',desc:'On starry nights a shooting star sometimes lands. Something grows there by morning.'},
{id:'selene',name:'Silver Moonflower',lat:'Ipomoea selene',r:4,s:'b',type:'cup',n:5,col:0xe8eef8,cen:0xc8d8ff,cm:12,glow:.9,where:'On the hill under a full moon',desc:'Opens only in full moonlight, like a little silver trumpet.'},
{id:'snowstar',name:'Snow Star',lat:'Chionodoxa nivea',r:3,s:'w',type:'star',n:6,col:0x9ec4f0,cen:0xffffff,cm:7,where:'Out in the meadow on snowy days',desc:'Blue stars that pop up during heavy snowfall.'},
{id:'crystal',name:'Crystal Bloom',lat:'Floris crystallinus',r:3,s:'b',type:'crystal',col:0xa8e0ff,cen:0xe8c8ff,cm:9,glow:.7,where:'Deep in the crystal cave',desc:'Half flower, half gemstone. Hums faintly if you listen.'},
{id:'deepglow',name:'Deepglow Lily',lat:'Lilium profundum',r:4,s:'b',type:'lily',col:0x70f0d0,cen:0xc0a0ff,cm:15,glow:1.2,where:'On the high ledge in the cave',desc:'The brightest thing underground. You will need to jump.'}];
const SPI={};SP.forEach(s=>SPI[s.id]=s);
const SKEY={spring:'p',summer:'s',autumn:'a',winter:'w'};
const inSeason=s=>s.s==='b'||s.s==='r'||s.s.includes(SKEY[season]);
const VAL=[0,8,20,45,90],GR={C:['Bud',.6],B:['Good',1],A:['Fine',1.3],S:['Perfect',1.8]};
const RBOW=[0xe06060,0xf09a50,0xf2d060,0x80c070,0x60a0e0,0xa070d0];
function headGeo(s){const a=[],n=s.n||6,R=(g,i,k=n)=>g.rotateY(i/k*Math.PI*2);let c=null;
switch(s.type){
case 'round':for(let i=0;i<n;i++)a.push(R(Sph(.2,12,8).scale(1,.32,.62).translate(.2,0,0).rotateZ(.12),i));c=Sph(.11,12,8).scale(1,.6,1);break;
case 'pansy':for(let i=0;i<5;i++)a.push(R(Sph(.25,12,8).scale(1,.28,.85).translate(.21,0,0).rotateZ(.1),i,5));c=Sph(.17,12,8).scale(1,.3,1).translate(0,.04,0);break;
case 'narrow':for(let i=0;i<n;i++)a.push(R(Sph(.2,10,6).scale(1.15,.16,.26).translate(.25,0,0).rotateZ(.15),i));c=Sph(.11,12,8).scale(1,.6,1);break;
case 'star':for(let i=0;i<n;i++)a.push(R(Sph(.2,10,6).scale(1.35,.24,.4).translate(.26,0,0).rotateZ(.1),i));c=Sph(.09,12,8).scale(1,.6,1);break;
case 'cup':for(let i=0;i<n;i++)a.push(R(Sph(.16,10,6).scale(1,.28,.55).translate(.15,0,0).rotateZ(1),i));c=Sph(.07,10,6);break;
case 'lily':for(let i=0;i<6;i++)a.push(R(Sph(.24,10,6).scale(1.3,.24,.5).translate(.26,0,0).rotateZ(.6),i,6));for(let i=0;i<5;i++)a.push(R(Sph(.18,10,6).scale(1.2,.24,.5).translate(.18,0,0).rotateZ(1.05),i+.5,5));c=Sph(.08,10,6).translate(0,.12,0);break;
case 'rainbow':for(let i=0;i<6;i++)a.push(tint(R(Sph(.24,10,6).scale(1.3,.22,.48).translate(.27,0,0).rotateZ(i%2?.9:.25),i,6),RBOW[i]));c=Sph(.08,10,6).translate(0,.06,0);break;
case 'crystal':for(let i=0;i<6;i++)a.push(R(new T.OctahedronGeometry(.16,0).scale(.55,.25,1.6).translate(.24,.04,0).rotateZ(.25),i,6));a.push(new T.OctahedronGeometry(.14,0).scale(1,1.6,1).translate(0,.1,0));c=null;break;
case 'bell':a.push(new T.ConeGeometry(.18,.32,16,1,true).translate(0,-.16,0),Sph(.18,16,6,0,Math.PI*2,0,Math.PI*.4).scale(1,.4,1),new T.CylinderGeometry(.012,.012,.25,4).translate(.12,.1,0).rotateZ(.4));c=Sph(.06,8,6).translate(0,-.33,0);break;
case 'pompom':a.push(lumpy(.24,2),Sph(.13,10,6).translate(0,-.26,0));c=null;break;
case 'spike':a.push(new T.CylinderGeometry(.025,.03,.9,6).translate(0,.25,0));for(let i=0;i<7;i++){const y=i*.11-.1,sz=1-i*.1;a.push(new T.ConeGeometry(.1*sz,.2*sz,12,1,true).translate(0,-.1*sz,0).rotateX(Math.PI*.15).translate(0,0,.07).rotateY(i*2.1).translate(0,y,0))}c=Sph(.05,8,6).translate(0,.72,0);break}
s.hg=merge(a);s.cg=c;s.tilt={round:.75,pansy:.75,narrow:.75,star:.75,rainbow:.6,cup:.35,lily:.3,crystal:.2,pompom:0,bell:0,spike:0}[s.type];s.dbl=s.type==='bell'||s.type==='spike';
const vc=s.type==='rainbow';s.pm=(s.type==='crystal'?Ph:L)(vc?0xffffff:s.col,{side:s.dbl?T.DoubleSide:T.FrontSide,vertexColors:vc});if(s.type==='crystal'){s.pm.shininess=120;s.pm.specular.setHex(0xffffff)}s.pm.emissive.setHex(s.col).multiplyScalar(.08);s.cmM=L(s.cen)}
SP.forEach(headGeo);

const stemM=L(0x4e7f3c),lfG=Sph(.17,10,6).scale(1,.22,.5).translate(.16,0,0);
const plantG=merge([new T.CylinderGeometry(.035,.05,.7,6).translate(0,.35,0),lfG.clone().rotateZ(.3).translate(0,.2,0),lfG.clone().rotateZ(.3).rotateY(2.6).translate(0,.32,0)]);
let flowers=[];
function mkFlower(sp,x,z,o={}){const g=new T.Group(),hd=new T.Group();const st=M(plantG,stemM);st.rotation.y=Math.random()*6;g.add(st);
hd.add(M(sp.hg,sp.pm));if(sp.cg)hd.add(M(sp.cg,sp.cmM));hd.position.y=sp.type==='bell'?.78:.72;hd.rotation.x=sp.tilt;g.add(hd);
const y=o.y!=null?o.y:groundAt(x,z,99),sc=sp.r>=3?1.7:1.5;g.position.set(x,y,z);g.scale.setScalar(.001);g.rotation.y=sp.tilt?rand(-.4,.4):rand(0,6);shad(g);ao(g,0,0,.36,.36,.5);scene.add(g);
const f={sp,g,hd,x,z,y,st:'grow',t:-(o.delay||0),ph:Math.random()*9,sc,bloom:o.bloom!=null?o.bloom:rand(.15,1),perfect:Math.random()<(sp.r>=3?.25:.12),size:+(sp.cm*rand(.8,1.25)).toFixed(1),hab:o.hab||null,garden:o.garden||null};flowers.push(f);return f}
function grade(f){return f.bloom<.6?'C':f.perfect&&f.bloom>=1?'S':f.size>=f.sp.cm*1.1?'A':'B'}
function clearOf(x,z,pad){if(cols.some(o=>!o.off&&Math.hypot(o.x-x,o.z-z)<o.r+pad))return false;
if(Math.hypot(x-POND.x,z-POND.z)<POND.r+.8||Math.hypot(x-HILL.x,z-HILL.z)<HILL.r+.3||Math.hypot(x-RING.x,z-RING.z)<RING.r+.6||Math.hypot(x-ROCK.x,z-ROCK.z)<ROCK.r+1)return false;
if(Math.abs(x-GARDEN.x)<2.4&&Math.abs(z-GARDEN.z)<2.4)return false;if(TUN.some(t=>Math.hypot(t.x-x,t.z-z)<1.4))return false;if(maypole.visible&&Math.hypot(x-MP.x,z-MP.z)<3.3)return false;return true}
function meadowSpot(minP,maxR=19.2){for(let k=0;k<20;k++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*maxR,x=Math.cos(a)*r,z=Math.sin(a)*r;
if(!clearOf(x,z,.9))continue;if(Math.hypot(pl.x-x,pl.z-z)<minP)continue;if(flowers.some(f=>Math.hypot(f.x-x,f.z-z)<1.1))continue;return[x,z]}return null}
function spawnCommon(init){const pool=SP.filter(s=>s.common&&inSeason(s));const s=meadowSpot(init?2:4);if(!s)return;const sp=pickOne(pool),n=1+(Math.random()*4|0);
for(let i=0;i<n;i++){const x=s[0]+rand(-1.3,1.3),z=s[1]+rand(-1.3,1.3);if(Math.hypot(x,z)>19.5||!clearOf(x,z,.5)||flowers.some(f=>Math.hypot(f.x-x,f.z-z)<.9))continue;mkFlower(Math.random()<.8?sp:pickOne(pool),x,z,{delay:i*.08})}}
const HAB=[];const hab=(id,x,z,cond,chance,o)=>{const h=Object.assign({sp:SPI[id],x,z,cond:cond||(()=>true),chance:chance||1,f:null,t:rand(0,3)},o||{});HAB.push(h);return h};
let nf=0;const isNight=()=>nf>.5;
TREES.slice(-4).forEach((t,i)=>hab('fox',t.x+[1.5,-1.6,-1.3,1.4][i],t.z+[1.1,1.3,1.5,1.2][i],null,.6));
for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.3;hab('thrift',Math.cos(a)*25,Math.sin(a)*25,null,.5)}
[[-1.4,-3.2],[1.3,-3.6],[0,-4.4]].forEach(([x,z])=>{const q=cot(x,z);hab('violet',q.x,q.z,null,.7)});
hab('edel',HILL.x,HILL.z);hab('saxi',ROCK.x,ROCK.z);hab('yule',ROCK.x+.2,ROCK.z-.2,()=>isNight());
for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.5;hab('moon',POND.x+Math.cos(a)*(POND.r+.9),POND.z+Math.sin(a)*(POND.r+.9),()=>isNight())}
hab('xrose',XT.x-1.7,XT.z-.6);hab('xrose',XT.x+1.8,XT.z-.4,null,.6);hab('lotus',POND.x,POND.z);
[[2.2,6.8],[-6.8,-.8],[5.6,-6.4],[-2.6,-6.6]].forEach(([x,z])=>hab('crystal',CAVE.x+x,CAVE.z+z,null,.8));
hab('deepglow',LEDGE.x,LEDGE.z,null,1,{y:LEDGE.top});
const dynHab={};// event habitats, positioned at runtime
['puddle','rainbow','mist','stardrop','snowstar','harebell'].forEach(id=>{dynHab[id]=[]});
const selHab=hab('selene',HILL.x+1.3,HILL.z-.9,()=>isNight()&&WX.type==='fullmoon');

/* icons */
function drawIcon(cv,s,sil){const g=cv.getContext('2d'),W=cv.width;g.clearRect(0,0,W,W);g.save();g.scale(W/96,W/96);g.translate(48,44);g.lineJoin='round';
const ink=sil?'#5a4434':'#3a241a',fc=sil?'#5a4434':hex(s.col),cc=sil?'#5a4434':hex(s.cen),stem=sil?'#5a4434':'#5f8a48';
if(!sil&&s.glow){const r=g.createRadialGradient(0,-4,4,0,-4,40);r.addColorStop(0,hex(s.col)+'aa');r.addColorStop(1,hex(s.col)+'00');g.fillStyle=r;g.fillRect(-48,-48,96,96)}
g.strokeStyle=stem;g.lineWidth=4;g.beginPath();g.moveTo(0,s.type==='bell'?-10:8);g.quadraticCurveTo(s.type==='bell'?14:3,20,0,46);g.stroke();
g.fillStyle=stem;g.beginPath();g.ellipse(-9,30,9,3.5,-.5,0,7);g.fill();
g.strokeStyle=ink;g.lineWidth=2.5;const P=f=>{g.fillStyle=f;g.fill();g.stroke()};const n=s.n||6;
switch(s.type){
case 'round':case 'pansy':for(let i=0;i<(s.type==='pansy'?5:n);i++){g.save();g.rotate(i/n*Math.PI*2);g.beginPath();g.ellipse(0,-15,11,13,0,0,7);P(fc);g.restore()}g.beginPath();g.arc(0,0,s.type==='pansy'?11:7,0,7);P(cc);break;
case 'narrow':for(let i=0;i<n;i++){g.save();g.rotate(i/n*Math.PI*2);g.beginPath();g.ellipse(0,-17,4.5,14,0,0,7);P(fc);g.restore()}g.beginPath();g.arc(0,0,8,0,7);P(cc);break;
case 'star':for(let i=0;i<n;i++){g.save();g.rotate(i/n*Math.PI*2);g.beginPath();g.moveTo(-6,-4);g.lineTo(0,-30);g.lineTo(6,-4);g.closePath();P(fc);g.restore()}g.beginPath();g.arc(0,0,7,0,7);P(cc);break;
case 'rainbow':for(let i=0;i<6;i++){g.save();g.rotate(i/6*Math.PI*2);g.beginPath();g.ellipse(0,-16,8,15,0,0,7);P(sil?fc:hex(RBOW[i]));g.restore()}g.beginPath();g.arc(0,0,6,0,7);P(cc);break;
case 'crystal':for(let i=0;i<6;i++){g.save();g.rotate(i/6*Math.PI*2);g.beginPath();g.moveTo(0,-4);g.lineTo(-6,-16);g.lineTo(0,-30);g.lineTo(6,-16);g.closePath();P(i%2&&!sil?cc:fc);g.restore()}g.beginPath();g.moveTo(0,-9);g.lineTo(6,0);g.lineTo(0,9);g.lineTo(-6,0);g.closePath();P(sil?fc:'#ffffff');break;
case 'cup':for(const [x,r] of[[-10,-.3],[10,.3],[0,0]]){g.save();g.translate(x,0);g.rotate(r);g.beginPath();g.ellipse(0,-10,8,16,0,0,7);P(fc);g.restore()}g.beginPath();g.arc(0,-2,4,0,7);P(cc);break;
case 'lily':for(const [x,r] of[[-14,-.7],[14,.7],[-6,-.25],[6,.25],[0,0]]){g.save();g.translate(x*.6,4);g.rotate(r);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-10,-14,0,-30);g.quadraticCurveTo(10,-14,0,0);P(fc);g.restore()}g.beginPath();g.arc(0,0,4,0,7);P(cc);break;
case 'bell':g.beginPath();g.moveTo(-12,6);g.quadraticCurveTo(-12,-14,0,-14);g.quadraticCurveTo(12,-14,12,6);g.quadraticCurveTo(0,0,-12,6);P(fc);g.beginPath();g.arc(0,8,3,0,7);P(cc);break;
case 'pompom':g.beginPath();g.arc(0,-6,18,0,7);P(fc);if(!sil){g.fillStyle='rgba(255,255,255,.45)';for(let i=0;i<9;i++){g.beginPath();g.arc(Math.cos(i*2.4)*10,-6+Math.sin(i*2.4)*10,2.5,0,7);g.fill()}}break;
case 'spike':g.strokeStyle=stem;g.lineWidth=3;g.beginPath();g.moveTo(0,8);g.lineTo(0,-36);g.stroke();g.strokeStyle=ink;g.lineWidth=2;for(let i=0;i<6;i++){const y=4-i*8,x=(i%2?1:-1)*5,sz=1-i*.1;g.beginPath();g.ellipse(x,y,7*sz,5*sz,i%2?.3:-.3,0,7);P(fc)}break}
if(!sil){g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(-5,-20,3,6,-.5,0,7);g.fill()}
g.restore()}
function drawHat(cv,id){const g=cv.getContext('2d'),W=cv.width;g.clearRect(0,0,W,W);g.save();g.scale(W/96,W/96);g.translate(48,56);g.lineJoin='round';g.strokeStyle='#3a241a';g.lineWidth=3;const P=f=>{g.fillStyle=f;g.fill();g.stroke()};
switch(id){case 'party':g.beginPath();g.moveTo(-18,14);g.lineTo(0,-34);g.lineTo(18,14);g.closePath();P('#f2c25c');g.beginPath();g.arc(0,-36,6,0,7);P('#fff6e6');break;
case 'beret':g.beginPath();g.ellipse(0,0,32,12,-.15,0,7);P('#8a4a6a');g.beginPath();g.rect(-2,-16,4,6);P('#8a4a6a');break;
case 'pith':g.beginPath();g.ellipse(0,8,36,8,0,0,7);P('#d8c89a');g.beginPath();g.arc(0,6,24,Math.PI,0);g.closePath();P('#d8c89a');break;
case 'prop':g.beginPath();g.arc(0,8,24,Math.PI,0);g.closePath();P('#e05050');g.beginPath();g.rect(-26,-24,52,5);P('#f2c25c');break;
case 'top':g.beginPath();g.ellipse(0,12,32,7,0,0,7);P('#2a2430');g.beginPath();g.rect(-18,-30,36,42);P('#2a2430');g.beginPath();g.rect(-18,2,36,7);P('#c4523f');break;
case 'wizard':g.beginPath();g.ellipse(0,12,34,7,0,0,7);P('#4a5ab0');g.beginPath();g.moveTo(-20,10);g.lineTo(6,-40);g.lineTo(20,10);g.closePath();P('#4a5ab0');g.fillStyle='#ffe080';g.fillRect(-4,-10,5,5);break;
case 'crown':g.beginPath();g.moveTo(-24,12);g.lineTo(-24,-14);g.lineTo(-12,-2);g.lineTo(0,-22);g.lineTo(12,-2);g.lineTo(24,-14);g.lineTo(24,12);g.closePath();P('#f2c25c');g.beginPath();g.arc(0,2,4,0,7);P('#e04050');break;
case 'straw':g.beginPath();g.ellipse(0,8,36,8,0,0,7);P('#ecd08a');g.beginPath();g.arc(0,6,20,Math.PI,0);g.closePath();P('#ecd08a');break}
g.restore()}
