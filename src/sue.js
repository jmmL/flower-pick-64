/* ===== Sue's body: a much-cuddled glove puppet, sewn from fabric that is wearing through =====
   Every piece is one skin with its colour painted into the points, all drawn with the one clay material, so the
   phone holds only one thing per moving part. */
const SUEG=(()=>{
const CREAM=0xf0e6d2,BLACK=0x241e1d,WHITE=0xfbf7ee,RED=0xc4222b;
/* its own dice, so the island is not laid out differently */
let n=7;const dice=()=>(n=n*16807%2147483647)/2147483647;
const noise=(x,y,z)=>Math.sin(x*47+Math.sin(y*31)*2)*Math.sin(y*53+Math.sin(z*29)*2)*Math.sin(z*41+Math.sin(x*37)*2);
const C=c=>new T.Color(c),V=(x,y,z)=>new T.Vector3(x,y,z),c_=new T.Color();
const tan=C(0xbda37a),dusty=C(0x6e5c52),pale=C(0xdc8f86),white=C(WHITE);
/* where the cuddling has worn the pile away: [x,y,z,radius]. The weave shows through, criss-cross */
const thin=(col,x,y,z,spots,to)=>{let w=0;for(const[a,b,c,r]of spots){const d=Math.hypot(x-a,y-b,z-c)/r+noise(x,y,z)*.45;w=Math.max(w,clay.ss(1.15,.55,d))}
 /* and a little everywhere else */
 w=Math.max(w,clay.ss(.25,.8,noise(x*.45+3,y*.45,z*.45))*.45);
 if(w<=0)return;const weave=Math.sin(x*190+z*40)*Math.sin(y*190+z*150)>0;col.lerp(to,w*(weave?.95:.25))};
/* loose threads, all one bundle */
const strand=(list,at,dir,len,col,r=.0045)=>{const d=V(...dir).normalize(),g=new T.CylinderGeometry(r*.5,r,len,3);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d)));
 g.translate(at[0]+d.x*len/2,at[1]+d.y*len/2,at[2]+d.z*len/2);list.push(tint(g,col))};
const jig=a=>(dice()-.5)*a;
/* fray round an oval: c centre, rx ry its half widths, from angle a0 to a1 */
const fray=(list,[x,y,z],rx,ry,a0,a1,count,len,col)=>{for(let i=0;i<count;i++){const a=lerp(a0,a1,(i+dice())/count),s=Math.sin(a),c=Math.cos(a);
 strand(list,[x+c*rx*.95,y+s*ry*.95,z+jig(.05)],[c+jig(1.2),s+jig(1.2),jig(.9)],len*(.5+dice()),col)}};
/* a scrap of torn cloth, seen from both sides */
const flap=(list,a,b,tip,col)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...tip,...a,...tip,...b],3));g.computeVertexNormals();list.push(tint(g,col))};
const dot=(list,r,at,col,sc=[1,1,1],d=0)=>list.push(tint(new T.SphereGeometry(r,d||10,8).scale(...sc).translate(...at),col));

/* --- the dress: red, a band of white needlework diamonds, and a white frill round the bottom --- */
const gown=[[0,.37],[.18,.34],[.36,.3],[.5,.26],[.61,.19]],rad=y=>{let i=1;while(i<gown.length-1&&gown[i][0]<y)i++;const[a,p]=gown[i-1],[b,q]=gown[i];return lerp(p,q,clamp((y-a)/(b-a),0,1))};
/* a sheet wrapped round: at(a,y) gives [x,y,z], paint gives its colour */
const wrap=(NU,ys,at,paint,inside)=>{const pos=[],col=[],idx=[];ys.forEach((y,j)=>{for(let i=0;i<NU;i++){const a=i/NU*Math.PI*2,p=at(a,y);pos.push(...p);paint(c_,a,y,p,i,j);col.push(c_.r,c_.g,c_.b)}});
 for(let j=0;j<ys.length-1;j++)for(let i=0;i<NU;i++){const A=j*NU+i,B_=j*NU+(i+1)%NU,D=A+NU,E=B_+NU;idx.push(A,B_,E,A,E,D)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
 if(!inside)return[g];const back=g.clone();back.index.array.reverse();back.attributes.normal.array.forEach((v,i,a)=>a[i]=-v);tint(back,inside);return[g,back]};
const steps=(a,b,k)=>Array.from({length:k},(_,i)=>lerp(a,b,i/k));
const folds=(a,y)=>1+.05*Math.sin(a*7+.6)*(1-y/.61)+.02*Math.sin(a*13)*(1-y/.61);
const dress=()=>{const ys=[...steps(.085,.215,18),...steps(.215,.61,22),.61];
 return wrap(364,ys,(a,y)=>{const r=rad(y)*folds(a,y);return[Math.sin(a)*r,y,Math.cos(a)*r*.8]},(c,a,y,p,i,j)=>{c.set(RED);c.multiplyScalar(.93+((i*7+j*13)%5)*.028);
  thin(c,...p,[[-.12,.4,.22,.1],[.17,.27,.2,.08],[0,.56,.17,.09],[.28,.34,-.05,.1]],pale);
  const v=(y-.095)/.11;if(v>0&&v<1){const u=(a/(Math.PI*2)*26)%1,d=Math.abs(u-.5)+Math.abs(v-.5);if(Math.abs(d-.5)<.11||d<.13||v<.08||v>.92)c.copy(white)}})};
const frill=()=>{const k=a=>.012*Math.abs(Math.sin(a*17));
 return wrap(408,[0,.2,.4,.6,.8,1],(a,t)=>{const y=lerp(k(a),.095,t),r=rad(.09)*folds(a,.09)+(1-t)*.045+.026*Math.sin(a*34)*(1-t)+.004;return[Math.sin(a)*r,y,Math.cos(a)*r*.8]},
  (c,a,t,p,i)=>{c.set(WHITE);c.multiplyScalar(.9+.1*Math.sin(a*34+1.3));if(t>.1&&t<.3&&i%6<2)c.set(0xc9bfae)},0x8a1a22)};

/* --- neck and chest, and the paws, which grow straight out of them --- */
const chest=()=>clay.mesh([clay.ball([0,.56,0],[.19,.15,.15],CREAM),clay.limb([0,.58,0],[0,.76,0],.14,.14,CREAM,{k:.06})],{cell:.014,paint:(c,x,y,z)=>thin(c,x,y,z,[[.05,.66,.14,.08],[-.13,.6,.1,.07]],tan)});
const hand=s=>{const h=[s*.315,.47,.19];
 return clay.mesh([clay.limb([s*.15,.53,.05],[s*.28,.485,.16],.08,.095,BLACK),clay.ball(h,[.11,.12,.105],BLACK,{k:.05})],{cell:.01,paint:(c,x,y,z,nx,ny,nz)=>{
  thin(c,x,y,z,[[s*.37,.53,.24,.06],[s*.24,.43,.24,.05]],dusty);
  if(nz<.3||z<h[2])return;const u=x-h[0],v=y-h[1];
  if(Math.hypot(u/.055,(v+.025)/.046)<1||[[-.052,.045],[0,.064],[.052,.045]].some(([a,b])=>Math.hypot(u-a,v-b)<.022))c.copy(white)}})};

return{
/* the body: everything on it that never moves. s=-1 is the paw that stays put */
body(){const list=[...dress(),...frill(),chest(),hand(-1),tint(new T.CircleGeometry(.36,28).rotateX(-Math.PI/2).scale(1,1,.8).translate(0,.03,0),0x4a0c12)];
 fray(list,[-.31,.47,.19],.11,.12,1.2,4.6,16,.035,BLACK);
 /* red threads working loose at the hem, and the frill coming unstitched */
 for(let i=0;i<22;i++){const a=dice()*6.28,y=dice()<.6?.012:.21,r=rad(y)*folds(a,y)+(y<.1?.05:.004);strand(list,[Math.sin(a)*r,y,Math.cos(a)*r*.8],[Math.sin(a)+jig(1),y<.1?-.3+jig(.6):jig(1.6),Math.cos(a)+jig(1)],.03+dice()*.04,y<.1?WHITE:0xa81c24)}
 return merge(list)},
/* the head, its ears, nose and the one eye that has stayed on */
head(){const list=[clay.mesh([clay.ball([0,0,0],[.315,.28,.27],CREAM),clay.ball([0,-.085,.19],[.15,.105,.11],CREAM,{k:.07}),
  ...[-1,1].map(s=>clay.ball([s*.235,.225,-.01],[.115,.11,.065],BLACK,{k:.028})),clay.ball([0,-.042,.298],[.048,.033,.03],BLACK,{k:.008})],{cell:.0115,paint:(c,x,y,z)=>{
  if(z>.1)for(const s of[-1,1]){const dx=x-s*.118,dy=y-.028,t=s*.55,u=dx*Math.cos(t)-dy*Math.sin(t),v=dx*Math.sin(t)+dy*Math.cos(t);if(Math.hypot(u/.066,v/.09)<1+noise(x,y,z)*.06)c.set(BLACK)}
  if(z>.2&&((Math.abs(x)<.006&&y>-.125&&y<-.07)||(Math.abs(x)<.045&&Math.abs(y+.128-Math.abs(x)*.4)<.007)))c.set(BLACK);
  thin(c,x,y,z,c.r<.2?[[.27,.3,.02,.08],[-.21,.29,.03,.06],[-.17,-.02,.22,.06]]:[[.03,.26,.1,.14],[-.22,-.08,.17,.09],[0,-.1,.3,.07],[.2,.13,.18,.07]],c.r<.2?dusty:tan)}})];
 dot(list,.04,[.112,.035,.252],0x0c0a0a,[1,1,.8],14);dot(list,.011,[.098,.05,.288],0xffffff);
 /* fur gone to wisps round the edge */
 fray(list,[0,0,0],.315,.28,.2,2.95,26,.035,CREAM);fray(list,[0,0,0],.315,.28,3.5,6,14,.03,CREAM);
 for(const s of[-1,1])fray(list,[s*.235,.225,-.01],.115,.11,s>0?-.3:1.4,s>0?1.8:3.5,9,.03,BLACK);
 return merge(list)},
eye(){const list=[];dot(list,.04,[-.112,.035,.252],0x0c0a0a,[1,1,.8],14);dot(list,.011,[-.126,.05,.288],0xffffff);return merge(list)},
/* where the other eye was: a ragged hole and the threads that held it */
socket(){const list=[];dot(list,.024,[-.112,.035,.248],0x8a7454,[1,1,.35]);dot(list,.012,[-.104,.028,.258],0xf4efe4);
 for(let i=0;i<9;i++){const a=i*.7+jig(.5);strand(list,[-.112+Math.cos(a)*.012,.035+Math.sin(a)*.012,.26],[Math.cos(a),Math.sin(a)-(i%3?0:.8),.25+jig(.3)],.025+dice()*.045,i%3?0x3a2c24:0xbda37a,.0035)}
 return merge(list)},
/* the other paw, about its lower seam, which is all that still holds it. Its torn shoulder, with stuffing,
   sits inside her while it is sewn on */
paw(pivot){const list=[hand(1)],A=V(.15,.53,.05),ax=V(.13,-.045,.11).normalize(),u=V(0,1,0).cross(ax).normalize(),w=ax.clone().cross(u);
 const rim=(a,out,back)=>A.clone().addScaledVector(u,Math.cos(a)*out).addScaledVector(w,Math.sin(a)*out).addScaledVector(ax,-back).toArray();
 for(let i=0;i<11;i++){const a=i/11*6.283,b=(i+1)/11*6.283;flap(list,rim(a,.078,.015),rim(b,.078,.015),rim((a+b)/2,.085+jig(.04),.065+dice()*.05),i%4===1?CREAM:i%2?BLACK:0x4a3b35)}
 for(const[a,o,k,r]of[[0,0,.085,.04],[1.6,.035,.075,.03],[3.3,.04,.07,.028],[4.8,.03,.085,.024]])list.push(tint(lumpy(r,1).translate(...rim(a,o,k)),0xfffdf6));
 fray(list,[.315,.47,.19],.11,.12,-1.4,1.8,14,.035,BLACK);return merge(list).translate(-pivot[0],-pivot[1],-pivot[2])},
/* the tear: a ragged hole in the cloth, its edges curling away, stuffing coming out and a few threads still across */
tear(){const list=[],on=(a,y,off)=>{const r=rad(y)*folds(a,y)+off;return[Math.sin(a)*r,y,Math.cos(a)*r*.8]};
 const N=13,edge=Array.from({length:N},(_,i)=>{const t=i/N*6.283,k=i%2?.68+dice()*.2:1+dice()*.3;return[.86+Math.cos(t)*.3*k,.545+Math.sin(t)*.085*k]}),mid=on(.86,.545,.012);
 edge.forEach((p,i)=>{const q=edge[(i+1)%N],P=on(...p,.014),Q=on(...q,.014);flap(list,mid,P,Q,0x5c0e14);
  const a=(p[0]+q[0])/2,y=(p[1]+q[1])/2,out=1.45+dice()*.35;flap(list,P,Q,on(.86+(a-.86)*out,.545+(y-.545)*out,.03+dice()*.04),[0xf7efdc,0xa81c24,0xe0696b][i%3])});
 for(const[a,y,r]of[[.82,.56,.04],[.99,.54,.034],[.89,.51,.027],[.74,.54,.022],[1.08,.575,.022]])list.push(tint(lumpy(r,1).translate(...on(a,y,.012)),0xfffdf6));
 /* and the strip along the bottom that has not given way yet */
 {const a1=on(.66,.49,.016),a2=on(.9,.425,.016),b1=[.285,.485,.175],b2=[.3,.41,.17];flap(list,a1,a2,b2,0xb3202a);flap(list,a1,b2,b1,0xc4222b);
  for(let i=1;i<6;i++){const t=i/6,p=a1.map((v,k)=>lerp(v,b1[k],t));strand(list,p,[jig(.6),1,.2],.02+dice()*.03,i%2?0xd0484c:CREAM,.0035)}}
 /* the last few threads still holding across to the paw */
 for(let i=0;i<5;i++){const p=on(.9+i*.07,.585-i*.016,.035),q=[.29+i*.012,.54-i*.018,.17],d=q.map((v,k)=>v-p[k]);strand(list,p,d,Math.hypot(...d),i%2?CREAM:0xb0252c,.0038)}
 /* more of the dress and chest coming undone */
 for(let i=0;i<26;i++){const a=jig(3.2),y=.2+dice()*.42,r=rad(y)*folds(a,y);strand(list,[Math.sin(a)*r,y,Math.cos(a)*r*.8],[Math.sin(a)+jig(1.6),-.4+jig(1),Math.cos(a)],.025+dice()*.035,dice()<.6?0xd0484c:WHITE,.0035)}
 return merge(list)},
/* and the head's: the fur coming out in tufts */
tufts(){const list=[];for(const[x,y,z]of[[-.09,.3,.07],[.07,.3,.1],[.15,.27,-.02],[-.02,.325,-.02],[.25,.36,.05],[-.3,.06,.08]]){dot(list,.022,[x,y,z],CREAM,[1,.8,1]);strand(list,[x*.9,y*.9,z*.9],[x,y,z],.05,CREAM)}
 for(let i=0;i<22;i++){const a=.4+dice()*2.4;strand(list,[Math.cos(a)*.3,Math.sin(a)*.265,jig(.14)],[Math.cos(a)+jig(1),Math.sin(a)+jig(1),jig(.8)],.04+dice()*.05,CREAM,.0035)}
 return merge(list)}}})();
