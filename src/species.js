/* ===== species ===== */
const SP=[
{id:'poppy',name:'Meadow Poppy',lat:'Papaver pratense',r:1,s:'s',col:0xe8261c,cen:0x1c1420,cm:9,common:1,where:'Open meadow',desc:'Papery red petals that flutter in the lightest breeze.'},
{id:'butter',name:'Buttercup',lat:'Ranunculus aureus',r:1,s:'s',col:0xffe018,cen:0xf09000,cm:6,common:1,where:'Open meadow',desc:'So glossy it shines a little gold onto your chin.'},
{id:'corn',name:'Cornflower',lat:'Centaurea caerulea',r:1,s:'s',col:0x3f6cf0,cen:0x8a48d8,cm:8,common:1,where:'Open meadow',desc:'A frilly blue that bees adore. Opal Butterflies rest on nothing else.'},
{id:'daisy',name:'Ox-eye Daisy',lat:'Leucanthemum bovis',r:1,s:'b',col:0xffffff,cen:0xffc400,cm:7,common:1,where:'Open meadow, even in snow',desc:'The cheerful one. Hardy enough to peep through winter snow.'},
{id:'fox',name:'Foxglove',lat:'Digitalis vulpina',r:2,s:'s',col:0xc0329a,cen:0xffd8f0,cm:30,where:'In the shade beside trees',desc:'Tall spires of speckled bells. Likes a tree to lean on.'},
{id:'thrift',name:'Sea Thrift',lat:'Armeria maritima',r:3,s:'s',col:0xff7ab0,cen:0xffd0e4,cm:10,where:'Down on the sandy shore',desc:'Pink pom-poms that grow where salt spray falls.'},
{id:'violet',name:'Shade Violet',lat:'Viola umbrosa',r:3,s:'s',col:0x6a22c8,cen:0xffa000,cm:5,where:'In a shady hollow of Oak Wood',desc:'Shy and small. Never seen where the sun can reach it.'},
{id:'edel',name:'Hilltop Edelweiss',lat:'Leontopodium colli',r:3,s:'b',col:0xfbf8ec,cen:0xc8b820,cm:6,where:'Top of Stony Hill',desc:'Woolly white stars that only grow up high.'},
{id:'saxi',name:'Cliff Saxifrage',lat:'Saxifraga rupestris',r:3,s:'s',col:0xf04080,cen:0xffd030,cm:5,where:'On top of Far Rock',desc:'"Stone-breaker". Grows where nobody can step on it.'},
{id:'moon',name:'Moonbell',lat:'Campanula lunaris',r:3,s:'b',col:0xb8e4ff,cen:0xfff2a0,cm:12,glow:1.1,where:'Around the pond, only at night',desc:'Glows softly after dark. Closes up and hides by morning.'},
{id:'truffle',name:'Truffle Lily',lat:'Lilium subterraneum',r:3,s:'b',col:0xff7a10,cen:0x6a1c08,cm:14,where:'Dug up from sparkling soil',desc:'Its bulb grows deep underground. A gopher speciality!'},
{id:'pansy',name:'Fairy Pansy',lat:'Viola mystica',r:4,s:'s',col:0x7a38c0,cen:0xffd818,cm:6,where:'Inside the mushroom ring',desc:'Appears in a fairy ring when somebody dances in it.'},
{id:'snowdrop',name:'Snowdrop',lat:'Galanthus nivalis',r:1,s:'w',col:0xffffff,cen:0x2a9a30,cm:9,common:1,where:'Open meadow in winter',desc:'Nods its little head as if it is shy of the cold. Robins love it.'},
{id:'aconite',name:'Winter Aconite',lat:'Eranthis hyemalis',r:1,s:'w',col:0xffd010,cen:0x5a9a28,cm:6,common:1,where:'Open meadow in winter',desc:'A little cup of sunshine sitting on the snow.'},
{id:'crocus',name:'Frost Crocus',lat:'Crocus glacialis',r:2,s:'w',col:0xa070e8,cen:0xff7000,cm:8,common:1,where:'Open meadow in winter',desc:'Purple goblets that open on bright frosty days.'},
{id:'xrose',name:'Christmas Rose',lat:'Helleborus natalis',r:3,s:'w',col:0xfff0ea,cen:0xffc800,cm:8,where:'Beneath the Christmas tree',desc:'Blooms in the deepest winter, right on time for presents.'},
{id:'lotus',name:'Frost Lotus',lat:'Nymphaea crystallina',r:4,s:'w',col:0x90d0ff,cen:0xffe870,cm:16,glow:.35,where:'Middle of the frozen pond',desc:'Grows up through the ice. Only reachable once the pond freezes.'},
{id:'yule',name:'Star of Yule',lat:'Stella hiemalis',r:4,s:'w',col:0xffc820,cen:0xfff0a0,cm:7,glow:.8,where:'On Far Rock, on winter nights',desc:'Some say it is a star that fell to look at the snow.'},
{id:'harebell',name:'Harebell',lat:'Campanula leporis',r:3,s:'b',col:0x6878f0,cen:0xffffff,cm:10,where:'Where a well-fed bunny leads you',desc:'Bunnies keep its hiding places secret. Clover loosens their lips.'},
{id:'puddle',name:'Puddle Lily',lat:'Nymphaea pluvia',r:3,s:'s',col:0xff70a0,cen:0xffd020,cm:7,where:'In puddles, on rainy days',desc:'Pops up in puddles and vanishes when they dry.'},
{id:'rainbow',name:'Rainbow Iris',lat:'Iris arcuata',r:4,s:'s',col:0xe0a0e0,cen:0xfff6d0,cm:11,glow:.15,where:"At the rainbow's end, after rain",desc:'Grows exactly where a rainbow touches the ground. Never twice in the same place.'},
{id:'mist',name:'Mistflower',lat:'Eupatorium nebulae',r:3,s:'b',col:0xd8e4ff,cen:0xf8fcff,cm:8,where:'In the meadow on foggy mornings',desc:'So pale it hides inside the fog. Gone by lunchtime.'},
{id:'stardrop',name:'Stardrop',lat:'Stella caduca',r:4,s:'b',col:0xff90c8,cen:0xfff0a0,cm:7,glow:.9,where:'Where a shooting star lands',desc:'On starry nights a shooting star sometimes lands. Something grows there by morning.'},
{id:'selene',name:'Silver Moonflower',lat:'Ipomoea selene',r:4,s:'b',col:0xe8f0ff,cen:0x88a0ff,cm:12,glow:.25,where:'On the hill under a full moon',desc:'Opens only in full moonlight, like a little silver trumpet.'},
{id:'snowstar',name:'Snow Star',lat:'Chionodoxa nivea',r:3,s:'w',col:0x3888f8,cen:0xffffff,cm:7,where:'Out in the meadow on snowy days',desc:'Blue stars that pop up during heavy snowfall.'},
{id:'crystal',name:'Crystal Bloom',lat:'Floris crystallinus',r:3,s:'b',col:0x88e0ff,cen:0xc890ff,cm:9,glow:.7,where:'Deep in the crystal cave',desc:'Half flower, half gemstone. Hums faintly if you listen.'},
{id:'deepglow',name:'Deepglow Lily',lat:'Lilium profundum',r:4,s:'b',col:0x40f0cc,cen:0x8030d8,cm:15,glow:1.2,where:'On the high ledge in the cave',desc:'The brightest thing underground. You will need to jump.'}];
const SPI={};SP.forEach(s=>SPI[s.id]=s);
/* the flowers this journal is collecting: a few (ng:1) only exist in New Game+ */
const flowerList=()=>SP.filter(s=>!s.ng||S.ng);
const SKEY={spring:'p',summer:'s',autumn:'a',winter:'w'};
const inSeason=s=>s.s==='b'||s.s==='r'||s.s.includes(SKEY[season]);
const VAL=[0,8,20,45,90],GR={C:['Bud',.6],B:['Good',1],A:['Fine',1.3],S:['Perfect',1.8]};
const RBOW=[0xe06060,0xf09a50,0xf2d060,0x80c070,0x60a0e0,0xa070d0];
SP.forEach(buildFlora);

const stemM=L(0x4e7f3c,{vertexColors:true,side:T.DoubleSide});
let flowers=[];
function mkFlower(sp,x,z,o={}){const g=new T.Group(),hd=new T.Group();g.add(M(sp.sg,stemM));
hd.add(M(sp.hg,sp.pm));hd.position.y=sp.hy;hd.rotation.x=sp.tilt;g.add(hd);
const y=o.y!=null?o.y:groundAt(x,z,99),sc=sp.sea?2:sp.r>=3?1.7:1.5;g.position.set(x,y,z);g.scale.setScalar(.001);g.rotation.y=sp.face?CYAW+rand(-.4,.4):rand(0,6);shad(g);ao(g,0,0,.36,.36,.5);scene.add(g);
const f={sp,g,hd,x,z,y,st:'grow',t:-(o.delay||0),ph:Math.random()*9,sc,bloom:o.bloom!=null?o.bloom:rand(.15,1),perfect:Math.random()<(sp.r>=3?.25:.12),size:+(sp.cm*rand(.8,1.25)).toFixed(1),hab:o.hab||null,garden:o.garden||null};flowers.push(f);return f}
function grade(f){return f.bloom<.6?'C':f.perfect&&f.bloom>=1?'S':f.size>=f.sp.cm*1.1?'A':'B'}
function clearOf(x,z,pad){if(cols.some(o=>!o.off&&Math.hypot(o.x-x,o.z-z)<o.r+pad))return false;
if(Math.hypot(x-POND.x,z-POND.z)<POND.r+.8||Math.hypot(x-HILL.x,z-HILL.z)<HILL.r*.5||Math.hypot(x-RING.x,z-RING.z)<RING.r+.6||Math.hypot(x-ROCK.x,z-ROCK.z)<ROCK.r+1)return false;
if(Math.abs(x-GARDEN.x)<2.4&&Math.abs(z-GARDEN.z)<2.4)return false;if(TUN.some(t=>Math.hypot(t.x-x,t.z-z)<1.4))return false;if(maypole.visible&&Math.hypot(x-MP.x,z-MP.z)<3.3)return false;return true}
const HOMEAT={x:-21,z:0};
function meadowSpot(minP,maxR=24){const c=area!=='top'?HOMEAT:pl;for(let k=0;k<30;k++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*maxR,x=c.x+Math.cos(a)*r,z=c.z+Math.sin(a)*r;
if(shoreD(x,z)>-2.8||!clearOf(x,z,.9))continue;if(Math.hypot(pl.x-x,pl.z-z)<minP)continue;if(flowers.some(f=>Math.hypot(f.x-x,f.z-z)<1.1))continue;return[x,z]}return null}
/* Meadow flowers are planted over the whole island, so they are already there when Gus comes near. A new one
   only comes up well away from him, except while the island is first being planted. */
const MEADOW=135,UNSEEN=36;
const commons=()=>flowers.reduce((n,f)=>n+(f.hab||f.garden||f.st==='held'?0:1),0);
function islandSpot(minP){for(let k=0;k<30;k++){const a=Math.random()*Math.PI*2,r=Math.sqrt(Math.random())*51,x=Math.cos(a)*r,z=Math.sin(a)*r;
if(shoreD(x,z)>-2.8||!clearOf(x,z,.9)||(area==='top'&&Math.hypot(pl.x-x,pl.z-z)<minP)||flowers.some(f=>Math.hypot(f.x-x,f.z-z)<1.1))continue;return[x,z]}return null}
function plantMeadow(){for(let k=0;k<200&&commons()<MEADOW;k++)spawnCommon(true)}
function spawnCommon(init){const pool=SP.filter(s=>s.common&&inSeason(s));const s=islandSpot(init?2:UNSEEN);if(!s)return;const sp=pickOne(pool),n=1+(Math.random()*4|0);
for(let i=0;i<n;i++){const x=s[0]+rand(-1.3,1.3),z=s[1]+rand(-1.3,1.3);if(shoreD(x,z)>-2.5||!clearOf(x,z,.5)||flowers.some(f=>Math.hypot(f.x-x,f.z-z)<.9))continue;if(!init&&area==='top'&&Math.hypot(pl.x-x,pl.z-z)<UNSEEN)continue;mkFlower(Math.random()<.8?sp:pickOne(pool),x,z,{delay:i*.08})}}
const HAB=[];const hab=(id,x,z,cond,chance,o)=>{const h=Object.assign({sp:SPI[id],x,z,cond:cond||(()=>true),chance:chance||1,f:null,t:rand(0,3)},o||{});HAB.push(h);return h};
let nf=0;const isNight=()=>nf>.5;
TREES.slice(-4).forEach((t,i)=>hab('fox',t.x+[1.5,-1.6,-1.3,1.4][i],t.z+[1.1,1.3,1.5,1.2][i],null,.6));
for(let i=0;i<10;i++){const p=shoreAt(i*36+17,3);hab('thrift',p.x,p.z,null,.5)}
[[12,-36],[13.5,-38],[10.5,-38]].forEach(([x,z])=>hab('violet',x,z,null,.7));
hab('edel',HILL.x,HILL.z);hab('saxi',ROCK.x,ROCK.z);hab('yule',ROCK.x+.2,ROCK.z-.2,()=>isNight());
for(let i=0;i<5;i++){const a=i/5*Math.PI*2+.5;hab('moon',POND.x+Math.cos(a)*(POND.r+.9),POND.z+Math.sin(a)*(POND.r+.9),()=>isNight())}
hab('xrose',XT.x-1.7,XT.z-.6);hab('xrose',XT.x+1.8,XT.z-.4,null,.6);hab('lotus',POND.x,POND.z);
[[2.2,6.8],[-6.8,-.8],[5.6,-6.4],[-2.6,-6.6]].forEach(([x,z])=>hab('crystal',CAVE.x+x,CAVE.z+z,null,.8));
hab('deepglow',LEDGE.x,LEDGE.z,null,1,{y:LEDGE.top});
const dynHab={};// event habitats, positioned at runtime
['puddle','rainbow','mist','stardrop','snowstar','harebell'].forEach(id=>{dynHab[id]=[]});
const selHab=hab('selene',HILL.x+1.3,HILL.z-.9,()=>isNight()&&WX.type==='fullmoon');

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
