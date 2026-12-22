/* ===== LOOK PROTOTYPES (exploration only, not for release) =====
   localStorage fp64look = 'a' (polished console) or 'b' (modern miniature). Unset: the game as it is. */
{let LOOK='';try{LOOK=localStorage.getItem('fp64look')||''}catch(e){}
if(LOOK){
const A=LOOK==='a',Bm=LOOK==='b';
document.body.classList.add('look'+LOOK);
const font=document.createElement('link');font.rel='stylesheet';
font.href='https://fonts.googleapis.com/css2?'+(A?'family=M+PLUS+Rounded+1c:wght@700;800':'family=Fraunces:opsz,wght@9..144,600&family=Nunito:wght@600;700;800')+'&display=block';
document.head.appendChild(font);
const css=document.createElement('style');document.head.appendChild(css);

/* ---------- shared: a closer conversation camera that shows faces ---------- */
const camBase=camTarget;
camTarget=function(){camBase();if(!camOv&&talkCam&&(mode==='dialog'||mode==='haggle')){
 const m=rvA(BASE.x,BASE.z,.55,.2),c=rvA(m.x,m.z,portrait?.9:.4,portrait?8.6:6);
 camT.set(c.x,portrait?3.3:2.7,c.z);lookT.set(m.x,portrait?.25:.8,m.z)}};

if(A){
/* ---------- A: the same toy-box world, tidied ---------- */
/* a thin cocoa line round each character, like the flower art. The shell is drawn after the world and
   before the characters, without writing depth, so only the outer silhouette survives. */
const lineM=new T.MeshBasicMaterial({color:0x3a241a,side:T.BackSide,depthWrite:false});
lineM.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>',
 '#include <project_vertex>\ngl_Position=projectionMatrix*(mvPosition+vec4(normalize(normalMatrix*normal)*.032,0.));')};
const outline=root=>{const list=[];root.traverse(m=>{if(!m.isMesh||m.userData.ao||m.material.transparent||m.material===shadowM)return;
 m.geometry.computeBoundingSphere();if(m.geometry.boundingSphere.radius*Math.max(m.scale.x,m.scale.y,m.scale.z)<.085)return;list.push(m)});
 list.forEach(m=>{const h=new T.Mesh(m.geometry,lineM);h.renderOrder=5;h.userData.ao=1;h.frustumCulled=false;m.add(h);m.renderOrder=6})};
[GUS.g,MAG.g,ERI.g,OWL,...buns.map(b=>b.g)].forEach(outline);
/* softer, shorter grass in place of the dark spikes */
const grassMesh=scene.children.find(o=>o.material===grassM);
if(grassMesh){grassMesh.scale.y=.55;grassM.emissive.setHex(0x26360f)}
onSeason.push(s=>{topM.color.setHex(s==='summer'?0xdcead8:0xffffff)});
const base=applyTime;applyTime=t=>{base(t);if(area==='cave')return;const d=1-nf;
 brightM.uniforms.th.value=.93;compM.uniforms.k.value=.12+.3*nf;compM.uniforms.warm.value=.14;compM.uniforms.vig.value=.35;
 dl.color.lerp(new T.Color(0xfff0d8),.5*d);hemi.color.lerp(new T.Color(0xf2f0ff),.35*d);dl.intensity*=1.04};
css.textContent=`
body.looka{font-family:'M PLUS Rounded 1c',system-ui,sans-serif;font-weight:800}
.looka .o{text-shadow:0 0 3px var(--ink),0 0 3px var(--ink),0 1px 2px var(--ink)}
.looka .tl{flex-direction:row;gap:12px;font-size:17px;background:rgba(255,248,231,.92);color:var(--ink);padding:7px 14px 7px 9px;border-radius:999px;border:2px solid var(--ink)}
.looka .tl.o{text-shadow:none}
.looka .coin,.looka .fic{width:17px;height:17px}
.looka #clock{width:40px;height:40px;border-width:2px;box-shadow:0 0 0 2px var(--ink)}
.looka #hand{height:16px}
.looka #dayl{font-size:12px}
.looka #bS{font-size:0;width:44px;height:44px;border-radius:50%;background:#fff8e7;color:var(--ink);box-shadow:0 3px 0 var(--ink);text-shadow:none}
.looka #bS::after{content:'';position:absolute;left:10px;top:11px;width:20px;height:17px;border-radius:3px;background:linear-gradient(90deg,#c9675e 0 46%,var(--ink) 46% 54%,#c9675e 54%);border:2px solid var(--ink)}
.looka .pad{transform:scale(.88)}
.looka .btn{border-width:2px;box-shadow:0 3px 0 var(--ink);background:#fff8e7;color:var(--ink);text-shadow:none;font-weight:800}
.looka #bA{border:5px solid #5b8bd8;width:74px;height:74px;box-shadow:0 0 0 2px var(--ink),0 4px 0 2px var(--ink)}
.looka #bB{border:5px solid #55a86c;width:56px;height:56px;box-shadow:0 0 0 2px var(--ink),0 4px 0 2px var(--ink)}
.looka .btn.dim{opacity:.55}
.looka .lab{font-size:13px;background:#fff8e7;color:var(--ink);border:2px solid var(--ink);border-radius:999px;text-shadow:none;padding:2px 0}
.looka .lab:empty,.looka #lb{display:none}
.looka #la{bottom:92px}
.looka #dlg{background:#fff8e7;color:var(--ink);border:3px solid var(--ink);border-radius:30px;box-shadow:0 5px 0 rgba(58,36,26,.35);font-size:18px;padding:20px 24px 20px}
.looka #dtext{text-shadow:none;font-weight:700}
.looka #dname{background:#e8845f;color:#fff;border-radius:999px;top:-18px;left:20px;padding:2px 18px}
.looka #dmore{color:#e8845f}
.looka .jp.box{background:#fbf1d9;color:var(--ink);border:10px solid #8a5b3a;border-radius:22px;box-shadow:0 0 0 3px var(--ink),0 8px 0 3px rgba(0,0,0,.25);background-image:repeating-linear-gradient(transparent 0 27px,rgba(138,91,58,.12) 27px 28px)}
.looka .jh h2{color:#a4483a}
.looka .jtabs button,.looka .jf button{border-color:var(--ink);border-radius:999px;color:var(--ink);background:#fff8e7;box-shadow:0 2px 0 var(--ink)}
.looka .jtabs button[aria-pressed=true]{background:#e8845f;color:#fff}
.looka .jc{background:#fffdf6;border:2px solid rgba(58,36,26,.35);border-radius:4px;color:var(--ink);box-shadow:0 2px 4px rgba(58,36,26,.18);position:relative}
.looka .jc:nth-child(odd){transform:rotate(-1.2deg)}.looka .jc:nth-child(even){transform:rotate(1.1deg)}
.looka .jc::before{content:'';position:absolute;top:-5px;left:50%;width:34px;height:11px;margin-left:-17px;background:rgba(242,194,92,.65);transform:rotate(-3deg)}
.looka .jc.sel{border-color:#c9675e;background:#fff}
.looka .jc .st,.looka .jc .ss{color:#a4783a}
.looka #jdet{border-color:rgba(58,36,26,.3)}.looka #jdet b{color:#a4483a}.looka #jdet i{color:#7a6250}`;
}

if(Bm){
/* ---------- B: a hand-made miniature ---------- */
const rim=(m,k=.55,fur=0,len=0)=>{m.onBeforeCompile=s=>{
 if(fur){s.vertexShader='attribute float shell;varying float vShell;varying vec3 vObj;\n'+s.vertexShader.replace('#include <begin_vertex>',
  `#include <begin_vertex>\nvShell=shell;vObj=position;transformed+=normal*shell*${len.toFixed(3)};`);
  s.fragmentShader='varying float vShell;varying vec3 vObj;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',
  `#include <clipping_planes_fragment>\nif(vShell>0.){vec3 cell=floor(vObj*78.);float h=fract(sin(dot(cell,vec3(12.9898,78.233,37.719)))*43758.5453);if(h<vShell*1.02)discard;}`)
  .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.82+.34*vShell;')}
 s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>',
  `{float fr=pow(1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.),2.6);gl_FragColor.rgb+=(diffuseColor.rgb*.6+.25)*vec3(1.,.93,.8)*fr*${k.toFixed(2)}*(.35+.65*(1.-fogColor.b*0.));}\n#include <fog_fragment>`)};
 m.customProgramCacheKey=()=>'rim'+k+fur+len;return m};
const S_=(c,o,k)=>rim(new T.MeshStandardMaterial(Object.assign({color:c,roughness:.95,metalness:0},o||{})),k);
const vcol=(g,fn)=>{const p=g.attributes.position,a=new Float32Array(p.count*3),c=new T.Color(),v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);c.set(fn(v));a.set([c.r,c.g,c.b],i*3)}g.setAttribute('color',new T.BufferAttribute(a,3));return g};
const blend=(a,b,t)=>new T.Color(a).lerp(new T.Color(b),clamp(t,0,1));
const sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const furry=(geom,n,len,k=.5)=>{const gs=[];const base=geom.index?geom:geom;const P=base.attributes.position,N=base.attributes.normal,C=base.attributes.color,I=base.index;
 const pos=[],nor=[],col=[],sh=[],idx=[];for(let l=0;l<=n;l++){const off=l*P.count;for(let i=0;i<P.count;i++){pos.push(P.getX(i),P.getY(i),P.getZ(i));nor.push(N.getX(i),N.getY(i),N.getZ(i));col.push(C.getX(i),C.getY(i),C.getZ(i));sh.push(l/n)}for(let i=0;i<I.count;i++)idx.push(I.getX(i)+off)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('shell',new T.Float32BufferAttribute(sh,1));g.setIndex(idx);
 const m=rim(new T.MeshStandardMaterial({vertexColors:true,roughness:1}),k,1,len);const mesh=new T.Mesh(g,m);mesh.castShadow=true;mesh.receiveShadow=true;return mesh};
/* a smooth body of revolution from a few profile points */
const turned=(pts,seg=40)=>{const curve=new T.SplineCurve(pts.map(p=>new T.Vector2(p[0],p[1])));const g=new T.LatheGeometry(curve.getPoints(30),seg);g.computeVertexNormals();return g};
const blobG=(r,sx,sy,sz,w=28,h=20)=>new T.SphereGeometry(r,w,h).scale(sx,sy,sz);
const put=(par,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;par.add(o);return o};
const meshes=o=>o.children.filter(c=>c.isMesh);

/* --- Gus --- */
{const fur=0xa9683a,dark=0x7e4a2a,cream=0xf6e3c2,pink=0xe79488;
const keep=new Set([...GUS.arms,...GUS.feet]);
const blobShadow=GUS.shadow;
/* body and head meshes go; hats, satchel, strap, badge and the winter scarf stay */
meshes(GUS.head).forEach(m=>m.visible=false);
const bodyKids=meshes(GUS.b);bodyKids.slice(0,2).forEach(m=>m.visible=false); // old body and belly
const bg=turned([[0,.1],[.34,.12],[.58,.3],[.64,.55],[.57,.85],[.43,1.08],[.3,1.24],[0,1.3]]);
vcol(bg,v=>{const d=Math.hypot(v.x/.4,(v.y-.6)/.46);const belly=v.z>0?1-sst(.75,1.08,d):0;return blend(blend(fur,dark,v.z<0?sst(-.1,-.55,v.z):0),cream,belly)});
GUS.b.add(furry(bg,12,.055));
const hg=new T.SphereGeometry(.53,48,36);
{const p=hg.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);
 const cheek=Math.exp(-((v.y+.17)**2)/.03)*(v.z>-.1?1:.4);v.x*=1.04+.17*cheek;
 const mz=Math.exp(-((v.x/.22)**2+((v.y+.14)/.15)**2))*(v.z>0?1:0);v.z+=mz*.17;v.y*=.95;p.setXYZ(i,v.x,v.y,v.z)}hg.computeVertexNormals()}
vcol(hg,v=>{if(v.z<0)return blend(fur,dark,sst(.1,.5,v.y)*.6);
 const muz=1-sst(.8,1.15,Math.hypot(v.x/.3,(v.y+.17)/.22));let c=blend(fur,dark,sst(.2,.5,v.y)*.45);
 const blush=1-sst(.4,1.3,Math.hypot((Math.abs(v.x)-.38)/.12,(v.y+.08)/.09));c.lerp(new T.Color(pink),blush*.55);
 const brow=1-sst(.6,1.2,Math.hypot((Math.abs(v.x)-.2)/.11,(v.y-.1)/.17));c.lerp(new T.Color(0xd59a62),brow*.6);
 return c.lerp(new T.Color(cream),muz)});
GUS.head.add(furry(hg,9,.03));
const gloss=new T.MeshStandardMaterial({color:0x1a0f0a,roughness:.08,metalness:.1}),white=B(0xffffff);
for(const s of[-1,1]){const e=put(GUS.head,blobG(.093,1,1.18,.7),gloss,s*.19,.07,.485);e.castShadow=false;
 put(e,new T.SphereGeometry(.031,8,6),white,.028,.045,.06);put(e,new T.SphereGeometry(.013,6,5),white,-.03,-.04,.066);
 const eg=blobG(.14,1,1,.55);vcol(eg,v=>Math.hypot(v.x,v.y)<.085&&v.z>0?pink:fur);put(GUS.head,eg,S_(0xffffff,{vertexColors:true}),s*.39,.36,-.02);
 for(let k=0;k<3;k++){const w=put(GUS.head,new T.CylinderGeometry(.004,.001,.34,4),B(0xfff3dc),s*.43,-.11-k*.045,.46);w.rotation.z=Math.PI/2+s*(.25-k*.22);w.rotation.y=-s*.35;w.castShadow=false}}
const nose=put(GUS.head,blobG(.088,1.25,.82,.75),new T.MeshStandardMaterial({color:0x5a2c22,roughness:.3}),0,-.05,.69);
put(nose,new T.SphereGeometry(.02,6,5),B(0xc8998c),-.035,.03,.06);
for(const s of[-1,1]){const t=put(GUS.head,blobG(.052,1,1.55,.55,12,8),GUS.toothM,s*.05,-.26,.62)}
/* paws and feet: replace the shapes, keep the animation */
const pawG=()=>{const g=blobG(.145,.95,1.15,1);vcol(g,v=>blend(fur,cream,sst(.02,.13,v.z)*.5));return g};
GUS.arms.forEach(a=>{a.geometry=pawG();a.material=S_(0xffffff,{vertexColors:true})});
GUS.feet.forEach(f=>{f.geometry=blobG(.18,1,1,1);f.material=S_(0x6e4026)});
}
/* --- the children --- */
[[MAG,{top:0x6f9448,trim:0xfff1d4,bot:0x49597a,girl:0}],[ERI,{top:0xe58c94,trim:0xfff6e6,bot:0xf1dcc6,girl:1}]].forEach(([K,o])=>{
const skin=0xf6cfae,hairC=K===MAG?0xd9a94a:0xf0c95c,blush=0xee8f86;
const skinM=S_(skin,0,.4),hairMt=S_(hairC,{roughness:.6},.8),topMt=S_(o.top),trimM=S_(o.trim),botM=S_(o.bot),shoe=S_(0x6a4634,{roughness:.5});
K.legs.forEach(l=>{meshes(l).forEach(m=>m.visible=false);put(l,new T.CylinderGeometry(.095,.08,.48,16),o.girl?botM:skinM,0,-.24,0);put(l,blobG(.135,1,.68,1.4,20,14),shoe,0,-.5,.055)});
K.arms.forEach(a=>{meshes(a).forEach(m=>m.visible=false);put(a,turned([[0,-.06],[.11,-.03],[.105,-.2],[0,-.24]],20),topMt);put(a,new T.CylinderGeometry(.062,.052,.34,14),skinM,0,-.34,0);put(a,blobG(.085,1,1.1,.8,16,12),skinM,0,-.53,0)});
meshes(K.b).forEach(m=>{if(m!==K.shadow)m.visible=false});
if(o.girl){put(K.b,turned([[0,.5],[.47,.5],[.5,.56],[.34,.82],[.22,1.05],[.24,1.18],[.13,1.28],[0,1.3]]),topMt);
 put(K.b,new T.TorusGeometry(.485,.024,8,40).rotateX(Math.PI/2),trimM,0,.55,0);
 for(const s of[-1,1])put(K.b,blobG(.12,1,.35,.8),trimM,s*.09,1.23,.12).rotation.z=-s*.3}
else{put(K.b,turned([[0,.7],[.32,.72],[.31,.9],[.29,1.1],[.22,1.24],[.1,1.3],[0,1.3]]),topMt);
 put(K.b,new T.TorusGeometry(.312,.04,8,40).rotateX(Math.PI/2),trimM,0,.93,0);
 put(K.b,turned([[0,.5],[.26,.52],[.33,.66],[.325,.76],[0,.78]]),botM)}
const hd=K.hd;meshes(hd).forEach(m=>{if(m!==K.mouth)m.visible=false});
const hg=new T.SphereGeometry(.43,48,36);{const p=hg.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const low=sst(.05,-.3,v.y);v.x*=1.02+.05*Math.exp(-((v.y+.14)**2)/.015);v.z*=1-.05*low;p.setXYZ(i,v.x,v.y*.97,v.z)}hg.computeVertexNormals()}
vcol(hg,v=>{const b=v.z>0?1-sst(.3,1.5,Math.hypot((Math.abs(v.x)-.25)/.09,(v.y+.09)/.065)):0;return blend(skin,blush,b*.8)});
put(hd,hg,S_(0xffffff,{vertexColors:true},.4));
const gloss=new T.MeshStandardMaterial({color:0x2a1810,roughness:.08}),white=B(0xffffff);
for(const s of[-1,1]){const e=put(hd,blobG(.062,1,1.3,.55),gloss,s*.15,0,.4);e.castShadow=false;put(e,new T.SphereGeometry(.02,8,6),white,.018,.028,.033);
 const br=put(hd,new T.TorusGeometry(.065,.011,6,12,Math.PI*.7).rotateZ(Math.PI*.15),S_(0x9a6a30),s*.15,.085,.395);br.castShadow=false;
 put(hd,blobG(.075,.6,1,.8,14,10),skinM,s*.43,-.03,.02)}
put(hd,blobG(.04,1,.85,1,12,10),skinM,0,-.07,.43);
K.mouth.position.set(0,-.17,.39);
/* hair: a cap and overlapping locks, so it reads as hair rather than a helmet */
put(hd,new T.SphereGeometry(.465,40,24,0,Math.PI*2,0,Math.PI*.54).rotateX(-.55),hairMt,0,.02,-.02);
const lock=(x,y,z,len,w,rz,rx,ry=0)=>{const g=blobG(w,1,len/w,.55,16,12);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=clamp(.5-p.getY(i)/(2*len),0,1);p.setX(i,p.getX(i)*(1-.6*t*t))}g.computeVertexNormals();const m=put(hd,g,hairMt,x,y,z);m.rotation.set(rx,ry,rz,'YXZ');return m};
[[-.27,.27,.29,.55],[-.13,.31,.36,.36],[.02,.32,.38,.2],[.17,.29,.34,-.3],[.29,.24,.27,-.6]].forEach(([x,y,z,r])=>lock(x,y,z,.15,.09,r,-.5,x*1.6));
for(let i=0;i<11;i++){const a=Math.PI*.55+i/10*Math.PI*.9;lock(Math.sin(a)*.42,o.girl?-.02:.09,Math.cos(a)*.42,o.girl?.27:.19,.13,0,.14,a)}
if(o.girl)for(const s of[-1,1]){put(hd,blobG(.17,.85,1.2,.85),hairMt,s*.49,-.1,-.08);put(hd,blobG(.11,.7,.9,.7),hairMt,s*.52,-.31,-.06);
 const bw=su(new T.Group());bw.position.set(s*.45,.11,-.04);for(const t of[-1,1])put(bw,blobG(.075,1.25,.75,.6,12,8),S_(0xd9606c),t*.075,0,0).rotation.z=t*.35;put(bw,new T.SphereGeometry(.04,10,8),S_(0xd9606c));hd.add(bw)}
else for(let i=0;i<3;i++)lock((i-1)*.13,.45,.02,.13,.075,(1-i)*.6,-.25);
hd.scale.setScalar(1.08)});
/* --- ground and grass: thousands of soft blades that move in the wind --- */
const meadow=ctex(256,256,g=>{g.fillStyle='#7ea24a';g.fillRect(0,0,256,256);const soft=(x,y,r,c)=>{for(const dx of[-256,0,256])for(const dy of[-256,0,256]){const gr=g.createRadialGradient(x+dx,y+dy,0,x+dx,y+dy,r);gr.addColorStop(0,c+'.55)');gr.addColorStop(1,c+'0)');g.fillStyle=gr;g.fillRect(x+dx-r,y+dy-r,r*2,r*2)}};
 const cs=['rgba(96,134,52,','rgba(150,176,74,','rgba(112,150,64,','rgba(166,168,82,'];for(let i=0;i<120;i++)soft(rnd()*256,rnd()*256,14+rnd()*40,cs[i%4])},6,6);
const bladeG=(()=>{const n=4,pos=[],nor=[],col=[],idx=[];for(let i=0;i<=n;i++){const t=i/n,w=.033*(1-t*t*.9),y=t*.3,z=t*t*.1;for(const s of[-1,1]){pos.push(s*w,y,z);nor.push(0,1,0);const k=.86+.42*t;col.push(k,k,k*.9)}}for(let i=0;i<n;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);return g})();
const bladeM=L(0xffffff,{vertexColors:true,side:T.DoubleSide});
bladeM.onBeforeCompile=s=>{s.uniforms.uT=windU;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat wx=instanceMatrix[3].x,wz=instanceMatrix[3].z,hh=position.y*position.y*3.;transformed.x+=sin(uT*1.7+wx*.55+wz*.35)*hh*.35;transformed.z+=cos(uT*1.3+wx*.4)*hh*.2;');
 /* blades are lit like the ground they stand on, from both sides */
 s.fragmentShader=s.fragmentShader.replace('gl_FrontFacing','true')};
{const N=26000,im=new T.InstancedMesh(bladeG,bladeM,N),d=new T.Object3D(),c=new T.Color(),cs=[0x86ad4e,0x97b955,0x759c44,0xa9bd5c,0x6b9444];let n=0,guard=0;
while(n<N&&guard++<6000){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*21.6,x=Math.cos(a)*r,z=Math.sin(a)*r;
 if(Math.hypot(x-COT.x,z-COT.z)<3.4||Math.hypot(x-POND.x,z-POND.z)<POND.r+.45||Math.hypot(x-HILL.x,z-HILL.z)<HILL.r||Math.hypot(x-GARDEN.x,z-GARDEN.z)<2.1||Math.hypot(x-BASE.x,z-BASE.z)<1.7||Math.hypot(x-STALL.x,z-STALL.z)<1.5||streamDist(x,z)<1.1||TUN.some(t=>Math.hypot(x-t.x,z-t.z)<1.1))continue;
 const h=.45+rnd()*.7,col=cs[rnd()*cs.length|0];
 for(let j=0;j<8&&n<N;j++){d.position.set(x+(rnd()-.5)*.55,0,z+(rnd()-.5)*.55);d.rotation.set((rnd()-.5)*.5,rnd()*6.28,(rnd()-.5)*.5);d.scale.set(1,h*(.7+rnd()*.6),1);d.updateMatrix();im.setMatrixAt(n,d.matrix);im.setColorAt(n,c.setHex(col));n++}}
im.count=n;im.receiveShadow=true;im.frustumCulled=false;su(im);scene.add(im);
const old=scene.children.find(o=>o.material===grassM);onSeason.push(s=>{if(old)old.visible=false;im.visible=s==='summer';if(s==='summer'){topM.map=meadow;topM.color.setHex(0xffffff);topM.needsUpdate=true}})}
/* --- light and lens: warmer bounce, softer shadows, no bloom, a gentle far-off blur like a photo of a model --- */
R.shadowMap.type=T.PCFShadowMap;dl.shadow.radius=4;
compM.uniforms.tilt={value:0};
compM.fragmentShader='uniform float tilt;'+compM.fragmentShader.replace('c+=b*k;','c=mix(c,b,tilt*(smoothstep(.64,.86,vUv.y)+.75*smoothstep(.1,0.,vUv.y)));c+=b*k;');compM.needsUpdate=true;
const base=applyTime;applyTime=t=>{base(t);if(area==='cave'){compM.uniforms.tilt.value=0;return}const d=1-nf;
 brightM.uniforms.th.value=-1;compM.uniforms.k.value=0;compM.uniforms.tilt.value=.8*(1-.8*nf);compM.uniforms.warm.value=.18;compM.uniforms.vig.value=.45;
 dl.color.lerp(new T.Color(0xffe6c4),.6*d);hemi.color.lerp(new T.Color(0xd8e8ff),.5*d);hemi.groundColor.lerp(new T.Color(0x8a7a48),.6*d);hemi.intensity*=1.0;dl.intensity*=1.08};

/* --- UI: nearly nothing on screen until it is needed --- */
const chip=document.createElement('div');chip.id='chip';chip.hidden=true;$('hud').appendChild(chip);
const pv=new T.Vector3();
const toScreen=(x,y,z)=>{pv.set(x,y,z).applyMatrix4(cam.matrixWorldInverse);pv.y-=BEND*pv.z*pv.z;pv.applyMatrix4(cam.projectionMatrix);return[(pv.x+1)/2*SW,(1-pv.y)/2*SH]};
const baseRender=render;render=()=>{baseRender();
 let at=null;if(near&&mode==='play'){const n=near;at=n.k==='flower'?[n.f.x,n.f.y+1.5,n.f.z]:n.k==='talk'?[MAG.x,MAG.y+2.9,MAG.z]:[pl.x,pl.y+2.7,pl.z]}
 chip.hidden=!at;if(at){const[x,y]=toScreen(...at);chip.textContent=$('la').textContent;chip.style.left=clamp(x,60,SW-60)+'px';chip.style.top=y+'px'}
 const d=$('dlg');if(!d.hidden){const who=$('dname').textContent,K=who==='Erika'?ERI:who===MAG.name?MAG:GUS;const[x,y]=toScreen(K.x,(K.y||0)+(K===GUS?2.5:K===MAG?3:2.6),K.z);
  const w=d.offsetWidth,l=clamp(x-w/2,10,SW-w-10);d.style.left=l+'px';d.style.top=Math.max(150,y-d.offsetHeight-12)+'px';d.style.setProperty('--tail',clamp(x-l,28,w-28)+'px')}};
css.textContent=`
body.lookb{font-family:'Nunito',system-ui,sans-serif;font-weight:800;--paper:#fdf8ee}
.lookb .o{text-shadow:0 1px 6px rgba(40,26,16,.65)}
.lookb .tl{top:auto;bottom:calc(env(safe-area-inset-bottom) + 14px);left:16px;flex-direction:row;gap:14px;font-size:15px;opacity:.95}
.lookb .coin,.lookb .fic{width:14px;height:14px;border-width:1px}
.lookb .tr{gap:4px}
.lookb #clock,.lookb #dayl,.lookb #ls{display:none}
.lookb #bS{font-size:0;width:44px;height:44px;border:0;border-radius:14px;background:rgba(253,248,238,.9);box-shadow:0 4px 14px rgba(40,26,16,.3)}
.lookb #bS::after{content:'';position:absolute;left:13px;top:11px;width:13px;height:18px;border:2px solid #3a241a;border-radius:2px 5px 5px 2px;box-shadow:inset 3px 0 0 #c9675e}
.lookb .pad{transform:none}
.lookb .lab,.lookb #bA{display:none}
.lookb #bB{right:6px;bottom:2px;width:62px;height:62px;font-size:0;border:2px solid rgba(255,255,255,.75);background:rgba(255,255,255,.16);box-shadow:0 2px 10px rgba(40,26,16,.25)}
.lookb #bB::after{content:'';width:14px;height:14px;border-left:3px solid #fff;border-top:3px solid #fff;transform:translateY(3px) rotate(45deg)}
.lookb #chip{position:absolute;transform:translate(-50%,-100%);background:var(--paper);color:#3a241a;border-radius:999px;padding:7px 18px;font-size:15px;box-shadow:0 6px 18px rgba(40,26,16,.3)}
.lookb #chip::after{content:'';position:absolute;left:50%;bottom:-6px;margin-left:-6px;border:6px solid transparent;border-bottom:0;border-top-color:var(--paper)}
.lookb #dlg{transform:none;bottom:auto;width:min(310px,calc(100% - 20px));min-height:0;background:var(--paper);color:#3a241a;border:0;border-radius:22px;box-shadow:0 10px 30px rgba(40,26,16,.3);font-size:16px;padding:16px 18px 18px}
.lookb #dlg::after{content:'';position:absolute;left:var(--tail,50%);bottom:-11px;margin-left:-11px;border:11px solid transparent;border-bottom:0;border-top-color:var(--paper)}
.lookb #dtext{text-shadow:none;font-weight:700;min-height:0}
.lookb #dname,.lookb #dname.g,.lookb #dname.h{position:static;display:inline-block;background:none;border:0;padding:0;color:#b4503c;font-family:Fraunces,serif;font-size:15px}
.lookb #dmore{color:#b4503c;font-size:11px;bottom:6px}
.lookb #jour{background:none;padding:0;place-items:stretch}
.lookb .jp.box{width:100%;height:100%;border:0;border-radius:0;box-shadow:none;background:var(--paper);color:#33251c;padding:calc(env(safe-area-inset-top) + 16px) 20px calc(env(safe-area-inset-bottom) + 12px);gap:12px}
.lookb .jh h2{font-family:Fraunces,serif;color:#33251c;font-size:28px}
.lookb #jcount{color:#8a7464;font-size:13px}
.lookb .jtabs{order:-1;gap:22px;border-bottom:1px solid #e4d8c4}
.lookb .jtabs button{border:0;border-radius:0;padding:4px 0 8px;color:#8a7464}
.lookb .jtabs button[aria-pressed=true]{background:none;color:#33251c;box-shadow:inset 0 -3px 0 #b4503c}
.lookb #jdet{order:0;border:0;max-height:none;min-height:250px;text-align:center;font-size:14px;font-weight:600}
.lookb #jdet .art{float:none;display:block;margin:0 auto 4px;width:150px;height:150px}
.lookb #jdet br{display:none}
.lookb #jdet b{display:block;font-family:Fraunces,serif;color:#33251c;font-size:23px}
.lookb #jdet i{display:block;color:#8a7464;margin-bottom:6px}
.lookb #jgrid{order:1;grid-template-columns:repeat(4,1fr);gap:4px}
.lookb .jc{background:none;border:0;min-height:0;color:#33251c;border-radius:14px}
.lookb .jc canvas{width:64px;height:64px}
.lookb .jc div{display:none}
.lookb .jc.sel{background:#f1e6d2}
.lookb .jf{order:2}
.lookb .jf button{border:0;background:#f1e6d2;color:#33251c;border-radius:999px;padding:8px 18px;font-size:14px}`;
}
}}
