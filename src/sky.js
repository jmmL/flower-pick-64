/* ===== sky: a painted backdrop fitted to the strip of sky the camera can actually see ===== */
/* The camera looks down at a curved island, so only a band above the sea's horizon is ever on screen.
   Everything here is measured from that horizon, in units of half the screen height. */
let skySeed=5;const srnd=()=>(skySeed=skySeed*16807%2147483647)/2147483647,sr=(a,b)=>a+srnd()*(b-a);
const PW2=4096;
/* A seamless panorama: whatever is drawn near one edge is repeated on the other. */
function pano(h,draw){const c=document.createElement('canvas');c.width=PW2;c.height=h;const g=c.getContext('2d');
draw((x,paint)=>{for(const o of[-PW2,0,PW2]){g.save();g.translate(x+o,0);paint(g);g.restore()}},g);
const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t}
/* Clouds: red is how lit each part is, alpha is coverage. Flat bases and round two-tone puffs. */
function puffs2(w,h){const c=document.createElement('canvas');c.width=w+40;c.height=h+40;const g=c.getContext('2d'),base=h+20,ps=[];
const n=5+(srnd()*4|0);for(let i=0;i<n;i++){const k=(i+.5)/n,r=h*(.24+.3*Math.sin(k*Math.PI))*sr(.8,1.15);ps.push([20+r+k*(w-2*r),base-r*sr(.55,.95),r])}
const disc=(x,y,r,col)=>{g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
g.save();g.beginPath();g.rect(0,0,c.width,base);g.clip();
for(const[x,y,r]of ps)disc(x,y,r,'#000');g.fillStyle='#000';g.fillRect(ps[0][0],base-h*.22,ps[n-1][0]-ps[0][0],h*.22);
g.globalCompositeOperation='source-atop';
for(const[x,y,r]of ps)disc(x-r*.05,y-r*.2,r*.86,'#800000');
for(const[x,y,r]of ps)disc(x-r*.12,y-r*.38,r*.6,'#ff0000');
g.restore();return c}
const cloudT=pano(256,at=>{const N=19;for(let i=0;i<N;i++){const big=i%2==0,w=big?sr(190,300):sr(80,150),h=big?sr(70,108):sr(26,44),base=big?sr(150,188):sr(80,150),img=puffs2(w,h);
at((i+sr(.1,.5))*PW2/N,g=>g.drawImage(img,-img.width/2,base-h-20))}});
/* The horizon is mostly open sea, the same in every season: a lighthouse on an islet and the odd mountain far off.
   Red is nearness (haze), green is the pale paint and the lamp. */
const landT=pano(128,at=>{
/* the odd mountain or hill, very hazy, with open sea all around */
for(const[x,w,h]of[[100,330,46],[2150,420,30]])at(x,g=>{g.fillStyle='#000';g.beginPath();g.moveTo(-w/2,128);g.bezierCurveTo(-w*.28,120,-w*.14,128-h,-w*.02,128-h);g.bezierCurveTo(w*.08,128-h,w*.1,128-h*.72,w*.18,128-h*.7);g.bezierCurveTo(w*.3,128-h*.66,w*.34,122,w/2,128);g.fill()});
at(PW2-128,g=>{const far='#500000',pale='#50b000';
g.fillStyle=far;g.beginPath();g.moveTo(-90,128);g.bezierCurveTo(-50,126,-34,112,0,112);g.bezierCurveTo(36,112,54,126,100,128);g.fill();
g.beginPath();g.moveTo(-9,114);g.lineTo(-6,82);g.lineTo(6,82);g.lineTo(9,114);g.fill();g.fillStyle=pale;g.fillRect(-7,94,14,6);
g.fillStyle=far;g.fillRect(-8,79,16,3);g.fillStyle='#50ff00';g.fillRect(-5,71,10,8);g.fillStyle=far;g.beginPath();g.moveTo(-8,72);g.lineTo(0,63);g.lineTo(8,72);g.fill()})});

const col=()=>({value:new T.Color()}),num=v=>({value:v});
const skyU={top:col(),mid:col(),hor:col(),cl:col(),cs:col(),land:col(),haze:col(),hz:num(0),th:num(.5),asp:num(1),psi:num(0),time:num(0),
 night:num(0),over:num(0),fog:num(0),wint:num(0),clouds:{value:cloudT},landT:{value:landT},met:{value:new T.Vector4(0,0,1,1)}};
const skyMesh=M(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:skyU,depthWrite:false,
vertexShader:'varying vec2 vP;void main(){vP=position.xy;gl_Position=vec4(position.xy,.99999,1.);}',
fragmentShader:`uniform vec3 top,mid,hor,cl,cs,land,haze;uniform float hz,th,asp,psi,time,night,over,fog,wint;uniform sampler2D clouds,landT;uniform vec4 met;varying vec2 vP;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
/* value noise that repeats every per cells across, so there is no seam all the way round */
float noise(vec2 p,float per){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,per),b=mod(i.x+1.,per);
return mix(mix(hash(vec2(a,i.y)),hash(vec2(b,i.y)),f.x),mix(hash(vec2(a,i.y+1.)),hash(vec2(b,i.y+1.)),f.x),f.y);}
void main(){
float u=atan(vP.x*th*asp)-psi,x=u/6.2831853,y=vP.y-hz,band=clamp(1.-hz,.3,.55),v=y/band;
if(y<-.06){gl_FragColor=vec4(hor,1.);return;}
vec3 c=mix(hor,mid,smoothstep(0.,.42,v));c=mix(c,top,smoothstep(.34,1.05,v));
if(night>0.){
 float clear=night*(1.-over)*(1.-fog*.7);
 /* milky way in summer, northern lights in winter */
 float m=noise(vec2(x*60.,y*14.),60.)*.6+noise(vec2(x*170.,y*40.),170.)*.4;
 float d=(y-band*.62-.09*sin(u*3.+1.))/.13;c+=vec3(.20,.20,.34)*exp(-d*d)*smoothstep(.3,.9,m)*clear*(1.-wint);
 if(wint>0.)for(int i=0;i<2;i++){float k=float(i);
  float base=band*(.34+.2*k)+.07*sin(u*(7.+3.*k)+time*.23+k*2.)+.05*(noise(vec2(x*40.+time*.12,k*9.),40.)-.5);
  float h=y-base,a=smoothstep(-.015,.012,h)*exp(-max(h,0.)/.085);
  float ray=.5+.5*noise(vec2(x*220.+time*(.5-k),k*3.),220.);ray*=.55+.45*noise(vec2(x*26.-time*.08,k*5.+time*.1),26.);
  c+=mix(vec3(.16,.95,.55),vec3(.55,.3,.95),smoothstep(0.,.13,h))*a*ray*clear*(.85-.25*k);}
 /* stars */
 for(int i=0;i<2;i++){float s=i==0?26.:52.;vec2 q=vec2(x*floor(6.2831853*s),y*s),id=floor(q);float r=hash(id+float(i)*17.);
  if(r>.8){vec2 o=fract(q)-.5-(vec2(hash(id+3.1),hash(id+7.7))-.5)*.6;float tw=.7+.3*sin(time*(1.+r*3.)+r*40.);
   float sz=i==0?.17:.14;float p=smoothstep(sz,0.,length(o));
   if(i==0&&r>.95)p+=max(0.,1.-abs(o.x)*26.-abs(o.y)*2.6)+max(0.,1.-abs(o.y)*26.-abs(o.x)*2.6);
   c+=vec3(1.,.96,.86)*p*tw*clear*smoothstep(0.,.08,y)*(i==0?1.:.75);}}
}
if(met.w<1.){vec2 p=vec2(u/th,y),dir=normalize(vec2(met.z,-.38)),head=vec2(met.x/th,met.y)+dir*met.w*.55,q=p-head;
 float along=-dot(q,dir),side=abs(q.x*dir.y-q.y*dir.x),life=sin(clamp(met.w,0.,1.)*3.14159);
 c+=vec3(1.,.95,.8)*life*(smoothstep(.007,0.,side)*step(0.,along)*max(0.,1.-along/.3)+smoothstep(.022,0.,length(q)));}
/* clouds: a near bank, a high thin one for tall skies, and a heavy deck in bad weather */
float drift=time*.0016;
vec4 h=texture2D(clouds,vec2(x*1.15+.31-drift*.6,(y-.42)/.54));
if(y>.42&&y<.96)c=mix(c,mix(cs,cl,h.r),h.a*.8);
if(over>0.){float n=noise(vec2(x*40.+time*.05,y*11.),40.)*.65+noise(vec2(x*110.,y*28.),110.)*.35;
 c=mix(c,mix(cs,cl,n),over*smoothstep(-.02,.1,y)*.75);
 vec4 o=texture2D(clouds,vec2(x+.43+drift*1.7,(y+.04)/.5));if(y<.46)c=mix(c,mix(cs,cl,o.r*.6),o.a*over);}
vec4 k=texture2D(clouds,vec2(x+drift,y/.5));
if(y>0.&&y<.5)c=mix(c,mix(cs,cl,k.r),k.a*(1.-night*.4));
if(y<.25){vec4 l=texture2D(landT,vec2(x,y/.25));
 vec3 lc=mix(mix(hor,land,.52),land,l.r);
 lc=mix(lc,cl,step(.4,l.g)*min(1.,l.g*1.2));
 if(l.g>.85)lc=mix(lc,vec3(1.,.9,.55),night);
 c=mix(c,lc,l.a*(1.-over*.35));}
c=mix(c,haze,fog*mix(.96,.55,smoothstep(0.,.5,y)));
c+=(hash(gl_FragCoord.xy)-.5)/255.;
gl_FragColor=vec4(c,1.);}`}));
skyMesh.frustumCulled=false;skyMesh.renderOrder=100;skyGrp.add(skyMesh);

const sunT=ctex(128,128,g=>{const r=g.createRadialGradient(64,64,0,64,64,62);r.addColorStop(0,'#fff0b4');r.addColorStop(.62,'#f9dc80');r.addColorStop(.7,'rgba(249,220,128,.35)');r.addColorStop(1,'rgba(249,220,128,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
const moonT=ctex(128,128,g=>{g.translate(64,64);g.fillStyle='#fbefc4';g.beginPath();g.arc(0,0,44,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(24,-16,38,0,7);g.fill();g.globalCompositeOperation='source-over';g.strokeStyle='#3a241a';g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(-22,-4,7,.2,Math.PI-.2);g.stroke();g.fillStyle='#eda2a0';g.beginPath();g.ellipse(-30,14,6,3.5,0,0,7);g.fill()});
const fullMoonT=ctex(128,128,g=>{g.translate(64,64);const r=g.createRadialGradient(-8,-8,4,0,0,46);r.addColorStop(0,'#fffbe6');r.addColorStop(1,'#efe2b8');g.fillStyle=r;g.beginPath();g.arc(0,0,46,0,7);g.fill();g.fillStyle='rgba(200,186,150,.5)';[[-14,-12,8],[12,10,10],[16,-16,5],[-10,18,6]].forEach(([x,y,s])=>{g.beginPath();g.arc(x,y,s,0,7);g.fill()})});
const spr=(o)=>new T.Sprite(new T.SpriteMaterial(Object.assign({fog:false,transparent:true,depthWrite:false},o)));
const sun=spr({map:sunT}),sunGlow=spr({map:glowT,color:0xffe0a0,blending:T.AdditiveBlending}),moon=spr({map:moonT}),moonGlow=spr({map:glowT,color:0xb8c8ff,blending:T.AdditiveBlending,opacity:0});
skyGrp.add(sunGlow,sun,moonGlow,moon);
const meteor={t:1,u:0,y:.4,dir:1};
let sunU=0,sunY=.3;
/* Each season's colours. Each time of day lists, in order: zenith, middle, horizon, lit cloud, shaded cloud.
   A season missing from here gets summer's sky. wint: northern lights. harvest: a big orange moon.
   The far lighthouse takes the same colour all year, so it never seems to change. */
const KEYS=['top','mid','hor','cl','cs','land'],tones=s=>s.split(' ').map(h=>new T.Color(parseInt(h,16)));
const season_=(o,day,dusk,night)=>Object.assign({wint:0,harvest:0,day:tones(day+' 4a7288'),dusk:tones(dusk+' 5d3f70'),night:tones(night+' 152448')},o);
const SKYS={
 spring:season_({},'4f9be6 93cdf2 e4f4e4 eeeaf0 b4bce8','6a62b0 e38cb4 ffc9a8 ffd8d0 a870ac','140f3c 2e2a66 56669a 625c96 2c2a60'),
 summer:season_({},'3a84d6 6fb6ea c9e8ea dfe7ea 8aaad8','4b4a94 c96f9c ffb266 ffc8a4 85508e','0a1034 1b2858 3b5886 4c5c90 222c58'),
 autumn:season_({harvest:1},'3f6ca8 86a9c4 f6d9a4 f0e0cc b0979c','43386e b8586a ff9442 ffb47c 7c4668','0c0e2c 222250 55486c 58507c 282650'),
 winter:season_({wint:1},'5781c2 98b8e2 f3dcdc e2e0e8 9aa6d0','42468a a276b2 ffb99a f4c6b8 80609e','070c28 132450 2c5676 40527e 1c2852')};
const RAINSKY=tones('68768a 8a96a6 b6bec4 b0b8c2 6c7788 647478'),skyTmp=new T.Color();
const skyOf=()=>SKYS[season]||SKYS.summer;
/* Blend from time of day a to b by k, then towards rain cloud by rw. */
function skyColours(a,b,k,rw){const K=skyOf();KEYS.forEach((key,i)=>{const c=skyU[key].value.copy(K[a][i]).lerp(skyTmp.copy(K[b][i]),k);if(rw>0)c.lerp(RAINSKY[i],rw)})}
/* Weather and time of day; applyTime has already mixed the colours. */
function setSky(t){const full=WX.type==='fullmoon',snowing=season==='winter'?WX.heavy:0,over=Math.max(WX.rain,snowing*.7),clear=(1-WX.rain)*(1-snowing*.8);
skyU.night.value=nf;skyU.over.value=over;skyU.fog.value=WX.fog;const K=skyOf();skyU.wint.value=K.wint;skyU.haze.value.copy(scene.fog.color);
/* the sun crosses from left to right and sets into the sea; it comes back up before dawn ends */
const k=(t>.87?t-1:t)/.7;sunU=lerp(-.17,.19,clamp(k,-.2,1.1));sunY=.04+.27*Math.sin(Math.PI*clamp(k*.94+.03,-.2,1.2));
const low=clamp(1-sunY/.2,0,1);sun.material.color.setRGB(1,1-low*.22,1-low*.4);sunGlow.material.color.setRGB(1,.86-low*.3,.6-low*.35);
moon.material.map=full?fullMoonT:moonT;moon.material.color.setHex(K.harvest?0xe89448:full?0xd8d8d8:0xffffff);moonGlow.material.color.setHex(K.harvest?0xff9040:0xb8c8ff);
sun.material.opacity=(1-nf)*clear*(1-WX.fog*.5);sunGlow.material.opacity=(.1+low*.3)*(1-nf)*clear*(1-WX.fog);
moon.material.opacity=nf*clear;moonGlow.material.opacity=nf*(full?.35:.25)*clear}
/* Fit the sky to where the camera is pointing. Call after the camera moves. */
const skyF=new T.Vector3(),skyR=new T.Vector3(),skyUp=new T.Vector3(),PSI0=Math.atan2(-CYs,-CYc);
function skyPlace(o,u,y,size){const a=u+skyU.psi.value;o.visible=Math.abs(a)<1.2;if(!o.visible)return;
const h=skyU.th.value,D=200,nx=Math.tan(a)/(h*skyU.asp.value),ny=skyU.hz.value+y;
o.position.copy(skyF).addScaledVector(skyR,nx*h*skyU.asp.value).addScaledVector(skyUp,ny*h).multiplyScalar(D);o.scale.set(size*h*D,size*h*D,1)}
function updSky(){cam.updateMatrixWorld();const e=cam.matrixWorld.elements;skyR.set(e[0],e[1],e[2]);skyUp.set(e[4],e[5],e[6]);skyF.set(-e[8],-e[9],-e[10]);skyGrp.position.copy(cam.position);
const h=Math.tan(cam.fov*Math.PI/360),cp=Math.max(.3,Math.hypot(skyF.x,skyF.z)),H=Math.max(1,cam.position.y+1.15);
skyU.th.value=h;skyU.asp.value=cam.aspect;
/* where the curved sea meets the sky, as a height on screen */
skyU.hz.value=(-skyF.y/cp-2*Math.sqrt(BEND*H/cp))/h;
const d=Math.atan2(skyF.x,skyF.z)-PSI0;skyU.psi.value=Math.atan2(Math.sin(d),Math.cos(d));skyU.time.value=now%3600;
skyU.met.value.set(meteor.u,meteor.y,meteor.dir,meteor.t);
skyPlace(sun,sunU,sunY,.13);skyPlace(sunGlow,sunU,sunY,.36);
const full=WX.type==='fullmoon',hv=skyOf().harvest,y=hv?.25:.3,s=hv?1.3:1;skyPlace(moon,.11,y,(full?.19:.15)*s);skyPlace(moonGlow,.11,y,(full?.55:.4)*s)}
