/* ===== darker nights, and a miner's headlamp that lights whatever the wearer is looking at ===== */
/* The lamp is not a three.js light: Lambert materials light per vertex, which would leave the wide flat
   ground unlit. Instead the Lambert and Phong shaders get a small per-pixel cone. It costs almost nothing by
   day, and throws shadows only in the cave, where it borrows the sun's shadow map (lampD.w says when). The typed arrays are shared by reference with every material. */
const lampP=new Float32Array(4),lampD=new Float32Array(4); // xyz position and strength; xyz direction
/* In the dark of the cave the flowers light the ground and rocks round them, in their own colour (up to eight). */
const glowP=new Float32Array(32),glowC=new Float32Array(24);
for(const lib of[T.ShaderLib.lambert,T.ShaderLib.phong]){lib.uniforms.lampP={value:lampP};lib.uniforms.lampD={value:lampD};lib.uniforms.glowP={value:glowP};lib.uniforms.glowC={value:glowC};
lib.vertexShader='varying vec3 vLampW,vLampN;\n'+lib.vertexShader.replace('#include <project_vertex>',`#include <project_vertex>
{vec4 lw=vec4(transformed,1.);vec3 ln=objectNormal;
#ifdef USE_INSTANCING
lw=instanceMatrix*lw;ln=mat3(instanceMatrix)*ln;
#endif
vLampW=(modelMatrix*lw).xyz;vLampN=mat3(modelMatrix)*ln;}`);
lib.fragmentShader='uniform vec4 lampP,lampD,glowP[8];uniform vec3 glowC[8];varying vec3 vLampW,vLampN;\n'+lib.fragmentShader.replace('#include <fog_fragment>',`if(lampD.w>0.){for(int i=0;i<8;i++){
 if(glowP[i].w<=0.)continue;vec3 gv=glowP[i].xyz-vLampW;float gd=length(gv),fall=max(0.,1.-gd/5.);
 if(fall>0.)gl_FragColor.rgb+=(diffuseColor.rgb*1.6+.1)*glowC[i]*(fall*fall*(.5+.5*abs(dot(normalize(vLampN),gv/max(gd,.001))))*glowP[i].w);}
 /* a little spill round the lamp itself, so the one wearing it can be seen from behind */
 float spill=max(0.,1.-distance(vLampW,lampP.xyz)/2.6);if(lampP.w>0.)gl_FragColor.rgb+=(diffuseColor.rgb*.55+.02)*vec3(1.,.88,.66)*(spill*spill);}
if(lampP.w>0.){
 vec3 lv=vLampW-lampP.xyz;float dist=length(lv);lv/=max(dist,.001);
 float cone=smoothstep(.77,.97,dot(lv,lampD.xyz));
 if(cone>0.){float reach=smoothstep(.5,1.6,dist)*(1.-smoothstep(4.,12.,dist));
  float face=.45+.55*abs(dot(normalize(vLampN),lv));
  float lit=1.;
  #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0
  if(lampD.w>0.&&receiveShadow)lit=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
  #endif
  gl_FragColor.rgb+=(diffuseColor.rgb*.92+.04)*vec3(1.,.88,.66)*(cone*reach*face*lampP.w*lit);}}
#include <fog_fragment>`)}

/* the lamp itself: a brass housing, a bright lens and a soft glint, clipped to the front of the hat */
const lamp=new T.Group();{const brass=Ph(0xc99a3c,{shininess:90,specular:0xffffff}),strapM=L(0x3a2a22);
lamp.add(M(new T.CylinderGeometry(.12,.1,.12,14).rotateX(Math.PI/2),brass));
const lens=M(new T.CircleGeometry(.095,14),B(0xfff4c0));lens.position.z=.064;lamp.add(lens);
for(const s of[-1,1]){const st=M(new T.BoxGeometry(.2,.07,.04),strapM);st.position.set(s*.16,0,-.08);st.rotation.y=s*.5;lamp.add(st)}
const glint=new T.Sprite(new T.SpriteMaterial({map:glowT,color:0xffe2a0,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false,opacity:.45}));glint.scale.setScalar(.42);glint.position.z=.12;lamp.add(glint)}
lamp.visible=false;
/* where it clips on for each hat, as height and distance forward on Gus's head */
const LAMP_ON={straw:[.47,.45],beanie:[.27,.53],top:[.47,.39],pith:[.4,.47],beret:[.42,.48],prop:[.36,.47],wizard:[.43,.45],party:[.34,.45],crown:[.52,.32],captain:[.45,.6],bee:[.52,.45],cap:[.46,.49]};

const lampFwd=new T.Vector3(),lampAt=new T.Vector3(),lampHue=new T.Color();
/* Underground there is no sun, so its shadow map is lent to the lamp: it looks out from the lens in the same
   cone, which also means only what is in the beam gets drawn into it. */
const sunEye=dl.shadow.camera,lampEye=new T.PerspectiveCamera(80,1,.5,14),sunBias=dl.shadow.bias;
sunEye.updateProjectionMatrix();/* three.js only does this when it first makes the map, which may now be underground */
function lendShadow(cave){if(cave){dl.shadow.camera=lampEye;dl.shadow.bias=-.002;dl.shadow.radius=1;dl.position.copy(lampAt);dl.target.position.copy(lampAt).add(lampFwd);dl.target.updateMatrixWorld()}
else if(dl.shadow.camera===lampEye){dl.shadow.camera=sunEye;dl.shadow.bias=sunBias;dl.shadow.radius=2;dl.target.position.set(0,0,0);dl.target.updateMatrixWorld()}}
perFrame.push(()=>{const gus=HERO===GUS,head=gus?GUS.head:ERI.g.children[0].children.find(o=>o.position.y===1.62);
const cave=area==='cave',on=(cave||nf>.02)&&mode!=='title'&&HERO.g.visible&&!!head;lamp.visible=on;lampP[3]=0;lampD[3]=cave?1:0;
glowP.fill(0);if(cave){let n=0;for(const f of flowers){if(n===8)break;if(f.st==='held'||!f.sp.glow||!inCaveXZ(f.x,f.z))continue;
 glowP.set([f.x,f.y+f.sp.hy*f.g.scale.y+.35,f.z,(1.2+.8*f.sp.glow)*Math.min(1,f.g.scale.y)*(.94+.06*Math.sin(now*2+f.ph))],n*4);
 lampHue.setHex(f.sp.col).toArray(glowC,n*3);n++}}
if(!on){lendShadow(false);return}
if(lamp.parent!==head)head.add(lamp);
const hat=S.hat==='auto'?(season==='winter'?'beanie':'straw'):S.hat,[y,z]=gus?LAMP_ON[hat]||[.4,.47]:[.26,.4];lamp.position.set(0,y,z);
/* aim where the head is turned, tipped down at the ground a few steps ahead */
head.getWorldDirection(lampFwd);lampFwd.y=0;lampFwd.normalize().multiplyScalar(.9);lampFwd.y=-.44;lampFwd.normalize();
lamp.getWorldPosition(lampAt);lampP.set([lampAt.x,lampAt.y,lampAt.z,cave?2.1:Math.min(1,nf*1.4)*.7]);lampD.set([lampFwd.x,lampFwd.y,lampFwd.z,cave?1:0]);lendShadow(cave)});

/* nights a little darker than the season palettes and skies ask for */
const lampBaseTime=applyTime;
applyTime=t=>{lampBaseTime(t);if(area==='cave')return;
/* flowers keep a faint glow of their own, so they can still be found outside the beam */
SP.forEach(s=>{if(!s.glow)s.pm.emissive.setHex(s.col).multiplyScalar(.08+.1*nf)});
if(nf<=0)return;
hemi.intensity*=1-.24*nf;dl.intensity*=1-.35*nf;fill.intensity*=1-.35*nf;
scene.fog.color.multiplyScalar(1-.24*nf);R.setClearColor(scene.fog.color);
for(const k of KEYS)skyU[k].value.multiplyScalar(1-.24*nf);skyU.haze.value.copy(scene.fog.color)};
