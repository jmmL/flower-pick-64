/* ===== the loggerhead turtle ===== */
/* mkTurtle() faces +z. swim(t) beats the flippers and moves the head.
   A loggerhead has a reddish, heart-shaped shell that tapers to the tail, a big blunt head with a strong
   beak, scaly brown skin edged with cream, a pale belly, long front flippers and short rounded back ones. */
const mkTurtle=()=>{
const {ball,limb,ss}=clay,C=h=>new T.Color(h),g=new T.Group();
const BROWN=C(0x7a3c1e),CREAM=C(0xe4bc76),BELLY=C(0xf4e0a0);
/* scales: the colour of a point is brown in the middle of a scale and cream in the seams between them */
const hash=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
const seam=(x,z,size)=>{const u=x/size,v=z/size;let a=9,b=9;for(let i=Math.floor(u)-1;i<=Math.floor(u)+1;i++)for(let j=Math.floor(v)-1;j<=Math.floor(v)+1;j++){const d=Math.hypot(u-i-.15-.7*hash(i,j),v-j-.15-.7*hash(j,i));if(d<a){b=a;a=d}else if(d<b)b=d}return 1-ss(.03,.15,b-a)};
/* --- shell --- half width and height along its length, tail to neck */
const Z0=-1.3,Z1=.98,W=[[-1.3,0],[-1.2,.16],[-1,.38],[-.7,.63],[-.35,.83],[.05,.95],[.4,.97],[.65,.9],[.82,.74],[.93,.5],[.98,.22]];
const half=z=>{let i=1;while(i<W.length-1&&W[i][0]<z)i++;const[a,p]=W[i-1],[b,q]=W[i];return lerp(p,q,clamp((z-a)/(b-a),0,1))};
const rise=z=>.43*Math.pow(Math.max(0,1-Math.pow((z-.05)/(z>.05?1.02:1.42),2)),.6);
const uv=(x,z)=>[x/2.1+.5,(z-Z0)/(Z1-Z0)];
function shell(sign,depth){const NZ=44,NX=28,pos=[],uvs=[],idx=[];for(let j=0;j<=NZ;j++){const z=lerp(Z0,Z1,j/NZ),w=half(z)*(1+(z<-.2?.045*Math.abs(Math.sin(z*17)):0));
for(let i=0;i<=NX;i++){const a=i/NX*Math.PI-Math.PI/2,x=Math.sin(a)*w,y=sign*depth*rise(z)*Math.pow(Math.max(0,Math.cos(a)),.75);pos.push(x,y,z);uvs.push(...uv(x,z))}}
for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;sign>0?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c)}
const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(pos,3));s.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));s.setIndex(idx);s.computeVertexNormals();return s}
/* the plates: five down the spine, five each side of them, and a rim of small ones */
const plates=ctex(256,288,(c,cw,ch)=>{const P=(x,z)=>{const[u,v]=uv(x,z);return[u*cw,(1-v)*ch]};
const poly=(pts,fill,line=5)=>{c.beginPath();pts.forEach(([x,z],i)=>c[i?'lineTo':'moveTo'](...P(x,z)));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(line){c.strokeStyle='#4e2410';c.lineWidth=line;c.lineJoin='round';c.stroke()}};
const glow=(x,z,r)=>{const[u,v]=P(x,z),k=c.createRadialGradient(u,v,0,u,v,r);k.addColorStop(0,'rgba(214,112,48,.85)');k.addColorStop(1,'rgba(214,112,48,0)');c.fillStyle=k;c.fillRect(u-r,v-r,r*2,r*2)};
c.fillStyle='#b87436';c.fillRect(0,0,cw,ch);
/* rim */
const edge=[];for(let i=0;i<=40;i++){const z=lerp(Z0,Z1,i/40);edge.push([half(z),z])}
const inner=edge.map(([x,z])=>[x*.8,z*.84-.02]),ring=[...inner,...inner.slice().reverse().map(([x,z])=>[-x,z])];
for(const s of[-1,1])for(let i=2;i<40;i+=3){c.strokeStyle='#4e2410';c.lineWidth=4;c.beginPath();c.moveTo(...P(s*inner[i][0],inner[i][1]));c.lineTo(...P(s*edge[i][0]*1.15,edge[i][1]*1.06));c.stroke()}
poly(ring,'#853a1a');
/* spine */
const cut=[.74,.42,.06,-.3,-.65,-.92],wide=[.17,.25,.27,.25,.19,.1];
for(let i=0;i<5;i++){const a=cut[i],b=cut[i+1],m=(a+b)/2,w=(wide[i]+wide[i+1])/2;glow(0,m,30);poly([[-wide[i],a],[wide[i],a],[w+.08,m],[wide[i+1],b],[-wide[i+1],b],[-w-.08,m]])}
/* sides */
const atZ=z=>{let k=0;for(let i=1;i<inner.length;i++)if(Math.abs(inner[i][1]-z)<Math.abs(inner[k][1]-z))k=i;return inner[k][0]};
for(const s of[-1,1])for(let i=0;i<5;i++){const m=(cut[i]+cut[i+1])/2,w=(wide[i]+wide[i+1])/2+.08,out=atZ(m*.92);glow(s*(w+out)/2,m,28);c.strokeStyle='#4e2410';c.lineWidth=5;c.beginPath();c.moveTo(...P(s*wide[i+1],cut[i+1]));c.lineTo(...P(s*atZ(cut[i+1]*.9-.06),cut[i+1]*.9-.06));c.stroke();if(!i){c.beginPath();c.moveTo(...P(s*wide[0],cut[0]));c.lineTo(...P(s*atZ(.72),.72));c.stroke()}}});
plates.wrapS=plates.wrapT=T.ClampToEdgeWrapping;
g.add(M(shell(1,1),L(0xffffff,{map:plates})),M(shell(-1,.45),L(BELLY.getHex())));
/* --- the soft body under the shell: shoulders, hips and a little tail, so nothing floats --- */
const B_=[ball([0,-.04,-.05],[.66,.17,.9],0xf4e0a0),ball([0,-.02,.72],[.34,.2,.28],0xf4e0a0,{k:.12}),limb([0,-.07,-1],[0,-.11,-1.5],.12,.025,0xd8b070,{k:.1})];
for(const s of[-1,1])B_.push(ball([s*.66,-.07,.46],[.24,.14,.22],0xf4e0a0,{k:.12}),ball([s*.46,-.08,-.84],[.19,.12,.19],0xf4e0a0,{k:.1}));
g.add(M(clay.mesh(B_,{cell:.04}),clay.skin));
/* --- head and thick neck, on a pivot --- */
const neck=new T.Group();neck.position.set(0,0,.82);g.add(neck);
const H=[limb([0,0,0],[0,.08,.42],.29,.25,0x8a4c26,{k:.1}),ball([0,.13,.62],[.35,.29,.36],0x8a4c26,{k:.09}),
 limb([0,.11,.76],[0,.085,.94],.25,.18,0x8a4c26,{k:.1}),limb([0,.06,.98],[0,.02,1.05],.09,.035,0x8a4c26,{k:.07})];
for(const s of[-1,1])H.push(ball([s*.17,.03,.68],[.19,.17,.24],0x8a4c26,{k:.07}),ball([s*.2,.24,.74],[.11,.09,.12],0x8a4c26,{k:.05}));
neck.add(M(clay.mesh(H,{cell:.018,paint:(c,x,y,z,nx,ny)=>{
 const under=ss(.12,-.02,y-(z>.8?.03:0));c.copy(BROWN).lerp(CREAM,Math.max(seam(x+y*.6,z,.21),under));
 c.lerp(C(0xb07c40),ss(.98,1.07,z)*ss(.14,.07,y));
 /* the line of the mouth */
 if(z>.66&&Math.abs(y-(.02-(z-.66)*.05))<.012)c.set(0x4e2410)}}),clay.skin));
const HF=clay.field(H),eye=Ph(0x140c08,{shininess:120,specular:0x999999});
for(const s of[-1,1]){const x=clay.reach(HF,0,.19,.8,s*Math.PI/2,0,.8)*s;
const lid=M(new T.TorusGeometry(.085,.028,8,18),L(0xf0d696));lid.position.set(x,.19,.8);lid.rotation.y=s*Math.PI/2;
const e=M(Sph(.08,12,10),eye);e.position.set(x-s*.015,.19,.8);const gl=M(Sph(.022,6,4),B(0xffffff));gl.position.set(x+s*.062,.215,.825);neck.add(lid,e,gl)}
/* --- flippers: a flat blade lofted from its root, out along +x --- */
function blade(len,chord,sweep,thick){const NS=30,NA=18,pos=[],col=[],idx=[],tmp=new T.Color();
for(let i=0;i<=NS;i++){const s=i/NS,w=chord(s),mid=sweep(s),th=thick*(1-s*.8);for(let j=0;j<=NA;j++){const a=j/NA*Math.PI*2,x=s*len,z=mid+Math.cos(a)*w/2,y=Math.sin(a)*th/2*(i===NS?0:1);pos.push(x,y,z);
if(Math.sin(a)<-.1)tmp.copy(BELLY);else{const rim=Math.max(ss(-.55,-.9,Math.cos(a)),ss(.9,1,Math.cos(a))*.5);tmp.copy(BROWN).lerp(CREAM,Math.max(seam(x,z,.17),rim))}col.push(tmp.r,tmp.g,tmp.b)}}
for(let i=0;i<NS;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+1,c=a+NA+1,d=c+1;idx.push(a,c,b,b,c,d)}
const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(pos,3));s.setAttribute('color',new T.Float32BufferAttribute(col,3));s.setIndex(idx);s.computeVertexNormals();return s}
const flat=L(0xffffff,{vertexColors:true,side:T.DoubleSide});
const front=blade(1.55,s=>(.34+.22*Math.sin(Math.PI*Math.min(1,s*1.25)))*Math.sqrt(Math.max(0,1-Math.pow(s,4)))+.015,s=>.1*Math.sin(Math.PI*s)-.62*Math.pow(s,1.7),.13);
const back=blade(.78,s=>(.22+.3*ss(0,.65,s))*Math.sqrt(Math.max(0,1-Math.pow(s,5)))+.02,s=>-.08*s,.1);
const flip=[];
for(const s of[-1,1])for(const[f,x,z,geo]of[[1,.66,.46,front],[0,.44,-.84,back]]){const j=new T.Group();j.position.set(s*x,-.06,z);
const m=M(geo,flat);m.scale.x=s;j.add(m);
if(f)for(const[cx,cz]of[[.5,.3],[.66,.27]]){const claw=M(new T.ConeGeometry(.035,.13,6),L(0xfff0c0));claw.position.set(s*cx,.015,cz);claw.rotation.x=Math.PI/2;claw.rotation.z=-s*.5;j.add(claw)}
g.add(j);flip.push({j,s,front:f})}
/* one long beat of the front flippers: up and forward, then down and back; the back pair steer */
const swim=t=>{const p=t*2.3;flip.forEach(o=>{if(o.front){o.j.rotation.set(Math.cos(p)*.3,o.s*(.2-Math.cos(p)*.22),o.s*(Math.sin(p)*.42+.04))}else{const a=Math.sin(t*1.7+o.s);o.j.rotation.set(0,o.s*(.95+a*.14),o.s*a*.1)}});
neck.rotation.set(Math.sin(p+1.2)*.06-.04,Math.sin(t*.7)*.22,0)};
swim(0);return{g,swim}};
