/* ===== called in for dinner =====
   If night falls while Gus is out swimming, Professor Hoot hoots loud enough to carry across the water and he
   goes home. For that night only, a beach towel hangs from a front window of the cottage. */

/* out of the right-hand window, over the flower box and down the wall, in the cottage's own measurements */
const towel=(()=>{const W=.74,X=1.4,path=[[1.2,1.86],[1.16,1.99],[1.08,2.11],[.96,2.17],[.6,2.18],[.16,2.2]],N=path.length-1,pos=[],uv=[],idx=[];
path.forEach(([y,z],i)=>{for(const s of[0,1]){pos.push(X+(s-.5)*W*(1+i*.015),y,z);uv.push(s,1-i/N)}if(i<N){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3)}});
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
const tex=ctex(128,256,c=>{['#ef5a4a','#fff6e6','#2fa8c8','#fff6e6','#f4c23c','#fff6e6','#ef5a4a'].forEach((col,i,a)=>{c.fillStyle=col;c.fillRect(i*128/a.length,0,128/a.length+1,256)});
c.fillStyle='#fff6e6';c.fillRect(0,222,128,8);/* the fringe */c.fillStyle='rgba(58,36,26,.55)';for(let x=4;x<128;x+=9)c.fillRect(x,236,3,20)});
tex.wrapS=tex.wrapT=T.ClampToEdgeWrapping;
const m=L(0xffffff,{map:tex,emissiveMap:tex,emissive:0x2c2c2c/* still bright stripes by night */,side:T.DoubleSide}),t=M(g,m),h=new T.Group();cotMs.push(m);
h.add(t);h.position.set(COT.x,0,COT.z);h.rotation.y=CYAW;t.castShadow=true;h.visible=false;scene.add(h);return h})();

/* Gus comes home to the path, a little to one side so he does not stand in front of the towel */
const HOMEWARD=cot(-.5,4.2),HOUSE=cot(.2,1.8);
const dinnerView={p:new T.Vector3(cot(.9,11.5).x,4.6,cot(.9,11.5).z),l:new T.Vector3(cot(-.1,1.8).x,1.35,cot(-.1,1.8).z)};

/* the hoot, written as large as it sounds: one word for each call, the last one biggest */
const hoots=[['HOO!',1.7,-1.2,1.5,0],['HOO!',1.9,1.2,2.3,.55],['HOOOOO!',2.6,0,3.5,1.1]].map(([txt,k,x,y,d])=>{const s=speech(txt,'#ffe8a8');s.scale.multiplyScalar(k);s.material.depthTest=false;s.renderOrder=6;s.visible=false;scene.add(s);return{s,x,y,d,w:s.scale.x,h:s.scale.y}});
let hootAt=-9;
function shout(){hootAt=now}
perFrame.push(()=>{const g=HERO.g.position,side=rv(1,0);hoots.forEach(o=>{const t=now-hootAt-o.d,on=area==='reef'&&t>=0&&now-hootAt<2.5;o.s.visible=on;if(!on)return;
const pop=1+Math.max(0,.25-t)*2;o.s.scale.set(o.w*pop,o.h*pop,1);o.s.position.set(g.x+side.x*o.x,o.y,g.z+side.z*o.x)})});

async function calledIn(){mode='busy';tgt=null;pl.vx=pl.vz=0;S.q.towel=S.day;save();
sfx.bigHoot();shout();
const view=R.domElement.classList;view.add('shake');after(1.9,()=>view.remove('shake'));
await wait(2.2);
await say([[SPH,`HOO-HOOOOO! ${playAs==='erika'?'ERIKA':'GUS'}! DINNER!`]]);endTalk();
await goSwim(false,HOMEWARD);
/* goSwim has put him on the path. The others have already gone in. Look at the house for a moment */
/* nothing tall between us and the window: wild flowers by the front of the house make way */
flowers.forEach(f=>{if(f.st!=='held'&&!f.garden&&Math.hypot(f.x-HOMEWARD.x,f.z-HOMEWARD.z)<6){f.st='fade';f.t=0;if(f.hab)f.hab.t=30}});
NPCS().forEach(k=>{if(k.st!=='cut'){k.st='inside';k.g.visible=false}});
mode='busy';await fadeOut();pl.ang=Math.atan2(HOUSE.x-pl.x,HOUSE.z-pl.z);camOv=dinnerView;snapCam();await fadeIn();
banner('Dinner time!');await wait(3.4);camOv=null;mode='play';save()}

perFrame.push(()=>{towel.visible=S.q.towel===S.day;
if(area==='reef'&&mode==='play'&&!dive&&isNight())calledIn()});
