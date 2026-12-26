/* ===== winter: the Danger Tower, a stack of the most "dangerous" things anybody has found on the island.
   No clock and nothing swings: slide a thing along, look, then drop it. Each thing has a heavy spot, and
   everything from any level upwards must have its weight over the place where it rests, or over it goes.
   q4().towerBest is the tallest stack so far. ===== */
const TOWER_AT={x:-4,z:-8},TOWER_GOAL=6;

/* Each thing, drawn with its middle at x=0 and its underside at y=0 (y goes up as negative numbers).
   h: how tall; base and top: the flat stretches it rests on, and that can be rested on; com: its heavy spot
   along; m: how heavy. has: whether it has been found (nothing means it is always lying about). */
const twPath=(c,pts,fill,line=5)=>{c.beginPath();pts.forEach(([x,y],i)=>c[i?'lineTo':'moveTo'](x,y));c.closePath();c.fillStyle=fill;c.fill();if(line){c.lineWidth=line;c.lineJoin='round';c.strokeStyle='#3a241a';c.stroke()}};
const twBar=(c,x,y,w,h,fill,line)=>twPath(c,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],fill,line);
const TOWER_THINGS=[
{id:'rock',name:'a rockery rock',why:'Could land on a toe.',h:62,base:[-72,62],top:[-34,30],com:-10,m:5,
 draw:c=>{twPath(c,[[-72,0],[-80,-26],[-48,-58],[-34,-62],[30,-62],[52,-44],[74,-24],[62,0]],'#9d948a');twPath(c,[[-48,-52],[-30,-58],[-8,-56],[-34,-38]],'#bdb4a8',0)}},
{id:'icicle',name:'an icicle',why:'Extremely pointy. Also extremely cold.',h:40,base:[-96,4],top:[-96,4],com:-44,m:2,
 draw:c=>{twPath(c,[[-100,-20],[-96,-40],[4,-40],[120,-22],[4,0],[-96,0]],'#cdeeff');c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(-82,-29);c.lineTo(30,-27);c.stroke()}},
{id:'carrot',name:"a snowman's nose",why:'He was not using it. Much.',h:46,base:[-70,20],top:[-70,10],com:-30,m:2,
 draw:c=>{twPath(c,[[-70,0],[-84,-23],[-70,-46],[10,-46],[96,-14],[20,0]],'#f08a32');for(const x of[-46,-14,22]){c.strokeStyle='#a85418';c.lineWidth=4;c.beginPath();c.moveTo(x,-44);c.lineTo(x+7,-30);c.stroke()}twPath(c,[[-82,-28],[-108,-42],[-92,-23],[-112,-12],[-82,-18]],'#5f9a4c',4)}},
{id:'rake',name:'a garden rake',why:'Step on it and it hits back.',h:34,base:[-118,104],top:[-108,70],com:52,m:3,
 draw:c=>{twBar(c,-118,-30,190,16,'#b88a5a');twBar(c,70,-34,34,34,'#77808a');for(const x of[74,86,98])twBar(c,x-3,-8,8,8,'#55606a',3)}},
{id:'cone',name:'a very spiky pine cone',why:'Ouch, all over.',h:64,base:[-36,36],top:[-20,20],com:0,m:2,
 draw:c=>{twPath(c,[[-36,0],[-52,-22],[-40,-26],[-48,-44],[-30,-44],[-20,-64],[20,-64],[30,-44],[48,-44],[40,-26],[52,-22],[36,0]],'#8a5b3a');c.strokeStyle='#5a3a22';c.lineWidth=4;for(const y of[-18,-36,-52])for(const x of[-22,0,22]){c.beginPath();c.moveTo(x-9,y);c.lineTo(x,y+8);c.lineTo(x+9,y);c.stroke()}}},
{id:'club',name:'an egg golf club',why:'Swings by itself if you are not careful.',h:36,base:[-106,84],top:[-100,60],com:58,m:3,
 draw:c=>{twBar(c,-112,-30,44,18,'#3a241a');twBar(c,-70,-27,140,12,'#8b6b4c');twPath(c,[[66,-36],[104,-36],[104,0],[78,0],[66,-14]],'#bbbbcc')}},
{id:'boot',name:'a lost wellington',why:'Full of something. Nobody will look.',h:78,base:[-52,66],top:[-52,0],com:6,m:4,
 draw:c=>{twPath(c,[[-52,0],[-52,-78],[0,-78],[6,-38],[50,-32],[68,-16],[66,0]],'#4f8a62');twBar(c,-56,-78,60,12,'#f2c25c');twBar(c,-52,-10,118,10,'#2f5a40',4)}},
{id:'key',name:'the rusty key',why:'Old, sharp and full of secrets.',has:()=>!!q4().key,h:44,base:[-72,66],top:[-72,-20],com:-34,m:4,
 draw:c=>{auDisc(c,-46,-22,22,'#a85a28',5);auDisc(c,-46,-22,8,'#3a241a',0);twBar(c,-28,-30,110,15,'#a85a28');for(const x of[46,66])twBar(c,x,-17,13,17,'#a85a28',4)}},
{id:'urchin',name:'an urchin shell',why:'It had spines once. It remembers.',has:()=>!!S.q.shells,h:54,base:[-42,42],top:[-18,18],com:0,m:2,
 draw:c=>{twPath(c,[[-42,0],[-60,-20],[-46,-44],[-18,-54],[18,-54],[46,-44],[60,-20],[42,0]],'#b98ac0');for(const[x,y]of[[-34,-26],[-12,-40],[14,-20],[36,-32],[-8,-14],[20,-42]])auDisc(c,x,y,4,'#f4e4f4',0)}},
{id:'jar',name:'a jam jar',why:'Glass. Very breakable. Do not tell Mum.',has:()=>!!S.q.wishes,h:74,base:[-36,36],top:[-32,32],com:0,m:3,
 draw:c=>{twBar(c,-40,-60,80,60,'rgba(190,230,245,.85)');twBar(c,-34,-74,68,16,'#d9776a');auDisc(c,-6,-30,10,'#f2c25c',3);c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.moveTo(-28,-48);c.lineTo(-28,-12);c.stroke()}},
{id:'dish',name:'the crumble dish',why:'Might still be hot. Might not. Who knows?',has:()=>!!q4().crumbles,h:46,base:[-60,60],top:[-86,86],com:0,m:4,
 draw:c=>{twPath(c,[[-60,0],[-82,-32],[82,-32],[60,0]],'#c4523f');twBar(c,-90,-46,180,14,'#e8705a')}},
{id:'crown',name:'the Bargain Crown',why:'Five points. All of them sharp.',has:()=>S.hats.includes('crown'),h:60,base:[-50,50],top:[-50,50],com:0,m:3,
 draw:c=>{twPath(c,[[-50,0],[-56,-60],[-28,-30],[0,-60],[28,-30],[56,-60],[50,0]],'#f2c25c');for(const x of[-28,0,28])auDisc(c,x,-14,6,'#c4523f',3)}},
{id:'wizard',name:'the Wizard Hat',why:'Pointy at the top. Opinions inside.',has:()=>S.hats.includes('wizard'),h:96,base:[-66,66],top:[-9,9],com:0,m:2,
 draw:c=>{twPath(c,[[-66,0],[-66,-14],[-32,-16],[-9,-96],[9,-96],[32,-16],[66,-14],[66,0]],'#4a5ac0');for(const[x,y]of[[-10,-34],[10,-56],[-2,-76]])auDisc(c,x,y,5,'#ffe08a',0)}},
{id:'stick',name:'a hockey stick',why:'Ask Magnús about his shin.',has:()=>!!q4().hockeySeen,h:38,base:[-110,92],top:[-104,60],com:54,m:3,
 draw:c=>{twBar(c,-116,-34,186,15,'#c89a62');twPath(c,[[60,-34],[80,-34],[108,-14],[108,0],[78,0],[60,-20]],'#3a241a');twBar(c,-116,-34,30,15,'#cf5148',4)}}
];
/* the things for one go: what has been found on your travels comes first, then whatever is lying about, shuffled */
function towerPick(){const mix=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]),
 found=mix(TOWER_THINGS.filter(t=>t.has&&t.has())),lying=mix(TOWER_THINGS.filter(t=>!t.has)),first=mix([...found.slice(0,4),...lying].slice(0,TOWER_GOAL));
 return first.concat(mix([...found,...lying].filter(t=>!first.includes(t))))}
/* Would the stack stand? list: [{t,x}] from the bottom. Returns how much room to spare the worst level has,
   and if it is less than nothing, which level gives way and to which side */
function towerCheck(list){let spare=1e9,at=-1,side=1,mass=0,moment=0;
 for(let k=list.length-1;k>=0;k--){const a=list[k],u=list[k-1];mass+=a.t.m;moment+=a.t.m*(a.x+a.t.com);
  const lo=Math.max(a.x+a.t.base[0],u?u.x+u.t.top[0]:120),hi=Math.min(a.x+a.t.base[1],u?u.x+u.t.top[1]:480),X=moment/mass,s=Math.min(X-lo,hi-X)+7;
  if(s<spare){spare=s;at=k;side=X<(lo+hi)/2?-1:1}}
 return{spare,at,side}}

let twGame=null;
function towerGo(){const G0=twGame={list:[],queue:towerPick(),x:rand(240,360),t:0,fall:null,drop:null,done:false,cam:0,won:false};
 const best=()=>q4().towerBest||0,cur=()=>G0.queue[G0.list.length];
 const tell=()=>{const n=cur();mgNote(n?`Next: ${n.name}. ${n.why}`:'That is every dangerous thing there is!')};
 const over=()=>{G0.done=true;MG.slide=false;MG.al=$('mgA').textContent='Again';MG.bl=$('mgB').textContent='Done'};
 function place(x){if(!G0.done&&!G0.drop&&!G0.fall&&cur())G0.x=clamp(x,125,475)}
 function drop(){if(G0.done){towerGo();return}if(G0.drop||G0.fall||!cur())return;G0.drop={t:cur(),x:G0.x,y:110};sfx.sel()}
 function land(){const a=G0.drop;G0.drop=null;G0.list.push({t:a.t,x:a.x});const r=towerCheck(G0.list);
  if(r.spare<0){const n=G0.list.length-1;G0.fall={side:r.side,at:r.at,t:0};sfx.hmph();after(.15,()=>sfx.land());over();
   mgNote(n?`CRASH! Over it goes. The tower stood ${n} high. Best ever: ${best()}.`:'CLONK. It did not even stay on the crate.');return}
  const n=G0.list.length;sfx.pop();after(.05,()=>note(60+n*3,0,.1,'mar'));
  if(n>best()){q4().towerBest=n;save()}
  if(n===TOWER_GOAL){G0.won=true;const c=daily('towerDay')?20:0;S.coins+=c;updHud();save(true);sfx.fanfare();
   mgNote(`${n} dangerous things, and nobody hurt!${c?` You win ${c} coins.`:''} ${cur()?'Dare you go higher?':''}`);if(!cur())over();return}
  if(!cur()){sfx.fanfare();over();mgNote(`All ${n} dangerous things in one tower. You are officially a menace.`);return}
  tell();if(r.spare<9)mgNote(`Wobble, wobble... it is holding. Next: ${cur().name}.`);
  G0.x=clamp(a.x+rand(-80,80),150,450)}
 function draw(){const c=mgx;c.clearRect(0,0,600,600);
  const sky=c.createLinearGradient(0,0,0,600);sky.addColorStop(0,'#8fb4d8');sky.addColorStop(1,'#dfeaf4');c.fillStyle=sky;c.fillRect(0,0,600,600);
  for(let i=0;i<26;i++){const x=(i*97+Math.sin(G0.t*.7+i)*14+600)%600,y=(i*61+G0.t*(18+i%5*5))%600;auDisc(c,x,y,2.5+i%3,'#fff',0)}
  const top=G0.list.reduce((h,a)=>h+a.t.h,0),ground=540+G0.cam;
  c.fillStyle='#f6f8fc';c.fillRect(0,ground+44,600,600);
  c.save();c.translate(0,ground);twBar(c,120,0,360,46,'#a9774c',6);for(const x of[132,448])twBar(c,x,0,20,46,'#8a5b3a',4);label(c,'DANGER',300,34,30);c.restore();
  let y=ground;const tip=towerCheck(G0.list),shaky=G0.list.length&&!G0.fall&&tip.spare<12?1-Math.max(0,tip.spare)/12:0;
  G0.list.forEach((a,i)=>{c.save();let x=a.x,py=y;
   if(G0.fall&&i>=G0.fall.at){const t=G0.fall.t,k=i-G0.fall.at+1;x+=G0.fall.side*t*(90+k*55);py+=t*t*520-t*(40+k*18);c.translate(x,py-a.t.h/2);c.rotate(G0.fall.side*t*(1.6+k*.5));c.translate(0,a.t.h/2)}
   else c.translate(x+Math.sin(G0.t*9+i*.4)*shaky*i*1.3,py);
   a.t.draw(c);c.restore();y-=a.t.h});
  const n=G0.drop?G0.drop.t:!G0.done&&cur();
  if(n){const x=G0.drop?G0.drop.x:G0.x,hy=G0.drop?G0.drop.y:110+Math.sin(G0.t*2.4)*3;
   if(!G0.drop){const under=G0.list.length?G0.list[G0.list.length-1]:null,lo=under?under.x+under.t.top[0]:120,hi=under?under.x+under.t.top[1]:480,sy=ground-top;
    /* the flat stretch it can rest on, and where its own underside would come down */
    c.fillStyle='#ffd24a';c.fillRect(lo,sy-4,hi-lo,6);c.setLineDash([8,10]);c.lineWidth=3;c.strokeStyle='rgba(58,36,26,.45)';for(const e of n.base){c.beginPath();c.moveTo(x+e,hy+6);c.lineTo(x+e,sy-6);c.stroke()}c.setLineDash([])}
   c.save();c.translate(x,hy);n.draw(c);c.restore();auDisc(c,x+n.com,hy-n.h/2,10,'#e0402c',4);auDisc(c,x+n.com,hy-n.h/2,3,'#fff',0)}
  label(c,`${G0.list.length-(G0.fall?1:0)} high`,80,44,32);if(best())label(c,`Best ${best()}`,520,44,28)}
 openMg({title:'Danger Tower',al:'Drop!',bl:'Stop',a:drop,b:()=>{closeMg();twGame=null},slide:false,
  turn:{drag:dx=>place(G0.x+dx*1.15),tap:x=>place(x)},
  tick:dt=>{G0.t+=dt;if(!G0.done){const k=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0);if(k)place(G0.x+k*dt*220)}
   const top=G0.list.reduce((h,a)=>h+a.t.h,0);G0.cam+=(Math.max(0,top-300)-G0.cam)*Math.min(1,dt*5);
   if(G0.drop){G0.drop.y+=dt*(520+G0.drop.y);const floor=540+G0.cam-top;if(G0.drop.y>=floor){land()}}
   if(G0.fall&&G0.fall.t<2)G0.fall.t+=dt;draw()}});
 MG.slide=true;tell();draw()}

/* --- the crate in the snow where it lives --- */
{const P=TOWER_AT,g=new T.Group(),wood=L(0xa9774c),dark=L(0x6e4a2e);
 prop(g,new T.BoxGeometry(1.3,.7,.9),wood,0,.35,0);for(const x of[-.55,.55])prop(g,new T.BoxGeometry(.14,.74,.94),dark,x,.36,0);
 prop(g,new T.DodecahedronGeometry(.34),L(0x9d948a),-.05,.95,0).scale.y=.7;
 prop(g,new T.CylinderGeometry(.06,.14,.9,8),L(0xc89a62),.05,1.25,0).rotation.z=1.45;
 prop(g,new T.ConeGeometry(.12,.55,10),L(0xf08a32),-.02,1.46,.05).rotation.z=-1.3;
 prop(g,new T.CylinderGeometry(.16,.19,.34,12),L(0x4f8a62),.06,1.72,0).rotation.z=.12;
 prop(g,new T.ConeGeometry(.09,.6,8),Ph(0xcdeeff,{shininess:120}),.02,2.0,0).rotation.z=1.2;
 const signT=ctex(256,64,c=>{c.fillStyle='#fbefd6';c.fillRect(0,0,256,64);c.strokeStyle='#3a241a';c.lineWidth=5;c.strokeRect(3,3,250,58);c.fillStyle='#c4523f';c.font='30px "Lilita One",sans-serif';c.textAlign='center';c.fillText('DANGER TOWER',128,43,236)});
 prop(g,new T.PlaneGeometry(1.2,.3),L(0xffffff,{map:signT}),0,.4,.48);
 g.rotation.y=CYAW;g.position.set(P.x,0,P.z);shad(g);ao(g,0,0,1,.8,.4);scene.add(g);weld(g);
 const col={x:P.x,z:P.z,r:.75,s:'winter'};cols.push(col);
 const front=rvA(P.x,P.z,0,1.3);
 {const before=clearOf;clearOf=(x,z,pad)=>(season!=='winter'||Math.hypot(x-P.x,z-P.z)>pad+2.2)&&before(x,z,pad)}
 onSeason.push(s=>{g.visible=s==='winter';if(twGame&&mode==='mg'){closeMg();twGame=null}});g.visible=season==='winter';
 spot({x:front.x,z:front.z,r:1.9,label:'Stack',on:()=>season==='winter'&&area==='top',act:async()=>{
  flowers.forEach(f=>{if(!f.garden&&f.st!=='held'&&Math.hypot(f.x-P.x,f.z-P.z)<3){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
  if(!q4().towerMet){q4().towerMet=1;save();await say([['','A crate in the snow, and a sign: DANGER TOWER. Stack the most dangerous things you have ever found. By order of Magnús.'],['','Slide each thing where you want it, then drop it. There is no hurry. The red dot shows where it is heavy.']]);endTalk()}
  towerGo()}})}
