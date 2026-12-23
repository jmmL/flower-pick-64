/* ===== outfits: 90s clothes for the children. Colour is painted into the cloth, so stripes lie flat =====
   dressKid(child, outfit) puts one on, taking off what was there. wardrobe.js says which outfit is worn when. */
const dyes=new Map(),dye=c=>{let m=dyes.get(c);if(!m){m=L(c);dyes.set(c,m)}return m};
const clothM=L(0xffffff,{vertexColors:true});
/* a lathe whose colour changes cleanly at the given heights; col(y) says what colour each band is */
const banded=(pts,col,breaks=[],n=32,phi0=0,phiL=Math.PI*2)=>{const P=[],C=[],N=[];
 for(let i=0;i<pts.length-1;i++){const[r0,y0]=pts[i],[r1,y1]=pts[i+1],
  nrm=k=>{const a=pts[Math.max(0,k-1)],b=pts[Math.min(pts.length-1,k+1)],dr=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dr,dy)||1;return[dy/l,-dr/l]},
  n0=nrm(i),n1=nrm(i+1),ts=[0,...breaks.map(y=>(y-y0)/(y1-y0)).filter(t=>t>0&&t<1).sort((a,b)=>a-b),1];
  for(let k=0;k<ts.length-1;k++){const c=new T.Color(col(y0+(y1-y0)*(ts[k]+ts[k+1])/2));
   for(const t of[ts[k],ts[k+1]]){P.push(new T.Vector2(lerp(r0,r1,t),lerp(y0,y1,t)));C.push(c);N.push([lerp(n0[0],n1[0],t),lerp(n0[1],n1[1],t)])}}}
 const g=new T.LatheGeometry(P,n,phi0,phiL),m=P.length,col_=[],nor=[];
 for(let i=0;i<=n;i++){const a=phi0+i/n*phiL;for(let j=0;j<m;j++){col_.push(C[j].r,C[j].g,C[j].b);const l=Math.hypot(...N[j])||1;nor.push(N[j][0]/l*Math.sin(a),N[j][1]/l,N[j][0]/l*Math.cos(a))}}
 g.setAttribute('color',new T.Float32BufferAttribute(col_,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));return g};
/* hoops of colour: every h high, going round the list */
const hoops=(cs,h,from=0)=>({col:y=>cs[((Math.floor((y-from)/h)%cs.length)+cs.length)%cs.length],breaks:Array.from({length:60},(_,i)=>from+(i-30)*h)});
const flat=c=>({col:()=>c,breaks:[]});
const cloth=(pts,paint,n,p0,pl_)=>M(banded(pts,paint.col,paint.breaks,n,p0,pl_),clothM);
const limbP=(r0,r1,L_)=>[[0,-L_-r1*.9],[r1*.72,-L_-r1*.62],[r1,-L_],[lerp(r1,r0,.5),-L_/2],[r0,0],[r0*.72,r0*.62],[0,r0*.9]];
/* radius of a profile at a height, to lay straps on it */
const clothR=(pts,y)=>{for(let i=0;i<pts.length-1;i++){const[r0,y0]=pts[i],[r1,y1]=pts[i+1];if(y>=y0&&y<=y1&&y1>y0)return lerp(r0,r1,(y-y0)/(y1-y0))}return .12};

/* ----- shoes. The foot's sole sits at y=-.072 in the shoe's own space ----- */
const footShape=(w,back,front)=>{const s=new T.Shape();s.moveTo(0,-back);s.bezierCurveTo(w*.95,-back,w*.9,0,w,front*.45);s.bezierCurveTo(w*1.08,front,w*.55,front,0,front);s.bezierCurveTo(-w*.55,front,-w*1.08,front,-w,front*.45);s.bezierCurveTo(-w*.9,0,-w*.95,-back,0,-back);return s};
const soleG=(w,back,front,h,y0=-.072)=>{const g=new T.ExtrudeGeometry(footShape(w-.008,back-.008,front-.008),{depth:h-.016,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:10});g.rotateX(Math.PI/2);g.scale(1,1,1);g.translate(0,y0+h-.008,0);return g};
const SHOEF={cy:-.012,cz:.025,rx:.092,ry:.078,rz:.152};
/* the upper: one smooth egg along the foot, flat underneath. col(z) colours toe and heel so their edges are clean */
const upperShoe=(col,sx=1,sy=1,sz=1,breaks=[],floor=-.045)=>{const rz=SHOEF.rz*sz,pts=Array.from({length:17},(_,i)=>{const t=-Math.PI/2+i/16*Math.PI;return[Math.cos(t)*SHOEF.rx*sx,Math.sin(t)*rz]});
 const paint=typeof col==='function'?col:()=>col,g=banded(pts,z=>paint(z+SHOEF.cz),breaks.map(z=>z-SHOEF.cz),24);g.rotateX(Math.PI/2);
 const P=g.attributes.position,N=g.attributes.normal,ex=SHOEF.rx*sx,ey=SHOEF.ry*sy,v=new T.Vector3();
 for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i)*ey/ex,z=P.getZ(i);v.set(x/(ex*ex),y/(ey*ey),z/(rz*rz)).normalize();N.setXYZ(i,v.x,v.y,v.z);P.setXYZ(i,x,Math.max(floor,y+SHOEF.cy),z+SHOEF.cz)}
 return M(g,clothM)};
/* a point on the upper, a little proud of it: z along the foot, a across (0 is the top) */
const onFoot=(z,a,o=.006,sy=1)=>{const k=Math.sqrt(Math.max(0,1-((z-SHOEF.cz)/SHOEF.rz)**2));return new T.Vector3((SHOEF.rx*k+o)*Math.sin(a),SHOEF.cy+(SHOEF.ry*sy*k+o)*Math.cos(a),z)};
const band=(pts,r,col,flatY=1)=>M(new T.TubeGeometry(new T.CatmullRomCurve3(pts),14,r,8),dye(col));
const across=(z,r,col,w=1.5,sy=1)=>band(Array.from({length:9},(_,i)=>onFoot(z,-w+i*w/4,.004,sy)),r,col);
const along=(a,z0,z1,r,col,sy=1)=>band(Array.from({length:7},(_,i)=>onFoot(lerp(z0,z1,i/6),a,.004,sy)),r,col);
function mkShoe(s,side){const g=new T.Group(),add=m=>(g.add(m),m),ball=(r,c,x,y,z,a=1,b=1,d=1)=>{const m=add(M(Sph(r,12,10),dye(c)));m.position.set(x,y,z);m.scale.set(a,b,d);return m};
 const k=s.kind,c=s.c,c2=s.c2||0xf4efe2;
 if(k==='trainer'){add(M(soleG(.108,.135,.19,.05),dye(0xf4efe2)));add(M(soleG(.11,.137,.192,.014),dye(0x6b6660)));add(upperShoe(c,1.04,1.04,1.02,[],-.021));
  for(const z of[.015,.075]){add(across(z,.017,c2,1.25,1.04))}for(const a of[-1.2,1.2])add(along(a,-.07,.14,.012,c2))}
 if(k==='pump'){add(M(soleG(.102,.13,.182,.04),dye(0xf4efe2)));add(upperShoe(z=>z>.11?0xf4efe2:c,1,1,1,[.11],-.031));add(across(.02,.008,0xf4efe2,.7));add(across(.055,.008,0xf4efe2,.7))}
 if(k==='tbar'){const sk=s.sock||0xf7d6bc;add(M(soleG(.103,.13,.182,.026),dye(0x8a6a48)));
  /* leather round the toe and heel, a strap across the instep and one down the middle */
  add(upperShoe(z=>z>.098||z<-.04?c:sk,1,1,1,[-.04,.098],-.045));
  add(across(-.005,.015,c,1.55));add(along(0,-.005,.11,.015,c));add(along(-1.4,-.08,.11,.012,c));add(along(1.4,-.08,.11,.012,c));ball(.016,0xf2c25c,side*onFoot(-.005,1.1,.016).x,onFoot(-.005,1.1,.016).y,-.005)}
 if(k==='welly'||k==='boot'){add(M(soleG(.108,.135,.19,.032),dye(c2)));add(upperShoe(c,1.08,1.18,1.04,[],-.039));
  if(s.lace)for(const z of[.045,.08])add(across(z,.008,s.lace,.55,1.18))}
 return g}

/* ----- clothes ----- */
/* a mitten over the hand, for the cold */
const mittG=new Map(),mitt=(c,sx)=>{const key=c+':'+sx;let g=mittG.get(key);if(!g){g=clay.mesh([clay.ball([0,-.022,0],[.084,.098,.076],c,{k:.02}),clay.ball([-sx*.066,.004,.028],[.038,.052,.038],c,{k:.022})],{cell:.021});mittG.set(key,g)}return g};

const hoods=new Map();

/* everything a child wears hangs in groups of its own on the joints, so it can all come off again */
function dressKid(k,F){const girl=k.girl,skin=0xf7d6bc,worn=[];
 for(const g of k.worn||[]){g.parent.remove(g);g.traverse(m=>{if(m.isMesh&&!m.userData.kept)m.geometry.dispose()})}
 const wear=par=>{const g=new T.Group();par.add(g);worn.push(g);return g},
  put=(par,geo,mat,x=0,y=0,z=0)=>{const m=M(geo,mat);m.position.set(x,y,z);par.add(m);return m},
  b=wear(k.b),legs=k.legs.map(wear),knees=k.knees.map(wear),arms=k.arms.map(wear),elbows=k.elbows.map(wear);
 const T_=F.top||{},coat=T_.coat,puffer=T_.puffer,outer=coat||puffer,wide=outer?1.14:T_.baggy?1.13:1,drop=outer?.1:T_.baggy?.07:0,
 body=(girl?[[0,.68],[.268,.69],[.28,.73],[.268,.83],[.25,.98],[.232,1.1],[.205,1.2],[.13,1.26],[0,1.275]]:[[0,.69],[.3,.7],[.314,.745],[.306,.86],[.31,.97],[.295,1.12],[.255,1.21],[.17,1.27],[.1,1.29],[0,1.29]])
  .map(([r,y])=>[r*wide,y<.8?y-drop:y]);
 if(coat){/* a duffle coat flares a little at the hem */body[1][0]*=1.08;body[2][0]*=1.05}
 const B_=F.bottom||{},hipR=F.over&&!F.skirt?.252:girl?.265:.29,hips=[[0,.55],[.18,.56],[hipR-.03,.6],[hipR,.68],[hipR-.005,.73],[0,.74]];
 let chest=body;
 if(F.dress){const d=F.dress,skirt=[[0,.5],[.36,.49],[.435,.475],[.445,.5],[.41,.57],[.32,.74],[.25,.9],[.222,1.04],[.228,1.13],[.2,1.21],[.13,1.26],[0,1.27]];chest=skirt;
  b.add(cloth(skirt,{col:y=>y<.55?d.hem:d.c,breaks:[.55]},48));
  for(const sx of[-1,1]){const c=put(b,Sph(.1,16,10),dye(d.collar),sx*.085,1.215,.15);c.scale.set(1,.3,.85);c.rotation.set(.55,0,-sx*.3)}
  for(const y of[1.1,.99])put(b,Sph(.022,8,6),dye(d.collar),0,y,clothR(skirt,y)+.008)}
 else{b.add(cloth(F.over&&!F.skirt?body.filter(q=>q[1]>.8):body,T_.paint,36));
  if(T_.collar)for(const sx of[-1,1]){const c=put(b,Sph(.1,16,10),dye(T_.collar),sx*.082,girl?1.235:1.258,girl?.145:.155);c.scale.set(.95,.26,.8);c.rotation.set(.6,0,-sx*.36)}
  if(!F.skirt)b.add(cloth(hips,flat(F.over?F.over.c:B_.c??B_.hips),32))}
 /* the front of a coat: where it fastens, a zip or three toggles, and a hood hanging behind */
 if(outer){const front=(x,y,o=.012)=>{const r=clothR(body,y)+o;return new T.Vector3(x,y,Math.sqrt(Math.max(0,r*r-x*x)))},y0=body[1][1]+.02;
  b.add(M(new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:9},(_,i)=>front(0,lerp(y0,1.2,i/8),.004))),24,.013,6),dye(outer.zip)));
  if(coat)for(const y of[1.08,.93,.78]){const t=put(b,new T.CylinderGeometry(.022,.022,.11,8),dye(coat.toggle));t.position.copy(front(.035,y,.022));t.rotation.z=Math.PI/2;
   for(const sx of[-1,1]){const l=put(b,new T.BoxGeometry(.04,.022,.02),dye(coat.zip));l.position.copy(front(sx*.075,y,.008));l.rotation.y=sx*.25}}
  {const z=-clothR(body,1.14),key=outer.hood+':'+girl;let g=hoods.get(key);if(!g){const c=outer.hood,e=clay.ball;
    g=clay.mesh([e([0,1.2,z+.03],[.2,.07,.1],c,{k:.06}),e([0,1.13,z-.01],[.15,.1,.085],c,{k:.06}),e([0,1.04,z],[.075,.08,.055],c,{k:.06})],{cell:.022});hoods.set(key,g)}
   put(b,g,clay.skin).userData.kept=1}}
 /* a pinafore's skirt, and the bib and straps it shares with dungarees */
 if(F.skirt){const sk_=F.skirt,sk=[[0,.52],[.34,.53],[.385,.52],[.39,.55],[.34,.66],[.295,.78],[.268,.86],[0,.87]];b.add(cloth(sk,{col:y=>y<.575?sk_.hem||sk_.c:sk_.c,breaks:[.575]},40))}
 if(F.over){const v=F.over,y0=F.skirt?.84:.7,y1=1.06,bib=[];for(let i=0;i<=6;i++){const y=lerp(y0,y1,i/6);bib.push([clothR(body,y)+.012,y])}
  b.add(cloth(bib,flat(v.c),14,-.68,1.36));
  if(!F.skirt){const w=[[hipR+.002,.68],[clothR(body,.75)+.008,.75],[clothR(body,.83)+.012,.83]];b.add(cloth(w,flat(v.c),36))}
  for(const sx of[-1,1]){const P=(y,a)=>{const r=clothR(body,y)+.014;return new T.Vector3(r*Math.sin(a),y,r*Math.cos(a))};
   b.add(M(new T.TubeGeometry(new T.CatmullRomCurve3([P(1.04,sx*.55),P(1.15,sx*.62),P(1.23,sx*.8),P(1.262,sx*1.55),P(1.23,sx*2.3),P(1.12,sx*2.65),P(.86,sx*2.75)]),24,.024,6),dye(v.strap||v.c)));
   const at=P(1.035,sx*.54);put(b,Sph(.028,10,8),dye(v.button||0xf2c25c),at.x,at.y,at.z+.012)}
  if(v.pocket){const r=clothR(body,.9)+.016;put(b,new T.BoxGeometry(.14,.1,.02),dye(v.pocket),0,.9,r)}}
 /* legs and shoes */
 const S=F.shoe,tall=S.kind==='welly'||S.kind==='boot',top=S.kind==='boot'?.12:.05;
 legs.forEach((lg,i)=>{const kn=knees[i];
  if(B_.long){lg.add(cloth(limbP(.112,.094,.26),flat(B_.c),20));kn.add(cloth(limbP(.094,.082,.17),{col:y=>y<-.15?B_.turn||B_.c:B_.c,breaks:[-.15]},20));put(kn,shinG,dye(B_.sock||skin))}
  else{const lp=B_.leg||flat(skin);lg.add(cloth(limbP(.093,.077,.26),lp,20));kn.add(cloth(limbP(.077,.06,.22),lp,20));
   if(B_.short){const h=B_.short;lg.add(cloth([[0,-h-.01],[.098,-h],[.114,-h+.025],[.112,0],[.082,.075],[0,.095]],flat(B_.c),22))}
   if(B_.sock)put(kn,sockG,dye(B_.sock));
   if(tall)kn.add(cloth([[0,-.27],[.078,-.25],[.08,-.17],[.092,-top-.02],[.096,-top],[.084,-top+.005]],{col:y=>y>-top-.02?S.rim||S.c:S.c,breaks:[-top-.02]},22))}
  if(B_.long&&tall)kn.add(cloth([[0,-.27],[.092,-.25],[.096,-.17],[.108,-top-.02],[.11,-top],[.098,-top+.005]],{col:y=>y>-top-.025?S.rim||S.c:S.c,breaks:[-top-.025]},22));
  const sh=k.shoes[i],pair=mkShoe(S,i?1:-1);sh.add(pair);worn.push(pair)});
 /* arms */
 const S_=F.dress?{c:F.dress.c,short:1}:T_,aw=outer?1.34:T_.baggy?1.28:1;
 arms.forEach((ag,i)=>{const el=elbows[i],sx=i?1:-1;
  if(S_.short){ag.add(cloth([[0,-.15],[.078,-.148],[.096,-.12],[.102,-.02],[.078,.068],[0,.092]],S_.paint||flat(S_.c),18));put(ag,upperG,kSkin);put(el,foreG,kSkin)}
  else{ag.add(cloth(limbP(.089*aw,.072*aw,.26),S_.arm||S_.paint,18));el.add(cloth(limbP(.072*aw,.062*aw,.21),S_.fore||S_.arm||S_.paint,18))}
  k.hands[i].visible=!F.mitts;if(F.mitts){const m=put(el,mitt(F.mitts,sx),clay.skin,0,-.27,0);m.userData.kept=1}});
 /* the winter hat and scarf, the ties in Erika's hair, and somewhere for a rosette to sit */
 const W=F.woolly||{},hat=wear(k.hat);
 hat.add(M(new T.SphereGeometry(.452,24,14,0,Math.PI*2,0,Math.PI*.5),dye(W.hat||0x4f8a62)));
 put(hat,new T.TorusGeometry(.442,.055,10,36).rotateX(Math.PI/2),dye(W.trim||0xfbf8f2),0,.03,0);put(hat,Sph(.12,16,12),dye(W.trim||0xfbf8f2),0,.48,0);
 k.scarf.material.color.setHex(W.scarf||0xcf5148);
 k.bows.forEach(bow=>{const g=wear(bow);put(g,Sph(.038,10,8),dye(F.bow[0]));for(const t of[-1,1])put(g,Sph(.068,12,8),dye(F.bow[1]),t*.075,.005,0).scale.set(1,.68,.5)});
 {const r=clothR(chest,1.11)+.02;k.ros.position.z=Math.sqrt(Math.max(0,r*r-.0256))}
 for(const g of worn){shad(g);weld(g)}
 k.worn=worn}
