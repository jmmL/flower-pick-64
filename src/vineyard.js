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
var FIND_POT=pot;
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

/* --- and every year after the first they creep further along the walls, until only the arch is left clear --- */
const FULL=6;/* the year the walls are all vine */
const spread=(()=>{const HD=5,HW=6,GAP=1.3,C=GARDENAT,AZ=C.z+2.6,x0=C.x-HD,x1=C.x+HD,z0=C.z-HW,z1=C.z+HW;
const wallLeaves=[],wallStems=[],wallGrapes=[];
/* once round from one side of the arch to the other: [from x, z, to x, z, height of that wall] */
const sides=[[x0,AZ-GAP-.5,x0,z0,1.7],[x0,z0,x1,z0,1.9],[x1,z0,x1,z1,2.1],[x1,z1,x0,z1,1.9],[x0,z1,x0,AZ+GAP+.5,1.7]];
const len=sides.map(([a,b,c,d])=>Math.hypot(c-a,d-b)),from=len[0]+len[1]+(AMP.z-z0);/* where the pot stands */
const jit=(i,k)=>{const h=Math.sin(i*12.9898+k*78.233)*43758.5453;return h-Math.floor(h)},o=new T.Object3D(),col=new T.Color();
let n=0,far=0;
/* a place on a wall: u along it, y up it, out from its middle towards the garden */
const put=(list,d,u,y,out,sc,rx,ry,rz)=>{let k=0,v=u;while(k<4&&v>len[k])v-=len[k++];const[a,b,c,e]=sides[k],t=v/len[k],px=lerp(a,c,t),pz=lerp(b,e,t);
 let nx=-(e-b)/len[k],nz=(c-a)/len[k];if((C.x-px)*nx+(C.z-pz)*nz<0){nx=-nx;nz=-nz}
 o.position.set(px+nx*out,y,pz+nz*out);o.rotation.set(rx,Math.atan2(nz,-nx)+ry,rz,'YXZ');o.scale.setScalar(sc);o.updateMatrix();list.push({d,m:o.matrix.clone(),shade:.82+jit(n++,7)*.3})};
const total=len.reduce((a,b)=>a+b);
for(let u=.15,i=0;u<total;u+=.34,i++){const d=Math.abs(u-from)-1.35;if(d<0)continue;far=Math.max(far,d);
 let k=0,v=u;while(k<4&&v>len[k])v-=len[k++];const h=sides[k][4];
 /* low leaves come first, and the top of the wall a little later */
 for(let r=0;r<5;r++){const y=.18+r*(h-.3)/4;put(wallLeaves,d+r*.45+jit(i,r)*.6,u+(jit(i,r+9)-.5)*.3,y+(jit(i,r+3)-.5)*.2,.36+jit(i,r+5)*.08,.9+jit(i,r+1)*.45,jit(i,r+2)*6,(jit(i,r+4)-.5)*.6,0)}
 put(wallLeaves,d+2.4+jit(i,11),u,h+.14,.02,1.15+jit(i,12)*.3,0,0,-1.45);
 put(wallStems,d,u,.75+Math.sin(u*2.1)*.35,.37,1,Math.PI/2-Math.cos(u*2.1)*.6,Math.PI/2,0);
 if(i%4===1)put(wallStems,d,u,.55,.34,1.35,(jit(i,13)-.5)*.5,0,0);
 if(i%2)put(wallGrapes,d+1.2,u,h*(.45+jit(i,14)*.4),.55,1,0,jit(i,15)*6,0)}
/* the pieces themselves: one of each, drawn many times over, so the phone holds very little */
const mesh=(geo,mat,list)=>{list.sort((a,b)=>a.d-b.d);const m=new T.InstancedMesh(geo,mat,list.length);list.forEach((p,i)=>{m.setMatrixAt(i,p.m);m.setColorAt(i,col.setScalar(p.shade))});
 geo.boundingSphere=new T.Sphere(V(C.x,1,C.z),9.5);m.receiveShadow=true;m.visible=false;scene.add(m);return{m,list}};
const leaf=new T.ShapeGeometry((()=>{const s=new T.Shape();s.moveTo(0,-.11);[[.1,-.06],[.09,.06],[0,.14],[-.09,.06],[-.1,-.06]].forEach(p=>s.lineTo(...p));return s})()).rotateY(-Math.PI/2);
const clump=merge([0,1,2,3,4,5].map(i=>{const a=i*2.39996,r=.2*Math.sqrt((i+.3)/6);return leaf.clone().rotateX(a*1.7).rotateY(Math.sin(i*3)*.5).rotateZ(Math.cos(i*2)*.4).translate(-.03-(i%3)*.035,Math.sin(a)*r,Math.cos(a)*r)}));
const bunch=merge([[0,0,0],[0,-.01,.09],[0,-.02,-.09],[-.06,-.07,.03],[0,-.11,.05],[0,-.12,-.05],[0,-.2,0]].map(p=>Sph(.068,6,4).clone().translate(...p)));
const parts={stems:mesh(new T.CylinderGeometry(.03,.035,.5,5),stemM2,wallStems),leaves:mesh(clump,leafM,wallLeaves),grapes:mesh(bunch,grapeM[0],wallGrapes)};
return(years,season)=>{const reach=(far+4)*clamp((years-1)/(FULL-1),0,1);
 for(const[k,{m,list}]of Object.entries(parts)){let c=0;while(c<list.length&&list[c].d<=reach)c++;m.count=c;m.visible=years>1&&c>0&&(k==='stems'||k==='leaves'&&season!=='winter'||season==='summer')}}})();
const years=()=>{const s=vn();return s.v?s.y||1:0};

/* --- the hammocks --- */
const ropeM=L(0xd8c8a0,{side:T.DoubleSide}),cloth=L(0xffffff,{vertexColors:true,side:T.DoubleSide}),LEN=2.8,sag=t=>1.25-.68*Math.sin(Math.PI*t);
const hammockModel=new T.Group(),postModel=new T.Group();
{const g=hammockModel;
for(const s of[-1,1])for(const e of[-.5,0,.5])tube(g,[[0,1.55,s*1.93],[e*.5,(1.55+sag(0))/2,s*1.66],[e,sag(0)+Math.abs(e)*.3,s*LEN/2]],.016,ropeM,6);
prop(postModel,new T.CylinderGeometry(.08,.11,1.75,8),wood,0,.84,1.85).rotation.x=.12;prop(postModel,Sph(.11,8,6),wood,0,1.72,1.96);shad(postModel,true);weld(postModel);
const geo=new T.PlaneGeometry(1,1,24,10),P=geo.attributes.position,col=[],c=new T.Color();
for(let i=0;i<P.count;i++){const u=P.getX(i)+.5,w=P.getY(i)*2,pinch=.75+.25*Math.sin(Math.PI*u),half=.62*pinch;P.setXYZ(i,w*half,sag(u)+w*w*.3,(u-.5)*LEN);
 c.setHex([0xd8584a,0xf4e6c8,0xd8584a,0xf4e6c8,0x4a8a9a][Math.min(4,Math.floor(Math.abs(w)*4.99))]);col.push(c.r,c.g,c.b)}
geo.setAttribute('color',new T.Float32BufferAttribute(col,3));geo.computeVertexNormals();prop(g,geo,cloth,0,0,0);shad(g,true);weld(g)}
/* ends: which of the two ends stand on a post of their own */
const hammock=(x,z,a,ends=[-1,1])=>{const g=hammockModel.clone(),dx=Math.sin(a),dz=Math.cos(a),post=ends.map(s=>({x:x+dx*s*1.9,z:z+dz*s*1.9,r:.2}));
for(const s of ends){const p=postModel.clone();if(s<0)p.rotation.y=Math.PI;g.add(p)}
g.position.set(x,0,z);g.rotation.y=a;ao(g,0,0,.8,1.6,.35);scene.add(g);post.forEach(p=>cols.push(p));return{g,x,z,post}};
/* by the oak, the near end is tied round the trunk itself */
const oakHammock=a=>{const dx=Math.sin(a),dz=Math.cos(a),r=OAK.bark(Math.atan2(dz,dx),1.55)+1.9,b=hammock(OAK.x+dx*r,OAK.z+dz*r,a,[1]),
rope=new T.CatmullRomCurve3(Array.from({length:24},(_,i)=>{const t=i/24*Math.PI*2,q=OAK.bark(t,1.55)+.02;return V(OAK.x+Math.cos(t)*q,1.55,OAK.z+Math.sin(t)*q)}),true),
band=M(new T.TubeGeometry(rope,48,.035,5,true),ropeM);scene.add(band);b.tie=band;return b};
const beds=[hammock(-9.8,-31,0),oakHammock(.8)];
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
if(lie){const b=beds[bed];if(g.parent!==scene){scene.add(g)}SUE.show();g.position.set(b.x+.12,.56,b.z);g.rotation.set(-.5,CYAW,0,'YXZ');shadow.visible=false;SUE.col.off=true}
else if(g.parent!==SUE.home){SUE.home.add(g);g.position.set(SUE.P.x,0,SUE.P.z);g.rotation.set(0,CYAW,0);shadow.visible=true;SUE.col.off=false;SUE.show()}};
/* and nothing is in the way before there is anything to see */
const dress=()=>{const s=vn(),done=cleared(),v=done?s.v:0,key=[s.w,v,years(),season].join();if(key===shown)return;shown=key;
weeds.forEach((g,i)=>g.visible=!(s.w&1<<i));
pot.visible=done;potCol.off=!done;
spread(done?years():0,season);
frame.visible=v>0;leavesG.visible=v>0&&season!=='winter';grapes.visible=v>0&&season==='summer';
leafM.color.setHex(season==='autumn'?0xb8382c:season==='spring'?0x9cc455:0x5e9a3a);
beds.forEach(b=>{b.g.visible=done;if(b.tie)b.tie.visible=done;b.post.forEach(c=>c.off=!done)})};

perFrame.push(()=>{if(mode==='play'&&cleared()){const s=vine(),was=s.v;
 /* u: this summer has been counted. A garden that first fruited before there were years is in its first */
 const u=s.u,y=s.y;if(s.v===1&&!y){s.y=1;s.u=season==='summer'?1:0}
 if(season==='summer'){if(!s.u){s.y=s.v?Math.min(FULL,(s.y||1)+1):1;if(!s.v)s.v=1;s.u=1}}else{s.u=0;if(s.v===1)s.v=2}
 if(s.v!==was||s.u!==u||s.y!==y)save()}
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
if(season==='summer'&&years()>1&&Math.random()<.5){await tell(years()<FULL?'Those vines creep a bit further every summer. I\u2019ve been watching. With one eye.':'Vines all the way round! Except the door. A panda needs a door.');return}
await tell(pickOne(season==='summer'?['Look at those grapes! Give them until they\u2019ve had a summer, and they\u2019ll be something in a glass.','I am not asleep. I am guarding the amphora with my eyes closed.','Help yourself to the grapes. I hear the duck is fond of them.']
 :season==='autumn'?['Red leaves, red dress. I match.','The grapes are all in. Now we wait.',done?'"Being loved is hard on the fur," says Sue. "Worth it."':'This hammock is very kind to loose arms.']
 :[s.v?'Little green leaves! Summer is on its way.':'Come summer, I\u2019d like something growing round my pot.','Swing me gently. My stuffing shifts.']))};
spot({x:0,z:0,r:2.1,label:'Sue',on:function(){const b=beds[bed];this.x=b.x;this.z=b.z;return area==='top'&&lounging()},act:talk})}
