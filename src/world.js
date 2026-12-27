/* ===== world ===== */
const POND={x:29,z:-19,r:3.8},HILL={x:18,z:-1,r:9},ROCK={x:39,z:25,r:1.25,top:1.55},RING={x:2.5,z:-28,r:1.7},BASE={x:-26.9,z:-5.4};
const XT={x:-14.8,z:-6.6},GARDEN={x:-17,z:-1},STALL={x:-23,z:-7.05},MP={x:-18.5,z:7.5},CAVE={x:0,z:320,r:10};
/* the well stands out on the open lawn in front of the cottage */
const WELLAT={x:-28.5,z:-17.2};
const MOOR={x:28,z:25,r:8},GARDENAT={x:-11,z:-30},COT={x:-21,z:-11},cot=(x,z)=>rvA(COT.x,COT.z,x,z);
const OCC=[],occ=(g,x,z,r)=>{g.traverse(m=>{if(m.isMesh&&!m.userData.ao){m.userData.src=m.material;m.material=m.material.clone()}});OCC.push({x,z,r,g,o:1})};
const LEDGE={x:CAVE.x+5,z:CAVE.z-4.6,r:1.3,top:1.35};
const PLATS=[ROCK,LEDGE];
/* the stream: from a spring on the hill down to the beach (src/stream.js draws it) */
const STREAM=[[17,2],[9,5],[3,10],[-5,12],[-10,19],[-9,28],[-13,35],[-17,42],[-19.5,47]];
const streamDist=(x,z)=>{let d=1e9;for(let i=1;i<STREAM.length;i++){const[ax,az]=STREAM[i-1],bx=STREAM[i][0]-ax,bz=STREAM[i][1]-az,t=clamp(((x-ax)*bx+(z-az)*bz)/(bx*bx+bz*bz),0,1);d=Math.min(d,Math.hypot(x-ax-bx*t,z-az-bz*t))}return d};
const windU={value:0};
/* cloud shadows: soft patches drifting over the grass and the sand on a clear day. Only the ground takes them, so
   the flowers stay as bright as ever. polish.js decides how strong; uCl is the drift (x, z) and the strength. */
const cloudU={value:new T.Vector3()},cloudShT=(()=>{let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;return ctex(128,128,g=>{g.fillStyle='#000';g.fillRect(0,0,128,128);
for(let i=0;i<7;i++){const x=r()*128,y=r()*128;for(let j=0;j<6;j++){const px=x+(r()-.5)*40,py=y+(r()-.5)*22,pr=9+r()*11;for(const dx of[-128,0,128])for(const dy of[-128,0,128]){const q=g.createRadialGradient(px+dx,py+dy,pr*.5,px+dx,py+dy,pr);q.addColorStop(0,'rgba(255,255,255,.8)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(px+dx-pr,py+dy-pr,pr*2,pr*2)}}}})})();
const cloudy=s=>{s.uniforms.uCl=cloudU;s.uniforms.uClT={value:cloudShT};
s.vertexShader='varying vec2 vCl;\n'+s.vertexShader.replace('#include <project_vertex>','vCl=(modelMatrix*vec4(transformed,1.)).xz;\n#include <project_vertex>');
s.fragmentShader='uniform vec3 uCl;uniform sampler2D uClT;varying vec2 vCl;\n'+s.fragmentShader.replace('#include <tonemapping_fragment>','gl_FragColor.rgb*=1.-uCl.z*texture2D(uClT,(vCl+uCl.xy)/60.).r*vec3(1.,.85,.6);\n#include <tonemapping_fragment>')};
const topM=L(0xffffff,{map:grassT}),sideM=L(0xffffff,{map:dirtT}),shoreM=L(0xffffff,{map:sandT}),shoreSideM=L(0xdcc28c);
recolours(shoreSideM);const seaU={sh:{value:new T.Color(0x5cbcb6)},dp:{value:new T.Color(0x2a6898)}},waterM=Ph(0xffffff,{map:waterT,shininess:70,specular:0x9fb8c8});
waterM.onBeforeCompile=s=>{s.uniforms.uSh=seaU.sh;s.uniforms.uDp=seaU.dp;s.uniforms.uT=windU;
s.vertexShader='attribute float aShore;varying float vShore;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvShore=aShore;');
s.fragmentShader='uniform vec3 uSh,uDp;uniform float uT;varying float vShore;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat rr=max(0.,vShore+22.);float sw=.5+.5*sin(rr*1.3-uT*1.6);vec3 tint=mix(uSh,uDp,smoothstep(29.,60.,rr));tint=mix(tint,vec3(1.),(1.-smoothstep(29.5,33.,rr))*.25*sw);diffuseColor.rgb*=tint*1.18;')
 .replace('#include <fog_fragment>','#ifdef USE_FOG\nfloat fogF=smoothstep(fogNear*1.4,fogFar*1.7,fogDepth)*.85;gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogF);\n#endif')};
const pondM=Ph(0xffffff,{map:pondT,shininess:80,specular:0xaabbcc});
/* Rings of triangles that follow the coast. Many of them, because the world curves vertex by vertex. */
function coastMesh(rows,mat,uv,up){const N=160,pos=[],uvs=[],nor=[],idx=[],n=rows.length;
for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,C=coastR(a);rows.forEach((f,j)=>{const[r,y]=f(C),x=Math.cos(a)*r,z=Math.sin(a)*r;pos.push(x,y,z);uvs.push(...uv(x,z,i/N,j/(n-1)));nor.push(0,1,0)})}
for(let i=0;i<N;i++)for(let j=0;j<n-1;j++){const k=i*n+j;idx.push(k,k+n,k+1,k+n,k+n+1,k+1)}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx);if(!up)g.computeVertexNormals();
const m=M(g,mat);scene.add(m);return m}
const out=(d,y)=>C=>[C+d,y];
{coastMesh(Array.from({length:15},(_,j)=>C=>[C*j/14,0]),topM,(x,z)=>[z/44+.5,x/44+.5],true).receiveShadow=true;
coastMesh([out(0,0),out(.75,-.45),out(1.55,-.95)],sideM,(x,z,u,v)=>[u*2,1-v]).receiveShadow=true;
coastMesh([out(1,-.9),out(3,-.9),out(SAND,-.9)],shoreM,(x,z)=>[z/54+.5,x/54+.5],true).receiveShadow=true;
coastMesh([out(SAND,-.9),out(SAND+2,-2.9)],shoreSideM,(x,z,u,v)=>[u*2,1-v])}
const water=M(new T.PlaneGeometry(600,600,150,150),waterM);water.rotation.x=-Math.PI/2;water.position.y=-1.15;scene.add(water);
{const p=water.geometry.attributes.position,a=new Float32Array(p.count);for(let i=0;i<p.count;i++)a[i]=shoreD(p.getX(i),-p.getY(i));water.geometry.setAttribute('aShore',new T.BufferAttribute(a,1))}
const surfRing=(d0,d1,col,op,y)=>{const m=coastMesh([out(d0,0),out(d1,0)],B(col,{transparent:true,opacity:op,depthWrite:false}),()=>[0,0],true);m.position.y=y;return m};
const foam=surfRing(SAND+1.6,SAND+3.2,0xfbf4e6,.5,-1.1),foam2=surfRing(SAND+2.6,SAND+3.4,0xffffff,.25,-1.09);
/* pond */
{const pd=M(new T.CircleGeometry(POND.r,40),pondM);pd.rotation.x=-Math.PI/2;pd.position.set(POND.x,.035,POND.z);pd.receiveShadow=true;scene.add(pd);
const pr=M(new T.TorusGeometry(POND.r+.15,.2,8,40),L(0xb9ab8f));pr.rotation.x=-Math.PI/2;pr.scale.z=.5;pr.position.set(POND.x,.05,POND.z);pr.receiveShadow=true;scene.add(pr);
for(let i=0;i<5;i++){const a=i*1.4+.4,d=.7+i*.32,lp=su(M(new T.CircleGeometry(.42,16,.4,Math.PI*1.8),L(0x6f9a4c)));lp.rotation.x=-Math.PI/2;lp.rotation.z=a;lp.position.set(POND.x+Math.cos(a)*d,.05,POND.z+Math.sin(a)*d);scene.add(lp)}
/* water lilies: two rings of pointed petals round a yellow heart */
{const petal=new T.SphereGeometry(1,8,6).scale(.04,.022,.11).translate(0,0,.1),ring=(n,tilt,turn)=>merge(Array.from({length:n},(_,i)=>petal.clone().rotateX(-tilt).rotateY(i/n*Math.PI*2+turn))),outer=ring(9,.4,0),inner=ring(7,.95,.3),pink=L(0xf4b8d0),pale=L(0xfdeef4),heart=L(0xf6cc3c);
[[1,.4],[-1.4,.9]].forEach(([dx,dz])=>{const r=su(new T.Group());r.add(M(outer,pink),M(inner,pale),M(Sph(.045,8,6),heart));r.position.set(POND.x+dx,.085,POND.z+dz);r.scale.setScalar(1.15);scene.add(r)})}}
/* hill */
const hillG=new T.SphereGeometry(HILL.r,48,14,0,Math.PI*2,0,Math.PI/2);hillG.scale(1,.45,1);{const u=hillG.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*2,u.getY(i)*2)}const hill=M(hillG,topM);hill.position.set(HILL.x,0,HILL.z);hill.receiveShadow=true;hill.castShadow=true;scene.add(hill);
/* tall rock */
const rockM=L(0xffffff,{map:rockT}),capM=L(0x7fa556);
{const g=new T.CylinderGeometry(ROCK.r,ROCK.r+.4,ROCK.top,10,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i));const f=1+.08*Math.sin(a*3+p.getY(i)*4);p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f)}g.computeVertexNormals();
const r=M(g,rockM);r.position.set(ROCK.x,ROCK.top/2,ROCK.z);r.rotation.y=.3;shad(r,true);scene.add(r);ao(scene,ROCK.x,ROCK.z,ROCK.r*1.6,ROCK.r*1.6,.5);const cp=M(new T.CircleGeometry(ROCK.r-.02,20),capM);cp.rotation.x=-Math.PI/2;cp.position.set(ROCK.x,ROCK.top+.01,ROCK.z);cp.receiveShadow=true;scene.add(cp)}

const cols=[];
/* The one way to set something down without it cutting into what is already there: the nearest spot to (x,z)
   with r to spare around every solid thing (and anything else passed in). Draws no lots, so the rest of the
   island is laid out as before. */
function roomAt(x,z,r,others=cols){for(let n=0;n<300;n++){const a=n*2.4,d=.2*Math.sqrt(n),px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d;if(!others.some(o=>Math.hypot(o.x-px,o.z-pz)<o.r+r))return{x:px,z:pz}}return{x,z}}
const trunkG=new T.CylinderGeometry(.22,.34,1.7,10);trunkG.translate(0,.85,0);
const trunkM=L(0xffffff,{map:barkT}),leafM=[0x6f9a4c,0x7ea957,0x8fb35f].map(c=>L(c,{vertexColors:true})),cedM=L(0x5c8a55,{vertexColors:true}),snowM=L(0xfbf8f2),boughSnowM=L(0xfbf8f2,{vertexColors:true});
/* Foliage carries its own shading in vertex colours (dark where one layer tucks under another), so it reads even without sun. */
const geo=(pos,col)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return g};
/* One skirt of fir boughs: drooping tips and deep notches. `snow` gives the patch of snow lying on it instead. */
function bough(r,h,y,turn,snow){const pos=[],col=[],n=18,apex=[0,y+h,0,.42];
const at=(i,f,dy,k)=>{const a=i/n*Math.PI*2+turn;return[Math.cos(a)*r*f,y+dy*h,Math.sin(a)*r*f,k]};
const tri=(...v)=>v.forEach(p=>{pos.push(p[0],p[1]+(snow?.045:0),p[2]);col.push(p[3],p[3],snow?Math.min(1,p[3]*1.06):p[3])});
const ring=i=>{const tip=!(i&1),long=(i%4)?.9:1,mid=at(i,tip?.56:.4,tip?.46:.36,tip?.9:.62),out=at(i,tip?long:.66,tip?-.1:.14,tip?1.3:.7);
if(!snow)return[mid,out];const k=tip?.45:0,m=[mid[0],mid[1],mid[2],.96];return[m,[...[0,1,2].map(j=>lerp(mid[j],out[j],k)),1]]};
const top=snow?[0,y+h,0,.72]:apex,under=[0,y+h*.32,0,.3];
for(let i=0;i<n;i++){const[m0,o0]=ring(i),[m1,o1]=ring((i+1)%n);
tri(top,m1,m0);tri(m0,m1,o1);tri(m0,o1,o0);if(!snow)tri(under,[o0[0],o0[1],o0[2],.42],[o1[0],o1[1],o1[2],.42])}
return geo(pos,col)}
recolours(...leafM,cedM);
const fir=(tiers,snow)=>merge(tiers.map(([r,h,y],i)=>bough(r,h,y,i*.9,snow)));
const CEDAR=[[1.62,1.3,.95],[1.36,1.25,1.6],[1.1,1.15,2.25],[.82,1.05,2.9],[.54,1,3.5]],cedG=fir(CEDAR),capG=fir(CEDAR,true);
/* A leafy crown from overlapping clumps [x,y,z,radius]: shaded underneath and where clumps meet. */
function crown(clumps){return merge(clumps.map(([x,y,z,r],n)=>{const g=lumpy(r,2),p=g.attributes.position,pos=[],col=[];
for(let i=0;i<p.count;i++){const vx=p.getX(i),vy=p.getY(i),vz=p.getZ(i),len=Math.hypot(vx,vy,vz)||1,
f=1+.13*Math.sin(vx*8/r+n)*Math.sin(vy*7/r+2)*Math.sin(vz*9/r+n*2),w=[x+vx*f,y+vy*f,z+vz*f];
let k=.5+.72*clamp((vy/len+.75)/1.6,0,1);
clumps.forEach(([ox,oy,oz,or],m)=>{if(m!==n){const d=Math.hypot(w[0]-ox,w[1]-oy,w[2]-oz)/or;k*=lerp(.62,1,clamp((d-.95)/.4,0,1))}});
k*=1+.09*Math.sin(w[0]*5.3+w[1]*4.1)*Math.sin(w[2]*4.7+n);pos.push(...w);col.push(k,k,k*.96)}
const out=geo(pos,col);g.dispose();return out}))}
const bushG=crown([[0,0,0,.72],[.5,-.08,.18,.46],[-.46,-.1,.22,.48],[0,-.06,-.52,.46],[.08,.36,.04,.46]]);
const leafy=o=>{o.receiveShadow=true;return o};
const TREES=[];
function tree(x,z,s){const g=new T.Group();g.add(leafy(M(trunkG,trunkM)));
const fir_=rnd()<.4;if(fir_){g.add(leafy(M(cedG,cedM)));g.add(leafy(wi(M(capG,boughSnowM))))}
else{const mat=leafM[rnd()*3|0],clumps=[[0,2.55,0,1.32]];for(let k=0;k<2;k++){rnd();const t=rnd()*6,y=2.15+rnd()*.8;clumps.push([Math.cos(t)*1.05,y,Math.sin(t)*1.05,.85])}
const t=Math.atan2(clumps[1][2]+clumps[2][2],clumps[1][0]+clumps[2][0])+Math.PI;
clumps.push([Math.cos(t)*.95,2.3,Math.sin(t)*.95,.82],[Math.cos(t+2)*.5,3.35,Math.sin(t+2)*.5,.82],[Math.cos(t-1.6)*.6,3.1,Math.sin(t-1.6)*.6,.75]);
g.add(leafy(M(crown(clumps),mat)))}
g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=rnd()*6;shad(g);ao(g,0,0,1.55,1.55,.5);occ(g,x,z,1.7*s);scene.add(g);g.children.forEach(m=>{if([trunkG,cedG,capG].includes(m.geometry))batch(m)});cols.push({x,z,r:.75*s});TREES.push({x,z,g,s,fir:fir_})}
/* what the woods must keep clear of */
const KEEP=[[29,-19,7],[39,25,8],[13,23,11],[-25,17,11],[-23,-3,12],[18,-1,9],[7,-28,8],[-11,-30,10],[-32,35,7],[13,18,3],[10,-20,3],[-28,9,3],[33,22,3],[28,25,11]];
const nearSeg=(x,z,ax,az,bx,bz)=>{const dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(x-ax-dx*t,z-az-dz*t)};
const woodOK=(x,z)=>!KEEP.some(([a,b,r])=>Math.hypot(x-a,z-b)<r)&&streamDist(x,z)>3.5&&nearSeg(x,z,-12,-19,-31,11)>5&&!TREES.some(t=>Math.hypot(t.x-x,t.z-z)<3.4);
/* a broken ring round the coast, open towards the cove */
for(let i=0;i<52;i++){const d=i/52*360+rnd()*5;if(d>100&&d<150)continue;const p=shoreAt(d,-2.2-rnd()*2);if(woodOK(p.x,p.z))tree(p.x,p.z,.85+rnd()*.4)}
/* Oak Wood */
for(let k=0,n=0;k<600&&n<44;k++){const x=3+(rnd()*2-1)*15,z=-27+(rnd()*2-1)*14;if(shoreD(x,z)<-2.5&&woodOK(x,z)){tree(x,z,.85+rnd()*.45);n++}}
/* a screen of trees round the secret garden, open on its right and framing its arch */
[[-20.4,-27.2],[-19.2,-22.6],[-20,-33],[-19.4,-37],[-23.6,-30.2],[-23.2,-23.6],[-16,-38.6],[-12,-38.8],[-8,-38.6],[-3.6,-37],[-3.4,-33],[-3.2,-29],[-3.6,-25],[-7,-22.2]].forEach(([x,z])=>tree(x,z,.95+rnd()*.3));
/* the last four have foxgloves and bluebells at their feet, and the first of them the owl */
tree(0,-20,1);tree(14,-19,1.1);tree(17,-32,.9);tree(-2,-37,1);
[[cot(3.2,-2.4).x,cot(3.2,-2.4).z,.8],[cot(-8.2,.4).x,cot(-8.2,.4).z,.7],[-37,-8,1],[12,31,.9],[-2,33,.8],[34,-10,.9]].forEach(([x,z,s])=>{const b=M(bushG,leafM[rnd()*3|0]);b.position.set(x,.45*s,z);b.scale.set(s,s*.8,s);shad(b,true);occ(b,x,z,.9*s);scene.add(b);batch(b);ao(scene,x,z,1.05*s,1.05*s,.45);cols.push({x,z,r:.65*s})});
topM.onBeforeCompile=shoreM.onBeforeCompile=cloudy;
/* swaying grass, which bends out of the way of whoever walks through it: uHero is where they are, and how much */
const grassM=L(0xffffff,{vertexColors:true}),heroU={value:new T.Vector3()};
grassM.onBeforeCompile=s=>{cloudy(s);s.uniforms.uT=windU;s.uniforms.uHero=heroU;s.vertexShader='uniform float uT;uniform vec3 uHero;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat hh=max(0.,position.y);transformed.x+=sin(uT*1.8+position.x*.6+position.z*.4)*hh*.4;transformed.z+=cos(uT*1.4+position.x*.3)*hh*.25;vec2 dp=position.xz-uHero.xy;float dl=length(dp),pk=(1.-smoothstep(.35,1.3,dl))*uHero.z;transformed.xz+=dp/max(dl,.05)*hh*pk*1.5;transformed.y*=1.-pk*.45;')};
{const tg=new T.ConeGeometry(.06,.4,4).translate(0,.2,0),cells=new Map(),GC=[0x7fa556,0x8fb35f,0x6f9a4c,0x9cbd5f];for(let i=0;i<4200;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*51,x=Math.cos(a)*r,z=Math.sin(a)*r;if(shoreD(x,z)>-1.4||Math.hypot(x-COT.x,z-COT.z)<3.9)continue;if(Math.hypot(x-POND.x,z-POND.z)<POND.r+.5||Math.hypot(x-HILL.x,z-HILL.z)<HILL.r||Math.hypot(x-GARDEN.x,z-GARDEN.z)<2.6||Math.hypot(x-BASE.x,z-BASE.z)<2||Math.hypot(x-STALL.x,z-STALL.z)<1.8||Math.hypot(x-MP.x,z-MP.z)<1.2||streamDist(x,z)<1.8)continue;const c=GC[rnd()*4|0],h=.7+rnd()*.7,key=Math.floor(x/16)+','+Math.floor(z/16),arr=cells.get(key)||[];cells.set(key,arr);for(let j=0;j<3;j++){const gg=tint(tg.clone().scale(1,h,1).rotateZ((j-1)*.35).rotateY(rnd()*3).translate(x+(j-1)*.06,0,z),c),pp=gg.attributes.position,cc=gg.attributes.color;for(let v=0;v<pp.count;v++){const k=.72+.28*Math.min(1,pp.getY(v)/.4);cc.setXYZ(v,cc.getX(v)*k,cc.getY(v)*k,cc.getZ(v)*k)}arr.push(gg)}}
cells.forEach(arr=>{const gm=su(M(merge(arr),grassM));gm.receiveShadow=true;scene.add(gm)})}
/* worn stepping dots from home out to the places, faint so the flowers stay the brightest thing (none lead to the garden) */
{const dots=[],dg=new T.CircleGeometry(.24,9).rotateX(-Math.PI/2);
[[[-21,0],[-22,8],[-25,13]],[[-19,2],[-8,9],[2,17],[10,21]],[[-19,0],[-6,-4],[4,-8],[9,-12],[8,-21],[4,-26]],[[9,-12],[17,-13],[22,-15]],[[10,21],[20,22],[29,23],[36,25]]].forEach(way=>{const c=new T.CatmullRomCurve3(way.map(([x,z])=>new T.Vector3(x,0,z))),n=Math.floor(c.getLength()/1.1);
for(let i=0;i<=n;i++){const p=c.getPointAt(i/n),x=p.x+(rnd()-.5)*.3,z=p.z+(rnd()-.5)*.3;if(streamDist(x,z)<1.9||Math.hypot(x-HILL.x,z-HILL.z)<HILL.r+.3)continue;const k=.7+rnd()*.5;dots.push(dg.clone().scale(k,1,k*.8).rotateY(rnd()*6).translate(x,.025,z))}});
const m=su(M(merge(dots),L(0xc3b97c,{transparent:true,opacity:.7,depthWrite:false})));m.receiveShadow=true;scene.add(m)}
/* cottage: timber-framed Tudor under thatch, with Gus's 1960s brick extension on the left.
   Built from as few meshes as possible: every plain part is painted into one. */
const thatchT=ctex(128,128,g=>{g.fillStyle='#d8b260';g.fillRect(0,0,128,128);const h=n=>{const v=Math.sin(n*12.9898)*43758.5453;return v-Math.floor(v)};
for(let i=0;i<700;i++){const x=h(i)*128,y=h(i+.3)*128;g.strokeStyle=['#a87e34','#f4da92','#c0953f'][i%3];g.lineWidth=2.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+h(i+.6)*3-1.5,y+9+h(i+.7)*9);g.stroke()}},2.5,2);
const brickT=ctex(64,64,g=>{g.fillStyle='#e3cdb4';g.fillRect(0,0,64,64);for(let r=0;r<8;r++)for(let c=-1;c<4;c++){g.fillStyle=['#b4553c','#a94c36','#bd6045'][(r*5+c+7)%3];g.fillRect(c*16+(r%2)*8+1,r*8+1,14,6)}});
const tileT=ctex(64,64,g=>{g.fillStyle='#8c4a3c';g.fillRect(0,0,64,64);for(let r=0;r<4;r++)for(let c=-1;c<5;c++){const x=c*16+(r%2)*8;g.fillStyle=['#a45a46','#97503f','#ae6650'][(r*3+c+9)%3];g.fillRect(x+1,r*16,14,13);g.fillStyle='#5e2e26';g.fillRect(x+1,r*16+13,14,3)}});
const leadT=ctex(64,64,g=>{g.fillStyle='#ffedbe';g.fillRect(0,0,64,64);g.strokeStyle='#4a3a30';g.lineWidth=2.5;for(let i=-64;i<=128;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i+64,64);g.moveTo(i,0);g.lineTo(i-64,64);g.stroke()}g.lineWidth=7;g.strokeRect(0,0,64,64);g.fillStyle='#4a3a30';g.fillRect(30,0,4,64)});
const roofM=L(0xffffff,{map:thatchT,vertexColors:true,side:T.DoubleSide}),winM=L(0xffffff,{map:leadT,emissiveMap:leadT,emissive:0x000000}),win60M=L(0xa9cfdc,{emissive:0x000000}),cotMs=[];recolours(roofM,winM,win60M);
{const h=new T.Group(),partM=L(0xffffff,{vertexColors:true}),brickM=L(0xffffff,{map:brickT}),tileM=L(0xffffff,{map:tileT}),roofSnowM=L(0xfbf8f2,{side:T.DoubleSide});cotMs.push(partM,brickM,tileM,roofM,roofSnowM,winM,win60M);
const PLASTER=0xfbf3e2,BEAM=0x2e2420,WHITE=0xfff9ee,parts=[],glass=[],glass60=[];
/* join geometries into one, keeping uv and colour where they have them */
const join=gs=>{const out=new T.BufferGeometry(),flat=gs.map(g=>g.index?g.toNonIndexed():g);for(const k of['position','normal','uv','color']){if(!flat.every(g=>g.attributes[k]))continue;const a=[];flat.forEach(g=>{const v=g.attributes[k].array;for(let i=0;i<v.length;i++)a.push(v[i])});out.setAttribute(k,new T.Float32BufferAttribute(a,k==='uv'?2:3))}return out};
const box=(c,w,h_,d,x,y,z,rz=0)=>parts.push(tint(new T.BoxGeometry(w,h_,d).rotateZ(rz).translate(x,y,z),c));
/* a beam from a to b on a wall: `s` is the face it is on (front 0, back 2, sides 1 and 3) and u runs along it */
const beam=(s,ax,ay,bx,by,t=.13)=>{const len=Math.hypot(bx-ax,by-ay),g=new T.BoxGeometry(len+t*.6,t,.08).rotateZ(Math.atan2(by-ay,bx-ax)).translate((ax+bx)/2,(ay+by)/2,(s%2?2.2:1.8)+.01+(by===ay?.006:0));parts.push(tint(g.rotateY(s*Math.PI/2),BEAM))};
box(PLASTER,4.4,3,3.6,0,1.5,0);
for(const s of[0,2]){for(const y of[.09,2,2.9])beam(s,-2.14,y,2.14,y,.16);
for(const x of[-2.13,-.66,.66,2.13])beam(s,x,.09,x,2.9,.16);
for(const x of[-1.4,0,1.4])beam(s,x,2,x,2.9);
for(const m of[-1,1]){beam(s,m*2.13,2,m*1.4,2.9);beam(s,m*.66,2,m*1.4,2.9);beam(s,m*.66,2.9,0,2);beam(s,m*2.13,.75,m*1.55,.09);beam(s,m*.66,.75,m*1.25,.09)}
beam(s,-2.13,.75,-.66,.75);beam(s,.66,.75,2.13,.75)}
/* gable ends */
for(const s of[1,3]){for(const y of[.09,2,2.9])beam(s,-1.74,y,1.74,y,.16);for(const z of[-1.73,0,1.73])beam(s,z,.09,z,2.9,.16);
for(const m of[-1,1]){beam(s,m*1.73,.9,m*.9,2);beam(s,m*.8,2,m*.8,3.9);beam(s,0,2.9,m*.8,3.7)}beam(s,0,2.9,0,4.5);beam(s,-.95,3.65,.95,3.65)}
{const sh=new T.Shape([new T.Vector2(-1.8,3),new T.Vector2(1.8,3),new T.Vector2(0,4.75)]),g=new T.ShapeGeometry(sh);for(const s of[1,3]){const c=g.clone().translate(0,0,2.2).rotateY(s*Math.PI/2);c.deleteAttribute('uv');parts.push(tint(c,PLASTER))}}
/* oak door under a little frame, leaded windows with boxes of flowers */
box(0x8a5a36,1.04,1.72,.1,0,.86,1.83);for(const x of[-.26,0,.26])box(0x6a4228,.035,1.66,.02,x,.86,1.89);for(const y of[.45,1.35])box(BEAM,1,.07,.02,0,y,1.892);
box(0xe8c060,.11,.11,.09,.36,.85,1.92);box(BEAM,1.3,.16,.22,0,1.8,1.86);
for(const sx of[-1.4,1.4])for(const s of[1,-1]){glass.push(new T.PlaneGeometry(.92,.86).rotateY(s<0?Math.PI:0).translate(sx,1.35,1.88*s));
for(const[w,d,x,y]of[[1.08,.1,0,1.82],[1.08,.16,0,.89],[.08,.1,-.5,1.35],[.08,.1,.5,1.35]])box(BEAM,w,.08+(x?.86:0),d,sx+x,y,1.85*s);
if(s>0){const bx=su(M(new T.BoxGeometry(1.06,.22,.26),partM));tint(bx.geometry,0x6a4228);bx.position.set(sx,.7,1.99);h.add(bx);
const bl=[];for(let k=0;k<5;k++)bl.push(tint(Sph(.09,8,6).translate(sx-.4+k*.2,.86+(k%2)*.04,2.01),[0xe0604c,0xf2c94c,0xeea0b8,0x8a6ac8,0xfff6e6][k]));h.add(su(M(join(bl),partM)))}}
const wr=wi(M(new T.TorusGeometry(.3,.085,8,16),L(0x4f8a62)));wr.position.set(0,1.3,1.93);h.add(wr);
/* thatch: a deep rounded roof with a patterned ridge, drawn as a side view and stretched along the house */
const slab=(pts,len,d=0)=>{const s=new T.Shape();s.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)s.quadraticCurveTo(...pts[i]);const g=new T.ExtrudeGeometry(s,{depth:len,bevelEnabled:true,bevelThickness:.12,bevelSize:.1,bevelSegments:2,curveSegments:8});return g.translate(0,d,-len/2).rotateY(Math.PI/2)};
const shade=(g,k)=>tint(g,new T.Color(k,k,k));
const thatch=[shade(slab([[-2.12,2.86],[-2.3,3,-2.1,3.24],[-1.2,3.9,-.55,4.78],[0,5.22,.55,4.78],[1.2,3.9,2.1,3.24],[2.3,3,2.12,2.86],[1.2,3.55,0,4.55],[-1.2,3.55,-2.12,2.86]],4.8),1),
 shade(slab([[-.85,4.42],[-.5,5,0,5.16],[.5,5,.85,4.42],[0,4.9,-.85,4.42]],5.02,.06),.74)];
for(let i=0;i<11;i++)for(const s of[1,-1]){const g=new T.ConeGeometry(.23,.34,4,1,true).rotateX(s>0?2.45:-2.45).scale(1,1,.3).translate(-2.3+i*.46,4.34,.95*s);thatch.push(shade(g,.74))}
h.add(M(join(thatch),roofM));
h.add(wi(M(slab([[-1.75,3.72],[-.9,4.3,-.55,4.86],[0,5.3,.55,4.86],[.9,4.3,1.75,3.72],[.5,4.6,0,4.9],[-.5,4.6,-1.75,3.72]],4.9,.17),roofSnowM)));
/* brick chimney with two pots */
const chim=new T.BoxGeometry(.62,1.9,.62);{const uv=chim.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*.7,uv.getY(i)*2)}
const bricks=[chim.translate(1.2,4.75,-.4)];box(0x8a4432,.76,.14,.76,1.2,5.74,-.4);for(const x of[1.06,1.34])parts.push(tint(new T.CylinderGeometry(.09,.11,.3,8).translate(x,5.95,-.4),0xc86c48));
/* the 1960s extension: brick, pitched tiled roof, wide white windows */
const wall=(w,h_,d,x,y,z)=>{const g=new T.BoxGeometry(w,h_,d),uv=g.attributes.uv,dim=[[d,h_],[d,h_],[w,d],[w,d],[w,h_],[w,h_]];for(let i=0;i<uv.count;i++){const[a,b]=dim[i>>2];uv.setXY(i,uv.getX(i)*a/1.1,uv.getY(i)*b/1.1)}bricks.push(g.translate(x,y,z))};
wall(2.05,2.2,2.7,-3.2,1.1,-.45);h.add(M(join(bricks),brickM));
/* a tiled roof, pitched front and back, running into the old house */
{const ry=3.08,ey=2.14,half=1.62,len=Math.hypot(ry-ey,half),tilt=Math.atan2(ry-ey,half),tiles=[],snows=[];
for(const s of[1,-1]){const sl=(w,t,l,lift)=>new T.BoxGeometry(w,t,l).rotateX(s*tilt).translate(-3.29,(ry+ey)/2+lift,-.45+s*half/2);
const g=sl(2.28,.11,len,0),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2.6,uv.getY(i)*2.4);tiles.push(g);snows.push(sl(2.2,.06,len*.72,.1).translate(0,.14*(ry-ey),-s*.14*half));
box(WHITE,2.28,.12,.08,-3.29,ey-.04,-.45+s*(half-.02))}
box(0x7a3a30,2.32,.13,.2,-3.29,ry+.06,-.45);
h.add(M(join(tiles),tileM),wi(M(join(snows),roofSnowM)));
/* brick triangle under the end of the roof */
const end=new T.ShapeGeometry(new T.Shape([new T.Vector2(-1.35,2.2),new T.Vector2(1.35,2.2),new T.Vector2(0,2.98)])),uv=end.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/1.1,uv.getY(i)/1.1);
h.add(M(end.rotateY(-Math.PI/2).translate(-4.22,0,-.45),brickM))}
/* front window; the berry bush under it is grown in autumn.js */
glass60.push(new T.PlaneGeometry(1.5,.94).translate(-3.22,1.45,.93));box(WHITE,1.66,.09,.14,-3.22,1.96,.93);box(WHITE,1.66,.11,.2,-3.22,.94,.95);box(WHITE,1.5,.06,.06,-3.22,1.66,.95);
for(const x of[-4.01,-3.47,-2.43])box(WHITE,.08,1,.1,x,1.45,.95);
/* side window */
glass60.push(new T.PlaneGeometry(1.3,.7).rotateY(-Math.PI/2).translate(-4.24,1.55,-.5));
for(const[h2,d,y,z]of[[.08,1.46,1.94,-.5],[.1,1.46,1.16,-.5],[.82,.08,1.55,-1.19],[.82,.08,1.55,.19],[.82,.06,1.55,-.5]])box(WHITE,.1,h2,d,-4.25,y,z);
h.add(M(join(parts),partM),M(join(glass),winM),M(join(glass60),win60M));
h.position.set(COT.x,0,COT.z);h.rotation.y=CYAW;shad(h,true);ao(h,0,0,3.3,2.7,.45);ao(h,-3.2,-.45,1.7,2,.4);scene.add(h);[[0,0,2.6],[-1.4,0,2.1],[1.4,0,2.1],[-3.2,-.45,1.3]].forEach(([x,z,r])=>{const p=cot(x,z);cols.push({x:p.x,z:p.z,r})})}
const stG2=new T.CylinderGeometry(.45,.5,.12,12),stM2=L(0xcbbfa8);[[.1,2.6],[-.2,3.8],[.15,5]].forEach(([x,z])=>{const st=M(stG2,stM2),q=cot(x,z);st.position.set(q.x,.03,q.z);st.rotation.y=x*9;st.receiveShadow=true;scene.add(st)});
const bulbs=[];{const bG=Sph(.09,8,6),BC=[0xff6b5a,0xffd36a,0x7fd38a,0x8ab8ff];let k=0;
for(const [ax,az,bx,bz,by=2.9] of[[-2.65,2.24,2.65,2.24],[2.65,2.24,2.65,-2.24],[-4.4,1.2,-2.6,1.2,2.16]])for(let i=0;i<=8;i++){const t=i/8,m=wi(M(bG,B(BC[k%4])));m.userData.c=BC[k%4];k++;batch(m,{tint:1});{const q=cot(lerp(ax,bx,t),lerp(az,bz,t));m.position.set(q.x,by-Math.sin(t*Math.PI)*.18,q.z)}scene.add(m);bulbs.push(m)}}
const smokeT=ctex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,.9)');r.addColorStop(.6,'rgba(240,240,240,.5)');r.addColorStop(1,'rgba(240,240,240,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
const puffs=[];for(let i=0;i<8;i++){const m=new T.Sprite(new T.SpriteMaterial({map:smokeT,transparent:true,opacity:0,depthWrite:false}));scene.add(m);puffs.push({m,t:i/8*4,i})}
const pebM=L(0xffffff,{map:rockT});[[-36,8,.9],[34,8,.7],[6,-41,.6]].forEach(([x,z,s])=>{const r=M(new T.DodecahedronGeometry(1,1),pebM);r.position.set(x,s*.4,z);r.scale.set(s,s*.8,s);r.rotation.set(rnd(),rnd()*6,rnd());shad(r);scene.add(r);ao(scene,x,z,s*1.5,s*1.5,.45);cols.push({x,z,r:s*.9})});
/* fairy ring + loose mushrooms */
{const cG=new T.SphereGeometry(.3,14,8,0,Math.PI*2,0,Math.PI/2),sG=new T.CylinderGeometry(.1,.13,.3,10).translate(0,.15,0);
const mush=(x,z,s)=>{const g=new T.Group();g.add(M(sG,L(0xfff3dc)));const c=M(cG,L(0xd46c5c));c.position.y=.28;g.add(c);for(let i=0;i<4;i++){const d=M(Sph(.05,6,4),B(0xffffff));d.position.set(Math.cos(i*1.6)*.18,.46,Math.sin(i*1.6)*.18);g.add(d)}g.position.set(x,0,z);g.scale.setScalar(s);shad(g);ao(g,0,0,.42,.42,.4);ring.add(g)};
const ring=su(new T.Group());scene.add(ring);
for(let i=0;i<10;i++){const a=i/10*Math.PI*2;mush(RING.x+Math.cos(a)*RING.r,RING.z+Math.sin(a)*RING.r,.8+rnd()*.4)}
[[-6,-20],[20,-25],[12,-35]].forEach(([x,z])=>mush(x,z,1));weld(ring)}
/* picnic blanket / sled */
{const bl=su(M(new T.PlaneGeometry(2.8,2.2),L(0xffffff,{map:checkT})));bl.rotation.x=-Math.PI/2;bl.rotation.z=.2+CYAW;bl.position.set(BASE.x,.04,BASE.z);bl.receiveShadow=true;scene.add(bl);
const bk=su(M(new T.CylinderGeometry(.3,.24,.32,12),L(0xb88f5e)));{const q=rvA(BASE.x,BASE.z,.9,-.5);bk.position.set(q.x,.18,q.z)}shad(bk);scene.add(bk);
const jug=su(M(new T.CylinderGeometry(.13,.15,.38,12),Ph(0xf6d870,{transparent:true,opacity:.8,shininess:90})));{const q=rvA(BASE.x,BASE.z,.55,-.75);jug.position.set(q.x,.2,q.z)}scene.add(jug);
const sl=wi(new T.Group()),slM=L(0xc4523f),rnM=L(0x8b6b4c);/* a wooden toboggan: slats on two runners that curl up at the front, and a rope to pull it */
const tube=(pts,r)=>M(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),24,r,7),rnM);
for(const sx of[-.4,.4]){sl.add(tube([[sx,.06,-.95],[sx,.05,0],[sx,.06,.75],[sx,.16,1.08],[sx,.38,1.14],[sx,.44,.98]],.045));
 for(const sz of[-.65,0,.6]){const p=M(new T.CylinderGeometry(.04,.04,.24,7),rnM);p.position.set(sx,.18,sz);sl.add(p)}}
for(let i=0;i<4;i++){const sm=M(new T.BoxGeometry(.21,.07,1.7),slM);sm.position.set((i-1.5)*.25,.33,-.08);sl.add(sm)}
for(const sz of[-.65,.6]){const c=M(new T.BoxGeometry(1,.06,.12),rnM);c.position.set(0,.285,sz);sl.add(c)}
sl.add(tube([[-.4,.4,1.06],[-.25,.3,1.35],[0,.07,1.55],[.25,.3,1.35],[.4,.4,1.06]],.018));
{const q=rvA(BASE.x,BASE.z,1.3,-.9);sl.position.set(q.x,0,q.z)}sl.rotation.y=.5+CYAW;shad(sl);scene.add(sl);cols.push({x:BASE.x,z:BASE.z,r:1.3,pass:1});weld(sl)}
/* Christmas tree, presents, snowmen */
/* [material, its glow by day, how much more by night]: a little light of her own, so she shows after dark */
const dancerGlow=[],lit=(m,day,more)=>{recolours(m);dancerGlow.push([m,day,more]);return m};
/* the ballerina on top of it, all in white, up on one toe with her arms rounded over her head. She is
   modelled from the tip of that toe, facing +z */
function ballerina(){const g=new T.Group(),{ball,limb}=clay,V=a=>new T.Vector3(...a);
const skin=0xffe4d8,white=0xffffff,tights=0xf6f4fa,hair=0x74462a,C={skin:new T.Color(skin),white:new T.Color(white),hair:new T.Color(hair)};
/* a smooth limb along a curve, its thickness read off [r at start, ..., r at end] */
const curve=(pts,rs,col,n=14)=>{const c=new T.CatmullRomCurve3(pts.map(V)),r=t=>{const a=t*(rs.length-1),i=Math.min(rs.length-2,a|0);return lerp(rs[i],rs[i+1],a-i)};
 return Array.from({length:n},(_,i)=>limb(c.getPoint(i/n).toArray(),c.getPoint((i+1)/n).toArray(),r(i/n),r((i+1)/n),col,{k:.008}))};
const lm=glow=>lit(L(0xffffff,{vertexColors:true,emissive:glow}),1,2),
 add=(parts,cell,paint,glow=0x2c2830)=>g.add(M(clay.mesh(parts,{cell,paint}),lm(glow)));
add([/* the leg she stands on: thigh, knee, calf, ankle and a pointed foot */
...curve([[0,.012,.012],[0,.075,.004],[0,.19,-.008],[0,.32,.004],[.008,.45,0],[.026,.6,0]],[.012,.022,.042,.031,.046,.056],tights,20),
/* the other foot drawn up to her knee, toe pointed */
...curve([[.045,.6,0],[.13,.49,.012],[.215,.395,.025]],[.054,.043,.031],tights),...curve([[.215,.395,.025],[.13,.355,.032],[.072,.33,.034]],[.031,.037,.021],tights),
...curve([[.072,.33,.034],[.042,.305,.04],[.022,.275,.042]],[.021,.018,.01],tights,6),
ball([0,.615,0],[.078,.06,.062],white,{k:.04}),ball([0,.7,0],[.047,.085,.042],white,{k:.05}),ball([0,.785,.004],[.074,.07,.052],white,{k:.05}),
limb([-.07,.825,0],[.07,.825,0],.028,.028,white,{k:.035}),limb([0,.83,0],[0,.975,.004],.027,.025,skin,{k:.022}),
/* arms in one long curve each, a little space between her hands */
...[-1,1].flatMap(s=>[...curve([[s*.078,.832,0],[s*.175,.885,.006],[s*.215,.995,.018],[s*.196,1.13,.028],[s*.125,1.228,.036],[s*.052,1.262,.042]],[.029,.023,.021,.018,.017,.013],skin,22),
 ball([s*.038,1.263,.043],[.024,.013,.015],skin,{k:.012})])],.0095,
/* a sweetheart neckline, thin straps, then the white of bodice, tights and slippers */
(c,x,y,z)=>{const ax=Math.abs(x),neck=.822+(z>0?.018*Math.sin(Math.min(1,ax/.062)*Math.PI):0);
 if(y>.56&&ax<.1)c.copy(C.white);if(y>.74)c.lerp(C.skin,ax>=.1?1:clay.ss(neck-.005,neck+.005,y))});
/* her head, hair drawn back from a soft middle parting into a bun */
const HY=1.062;
add([ball([0,HY,.004],[.098,.108,.098],skin,{k:.02}),ball([0,HY-.042,.028],[.062,.06,.062],skin,{k:.04}),ball([0,HY+.022,-.022],[.108,.104,.102],hair,{k:.012}),
 ball([0,HY+.092,-.074],.052,hair,{k:.012})],.0075,
(c,x,y,z)=>{const dy=y-HY,ax=Math.abs(x),edge=Math.min(.066-x*x*9-ax*.12-dy,z+.012-Math.max(0,dy)*.25,.093-ax);
 c.copy(C.hair).lerp(C.skin,clay.ss(-.004,.004,edge))},0x261c1e);/* a touch warmer, so her hair stays brown at night */
/* ears, and a white ribbon round her bun */
for(const s of[-1,1]){const ear=M(Sph(.018,10,8),L(skin,{emissive:0x2c2830}));ear.scale.set(.6,1.1,.85);ear.position.set(s*.099,HY-.012,.002);g.add(ear)}
{const band=M(new T.TorusGeometry(.043,.009,6,18),L(white,{emissive:0x383844}));band.position.set(0,HY+.078,-.062);band.rotation.x=Math.PI/2-.68;g.add(band)}
/* three gathered layers of tulle, each a little shorter than the one under it */
const frill=(r,y,drop,col,turn)=>{const n=72,pos=[],idx=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2+turn,q=i%6,w=[1,.985,.95,.91,.95,.985][q],s=Math.sin(a),c=Math.cos(a),lift=q<3?.007:-.007;
  pos.push(s*.048,y,c*.048, s*r*.62,y-drop*.25+lift*.5,c*r*.62, s*r*w,y-drop+lift,c*r*w)}
 for(let i=0;i<n;i++){const a=i*3,b=(i+1)%n*3;for(const k of[0,1])idx.push(a+k,a+k+1,b+k+1,a+k,b+k+1,b+k)}
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
 return M(geo,lit(L(col,{side:T.DoubleSide,emissive:col,emissiveIntensity:.14}),.14,.16))};
g.add(frill(.3,.665,.085,0xdfe4f4,0),frill(.275,.682,.07,0xeef0fa,.09),frill(.235,.7,.055,white,.04));
/* satin ribbons crossed at her ankle */
for(const t of[.45,-.45]){const r=M(new T.TorusGeometry(.0235,.0045,5,16),L(0xc9d0ee,{emissive:0x303040}));r.position.set(0,.092,.001);r.rotation.set(Math.PI/2,t,0);g.add(r)}
for(const s of[-1,1]){const e=M(Sph(.012,10,8),B(0x3b2c2a));e.scale.set(1,1.25,.6);e.position.set(s*.033,HY-.002,.101);g.add(e);
 const brow=M(new T.TorusGeometry(.017,.0028,5,10,Math.PI*.7),B(0x6a4028));brow.rotation.z=Math.PI*.15;brow.position.set(s*.034,HY+.012,.1);g.add(brow);
 const k=M(Sph(.015,8,6),L(0xffc4bc,{emissive:0x3a2020}));k.scale.z=.3;k.position.set(s*.054,HY-.033,.087);g.add(k)}
const lip=M(Sph(.01,8,6),L(0xd9707c,{emissive:0x30181c}));lip.scale.set(1.35,.6,.5);lip.position.set(0,HY-.052,.092);g.add(lip);
shad(g);weld(g);return g}
let dancer;
{const xt=wi(new T.Group()),xm=L(0x3f7656,{vertexColors:true}),XF=[0,1,2,3].map(i=>[2-i*.4,1.6,.95+i*.95]);xt.add(M(trunkG,trunkM));
xt.add(leafy(M(fir(XF),xm)),leafy(M(fir(XF,true),boughSnowM)));
for(let i=0;i<4;i++){for(let j=0;j<6;j++){const a=j/6*Math.PI*2+i,rr=(1.9-i*.4)*.76,col=[0xd8564f,0xf2c75a,0x8ab0e0,0xe9a0bd][(i+j)%4],b=M(Sph(.12,10,8),Ph(col,{emissive:col,emissiveIntensity:.25,shininess:90,specular:0xffffff}));b.position.set(Math.cos(a)*rr,1.4+i*.95,Math.sin(a)*rr);xt.add(b)}}
dancer=ballerina();dancer.scale.setScalar(1.18);dancer.position.y=5.37;dancer.rotation.y=CYAW;
xt.position.set(XT.x,0,XT.z);shad(xt);xt.add(dancer);scene.add(xt);weld(xt,[dancer]);cols.push({x:XT.x,z:XT.z,r:1.3,s:'winter'});
[[-16,-5,0xcf5148,0xf2d27a],[-13.6,-5.3,0x4f8a62,0xf2d27a],[-14.7,-4.6,0xf2c75a,0xcf5148]].forEach(([x,z,c,r],i)=>{const g=wi(new T.Group()),s=.5+i*.08;const bx=M(new T.BoxGeometry(s,s*.8,s),L(c));bx.position.y=s*.4;g.add(bx);const rb=L(r);const a=M(new T.BoxGeometry(s+.02,s*.8+.02,.1),rb);a.position.y=s*.4;g.add(a);const b=M(new T.BoxGeometry(.1,s*.8+.02,s+.02),rb);b.position.y=s*.4;g.add(b);for(const k of[-1,1]){const lp=M(new T.TorusGeometry(s*.14,s*.05,8,16),rb);lp.position.set(k*s*.14,s*.8+s*.1,0);lp.rotation.z=-k*.5;lp.scale.y=.7;g.add(lp)}const kn=M(Sph(s*.09,10,8),rb);kn.position.y=s*.84;g.add(kn);g.position.set(x,0,z);g.rotation.y=i;shad(g);scene.add(g);weld(g)});
[[-30,2],[-12,12]].forEach(([x,z])=>{const g=wi(new T.Group());[[.6,.55],[.43,1.45],[.32,2.12]].forEach(([r,y])=>{const s=M(Sph(r,16,12),snowM);s.position.y=y;g.add(s)});
const n=M(new T.ConeGeometry(.07,.4,8),L(0xe8844a));n.rotation.x=Math.PI/2;n.position.set(0,2.12,.48);g.add(n);for(const sx of[-1,1]){const e=M(Sph(.045,8,6),B(0x3b2c2a));e.position.set(sx*.11,2.22,.28);g.add(e);const ar=M(new T.CylinderGeometry(.03,.03,.8,5),trunkM);ar.rotation.z=sx;ar.position.set(sx*.65,1.6,0);g.add(ar)}
const red=L(0xcf5148),coal=B(0x3b2c2a),add=(geo,m,px,py,pz)=>{const o=M(geo,m);o.position.set(px,py,pz);g.add(o);return o};
add(new T.TorusGeometry(.3,.085,8,18),red,0,1.82,0).rotation.x=Math.PI/2;add(new T.BoxGeometry(.17,.46,.07),red,.17,1.58,.37).rotation.set(-.22,0,.16);
add(new T.CylinderGeometry(.2,.22,.3,14),L(0x3b2c2a),0,2.52,0);add(new T.CylinderGeometry(.31,.31,.045,18),L(0x3b2c2a),0,2.38,0);add(new T.CylinderGeometry(.215,.222,.07,14),red,0,2.43,0);
for(const[y,pz]of[[1.62,.405],[1.42,.43],[1.22,.37]])add(Sph(.045,8,6),coal,0,y,pz);
for(let i=-2;i<=2;i++)add(Sph(.02,6,4),coal,i*.055,2.0+i*i*.011,.3-i*i*.008);
/* twig arms, each pushed into the middle snowball, with two fingers */
const up=new T.Vector3(0,1,0),twig=(a,b,r)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),o=add(new T.CylinderGeometry(r*.7,r,d.length(),5),trunkM,0,0,0);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(up,d.normalize())};
for(const s of[-1,1]){twig([s*.32,1.48,0],[s*.93,1.82,.05],.035);twig([s*.76,1.725,.036],[s*.86,1.98,.04],.022);twig([s*.86,1.78,.044],[s*1.08,1.76,.1],.02)}
g.position.set(x,0,z);g.rotation.y=CYAW-x*.03;shad(g);scene.add(g);weld(g);cols.push({x,z,r:.7,s:'winter'})})}
cols.push({x:POND.x,z:POND.z,r:POND.r-.25,s:'summer'});
/* Gus's garden */
const gardenSpots=[];
{const g=new T.Group(),soil=M(new T.BoxGeometry(3.4,.14,3.4),L(0x7a5536));soil.position.y=.05;soil.receiveShadow=true;g.add(soil);
const fM=L(0xfff6e6),ps=[];for(let i=0;i<=8;i++){const t=i/8*3.8-1.9;for(const [x,z] of[[t,-1.9],[-1.9,t],[1.9,t],[t,1.9]]){if(z===1.9&&Math.abs(x)<.7)continue;ps.push(new T.BoxGeometry(.1,.5,.1).translate(x,.25,z),new T.ConeGeometry(.07,.12,4).rotateY(Math.PI/4).translate(x,.56,z))}}
ps.push(new T.BoxGeometry(3.8,.06,.05).translate(0,.36,-1.9),new T.BoxGeometry(.05,.06,3.8).translate(-1.9,.36,0),new T.BoxGeometry(.05,.06,3.8).translate(1.9,.36,0),new T.BoxGeometry(1.5,.06,.05).translate(-1.15,.36,1.9),new T.BoxGeometry(1.5,.06,.05).translate(1.15,.36,1.9));
g.add(M(merge(ps),fM));
const sign=M(new T.PlaneGeometry(1.2,.5),L(0xffffff,{map:ctex(128,56,c=>{c.fillStyle='#c89a62';c.fillRect(0,0,128,56);c.strokeStyle='#7a5236';c.lineWidth=5;c.strokeRect(3,3,122,50);c.fillStyle='#3a241a';c.font='24px "Lilita One",sans-serif';c.textAlign='center';c.fillText("Gus's Garden",64,36,112)})}));sign.position.set(-1.3,.75,1.97);g.add(sign);
const sp=M(new T.BoxGeometry(.08,.7,.08),L(0x8b6b4c));sp.position.set(-1.3,.35,1.95);g.add(sp);
for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=(i-1)*1.05,z=(j-1)*1.05,m=M(new T.CylinderGeometry(.32,.36,.06,14),L(0x5e3f28));m.position.set(x,.13,z);g.add(m);{const q=rvA(GARDEN.x,GARDEN.z,x,z);gardenSpots.push({x:q.x,z:q.z,f:null})}}
g.position.set(GARDEN.x,0,GARDEN.z);g.rotation.y=CYAW;shad(g,true);scene.add(g);weld(g)}
/* hat stall */
const stallHats=new T.Group();
{const g=new T.Group(),wood=L(0xb88a5a),dark=L(0x8b6b4c);const ctr=M(new T.BoxGeometry(2.6,1,.9),wood);ctr.position.y=.5;g.add(ctr);
const top=M(new T.BoxGeometry(2.8,.1,1.05),dark);top.position.y=1.03;g.add(top);
for(const sx of[-1.25,1.25]){const p=M(new T.CylinderGeometry(.07,.07,2.6,8),dark);p.position.set(sx,1.3,-.3);g.add(p)}
const awT=ctex(64,32,c=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#fbefd6':'#e8845f';c.fillRect(i*8,0,8,32)}c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,26,64,6)});
const aw=M(new T.PlaneGeometry(3,1.3,1,1),L(0xffffff,{map:awT,side:T.DoubleSide}));aw.position.set(0,2.45,.05);aw.rotation.x=-1.0;g.add(aw);
const sg=M(new T.PlaneGeometry(1.4,.5),L(0xffffff,{map:ctex(128,48,c=>{c.fillStyle='#fbefd6';c.fillRect(0,0,128,48);c.strokeStyle='#3a241a';c.lineWidth=4;c.strokeRect(2,2,124,44);c.fillStyle='#c4523f';c.font='30px "Lilita One",sans-serif';c.textAlign='center';c.fillText('HATS',64,36,112)})}));sg.position.set(0,.55,.46);g.add(sg);
stallHats.position.set(0,1.08,0);g.add(stallHats);
g.position.set(STALL.x,0,STALL.z);g.rotation.y=CYAW+.35;shad(g,true);ao(g,0,0,1.8,.9,.4);scene.add(g);cols.push({x:STALL.x,z:STALL.z,r:1.4});weld(g,[stallHats])}
/* maypole */
const maypole=new T.Group(),mpWrap=new T.Group();let mpWrapMesh;
{const on=(geo,m,x=0,y=0,z=0)=>{const o=M(geo,m);o.position.set(x,y,z);maypole.add(o);return o};
/* after the one in Welford-on-Avon: tall and slim (proportions fudged), striped red, white and blue, a dark green iron foot on a
   round stone green, and a running fox for a weathervane. The ribbons tie on part of the way up. */
const poleT=stripeT(['#c8342c','#fbf6ec','#27397a','#fbf6ec'],64);poleT.repeat.set(1,5.5);
on(new T.CylinderGeometry(.12,.16,4.7,14),L(0xffffff,{map:poleT}),0,3.35);
const iron=L(0x2c7048),gold=Ph(0xf2c25c,{shininess:90,specular:0xffffff});
on(new T.CylinderGeometry(.16,.34,1.2,8),iron,0,.8);on(new T.TorusGeometry(.17,.035,8,20),iron,0,1.4).rotation.x=Math.PI/2;
on(new T.TorusGeometry(.16,.045,8,24),gold,0,4.98).rotation.x=Math.PI/2;
on(Sph(.2,14,10),gold,0,5.82);on(new T.CylinderGeometry(.03,.03,.6,6),iron,0,6.12);
for(const r of[0,Math.PI/2]){const o=on(new T.CylinderGeometry(.018,.018,.8,6),iron,0,6.05);o.rotation.set(0,r,Math.PI/2,'YXZ')}
for(const[x,z]of[[.4,0],[-.4,0],[0,.4],[0,-.4]])on(Sph(.045,8,6),gold,x,6.05,z);
/* the fox, nose to +x, brush streaming out behind */
const fox=new T.Shape();[[.62,.12],[.44,.17],[.42,.3],[.33,.2],[.12,.19],[-.1,.17],[-.26,.2],[-.46,.34],[-.66,.33],[-.72,.24],[-.56,.14],[-.32,.06],[-.3,-.02],[-.5,-.14],[-.46,-.18],[-.2,-.05],[0,.0],[.2,-.01],[.42,-.17],[.48,-.14],[.34,.03],[.46,.07]].forEach(([x,y],i)=>i?fox.lineTo(x,y):fox.moveTo(x,y));
on(new T.ExtrudeGeometry(fox,{depth:.05,bevelEnabled:false}).translate(0,0,-.025).scale(.8,.8,1),Ph(0xe0903c,{shininess:60,specular:0xffe0a0}),0,6.4);
const wT=stripeT(['#e8845f','#f2c25c','#6f94d6','#eea0b8'],64);wT.repeat.set(2,1.4);
mpWrapMesh=M(new T.CylinderGeometry(.155,.175,1.9,14,1,true).translate(0,-.95,0),L(0xffffff,{map:wT}));mpWrap.add(mpWrapMesh);mpWrap.position.y=4.95;mpWrap.scale.y=.001;maypole.add(mpWrap);
on(new T.CylinderGeometry(1,1.08,.22,22),L(0xcbbfa8),0,.11);on(new T.CylinderGeometry(.82,.82,.05,22),L(0x86b04e),0,.23);
maypole.position.set(MP.x,0,MP.z);maypole.visible=false;shad(maypole);scene.add(maypole);weld(maypole,[mpWrap])}
const mpCol={x:MP.x,z:MP.z,r:1.1,off:1};cols.push(mpCol);
/* science fair props */
const fair=new T.Group();
{const tbl=M(new T.BoxGeometry(3.4,.08,1),L(0xb88a5a));tbl.position.y=.9;fair.add(tbl);
const cl=M(new T.BoxGeometry(3.5,.5,1.06),L(0xffffff,{map:checkT}));cl.position.y=.66;fair.add(cl);
for(const sx of[-1.5,1.5])for(const sz of[-.4,.4]){const lg=M(new T.BoxGeometry(.08,.9,.08),L(0x8b6b4c));lg.position.set(sx,.45,sz);fair.add(lg)}
/* a clay volcano on its board, lava welling over the lip and running down */
const on=(geo,m,x,y,z)=>{const o=M(geo,m);o.position.set(x,y,z);fair.add(o);return o},plank=L(0x8b6b4c),lavaM=B(0xff7a40),card=L(0xfbf6ea),ink=L(0x4f7a9a);
on(new T.BoxGeometry(.82,.05,.72),plank,-1.1,.965,0);
on(turnedGeo([[.37,0,0x7a5238],[.29,.1,0x8a5c3c],[.19,.28,0x9a7050],[.12,.45,0xa87c58],[.09,.46,0xa87c58],[.06,.4,0x4a2a1a]],{seg:28,warp:(x,y,z,a)=>{const k=1+.09*Math.sin(a*7+y*9)+.05*Math.sin(a*13);return[x*k,y,z*k]}}),VC(),-1.1,.99,0);
on(Sph(.075,10,8),lavaM,-1.1,1.41,0).scale.y=.6;
for(const[a,len]of[[.2,3],[2.3,2],[-1.6,2]]){const pts=[[.09,.45],[.135,.42],[.2,.29],[.29,.12]].slice(0,len+1).map(([r,y])=>[-1.1+Math.sin(a)*(r+.02),.99+y,Math.cos(a)*(r+.02)]);on(tubeGeo(pts,.026,10),lavaM,0,0,0);on(Sph(.034,8,6),lavaM,...pts[pts.length-1])}
for(const[x,z]of[[-1.42,.22],[-.8,.26],[-.86,-.22]]){on(new T.CylinderGeometry(.015,.02,.09,5),plank,x,1.03,z);on(new T.ConeGeometry(.07,.15,7),L(0x5c8a3c),x,1.14,z)}
/* a potato battery: two potatoes, a copper coin and a nail in each, and a little lit bulb */
for(const dx of[-.22,.22]){on(Sph(.14,12,9),L(0xb88a54),dx,1.05,.14).scale.set(1.15,.75,.9);on(new T.CylinderGeometry(.012,.012,.14,6),Ph(0xc8ccd4,{shininess:90}),dx-.06,1.18,.14);on(new T.CylinderGeometry(.04,.04,.012,12).rotateX(Math.PI/2),Ph(0xc87840,{shininess:90}),dx+.07,1.17,.14)}
on(new T.CylinderGeometry(.05,.065,.08,12),L(0x55555e),0,1.0,-.14);on(Sph(.085,14,10),B(0xffe880),0,1.12,-.14).scale.y=1.15;
for(const[c,pts]of[[0xc84040,[[-.15,1.2,.14],[0,1.3,.18],[.16,1.18,.14]]],[0x2a2a30,[[-.28,1.24,.14],[-.3,1.34,-.05],[-.04,1.02,-.14]]],[0x2a2a30,[[.29,1.17,.14],[.24,1.28,-.06],[.04,1.02,-.14]]]])on(tubeGeo(pts,.011,14),L(c),0,0,0);
/* a card in front of each, saying what it is */
for(const x of[-1.1,0,1.1]){const c=on(new T.BoxGeometry(.4,.2,.02),card,x,1.03,.46);c.rotation.x=-.3;[[.04,.28],[-.02,.22],[-.065,.16]].forEach(([y,w],i)=>{const l=on(new T.BoxGeometry(w,.022,.004),i?plank:ink,x,1.03+y*.95,.472-y*.3);l.rotation.x=-.3})}
const dome=M(Sph(.36,18,12),Ph(0xddeeff,{transparent:true,opacity:.35,shininess:120,specular:0xffffff,depthWrite:false}));dome.scale.y=1.2;dome.position.set(1.1,1.2,0);fair.add(dome);
const pot=M(new T.CylinderGeometry(.16,.12,.22,12),L(0xc4704c));pot.position.set(1.1,1.05,0);fair.add(pot);
fair.userData.slot=new T.Group();fair.userData.slot.position.set(1.1,1.1,0);fair.add(fair.userData.slot);
const banT=ctex(256,48,c=>{c.fillStyle='#fbefd6';c.fillRect(0,0,256,48);c.fillStyle='#4f7a9a';c.fillRect(0,40,256,8);c.fillStyle='#3a241a';c.font='30px "Lilita One",sans-serif';c.textAlign='center';c.fillText('JUNIOR SCIENCE FAIR',128,32,244)});
const ban=M(new T.PlaneGeometry(3.6,.68),L(0xffffff,{map:banT,side:T.DoubleSide}));ban.position.set(0,3.05,-.5);fair.add(ban);
for(const sx of[-1.8,1.8]){const p=M(new T.CylinderGeometry(.05,.05,3.35,6),L(0x8b6b4c));p.position.set(sx,1.675,-.5);fair.add(p)}
const stump=M(new T.CylinderGeometry(.35,.42,.6,12),trunkM);stump.position.set(2.4,.3,.3);fair.add(stump);
{const q=rvA(BASE.x,BASE.z,.2,2.6);fair.position.set(q.x,0,q.z)}fair.rotation.y=CYAW;fair.visible=false;shad(fair);scene.add(fair);weld(fair,[fair.userData.slot])}
/* tunnels */
const BEACH=shoreAt(132,2.5);
const TUN=[{id:'meadow',n:'The meadow',x:13,z:18},{id:'hill',n:'By the hill',x:10,z:-10},{id:'pond',n:'By the pond',x:24,z:-12},{id:'wood',n:'Oak Wood',x:10,z:-20},{id:'orchard',n:'The orchard',x:-28,z:9},{id:'far',n:'Far Rock',x:33,z:22},{id:'beach',n:'The cove',x:BEACH.x,z:BEACH.z},{id:'home',n:'The cottage',x:-22.8,z:-2.8},{id:'cave',n:'Crystal cave',x:CAVE.x,z:CAVE.z+6.8}];
TUN.forEach(t=>{const{g,rim}=moundModel();t.rim=rim;g.position.set(t.x,t.id==='beach'?-.9:0,t.z);shad(g,true);scene.add(g);weld(g,[rim])});
/* crystal cave */
const caveGrp=new T.Group(),caveCrys=[],caveShrooms=[];
{const fT=ctex(128,128,g=>{g.fillStyle='#3a3048';g.fillRect(0,0,128,128);blots(g,50,['rgba(80,66,100,.6)','rgba(44,36,58,.6)','rgba(70,90,110,.35)'],4,14,128)},4,4);
const fl=M(new T.CircleGeometry(CAVE.r+.6,48),L(0xffffff,{map:fT}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;caveGrp.add(fl);
const wT=ctex(128,128,g=>{g.fillStyle='#4a3e5a';g.fillRect(0,0,128,128);blots(g,60,['rgba(90,76,112,.6)','rgba(40,32,52,.6)'],5,16,128)},6,2);
const wall=M(new T.CylinderGeometry(CAVE.r+.6,CAVE.r+1.6,8,40,4,true),L(0xffffff,{map:wT,side:T.BackSide}));const p=wall.geometry.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),f=1+.07*Math.sin(a*7+p.getY(i))+.04*Math.sin(a*13);p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f)}wall.geometry.computeVertexNormals();wall.position.y=4;caveGrp.add(wall);
const dome=M(new T.SphereGeometry(CAVE.r+1.6,40,12,0,Math.PI*2,0,Math.PI/2),L(0xffffff,{map:wT,side:T.BackSide}));dome.scale.y=.4;dome.position.y=8;caveGrp.add(dome);
const tipM=L(0x5a4a6a);for(let i=0;i<22;i++){const a=rnd()*Math.PI*2,r=2+rnd()*(CAVE.r-1.5),h=.6+rnd()*1.6,c=M(new T.ConeGeometry(.18+rnd()*.25,h,8),tipM);c.rotation.x=Math.PI;c.position.set(Math.cos(a)*r,9.4-h/2-rnd()*.6,Math.sin(a)*r);caveGrp.add(c)}
for(let i=0;i<9;i++){const a=rnd()*Math.PI*2,r=CAVE.r-.8-rnd()*1.2,h=.6+rnd()*1.2,c=M(new T.ConeGeometry(.25+rnd()*.2,h,8),tipM);c.position.set(Math.cos(a)*r,h/2,Math.sin(a)*r);shad(c);caveGrp.add(c)}
const pool=M(new T.CircleGeometry(2.4,32),Ph(0x203a5a,{emissive:0x050f1e,shininess:120,specular:0x88aaff}));pool.rotation.x=-Math.PI/2;pool.position.set(-4,.03,-4);caveGrp.add(pool);cols.push({x:CAVE.x-4,z:CAVE.z-4,r:2.1});
const ld=M(new T.CylinderGeometry(LEDGE.r,LEDGE.r+.4,LEDGE.top,10),L(0x5a4a6a));ld.position.set(LEDGE.x-CAVE.x,LEDGE.top/2,LEDGE.z-CAVE.z);shad(ld,true);caveGrp.add(ld);
const crM=[0x9ad8ff,0xc8a0ff,0x80f0d0].map(c=>Ph(c,{emissive:c,emissiveIntensity:.14,shininess:120,specular:0xffffff,transparent:true,opacity:.9}));
const crG=crystalGeo(.19,.66);
[[6.5,3],[-7,2],[3,-7.6],[-2,7.2],[7.6,-2],[-6.6,-6.2],[0,-8.6]].forEach(([x,z],i)=>{const g=new T.Group();for(let k=0;k<4;k++){const c=M(crG,crM[(i+k)%3]);c.scale.set(.9,1.8+rnd(),.9);c.position.set(rand(-.3,.3),0,rand(-.3,.3));c.rotation.set(rand(-.4,.4),rnd()*6,rand(-.4,.4));g.add(c)}
for(let k=0;k<5;k++){const a=i+k*1.256,c=M(crG,crM[(i+k)%3]);c.scale.set(.5,.55+(k%3)*.16,.5);c.position.set(Math.cos(a)*.34,0,Math.sin(a)*.34);c.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6);g.add(c)}g.position.set(x,0,z);caveGrp.add(g);caveCrys.push(g)});
const shM=[0x60e0c0,0xb080ff,0x70c0ff].map(c=>L(c,{emissive:c,emissiveIntensity:.2}));
for(let i=0;i<14;i++){const a=rnd()*Math.PI*2,r=4+rnd()*5,g=new T.Group(),s=.5+rnd()*.8;g.add(M(new T.CylinderGeometry(.06,.08,.35,6).translate(0,.17,0),L(0xd8d0e0)));const c=M(new T.SphereGeometry(.22,10,6,0,Math.PI*2,0,Math.PI/2),shM[i%3]);c.position.y=.32;g.add(c);g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.scale.setScalar(s);shad(g,true);caveGrp.add(g);caveShrooms.push(g)}
/* everything in the cave can take and throw the shadows of Gus' lamp */
caveCrys.forEach(g=>shad(g));wall.receiveShadow=dome.receiveShadow=pool.receiveShadow=true;weld(caveGrp,[...caveCrys,...caveShrooms]);
caveGrp.position.set(CAVE.x,0,CAVE.z);scene.add(caveGrp)}
const caveL1=new T.PointLight(0xa080ff,1.3,20,1.5),caveL2=new T.PointLight(0x50e0d0,1.1,18,1.5);caveL1.position.set(CAVE.x+4,4,CAVE.z+2);caveL2.position.set(CAVE.x-4,3,CAVE.z-3);scene.add(caveL1,caveL2);
/* weather: rain, puddles, rainbow, snow, fireflies, pollen */
const RN=700,rnP=new Float32Array(RN*6);const rainGeo=new T.BufferGeometry();rainGeo.setAttribute('position',new T.BufferAttribute(rnP,3));
for(let i=0;i<RN;i++){const x=rand(-22,22),y=rand(0,18),z=rand(-22,22);rnP.set([x,y,z,x+.05,y+.7,z],i*6)}
const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xcfe0ee,transparent:true,opacity:0,depthWrite:false}));rain.frustumCulled=false;scene.add(rain);
const puddles=[];{const pg=new T.CircleGeometry(.9,24),rg=new T.RingGeometry(.2,.26,24);for(let i=0;i<5;i++){const g=new T.Group(),m=M(pg,Ph(0x6a8ea6,{shininess:120,specular:0xbbccdd,transparent:true,opacity:.85}));m.rotation.x=-Math.PI/2;m.position.y=.04;g.add(m);const rp=[];for(let k=0;k<2;k++){const r=M(rg,B(0xdfeef6,{transparent:true,opacity:.6,depthWrite:false}));r.rotation.x=-Math.PI/2;r.position.y=.05;g.add(r);rp.push(r)}g.visible=false;g.scale.setScalar(.001);scene.add(g);puddles.push({g,rp,x:0,z:0,on:false})}}
const rainbow=new T.Group();{const RC=[0xe06060,0xf09a50,0xf2d060,0x80c070,0x60a0e0,0x7a70d0,0xb070c0];RC.forEach((c,i)=>{const m=M(new T.TorusGeometry(30-i*.75,.38,6,64,Math.PI),B(c,{transparent:true,opacity:0,depthWrite:false,fog:false}));rainbow.add(m)});rainbow.visible=false;scene.add(rainbow)}
const SN=600,snP=new Float32Array(SN*3);for(let i=0;i<SN;i++){snP[i*3]=rand(-30,30);snP[i*3+1]=rand(0,22);snP[i*3+2]=rand(-30,30)}
const snowGeo=new T.BufferGeometry();snowGeo.setAttribute('position',new T.BufferAttribute(snP,3));
const snowPM=new T.PointsMaterial({size:.3,map:flakeT,transparent:true,depthWrite:false});const snow=wi(new T.Points(snowGeo,snowPM));snow.frustumCulled=false;scene.add(snow);
const FF=180,ffP=new Float32Array(FF*3),ffO=[];for(let i=0;i<FF;i++)ffO.push({x:rand(-32,32),z:rand(-32,32),o:rand(0,9)});
const ffGeo=new T.BufferGeometry();ffGeo.setAttribute('position',new T.BufferAttribute(ffP,3));
const ffM=new T.PointsMaterial({size:.45,map:glowT,color:0xf8f0a0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:0});const ffly=su(new T.Points(ffGeo,ffM));ffly.frustumCulled=false;scene.add(ffly);
const PO=240,poP=new Float32Array(PO*3),poO=[];for(let i=0;i<PO;i++)poO.push({x:rand(-32,32),y:rand(.5,5),z:rand(-32,32),o:rand(0,9)});
const poGeo=new T.BufferGeometry();poGeo.setAttribute('position',new T.BufferAttribute(poP,3));const poM=new T.PointsMaterial({size:.12,map:glowT,color:0xfff2c0,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.6});const pollen=new T.Points(poGeo,poM);pollen.frustumCulled=false;scene.add(pollen);
/* butterflies (the clouds are painted in sky.js) */
for(let i=0;i<10;i++){const n=4+(rnd()*4|0);for(let j=0;j<3*n+4;j++)rnd()} // as above: the old 3D clouds used these
const flies=[];
['white','brimstone','fritillary','blue'].forEach(kind=>{const b=mkButterfly(kind,.38),g=su(b.g);scene.add(g);flies.push({g,b,face:0,o:rnd()*9,cx:-21+rand(-12,12),cz:rand(-10,10)})});
/* clover patches */
const clovers=[];{const lf=Sph(.09,8,6).scale(1,.25,1),arr=[];for(let k=0;k<3;k++){const bx=(k-1)*.22,bz=(k%2)*.15;arr.push(new T.CylinderGeometry(.012,.012,.22,4).translate(bx,.11,bz));for(let i=0;i<3;i++){const a=i/3*Math.PI*2;arr.push(lf.clone().translate(bx+Math.cos(a)*.08,.23,bz+Math.sin(a)*.08))}}
const cg=merge(arr),cm=L(0x5fa04a);for(let i=0;i<6;i++){const m=M(cg,cm);m.scale.setScalar(1.4);m.visible=false;shad(m);scene.add(m);clovers.push({m,x:0,z:0,on:false,t:i*2+1})}}

/* ground height */
function inCaveXZ(x,z){return Math.abs(z-CAVE.z)<60}
const inReefXZ=(x,z)=>z>500;
function groundAt(x,z,y){let h;if(inCaveXZ(x,z)||inReefXZ(x,z))h=0;else{const d=shoreD(x,z);h=d<0?0:d<1.5?-d/1.5*.9:-.9;
const dh=Math.hypot(x-HILL.x,z-HILL.z);if(dh<HILL.r)h=Math.max(h,.45*Math.sqrt(HILL.r*HILL.r-dh*dh))}
for(const p of PLATS)if(Math.hypot(x-p.x,z-p.z)<p.r+.25&&y>=p.top-.3)h=Math.max(h,p.top);return h}
