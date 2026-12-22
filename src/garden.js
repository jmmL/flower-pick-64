/* ===== the secret garden: walled, ringed by trees, with no path to it ===== */
{const C=GARDENAT,HD=5,HW=6,GAP=1.7,x0=C.x-HD,x1=C.x+HD,z0=C.z-HW,z1=C.z+HW;
const stone=[0x9a917f,0x877f70,0xa89e8a].map(c=>L(c,{map:rockT})),lots=[[],[],[]];
const course=(ax,az,bx,bz,h)=>{const len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/.9)),rows=Math.max(1,Math.round(h/.36)),a=Math.atan2(-(bz-az),bx-ax);
for(let r=0;r<rows;r++)for(let i=0;i<n;i++){const t=(i+.5+(r%2?.18:-.18))/n,g=new T.BoxGeometry(len/n*.94,h/rows*.92,.5+rnd()*.08).rotateY(a).translate(lerp(ax,bx,t),(r+.5)*h/rows,lerp(az,bz,t));lots[rnd()*3|0].push(g)}
for(let i=0,k=Math.ceil(len/.8);i<=k;i++){const t=i/k;cols.push({x:lerp(ax,bx,t),z:lerp(az,bz,t),r:.3})}};
course(x1,z0,x1,z1,2.1);course(x0,z0,x1,z0,1.8);course(x0,z1,x1,z1,1.8);
course(x0,z0,x0,C.z-GAP,.75);course(x0,C.z+GAP,x0,z1,.75);
lots.forEach((a,i)=>{const m=M(merge(a),stone[i]);shad(m,true);scene.add(m)});
/* the arch, with a little ivy */
{const g=new T.Group(),ivy=L(0x5f7f46);
for(const s of[-1,1])prop(g,new T.BoxGeometry(.6,2.2,.6),stone[1],0,1.1,s*GAP);
prop(g,new T.TorusGeometry(GAP,.26,8,24,Math.PI).rotateY(Math.PI/2),stone[0],0,2.2,0);
for(let i=0;i<26;i++){const a=rnd()*Math.PI,side=rnd()<.5?-1:1,low=i<9;const m=prop(g,Sph(.13+rnd()*.12,7,5),ivy,-.22,low?.4+rnd()*1.8:2.2+Math.sin(a)*GAP,low?side*GAP:Math.cos(a)*GAP);m.scale.x=.6}
g.position.set(x0,0,C.z);shad(g,true);occ(g,x0,C.z,2.2);scene.add(g);weld(g)}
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
