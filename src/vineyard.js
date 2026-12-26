/* ===== the secret garden, cleared: weeds to pull, Sue's Greek amphora and red grape vines, a little glass of
   wine, and a hammock in the garden and another under the big oak =====
   S.q.vine: w is which weeds are pulled (one bit each), v is how far the vines are (0 none yet, 1 fruiting for
   the first summer, 2 there has been a harvest so there is wine), d is the day of the last glass. */
{const vn=()=>S.q.vine||{w:0,v:0},vine=()=>S.q.vine||(S.q.vine={w:0,v:0});
const WEEDS=[[-12.6,-26.2],[-9,-25.6],[-7.2,-27],[-7.4,-30.6],[-9.6,-31],[-11.8,-29],[-14.4,-28.8],[-11,-34.4]],ALL=(1<<WEEDS.length)-1;
const cleared=()=>vn().w===ALL,left=()=>WEEDS.filter((w,i)=>!(vn().w&1<<i)).length;
const V=(x,y,z)=>new T.Vector3(x,y,z),tube=(g,pts,r,mat,n=14)=>prop(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>V(...p))),n,r,5,false),mat,0,0,0);

/* --- the weeds: tall, dull and scruffy, so they are plainly not flowers --- */
const both=c=>L(c,{side:T.DoubleSide}),olive=both(0x6b6a30),brown=both(0x7c5a2e),dock=both(0x55602a),thistle=both(0x8a7690);
/* one weed, turned and sized differently eight times over, so the phone only has to hold it once */
const weed=new T.Group();
for(let k=0;k<5;k++){const a=k*1.26,h=.55+(k*37%10)/22,o=[Math.cos(a)*.32,h,Math.sin(a)*.32];tube(weed,[[0,0,0],[o[0]*.35,h*.75,o[2]*.35],o],.024,k%2?olive:brown,8);
 if(k%2)prop(weed,new T.DodecahedronGeometry(.085,0),k===1?thistle:brown,...o);else for(let j=1;j<4;j++){const t=prop(weed,new T.ConeGeometry(.04,.2,4),olive,o[0]*j/4,h*j/3.6,o[2]*j/4);t.rotation.set(j*1.3,a,1.1)}}
for(let k=0;k<6;k++){const a=k*1.05,f=prop(weed,Sph(1,8,5),dock,Math.cos(a)*.3,.14,Math.sin(a)*.3);f.scale.set(.3,.025,.11);f.rotation.set(0,-a,.45,'YXZ')}
shad(weed);weld(weed);
const weeds=WEEDS.map(([x,z],i)=>{const g=weed.clone();g.position.set(x,0,z);g.rotation.y=i*2.3;g.scale.setScalar(.9+(i*3%5)/20);scene.add(g);return g});

/* --- the amphora: terracotta, black bands, two ears --- */
const AMP={x:-7.3,z:-27.7},pot=new T.Group(),clayM=Ph(0xc4602e,{shininess:40}),black=Ph(0x24140e,{shininess:60}),stoneM=L(0xa29d8e);
{const lathe=(pts,mat)=>prop(pot,new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),20),mat,0,0,0);
prop(pot,new T.CylinderGeometry(.42,.48,.14,12),stoneM,0,.07,0);
lathe([[.2,.14],[.14,.24],[.22,.32],[.4,.6],[.47,.9],[.43,1.14],[.26,1.3],[.15,1.42],[.15,1.62],[.24,1.7],[.2,1.72],[.11,1.66]],clayM);
for(const[y,r,h]of[[.56,.385,.07],[1.0,.47,.2],[1.24,.33,.04],[1.69,.245,.05]])prop(pot,new T.CylinderGeometry(r,r*(y>1?1.07:.94),h,20,1,true),black,0,y,0);
/* little figures dancing round the band */
for(let i=0;i<14;i++){const a=i/14*6.283,m=prop(pot,Sph(.05,6,5),clayM,Math.cos(a)*.482,1.0,Math.sin(a)*.482);m.scale.set(.6,1.5,.6)}
for(const s of[-1,1])tube(pot,[[0,1.56,s*.15],[0,1.6,s*.36],[0,1.4,s*.44],[0,1.14,s*.4]],.04,black,12);
pot.position.set(AMP.x,0,AMP.z);shad(pot);ao(pot,0,0,.8,.8,.4);scene.add(pot);weld(pot)}
const potCol={x:AMP.x,z:AMP.z,r:.55};cols.push(potCol);

/* --- the vines: up and over a wooden frame behind the pot, and round its foot --- */
const frame=new T.Group(),leavesG=new T.Group(),grapes=new T.Group();
const wood=L(0x8a6a44,{side:T.DoubleSide}),stemM2=L(0x6e4e30),leafM=L(0x5e9a3a,{side:T.DoubleSide}),grapeM=[Ph(0x8e1f42,{shininess:90}),Ph(0x6a1636,{shininess:90})];
recolours(leafM);
{const X=.55;for(const z of[-1.3,1.3])prop(frame,new T.CylinderGeometry(.055,.065,2.5,7),wood,X,1.25,z);
for(const y of[1.55,2.4])prop(frame,new T.CylinderGeometry(.04,.04,2.8,6),wood,X,y,0).rotation.x=Math.PI/2;
tube(frame,[[X,0,-1.3],[X-.14,.8,-1.2],[X+.02,1.6,-1.34],[X-.1,2.36,-1],[X,2.46,-.2],[X-.1,2.34,.5],[X,2.44,1.1]],.05,stemM2,30);
tube(frame,[[X,0,1.3],[X-.12,.9,1.4],[X,1.5,1.2],[X-.1,1.62,.5],[X,1.5,-.3],[X-.08,1.6,-.9]],.04,stemM2,24);
const curl=[];for(let i=0;i<=30;i++){const t=i/30,a=t*11+2,r=.62-.32*t;curl.push([Math.cos(a)*r,.04+t*.55,Math.sin(a)*r])}tube(frame,curl,.022,stemM2,50);
const g=ivyGeo(),spots=[];for(let i=0;i<34;i++){const t=i/33;spots.push([X-.14-(i%3)*.05,2.4+Math.sin(i*2.7)*.14,-1.3+t*2.6])}
for(let i=0;i<22;i++)spots.push([X-.12,.35+(i%11)*.19,(i<11?-1.27:1.3)+Math.sin(i*2.1)*.17]);
for(let i=0;i<14;i++)spots.push([X-.12,1.56+Math.sin(i*3)*.1,-1+i*.15]);
for(let i=10;i<=30;i+=2)spots.push(curl[i]);
spots.forEach((p,i)=>{const m=prop(leavesG,g,leafM,...p);m.scale.setScalar(.95+(i*7%10)/22);m.rotation.set((i%5-2)*.3,-Math.PI/2+(i%7-3)*.22,i*1.9)});
for(const[x,y,z]of[[X-.22,2.14,-.95],[X-.24,2.1,-.3],[X-.2,2.16,.35],[X-.22,2.08,.95],[X-.2,1.3,-1.2],[X-.2,1.28,1.24],[X-.22,1.34,.7],[-.56,.3,.34]])
 [[0,0,0],[0,-.01,.1],[0,-.02,-.1],[-.07,-.06,.04],[0,-.11,.06],[0,-.12,-.05],[-.05,-.19,0],[0,-.27,.01]].forEach((d,k)=>prop(grapes,Sph(.072,8,6),grapeM[k%2],x+d[0],y+d[1],z+d[2]));
for(const q of[frame,leavesG,grapes]){q.position.set(AMP.x,0,AMP.z);shad(q);scene.add(q);weld(q)}}

/* --- the hammocks --- */
const ropeM=L(0xd8c8a0,{side:T.DoubleSide}),cloth=L(0xffffff,{vertexColors:true,side:T.DoubleSide}),LEN=2.8,sag=t=>1.25-.68*Math.sin(Math.PI*t);
const hammockModel=new T.Group();
{const g=hammockModel;
for(const s of[-1,1]){const p=prop(g,new T.CylinderGeometry(.08,.11,1.75,8),wood,0,.84,s*1.85);p.rotation.x=s*.12;prop(g,Sph(.11,8,6),wood,0,1.72,s*1.96);
 for(const e of[-.5,0,.5])tube(g,[[0,1.55,s*1.93],[e*.5,(1.55+sag(0))/2,s*1.66],[e,sag(0)+Math.abs(e)*.3,s*LEN/2]],.016,ropeM,6)}
const geo=new T.PlaneGeometry(1,1,24,10),P=geo.attributes.position,col=[],c=new T.Color();
for(let i=0;i<P.count;i++){const u=P.getX(i)+.5,w=P.getY(i)*2,pinch=.75+.25*Math.sin(Math.PI*u),half=.62*pinch;P.setXYZ(i,w*half,sag(u)+w*w*.3,(u-.5)*LEN);
 c.setHex([0xd8584a,0xf4e6c8,0xd8584a,0xf4e6c8,0x4a8a9a][Math.min(4,Math.floor(Math.abs(w)*4.99))]);col.push(c.r,c.g,c.b)}
geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();prop(g,geo,cloth,0,0,0);shad(g,true);weld(g)}
const hammock=(x,z,a)=>{const g=hammockModel.clone(),dx=Math.sin(a),dz=Math.cos(a),post=[-1,1].map(s=>({x:x+dx*s*1.9,z:z+dz*s*1.9,r:.2}));
g.position.set(x,0,z);g.rotation.y=a;ao(g,0,0,.8,1.6,.35);scene.add(g);post.forEach(p=>cols.push(p));return{g,x,z,post}};
const beds=[hammock(-9.8,-31,0),hammock(3.6,16.4,.5)];
/* no flowers come up underneath the one by the oak */
{const before=clearOf,o=beds[1];clearOf=(x,z,pad)=>Math.hypot(x-o.x,z-o.z)>2.3+pad&&before(x,z,pad)}

/* --- where Sue is --- */
let bed=0,shown='',visiting=false;
const around=()=>season!=='winter';
/* she stays at her autumn spot until she has been mended */
const lounging=()=>cleared()&&around()&&!(season==='autumn'&&!(S.q4&&S.q4.sue&&S.q4.sue.done));
SUE.away=()=>lounging();
const shadow=SUE.g.children.find(c=>c.userData.ao);
/* mornings in one hammock and afternoons in the other, turn about */
const due=()=>(S.day+(tday>.45?1:0))%2;
const place=()=>{const lie=visiting||lounging(),g=SUE.g;
if(lie){const b=beds[bed];if(g.parent!==scene){scene.add(g)}SUE.show();g.position.set(b.x+.12,.3,b.z);g.rotation.set(-.5,CYAW,0,'YXZ');shadow.visible=false;SUE.col.off=true}
else if(g.parent!==SUE.home){SUE.home.add(g);g.position.set(SUE.P.x,0,SUE.P.z);g.rotation.set(0,CYAW,0);shadow.visible=true;SUE.col.off=false;SUE.show()}};
/* and nothing is in the way before there is anything to see */
const dress=()=>{const s=vn(),done=cleared(),v=done?s.v:0,key=[s.w,v,season].join();if(key===shown)return;shown=key;
weeds.forEach((g,i)=>g.visible=!(s.w&1<<i));
pot.visible=done;potCol.off=!done;
frame.visible=v>0;leavesG.visible=v>0&&season!=='winter';grapes.visible=v>0&&season==='summer';
leafM.color.setHex(season==='autumn'?0xb8382c:season==='spring'?0x9cc455:0x5e9a3a);
beds.forEach(b=>{b.g.visible=done;b.post.forEach(c=>c.off=!done)})};

perFrame.push(()=>{if(mode==='play'&&cleared()){const s=vine(),was=s.v;
 if(season==='summer'){if(!s.v)s.v=1}else if(s.v===1)s.v=2;
 if(s.v!==was)save()}
dress();
/* she only changes hammocks when nobody is there to see */
const d=due();if(d!==bed&&!visiting&&(area!=='top'||mode==='title'||beds.every(b=>Math.hypot(b.x-pl.x,b.z-pl.z)>17)))bed=d;
place()});

/* --- pulling --- */
const thank=async()=>{const s=vine(),first=!(S.q4&&S.q4.sue&&S.q4.sue.ask),me=HERO===ERI?'Erika':'Gus';
visiting=true;bed=0;place();const b=beds[0];burst(b.x,1.2,b.z,[0xfff6d0,0xffc0d0],30,{spd:2,up:4});sfx.fanfare();
await say([...(first?[['Sue',`Oh! Hello. I'm Sue. I didn't think anybody else knew about this garden.`]]:[]),
 ['Sue',`${me}, you cleared it! Every last weed! This was my favourite place, before it got all prickly.`],
 ['Sue',`I've been saving for something. A real Greek amphora. Very old. Very handsome. Like me.`],
 ['Sue',season==='summer'?`And grape vines to grow round it. Look, they like the sun already.`:`Come summer, I shall plant grape vines all round it. Red ones.`],
 ['Sue',`And a hammock here, and another under the big oak. A panda needs to lie down.`]]);
endTalk();visiting=false;place();save(true)};
WEEDS.forEach(([x,z],i)=>spot({x,z,r:1.15,label:'Pull',on:()=>area==='top'&&!(vn().w&1<<i),act:()=>{const s=vine();s.w|=1<<i;const n=left();
save();sfx.dig();burst(x,.2,z,[0x8a6a40,0x6b6a30],18,{k:'petal',spd:2,up:4,life:1});dress();
if(n){hint(n===WEEDS.length-1?'Out it comes, roots and all. Somebody used to love this garden...':`${n} weed${n>1?'s':''} left`,3.5);return}
mode='busy';tgt=null;pl.vx=pl.vz=0;after(.7,thank)}}));

/* --- grapes off the vine --- */
spot({x:AMP.x-.7,z:AMP.z+1.2,r:1.3,label:'Pick grapes',on:()=>area==='top'&&season==='summer'&&cleared()&&vn().v>0&&!q4().grapes,act:()=>{q4().grapes=1;save();sfx.pop();
burst(AMP.x,1.6,AMP.z+1,0x8e1f42,14,{spd:1.4,up:3});hint('A bunch of red grapes. Somebody round here would love these...',4)}});

/* --- and Sue, lying down --- */
const wineTime=()=>vn().v>=2&&(season==='spring'||season==='summer');
const talk=async()=>{const s=vine(),eri=HERO===ERI;tgt=null;pl.vx=pl.vz=0;
const tell=async t=>{await say([['Sue',t]]);endTalk()};
if(wineTime()){const wait=5-(S.day-(s.d||-9));
 if(q4().wine){await tell('You still have your little glass. Mind you don\u2019t spill it.');return}
 if(wait>0){await tell(`The next glass is ${wait===1?'tomorrow':`in ${wait} days`}. Good things are slow.`);return}
 s.d=S.day;q4().wine=1;save(true);sfx.magic();
 if(eri){await say([['Sue','I made this from my own grapes. It is wine, so it is NOT for you.'],['Sue','But you may carry it very carefully to somebody who quacks.']]);endTalk();return}
 await say([['Sue','From my own grapes. Just a small glass, mind.']]);
 const i=await ask('Sue','There you are.',['Sip it now','Save it for later']);
 if(!i){q4().wine=0;save(true);await tell('Plummy, sunny and a bit strong. Your whiskers tingle.')}else endTalk();return}
const done=q4().sue&&q4().sue.done;
await tell(pickOne(season==='summer'?['Look at those grapes! Give them until they\u2019ve had a summer, and they\u2019ll be something in a glass.','I am not asleep. I am guarding the amphora with my eyes closed.','Help yourself to the grapes. I hear the duck is fond of them.']
 :season==='autumn'?['Red leaves, red scarf. I match.','The grapes are all in. Now we wait.',done?'"Being loved is hard on the fur," says Sue. "Worth it."':'This hammock is very kind to loose arms.']
 :[s.v?'Little green leaves! Summer is on its way.':'Come summer, I\u2019d like something growing round my pot.','Swing me gently. My stuffing shifts.']))};
spot({x:0,z:0,r:2.1,label:'Sue',on:function(){const b=beds[bed];this.x=b.x;this.z=b.z;return area==='top'&&lounging()},act:talk})}
