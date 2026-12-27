/* ===== the look, applied: every choice it draws on is in style.js =====
   The stylesheet below only arranges them; the plain layout underneath is in head.html. */
{const C=STYLE.colours,root=document.documentElement;

const font=document.createElement('link');font.rel='stylesheet';font.href=`https://fonts.googleapis.com/css2?family=${STYLE.font.load}&display=swap`;document.head.appendChild(font);
const hand=font.cloneNode();hand.href=`https://fonts.googleapis.com/css2?family=${STYLE.journal.load}&display=swap`;document.head.appendChild(hand);
const vars=o=>Object.entries(o).map(([k,v])=>`--l-${k}:${v}`).join(';');
/* the journal button's open book, and the cross that takes its place, drawn so they sit dead centre */
const SVG=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" stroke="${C.ink}" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`,
BOOK=SVG('<path d="M3 11Q14 6 24 12Q34 6 45 11V39Q34 35 24 41Q14 35 3 39Z" fill="#c9554a" stroke-width="3"/><path d="M7 11Q16 8 24 14V36Q16 31 7 33ZM41 11Q32 8 24 14V36Q32 31 41 33Z" fill="'+C.paper+'" stroke-width="2.2"/><path d="M11 17q5-1 9 2M11 23q5-1 9 2" fill="none" stroke="#b79a72" stroke-width="2"/><g fill="#f2a93c" stroke="none"><circle cx="33" cy="17.500" r="2.600"/><circle cx="36.300" cy="20" r="2.600"/><circle cx="35" cy="23.800" r="2.600"/><circle cx="31" cy="23.800" r="2.600"/><circle cx="29.700" cy="20" r="2.600"/></g><circle cx="33" cy="21" r="2" fill="#8a4a24" stroke="none"/>'),
CROSS=SVG('<path d="M16 16L32 32M32 16L16 32" stroke-width="5"/>');
const css=document.createElement('style');document.head.appendChild(css);
css.textContent=`
body{--l-font:${STYLE.font.family},sans-serif}
:root{${vars(C)};--l-a:${STYLE.buttons.a}px;--l-b:${STYLE.buttons.b}px;--l-ring:${STYLE.buttons.ring}px}
body.winter{${vars(STYLE.winter)}}
html,body{font-family:${STYLE.font.family},system-ui,sans-serif;font-weight:800}
.o{text-shadow:0 0 3px var(--ink),0 0 3px var(--ink),0 1px 2px var(--ink)}
/* every panel is the same cream paper with a cocoa line */
.box{--cream:var(--l-ink);--honey:var(--l-heading);background:var(--l-paper);color:var(--l-ink);border:3px solid var(--l-ink);border-radius:24px;box-shadow:0 5px 0 rgba(58,36,26,.35)}
.box button:focus-visible{outline-color:var(--l-accent)}
.box button.sel,#dopts button.sel,#tmenu button.sel{background:rgba(232,132,95,.2)}
#dopts button.sel::before,#tmenu button.sel::before{border-left-color:var(--l-accent)}
/* coins and flowers keep their own chunky look, and only appear when they change */
.tl{opacity:0;transition:opacity .4s}
.tl.show{opacity:1}
.tl.o{text-shadow:var(--ol);font-family:'Lilita One',system-ui,sans-serif;font-weight:400}
/* clock and journal button */
#clock{width:40px;height:40px;border-width:2px;box-shadow:0 0 0 2px var(--ink)}
#hand{height:16px}
#dayl{font-size:12px}
#bS{font-size:0;width:48px;height:48px;min-height:0;padding:0;border:0;border-radius:12px;background:none;box-shadow:none;text-shadow:none}
#bS::after{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,${encodeURIComponent(BOOK)}") center/contain no-repeat;filter:drop-shadow(0 2px 2px rgba(58,36,26,.55))}
#bS:active{transform:translateY(2px)}
/* while haggling the same button walks away */
.tr:has(#ls:not(:empty)) #bS{width:44px;height:44px;border-radius:50%;background:var(--l-paper);box-shadow:0 0 0 2px var(--l-ink),0 4px 0 2px var(--l-ink)}
.tr:has(#ls:not(:empty)) #bS::after{filter:none;background-image:url("data:image/svg+xml,${encodeURIComponent(CROSS)}")}
/* A and B */
.pad{transform:scale(${STYLE.buttons.scale});transform-origin:100% 100%}
.btn{color:var(--l-ink);text-shadow:none;font-weight:800;border:var(--l-ring) solid}
#bA{width:var(--l-a);height:var(--l-a);border-color:var(--l-aButton);box-shadow:0 0 0 2px var(--ink),0 4px 0 2px var(--ink)}
#bB{width:var(--l-b);height:var(--l-b);border-color:var(--l-bButton);box-shadow:0 0 0 2px var(--ink),0 4px 0 2px var(--ink)}
.btn.dim{filter:none;opacity:.55}
.lab{font-size:13px;background:var(--l-paper);color:var(--l-ink);border:2px solid var(--l-ink);border-radius:999px;text-shadow:none;padding:2px 0}
.lab.o{text-shadow:none}
.lab:empty,#lb.quiet{display:none}
#la{bottom:92px}
/* talking */
#dlg{font-size:${STYLE.font.size}px;border-radius:30px;padding:20px 24px}
@media(max-width:600px){#dlg{font-size:${STYLE.font.size-1}px;padding:20px 20px 18px}}
#dtext{text-shadow:none;font-weight:700}
#dname,#dname.g,#dname.h{background:var(--l-accent);color:#fff;border-color:var(--l-ink);border-radius:999px;top:-18px;left:20px;padding:2px 18px}
#dname.g{background:var(--l-gus)}#dname.h{background:var(--l-hoot)}
#dmore{color:var(--l-accent)}
#dopts small{color:var(--l-small)}
.hrow,#streak{color:var(--l-small)}
.meter{background:#e9d8b8}
/* specimen card */
#clat,#cnote,#cstars{color:var(--l-small)}
#cname{color:var(--l-heading)}
/* the journal is a scrapbook: flowers pressed and taped in, with notes in handwriting */
.jp.box{position:relative;background:var(--l-page) repeating-linear-gradient(transparent 0 27px,rgba(138,91,58,.12) 27px 28px);border:8px solid var(--l-binding);border-left-width:14px;border-radius:14px 22px 22px 14px;box-shadow:0 0 0 3px var(--ink),0 8px 0 3px rgba(0,0,0,.25),inset 7px 0 10px -6px rgba(58,36,26,.45)}
.jh h2,#jcount,.jc,#jdet{font-family:${STYLE.journal.hand},cursive;font-weight:700}
.jh h2{font-size:36px;line-height:1;transform:rotate(-1.5deg)}
#jcount{font-size:19px}
.jtabs button,.jf button{border-color:var(--l-ink);border-radius:999px;background:var(--l-paper);box-shadow:0 2px 0 var(--l-ink)}
.jtabs button[aria-pressed=true]{background:var(--l-accent);color:#fff}
#jgrid{padding:8px 4px 4px;gap:12px 10px}
.jc{background:var(--l-card);border:0;border-radius:2px 5px 3px 4px;color:var(--l-ink);box-shadow:0 1px 1px rgba(58,36,26,.3),0 3px 7px rgba(58,36,26,.14);position:relative;font-size:18px;line-height:.95}
.jc:nth-child(3n+1){transform:rotate(-1.6deg)}.jc:nth-child(3n+2){transform:rotate(1.2deg)}.jc:nth-child(3n){transform:rotate(-.5deg)}
.jc::before{content:'';position:absolute;top:-6px;left:50%;width:38px;height:13px;margin-left:-19px;background:${STYLE.journal.tape[0]};transform:rotate(-5deg)}
.jc:nth-child(3n+2)::before{background:${STYLE.journal.tape[1]};transform:rotate(4deg)}.jc:nth-child(3n)::before{background:${STYLE.journal.tape[2]};transform:rotate(-2deg)}
.jc canvas,#jdet .art,.press{filter:${STYLE.journal.pressed} drop-shadow(0 1px 1px rgba(58,36,26,.35))}
.jc canvas:first-child{position:relative}
.jc.sel{background:#fff;box-shadow:0 0 0 2px var(--l-accent),0 4px 8px rgba(58,36,26,.2)}
.jc .st{color:var(--l-small)}
.jc .ss{color:var(--l-small);font-size:15px}
#jdet{border-top:2px dashed rgba(58,36,26,.35);font-size:19px;line-height:1.1}
#jdet b{font-size:25px}
#jdet i{color:var(--l-small);font-family:inherit;font-style:normal;text-decoration:underline;text-underline-offset:3px}
#jdet .art{transform:rotate(-4deg)}
/* two sprigs pressed into the top corner of the page */
.sprigs{position:absolute;right:6px;top:2px;display:flex;pointer-events:none;opacity:.9}
.press{width:46px;height:46px;transform:rotate(14deg)}.press+.press{width:38px;height:38px;margin-left:-14px;margin-top:12px;transform:rotate(-20deg)}
.club{font-family:var(--l-font)}
.bd{border-color:rgba(58,36,26,.35)}
@media(max-width:360px){.sprigs{display:none}.jp.box{padding:10px 10px;gap:6px;border-width:6px;border-left-width:10px}.jh h2{font-size:28px}#jcount{font-size:16px}.jc{font-size:16px}.jc .ss{font-size:13px}#jgrid{min-height:96px}#jdet{font-size:16px;max-height:22vh}#jdet b{font-size:20px}#jdet .art{width:64px;height:64px}}
/* mini games and title */
#mgo button{background:var(--l-card);border-color:var(--l-ink)}
#mgo button.sel{border-color:var(--l-accent);box-shadow:0 0 0 3px var(--l-accent)}
@media(orientation:landscape) and (max-height:500px){.jp.box{border-width:5px}.sprigs{display:none}.jh h2{font-size:28px}}`;

/* the colour wash, added to the last step of the picture so it costs next to nothing */
{const g=STYLE.grade;Object.assign(compM.uniforms,{lSat:{value:g.sat},lLift:{value:g.lift},lTint:{value:new T.Vector3(...g.tint)}});
compM.fragmentShader='uniform float lSat,lLift;uniform vec3 lTint;'+compM.fragmentShader.replace('gl_FragColor=vec4(c,1.);','c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,lSat)*lTint;c=mix(c,vec3(1.),lLift);gl_FragColor=vec4(c,1.);');compM.needsUpdate=true}
/* a couple of found flowers, pressed beside the heading */
{const base=renderJournal,box=document.createElement('div'),head=document.querySelector('.jh');box.className='sprigs';document.querySelector('.jp').appendChild(box);
renderJournal=()=>{base();box.innerHTML='';SP.filter(s=>S.journal[s.id]).slice(-2).forEach(s=>{const c=document.createElement('canvas');c.className='press';c.width=c.height=104;drawIcon(c,s,false);box.appendChild(c)})}}
/* the counters show for a few seconds after a change, and stay up while there is money on the table */
{let seen='',book=null,left=0,shopping=false;const tl=document.querySelector('.tl'),shop=hatShop;
hatShop=async()=>{shopping=true;try{return await shop()}finally{shopping=false}};
perFrame.push(dt=>{const now_=S.coins+'|'+found()+'|'+clover;if(book!==S||mode==='title'){book=S;seen=now_;left=0}else if(now_!==seen){seen=now_;left=STYLE.counters.seconds}
 if(left>0)left-=dt;tl.classList.toggle('show',left>0||shopping||mode==='haggle')})}
/* "Jump" needs no label of its own; other words on B still show */
if(!STYLE.buttons.showJumpLabel){const base=setLabels;setLabels=()=>{base();$('lb').classList.toggle('quiet',labB==='Jump')}}

/* ---------- conversations: closer in, so the faces show ---------- */
const camBase=camTarget,closeUp=()=>!camOv&&talkCam&&(mode==='dialog'||mode==='haggle');
camTarget=()=>{camBase();if(!closeUp())return;
 const k=STYLE.talk[portrait?'portrait':'wide'],m=rvA(BASE.x,BASE.z,.55,.2),c=rvA(m.x,m.z,k.side,k.dist);
 camT.set(c.x,k.height,c.z);lookT.set(m.x,k.aim,m.z)};
/* flowers standing between the camera and the faces step out of the way until the chat is over */
perFrame.push(()=>{const on=closeUp(),m=rvA(BASE.x,BASE.z,.55,.2),o=rv(0,1),r=rv(1,0);
 flowers.forEach(f=>{const x=f.x-m.x,z=f.z-m.z,d=x*o.x+z*o.z,hide=on&&f.st!=='held'&&d>-.3&&d<9&&Math.abs(x*r.x+z*r.z)<3.4;
  if(hide){f.g.visible=false;f.tucked=true}else if(f.tucked){f.g.visible=true;f.tucked=false}})});

/* ---------- an ink line round everything, like the flower art ----------
   Drawn in the last step of the picture from the depth of each pixel, so it costs the same however much is
   in view. A pixel gets ink when something just beside it is much nearer: the line sits outside the shape.
   Flowers mark themselves in the picture's alpha channel (opacity .5 on an opaque material) and get a
   thinner line, so small and dark blooms keep their colour. Things too thin to outline, such as urchin spines
   and seagrass, use opacity 0 and get none: a line round them breaks up into speckles. Needs WebGL2; older phones get no lines. */
const O=STYLE.outline;
if(O.on&&post){
 cam.near=1;cam.updateProjectionMatrix();
 Object.assign(compM.uniforms,{tD:{value:null},lPx:{value:new T.Vector2()},lInk:{value:new T.Color(O.colour)},lInkA:{value:O.strength},lThin:{value:O.thin/O.width},lCrease:{value:O.crease},lNF:{value:new T.Vector2(cam.near,cam.far)},lFade:{value:new T.Vector2(38,70)}});
 compM.fragmentShader=`uniform highp sampler2D tD;/* phones read a sampler at half precision unless told otherwise: the ground turns to stripes */
 uniform vec2 lPx,lNF,lFade;uniform vec3 lInk;uniform float lInkA,lThin,lCrease;
 float invZ(vec2 p){return (lNF.y-texture2D(tD,p).x*(lNF.y-lNF.x))/(lNF.x*lNF.y);}
 `+compM.fragmentShader.replace('c+=b*k;',`{vec2 x=vec2(lPx.x,0.),y=vec2(0.,lPx.y),p=x*lThin,q=y*lThin;
 float a=invZ(vUv),l=invZ(vUv-x),r=invZ(vUv+x),u=invZ(vUv+y),d=invZ(vUv-y),l2=invZ(vUv-p),r2=invZ(vUv+p),u2=invZ(vUv+q),d2=invZ(vUv-q);
 float near=max(a,max(max(l,r),max(u,d))),wide=(l+r+u+d-4.*a)/near,narrow=(l2+r2+u2+d2-4.*a)/near;
 float here=texture2D(tS,vUv).a,around=min(min(texture2D(tS,vUv-x).a,texture2D(tS,vUv+x).a),min(texture2D(tS,vUv+y).a,texture2D(tS,vUv-y).a));
 float bold=max(smoothstep(.014,.03,wide),smoothstep(.0045,.009,abs(narrow))*lCrease*step(.8,here));
 float fine=smoothstep(.015,.04,narrow)*.85;
 if(around>.46)c=mix(c,lInk,mix(fine,bold,step(.8,min(here,around)))*lInkA*(1.-smoothstep(lFade.x,lFade.y,1./near)));}c+=b*k;`);
 compM.needsUpdate=true;
 const targets=mkTargets;mkTargets=()=>{targets();rtMain.depthTexture=new T.DepthTexture(PW,PH,T.UnsignedShortType);compM.uniforms.tD.value=rtMain.depthTexture;
  const w=O.width*R.getPixelRatio();compM.uniforms.lPx.value.set(w/PW,w/PH)};mkTargets();
 /* grass, and petals or leaves on the wing, are drawn last and leave no depth, so they get no lines */
 grassM.depthWrite=false;driftM.forEach(m=>m.depthWrite=false);drift.forEach(d=>d.m.renderOrder=8);
 /* nor do leaves lying or falling: a line round every one would compete with the flowers */
 scene.traverse(m=>{if(m.userData.litter){m.material=m.material.clone();m.material.depthWrite=false;m.renderOrder=7}});
 /* flowers ask for the thin line. Their journal pictures are drawn from the same materials, so those stay solid */
 const petals=[stemM,...SP.map(s=>s.pm)],mark=v=>petals.forEach(m=>m.opacity=v),icon=iconArt;
 iconArt=s=>{mark(1);try{return icon(s)}finally{mark(.5)}};mark(.5)}

/* ---------- softer, shorter grass, and two clear tones of light ---------- */
scene.children.filter(o=>o.material===grassM).forEach(m=>{m.scale.y=STYLE.grass.height;m.renderOrder=8});
R.shadowMap.type=T.PCFShadowMap;dl.shadow.radius=2;
/* A shadow is crisp where it leaves the ground and softer the further it falls from what throws it: look for
   what is in the way (12 reads), then blur by how far off it is (20 more, only near a shadow). Sun only: the
   cave lamp sets the radius to 1 and keeps the plain edge, as its depths are not on an even scale. */
{const C=T.ShaderChunk,head='float getShadow(',branch='#if defined( SHADOWMAP_TYPE_PCF )',S=STYLE.shadow,n=v=>v.toFixed(4);
let src=C.shadowmap_pars_fragment;const i=src.indexOf(head),j=src.indexOf(branch,i);
if(i>=0&&j>i)C.shadowmap_pars_fragment=(src.slice(0,i)+`vec2 spread(int k,float count){float r=sqrt((float(k)+.5)/count),a=float(k)*2.39996;return r*vec2(cos(a),sin(a));}
`+src.slice(i,j)+`#if defined( SHADOWMAP_TYPE_PCF )
 if(${MID?'false&&':''}shadowRadius>1.5){float sum=0.,cnt=0.;for(int k=0;k<12;k++){float d=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+spread(k,12.)*${n(S.widest)}));if(d<shadowCoord.z){sum+=d;cnt+=1.;}}
  if(cnt>0.){float r=clamp((shadowCoord.z-sum/cnt)*${n(S.grow)},.7/shadowMapSize.x,${n(S.widest)}),v=0.;
   for(int k=0;k<20;k++)v+=texture2DCompare(shadowMap,shadowCoord.xy+spread(k,20.)*r,shadowCoord.z-r*.02);shadow=v/20.;}
  return shadow;}
#endif
`+src.slice(j))
 /* the depths in the shadow map need reading at full precision, or a phone sees steps (see tD below) */
 .replace(/(uniform |[(] ?)sampler2D (directionalShadowMap|depths|shadowMap)\b/g,'$1highp sampler2D $2')}
const G=STYLE.light,K=STYLE.cel,sunC=new T.Color(G.sun),skyC=new T.Color(G.sky),snowSkyC=new T.Color(G.snowSky),snowBounceC=new T.Color(G.snowBounce),base=applyTime;
applyTime=t=>{base(t);const day=1-nf;grassM.emissive.setHex(area==='cave'?0:STYLE.grass.lift[season]).multiplyScalar(day);
 /* a little light of their own by day, so the shaded side of a purple flower is still purple */
 SP.forEach(s=>{if(!s.glow)s.pm.emissive.setHex(s.col).multiplyScalar(area==='cave'?.18:.08+.1*nf+K.flowerLift*day)});
 compM.uniforms.lSat.value=area==='cave'?STYLE.grade.sat:K.saturation;
 /* fog swallows the ink lines too, or distant things turn into a drawing on white paper */
 if(compM.uniforms.lFade){const f=scene.fog,top=area==='top';compM.uniforms.lFade.value.set(top?38*f.near/34:38,top?70*f.far/95:70)}
 if(area==='cave')return;
 brightM.uniforms.th.value=Math.max(brightM.uniforms.th.value,lerp(G.glare,.55,nf));
 compM.uniforms.k.value=Math.min(compM.uniforms.k.value,lerp(G.bloom,G.nightBloom,nf));
 compM.uniforms.warm.value=Math.min(compM.uniforms.warm.value,G.warm);compM.uniforms.vig.value=G.vignette;
 /* the flat shaded side gets light it did not have before, so the lamps are turned down to match */
 const dim=lerp(1,G.nightDim,nf);hemi.intensity*=lerp(1,K.hemi,day)*dim;dl.intensity*=lerp(1,K.sun,day)*dim;fill.intensity*=K.fill*dim;
 if(season!=='winter'){dl.color.lerp(sunC,G.soften*day);hemi.color.lerp(skyC,.7*G.soften*day)}
 /* cloud by day moves some of the sun's light to the whole sky, and the soft shadows under things deepen */
 const veil=overcast()*daylight(t);shadowM.opacity=1+G.cloudContact*veil;
 if(veil>0){const moved=dl.intensity*G.cloudSoften*veil;dl.intensity-=moved;hemi.intensity+=moved;
  /* snow sends light back up, so it reads as white and not as concrete */
  if(season==='winter'){hemi.intensity*=1+G.snowLift*veil;hemi.color.lerp(snowSkyC,.5*veil);hemi.groundColor.lerp(snowBounceC,.5*veil)}}};}
