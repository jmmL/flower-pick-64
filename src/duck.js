/* ===== the duck: lives on the pond, quacks a lot, eats duckweed, and tastes whatever you give it ===== */
/* S.q.duck keeps the score (out of 5) for each thing it has tasted. A flower fed to it leaves the satchel,
   but stays in the journal. */

/* what it thinks of everything: [quacks out of 5, what it has to say] */
const TASTE={
 poppy:[3,'Papery. Like eating a very small red napkin. Quack.'],butter:[4,'Buttery! Well. Not really. But nearly!'],corn:[2,'Too frilly. It tickles on the way down.'],daisy:[3,'A good honest daisy. Crunchy middle.'],
 fox:[1,'PTOO! Spotty AND bitter. No no no.'],thrift:[4,'Salty! Like a chip from the seaside.'],violet:[4,'Small but fancy. Tastes like a sweetie.'],edel:[2,'Woolly. I have eaten a sock. It was like that.'],
 saxi:[2,'Tastes of rock. Tough little thing.'],moon:[5,'It GLOWS. My tummy is a lamp! QUACK!'],truffle:[4,'Muddy, nutty, lovely. A gopher grows good snacks.'],pansy:[5,'Fizzy! I saw a fairy. She was cross.'],
 snowdrop:[2,'Cold. My beak has gone numb.'],aconite:[3,'Sunny in the middle, frosty outside.'],crocus:[3,'Purple flavour. A sound, sensible purple.'],xrose:[4,'Tastes like presents. And a bit like ribbon.'],
 lotus:[5,'Crunchy ice and sweet petals. A pond pudding!'],yule:[5,'Warm all the way to my feet. My cold, cold feet.'],harebell:[4,'Sweet. Somewhere a bunny is upset with us.'],puddle:[5,'Puddle flavoured! My favourite flavour of wet.'],
 rainbow:[5,'It tastes of ALL the colours. Even the hiding ones.'],mist:[1,'Did I eat it? Was there anything there?'],stardrop:[4,'Zingy! I am quacking sparkles.'],selene:[4,'Cool and quiet. I shall be quiet too. QUACK.'],
 snowstar:[3,'A crunchy bit of sky.'],crystal:[1,'That is a ROCK. You gave a duck a rock.'],deepglow:[3,'Very bright. I can see my own insides.'],
 primrose:[4,'Soft and mild. Tastes like the first warm day.'],tulip:[3,'A cup with nothing in it. Good chewy cup.'],bluebell:[3,'It rang on the way down.'],blossom:[5,'Pink snow! More pink snow, please!'],
 dandelion:[2,'Pff! Fluff everywhere. Fluff up my nose.'],magnolia:[4,'So big. Lemony. I need a little sit down.'],michaelmas:[3,'A daisy in its autumn coat. Nice.'],saffron:[2,'Much too posh for a duck.'],
 heather:[2,'Twiggy. Like eating a tiny broom.'],lantern:[3,'Pop! There was a berry hiding inside.'],toadlily:[1,'Tastes like it has been sat on by a toad.'],ghost:[4,'BOO! ...Sorry. It was in my throat.'],
 bluepoppy:[5,'Blue! It tastes of snowy mountains. I have never been up one. Now I have.'],
 mallow:[4,'Ooh, smooth. Listen: QUAAACK. What a voice!'],
 lavender:[1,'Soap! I am clean on the inside. Yuck.'],sunflower:[5,'SEEDS! Hundreds of seeds! Best day ever!'],
 padina:[3,'Wavy. Chewy. Tastes of holidays.'],wineglass:[4,'A little salty drink. Cheers!'],harpoon:[2,'Prickly. It argued with me.'],
 carnwhite:[4,'Crisp and clean. I feel very well dressed.'],carnpink:[3,'Frilly. It tickles all the way down.'],carnred:[5,'Salty AND fancy. Ten out of... oh. Five.'],
 wine:[5,'OH. Oh my. Warm toes, fizzy beak, two of everything. HIC! I LOVE it. QUACK!'],grape:[4,'Ooh! They burst! Little juicy balloons. I really like these.'],
 apple:[4,'Crunch! Juicy! Some of it even went in my mouth.'],berry:[5,'Squish! Now my beak is purple. Worth it.'],crumble:[5,'HOT. CRUMBLY. FRUITY. I will never be the same duck.'],clover:[3,'Leafy. The bunnies can keep the rest.']};
const duckNote=id=>{const n=S.q.duck&&S.q.duck[id];return n?` The duck gave it ${n} quack${n>1?'s':''} out of 5.`:''};

/* --- the model: one skin from tail to crown, with a hinged bill --- */
/* every flower and what the duck made of it, for the New Game+ journal: n is 0 until it has had one */
function duckVerdicts(){return SP.map(s=>{const n=(S.q.duck||{})[s.id]||0;return{id:s.id,name:s.name,n,line:n?(TASTE[s.id]||[3,'Quack.'])[1]:''}})}

const duckG=new T.Group(),duckB=new T.Group(),duckNeck=new T.Group(),duckJaw=new T.Group(),duckFeet=new T.Group();
let duckBend;
{const{ball,limb}=clay,W=0xf8efda,V=(x,y,z)=>new T.Vector3(x,y,z),PIV=[0,.36,.24];
const P=[ball([0,.2,-.07],[.34,.27,.47],W),ball([0,.24,.2],[.29,.26,.27],W,{k:.15}),limb([0,.25,-.38],[0,.5,-.64],.18,.035,W,{k:.1}),
 limb([0,.34,.27],[0,.68,.38],.16,.12,W,{k:.11}),ball([0,.77,.42],[.19,.18,.195],W,{k:.06})];
for(const s of[-1,1])P.push(ball([s*.29,.3,-.1],[.1,.17,.31],0xe6d6b6,{k:.025}),limb([s*.3,.32,-.28],[s*.19,.4,-.55],.07,.02,0xd8c6a4,{k:.03}));
const geo=clay.mesh(P,{cell:.022});duckB.add(M(geo,clay.skin));
duckBend=clay.rig(geo,{head:{at:PIV,w:(x,y,z)=>clay.ss(0,.32,(y-.38)+(z-.3)*.5)}});
duckNeck.position.set(...PIV);duckB.add(duckNeck);const head=new T.Group();head.position.set(-PIV[0],-PIV[1],-PIV[2]);duckNeck.add(head);
const bill=Ph(0xf29a28,{shininess:50}),dark=Ph(0x1a0f0a,{shininess:120,specular:0x999999});
prop(head,Sph(1,16,10),bill,0,.748,.62).scale.set(.084,.044,.12);
/* a broad flat end to the bill, a dark nail at its tip and two nostrils */
prop(head,Sph(1,16,10),bill,0,.74,.695).scale.set(.093,.027,.07);prop(head,Sph(1,8,6),Ph(0xc86a18),0,.752,.755).scale.set(.028,.012,.02);
for(const s of[-1,1])prop(head,Sph(.009,6,5),dark,s*.028,.784,.66);
duckJaw.position.set(0,.715,.54);head.add(duckJaw);prop(duckJaw,Sph(1,12,8),Ph(0xd87a18),0,-.008,.08).scale.set(.072,.022,.095);
for(const s of[-1,1]){prop(head,Sph(.034,12,10),dark,s*.14,.815,.545);prop(head,Sph(.01,6,5),B(0xffffff),s*.148,.828,.574)}
/* folded wings, three rows of long feathers each, and the curl over the tail */
const quill=[0xfdf8ea,0xf0e4c8,0xdccba6].map(c=>L(c));
for(const s of[-1,1])[[.388,.355,-.17,.16],[.383,.3,-.23,.19],[.362,.25,-.27,.17]].forEach(([x,y,z,len],i)=>{const f=prop(duckB,Sph(1,12,8),quill[i],s*x,y,z);f.scale.set(.022,.036,len);f.rotation.set(.2,s*.27,0,'YXZ')});
prop(duckB,new T.TubeGeometry(new T.CatmullRomCurve3([[0,.47,-.6],[0,.57,-.68],[0,.64,-.655],[0,.635,-.585],[0,.59,-.575]].map(p=>new T.Vector3(...p))),16,.019,6,false),quill[0],0,0,0);
/* webbed feet, which only show when the pond is frozen and it has to stand about */
{const w=new T.Shape();w.moveTo(-.025,-.04);[[-.12,.17],[-.055,.14],[0,.21],[.055,.14],[.12,.17],[.025,-.04]].forEach(p=>w.lineTo(...p));
const web=new T.ExtrudeGeometry(w,{depth:.022,bevelEnabled:false}).rotateX(Math.PI/2),toe=new T.CylinderGeometry(.011,.011,1,6).rotateX(Math.PI/2);
for(const s of[-1,1]){prop(duckFeet,new T.CylinderGeometry(.03,.03,.2,6),bill,s*.13,-.05,0);prop(duckFeet,web,bill,s*.13,-.125,.02);
for(const[x,z]of[[-.12,.17],[0,.21],[.12,.17]]){const t=prop(duckFeet,toe,Ph(0xd87a18),s*.13+x/2,-.125,.02+z/2);t.scale.z=Math.hypot(x,z);t.rotation.y=Math.atan2(x,z)}}}
duckB.add(duckFeet);duckG.add(duckB);duckG.scale.setScalar(1.5);shad(duckG);scene.add(duckG)}

/* --- duckweed: a few flat, quiet patches. It gets eaten and grows back --- */
const weedM=L(0x93bd62,{depthWrite:false}),leafG=new T.CircleGeometry(.085,8).rotateX(-Math.PI/2);
const weeds=[[.5,2.6],[1.9,1.9],[3.0,2.8],[4.3,2.3],[5.4,2.9]].map(([a,r])=>{const gs=[];for(let i=0;i<22;i++){const t=i*2.4,d=Math.sqrt(i/22)*.5;gs.push(leafG.clone().scale(1-i%3*.18,1,1-i%3*.18).translate(Math.cos(t)*d*1.3,0,Math.sin(t)*d))}
const m=M(merge(gs),weedM);m.renderOrder=1;m.position.set(POND.x+Math.cos(a)*r,.047,POND.z+Math.sin(a)*r);m.rotation.y=a;scene.add(m);return{m,x:m.position.x,z:m.position.z,k:1}});

/* --- its voice --- */
function quackSound(d,v,p=0){if(!AC||v<=.002)return;const t=at(d),o=osc('sawtooth',rand(560,660),t),f=AC.createBiquadFilter(),g=gn(.0001,t);o.frequency.exponentialRampToValueAtTime(330,t+.15);f.type='bandpass';f.Q.value=3.5;f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(1500,t+.05);f.frequency.linearRampToValueAtTime(950,t+.15);
g.gain.linearRampToValueAtTime(v,t+.018);g.gain.setValueAtTime(v,t+.08);g.gain.exponentialRampToValueAtTime(.0001,t+.17);o.connect(f);f.connect(g);panTo(g,p,sfxBus);o.start(t);o.stop(t+.2)}
/* the word floats up too, for anyone playing with the sound off */
const quackWords=[0,1,2].map(()=>{const s=word('Quack!','#ffd866');s.scale.set(1.5,.75,1);s.visible=false;scene.add(s);return{s,t:0}});let quackN=0;
const duck={x:POND.x+1.6,z:POND.z+1.2,ang:0,tx:POND.x-1,tz:POND.z+1.5,t:2,st:'swim',weed:null,call:1,open:0,queue:[],food:null,eat:0};
function quack(n,loud){for(let i=0;i<n;i++)duck.queue.push({t:i*.24,v:loud})}
function quackNow(v){const dx=duck.x-pl.x,dz=duck.z-pl.z;duck.open=.18;quackSound(0,v,clamp((dx*CYc-dz*CYs)/10,-.8,.8));
const w=quackWords[quackN++%3];w.t=.9;w.s.visible=true;w.s.position.set(duck.x+rand(-.8,.8),1.9,duck.z+rand(-.2,.2))}

/* --- feeding time --- */
function duckFood(id){const g=new T.Group();
if(SPI[id]){const s=SPI[id],h=M(s.hg,s.pm);h.rotation.x=.5;h.position.y=.08;g.add(h);g.scale.setScalar(.8)}
else if(id==='apple'){prop(g,Sph(.17,14,10),Ph(0xd83a30,{shininess:80}),0,.13,0);prop(g,new T.CylinderGeometry(.015,.015,.09,5),L(0x5a3a1a),0,.31,0)}
else if(id==='berry')[[0,.1,0],[.07,.08,.03],[-.06,.08,.04],[.01,.16,.02],[0,.08,-.07]].forEach(p=>prop(g,Sph(.065,8,6),Ph(0x3a1848,{shininess:90}),...p))
else if(id==='wine'){const glass=Ph(0xe8f4ff,{shininess:140,transparent:true,opacity:.45,depthWrite:false});prop(g,new T.CylinderGeometry(.09,.09,.015,12),glass,0,.01,0);prop(g,new T.CylinderGeometry(.014,.014,.13,6),glass,0,.08,0);prop(g,new T.CylinderGeometry(.11,.06,.16,12),glass,0,.22,0);prop(g,new T.CylinderGeometry(.09,.055,.09,12),Ph(0x8a1030,{shininess:100}),0,.19,0)}
else if(id==='grape')[[0,.22,0],[.07,.18,.02],[-.07,.18,-.02],[0,.17,.07],[.04,.11,-.03],[-.04,.11,.03],[0,.05,0]].forEach(p=>prop(g,Sph(.055,8,6),Ph(0x8a1f48,{shininess:90}),...p))
else if(id==='crumble'){prop(g,new T.CylinderGeometry(.28,.22,.13,16),Ph(0x5a84b0,{shininess:70}),0,.07,0);const top=prop(g,lumpy(.25,2),L(0xd89a48),0,.13,0);top.scale.y=.45}
else for(let i=0;i<3;i++){const a=i*2.09;prop(g,new T.CircleGeometry(.11,10).rotateX(-Math.PI/2),L(0x5fa04a),Math.cos(a)*.1,.06,Math.sin(a)*.1)}
shad(g);scene.add(g);return g}
function duckMenu(){const out=S.satchel.map(x=>({id:x.id,x,t:SPI[x.id].name,r:GR[x.g][0]+' · '+x.cm+'cm'+(x.vis?' ★':''),icon:SPI[x.id]}));
if(q4().crumble)out.push({id:'crumble',t:'Blackberry & apple crumble',r:'Still warm'});
if(stock().apples)out.push({id:'apple',t:'An apple',r:'You have '+stock().apples});
if(stock().berries)out.push({id:'berry',t:'A blackberry',r:'You have '+stock().berries});
if(clover)out.push({id:'clover',t:'Some clover',r:'You have '+clover});
if(q4().wine)out.push({id:'wine',t:'A little glass of wine',r:'From Sue'});
if(q4().grapes)out.push({id:'grape',t:'A bunch of grapes',r:'Red and ripe'});
return out}
/* why someone might be sorry to see this go, or nothing if it is easy to get another */
function duckPrecious(it){const x=it.x;
if(it.id==='crumble')return'You baked it for somebody.';
if(it.id==='wine')return'Sue only pours one every five days.';
if((it.id==='apple'||it.id==='berry')&&crumbly())return'You might want it for a crumble.';
if(!x)return'';
if(S.q.crownAsk&&!S.q.crownDone&&CROWN[season].includes(x.id))return S.ng?'It is one of the flowers for Gus\u2019s crown.':"It is one of the flowers for Erika's crown.";
if(x.id===S.wish&&!S.ng)return'Erika is wishing for one.';
if(x.vis)return'It has a visitor, so it is worth double.';
if(x.g==='S')return'It is a Perfect specimen.';
if(SPI[x.id].r>=3)return'It is a rare one.';
return''}
function duckTake(it){
if(it.x){const i=S.satchel.indexOf(it.x);if(i<0)return false;S.satchel.splice(i,1)}
else if(it.id==='crumble'){if(!q4().crumble)return false;q4().crumble=0}
else if(it.id==='clover'){if(!clover)return false;clover--}
else if(it.id==='wine'||it.id==='grape'){const k=it.id==='wine'?'wine':'grapes';if(!q4()[k])return false;q4()[k]=0}
else{const k=it.id==='apple'?'apples':'berries',carried=it.id==='apple'?'picked':'berries';if(q4()[carried]>0)q4()[carried]--;else if(larder()[k]>0)larder()[k]--;else return false}
return true}
function duckFeed(it){if(!duckTake(it))return;const[n,line]=TASTE[it.id]||[3,'Quack.'];(S.q.duck||(S.q.duck={}))[it.id]=n;updHud();save(true);
mode='busy';tgt=null;pl.vx=pl.vz=0;duck.st='eat';duck.eat=1.7;duck.food=duckFood(it.id);duck.col=SPI[it.id]?SPI[it.id].col:0xfff6d0;duck.ang=Math.atan2(pl.x-duck.x,pl.z-duck.z)+.9;
quack(2,.14);after(.45,()=>sfx.munch());after(1.05,()=>sfx.munch());
if(it.id==='wine')after(1.6,()=>duck.tipsy=7);
after(1.75,async()=>{if(n>3){confetti(duck.x,1.2,duck.z,n*7)}else if(n<2)burst(duck.x,1,duck.z,0x9ad8ff,14,{spd:2,up:3});
quack(Math.max(1,n),.16);await say([['Duck',`${line} ${n} quack${n>1?'s':''} out of 5.`]]);endTalk();duck.st='swim';duck.t=0})}
/* a flower you could pick is always what A does, however close the duck is */
const flowerInReach=()=>flowers.some(f=>(f.st==='idle'||f.st==='grow')&&!f.garden&&Math.hypot(f.x-pl.x,f.z-pl.z)<(f.sp.sea?1.9:1.4));
const duckSpot=spot({x:duck.x,z:duck.z,r:3.2,label:'Hello',on:()=>area==='top'&&duck.st!=='eat'&&!flowerInReach(),act:async()=>{tgt=null;pl.vx=pl.vz=0;quack(2,.15);
const list=duckMenu();if(!list.length){await narrate('The duck peers hopefully at your empty paws. Quack?');return}
const opts=list.map(o=>({t:o.t,r:o.r,icon:o.icon}));opts.push('Never mind');
const i=await ask('Duck','Quack? It is looking very hard at your satchel.',opts);endTalk();if(i>=list.length)return;
const it=list[i],why=duckPrecious(it);if(!why){duckFeed(it);return}
askSure(`Give away ${it.id==='apple'?'an apple':it.id==='berry'?'a blackberry':it.id==='wine'?'the glass of wine':'your '+(it.x?SPI[it.id].name:'crumble')}?`,why+' Once it is eaten, it is gone.','Keep it','Give it to the duck',()=>duckFeed(it))}});

/* on the frozen pond it keeps this far out from the middle, where the frost lotus grows */
const ICE_IN=2.6,ICE_OUT=3.1;
onSeason.push(n=>{duck.st='swim';duck.t=0;if(n==='winter'){duck.x=duck.tx=POND.x+2.4;duck.z=duck.tz=POND.z+1.8}weeds.forEach(w=>w.k=1)});
perFrame.push(dt=>{const ice=season==='winter';
weeds.forEach(w=>{if(duck.weed!==w)w.k=Math.min(1,w.k+dt/60);w.m.visible=!ice&&w.k>.05;w.m.scale.set(w.k,1,w.k)});
quackWords.forEach(w=>{if(w.t<=0)return;w.t-=dt;w.s.position.y+=dt*.7;w.s.material.opacity=Math.min(1,w.t*3);if(w.t<=0)w.s.visible=false});
for(let i=duck.queue.length;i--;){const q=duck.queue[i];q.t-=dt;if(q.t<=0){duck.queue.splice(i,1);quackNow(q.v)}}
duck.open=Math.max(0,duck.open-dt);
/* a drop of wine leaves it swaying for a little while */
duck.tipsy=Math.max(0,(duck.tipsy||0)-dt);duckG.rotation.z=duck.tipsy?Math.sin(now*5)*.28*Math.min(1,duck.tipsy/2):0;
const px=pl.x-POND.x,pz=pl.z-POND.z,pd=Math.hypot(px,pz),dp=Math.hypot(duck.x-pl.x,duck.z-pl.z),company=area==='top'&&pd<POND.r+3.2&&mode!=='title';
/* chatter: often by day, sleepily at night, and quieter the further off you are */
if((mode==='play'||mode==='sit')&&area==='top'){duck.call-=dt;if(duck.call<=0){const sleepy=isNight();duck.call=sleepy?rand(9,15):rand(1.6,4.5);const loud=.15*Math.pow(clamp(1-dp/22,0,1),1.6)*(sleepy?.5:1);
 if(dp<22){const n=sleepy?1:1+(Math.random()*Math.random()*4|0);quack(n,loud)}}}
let dip=0,speed=ice?.5:.7;
if(duck.st==='eat'){duck.eat-=dt;/* if the talk about it was lost, carry on */if(duck.eat<-3&&mode==='play')duck.st='swim';dip=.6+Math.sin(now*15)*.3;
 const fx=duck.x+Math.sin(duck.ang)*1.05,fz=duck.z+Math.cos(duck.ang)*1.05;if(duck.food){duck.food.position.set(fx,.05,fz);const k=clamp(duck.eat/1.2,0,1);duck.food.scale.setScalar((duck.food.userData.s||(duck.food.userData.s=duck.food.scale.x))*k)
  if(duck.eat<=0){scene.remove(duck.food);duck.food=null}else if(Math.random()<dt*14)burst(fx,.25,fz,duck.col,1,{spd:1.2,up:2,life:.5})}
 if(duck.eat<=0)dip=0}
else if(partyTarget(duck)){const pt=partyTarget(duck);duck.weed=null;duck.st='swim';duck.tx=pt.x;duck.tz=pt.z;speed=Math.max(1,pt.sp);duck.t=0;duck.dance=pt.dance}
else if(company&&ice&&pd<2.2){duck.weed=null;/* you are out in the middle: it waits at the edge, off to one side, and leaves the lotus to you */
 const across=px*CYc-pz*CYs;if(Math.abs(across)>.3||!duck.edge)duck.edge=across>0?-1:1;
 duck.tx=POND.x+CYc*duck.edge*ICE_OUT;duck.tz=POND.z-CYs*duck.edge*ICE_OUT;speed=1.2;duck.t=1}
else if(company){duck.weed=null;/* paddles over to the bank nearest you, hoping */
 const r=clamp(pd-1.4,ice?ICE_IN:0,POND.r-.8),a=Math.atan2(pz,px),/* a little to one side, so you are not standing in the way of it */
  side=k=>Math.abs((POND.x+Math.cos(a+k)*r-pl.x)*CYc-(POND.z+Math.sin(a+k)*r-pl.z)*CYs);if(!duck.side||side(.6*duck.side)+.5<side(-.6*duck.side))duck.side=side(.6)>side(-.6)?1:-1;
 duck.tx=POND.x+Math.cos(a+.6*duck.side)*r;duck.tz=POND.z+Math.sin(a+.6*duck.side)*r;speed=ice?1:1.6;duck.t=1}
else{duck.t-=dt;
 if(duck.st==='nibble'){const w=duck.weed;dip=.85+Math.sin(now*11)*.2;w.k=Math.max(.15,w.k-dt*.16);if(duck.t<=0){duck.st='swim';duck.weed=null;duck.t=0;quack(2,.1*clamp(1-dp/22,0,1))}}
 else if(duck.t<=0){const full=ice?[]:weeds.filter(w=>w.k>.5);
  if(full.length&&Math.random()<.65){duck.weed=pickOne(full);duck.tx=duck.weed.x;duck.tz=duck.weed.z}else{duck.weed=null;const a=rand(0,6.3),r=rand(ice?ICE_IN:1.3,ice?ICE_OUT:2.9);duck.tx=POND.x+Math.cos(a)*r;duck.tz=POND.z+Math.sin(a)*r}duck.t=rand(5,9)}}
let moving=false;
if(duck.st!=='eat'){let gx=duck.tx,gz=duck.tz;
 /* on the ice it goes round the edge, never across the middle */
 if(ice&&!party.on.includes(duck)&&Math.hypot(gx-POND.x,gz-POND.z)<POND.r&&Math.hypot(duck.x-POND.x,duck.z-POND.z)<POND.r){const at=Math.atan2(duck.z-POND.z,duck.x-POND.x),d=Math.atan2(gz-POND.z,gx-POND.x)-at,turnBy=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(turnBy)>.7){const to=at+Math.sign(turnBy)*.7;gx=POND.x+Math.cos(to)*ICE_OUT;gz=POND.z+Math.sin(to)*ICE_OUT}}
 const dx=gx-duck.x,dz=gz-duck.z,d=Math.hypot(dx,dz),reach=duck.weed?.75:.12;
 if(d>reach){const mv=Math.min(d-reach+.01,speed*dt);duck.x+=dx/d*mv;duck.z+=dz/d*mv;duck.ang=turn(duck.ang,Math.atan2(dx,dz),Math.min(1,dt*5));moving=true}
 else if(duck.weed&&duck.st==='swim'){duck.st='nibble';duck.t=rand(2.5,4)}
 else if(company)duck.ang=turn(duck.ang,turn(Math.atan2(pl.x-duck.x,pl.z-duck.z),CYAW,.55),Math.min(1,dt*3))
 if(company&&duck.st==='nibble')duck.st='swim'}
/* out of the pond it walks, and if it was left a long way off it finds its own way home */
const out=Math.hypot(duck.x-POND.x,duck.z-POND.z),ashore=out>POND.r-.3,follow=party.on.includes(duck);if(!follow){duck.dance=false;if(out>16){duck.x=POND.x;duck.z=POND.z+1;duck.tx=duck.x;duck.tz=duck.z}}
duckG.visible=area==='top';duckFeet.visible=ice||ashore;
duckG.position.set(duck.x,ice||ashore?Math.max(0,groundAt(duck.x,duck.z,0))+.22+(duck.dance?Math.abs(Math.sin(now*8))*.3:moving?Math.abs(Math.sin(now*9))*.05:0):.04+Math.sin(now*2.2)*.012,duck.z);duckG.rotation.y=duck.ang+(duck.dance?Math.sin(now*3)*1.2:0);
duckB.rotation.z=moving?Math.sin(now*(ice?9:5))*(ice?.14:.04):0;duckB.rotation.x+=(dip*.2-duckB.rotation.x)*Math.min(1,dt*9);
const a=duckNeck.rotation.x+(dip+(moving?Math.sin(now*6)*.08:0)-duckNeck.rotation.x)*Math.min(1,dt*9);duckNeck.rotation.x=a;duckBend({head:[a,0,0]});
duckJaw.rotation.x=duck.open>0?Math.sin(duck.open/.18*Math.PI)*.55:duck.st!=='swim'?Math.abs(Math.sin(now*14))*.3:0;
duckSpot.x=duck.x;duckSpot.z=duck.z});
