/* ===== the Merchant's Cap: New Game+'s prize for beating Gus at haggling (S.badges.tooth marks it won, as before).
   A soft velvet cap with gold embroidery and a very large feather. The velvet and the feather can be changed, at
   the stall or the hatstand. S.q.cap={v,f} indexes VELVETS and CAPFEATHERS: only ever ADD to the ends. ===== */
const VELVETS=[['Burgundy',0x80152f],['Venetian red',0xb0261c],['Sapphire',0x1d3784],['Emerald',0x0f5c40],['Imperial purple',0x4e1f74],['Midnight',0x201c38]];
/* id is a key of S.q.feathers (tutor.js); the first is the one the cap comes with */
const CAPFEATHERS=[['','Peacock plume'],['robin','Robin feather',0xd8583a,0x6a3020,0xf0a060],['pigeon','Pigeon feather',0x8a94a8,0x3a4258,0x6aa890],['duck','Duck feather',0xf4f2ec,0xbcb4a4,0xffffff],['owl','Professor Hoot\u2019s feather',0x9a7a5a,0x4a3424,0xd8c0a0]];
const capLook=()=>({v:0,f:0,...S.q.cap});
const capOwned=()=>!!(S.ng&&S.badges.tooth);
const capFeathers=()=>CAPFEATHERS.map((x,i)=>i).filter(i=>!i||(S.q.feathers&&S.q.feathers[CAPFEATHERS[i][0]]));
const capHat={id:'cap',n:"Merchant's Cap",p:0,d:'Velvet, gold thread and a splendid feather.'};
const capVelvetM=Ph(VELVETS[0][1],{vertexColors:true,side:T.DoubleSide,shininess:8,specular:0x2a1a22}),
 capGoldM=Ph(0xf2c25c,{shininess:110,specular:0xffffff,emissive:0x5a3e00,emissiveIntensity:.45}),capFeatherM=L(0xffffff,{vertexColors:true,side:T.DoubleSide});
recolours(capVelvetM,capGoldM,capFeatherM);

/* the feather is one shape for all of them, so changing it only repaints it, on every copy of the cap at once */
const capFeatherG=new T.BufferGeometry(),CF={nu:44,nv:10};
function capPaint(i){const[id,,c,dk,tip]=CAPFEATHERS[i],C=new T.Color(),out=[];
 for(let a=0;a<=CF.nu;a++){const u=a/CF.nu;for(let b=0;b<=CF.nv;b++){const v=b/CF.nv*2-1,barb=Math.floor(u*22-Math.abs(v)*3+20)%2;
  if(!id){/* a peacock's eye near the tip: midnight blue, turquoise, bronze, then green barbs */
   const e=Math.hypot((u-.74)/.15,v/.72);
   C.setHex(e<.38?0x14185e:e<.66?0x12b4b0:e<.98?0xc8862a:e<1.18?0x2a5a2a:barb?0x2f9a58:0x1d7a62);if(Math.abs(v)<.11&&e>1.18)C.setHex(0xd8c878)}
  else{C.setHex(u>.82?tip:c);if(u<=.82&&Math.abs(v)<.11)C.setHex(dk);else if(u<=.82&&Math.floor(u*11-Math.abs(v)*2.2+20)%3===0)C.lerp(new T.Color(dk),.42)}
  out.push(C.r,C.g,C.b)}}
 capFeatherG.setAttribute('color',new T.Float32BufferAttribute(out,3));capFeatherG.attributes.color.needsUpdate=true}
/* where the quill runs: up from the brooch on his left, then arching back over the top */
const capSpine=new T.CatmullRomCurve3([[.45,.05,.25],[.57,.33,.14],[.56,.66,-.1],[.4,.88,-.45],[.17,.86,-.8]].map(p=>new T.Vector3(...p)));
{const pos=[],idx=[],face=new T.Vector3(1,.1,.42).normalize();
 for(let a=0;a<=CF.nu;a++){const u=a/CF.nu,p=capSpine.getPoint(u),d=capSpine.getTangent(u),across=new T.Vector3().crossVectors(face,d).normalize(),
  w=.21*Math.pow(Math.sin(Math.PI*(u*.9+.06)),.8)*(u<.12?.3+u*5.8:1);
  for(let b=0;b<=CF.nv;b++){const v=b/CF.nv*2-1,nick=(a===19&&v>.5)||(a===30&&v<-.5)?.55:1,q=p.clone().addScaledVector(across,v*w*nick).addScaledVector(face,v*v*.05);
   /* the barbs sweep towards the tip, so the edge is slightly ragged */
   q.addScaledVector(d,Math.abs(v)*(.05+(a%3)*.012));pos.push(q.x,q.y,q.z)}}
 for(let a=0;a<CF.nu;a++)for(let b=0;b<CF.nv;b++){const k=a*(CF.nv+1)+b,n=k+CF.nv+1;idx.push(k,k+1,n,k+1,n+1,n)}
 capFeatherG.setAttribute('position',new T.Float32BufferAttribute(pos,3));capFeatherG.setIndex(idx);capFeatherG.computeVertexNormals();capPaint(0)}

{const h=new T.Group();h.position.set(0,.4,-.01);h.rotation.z=-.1;
 const gold=(geo,x=0,y=0,z=0)=>{const m=M(geo,capGoldM);m.position.set(x,y,z);h.add(m);return m};
 /* the stiff band, and the soft crown that billows over it and slumps to one side */
 h.add(M(turnedGeo([[.4,-.09,0x999999],[.455,-.085,0xcccccc],[.485,-.02,0xeeeeee],[.49,.07,0xffffff],[.455,.1,0xaaaaaa]],{seg:64}),capVelvetM));
 const slump=(x,y,z)=>{const r=Math.hypot(x,z),s=x/(r||1),k=clamp((r-.42)/.2,0,1);return[x*(1+.09*k*Math.max(0,-s)),y+x*.1-k*.05*Math.max(0,-s),z]};
 h.add(M(turnedGeo([[.45,.08,0x888888],[.56,.1,0xaaaaaa],[.64,.17,0xffffff],[.63,.25,0xffffff],[.52,.31,0xeeeeee],[.3,.35,0xeeeeee],[.12,.36,0xeeeeee],[.001,.36,0xeeeeee]],
  {seg:96,warp:(x,y,z,a,i)=>slump(x*(1+(i>1&&i<6?.035*Math.sin(a*9):0)),y,z*(1+(i>1&&i<6?.035*Math.sin(a*9):0))),col:(c,a)=>shade(c,.9+.1*Math.cos(a*9))}),capVelvetM));
 /* embroidery: two gold cords round the band with a running scroll and seed pearls between them */
 for(const[r,y,t]of[[.478,-.055,.014],[.497,.066,.014]])gold(new T.TorusGeometry(r,t,8,72).rotateX(Math.PI/2),0,y,0);
 for(const ph of[0,Math.PI]){const pts=[];for(let i=0;i<=192;i++){const a=i/192*Math.PI*2,r=.497,y=.008+.04*Math.sin(a*16+ph);pts.push(new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r))}
  gold(new T.TubeGeometry(new T.CatmullRomCurve3(pts),192,.008,5))}
 for(let i=0;i<32;i++){const a=(i+.5)/32*Math.PI*2;gold(Sph(.014,6,5),Math.sin(a)*.496,.008,Math.cos(a)*.496)}
 /* rays stitched from the button over the crown, a cord round its widest part, and the button */
 const on=(a,r,y)=>new T.Vector3(...slump(Math.sin(a)*r,y,Math.cos(a)*r));
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;gold(new T.TubeGeometry(new T.CatmullRomCurve3([on(a,.08,.366),on(a+.1,.3,.358),on(a,.52,.318),on(a+.05,.625,.262)]),16,.007,5));
  const s=on(a+.26,.45,.335);gold(starGeo(.035,.008,4,.35).rotateX(-Math.PI/2),s.x,s.y,s.z)}
 {const pts=[];for(let i=0;i<72;i++)pts.push(on(i/72*Math.PI*2,.648,.212));gold(new T.TubeGeometry(new T.CatmullRomCurve3(pts,true),144,.012,6,true))}
 {const b=on(0,0,.375);gold(Sph(.055,12,8),b.x,b.y,b.z).scale.y=.6}
 /* the brooch that holds the feather: a gold rosette with a garnet */
 {const g=new T.Group();g.position.set(.46,.04,.24);g.rotation.y=1.09;h.add(g);
  const disc=M(starGeo(.115,.035,10,.7),capGoldM);g.add(disc);const ring=M(new T.TorusGeometry(.064,.015,8,20),capGoldM);ring.position.z=.042;g.add(ring);
  const jewel=M(new T.OctahedronGeometry(.055,1),Ph(0xc02048,{shininess:140,specular:0xffffff,emissive:0x400818}));jewel.position.z=.045;jewel.scale.z=.6;g.add(jewel)}
 const plume=M(capFeatherG,capFeatherM);h.add(plume);
 gold(new T.TubeGeometry(capSpine,40,.011,6)).position.set(.012,0,.006);
 h.visible=false;shad(h);GUS.head.add(h);weld(h,[plume]);GUS.hats.cap=h;EARS.cap=[.45]}

/* repaint everything, and throw away the little pictures so they are drawn again */
let capShown='';
function capApply(){const{v,f}=capLook(),key=v+'|'+f;if(key===capShown)return;capShown=key;
 capVelvetM.color.setHex(VELVETS[v]?VELVETS[v][1]:VELVETS[0][1]);capPaint(CAPFEATHERS[f]?f:0);delete iconCache['hat:cap'];delete iconCache['art:tooth']}
/* it is never for sale, and only Erika's: it is on the list once she has won it */
function capSync(){const has=capOwned(),i=HAT_LIST.indexOf(capHat);if(has&&i<0)HAT_LIST.push(capHat);else if(!has&&i>=0)HAT_LIST.splice(i,1);
 if(has&&!S.hats.includes('cap')){S.hats.push('cap');return true}return false}
perFrame.push(()=>{if(capSync()){save();if(mode==='play')hint("A Merchant's Cap of your own! It is by the house, on the hatstand.",5)}capApply()});

/* dressing it: the camera comes close, and every choice shows on her head at once */
async function capDress(){if(S.hat!=='cap'){S.hat='cap';applyLook();save();sfx.pop()}
 const was=[camOv,talkCam,pl.ang];talkCam=false;
 /* on a wide screen the list keeps to the left and she stands to the right of it */
 const at=HERO.g.position,tall=innerHeight>innerWidth,side=tall?0:-1.1,c=rvA(at.x,at.z,1.3+side,3.1),to=rvA(at.x,at.z,side,0);
 document.body.classList.add('capdress');
 pl.ang=Math.atan2(c.x-at.x,c.z-at.z)-.3;
 camOv={exact:1,p:new T.Vector3(c.x,at.y+(tall?2.5:2.3),c.z),l:new T.Vector3(to.x,at.y+(tall?1.05:1.3),to.z)};
 const pick=async(q,opts,sel,dots)=>{const p=ask('',q,opts);advance();optIdx=sel;markOpt();
  if(dots)[...$('dopts').children].forEach((b,i)=>{if(dots[i]===undefined)return;const d=document.createElement('i');d.style.cssText=`display:inline-block;width:18px;height:18px;margin-right:8px;border-radius:50%;border:2px solid #f2c25c;vertical-align:-3px;background:${hex(dots[i])}`;b.prepend(d)});
  return p};
 const submenu=async(key,q,ids,name,dots)=>{let sel=Math.max(0,ids.indexOf(capLook()[key]));
  for(;;){const i=await pick(q,ids.map(k=>({t:name(k),r:capLook()[key]===k?'Wearing':''})).concat({t:'Done'}),sel,dots);if(i>=ids.length)return;
   sel=i;S.q.cap={...capLook(),[key]:ids[i]};capApply();save();sfx.sel()}};
 let sel=0;
 for(;;){const l=capLook();sel=await pick(`${VELVETS[l.v][0]} velvet, with ${l.f?CAPFEATHERS[l.f][1].replace(/^(?!Prof)/,'a ').replace(/^a ([A-Z])/,(m,c)=>'a '+c.toLowerCase()):'a peacock plume'}.`,[{t:'Change the velvet'},{t:'Change the feather'},{t:'Done'}],sel);
  if(sel===2)break;
  if(sel===0)await submenu('v','Which velvet?',VELVETS.map((x,i)=>i),i=>VELVETS[i][0],VELVETS.map(x=>x[1]));
  else{const ids=capFeathers();await submenu('f',ids.length<CAPFEATHERS.length?'Which feather? Any you collect will be here too.':'Which feather?',ids,i=>CAPFEATHERS[i][1])}}
 document.body.classList.remove('capdress');[camOv,talkCam]=was}
document.head.appendChild(document.createElement('style')).textContent=`
@media(min-aspect-ratio:1/1){body.capdress #dlg{left:max(12px,env(safe-area-inset-left));transform:none;width:min(360px,44%)}}`;
