/* ===== actors ===== */
const furM=L(0xb67d4e),furL=L(0xc8925e),creamM=L(0xf4dfc0),eyeM=Ph(0x2a1c16,{shininess:100,specular:0xffffff});
const HAT_LIST=[{id:'party',n:'Party Hat',p:25,d:'For celebrating a good deal.'},{id:'beret',n:'Beret',p:40,d:'Very artistic. Very French.'},{id:'pith',n:'Explorer Helmet',p:60,d:'Proper naturalist gear.'},{id:'prop',n:'Propeller Cap',p:80,d:'It spins when you run!'},{id:'top',n:'Top Hat',p:120,d:'For serious negotiations.'},{id:'wizard',n:'Wizard Hat',p:150,d:'Mysterious and pointy.'},{id:'crown',n:'Bargain Crown',p:300,d:'For the king of haggling.'}];
function mkGus(){const A={kind:'gus',name:'Gus'},g=new T.Group(),b=new T.Group();g.add(b);A.g=g;A.b=b;
const body=M(Sph(.62,24,18),furM);body.scale.set(1,1.02,.95);body.position.y=.72;b.add(body);
const belly=M(Sph(.46,20,14),creamM);belly.scale.z=.5;belly.position.set(0,.64,.38);b.add(belly);
const head=new T.Group();head.position.y=1.38;b.add(head);A.head=head;head.add(M(Sph(.5,24,18),furM));
const muz=M(Sph(.26,18,12),creamM);muz.scale.set(1.25,.85,.8);muz.position.set(0,-.1,.38);head.add(muz);
for(const s of[-1,1]){const pc=M(Sph(.2,14,10),furL);pc.position.set(s*.28,-.13,.26);head.add(pc);
const e=M(Sph(.075,12,10),eyeM);e.scale.set(1,1.25,.6);e.position.set(s*.18,.1,.43);head.add(e);const gl=M(Sph(.025,6,4),B(0xffffff));gl.position.set(s*.18+.025,.14,.48);head.add(gl);
const ear=M(Sph(.12,12,8),furM);ear.scale.z=.55;ear.position.set(s*.35,.34,0);head.add(ear);const ei=M(Sph(.06,8,6),L(0xe9a49a));ei.scale.z=.4;ei.position.set(s*.35,.34,.06);head.add(ei);
const ck=M(Sph(.07,8,6),L(0xec9c8c,{transparent:true,opacity:.75}));ck.scale.z=.35;ck.position.set(s*.36,-.06,.36);head.add(ck);
const wh=M(new T.CylinderGeometry(.006,.006,.3,3),B(0x5a4030));wh.rotation.z=Math.PI/2+s*.15;wh.position.set(s*.42,-.12,.44);head.add(wh)}
const nose=M(Sph(.075,12,8),Ph(0x6b3b2e,{shininess:60}));nose.position.set(0,-.02,.6);head.add(nose);
A.toothM=Ph(0xfffbf2,{shininess:40});const tooth=M(new T.BoxGeometry(.13,.12,.03),A.toothM);tooth.position.set(0,-.28,.56);head.add(tooth);
const tl=M(new T.BoxGeometry(.012,.12,.035),B(0x4a3226));tl.position.set(0,-.28,.57);head.add(tl);
A.hats={};const hatAdd=(id,o)=>{o.visible=false;head.add(o);A.hats[id]=o};
{const h=new T.Group();h.position.set(0,.36,-.02);h.rotation.z=.12;h.add(M(new T.CylinderGeometry(.74,.74,.07,24),L(0xecd08a)));const cr=M(new T.CylinderGeometry(.36,.42,.36,18),L(0xecd08a));cr.position.y=.19;h.add(cr);const bd=M(new T.CylinderGeometry(.43,.43,.1,18),L(0xc9675e));bd.position.y=.07;h.add(bd);const hf=M(Sph(.11,10,8),L(0xe9a0bd));hf.position.set(.38,.14,.18);h.add(hf);hatAdd('straw',h)}
{const h=new T.Group();h.position.y=.18;h.add(M(new T.SphereGeometry(.47,20,12,0,Math.PI*2,0,Math.PI*.5),L(0xcf5148)));const bb=M(new T.CylinderGeometry(.48,.48,.14,20),L(0xfbf8f2));bb.position.y=.02;h.add(bb);const pp=M(Sph(.14,12,8),L(0xfbf8f2));pp.position.y=.5;h.add(pp);hatAdd('beanie',h)}
{const h=new T.Group(),bl=L(0x2a2430);h.position.y=.4;h.add(M(new T.CylinderGeometry(.55,.55,.05,24),bl));const c=M(new T.CylinderGeometry(.33,.33,.6,20),bl);c.position.y=.3;h.add(c);const bd=M(new T.CylinderGeometry(.335,.335,.1,20),L(0xc4523f));bd.position.y=.08;h.add(bd);h.rotation.z=-.1;hatAdd('top',h)}
{const h=new T.Group(),k=L(0xd8c89a);h.position.y=.22;const d=M(new T.SphereGeometry(.5,20,12,0,Math.PI*2,0,Math.PI*.5),k);h.add(d);const br=M(new T.CylinderGeometry(.72,.72,.04,24),k);br.position.y=.02;h.add(br);const bd=M(new T.CylinderGeometry(.505,.505,.08,20),L(0x8a6a44));bd.position.y=.06;h.add(bd);hatAdd('pith',h)}
{const h=new T.Group();h.position.set(.05,.36,0);h.rotation.z=-.3;const d=M(Sph(.48,20,12),L(0x8a4a6a));d.scale.y=.28;h.add(d);const st=M(new T.CylinderGeometry(.03,.03,.1,6),L(0x8a4a6a));st.position.y=.14;h.add(st);hatAdd('beret',h)}
{const h=new T.Group();h.position.y=.2;const sT=ctex(64,16,c=>{['#e05050','#f2c25c','#4a78d4','#3f9a5c'].forEach((col,i)=>{c.fillStyle=col;c.fillRect(i*16,0,16,16)})});h.add(M(new T.SphereGeometry(.48,20,12,0,Math.PI*2,0,Math.PI*.5),L(0xffffff,{map:sT})));const vis=M(new T.CylinderGeometry(.3,.3,.03,16,1,false,0,Math.PI),L(0x4a78d4));vis.position.set(0,.02,.32);vis.rotation.y=-Math.PI/2;h.add(vis);
const pr=new T.Group();pr.position.y=.56;const bl=M(new T.BoxGeometry(.7,.02,.1),L(0xf2c25c));pr.add(bl);const bl2=bl.clone();bl2.rotation.y=Math.PI/2;pr.add(bl2);const ax=M(new T.CylinderGeometry(.025,.025,.12,6),L(0x888888));ax.position.y=-.06;pr.add(ax);h.add(pr);A.prop=pr;hatAdd('prop',h)}
{const h=new T.Group(),bl=L(0x4a5ab0);h.position.y=.32;h.add(M(new T.CylinderGeometry(.66,.66,.04,24),bl));const c=M(new T.ConeGeometry(.42,1.1,20),bl);c.position.y=.55;c.rotation.z=-.15;h.add(c);for(let i=0;i<6;i++){const s=M(new T.OctahedronGeometry(.05,0),B(0xffe080));s.position.set(Math.cos(i*1.1)*.3*(1-i/8),.25+i*.12,Math.sin(i*1.1)*.3*(1-i/8));h.add(s)}hatAdd('wizard',h)}
{const h=new T.Group();h.position.set(-.08,.32,0);h.rotation.z=.2;const t=stripeT(['#f2c25c','#e8845f','#6f94d6']);const c=M(new T.ConeGeometry(.28,.7,20),L(0xffffff,{map:t}));c.position.y=.35;h.add(c);const pp=M(Sph(.08,10,8),L(0xfff6e6));pp.position.y=.72;h.add(pp);hatAdd('party',h)}
{const h=new T.Group(),gold=Ph(0xf2c25c,{shininess:120,specular:0xffffff,emissive:0x664400,emissiveIntensity:.3});h.position.y=.38;const c=M(new T.CylinderGeometry(.42,.4,.24,20,1,true),gold);c.material.side=T.DoubleSide;h.add(c);for(let i=0;i<6;i++){const a=i/6*Math.PI*2,p=M(new T.ConeGeometry(.08,.2,6),gold);p.position.set(Math.cos(a)*.41,.2,Math.sin(a)*.41);h.add(p);const gm=M(Sph(.045,8,6),Ph([0xe04050,0x4a78d4,0x3f9a5c][i%3],{shininess:120,specular:0xffffff}));gm.position.set(Math.cos(a)*.42,0,Math.sin(a)*.42);h.add(gm)}hatAdd('crown',h)}
const scarf=wi(M(new T.TorusGeometry(.44,.11,10,24),L(0x4f8a62)));scarf.rotation.x=Math.PI/2;scarf.position.y=1.05;b.add(scarf);
const stail=wi(M(new T.BoxGeometry(.18,.45,.08),L(0x4f8a62)));stail.position.set(.22,.82,.42);stail.rotation.z=.2;b.add(stail);
A.arms=[];A.feet=[];
for(const s of[-1,1]){const a=M(Sph(.14,12,10),furL);a.position.set(s*.58,.95,.18);b.add(a);A.arms.push(a);const f=M(Sph(.17,12,8),L(0x8e5c3a));f.scale.set(1,.6,1.4);f.position.set(s*.27,.11,.05);b.add(f);A.feet.push(f)}
const gtail=M(Sph(.11,8,6),furM);gtail.position.set(0,.36,-.6);b.add(gtail);
const satch=M(new T.BoxGeometry(.32,.3,.18),L(0x9a6c44));satch.position.set(.62,.62,-.05);satch.rotation.z=.15;b.add(satch);
const strap=M(new T.TorusGeometry(.5,.035,6,24),L(0x7a5236));strap.rotation.set(0,Math.PI/2,.7);strap.position.set(.05,.95,0);b.add(strap);
A.badge=new T.Group();A.badgeM=Ph(0x86a85a,{shininess:90,specular:0xffffff});const bd=M(new T.CylinderGeometry(.11,.11,.04,16),A.badgeM);bd.rotation.x=Math.PI/2;A.badge.add(bd);const bs=M(new T.OctahedronGeometry(.06,0),B(0xfff6e6));bs.scale.z=.3;bs.position.z=.03;A.badge.add(bs);A.badge.position.set(-.26,.98,.52);A.badge.rotation.x=-.25;b.add(A.badge);
A.held=new T.Group();A.held.position.set(0,2.45,0);b.add(A.held);
A.shadow=blob(.75);shad(g);g.traverse(m=>{if(m.isMesh&&m.material.transparent)m.castShadow=false});
scene.add(g);return A}
const GUS=mkGus();

const kSkin=L(0xf7d6bc),hairM=L(0xf0d27c),shoeM=L(0x7a5a44);
const legG=new T.CylinderGeometry(.09,.09,.5,10).translate(0,-.25,0),armG=new T.CylinderGeometry(.075,.07,.5,10).translate(0,-.25,0);
function mkKid(o){const g=new T.Group(),b=new T.Group();g.add(b);
const legs=[];for(const sx of[-1,1]){const lg=new T.Group();lg.position.set(sx*.13,.58,0);lg.add(M(legG,o.legM||kSkin));const sh=M(Sph(.13,10,8),shoeM);sh.scale.set(1,.6,1.4);sh.position.set(0,-.52,.05);lg.add(sh);b.add(lg);legs.push(lg)}
if(o.girl){const d=M(new T.CylinderGeometry(.22,.5,.75,18),o.topM);d.position.y=.85;b.add(d);const col=M(new T.CylinderGeometry(.24,.24,.08,18),L(0xfff6e6));col.position.y=1.2;b.add(col)}
else{const t=M(new T.CylinderGeometry(.3,.33,.55,18),o.topM);t.position.y=.98;b.add(t);const st=M(new T.CylinderGeometry(.305,.33,.1,18),o.stripeM);st.position.y=.98;b.add(st);const pn=M(new T.CylinderGeometry(.33,.34,.25,18),o.botM);pn.position.y=.64;b.add(pn)}
const arms=[];for(const sx of[-1,1]){const ag=new T.Group();ag.position.set(sx*(o.girl?.25:.34),1.2,0);ag.add(M(armG,o.topM));const hd=M(Sph(.08,10,8),kSkin);hd.position.y=-.52;ag.add(hd);ag.rotation.z=sx*.15;b.add(ag);arms.push(ag)}
const hd=new T.Group();hd.position.y=1.62;b.add(hd);hd.add(M(Sph(.4,24,18),kSkin));
const hair=M(new T.SphereGeometry(.43,24,14,0,Math.PI*2,0,Math.PI*.56),hairM);hair.rotation.x=-.4;hair.position.set(0,.03,-.03);hd.add(hair);
const bang=M(Sph(.22,14,8),hairM);bang.scale.set(1.5,.45,.75);bang.position.set(0,.27,.27);hd.add(bang);
for(const sx of[-1,1]){const e=M(Sph(.05,10,8),eyeM);e.scale.y=1.4;e.position.set(sx*.14,.02,.37);hd.add(e);const gl=M(Sph(.016,6,4),B(0xffffff));gl.position.set(sx*.14+.015,.05,.41);hd.add(gl);const c=M(Sph(.06,8,6),L(0xf0a4a0,{transparent:true,opacity:.7}));c.scale.z=.3;c.position.set(sx*.24,-.08,.32);hd.add(c);
if(o.girl){const p=M(Sph(.15,12,10),hairM);p.scale.set(.85,1.25,.85);p.position.set(sx*.43,-.06,-.08);hd.add(p);const bw=su(M(Sph(.07,8,6),L(0xe98aa0)));bw.scale.x=1.8;bw.position.set(sx*.38,.1,-.05);hd.add(bw)}}
if(!o.girl)for(let i=0;i<3;i++){const t=M(new T.ConeGeometry(.08,.22,8),hairM);t.position.set((i-1)*.12,.42,-.05);t.rotation.z=(1-i)*.4;hd.add(t)}
const mouth=M(Sph(.06,8,6),B(0x8a4a3a));mouth.scale.set(1.3,.45,.5);mouth.position.set(0,-.15,.37);hd.add(mouth);
const hb=wi(new T.Group());hb.position.y=.12;hd.add(hb);hb.add(M(new T.SphereGeometry(.44,20,12,0,Math.PI*2,0,Math.PI*.5),o.hatM));const hbb=M(new T.CylinderGeometry(.45,.45,.12,20),L(0xfbf8f2));hbb.position.y=.02;hb.add(hbb);const hp=M(Sph(.12,10,8),L(0xfbf8f2));hp.position.y=.48;hb.add(hp);
const sc=wi(M(new T.TorusGeometry(.26,.08,8,18),o.scarfM));sc.rotation.x=Math.PI/2;sc.position.y=1.25;b.add(sc);
const crown=new T.Group();{const r=M(new T.TorusGeometry(.4,.05,8,24),L(0x6f9a4c));r.rotation.x=Math.PI/2;crown.add(r);const FC=[0xe0604c,0xf2c94c,0x6f94d6,0xf8f2e4,0xb87ab8,0xeea0b8];for(let i=0;i<12;i++){const a=i/12*Math.PI*2,f=M(Sph(.075,10,8),L(FC[i%6]));f.position.set(Math.cos(a)*.4,.03,Math.sin(a)*.4);crown.add(f);const c=M(Sph(.03,6,4),L(0xf2c25c));c.position.set(Math.cos(a)*.45,.06,Math.sin(a)*.45);crown.add(c)}crown.position.y=.3;crown.rotation.x=-.2;crown.visible=false;hd.add(crown)}
const ros=new T.Group();{const d=M(new T.CylinderGeometry(.11,.11,.04,16),L(0x4a78d4));d.rotation.x=Math.PI/2;ros.add(d);const c=M(new T.CylinderGeometry(.05,.05,.05,12),L(0xf2c25c));c.rotation.x=Math.PI/2;c.position.z=.02;ros.add(c);for(const sx of[-1,1]){const t=M(new T.BoxGeometry(.06,.18,.02),L(0x4a78d4));t.position.set(sx*.04,-.14,0);t.rotation.z=sx*.25;ros.add(t)}ros.position.set(-.16,1.08,.32);ros.visible=false;b.add(ros)}
const hold=new T.Group();hold.position.set(0,1.05,.42);b.add(hold);
const shadow=blob(.55,0,0,g);g.scale.setScalar(o.s);shad(g);g.traverse(m=>{if(m.isMesh&&m.material.transparent)m.castShadow=false});scene.add(g);
return Object.assign({kind:'kid',g,b,legs,arms,hd,mouth,hold,crown,ros,shadow,x:o.bx,z:o.bz,ang:0,ph:0,st:'base',talk:0,hop:0,pout:0},o)}
const mTop=L(0x86a85a),mStr=L(0xfff3dc),mBot=L(0x5f6f92),eTop=L(0xec9ea0);
const MAG=mkKid({name:'Magnús',s:1.18,topM:mTop,stripeM:mStr,botM:mBot,hatM:L(0x4f8a62),scarfM:L(0xcf5148),bx:rvA(BASE.x,BASE.z,-.9,-.3).x,bz:rvA(BASE.x,BASE.z,-.9,-.3).z});
const ERI=mkKid({name:'Erika',s:.95,girl:1,topM:eTop,hatM:L(0xe9a0bd),scarfM:L(0xfff3dc),legM:L(0xf3e3d0),bx:rvA(BASE.x,BASE.z,.5,.4).x,bz:rvA(BASE.x,BASE.z,.5,.4).z});
Object.assign(GUS,{x:ERI.bx,z:ERI.bz,bx:ERI.bx,bz:ERI.bz,ang:0,ph:0,st:'base',talk:0,hop:0,pout:0});
const DOOR=cot(0,2.4),TALK=rvA(BASE.x,BASE.z,2.0,.7);

/* bunnies */
const bunM=L(0xc9a27e),bunL=L(0xf6efe4),buns=[];
for(let n=0;n<2;n++){const g=new T.Group(),b=new T.Group();g.add(b);
const bd=M(Sph(.38,18,14),bunM);bd.scale.set(1,.85,1.2);bd.position.y=.36;b.add(bd);const hd=M(Sph(.27,18,14),bunM);hd.position.set(0,.7,.32);b.add(hd);
for(const s of[-1,1]){const ear=M(Sph(.1,10,8),bunM);ear.scale.set(.9,3.2,.55);ear.position.set(s*.11,1.08,.24);ear.rotation.z=s*-.18;b.add(ear);const ein=M(Sph(.06,8,6),L(0xf0b8b8));ein.scale.set(.7,2.6,.4);ein.position.set(s*.11,1.08,.28);ein.rotation.z=s*-.18;b.add(ein);const e=M(Sph(.04,8,6),eyeM);e.position.set(s*.12,.75,.55);b.add(e)}
const nz=M(Sph(.05,8,6),B(0xe99aa0));nz.position.set(0,.67,.59);b.add(nz);const tl2=M(Sph(.12,10,8),bunL);tl2.position.set(0,.42,-.46);b.add(tl2);
const rib=new T.Group();b.add(rib);
blob(.45,0,0,g);shad(g);scene.add(g);buns.push({g,b,x:n?12:-14,z:n?-12:12,tx:0,tz:0,t:0,ph:0,run:0,st:'wander',ang:0})}

/* bee */
const bee={g:new T.Group(),on:false,x:0,y:2,z:0,tgt:null,t:30,st:'off',wing:[]};
{const b=bee.g;const bd=M(Sph(.16,14,10),L(0xf2c94c));bd.scale.set(1,.9,1.3);b.add(bd);for(const z of[-.06,.1]){const s=M(new T.TorusGeometry(.14,.035,6,16),L(0x3a241a));s.position.z=z;s.scale.set(1,.9,1);b.add(s)}
const h=M(Sph(.1,10,8),L(0x3a241a));h.position.z=.22;b.add(h);for(const s of[-1,1]){const w=M(Sph(.12,10,6),Ph(0xeef6ff,{transparent:true,opacity:.6,shininess:100,specular:0xffffff}));w.scale.set(1,.15,.6);w.position.set(s*.12,.13,0);b.add(w);bee.wing.push(w)}
b.visible=false;scene.add(b)}
/* visitors: Opal butterfly (summer) and robin (winter) */
const vis={on:false,st:'off',t:20,f:null,x:0,y:3,z:0};
const opal=new T.Group(),robin=new T.Group();
{const wM=Ph(0x9ad8ff,{side:T.DoubleSide,shininess:120,specular:0xffffff,emissive:0x4060a0,emissiveIntensity:.3}),wg=new T.PlaneGeometry(.5,.42).translate(.26,0,0);const a=M(wg,wM),b=M(wg,wM.clone());b.material.color.setHex(0xe0b0ff);b.scale.x=-1;a.material.color.setHex(0xa0e8ff);opal.add(a,b);const bd=M(new T.CylinderGeometry(.03,.03,.32,6),L(0x3a2a40));bd.rotation.x=Math.PI/2;opal.add(bd);opal.userData.w=[a,b];opal.visible=false;scene.add(opal)}
{const bd=M(Sph(.18,14,10),L(0x8a6448));bd.scale.set(.9,.9,1.2);robin.add(bd);const br=M(Sph(.13,12,8),L(0xd8583a));br.position.set(0,-.02,.1);robin.add(br);const hd=M(Sph(.11,12,8),L(0x8a6448));hd.position.set(0,.12,.14);robin.add(hd);const bk=M(new T.ConeGeometry(.03,.1,6),L(0xe8b040));bk.rotation.x=Math.PI/2;bk.position.set(0,.11,.27);robin.add(bk);for(const s of[-1,1]){const e=M(Sph(.02,6,4),eyeM);e.position.set(s*.06,.15,.22);robin.add(e)}const tl=M(new T.BoxGeometry(.1,.02,.18),L(0x6a4a38));tl.position.set(0,.02,-.22);tl.rotation.x=-.4;robin.add(tl);robin.visible=false;scene.add(robin)}
/* Professor Hoot */
const OWL=new T.Group();
{const fM=L(0x9a7a5a),cM=L(0xe8d8b8);const bd=M(Sph(.45,18,14),fM);bd.scale.set(1,1.15,.9);bd.position.y=.5;OWL.add(bd);const bl=M(Sph(.32,14,10),cM);bl.scale.set(1,1.1,.5);bl.position.set(0,.45,.26);OWL.add(bl);
for(const s of[-1,1]){const ring=M(Sph(.17,14,10),L(0xf2e8d0));ring.scale.z=.4;ring.position.set(s*.16,.9,.3);OWL.add(ring);const e=M(Sph(.08,12,8),Ph(0xf2c25c,{shininess:100}));e.position.set(s*.16,.9,.37);OWL.add(e);const p=M(Sph(.045,8,6),eyeM);p.position.set(s*.16,.9,.43);OWL.add(p);const tf=M(new T.ConeGeometry(.07,.22,6),fM);tf.position.set(s*.25,1.18,.05);tf.rotation.z=-s*.4;OWL.add(tf);const w=M(Sph(.2,10,8),fM);w.scale.set(.4,1,.8);w.position.set(s*.42,.5,0);OWL.add(w)}
const bk=M(new T.ConeGeometry(.05,.14,6),L(0xe8b040));bk.rotation.x=Math.PI/2+.4;bk.position.set(0,.78,.42);OWL.add(bk);
const gl=new T.Group();for(const s of[-1,1]){const r=M(new T.TorusGeometry(.13,.012,6,16),L(0x3a241a));r.position.set(s*.16,.9,.46);gl.add(r)}OWL.add(gl);
const mb=M(new T.BoxGeometry(.5,.05,.5),L(0x2a2430));mb.position.y=1.12;mb.rotation.y=.785;OWL.add(mb);const tas=M(new T.CylinderGeometry(.01,.01,.25,4),L(0xf2c25c));tas.position.set(.2,1.02,0);OWL.add(tas);
OWL.visible=false;shad(OWL);scene.add(OWL)}
/* snails */
const snails=[];{const shT=ctex(64,64,g=>{g.fillStyle='#c89a62';g.fillRect(0,0,64,64);g.strokeStyle='#8a5a32';g.lineWidth=5;g.beginPath();for(let a=0;a<18;a+=.2){const r=a*1.7;g.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r)}g.stroke()});
for(let i=0;i<3;i++){const g=new T.Group(),bd=M(Sph(.12,10,8),L(0xb8c890));bd.scale.set(.8,.5,2.2);bd.position.y=.06;g.add(bd);const sh=M(Sph(.18,14,10),L(0xffffff,{map:shT}));sh.position.set(0,.2,-.05);sh.scale.z=.7;sh.rotation.y=Math.PI/2;g.add(sh);for(const s of[-1,1]){const st=M(new T.CylinderGeometry(.012,.012,.16,4),L(0xb8c890));st.position.set(s*.04,.16,.24);st.rotation.x=.4;g.add(st);const e=M(Sph(.025,6,4),eyeM);e.position.set(s*.04,.23,.27);g.add(e)}g.visible=false;shad(g);scene.add(g);snails.push({g,x:0,z:0,a:0})}}
