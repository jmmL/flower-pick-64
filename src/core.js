/* ===== core: renderer, post-processing, helpers, textures, sky, light ===== */
const $=id=>document.getElementById(id);
if(!window.THREE){$('press').textContent='3D engine failed to load';return}
const T=THREE;
const PV='gl_Position = projectionMatrix * mvPosition;',BEND=T.ShaderChunk.project_vertex.includes(PV)?.0026:0;
if(BEND)T.ShaderChunk.project_vertex=T.ShaderChunk.project_vertex.replace(PV,'#ifndef NO_BEND\nif(projectionMatrix[3][3]<.5) mvPosition.y -= '+BEND+' * mvPosition.z * mvPosition.z;\n#endif\n'+PV);
const aoT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(0,0,0,1)');r.addColorStop(.45,'rgba(0,0,0,.7)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
const aoG=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),aoMs={};
function ao(par,x,z,rx,rz,op=.42){const k=op.toFixed(2),m=new T.Mesh(aoG,aoMs[k]||(aoMs[k]=new T.MeshBasicMaterial({color:0x1c2414,map:aoT,transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})));m.userData.ao=1;m.renderOrder=1;m.position.set(x,.03,z);m.scale.set(rx*2,1,(rz||rx)*2);par.add(m);return m}
const CYAW=-1.72,CYc=Math.cos(CYAW),CYs=Math.sin(CYAW),rv=(x,z)=>({x:x*CYc+z*CYs,z:-x*CYs+z*CYc}),rvA=(cx,cz,x,z)=>{const r=rv(x,z);return{x:cx+r.x,z:cz+r.z}};
const noBend=m=>{m.defines=Object.assign(m.defines||{},{NO_BEND:''});return m};
const MOBILE=matchMedia('(pointer:coarse)').matches;
const QUAL={px:MOBILE?1.5e6:2.6e6,sh:MOBILE?1024:2048};
let R;try{R=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){$('press').textContent='WebGL is not available';return}
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene();scene.fog=new T.Fog(0xf2e1c2,34,95);
const cam=new T.PerspectiveCamera(50,1,.3,500);
let SW=1,SH=1,portrait=false,PW=1,PH=1;

/* --- post: bloom + grade --- */
let post=R.capabilities.isWebGL2;
const rtOpt={minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat};
let rtMain,rtA,rtB;
const pCam=new T.OrthographicCamera(-1,1,1,-1,0,1),pScene=new T.Scene(),pQuad=new T.Mesh(new T.PlaneGeometry(2,2));pQuad.frustumCulled=false;pScene.add(pQuad);
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const sm=(fs,u)=>new T.ShaderMaterial({uniforms:u,vertexShader:VS,fragmentShader:fs,depthTest:false,depthWrite:false});
const brightM=sm('uniform sampler2D t;uniform float th;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(th,th+.22,l),1.);}',{t:{value:null},th:{value:.8}});
const blurM=sm('uniform sampler2D t;uniform vec2 d;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.38).rgb+texture2D(t,vUv-d*1.38).rgb)*.316;c+=(texture2D(t,vUv+d*3.23).rgb+texture2D(t,vUv-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
const compM=sm(`uniform sampler2D tS,tB;uniform float k,vig,warm,cave;varying vec2 vUv;
void main(){vec3 c=texture2D(tS,vUv).rgb;vec3 b=texture2D(tB,vUv).rgb;c+=b*k;
c=mix(c,c*vec3(1.05,1.0,.93),warm);c=mix(c,c*vec3(.92,.95,1.12),cave);
float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.06);c=c*(1.0+.06)-.03*(1.0-c);
vec2 q=vUv-.5;c*=1.0-dot(q,q)*vig;gl_FragColor=vec4(c,1.);}`,{tS:{value:null},tB:{value:null},k:{value:.55},vig:{value:.7},warm:{value:.5},cave:{value:0}});
function pass(m,out){pQuad.material=m;R.setRenderTarget(out);R.render(pScene,pCam)}
function mkTargets(){[rtMain,rtA,rtB].forEach(r=>r&&r.dispose());
rtMain=post?new T.WebGLMultisampleRenderTarget(PW,PH,rtOpt):null;if(rtMain)rtMain.samples=4;
const bw=Math.max(1,PW>>2),bh=Math.max(1,PH>>2);rtA=new T.WebGLRenderTarget(bw,bh,rtOpt);rtB=new T.WebGLRenderTarget(bw,bh,rtOpt)}
function render(){if(!post){R.setRenderTarget(null);R.render(scene,cam);return}
try{R.setRenderTarget(rtMain);R.render(scene,cam);
brightM.uniforms.t.value=rtMain.texture;pass(brightM,rtA);
const bw=rtA.width,bh=rtA.height;
for(let i=0;i<2;i++){blurM.uniforms.t.value=rtA.texture;blurM.uniforms.d.value.set((1+i)/bw,0);pass(blurM,rtB);blurM.uniforms.t.value=rtB.texture;blurM.uniforms.d.value.set(0,(1+i)/bh);pass(blurM,rtA)}
compM.uniforms.tS.value=rtMain.texture;compM.uniforms.tB.value=rtA.texture;pass(compM,null)}catch(e){post=false}}
function resize(){SW=innerWidth;SH=innerHeight;let pr=Math.min(devicePixelRatio||1,2);if(SW*SH*pr*pr>QUAL.px)pr=Math.sqrt(QUAL.px/(SW*SH));R.setPixelRatio(pr);R.setSize(SW,SH,false);
PW=Math.floor(SW*pr);PH=Math.floor(SH*pr);cam.aspect=SW/SH;portrait=cam.aspect<.9;cam.fov=portrait?60:48;cam.updateProjectionMatrix();mkTargets()}
addEventListener('resize',resize);resize();

/* --- helpers --- */
const L=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:c},o||{}));
const Ph=(c,o)=>new T.MeshPhongMaterial(Object.assign({color:c,shininess:30,specular:0x333333},o||{}));
const B=(c,o)=>new T.MeshBasicMaterial(Object.assign({color:c},o||{}));
const M=(g,m)=>new T.Mesh(g,m);
const Sph=(r,a=16,b=12)=>new T.SphereGeometry(r,a,b);
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const rand=(a,b)=>a+Math.random()*(b-a),pickOne=a=>a[Math.random()*a.length|0],lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),hex=c=>'#'+new T.Color(c).getHexString();
const shad=(o,recv)=>{o.traverse(m=>{if(m.isMesh&&!m.userData.ao){m.castShadow=true;if(recv)m.receiveShadow=true}});return o};
function ctex(w,h,f,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx||1,ry||1);t.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());return t}
function merge(gs){const pos=[],nor=[],idx=[],col=[];let off=0,hasC=gs.some(g=>g.attributes.color);for(const g of gs){const p=g.attributes.position,n=g.attributes.normal,c=g.attributes.color;for(let i=0;i<p.count;i++){pos.push(p.getX(i),p.getY(i),p.getZ(i));nor.push(n.getX(i),n.getY(i),n.getZ(i));if(hasC)c?col.push(c.getX(i),c.getY(i),c.getZ(i)):col.push(1,1,1)}if(g.index)for(let i=0;i<g.index.count;i++)idx.push(g.index.getX(i)+off);else for(let i=0;i<p.count;i++)idx.push(i+off);off+=p.count}const r=new T.BufferGeometry();r.setAttribute('position',new T.Float32BufferAttribute(pos,3));r.setAttribute('normal',new T.Float32BufferAttribute(nor,3));if(hasC)r.setAttribute('color',new T.Float32BufferAttribute(col,3));r.setIndex(idx);return r}
const tint=(g,c)=>{const cc=new T.Color(c),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=cc.r;a[i*3+1]=cc.g;a[i*3+2]=cc.b}g.setAttribute('color',new T.BufferAttribute(a,3));return g};
function lumpy(r,d=2){const g=new T.IcosahedronGeometry(r,d),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.1*Math.sin(x*3.1/r+1)*Math.sin(y*2.7/r+2)*Math.sin(z*3.3/r+3)+.04*Math.sin(x*9/r)*Math.sin(z*8/r);p.setXYZ(i,x*f,y*f*.92,z*f)}g.computeVertexNormals();return g}
const shadowG=new T.CircleGeometry(1,20);shadowG.rotateX(-Math.PI/2);
const shT=ctex(64,64,g=>{const r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,'rgba(60,40,25,.35)');r.addColorStop(.6,'rgba(60,40,25,.15)');r.addColorStop(1,'rgba(60,40,25,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
const shadowM=B(0xffffff,{map:shT,transparent:true,depthWrite:false});
function blob(r,x=0,z=0,parent=scene,y=.03){const s=M(shadowG,shadowM);s.scale.setScalar(r*1.25);s.position.set(x,y,z);parent.add(s);return s}
const SUM=[],WIN=[];const su=o=>(SUM.push(o),o),wi=o=>(WIN.push(o),o);
let season='summer';
const glowT=ctex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.7)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
const flakeT=glowT;
const sparkT=ctex(64,64,g=>{g.translate(32,32);const r=g.createRadialGradient(0,0,0,0,0,14);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(-32,-32,64,64);g.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(-2.5,0);g.lineTo(0,-31);g.lineTo(2.5,0);g.fill()}});

/* --- textures --- */
const blots=(g,n,cols,a,b,W)=>{for(let i=0;i<n;i++){const x=rnd()*W,y=rnd()*W,r=a+rnd()*(b-a);g.fillStyle=cols[rnd()*cols.length|0];for(const dx of[-W,0,W])for(const dy of[-W,0,W]){g.beginPath();g.arc(x+dx,y+dy,r,0,7);g.fill()}}};
const grassT=ctex(128,128,g=>{g.fillStyle='#93b55a';g.fillRect(0,0,128,128);blots(g,60,['rgba(112,152,66,.45)','rgba(184,206,112,.35)','rgba(150,186,90,.4)'],5,18,128);g.lineWidth=1.2;for(let i=0;i<380;i++){const x=2+rnd()*124,y=3+rnd()*122;g.strokeStyle=rnd()<.5?'rgba(120,160,72,.8)':'rgba(196,220,140,.8)';g.beginPath();g.moveTo(x-1.5,y-3.5);g.quadraticCurveTo(x,y-1,x,y);g.lineTo(x+1.8,y-3.2);g.stroke()}for(let i=0;i<9;i++){g.fillStyle=rnd()<.5?'#fbf2dc':'#f2cf6e';g.beginPath();g.arc(2+rnd()*124,2+rnd()*124,1.3,0,7);g.fill()}},8,8);
const snowT=ctex(128,128,g=>{g.fillStyle='#f4f0ea';g.fillRect(0,0,128,128);blots(g,50,['rgba(214,222,240,.5)','rgba(255,255,255,.75)'],6,20,128);for(let i=0;i<90;i++){g.fillStyle=rnd()<.6?'#ffffff':'#d2daec';g.fillRect(rnd()*128|0,rnd()*128|0,1.5,1.5)}},8,8);
const sideTex=top=>ctex(64,64,g=>{g.fillStyle='#a87b55';g.fillRect(0,0,64,64);blots(g,30,['rgba(140,100,66,.6)','rgba(192,150,112,.5)'],2,7,64);g.fillStyle='#8f6646';g.fillRect(0,38,64,6);g.fillStyle=top;g.fillRect(0,0,64,18);for(let x=0;x<64;x+=3)g.fillRect(x,18,2,(rnd()*6|0)+1)},24,1);
const dirtT=sideTex('#9cbd5f'),snowSideT=sideTex('#f4f0ea');
const sandT=ctex(64,64,g=>{g.fillStyle='#ecd7a6';g.fillRect(0,0,64,64);blots(g,24,['rgba(220,194,144,.5)','rgba(247,233,200,.6)'],3,9,64);for(let i=0;i<160;i++){g.fillStyle=rnd()<.5?'#d6bc88':'#f9edd0';g.fillRect(rnd()*64|0,rnd()*64|0,1,1)}},12,12);
const icyT=ctex(64,64,g=>{g.fillStyle='#eef0f4';g.fillRect(0,0,64,64);blots(g,20,['rgba(216,223,234,.6)','rgba(255,255,255,.8)'],3,9,64)},12,12);
const waterT=ctex(128,128,g=>{g.fillStyle='#d6e4e6';g.fillRect(0,0,128,128);blots(g,30,['rgba(240,248,248,.55)','rgba(190,210,214,.5)'],6,20,128);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=2;for(let i=0;i<16;i++){const x=rnd()*108,y=6+rnd()*116;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+8,y-4,x+16,y);g.stroke()}},40,40);
const iceT=ctex(128,128,g=>{g.fillStyle='#dfe8ee';g.fillRect(0,0,128,128);blots(g,24,['rgba(236,242,246,.8)','rgba(190,212,226,.7)'],5,16,128)},40,40);
const pondT=ctex(128,128,g=>{g.fillStyle='#5f96ac';g.fillRect(0,0,128,128);blots(g,16,['rgba(150,196,206,.45)','rgba(80,130,150,.5)'],8,22,128)},2,2);
const pondIceT=ctex(128,128,g=>{g.fillStyle='#cfe2ee';g.fillRect(0,0,128,128);blots(g,10,['rgba(255,255,255,.5)'],10,25,128);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=1.5;for(let i=0;i<12;i++){g.beginPath();g.moveTo(rnd()*128,rnd()*128);g.lineTo(rnd()*128,rnd()*128);g.stroke()}},2,2);
const winT=ctex(32,32,g=>{g.fillStyle='#fff3d6';g.fillRect(0,0,32,32);const r=g.createRadialGradient(16,16,2,16,16,16);r.addColorStop(0,'#fff8e0');r.addColorStop(1,'#f0c878');g.fillStyle=r;g.fillRect(4,4,24,24);g.fillStyle='#8a5b3a';g.fillRect(14,4,4,24);g.fillRect(4,14,24,4);g.strokeStyle='#8a5b3a';g.lineWidth=3;g.strokeRect(3,3,26,26)});
const checkT=ctex(64,64,g=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#f7e8cf':'#d9776a';g.fillRect(x*16,y*16,16,16)}g.fillStyle='rgba(255,255,255,.12)';for(let i=0;i<64;i+=4)g.fillRect(i,0,1,64)});
const stripeT=(cs,w=64)=>ctex(w,w,g=>{const n=cs.length;for(let i=0;i<n*2;i++){g.fillStyle=cs[i%n];g.save();g.translate(0,0);g.beginPath();const s=w/n;g.moveTo(i*s-w,0);g.lineTo(i*s-w+s,0);g.lineTo(i*s+s,w);g.lineTo(i*s,w);g.fill();g.restore()}});
const barkT=ctex(32,64,g=>{g.fillStyle='#8b6b4c';g.fillRect(0,0,32,64);for(let i=0;i<40;i++){g.fillStyle=rnd()<.5?'rgba(110,82,58,.7)':'rgba(160,128,96,.5)';g.fillRect(rnd()*32|0,rnd()*64|0,2,6+rnd()*10)}});
const rockT=ctex(64,64,g=>{g.fillStyle='#b5a994';g.fillRect(0,0,64,64);blots(g,30,['rgba(150,140,122,.5)','rgba(210,200,180,.5)','rgba(130,150,110,.25)'],3,10,64)},2,1);

/* --- sky, sun, moon, stars (follow the camera) --- */
const skyGrp=new T.Group();scene.add(skyGrp);
const skyG=new T.SphereGeometry(240,32,16);skyG.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(skyG.attributes.position.count*3),3));
const skyMesh=M(skyG,noBend(new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false})));skyMesh.renderOrder=-10;skyGrp.add(skyMesh);
function paintSky(top,hor){const p=skyG.attributes.position,c=skyG.attributes.color,tmp=new T.Color();for(let i=0;i<p.count;i++){const y=p.getY(i)/240;tmp.copy(hor).lerp(top,clamp(Math.pow(Math.max(0,y-.02),.55)*2.4,0,1));c.setXYZ(i,tmp.r,tmp.g,tmp.b)}c.needsUpdate=true}
const hemi=new T.HemisphereLight(0xffe8c4,0x7a7448,.82);scene.add(hemi);
const dl=new T.DirectionalLight(0xffd49a,.7);dl.position.set(-18,34,22);dl.castShadow=true;scene.add(dl);scene.add(dl.target);
dl.shadow.mapSize.set(QUAL.sh,QUAL.sh);Object.assign(dl.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:110});dl.shadow.bias=-.0006;dl.shadow.normalBias=.03;dl.shadow.radius=3;
const fill=new T.DirectionalLight(0x9ab4e0,.22);fill.position.set(14,8,-20);scene.add(fill);
const sunT=ctex(128,128,g=>{g.translate(64,64);g.fillStyle='#f2ad55';for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(-10,-40);g.lineTo(0,-62);g.lineTo(10,-40);g.fill()}g.fillStyle='#f8d77c';g.beginPath();g.arc(0,0,40,0,7);g.fill();g.fillStyle='#3a241a';g.beginPath();g.ellipse(-14,-8,4.5,7,0,0,7);g.ellipse(14,-8,4.5,7,0,0,7);g.fill();g.fillStyle='#eda2a0';g.beginPath();g.ellipse(-24,8,7,4,0,0,7);g.ellipse(24,8,7,4,0,0,7);g.fill();g.strokeStyle='#3a241a';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(0,4,15,.35,Math.PI-.35);g.stroke()});
const moonT=ctex(128,128,g=>{g.translate(64,64);g.fillStyle='#fbefc4';g.beginPath();g.arc(0,0,44,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(24,-16,38,0,7);g.fill();g.globalCompositeOperation='source-over';g.strokeStyle='#3a241a';g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(-22,-4,7,.2,Math.PI-.2);g.stroke();g.fillStyle='#eda2a0';g.beginPath();g.ellipse(-30,14,6,3.5,0,0,7);g.fill()});
const fullMoonT=ctex(128,128,g=>{g.translate(64,64);const r=g.createRadialGradient(-8,-8,4,0,0,46);r.addColorStop(0,'#fffbe6');r.addColorStop(1,'#efe2b8');g.fillStyle=r;g.beginPath();g.arc(0,0,46,0,7);g.fill();g.fillStyle='rgba(200,186,150,.5)';[[-14,-12,8],[12,10,10],[16,-16,5],[-10,18,6]].forEach(([x,y,s])=>{g.beginPath();g.arc(x,y,s,0,7);g.fill()})});
const sun=new T.Sprite(new T.SpriteMaterial({map:sunT,fog:false,transparent:true,depthWrite:false}));sun.scale.set(26,26,1);sun.position.set(-48,40,-190);skyGrp.add(sun);
const sunGlow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffe0a0,fog:false,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.6}));sunGlow.scale.set(90,90,1);sunGlow.position.copy(sun.position);skyGrp.add(sunGlow);
const moon=new T.Sprite(new T.SpriteMaterial({map:moonT,fog:false,transparent:true,depthWrite:false}));moon.scale.set(22,22,1);moon.position.set(44,46,-190);skyGrp.add(moon);
const moonGlow=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xb8c8ff,fog:false,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0}));moonGlow.scale.set(70,70,1);moonGlow.position.copy(moon.position);skyGrp.add(moonGlow);
const starsG=new T.BufferGeometry(),stp=[];for(let i=0;i<260;i++){const a=rnd()*Math.PI*2,e=.1+rnd()*1.25;stp.push(Math.cos(a)*Math.cos(e)*220,Math.sin(e)*220,Math.sin(a)*Math.cos(e)*220)}starsG.setAttribute('position',new T.Float32BufferAttribute(stp,3));
const starsM=noBend(new T.PointsMaterial({size:2.6,map:glowT,transparent:true,depthWrite:false,fog:false,sizeAttenuation:true,opacity:0,blending:T.AdditiveBlending}));skyGrp.add(new T.Points(starsG,starsM));
const streak=new T.Mesh(new T.PlaneGeometry(1,1),noBend(B(0xfff4d0,{map:ctex(64,8,g=>{const r=g.createLinearGradient(0,0,64,0);r.addColorStop(0,'rgba(255,255,255,0)');r.addColorStop(1,'rgba(255,255,255,1)');g.fillStyle=r;g.fillRect(0,2,64,4)}),transparent:true,depthWrite:false,fog:false,blending:T.AdditiveBlending})));streak.visible=false;streak.scale.set(40,1.2,1);skyGrp.add(streak);
