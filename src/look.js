/* ===== the look: "tidy the toy box" =====
   Every choice of colour, lettering, button, line, camera and light lives in STYLE, so it is easy to adjust.
   The stylesheet below only arranges them; the plain layout underneath is in head.html. */
{const STYLE={
 font:{family:"'M PLUS Rounded 1c'",load:'M+PLUS+Rounded+1c:wght@700;800',size:18},
 colours:{paper:'#fff8e7',page:'#fbf1d9',card:'#fffdf6',ink:'#3a241a',accent:'#e8845f',heading:'#a4483a',small:'#8a5f26',
  binding:'#8a5b3a',aButton:'#5b8bd8',bButton:'#55a86c',gus:'#a86a36',hoot:'#8066b4'},
 winter:{accent:'#cf5148',heading:'#a83a3c'},
 journal:{hand:"'Caveat'",load:'Caveat:wght@600;700',tape:['rgba(242,194,92,.7)','rgba(134,168,90,.55)','rgba(232,132,95,.55)'],pressed:'saturate(.82) sepia(.12)'},
 counters:{seconds:3.5},/* coins and flowers appear only when they change */
 buttons:{a:74,b:56,ring:5,scale:.88,showJumpLabel:false},
 outline:{on:true,colour:0x3a241a,width:.8,strength:.85},/* width in screen points */
 talk:{portrait:{dist:8.6,side:.9,height:3.3,aim:.25},wide:{dist:6,side:.4,height:2.7,aim:.8}},
 grass:{height:.55,/* a little light of its own by day, so the blades are not black spikes */
  lift:{spring:0x1c2a10,summer:0x26360f,autumn:0x241804,winter:0},ground:{summer:0xdcead8}},
 /* colour wash over the whole picture: saturation, a lift towards white, and a tint */
 grade:{sat:1,lift:0,tint:[1,1,1]},
 light:{glare:.93,bloom:.12,nightBloom:.42,warm:.14,vignette:.35,sun:0xfff0d8,sky:0xf2f0ff,soften:.5}};
const C=STYLE.colours,root=document.documentElement;

const font=document.createElement('link');font.rel='stylesheet';font.href=`https://fonts.googleapis.com/css2?family=${STYLE.font.load}&display=swap`;document.head.appendChild(font);
const hand=font.cloneNode();hand.href=`https://fonts.googleapis.com/css2?family=${STYLE.journal.load}&display=swap`;document.head.appendChild(hand);
const vars=o=>Object.entries(o).map(([k,v])=>`--l-${k}:${v}`).join(';');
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
#bS{font-size:0;width:44px;height:44px;border-radius:50%;background:var(--l-paper);color:var(--l-ink);box-shadow:0 3px 0 var(--l-ink);text-shadow:none}
#bS::after{content:'';position:absolute;left:10px;top:11px;width:20px;height:17px;border-radius:3px;background:linear-gradient(90deg,#c9675e 0 46%,var(--ink) 46% 54%,#c9675e 54%);border:2px solid var(--ink)}
/* while haggling the same button walks away */
.tr:has(#ls:not(:empty)) #bS::after{content:'\\2715';left:0;top:0;width:100%;height:100%;border:0;background:none;font-size:22px;line-height:40px;text-align:center}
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
@media(max-width:360px){.sprigs{display:none}.jc{font-size:16px}.jc .ss{font-size:13px}}
/* mini games and title */
#mgo button{background:var(--l-card);border-color:var(--l-ink)}
#mgo button.sel{border-color:var(--l-accent);box-shadow:0 0 0 3px var(--l-accent)}
.foot{background:var(--l-paper);color:var(--l-ink);border:2px solid var(--l-ink)}
@media(orientation:landscape) and (max-height:500px){.foot{background:none;border:0;color:#fff;text-shadow:var(--ols)}.jp.box{border-width:5px}.sprigs{display:none}.jh h2{font-size:28px}}`;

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

/* ---------- a thin ink line round everything, like the flower art ----------
   Drawn in the last step of the picture from the depth of each pixel, so it costs the same however much is
   in view. A pixel gets ink when something just beside it is much nearer: the line sits outside the shape,
   and flower stems and petals keep their full colour. Needs WebGL2; older phones simply get no lines. */
if(STYLE.outline.on&&post){
 cam.near=1;cam.updateProjectionMatrix();
 Object.assign(compM.uniforms,{tD:{value:null},lPx:{value:new T.Vector2()},lInk:{value:new T.Color(STYLE.outline.colour)},lInkA:{value:STYLE.outline.strength},lNF:{value:new T.Vector2(cam.near,cam.far)}});
 compM.fragmentShader=`uniform sampler2D tD;uniform vec2 lPx,lNF;uniform vec3 lInk;uniform float lInkA;
 float invZ(vec2 p){return (lNF.y-texture2D(tD,p).x*(lNF.y-lNF.x))/(lNF.x*lNF.y);}
 `+compM.fragmentShader.replace('c+=b*k;',`{float a=invZ(vUv),l=invZ(vUv-vec2(lPx.x,0.)),r=invZ(vUv+vec2(lPx.x,0.)),u=invZ(vUv+vec2(0.,lPx.y)),d=invZ(vUv-vec2(0.,lPx.y));
 float near=max(a,max(max(l,r),max(u,d))),step_=(l+r+u+d-4.*a)/near;
 c=mix(c,lInk,smoothstep(.015,.04,step_)*lInkA*(1.-smoothstep(38.,70.,1./near)));}c+=b*k;`);
 compM.needsUpdate=true;
 const targets=mkTargets;mkTargets=()=>{targets();rtMain.depthTexture=new T.DepthTexture(PW,PH,T.UnsignedShortType);compM.uniforms.tD.value=rtMain.depthTexture;
  const w=STYLE.outline.width*R.getPixelRatio();compM.uniforms.lPx.value.set(w/PW,w/PH)};mkTargets();
 /* grass, and petals or leaves on the wing, are drawn last and leave no depth, so they get no lines */
 grassM.depthWrite=false;driftM.forEach(m=>m.depthWrite=false);drift.forEach(d=>d.m.renderOrder=8)}

/* ---------- softer, shorter grass and less glare ---------- */
const grassMesh=scene.children.find(o=>o.material===grassM);
if(grassMesh){grassMesh.scale.y=STYLE.grass.height;grassMesh.renderOrder=8}
onSeason.push(s=>topM.color.setHex(STYLE.grass.ground[s]||0xffffff));
const G=STYLE.light,sunC=new T.Color(G.sun),skyC=new T.Color(G.sky),base=applyTime;
applyTime=t=>{base(t);const day=1-nf;grassM.emissive.setHex(area==='cave'?0:STYLE.grass.lift[season]).multiplyScalar(day);
 if(area==='cave')return;
 brightM.uniforms.th.value=Math.max(brightM.uniforms.th.value,lerp(G.glare,.55,nf));
 compM.uniforms.k.value=Math.min(compM.uniforms.k.value,lerp(G.bloom,G.nightBloom,nf));
 compM.uniforms.warm.value=Math.min(compM.uniforms.warm.value,G.warm);compM.uniforms.vig.value=G.vignette;
 if(season!=='winter'){dl.color.lerp(sunC,G.soften*day);hemi.color.lerp(skyC,.7*G.soften*day)}};}
