/* ===== the secret garden: walled, ringed by trees, with no path to it ===== */
{const C=GARDENAT,HD=5,HW=6,GAP=1.3,AZ=C.z+2.6,x0=C.x-HD,x1=C.x+HD,z0=C.z-HW,z1=C.z+HW;
/* dry stone: rough stones laid without mortar, big ones low down, a row of thin ones stood on edge along the top */
const stone=[0x9b978a,0x858076,0xaaa492].map(c=>L(c)),lots=[[],[],[]],core=[],sg=new T.DodecahedronGeometry(1,0);
const lay=(x,y,z,sx,sy,sz,a,lean)=>lots[rnd()*3|0].push(sg.clone().scale(sx,sy,sz).rotateX((rnd()-.5)*.3).rotateZ(lean+(rnd()-.5)*.25).rotateY(a+(rnd()-.5)*.25).translate(x,y,z));
const course=(ax,az,bx,bz,h)=>{const len=Math.hypot(bx-ax,bz-az),a=Math.atan2(-(bz-az),bx-ax),at=d=>[lerp(ax,bx,d/len),lerp(az,bz,d/len)],body=h-.25;
core.push(new T.BoxGeometry(len,body*.9,.26).rotateY(a).translate((ax+bx)/2,body*.45,(az+bz)/2));
for(let y=0;y<body-.05;){const rh=Math.min(body-y,(y<body*.4?.34:.25)*(.85+rnd()*.3));for(let d=rnd()*.2;d<len;){const w=Math.min(len-d,.3+rnd()*.45),[x,z]=at(d+w/2);lay(x,y+rh/2,z,w*.6,rh*.62,.3+rnd()*.06,a,0);d+=w}y+=rh}
for(let d=.1;d<len;d+=.19+rnd()*.08){const[x,z]=at(d);lay(x,body+.12,z,.11+rnd()*.04,.17+rnd()*.07,.29,a,.2)}
for(let i=0,k=Math.ceil(len/.7);i<=k;i++){const t=i/k;cols.push({x:lerp(ax,bx,t),z:lerp(az,bz,t),r:.3})}};
course(x1,z0,x1,z1,2.1);course(x0,z0,x1,z0,1.9);course(x0,z1,x1,z1,1.9);
course(x0,z0,x0,AZ-GAP,1.7);course(x0,AZ+GAP,x0,z1,1.7);
lots.forEach((a,i)=>{const m=M(merge(a),stone[i]);shad(m,true);scene.add(m)});
{const m=M(merge(core),L(0x4e4a42));scene.add(m)}
/* the arch: low, off to one side and smothered in ivy, so it has to be looked for */
{const g=new T.Group(),ivy=[0x4f7040,0x64854a].map(c=>L(c));
for(const s of[-1,1])for(let y=0;y<6;y++){const m=prop(g,sg,stone[(y+(s>0))%3],0,.16+y*.3,s*GAP);m.scale.set(.36,.2,.34);m.rotation.set(rnd()*.3,rnd()*6,rnd()*.3)}
for(let i=0;i<=8;i++){const a=i/8*Math.PI,m=prop(g,sg,stone[i%3],0,1.8+Math.sin(a)*GAP*.7,Math.cos(a)*GAP);m.scale.set(.36,.22,.24);m.rotation.x=a-Math.PI/2}
for(let i=0;i<90;i++){const a=rnd()*Math.PI,low=i<34,side=rnd()<.5?-1:1;const m=prop(g,Sph(.16+rnd()*.17,6,4),ivy[i%2],-.2-rnd()*.2,low?.3+rnd()*1.6:1.75+Math.sin(a)*GAP*.75,low?side*(GAP+rnd()*.5):Math.cos(a)*GAP*(1+rnd()*.15));m.scale.x=.55}
g.position.set(x0,0,AZ);shad(g,true);occ(g,x0,AZ,2);scene.add(g);weld(g)}
/* moss and herbs: low, soft colours, so the flowers still stand out */
{const bed=su(new T.Group()),herbs=new T.Group();scene.add(bed,herbs);const moss=[0x6c8a48,0x7d9556].map(c=>L(c)),herb=[0x8ea58a,0x74906c,0x9a93a8].map(c=>L(c));
for(let i=0;i<34;i++){const m=M(Sph(.18+rnd()*.3,8,4),moss[i%2]);m.position.set(x0+.8+rnd()*(HD*2-1.6),0,z0+.8+rnd()*(HW*2-1.6));m.scale.set(1,.09,.8+rnd()*.5);m.rotation.y=rnd()*6;m.receiveShadow=true;bed.add(m)}
[[x1-.9,C.z-1.5,0],[x1-.9,C.z+.4,2],[x1-.9,C.z+2.4,1],[C.x+1,z1-.9,0],[C.x-2,z1-.9,2],[C.x+.5,z0+.9,1],[x0+1,C.z+3.6,1],[x0+1,C.z-3.4,0]].forEach(([x,z,k])=>{const g=new T.Group();for(let i=0;i<9;i++){const h=.22+rnd()*.3;prop(g,new T.ConeGeometry(.09,h,5),herb[k],(rnd()-.5)*.9,h/2,(rnd()-.5)*.7)}g.position.set(x,0,z);shad(g);herbs.add(g)});weld(bed);weld(herbs)}
const limb=(g,a,b,r0,r1,mat)=>{const d=new T.Vector3().subVectors(b,a),m=prop(g,new T.CylinderGeometry(r1,r0,d.length(),6),mat,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize())},V=(x,y,z)=>new T.Vector3(x,y,z);
/* the dead tree, top left as you come in */
{const g=new T.Group(),w=L(0x8d8274),x=x1-1.6,z=z0+2.6;
limb(g,V(0,0,0),V(.1,1.6,0),.26,.16,w);limb(g,V(.1,1.6,0),V(-.15,3.1,.2),.16,.08,w);limb(g,V(-.15,3.1,.2),V(.1,4.2,0),.08,.02,w);
[[V(.1,1.5,0),V(.2,2.6,-1.1),V(0,3.5,-1.3)],[V(0,2.3,.1),V(.3,2.9,1.1),V(.2,3.8,1.4)],[V(-.1,2.9,.2),V(-.9,3.5,-.3),V(-1.2,4.2,-.2)]].forEach(([a,b,c])=>{limb(g,a,b,.09,.05,w);limb(g,b,c,.05,.015,w);limb(g,b,V(b.x+.3,b.y+.2,b.z*1.5),.035,.01,w)});
g.position.set(x,0,z);shad(g);ao(g,0,0,.9,.9,.4);occ(g,x,z,1.4);scene.add(g);weld(g);cols.push({x,z,r:.45})}
/* the evergreen with its old lights, bottom left */
const bulbs=[],BC=[0xff6b5a,0xffd36a,0x7fd38a,0x8ab8ff],DEAD=0x6e6a66;
{const g=new T.Group(),x=x0+2.4,z=z0+2.6;g.add(leafy(M(trunkG,trunkM)));g.add(leafy(M(cedG,cedM)));g.add(leafy(wi(M(capG,boughSnowM))));
const bg=Sph(.1,8,6);for(let i=0;i<34;i++){const t=i/34,y=1.15+t*2.9,a=t*19,r=1.5*(1-t)+.28;if(i%11===7)continue;const m=M(bg,B(DEAD));m.position.set(Math.cos(a)*r,y-(i%3)*.09,Math.sin(a)*r);g.add(m);bulbs.push(m)}
g.position.set(x,0,z);g.scale.setScalar(.95);shad(g);ao(g,0,0,1.5,1.5,.45);/* never faded out of the way: its lights are the thing to see */weld(g,bulbs);scene.add(g);cols.push({x,z,r:.8})}
/* Visit in your first winter and they work for one night. After that they are broken for good.
   S.q.lights: 1 promised, 2 shining, 3 broken. */
const shine=on=>bulbs.forEach((b,i)=>b.material.color.setHex(on?BC[i%4]:DEAD));
let lit=false;
onSeason.push(s=>{const q=S.q;if(mode==='title')return;if(s==='winter')q.winterSeen=1;else if(q.winterSeen&&!q.lights){q.lights=3;save()}});
perFrame.push(()=>{const q=S.q,inside=area==='top'&&pl.x>x0&&pl.x<x1&&Math.abs(pl.z-C.z)<HW;
if(mode==='play'&&season==='winter'&&inside&&!q.lights){q.winterSeen=1;q.lights=1;save();if(nf<=.5)hint('An old string of lights is wound round the evergreen. One of them flickers...',5)}
if(q.lights===1&&nf>.5){q.lights=2;save();if(inside){sfx.magic();hint('The old lights are shining! Just for tonight.',5)}}
else if(q.lights===2&&nf<.3){q.lights=3;save()}
const on=q.lights===2;if(on!==lit){lit=on;shine(on)}
if(on)bulbs.forEach((b,i)=>b.scale.setScalar(1+.18*Math.sin(now*2+i*1.7)))});
{const before=clearOf;clearOf=(x,z,pad)=>!(x>x0-1-pad&&x<x1+1+pad&&Math.abs(z-C.z)<HW+1+pad)&&before(x,z,pad)}}

/* coming across a burrow on foot opens it for travel */
perFrame.push(()=>{if(mode!=='play'||area!=='top')return;const t=TUN.find(t=>!holeKnown(t)&&Math.hypot(t.x-pl.x,t.z-pl.z)<3.2);if(!t)return;
(S.q.holes||(S.q.holes={}))[t.id]=1;save();sfx.pop();hint(`Found a burrow: ${t.n}. You can travel here from any other hole now.`,4)});

/* ===== the stone well near the cottage: a wooden lid on top, with a half-round table built out from it ===== */
{const q=cot(-4.2,3.9),g=new T.Group(),stone=[0x9b978a,0x858076,0xaaa492].map(c=>L(c)),mortar=L(0x5e594f),wood=[0xb98552,0xa9774a,0xc4925e].map(c=>L(c)),dark=L(0x6e4a2e),iron=L(0x3b302c),snow=L(0xfbf8f2);
/* three courses of rounded blocks, each course turned half a stone on the one below */
const R=.78,N=11,H=.27,block=new T.DodecahedronGeometry(1,1);
prop(g,new T.CylinderGeometry(R-.04,R,H*3,20),mortar,0,H*1.5,0);
for(let row=0;row<3;row++)for(let i=0;i<N;i++){const a=(i+row*.5)/N*Math.PI*2,m=prop(g,block,stone[(i*2+row)%3],Math.sin(a)*R,H*(row+.5),Math.cos(a)*R);m.scale.set(.225+((i+row)%3)*.012,.152,.15);m.rotation.y=a}
/* the top is one run of planks: round over the well, then stepping out into the half-round table on the south side */
const Y=H*3,TH=.11,A=.9,B_=1.36,cuts=[-A,-.6,-.3,0,.34,.68,1.02,B_];
for(let i=0;i<cuts.length-1;i++){const z0=cuts[i],z1=cuts[i+1]-.022,r=z0<0?A:B_,w=z=>Math.sqrt(Math.max(.004,r*r-z*z)),zs=Array.from({length:7},(_,k)=>lerp(z0,z1,k/6));
const s=new T.Shape(zs.map(z=>new T.Vector2(w(z),-z)).concat(zs.slice().reverse().map(z=>new T.Vector2(-w(z),-z))));
const geo=new T.ExtrudeGeometry(s,{depth:TH,bevelEnabled:false}).rotateX(-Math.PI/2);
prop(g,geo,wood[i%3],0,Y,0);const sn=wi(prop(g,geo,snow,0,Y+TH,0));sn.scale.set(.93,.4,.97)}
/* a ring to lift the lid by, and two splayed legs under the outside of the table */
prop(g,new T.TorusGeometry(.12,.025,6,16).rotateX(Math.PI/2),iron,0,Y+TH+.02,-.34);
for(const s of[-1,1]){const l=prop(g,new T.CylinderGeometry(.065,.08,Y+.03,8),dark,s*.82,Y/2,.86);l.rotation.set(-.08,0,s*.08);
const b=prop(g,new T.BoxGeometry(.09,.09,.62),dark,s*.57,Y-.04,.6);b.rotation.y=s*.7}
solid(g,q.x,q.z,1.35,scene);weld(g);
for(const[x,z,r]of[[0,0,.9],[0,.85,.6],[-.85,.55,.5],[.85,.55,.5]])cols.push({x:q.x+x,z:q.z+z,r})}
