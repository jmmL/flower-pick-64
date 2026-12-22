/* ===== spring and autumn: looks, flowers, seasonal plumbing ===== */
const SNAME={spring:'Spring',summer:'Summer',autumn:'Autumn',winter:'Winter'},SORDER=['spring','summer','autumn','winter'];
const nextSeason=()=>SORDER[(SORDER.indexOf(season)+1)%4];
const SPOTS=[],perFrame=[],onSeason=[],onLand=[];
/* state added by this update, kept inside the save */
const q4=()=>S.q4||(S.q4={apples:0,berries:0,crumbles:0,acorns:0});

/* --- which season each flower blooms in: b any, r rare (special skies, any season) --- */
const WHEN={poppy:'s',butter:'s',corn:'s',fox:'s',daisy:'b',thrift:'b',violet:'b',edel:'b',saxi:'b',moon:'b',truffle:'b',harebell:'b',mist:'b',pansy:'psa',puddle:'b',crystal:'b',deepglow:'b',rainbow:'r',stardrop:'r',selene:'r'};
for(const id in WHEN)SPI[id].s=WHEN[id];
const seasonLabel=s=>s.s==='b'||s.s==='psa'?'Any season':s.s==='r'?'Rare':SNAME[SORDER.find(k=>SKEY[k]===s.s)];
const seasonNote=s=>s.s==='r'?'Rare: it needs a special sky.':s.s.length===1&&s.s!=='b'?`Only in ${seasonLabel(s).toLowerCase()}.`:'';
[
{id:'primrose',name:'Primrose',lat:'Primula vernalis',r:1,s:'p',type:'round',n:5,col:0xfaec9a,cen:0xf2a022,cm:6,common:1,where:'Open meadow in spring',desc:'Pale as butter, and the first to say hello.'},
{id:'tulip',name:'Wild Tulip',lat:'Tulipa silvestris',r:1,s:'p',type:'cup',n:6,col:0xe8485a,cen:0xf2d060,cm:11,common:1,where:'Open meadow in spring',desc:'A bright red goblet held up very straight.'},
{id:'bluebell',name:'Bluebell',lat:'Hyacinthoides nemoralis',r:2,s:'p',type:'bell',col:0x5a66d8,cen:0xe8e8ff,cm:14,where:'Under the trees in spring',desc:'Nodding blue bells that like company.'},
{id:'blossom',name:'Cherry Blossom',lat:'Prunus jucunda',r:3,s:'p',type:'round',n:5,col:0xfbc4d8,cen:0xd8608a,cm:5,where:'Shaken loose by jumping beside a tree in spring',desc:'A sprig that floated down when somebody hopped.'},
{id:'dandelion',name:'Dandelion Clock',lat:'Taraxacum horologium',r:3,s:'p',type:'pompom',col:0xf4f4ee,cen:0xf4f4ee,cm:8,where:'Here and there in the spring meadow',desc:'Tells the time, if you blow hard enough.'},
{id:'magnolia',name:'Dawn Magnolia',lat:'Magnolia aurorae',r:4,s:'p',type:'lily',col:0xfce4f0,cen:0xc86090,cm:15,glow:.3,where:'On the hill at first light in spring',desc:'Opens with the sunrise and closes before breakfast.'},
{id:'michaelmas',name:'Michaelmas Daisy',lat:'Aster autumnalis',r:1,s:'a',type:'narrow',n:18,col:0x9a68d0,cen:0xf2b830,cm:8,common:1,where:'Open meadow in autumn',desc:'A shaggy purple star for the end of September.'},
{id:'saffron',name:'Meadow Saffron',lat:'Colchicum pratense',r:1,s:'a',type:'cup',n:6,col:0xd8a0e0,cen:0xf08a20,cm:9,common:1,where:'Open meadow in autumn',desc:'Comes up bare, without any leaves to hide behind.'},
{id:'heather',name:'Heather',lat:'Calluna collina',r:2,s:'a',type:'spike',col:0xb04898,cen:0xe8a0d0,cm:25,where:'On the slopes of the little hill in autumn',desc:'Springy purple sprigs. The whole hill smells of honey.'},
{id:'lantern',name:'Chinese Lantern',lat:'Alkekengi lucerna',r:3,s:'a',type:'pompom',col:0xf2701c,cen:0xf2701c,cm:9,glow:.5,where:'Among the pumpkins in autumn',desc:'A papery orange lamp that glows at dusk.'},
{id:'toadlily',name:'Toad Lily',lat:'Tricyrtis bufonis',r:3,s:'a',type:'star',n:6,col:0xe8d8f0,cen:0x7a2a7a,cm:7,where:'Beside the pond in autumn',desc:'Freckled all over, like the toad it is named for.'},
{id:'ghost',name:'Ghost Orchid',lat:'Dendrophylax umbrae',r:4,s:'a',type:'pansy',col:0xe4fff2,cen:0xa0e8c8,cm:9,glow:1,where:'Behind the cottage, in autumn fog or after dark',desc:'Pale and shy. Some say it floats.'},
{id:'lavender',name:'Lavender',lat:'Lavandula aestiva',r:1,s:'s',type:'spike',col:0x8a78d8,cen:0xb8a8f0,cm:30,common:1,where:'Open meadow in summer',desc:'Rub a leaf and your paws smell lovely all day.'},
{id:'sunflower',name:'Sunflower',lat:'Helianthus gopheri',r:3,s:'s',type:'narrow',n:16,col:0xfcc21c,cen:0x5a3418,cm:35,where:'Beside the garden in summer',desc:'Taller than a gopher, and very pleased about it.'}
].forEach(s=>{SP.push(s);SPI[s.id]=s;headGeo(s)});
Object.assign(HINTS,{primrose:'Primroses are all over the spring meadow. Pale yellow!',tulip:'Red tulips, standing up straight. You cannot miss them.',bluebell:'Look under the trees for blue bells.',blossom:'Stand by a tree and jump. Then jump again! Something might fall down.',dandelion:'The fluffy white balls pop up all over in spring.',magnolia:'Be on top of the little hill as the sun comes up.',michaelmas:'Purple shaggy daisies, everywhere in autumn.',saffron:'Pink goblets with no leaves. All over the meadow.',heather:'The hill goes purple in autumn. Go and see!',lantern:'Something orange hides by the pumpkins, and it is not a pumpkin.',toadlily:'Spotty flowers by the pond. Toads not included.',ghost:'Behind the cottage, when it is foggy or dark. Do not be scared.',lavender:'Purple spikes in the summer meadow. Follow your nose.',sunflower:'It is next to the garden. It is BIG.'});

/* --- where the special ones grow --- */
const spring=()=>season==='spring',autumn=()=>season==='autumn';
[[-10,-3],[11,-8],[15,1],[-14,-9]].forEach(([x,z],i)=>{hab('bluebell',x+1.4,z+.9,null,.8);hab('bluebell',x-1.2,z+1.3,null,.6)});
for(let i=0;i<4;i++){const a=i*1.45+.4;hab('heather',HILL.x+Math.cos(a)*2.7,HILL.z+Math.sin(a)*2.7,null,.8)}
for(let i=0;i<3;i++){const a=i*2.1+3;hab('dandelion',Math.cos(a)*11,Math.sin(a)*9,null,.7)}
hab('magnolia',HILL.x-.8,HILL.z+.6,()=>tday>=.93||tday<.14);
hab('lantern',8.2,-10.6,null,.6);hab('toadlily',POND.x+3.6,POND.z-1.4,null,.6);
{const q=cot(2.6,-3.4);hab('ghost',q.x,q.z,()=>isNight()||WX.fog>.3,.7)}
hab('sunflower',GARDEN.x+3,GARDEN.z-.5,null,.8);
let blossomCD=0;
onLand.push(()=>{if(season!=='spring'||blossomCD>0||flowers.some(f=>f.sp.id==='blossom'))return;const t=TREES.find(t=>Math.hypot(t.x-pl.x,t.z-pl.z)<2.6*t.s);if(!t)return;
burst(pl.x,2.6,pl.z,[0xfbc4d8,0xffffff],26,{k:'petal',spd:2,up:2,life:2.2,spread:1});if(Math.random()<.45){blossomCD=30;const a=Math.atan2(pl.x-t.x,pl.z-t.z)+.7,x=t.x+Math.sin(a)*2,z=t.z+Math.cos(a)*2;mkFlower(SPI.blossom,x,z,{delay:.5,bloom:rand(.7,1)});sfx.magic()}});

/* --- palettes --- */
const groundTex=(base,blot,flecks,n,rx,ry)=>ctex(128,128,g=>{g.fillStyle=base;g.fillRect(0,0,128,128);blots(g,60,blot,5,18,128);for(let i=0;i<n;i++){g.fillStyle=flecks[i%flecks.length];g.beginPath();g.ellipse(2+rnd()*124,2+rnd()*124,rx,ry,rnd()*6,0,7);g.fill()}},8,8);
const sprT=groundTex('#8fbc52',['rgba(120,170,58,.5)','rgba(196,226,116,.35)','rgba(150,196,82,.4)'],['#fff6fa','#f8c4d8','#fbe37a'],60,1.3,1.3),
 autT=groundTex('#b59c4c',['rgba(150,118,50,.45)','rgba(202,166,80,.4)','rgba(122,126,60,.4)'],['#c4562c','#d98b2b','#a8402a','#e0a93a'],130,2.6,1.5);
SEAS.spring=Object.assign({},SEAS.summer,{ground:sprT,side:sideTex('#8fbc52'),leaf:[0xf2a8c2,0xf8c8d8,0x9ccc62],ced:0x589458,stem:0x559a3a,cap:0x86bc56});
SEAS.autumn=Object.assign({},SEAS.summer,{ground:autT,side:sideTex('#b59c4c'),leaf:[0xd4602a,0xe09428,0xac3c2a],ced:0x54724a,bun:0xb88a62,roof:0xa85a3c,stem:0x767038,cap:0xac8a44});
const skyset=(day,dusk)=>({day:Object.assign({},PAL.summer.day,day),dusk:Object.assign({},PAL.summer.dusk,dusk),night:PAL.summer.night});
PAL.spring=skyset({top:C(0x80c0ea),hor:C(0xfce8ee),fog:C(0xf0e6ea),hs:C(0xfff0f0),hg:C(0x6c8450),hi:.6,dc:C(0xffeccc),di:.72},{top:C(0x9a94cc),hor:C(0xf8bcc0),fog:C(0xe8bcc0)});
PAL.autumn=skyset({top:C(0x7e9ac0),hor:C(0xf8ce98),fog:C(0xeac6a0),hs:C(0xffdcb0),hg:C(0x76603a),hi:.66,dc:C(0xffb466),di:.88},{top:C(0x7c78a8),hor:C(0xf2985c),fog:C(0xdc9c78)});
SONGS.spring=Object.assign({},SONGS.day,{bpm:112,lead:'fl'});SONGS.autumn=Object.assign({},SONGS.day,{bpm:88,lead:'mar',sw:.16});

/* --- drifting petals and leaves, plus scenery that belongs to one season --- */
const sprG=new T.Group(),autG=new T.Group();scene.add(sprG,autG);
const drift=[],driftM=[0,1,2].map(i=>B(0xffffff,{side:T.DoubleSide}));
{const g=new T.PlaneGeometry(.2,.13);for(let i=0;i<60;i++){const m=M(g,driftM[i%3]);scene.add(m);drift.push({m,x:rand(-12,12),y:rand(0,7),z:rand(-12,12),o:rand(0,9)})}}
onSeason.push(s=>{sprG.visible=s==='spring';autG.visible=s==='autumn';const c=s==='spring'?[0xffd8e6,0xfff4f8,0xf8b0cc]:[0xd8642e,0xe39a2f,0xb2402c];driftM.forEach((m,i)=>m.color.setHex(c[i]));drift.forEach(d=>d.m.visible=s==='spring'||s==='autumn');grassM.color.setHex(s==='spring'?0xd8f4b8:s==='autumn'?0xffca78:0xffffff)});
perFrame.push(dt=>{if(blossomCD>0)blossomCD-=dt;if(season!=='spring'&&season!=='autumn')return;const leaf=season==='autumn'?1.5:1;drift.forEach(d=>{d.y-=dt*(.5+d.o%1*.4);d.x+=dt*(.5+Math.sin(now+d.o)*.6);if(d.y<0){d.y=rand(5,7);d.x=rand(-14,8);d.z=rand(-12,12)}d.m.visible=area==='top';d.m.position.set(pl.x+d.x,d.y,pl.z+d.z);d.m.rotation.set(now*2+d.o,now+d.o,d.o);d.m.scale.setScalar(leaf)})});
