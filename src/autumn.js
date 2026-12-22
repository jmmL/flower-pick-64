/* ===== autumn: apples, squirrels, Sue, pigeons, blackberries, crumble, pumpkins ===== */
const fallen=(x,z,n,r,col)=>{for(let i=0;i<n;i++){const a=rnd()*6.3,d=Math.sqrt(rnd())*r;prop(autG,Sph(.07,8,6),Ph(col,{shininess:60}),x+Math.cos(a)*d,.08,z+Math.sin(a)*d)}};
const tell=t=>narrate(t);

/* --- apple bobbing --- */
{const P={x:-8.8,z:-4.4},g=new T.Group();prop(g,new T.CylinderGeometry(.85,.7,.9,18,1,true),L(0x9a6c44,{side:T.DoubleSide}),0,.45,0);for(const y of[.2,.75])prop(g,new T.TorusGeometry(y<.5?.74:.83,.05,6,24).rotateX(Math.PI/2),L(0x55463a),0,y,0);
prop(g,new T.CircleGeometry(.82,24).rotateX(-Math.PI/2),Ph(0x6aa0c0,{shininess:120}),0,.78,0);const ap=[0,1,2,3,4].map(i=>prop(g,Sph(.17,12,10),Ph(i%2?0xd83a30:0x9ac840,{shininess:80}),0,.82,0));solid(g,P.x,P.z,1,autG);
perFrame.push(()=>{if(autumn())ap.forEach((a,i)=>{const t=now*.5+i*1.26;a.position.set(Math.cos(t)*.52,.82+Math.sin(now*3+i)*.04,Math.sin(t)*.52)})});
function bob(){let t=0,got=0,tries=5,msg='',chomp=0;const A=[0,1,2,3,4].map(i=>({x:i*130,worm:i===1||Math.random()<.2,red:Math.random()<.6,v:90+Math.random()*80,gone:0}));
const draw=()=>{const c=mgx;c.clearRect(0,0,600,600);c.fillStyle='#4f86a8';c.beginPath();c.roundRect?c.roundRect(10,220,580,370,60):c.rect(10,220,580,370);c.fill();c.lineWidth=14;c.strokeStyle='#8a5b3a';c.stroke();
c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=4;for(let i=0;i<9;i++){const x=40+i*62,y=330+(i%3)*80+Math.sin(t*2+i)*6;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+20,y-10,x+40,y);c.stroke()}
const gy=60+Math.sin(chomp*Math.PI)*190;c.fillStyle='#b67d4e';c.strokeStyle='#3a241a';c.lineWidth=6;c.beginPath();c.arc(300,gy,62,0,7);c.fill();c.stroke();c.fillStyle='#3a241a';for(const s of[-1,1]){c.beginPath();c.arc(300+s*22,gy-10,8,0,7);c.fill()}c.fillStyle='#fffbf2';c.fillRect(288,gy+30,24,22);c.strokeRect(288,gy+30,24,22);
A.forEach(a=>{if(a.gone)return;const y=300+Math.sin(t*4+a.x*.02)*14;c.fillStyle=a.red?'#d83a30':'#9ac840';c.beginPath();c.arc(a.x,y,46,0,7);c.fill();c.stroke();c.strokeStyle='#5a3a1a';c.beginPath();c.moveTo(a.x,y-44);c.lineTo(a.x+8,y-66);c.stroke();c.strokeStyle='#3a241a';c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(a.x-16,y-16,10,15,-.6,0,7);c.fill();
if(a.worm&&Math.sin(t*2.3+a.x*.01)>.55){c.strokeStyle='#e89a9a';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(a.x+18,y+4);c.quadraticCurveTo(a.x+46,y-4,a.x+44,y-30);c.stroke();c.strokeStyle='#3a241a';c.lineWidth=6}});
c.fillStyle='#fbefd6';c.font='30px "Lilita One",sans-serif';c.textAlign='center';c.fillText(msg,300,560)};
const bite=()=>{if(chomp>0)return;if(!tries){closeMg();return}tries--;chomp=1;sfx.pop();const a=A.find(a=>!a.gone&&Math.abs(a.x-300)<52);
if(!a){msg='Splash! Nothing but water.';sfx.hmph()}else{a.gone=1;if(a.worm){msg='Eww! A worm waved at you.';sfx.hmph()}else{got++;q4().apples++;msg='Crunch! A good one.';sfx.munch();save()}}
mgNote(`${tries} bites left. Apples in your satchel: ${q4().apples}`);if(!tries){MG.al='Done';$('mgA').textContent='Done';msg=`${got} good apple${got===1?'':'s'}!`}};
openMg({title:'Apple bobbing',note:`Bite when an apple is under Gus. Watch for worms! ${tries} bites.`,al:'Bite!',bl:'Stop',a:bite,tap:bite,tick:dt=>{t+=dt;chomp=Math.max(0,chomp-dt*2.2);A.forEach(a=>{a.x+=a.v*dt;if(a.x>640)a.x=-40});draw()}});draw()}
spot({x:P.x,z:P.z+1,r:1.8,label:'Bob',on:here('autumn'),act:bob})}

/* --- squirrels bury acorns and grow round. One has a smart red jacket. --- */
{const furS=L(0xb8622c),grey=L(0x9a8a80),SQ=[];
const mk=(x,z,jacket)=>{const g=new T.Group(),b=new T.Group();g.add(b);const fur=jacket||x>0?furS:grey;const body=prop(b,Sph(.27,14,10),fur,0,.3,0);prop(b,Sph(.19,14,10),fur,0,.62,.14);
for(const s of[-1,1]){prop(b,new T.ConeGeometry(.06,.16,8),fur,s*.11,.83,.1);prop(b,Sph(.03,8,6),eyeM,s*.08,.66,.31)}prop(b,Sph(.14,10,8),creamM,0,.29,.19).scale.z=.5;
[[0,.3,-.3,.16],[0,.55,-.42,.2],[0,.82,-.4,.22],[0,1.02,-.28,.15]].forEach(([x,y,z,r])=>prop(b,Sph(r,12,10),fur,x,y,z));
const nut=prop(b,Sph(.08,8,6),L(0xa87838),0,.42,.36);
if(jacket){const red=Ph(0xc8242c,{shininess:40});prop(b,new T.CylinderGeometry(.22,.31,.34,16,1,true),red,0,.33,.01);for(const s of[-1,1]){prop(b,new T.BoxGeometry(.12,.2,.04),red,s*.1,.48,.25).rotation.z=s*.5;prop(b,Sph(.09,10,8),red,s*.26,.38,.1)}for(const y of[.24,.36])prop(b,Sph(.028,8,6),Ph(0xf2c25c,{shininess:120}),0,y,.31)}
shad(g);autG.add(g);SQ.push({g,b,body,nut,x,z,tx:x,tz:z,t:rand(0,3),st:'go',jacket})};
mk(6,-3,1);mk(-12,2,0);mk(10,0,0);mk(-6,4,0);
const fat=()=>1+Math.min(.8,q4().acorns*.035);let grow=20;
perFrame.push(dt=>{if(!autumn())return;grow-=dt;if(grow<0&&mode==='play'){grow=25;q4().acorns++}
SQ.forEach((s,i)=>{s.t-=dt;const f=fat();s.b.scale.set(f,1+(f-1)*.25,f);
if(s.st==='bury'){s.b.rotation.x=.5;s.b.position.y=Math.abs(Math.sin(now*16))*.06;if(Math.random()<dt*6)burst(s.x,.15,s.z,0x8a6040,1,{k:'dirt',spd:1,up:2,life:.4,sz:.6});if(s.t<=0){s.st='go';s.t=6;const p=meadowSpot(0,16);if(p){[s.tx,s.tz]=p}s.nut.visible=true}}
else{s.b.rotation.x=0;const dx=s.tx-s.x,dz=s.tz-s.z,d=Math.hypot(dx,dz),sp=(3.2/f)*dt;if(d>.2&&s.t>0){const near=s.jacket&&Math.hypot(pl.x-s.x,pl.z-s.z)<2.2;if(!near){s.x+=dx/d*sp;s.z+=dz/d*sp;s.b.position.y=Math.abs(Math.sin(now*10+i))*.25/f;s.g.rotation.y=Math.atan2(dx,dz)}else{s.b.position.y=0;s.g.rotation.y=Math.atan2(pl.x-s.x,pl.z-s.z)}pushOut(s)}else{s.st='bury';s.t=2.2;s.nut.visible=false}}
s.g.position.set(s.x,groundAt(s.x,s.z,0),s.z)})});
const R=SQ[0],talk=spot({x:6,z:-3,r:1.8,label:'Chat',on:here('autumn'),act:()=>tell(pickOne(['"Good day! You are admiring the jacket. Everyone does. It is my burying jacket."',`"I have buried ${q4().acorns+12} acorns this autumn. I remember where nearly three of them are."`,fat()>1.4?'"I am not fat. I am ready for winter."':'"Must eat. Must bury. Mostly eat."']))});
perFrame.push(()=>{talk.x=R.x;talk.z=R.z});
for(const t of[[-10,-3],[11,-8],[15,1]])fallen(t[0],t[1]+1.6,9,1.2,0xa87838)}

/* --- Sue, a much-loved panda with hardly any fur left --- */
{const g=new T.Group(),w=L(0xe6dccb),k=L(0x4a4440),patch=L(0xc8b898);
prop(g,Sph(.34,16,12),w,0,.38,0).scale.y=1.05;const hd=new T.Group();hd.position.y=.93;g.add(hd);prop(hd,Sph(.3,16,12),w,0,0,0);
for(const s of[-1,1]){prop(hd,Sph(.11,10,8),k,s*.23,.25,0);prop(hd,Sph(.085,10,8),k,s*.11,.03,.25).scale.z=.5;prop(g,Sph(.13,10,8),k,s*.34,.46,.08).scale.set(.7,1.4,.7);prop(g,Sph(.14,10,8),k,s*.2,.1,.24).scale.z=1.4}
const eyeL=prop(hd,Sph(.035,8,6),eyeM,-.11,.04,.31),eyeR=prop(hd,Sph(.055,10,8),Ph(0x4a78d4,{shininess:100}),.11,.04,.3);prop(hd,Sph(.04,8,6),k,0,-.08,.3);
const bald=[prop(g,Sph(.12,8,6),patch,.14,.48,.25),prop(hd,Sph(.09,8,6),patch,-.12,.16,.22)];bald.forEach(m=>m.scale.z=.35);
const stitch=prop(g,new T.TorusGeometry(.3,.03,6,24).rotateX(Math.PI/2),L(0xc8242c),0,.66,0);
g.rotation.y=CYAW;const P={x:2.6,z:-11.6};g.scale.setScalar(1.15);solid(g,P.x,P.z,.55,autG);
const st=()=>q4().sue||(q4().sue={ask:0,eye:0,fluff:0,thread:0,done:0});
const F=[[-14,4],[7,13],[16,-9]],fluff=F.map(([x,z])=>{const f=new T.Group();for(let i=0;i<14;i++)prop(f,Sph(.09,6,4),B(0xffffff),rand(-.22,.22),.45+rand(-.15,.15),rand(-.22,.22));prop(f,paint(new T.CylinderGeometry(.02,.02,.4,4),[1,1,1]),stemM,0,.2,0);f.position.set(x,0,z);autG.add(f);return f});
const eye=prop(autG,new T.CylinderGeometry(.14,.14,.06,14),Ph(0x222222,{shininess:120,specular:0xffffff}),-4.4,.12,9.4);
const show=()=>{const s=st();eyeR.visible=true;eyeL.visible=!!(s.eye||s.done);if(!s.done){eyeR.visible=true}bald.forEach(m=>m.visible=!s.done);stitch.visible=!!s.done;eye.visible=s.ask&&!s.eye;fluff.forEach((f,i)=>f.visible=s.ask&&!(s.fluff&(1<<i)))};
onSeason.push(show);
perFrame.push(()=>{if(!autumn())return;hd.rotation.z=Math.sin(now*1.3)*.12;g.position.y=st().done?Math.abs(Math.sin(now*4))*.12:0});
const count=n=>[1,2,4].filter(b=>n&b).length;
spot({x:P.x,z:P.z+1,r:1.7,label:'Sue',on:here('autumn'),act:async()=>{const s=st();
if(s.done){await tell(pickOne(['"Look at me! Hardly a draught anywhere," says Sue.','Sue gives you a very soft, very careful hug.','"Being loved is hard on the fur," says Sue. "Worth it."']));return}
if(!s.ask){s.ask=1;show();save();await say([['Sue','Oh, hello. Don\'t mind me. I\'m Sue. I\'ve been cuddled nearly bald.'],['Sue','I\'ve lost an eye, my stuffing is thin, and I\'m coming apart at the neck.'],['Sue','My eye rolled off near the mushroom ring. Thistledown would make lovely stuffing. And Erika has red thread.']]);endTalk();return}
if(s.eye&&s.fluff===7&&s.thread){s.done=1;S.coins+=30;updHud();show();save(true);sfx.magic();burst(P.x,1.2,P.z,[0xfff6d0,0xffc0d0],36,{spd:2,up:4});await say([['','Stitch, stuff, stitch. Gopher paws are very good with a needle.'],['Sue','I feel plump! I feel splendid! Here, I was sitting on these. Thirty coins.']]);endTalk();return}
await say([['Sue',`Still looking: ${[s.eye?'':'my eye',s.fluff===7?'':`${3-count(s.fluff)} more thistledown`,s.thread?'':'red thread from Erika'].filter(Boolean).join(', ')}.`]]);endTalk()}});
spot({x:-4.4,z:9.4,r:1.1,label:'Pick up',on:()=>autumn()&&!!st().ask&&!st().eye,act:()=>{st().eye=1;show();save();sfx.magic();hint("Sue's eye!",3)}});
F.forEach(([x,z],i)=>spot({x,z,r:1.2,label:'Gather',on:()=>autumn()&&!!st().ask&&!(st().fluff&(1<<i)),act:()=>{st().fluff|=1<<i;show();save();sfx.ok();burst(x,.6,z,0xffffff,14,{k:'petal',spd:1,up:2,life:1.5});hint(`Thistledown ${count(st().fluff)} of 3`,3)}}));
spot({x:-3.9,z:-8.6,r:1.5,label:'Thread?',on:()=>autumn()&&!!st().ask&&!st().thread&&!isNight(),act:async()=>{st().thread=1;save();await say([[SE,'Red thread? For SUE? Take the whole reel. Be gentle with her!']]);endTalk()}})}

/* --- pigeons who have had rather too many fermented berries --- */
{const P={x:7.5,z:1.5},bm=L(0x8a94a8),nm=Ph(0x5a9a80,{shininess:90}),birds=[];fallen(P.x,P.z,34,2.2,0xc81830);
for(let i=0;i<4;i++){const g=new T.Group(),b=new T.Group();g.add(b);prop(b,Sph(.22,14,10),bm,0,.28,0).scale.set(.9,.85,1.35);prop(b,Sph(.11,10,8),nm,0,.46,.2);const hd=new T.Group();hd.position.set(0,.6,.25);b.add(hd);prop(hd,Sph(.1,10,8),bm,0,0,0);prop(hd,new T.ConeGeometry(.03,.1,6).rotateX(Math.PI/2),L(0xe8b040),0,-.02,.13);
for(const s of[-1,1]){prop(hd,Sph(.022,6,4),eyeM,s*.06,.03,.07);prop(b,new T.CylinderGeometry(.015,.015,.14,4),L(0xd86a6a),s*.08,.08,0)}prop(b,new T.BoxGeometry(.18,.04,.24),bm,0,.28,-.34);shad(g);autG.add(g);birds.push({g,b,hd,a:i*1.7,o:i*2.3})}
perFrame.push(dt=>{if(!autumn())return;birds.forEach((q,i)=>{const t=now*.4+q.o,drunk=(t%3)>1.1;if(drunk){q.a+=Math.sin(now*1.7+q.o)*dt*2.5}const r=1+.7*Math.sin(t*.7);q.g.position.set(P.x+Math.cos(q.a)*r,0,P.z+Math.sin(q.a)*r);q.g.rotation.y=-q.a+Math.sin(now*3+q.o)*(drunk?.8:0);
q.b.rotation.z=drunk?Math.sin(now*4+q.o)*.5:0;q.hd.rotation.x=drunk?0:Math.max(0,Math.sin(now*7+q.o))*1.1;q.hd.position.y=drunk?.6:.6-Math.max(0,Math.sin(now*7+q.o))*.28;if(drunk&&Math.random()<dt*.5)burst(q.g.position.x,.9,q.g.position.z,0xd8b0ff,2,{spd:.3,up:1,life:1,g:-.5,sz:.6})})});
spot({x:P.x,z:P.z,r:1.9,label:'Look',on:here('autumn'),act:()=>tell(pickOne(['The berries have gone fizzy. One pigeon hiccups and sits down in the middle of its own feet.','"Coo," says a pigeon, to a pebble. "Coooo." It thinks you are two gophers.','A pigeon takes off, thinks better of it, and lands on its face. It is fine. It is very fine.']))})}

/* --- blackberries, and a crumble for Professor Hoot --- */
{[[-15,1],[-12.5,-6.5],[13,-10.5]].forEach(([x,z],i)=>{const g=new T.Group();for(let k=0;k<3;k++)prop(g,bushG,leafM[2],(k-1)*.55,.35,(k%2)*.3).scale.setScalar(.55);
const berries=[];for(let k=0;k<16;k++){const b=new T.Group();for(let j=0;j<5;j++)prop(b,Sph(.045,6,4),Ph(k%4?0x2a1030:0x8a1838,{shininess:100}),rand(-.04,.04),rand(-.04,.04),rand(-.04,.04));const a=rand(0,6.3),e=rand(.1,1);b.position.set(Math.cos(a)*(.75-e*.3),.35+e*.4,Math.sin(a)*(.55-e*.2)+.1);g.add(b);berries.push(b)}
solid(g,x,z,1.2,autG);let back=0;
perFrame.push(dt=>{if(back>0){back-=dt;if(back<=0)berries.forEach(b=>b.visible=true)}});
spot({x,z,r:1.8,label:'Pick',on:()=>autumn()&&area==='top'&&back<=0,act:()=>{back=60;berries.forEach(b=>b.visible=false);q4().berries+=3;save();sfx.ok();burst(x,.8,z,0x6a2050,10,{spd:1,up:2,life:.7});hint(`Blackberries: ${q4().berries}. Ouch, prickly!`,3)}})});
const stump=new T.Group();prop(stump,new T.CylinderGeometry(.42,.5,.6,12),trunkM,0,.3,0);const hoot=OWL.clone();hoot.visible=true;hoot.position.set(0,.6,0);hoot.rotation.y=CYAW;stump.add(hoot);const H0={x:8.6,z:-4};solid(stump,H0.x,H0.z,.7,autG);
const need={b:3,a:2};
spot({x:-1.2,z:-13,r:1.9,label:'Bake',on:here('autumn'),act:async()=>{const q=q4();if(q.crumble){await tell('The crumble is made. Professor Hoot is waiting on his stump, past the garden.');return}
if(q.berries<need.b||q.apples<need.a){await tell(`Blackberry and apple crumble needs ${need.b} blackberries and ${need.a} apples. You have ${q.berries} and ${q.apples}.`);return}
q.berries-=need.b;q.apples-=need.a;q.crumble=1;save(true);sfx.magic();burst(-1.2,1.5,-13,[0xfff6d0,0xd89040],20,{spd:1,up:3});await tell('Chop, rub, sprinkle, bake. The kitchen smells wonderful. Blackberry and apple crumble, still warm!')}});
spot({x:H0.x,z:H0.z+1.1,r:1.7,label:'Hoot',on:here('autumn'),act:async()=>{const q=q4();sfx.hoot();if(!q.crumble){await say([[SPH,'Hoo. It is crumble weather. Blackberries from the brambles, apples from the barrel, and the cottage oven. That is all I shall say. Hoo.']]);endTalk();return}
q.crumble=0;q.crumbles++;const pay=q.crumbles===1?40:15;S.coins+=pay;updHud();save(true);sfx.fanfare();confetti(H0.x,2,H0.z,30);await say([[SPH,'Is that... blackberry AND apple? With the crunchy bits?'],[SPH,'Hoo-HOO! First class. Highest marks. No worms that I can detect.'],[SPH,`Take ${pay} coins for your trouble.`]]);endTalk()}})}

/* --- pumpkins to carve --- */
const CARVE=[
 {name:'Grin',d:c=>{tri(c,-55,-35,28);tri(c,55,-35,28);c.moveTo(-90,35);c.quadraticCurveTo(0,130,90,35);c.quadraticCurveTo(0,70,-90,35)}},
 {name:'Spooky',d:c=>{c.moveTo(-85,-55);c.lineTo(-30,-30);c.lineTo(-75,-10);c.closePath();c.moveTo(85,-55);c.lineTo(30,-30);c.lineTo(75,-10);c.closePath();c.moveTo(-85,50);[-55,-30,0,30,55,85].forEach((x,i)=>c.lineTo(x,i%2?50:85));c.lineTo(40,100);c.lineTo(-40,100);c.closePath()}},
 {name:'Flower',d:c=>{for(let i=0;i<6;i++){const a=i*1.047;c.moveTo(Math.cos(a)*70+30,Math.sin(a)*70);c.arc(Math.cos(a)*70,Math.sin(a)*70,30,0,7)}c.moveTo(28,0);c.arc(0,0,28,0,7)}},
 {name:'Owl',d:c=>{for(const s of[-1,1]){c.moveTo(s*45+34,-25);c.arc(s*45,-25,34,0,7)}c.moveTo(-18,15);c.lineTo(18,15);c.lineTo(0,55);c.closePath();c.moveTo(-95,-95);c.lineTo(-40,-75);c.lineTo(-80,-55);c.closePath();c.moveTo(95,-95);c.lineTo(40,-75);c.lineTo(80,-55);c.closePath()}},
 {name:'Gopher',d:c=>{for(const s of[-1,1]){c.moveTo(s*45+16,-30);c.arc(s*45,-30,16,0,7)}c.moveTo(22,8);c.ellipse(0,8,22,15,0,0,7);c.rect(-32,45,28,45);c.rect(4,45,28,45)}}];
function tri(c,x,y,r){c.moveTo(x,y-r);c.lineTo(x+r,y+r*.7);c.lineTo(x-r,y+r*.7);c.closePath()}
function facePath(c,i,x,y,k){c.save();c.translate(x,y);c.scale(k,k);c.beginPath();CARVE[i].d(c);c.fillStyle='#ffe27a';c.strokeStyle='#8a3a0a';c.lineWidth=7;c.stroke();c.fill();c.restore()}
{const pmat=L(0xe8782a),pg=lumpy(.55,2),stalk=new T.CylinderGeometry(.06,.1,.3,6);
const pk=(x,z,s)=>{const g=new T.Group();prop(g,pg,pmat,0,.42,0).scale.y=.78;prop(g,stalk,L(0x6a6a2a),0,.92,0);g.scale.setScalar(s);g.position.set(x,0,z);shad(g);ao(g,0,0,.7,.7,.4);autG.add(g);return g};
[[9.6,-9.2,.8],[7.2,-9.4,.6],[9.3,-11.4,1],[6.8,-11.7,.55]].forEach(a=>pk(...a));
const lit=[0,1,2].map(i=>{const g=pk(-3.6+i*1.5,-12.6-i*.15,.95),cv=document.createElement('canvas');cv.width=cv.height=256;const tx=new T.CanvasTexture(cv),face=M(new T.PlaneGeometry(.8,.8),new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false}));face.position.set(0,.45,.62);face.castShadow=false;g.add(face);g.rotation.y=CYAW;return{g,cv,tx,face}});
const show=()=>{const list=q4().pumpkins||[];lit.forEach((p,i)=>{p.g.visible=i<list.length;if(i<list.length){const c=p.cv.getContext('2d');c.clearRect(0,0,256,256);facePath(c,list[i],128,128,1);p.tx.needsUpdate=true}})};
onSeason.push(show);
perFrame.push(()=>{if(autumn())lit.forEach((p,i)=>p.face.material.color.setScalar(nf>.3?1:.55+Math.sin(now*7+i)*.04))});
function carve(){let sel=0;const draw=()=>{const c=mgx;c.clearRect(0,0,600,600);c.fillStyle='#e8782a';c.strokeStyle='#3a241a';c.lineWidth=8;for(const[x,rx]of[[170,130],[430,130],[240,150],[360,150],[300,140]]){c.beginPath();c.ellipse(x,340,rx,210,0,0,7);c.fill();c.stroke()}c.fillStyle='#6a6a2a';c.beginPath();c.rect(275,75,50,70);c.fill();c.stroke();facePath(c,sel,300,350,1.5)};
openMg({title:'Carve a pumpkin',note:'Pick a face. Your three newest sit by the cottage and glow at night.',al:'Carve!',bl:'Back',a:()=>{const l=q4().pumpkins||(q4().pumpkins=[]);l.push(sel);if(l.length>3)l.shift();show();save(true);closeMg();sfx.magic();hint(`A ${CARVE[sel].name.toLowerCase()} pumpkin! It is by the cottage.`,4)}});
mgChips(CARVE,(c,it)=>facePath(c,CARVE.indexOf(it),48,48,.4),(it,i)=>{sel=i;draw()});draw()}
spot({x:8.4,z:-9.2,r:1.8,label:'Carve',on:here('autumn'),act:carve})}
