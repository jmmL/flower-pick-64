/* ===== journal pictures of things that are not flowers, hats or shells =====
   drawArt(canvas, id, have) draws the picture for id and returns true; where there is none it returns false and
   the caller draws its own. have=false gives the flat outline of something not yet found.
   ids: those in FINDS (ngplus.js); 'fish:'+a slug of the fish's name, e.g. 'fish:ornate-wrasse' (reef.js), and
   'fish:crab'. Flowers, carnations included, stay with drawIcon; hats with drawHat; shells with drawShell.
   Every picture is a portrait of a model: the island's own where there is one, else one made here.
   ART holds id -> [make(), light]: make builds the model, turned as it should be seen. */
const ART={};
{const G=()=>new T.Group();
/* turn a model to show it: nodded forward by rx, then turned by ry */
const pose=(o,rx=.25,ry=-.5)=>{const g=G(),h=G();h.add(o);h.rotation.y=ry;g.add(h);g.rotation.x=rx;return g};
/* a copy of something on the island, stood upright at the middle, without its soft shadow */
const copy=src=>{const c=src.clone(true),drop=[];c.visible=true;c.position.set(0,0,0);c.rotation.set(0,0,0);c.scale.set(1,1,1);
c.traverse(o=>{if(o.isSprite||o.userData.ao||(o.material&&o.material.map===aoT))drop.push(o)});drop.forEach(o=>o.parent.remove(o));return c};
const add=(g,geo,m,x=0,y=0,z=0)=>{const o=M(geo,m);o.position.set(x,y,z);g.add(o);return o};
const art=(id,make,light)=>{ART[id]=[make,light]};
const ball=(g,r,c,x,y,z,sx=1,sy=1,sz=1)=>{const o=add(g,Sph(r,16,12),L(c),x,y,z);o.scale.set(sx,sy,sz);return o};
const cyl=(g,r0,r1,h,c,x,y,z,n=20)=>add(g,new T.CylinderGeometry(r0,r1,h,n),L(c),x,y,z);
const box=(g,w,h,d,c,x,y,z)=>add(g,new T.BoxGeometry(w,h,d),L(c),x,y,z);
const tube=(g,pts,r,c,n=20)=>add(g,tubeGeo(pts,r,n),L(c));
const flat=(g,geo,c,x,y,z)=>add(g,geo,L(c,{side:T.DoubleSide}),x,y,z);
const gold=()=>Ph(0xf2c25c,{shininess:120,specular:0xffffff,emissive:0x664400,emissiveIntensity:.3});
const puff=(g,list,c)=>list.forEach(([x,y,r])=>ball(g,r,c,x,y,0,1,1,.6));

/* --- rare sights --- */
art('rainbow',()=>{const g=G();[0xe0584c,0xf2943c,0xf4d040,0x6cc060,0x4a98e0,0x7a64cc].forEach((c,i)=>add(g,new T.TorusGeometry(1-i*.095,.05,10,48,Math.PI),L(c)));
for(const s of[-1,1])puff(g,[[s*.78,.02,.24],[s*1.02,-.04,.18],[s*.56,-.04,.17]],0xffffff);return g},.9);
art('star',()=>{const g=G(),s=add(g,starGeo(.42,.14,5,.52),L(0xffd23c,{emissive:0x664400}),.2,.2,0);s.rotation.z=-.25;
for(const[dx,w,c]of[[0,.13,0xfff0a0],[-.17,.08,0xffc860],[.17,.07,0xff9ac0]])tube(g,[[.1+dx*.5,.1-dx*.6,-.05],[-.25+dx,-.2-dx,-.05],[-.7+dx,-.55-dx*.7,-.05]],w*.35,c);
for(const[x,y,r]of[[-.35,.45,.08],[.62,-.3,.1],[-.75,0,.055]])add(g,starGeo(r,.04),B(0xfff6d0),x,y,0);return pose(g,.1,-.2)});
art('moon',()=>{const g=G();ball(g,.62,0xf4f0d8,0,0,0);for(const[x,y,r]of[[-.2,.22,.14],[.24,.05,.1],[.02,-.28,.17],[-.34,-.12,.07],[.22,.34,.06]]){const z=Math.sqrt(.385-x*x-y*y);const o=ball(g,r,0xd6d0b8,x,y,z-.005);o.scale.z=.12;o.lookAt(x*2,y*2,z*2)}
for(const[x,y,r]of[[-.82,.42,.1],[.8,-.36,.13],[.72,.55,.065]])add(g,starGeo(r,.05,4,.35),B(0xffe27a),x,y,0);return g},.95);
art('snow',()=>{const g=G(),m=L(0xbfe4ff),bar=(x0,y0,a,len,w)=>{const o=add(g,new T.CylinderGeometry(w,w,len,7),m,x0+Math.cos(a)*len/2,y0+Math.sin(a)*len/2,0);o.rotation.z=a-Math.PI/2;add(g,Sph(w*1.5,8,6),L(0xffffff),x0+Math.cos(a)*len,y0+Math.sin(a)*len,0)};
for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/2;bar(0,0,a,.72,.055);for(const[t,l]of[[.32,.24],[.52,.16]])for(const s of[-1,1])bar(Math.cos(a)*t,Math.sin(a)*t,a+s*.9,l,.036)}
add(g,new T.CylinderGeometry(.16,.16,.1,6).rotateX(Math.PI/2),L(0xffffff),0,0,0);return pose(g,.15,-.25)});
art('turtle',()=>pose(copy(TURTLE.g),.75,-.65),.95);
art('opal',()=>{const b=mkButterfly('blue',.5);b.flutter(.1,.3,false);const g=copy(b.g);g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();if(m.material.emissive)m.material.emissive.setHex(0x14385c)}});return pose(g,1.05,.45)});
art('robin',()=>pose(copy(robin),.2,-.85));
/* a ring of red toadstools with the pansy's little face of petals in the middle */
art('ring',()=>{const g=G();cyl(g,1,1.04,.08,0x86b04e,0,-.04,0,32);for(let i=0;i<9;i++){const a=i/9*Math.PI*2,x=Math.sin(a)*.76,z=Math.cos(a)*.76,s=.85+(i%3)*.13;
cyl(g,.05*s,.075*s,.22*s,0xfbf2dc,x,.11*s,z,10);const c=add(g,new T.SphereGeometry(.17*s,16,8,0,Math.PI*2,0,Math.PI*.5),L(0xd8483a),x,.2*s,z);c.scale.y=.8;
for(let k=0;k<4;k++){const b=k*1.7+i;ball(g,.028*s,0xfff6e6,x+Math.sin(b)*.1*s,.305*s,z+Math.cos(b)*.1*s,1,.5,1)}}
const sp=SPI.pansy,h=G();h.add(M(sp.sg,stemM));const hd=G();hd.add(M(sp.hg,sp.pm));hd.position.y=sp.hy;hd.rotation.x=sp.tilt;h.add(hd);h.scale.setScalar(1.1);g.add(h);return pose(g,.55,0)},.9);
art('cat',()=>{catPose(0);return pose(copy(catG),.2,-.7)},1.05);
art('fish',()=>{const was=fishA.visible,at=fishA.position.clone(),r=fishA.rotation.y;fishA.visible=true;fishA.position.set(0,.93,.12);fishA.rotation.y=1.25;const o=copy(fishG);fishA.visible=was;fishA.position.copy(at);fishA.rotation.y=r;return pose(o,.3,.35)},.9);

/* --- garden visitors --- */
const guest=id=>GUESTS.find(v=>v.id===id);
art('butterflies',()=>{const g=G();[['fritillary',-.4,.22,.34,.2],['blue',.42,.02,.28,-.35],['brimstone',-.05,-.42,.26,.5]].forEach(([k,x,y,s,r])=>{const b=mkButterfly(k,s);b.flutter(.1,.4,false);const o=pose(copy(b.g),1.15,r);o.position.set(x,y,0);g.add(o)});return g});
art('bees',()=>{const g=G();[[-.42,.2,1.25,-.7],[.45,.3,.95,.6],[.12,-.36,1.1,-.35]].forEach(([x,y,s,r])=>{const m=copy(bee.g),o=pose(m,.45,r);o.scale.setScalar(s);o.position.set(x,y,0);g.add(o)});return g},.95);
art('moths',()=>{const g=G();[[-.3,.2,.4,.25],[.38,-.22,.3,-.4]].forEach(([x,y,s,r])=>{const b=mkButterfly('white',s);b.flutter(.1,.5,false);const o=pose(copy(b.g),1.15,r);o.position.set(x,y,0);g.add(o)});
add(g,moonGeo(.22,.06),B(0xffe27a),.42,.42,-.1);return g},.92);
art('frog',()=>pose(copy(guest('frog').g),.3,-.45));
art('redbreast',()=>{const g=G();cyl(g,.09,.11,.5,0x8b6b4c,0,-.27,0,10);cyl(g,.12,.12,.05,0xa8855f,0,0,0,10);const r=copy(robin);r.scale.setScalar(1.25);r.position.y=.2;g.add(r);return pose(g,.15,-.75)});
art('bunny',()=>pose(copy(guest('bunny').b),.18,-.5),.95);
art('squirrel',()=>{const s=mkSquirrel('grey');s.set(-.3);s.live(0,2.3,false);return pose(copy(s.g),.15,-.75)});
art('hedgehog',()=>pose(copy(guest('hedgehog').b),.32,-.85));
/* head up and alert, whatever it happens to be doing on the pond */
art('duck',()=>{const a=duckNeck.rotation.x;duckNeck.rotation.x=0;duckBend({head:[0,0,0]});const o=copy(duckG);duckNeck.rotation.x=a;
const g=new T.Group();g.add(o);o.traverse(m=>{if(m.isMesh)m.geometry=m.geometry.clone()});duckBend({head:[a,0,0]});return pose(g,.22,-.75)},.9);

/* --- games and wins --- */
art('golf',()=>{const g=G();cyl(g,.75,.8,.1,0x6fae52,0,-.05,0,32);const e=ball(g,.24,0xfff4dc,-.22,.27,.1,1,1.3,1);e.rotation.z=.12;
for(const[a,y,c]of[[0,.3,0xe8667a],[.7,.42,0x4a78d4],[-.65,.2,0xf2a63c],[.35,.14,0x5cb06c]])ball(g,.05,c,-.22+Math.sin(a)*.22,y,.1+Math.cos(a)*.22,1,1,.45);
cyl(g,.022,.022,1,0xfbf6ee,.34,.5,-.12,8);const f=new T.Shape();f.moveTo(0,0);f.lineTo(.42,-.13);f.lineTo(0,-.28);flat(g,new T.ShapeGeometry(f),0x3f9a5c,.35,.99,-.12);return pose(g,.3,-.2)},.9);
const appleShape=()=>turnedGeo([[.001,-.3,0xc22c2c],[.16,-.36,0xc22c2c],[.34,-.24,0xd83a30],[.42,0,0xe04a38],[.39,.2,0xee6a48],[.27,.32,0xf08a50],[.1,.31,0xe0583c],[.001,.25,0xc23830]],{seg:40,warp:(x,y,z,a)=>{const k=1+.035*Math.cos(a*5);return[x*k,y,z*k]}});
const leafOn=(g,x,y,z,s,rz,c=0x6c9a44)=>{const l=ball(g,.12*s,c,x,y,z,1.7,.55,.3);l.rotation.z=rz;return l};
art('apples',()=>{const g=G();add(g,appleShape(),VC());tube(g,[[0,.25,0],[.02,.4,0],[.08,.48,0]],.025,0x6a4428);leafOn(g,.2,.42,0,1,.4);ball(g,.07,0xfff4e8,-.2,.12,.36,1,1.5,.3).rotation.z=-.5;
for(const[x,s]of[[-.58,.13],[.56,.1],[.66,.06]])ball(g,s,0x7ac0e8,x,-.3+s,.1);return pose(g,.2,-.2)},.9);
art('pumpkin',()=>{const g=G(),o=0xf28a1c;add(g,turnedGeo([[.001,-.34,o],[.3,-.38,o],[.52,-.2,o],[.55,.06,o],[.46,.3,o],[.22,.38,o],[.001,.32,o]],{seg:80,warp:(x,y,z,a)=>{const k=1+.1*(Math.pow(Math.abs(Math.sin(a*4.5)),.6)-.7);return[x*k,y,z*k]},col:(c,a)=>shade(c,.82+.18*Math.pow(Math.abs(Math.sin(a*4.5)),.5))}),VC());
tube(g,[[0,.32,0],[.01,.48,0],[.1,.56,0]],.055,0x6c7a34);const face=(pts,c)=>{const s=new T.Shape();pts.forEach(([x,y],i)=>s[i?'lineTo':'moveTo'](x,y));const m=add(g,new T.ShapeGeometry(s),B(c,{side:T.DoubleSide}));const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,Math.sqrt(Math.max(0,.6*.6-x*x-y*y*.6))+.005)}};
for(const s of[-1,1])face([[s*.09,.05],[s*.2,.2],[s*.31,.05]],0xffe27a);face([[-.3,-.08],[-.15,-.13],[-.08,-.08],[0,-.14],[.08,-.08],[.15,-.13],[.3,-.08],[.17,-.25],[0,-.29],[-.17,-.25]],0xffe27a);return pose(g,.2,-.15)},.9);
art('frogs',()=>{const g=G();[[-.5,0,.9,.5],[0,.24,1.05,0],[.5,0,.9,-.5]].forEach(([x,y,s,r])=>{const f=copy(guest('frog').g);f.scale.setScalar(s);f.position.set(x*1.1,y,y?-.3:0);f.rotation.y=r;g.add(f)});
for(const[x,y]of[[-.55,.85],[.6,.9]]){ball(g,.07,0x4a3a2c,x,y,0,1.25,.95,.7);cyl(g,.015,.015,.3,0x4a3a2c,x+.075,y+.15,0,6);const t=ball(g,.05,0x4a3a2c,x+.12,y+.27,0,1.4,.7,.5);t.rotation.z=-.5}return pose(g,.3,0)});
art('maypole',()=>{const g=G(),was=mpWrap.scale.y;mpWrap.scale.y=1;g.add(copy(maypole));mpWrap.scale.y=was;const cs=[0xe8845f,0xf2c25c,0x6f94d6,0xeea0b8];
for(let i=0;i<8;i++){const a=i/8*Math.PI*2,x=Math.sin(a),z=Math.cos(a);tube(g,[[x*.2,4.7,z*.2],[x*1.1,2.9,z*1.1],[x*2,.5,z*2]],.075,cs[i%4],14)}return pose(g,.2,.2)},.9);
art('fair',()=>{const g=G(),blue=0x3a68d4;for(const s of[-1,1]){const sh=new T.Shape();sh.moveTo(-.13,0);sh.lineTo(.13,0);sh.lineTo(.13,-.7);sh.lineTo(0,-.57);sh.lineTo(-.13,-.7);flat(g,new T.ShapeGeometry(sh),s<0?0x3058b8:0x4a80e0,s*.14,-.12,-.05).rotation.z=s*.28}
for(let i=0;i<18;i++){const a=i/18*Math.PI*2;ball(g,.12,i%2?0x5a90ec:blue,Math.cos(a)*.38,.1+Math.sin(a)*.38,0,1,1,.35)}
add(g,new T.CylinderGeometry(.36,.36,.09,32).rotateX(Math.PI/2),L(0x2a4ca8),0,.1,.02);add(g,new T.CylinderGeometry(.29,.29,.04,32).rotateX(Math.PI/2),L(0xfbf4e2),0,.1,.07);
add(g,starGeo(.2,.04),gold(),0,.1,.09);return pose(g,.1,-.2)},.9);
art('crumble',()=>{const g=G();add(g,turnedGeo([[.001,-.02,0xb8483a],[.5,-.02,0xb8483a],[.66,.26,0xd8604c],[.72,.28,0xf4e8d8],[.69,.32,0xf4e8d8],[.62,.28,0x8a2c50],[.001,.28,0x8a2c50]],{seg:48}),VC());
for(let i=0;i<170;i++){const a=i*2.39996,r=.6*Math.sqrt((i+.5)/170),fruit=i%23===7;const o=add(g,new T.IcosahedronGeometry(fruit?.07:.05+(i%4)*.012,0),L(fruit?(i%2?0x4a2458:0xc23048):[0xe8b058,0xf0c474,0xd89840,0xf6d890][i%4],{flatShading:true}),Math.sin(a)*r,.31+.1*(1-r*r/.36)+(i%3)*.012,Math.cos(a)*r);o.rotation.set(i,i*2,0)}
for(const x of[-.3,.05,.36])tube(g,[[x,.55,0],[x-.06,.7,0],[x+.04,.83,0],[x-.02,.97,0]],.018,0xfbf8f0);return pose(g,.6,-.3)},.9);
art('picnic',()=>{const g=G();for(let i=0;i<5;i++)for(let j=0;j<5;j++)box(g,.3,.03,.3,(i+j)%2?0xfbf0e0:0xd8584c,-.6+i*.3,-.015,-.6+j*.3);
const w=0xb8834c,d=0x8a5c30;add(g,turnedGeo([[.001,0,d],[.34,0,d],...plait([.36,.02],[.44,.36],5,w,d),[.47,.38,d],[.45,.42,w],[.4,.38,d],[.001,.34,d]],{seg:64,col:weaveCol}),VC(),-.1,0,-.05).scale.z=.75;
add(g,new T.TorusGeometry(.34,.045,8,32,Math.PI),L(d),-.1,.4,-.05);const a=add(g,appleShape(),VC(),.45,.2,.3);a.scale.setScalar(.5);
const bread=ball(g,.14,0xe0a85c,-.22,.42,.03,1.7,.9,1);bread.rotation.z=.35;cyl(g,.1,.1,.24,0xd8405c,.12,.44,-.05);cyl(g,.108,.108,.05,0xf2e4c0,.12,.58,-.05);return pose(g,.45,-.35)},.9);
art('stream',()=>{const g=G(),b=mkBeaver();cyl(g,.8,.8,.04,0x58b0e0,0,-.04,0,32);for(const[y,z,r,x]of[[.07,.5,.09,0],[.07,.3,.1,.05],[.21,.42,.075,-.08]]){const l=cyl(g,r,r,1,0x8a5a34,x,y,z,10);l.rotation.z=Math.PI/2;for(const s of[-1,1]){const e=cyl(g,r*.7,r*.7,.02,0xe0b878,x+s*.505,y,z,10);e.rotation.z=Math.PI/2}}
const o=copy(b.g);o.position.set(0,.02,-.15);o.scale.setScalar(1.1);o.rotation.y=-.55;g.add(o);return pose(g,.38,0)},.95);
art('tooth',()=>{const g=G(),m=gold(),{ball:cb,limb}=clay;const geo=clay.mesh([cb([0,.22,0],[.34,.26,.24],0xf2c25c),cb([-.17,.34,0],[.17,.15,.18],0xf2c25c,{k:.08}),cb([.17,.34,0],[.17,.15,.18],0xf2c25c,{k:.08}),limb([-.17,.12,0],[-.2,-.34,0],.15,.055,0xf2c25c,{k:.07}),limb([.17,.12,0],[.2,-.34,0],.15,.055,0xf2c25c,{k:.07})],{cell:.022});
add(g,geo,m);for(const[x,y,r]of[[.45,.45,.13],[-.44,-.05,.09],[.38,-.2,.06]])add(g,starGeo(r,.04,4,.3),B(0xfff6c0),x,y,.1);return pose(g,.1,-.35)},.85);

/* --- secrets --- */
art('cave',()=>{const g=G();for(let i=0;i<9;i++){const a=i*2.4,r=.12+i*.055;const rock=add(g,new T.DodecahedronGeometry(.16+(i%3)*.04,0),L(0x6a6480,{flatShading:true}),Math.sin(a)*r,.02,Math.cos(a)*r*.6);rock.rotation.set(i,i,0)}
[[0,.95,.17,0,0x8ce8ff],[-.3,.62,.13,.45,0xc8a0ff],[.3,.68,.14,-.4,0xa0f0e0],[-.12,.42,.09,.9,0x8ce8ff],[.18,.4,.09,-.95,0xc8a0ff]].forEach(([x,h,w,t,c])=>{const s=G();add(s,new T.CylinderGeometry(w,w*.85,h*.75,6),Ph(c,{flatShading:true,shininess:120,specular:0xffffff,emissive:shade(c,.25)}),0,h*.375,0);add(s,new T.ConeGeometry(w,h*.32,6),Ph(shade(c,1.1),{flatShading:true,shininess:120,specular:0xffffff,emissive:shade(c,.3)}),0,h*.91,0);s.position.x=x;s.rotation.z=t;g.add(s)});return pose(g,.3,-.2)},.85);
art('walled',()=>{const g=G(),st=[0xb8ac98,0xa89a84,0xc8beaa];for(const s of[-1,1])for(let i=0;i<6;i++){box(g,.3,.19,.3,st[(i+(s>0))%3],s*.62,.1+i*.2,0);if(i>2)ball(g,.09+i%2*.02,0x5c9444,s*(.56+(i%2)*.12),.14+i*.2,.15,1,1,.6)}
add(g,new T.TorusGeometry(.62,.13,8,32,Math.PI),L(0xb8ac98),0,1.2,0);for(let i=0;i<13;i++){const a=i/12*Math.PI;ball(g,.085,i%3?0x5c9444:0x74ac4c,Math.cos(a)*.66,1.22+Math.sin(a)*.66,.1,1,1,.6);if(i%3===1)ball(g,.06,i%2?0xf2769c:0xfff0f4,Math.cos(a)*.66,1.24+Math.sin(a)*.66,.18)}
for(let i=0;i<7;i++){const x=-.42+i*.14,h=1.05+Math.sin((i+.5)/7*Math.PI)*.5;box(g,.125,h,.07,i%2?0x3f7a5c:0x46886a,x,h/2,-.06)}for(const y of[.35,.9])box(g,.95,.07,.04,0x2a3a34,0,y,0);
add(g,new T.TorusGeometry(.065,.018,8,20),gold(),.22,.65,.02);return pose(g,.15,-.3)},.9);
art('reef',()=>{const g=G(),red=0xe0563c,br=(p,a,len,r,n)=>{const q=[p[0]+Math.sin(a)*len,p[1]+Math.cos(a)*len,p[2]];tube(g,[p,q],r,red,2);ball(g,r*1.25,n?red:0xfff0e8,...q);if(n){br(q,a-.55,len*.8,r*.75,n-1);br(q,a+.55,len*.8,r*.75,n-1)}};
br([-.28,0,0],-.12,.34,.075,3);for(const[x,h]of[[.34,.62],[.56,.4],[.18,.3]]){cyl(g,.12,.085,h,0xf0b428,x,h/2,.05,12);const o=add(g,new T.CircleGeometry(.085,12).rotateX(-Math.PI/2),B(0x6a4a10),x,h+.002,.05)}
ball(g,.3,0xa88a4c,.05,.02,.2,1.3,.55,1);for(const[x,y,s]of[[-.6,.75,.1],[.55,.95,.075],[.38,1.2,.05]])add(g,new T.TorusGeometry(s,s*.18,8,24),B(0x9ad8ff),x,y,0);
ball(g,1,0xf4e0a0,0,-.06,.05,.82,.09,.5);return pose(g,.3,0)},.9);
art('key',()=>{const g=G(),m=Ph(0xb4682c,{shininess:60,specular:0x886040});add(g,new T.TorusGeometry(.24,.085,12,32),m,-.48,0,0);for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;add(g,Sph(.065,10,8),m,-.48+Math.cos(a)*.31,Math.sin(a)*.31,0)}
const s=add(g,new T.CylinderGeometry(.075,.075,.9,14),m,.18,0,0);s.rotation.z=Math.PI/2;for(const x of[-.17,-.08]){const r=add(g,new T.TorusGeometry(.085,.03,8,20),m,x,0,0);r.rotation.y=Math.PI/2}
add(g,Sph(.085,12,10),m,.64,0,0);add(g,new T.BoxGeometry(.1,.3,.07),m,.53,-.19,0);add(g,new T.BoxGeometry(.1,.2,.07),m,.36,-.14,0);
for(const[x,y]of[[.05,.05],[-.52,.23],[.4,-.04],[-.3,-.16]])ball(g,.035,0x7a3c1c,x,y,.07,1,.8,.5);const o=pose(g,.1,-.3);o.rotation.z=.5;const w=G();w.add(o);return w});
art('chest',()=>{const g=G(),wood=0x9a6236,iron=0x55555e;box(g,1.2,.5,.75,wood,0,.25,0);for(const x of[-.44,.44])box(g,.12,.53,.79,iron,x,.25,0);for(const y of[.02,.48])box(g,1.24,.07,.79,iron,0,y,0);
const lid=G();lid.position.set(0,.52,-.37);lid.rotation.x=-1;g.add(lid);const d=add(lid,new T.CylinderGeometry(.39,.39,1.2,24,1,false,0,Math.PI),L(wood,{side:T.DoubleSide}),0,0,.38);d.rotation.z=Math.PI/2;d.scale.x=.7;
for(const x of[-.44,.44]){const b=add(lid,new T.TorusGeometry(.4,.035,8,24,Math.PI),L(iron),x,0,.38);b.rotation.y=Math.PI/2;b.scale.y=.7}
for(let i=0;i<60;i++){const a=i*2.4,r=Math.sqrt((i+.5)/60);const c=add(g,new T.CylinderGeometry(.075,.075,.025,14),gold(),Math.cos(a)*r*.48,.52+.14*(1-r)+(i%4)*.012,Math.sin(a)*r*.27);c.rotation.set(Math.sin(i)*.5,0,Math.cos(i*1.7)*.5)}
box(g,.2,.22,.06,0xf2c25c,0,.34,.39);ball(g,.035,0x3a241a,0,.34,.43,1,1.4,.4);return pose(g,.4,-.45)},.9);
art('stash',()=>{const g=G(),stone=[0x9b978a,0x857f74];[[0,.13,.52],[.04,.36,.4],[-.03,.56,.35],[.02,.74,.38]].forEach(([x,y,r],i)=>{const o=add(g,new T.DodecahedronGeometry(1,0),L(stone[i%2],{flatShading:true}),x,y,0);o.scale.set(r,i?.14:.2,r);o.rotation.y=i*1.3});
cyl(g,.4,.38,.07,0x6f9a4c,0,.89,0,14);for(let i=0;i<3;i++){const r=add(g,new T.TorusGeometry(.26-i*.02,.045,8,24),L(0x8b6b4c),(i-1)*.02,.95+i*.055,0);r.rotation.x=Math.PI/2}
for(let i=0;i<9;i++){const c=add(g,new T.CylinderGeometry(.1,.1,.03,16),gold(),Math.cos(i*2.4)*.04*Math.sqrt(i)*1.4,.99+i*.02,Math.sin(i*2.4)*.04*Math.sqrt(i)*1.4);c.rotation.set(Math.sin(i)*.4,0,Math.cos(i*1.7)*.4)}
add(g,starGeo(.12,.03,4,.3),B(0xfff6c0),.36,1.35,.1);return pose(g,.3,0)},.9);
art('burrows',()=>{const g=G();cyl(g,.9,.94,.1,0x86b04e,0,-.05,0,32);add(g,turnedGeo([[.62,0,0x8a5c38],[.56,.14,0x9a6a40],[.44,.26,0xa87a4c],[.3,.27,0x8a5c38],[.26,.16,0x5a3a26],[.001,.1,0x24160e]],{seg:40,warp:(x,y,z,a)=>{const k=1+.06*Math.sin(a*7)+.04*Math.sin(a*13);return[x*k,y,z*k]}}),VC());
for(let i=0;i<10;i++){const a=i*1.9;ball(g,.04+(i%3)*.015,0x9a6a40,Math.cos(a)*(.64+(i%2)*.1),.03,Math.sin(a)*(.64+(i%2)*.1))}
for(const[x,z]of[[-.62,-.3],[.66,-.1]]){cyl(g,.014,.014,.34,0x4f8a3c,x,.17,z,6);for(let i=0;i<5;i++){const a=i*1.256;ball(g,.06,0xffffff,x+Math.cos(a)*.07,.35,z+Math.sin(a)*.07,1,.4,1)}ball(g,.04,0xf4b420,x,.37,z)}return pose(g,.65,0)},.9);
art('sue',()=>{const s=mkSquirrel('red');s.set(.35);s.live(0,2.3,false);const g=G();g.add(copy(s.g));const h=new T.Shape();h.moveTo(0,-.11);h.bezierCurveTo(-.2,.02,-.11,.17,0,.07);h.bezierCurveTo(.11,.17,.2,.02,0,-.11);
add(g,new T.ShapeGeometry(h),B(0xf2588a,{side:T.DoubleSide}),.45,1.08,0).scale.setScalar(1.3);return pose(g,.15,-.55)});
art('painting',()=>{const g=G(),wood=0x8b6b4c,leg=(x,z,rx,rz)=>{const o=cyl(g,.035,.035,1.6,wood,x,.75,z,8);o.rotation.set(rx,0,rz)};leg(-.32,.05,0,-.17);leg(.32,.05,0,.17);leg(0,-.3,.34,0);box(g,.9,.07,.12,wood,0,.66,.12);
const c=G();c.position.set(0,1.1,.1);c.rotation.x=-.08;g.add(c);box(c,1.02,.8,.06,0xfffaf0,0,0,0);box(c,.9,.68,.01,0x9ad0f4,0,0,.035);ball(c,.3,0x86b04e,-.2,-.3,.04,1.2,.7,.04);ball(c,.3,0x6c9a44,.24,-.32,.044,1.1,.55,.04);ball(c,.085,0xffd23c,.24,.18,.042,1,1,.1);
for(const[x,y]of[[-.22,-.14],[.02,-.22],[.3,-.18],[-.38,-.26]])ball(c,.035,0xf2769c,x,y,.055,1,1,.4);return pose(g,.1,-.35)},.9);
art('spell',()=>{const g=G(),o=copy(GUS.hats.wizard);o.position.set(0,0,0);g.add(o);
const wand=cyl(g,.035,.045,1,0x6a4428,.78,.35,.2,8);wand.rotation.z=-.55;add(g,starGeo(.17,.07),B(0xffe27a),1.05,.8,.18);
for(const[x,y,r,c]of[[-.75,.9,.11,0xfff0a0],[.55,1.15,.08,0x9ad8ff],[-.6,.25,.07,0xeea0b8],[1.3,.45,.06,0xffe27a]])add(g,starGeo(r,.04,4,.3),B(c),x,y,.2);return pose(g,.2,0)},.9);

/* --- Magnús's games: his console, with the game on its screens --- */
/* a box with rounded corners, from z=0 forward */
const slab=(w,h,d,r)=>{const q=new T.Shape(),x=w/2,y=h/2;q.moveTo(-x+r,-y);q.lineTo(x-r,-y);q.quadraticCurveTo(x,-y,x,-y+r);q.lineTo(x,y-r);q.quadraticCurveTo(x,y,x-r,y);q.lineTo(-x+r,y);q.quadraticCurveTo(-x,y,-x,y-r);q.lineTo(-x,-y+r);q.quadraticCurveTo(-x,-y,-x+r,-y);
return new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:false,curveSegments:8})};
const held=draw=>()=>{const g=G(),shell=0x3f6fb5,scr=[0,1].map(()=>{const c=document.createElement('canvas');c.width=GW;c.height=GH;return c});draw(...scr.map(c=>c.getContext('2d')),2.1);
const half=(y,rx,i)=>{const h=G();h.position.set(0,y,0);h.rotation.x=rx;g.add(h);add(h,slab(1.2,.82,.12,.1),L(shell),0,0,-.06);
const tx=new T.CanvasTexture(scr[i]);tx.magFilter=T.NearestFilter;box(h,i?.8:.92,i?.6:.68,.02,0x22242c,0,0,.07);add(h,new T.PlaneGeometry(i?.73:.84,i?.53:.61),B(0xffffff,{map:tx}),0,0,.083);return h};
half(.4,.12,0);const low=half(-.44,-.45,1);box(low,.13,.045,.03,0x22242c,-.5,.04,.08);box(low,.045,.13,.03,0x22242c,-.5,.04,.08);
for(const[x,y,c]of[[.5,.12,0xe0564a],[.5,-.04,0xf2c25c]])add(low,new T.CylinderGeometry(.048,.048,.04,14).rotateX(Math.PI/2),L(c),x,y,.08);
const hinge=cyl(g,.065,.065,1.05,0x2f558f,0,-.02,-.02,14);hinge.rotation.z=Math.PI/2;return pose(g,.2,-.35)};
art('germ',held(drawGermWar),.9);art('feast',held(drawFeast),.9);art('fp64',held(drawSelf),.9);

/* --- feathers and Professor Hoot's school --- */
const feather=(c,dk,tip)=>()=>{const g=G(),vane=petal(1.3,.46,(u,v)=>{const bar=Math.floor((u*11-Math.abs(v)*2.2)+20)%3===0;return u>.82?tip:Math.abs(v)<.09?dk:bar?mix(c,dk,.42):c},{shape:'point',curl:-.14,cup:.14,nu:28}),p=vane.attributes.position;
/* a couple of nicks in the edge, where the barbs have parted */
for(let i=0;i<p.count;i++){const u=p.getX(i)/1.3,z=p.getZ(i);if((Math.abs(u-.42)<.03&&z>.1)||(Math.abs(u-.64)<.03&&z<-.08))p.setZ(i,z*.45)}vane.computeVertexNormals();
add(g,vane.rotateX(Math.PI/2).translate(-.6,0,0),L(0xffffff,{vertexColors:true,side:T.DoubleSide}),0,0,.01);tube(g,[[-.86,-.015,.03],[-.5,0,.035],[.1,-.03,.04],[.62,-.15,.04]],.02,0xfbf4e4);
for(let i=0;i<6;i++){const s=i%2?1:-1;tube(g,[[-.58+i*.018,0,.02],[-.66+i*.02,s*(.07+i*.008),.02],[-.7+i*.02,s*(.14+(i%3)*.02),.02]],.009,mix(c,0xffffff,.5),6)}
const o=pose(g,.1,-.15);o.rotation.z=.72;const w=G();w.add(o);return w};
art('feather-robin',feather(0xd8583a,0x6a3020,0xf0a060));art('feather-pigeon',feather(0x8a94a8,0x3a4258,0x6aa890),.95);art('feather-duck',feather(0xf4f2ec,0xbcb4a4,0xffffff),.9);art('feather-owl',feather(0x9a7a5a,0x4a3424,0xd8c0a0),.95);
art('grad',()=>{const g=G(),o=copy(HOOT.g);g.add(o);const cap=0x2a2438;cyl(g,.27,.3,.17,cap,0,1.5,0,20);box(g,.74,.055,.74,cap,0,1.61,0).rotation.y=.5;ball(g,.045,0xf2c25c,0,1.65,0);
tube(g,[[0,1.66,0],[.3,1.66,.12],[.4,1.5,.16],[.41,1.34,.16]],.016,0xf2c25c);cyl(g,.035,.055,.12,0xf2c25c,.41,1.29,.16,8);return pose(g,.15,-.35)},.95);

/* --- fish of the reef: each from its own shape and coat --- */
const slug=n=>n.toLowerCase().replace(/[^a-z]+/g,'-');
for(const k of FISH){const id='fish:'+slug(k.n);if(!ART[id])art(id,()=>pose(M(fishGeo(k.len*1.3,k.deep,k.coat,k.tail,k.fin),fishM),.12,Math.PI/2-.35),.92)}
art('fish:crab',()=>pose(copy(crabs[0].g),.55,-.25),.95)}

function drawArt(cv,id,have=true){const a=ART[id];if(!a)return false;drawModel(cv,'art:'+id,a[0],!have,a[1]);return true}
/* on the Finds page something not yet found stays a question mark, so its outline gives nothing away */
{const before=findIcon;findIcon=(c,f,have)=>{if(!have||!drawArt(c,f[0]))before(c,f,have)}}
/* draw what has been found one at a time while the player stands still, so the Finds page opens without a stall */
{let wait=3;const tried=new Set(),spare=document.createElement('canvas');spare.width=spare.height=104;
perFrame.push(dt=>{wait-=dt;if(wait>0||!S.ng||mode!=='play'||Math.hypot(pl.vx,pl.vz)>.05)return;wait=.4;
const f=FINDS.find(f=>notes()[f[0]]&&ART[f[0]]&&!tried.has(f[0]));if(f){tried.add(f[0]);try{drawArt(spare,f[0])}catch(e){console.error(e)}}})}
