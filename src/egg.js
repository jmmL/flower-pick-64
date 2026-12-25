/* ===== the golf egg: a painted shell that can be turned over in the hand, and breaks all the way round ===== */
function eggPath(c,x,y,r){c.beginPath();c.moveTo(x,y-r*1.3);c.bezierCurveTo(x+r*.7,y-r*1.3,x+r,y-r*.35,x+r,y+r*.2);c.bezierCurveTo(x+r,y+r*.8,x+r*.55,y+r*1.1,x,y+r*1.1);c.bezierCurveTo(x-r*.55,y+r*1.1,x-r,y+r*.8,x-r,y+r*.2);c.bezierCurveTo(x-r,y-r*.35,x-r*.7,y-r*1.3,x,y-r*1.3);c.closePath()}
/* a flower stencil: the flower's shape, painted in one colour */
const stencils={};
function stencil(id,col){const key=id+col;if(!stencils[key]){const k=document.createElement('canvas');k.width=k.height=120;drawIcon(k,SPI[id],false);const c=k.getContext('2d');c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,120,120);c.globalCompositeOperation='source-atop';c.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<60;i++){c.beginPath();c.arc((i*47)%120,(i*71)%120,1.6,0,7);c.fill()}stencils[key]=k}return stencils[key]}
/* The paint and the breaks live on the six faces of a cube round the egg, so that nothing is squashed or seamed wherever it lands.
   Directions are x right, y down, z towards the player. egg.R turns the egg's own directions into the screen's. */
const EF=384,EGG_K=190;/* texels along a face; flat pixels to one radian of shell */
const eggFace=(x,y,z)=>{const X=Math.abs(x),Y=Math.abs(y),Z=Math.abs(z);return X>=Y&&X>=Z?(x>0?0:1):Y>=Z?(y>0?2:3):z>0?4:5};
const eggUV=[(x,y,z)=>[y/x,z/x],(x,y,z)=>[y/-x,z/-x],(x,y,z)=>[x/y,z/y],(x,y,z)=>[x/-y,z/-y],(x,y,z)=>[x/z,y/z],(x,y,z)=>[x/-z,y/-z]];
const eggDir=[(a,b)=>[1,a,b],(a,b)=>[-1,a,b],(a,b)=>[a,1,b],(a,b)=>[a,-1,b],(a,b)=>[a,b,1],(a,b)=>[a,b,-1]];
const eggTexel=(skin,x,y,z)=>{const f=eggFace(x,y,z),[a,b]=eggUV[f](x,y,z),i=Math.min(EF-1,(a+1)*EF/2|0),j=Math.min(EF-1,(b+1)*EF/2|0);return skin[f][j*EF+i]};
const unit=v=>{const l=Math.hypot(...v)||1;return v.map(a=>a/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
/* Lay a flat square of shell, size pixels across, on the egg at direction d (e points to its right), let draw paint on it, and press the changes back on. */
let eggFlat=null;
function onShell(skin,d,e,size,draw){if(!eggFlat){eggFlat=document.createElement('canvas')}eggFlat.width=eggFlat.height=size;const g=eggFlat.getContext('2d',{willReadFrequently:true}),h=size/2,f=cross(d,e);
const img=g.createImageData(size,size),px=new Uint32Array(img.data.buffer);
for(let y=0;y<size;y++){const b=(y+.5-h)/EGG_K;for(let x=0;x<size;x++){const a=(x+.5-h)/EGG_K;px[y*size+x]=eggTexel(skin,d[0]+e[0]*a+f[0]*b,d[1]+e[1]*a+f[1]*b,d[2]+e[2]*a+f[2]*b)}}
g.putImageData(img,0,0);draw(g);const now_=new Uint32Array(g.getImageData(0,0,size,size).data.buffer);
const B=16,far=Math.cos(Math.min(1.5,Math.atan(h*1.42/EGG_K)+.12));
for(let s=0;s<6;s++)for(let bj=0;bj<EF;bj+=B)for(let bi=0;bi<EF;bi+=B){if(dot(unit(eggDir[s]((bi+B/2)*2/EF-1,(bj+B/2)*2/EF-1)),d)<far)continue;
for(let j=bj;j<bj+B;j++)for(let i=bi;i<bi+B;i++){const v=eggDir[s]((i+.5)*2/EF-1,(j+.5)*2/EF-1),w=dot(v,d);if(w<=0)continue;const x=Math.floor(dot(v,e)/w*EGG_K+h),y=Math.floor(dot(v,f)/w*EGG_K+h);
if(x<0||y<0||x>=size||y>=size)continue;const q=y*size+x;if(now_[q]!==px[q])skin[s][j*EF+i]=now_[q]}}}
const eggStamp=(skin,m)=>onShell(skin,m.d,m.e,132,g=>g.drawImage(stencil(m.id,m.col),6,6,120,120));
function eggPaint(egg){const key=egg.col+egg.n;if(egg.skin&&egg.key===key)return egg.skin;
const n=parseInt(egg.col.slice(1),16),abgr=(0xff000000|(n&255)<<16|(n&0xff00)|n>>16)>>>0;
if(!egg.skin||egg.base!==egg.col){egg.base=egg.col;egg.skin=Array.from({length:6},()=>new Uint32Array(EF*EF).fill(abgr));egg.marks.forEach(m=>eggStamp(egg.skin,m))}
else eggStamp(egg.skin,egg.marks[egg.marks.length-1]);
egg.key=key;return egg.skin}
/* The picture: for each pixel inside the egg's outline, the point of the shell that shows there. */
const EX=108,EY=51,EW=384,EH=462;let eggPts=null,eggCan=null,eggImg=null;
function eggPoint(x,y,w){const sy=(y-281)/229,nx=(x-300)/w,r=Math.sqrt(Math.max(0,1-sy*sy));return[nx*r,sy,Math.sqrt(Math.max(0,1-nx*nx))*r]}
/* half the outline's width at each height, read off the path itself */
function eggWidths(){const k=document.createElement('canvas');k.width=k.height=600;const g=k.getContext('2d');eggPath(g,300,300,190);const w=[];
for(let y=0;y<600;y++){let lo=0,hi=200;for(let i=0;i<12;i++){const m=(lo+hi)/2;if(g.isPointInPath(300+m,y+.5))lo=m;else hi=m}w.push(lo)}return w}
function eggSetup(){if(eggPts)return;const w=eggWidths();eggPts={w,p:new Float32Array(EW*EH*3)};
for(let j=0;j<EH;j++){const y=EY+j,half=Math.max(1,w[y]);for(let i=0;i<EW;i++){const x=EX+i;if(Math.abs(x+.5-300)<=half+2)eggPts.p.set(eggPoint(clamp(x+.5,300-half,300+half),clamp(y+.5,54,509),half),(j*EW+i)*3)}}
eggCan=document.createElement('canvas');eggCan.width=EW;eggCan.height=EH;eggImg=eggCan.getContext('2d').createImageData(EW,EH)}
const EGG_I=[1,0,0,0,1,0,0,0,1];
function eggShow(c,egg,skin){eggSetup();const R=egg.R||EGG_I,p=eggPts.p,out=new Uint32Array(eggImg.data.buffer);
for(let q=0,o=0;q<out.length;q++,o+=3){const sx=p[o],sy=p[o+1],sz=p[o+2];
/* back to the egg's own direction: R transposed */
const x=R[0]*sx+R[3]*sy+R[6]*sz,y=R[1]*sx+R[4]*sy+R[7]*sz,z=R[2]*sx+R[5]*sy+R[8]*sz,f=eggFace(x,y,z),X=Math.abs(x),Y=Math.abs(y),Z=Math.abs(z);
const a=f<2?y/X:x/(f<4?Y:Z),b=f<4?z/(f<2?X:Y):y/Z,u=clamp((a+1)*EF/2-.5,0,EF-1.001),v=clamp((b+1)*EF/2-.5,0,EF-1.001),i=u|0,j=v|0,s=skin[f],t=j*EF+i,fx=(u-i)*256|0,fy=(v-j)*256|0;
/* smoothed between four texels */
const A=s[t],B=s[t+1],C=s[t+EF],D=s[t+EF+1];if(A===B&&A===C&&A===D){out[q]=A;continue}
const mix=(m,n,k)=>(((m&0xff00ff)*(256-k)+(n&0xff00ff)*k>>>8&0xff00ff)|(((m>>>8&0xff00ff)*(256-k)+(n>>>8&0xff00ff)*k)&0xff00ff00))>>>0;
out[q]=mix(mix(A,B,fx),mix(C,D,fx),fy)}
eggCan.getContext('2d').putImageData(eggImg,0,0);
c.save();eggPath(c,300,300,190);c.clip();c.drawImage(eggCan,EX,EY);
/* the light stays put while the egg turns under it */
const sh=c.createRadialGradient(230,190,20,300,320,300);sh.addColorStop(0,'rgba(255,255,255,.4)');sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,'rgba(60,30,20,.35)');c.fillStyle=sh;c.fillRect(0,0,600,600);c.restore();
eggPath(c,300,300,190);c.lineWidth=8;c.strokeStyle='#3a241a';c.stroke()}
/* roll the egg as a finger drags over it */
function turnEgg(egg,dx,dy){const a=dx/EGG_K,b=dy/EGG_K,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),R=egg.R||EGG_I;
const M_=[ca,0,sa,-sb*sa,cb,sb*ca,-cb*sa,-sb,cb*ca],out=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)out.push(M_[i*3]*R[j]+M_[i*3+1]*R[3+j]+M_[i*3+2]*R[6+j]);egg.R=out}
/* a tap stamps the shell wherever it was touched, the right way up as seen */
function stampEgg(egg,id,col,x,y){eggSetup();const w=eggPts.w[clamp(y|0,0,599)];if(Math.abs(x-300)>w-8||y<66||y>500)return false;
const R=egg.R||EGG_I,own=v=>[0,1,2].map(i=>R[i]*v[0]+R[3+i]*v[1]+R[6+i]*v[2]),s=eggPoint(x,y,w),d=unit(own(s)),right=own([1,0,0]),k=dot(right,d),e=unit(right.map((a,i)=>a-d[i]*k));
egg.marks.push({id,col,d,e});egg.n=(egg.n||0)+1;if(egg.marks.length>60){egg.marks.shift();egg.skin=null}return true}
/* One hit, one break: the shell stars where it was struck, the pieces pull apart, and flecks drop out to show the skin under it.
   A battered egg loses bigger pieces, and they lie about underneath. Where the hits land is fixed: the first faces the player, the rest are spread all round. */
const HITS=(()=>{const F=1.618,v=[];for(const a of[-1,1])for(const b of[-F,F])v.push([0,a,b],[a,b,0],[b,0,a]);
/* tipped so the first is just up and right of the middle, then each as far as can be from those before it */
const to=unit([.22,-.3,.93]),all=v.map(unit),first=all.reduce((m,p)=>dot(p,to)>dot(m,to)?p:m),order=[first];
while(order.length<all.length){const near=p=>Math.max(...order.map(q=>dot(p,q)));order.push(all.filter(p=>!order.includes(p)).reduce((m,p)=>near(p)<near(m)-1e-6?p:m))}return order})();
function breakEgg(egg,dmg){const P=360,can=()=>{const k=document.createElement('canvas');k.width=k.height=P;return k},was=can(),wc=was.getContext('2d'),crumbs=[],holes_=[],skin=eggPaint(egg).map(f=>f.slice());
let c,s=1;const R=()=>(s=s*16807%2147483647)/2147483647,J=v=>(R()-.5)*v;
const path=(g,pts)=>{g.beginPath();pts.forEach(p=>g.lineTo(p[0],p[1]));g.closePath()};
/* broken edges are never straight; the kink depends only on the two ends, so neighbouring pieces still fit */
const rough=p=>p.flatMap((a,i)=>{const b=p[(i+1)%p.length],h=Math.sin((a[0]+b[0])*12.9+(a[1]+b[1])*78.2)*.16,sg=a[0]+a[1]*7<b[0]+b[1]*7?1:-1;return[a,[(a[0]+b[0])/2-(b[1]-a[1])*h*sg,(a[1]+b[1])/2+(b[0]-a[0])*h*sg]]});
const mask=can(),mc=mask.getContext('2d'),lay=can(),lc=lay.getContext('2d');
/* stamp the hole's shape in one colour; with cut, leave only the part that the shape moved by cut does not cover */
const stamp=(col,dx,dy,cut)=>{lc.globalCompositeOperation='source-over';lc.clearRect(0,0,P,P);lc.drawImage(mask,0,0);if(cut){lc.globalCompositeOperation='destination-out';lc.drawImage(mask,cut[0],cut[1])}lc.globalCompositeOperation='source-in';lc.fillStyle=col;lc.fillRect(0,0,P,P);c.drawImage(lay,dx,dy)};
/* the shell's white broken edge round it, then the thin skin inside, shaded under the upper edge */
const hole=ps=>{if(!ps.length)return;mc.clearRect(0,0,P,P);mc.fillStyle=mc.strokeStyle='#000';mc.lineWidth=2;ps.forEach(p=>{path(mc,p);mc.fill();mc.stroke()});
for(const[dx,dy]of[[-3,0],[3,0],[0,-2],[0,4],[2,3],[-2,3]])stamp('#c3a072',dx,dy);
stamp('#fffdf6',0,0);stamp('rgba(110,105,130,.4)',0,0,[5,9]);stamp('rgba(255,255,255,.9)',0,0,[-2,-4])};
const mid=pts=>pts.reduce((m,p)=>[m[0]+p[0]/pts.length,m[1]+p[1]/pts.length],[0,0]);
/* a hairline crack wandering off, thinning as it goes, with a lit lip beside it */
const crack=(x,y,a,len,w)=>{const n=Math.max(2,len/11|0);for(let i=0;i<n;i++){a+=J(1.1);const nx=x+Math.cos(a)*len/n,ny=y+Math.sin(a)*len/n;
for(const[col,o]of[['rgba(255,255,245,.55)',1.6],['#4a2e20',0]]){c.strokeStyle=col;c.lineWidth=Math.max(.8,w*(1-i/n));c.beginPath();c.moveTo(x+o,y+o);c.lineTo(nx+o,ny+o);c.stroke()}
x=nx;y=ny;if(i===1&&len>40)crack(x,y,a+(R()<.5?-.9:.9),len*.4,w*.7)}};
const at_=i=>{const h=HITS[i%HITS.length],d=i<12?h:unit([h[0]+.35,h[1]-.3,h[2]+.25]),e=cross([0,1,0],d);return[d,unit(Math.hypot(...e)>.01?e:[1,0,0])]};
for(let i=0;i<dmg;i++){const[d,e]=at_(i);onShell(skin,d,e,P,g=>{c=g;c.lineCap=c.lineJoin='round';s=9173+i*7919;R();R();R();
const x=P/2,y=P/2,n=7,big=Math.min(1.4,1+dmg*.04),turn=R()*6,ring=[],tip=[],half=[],far=[];
for(let j=0;j<n;j++){const a=turn+(j+J(.5))*6.283/n,r=(27+R()*17)*big,q=r*(1.4+R()*.5);ring.push([x+Math.cos(a)*r,y+Math.sin(a)*r,a]);tip.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}
for(let j=0;j<n;j++){const k=(j+1)%n,m=mid([[x,y],ring[j]]);half.push([m[0]+J(9),m[1]+J(9)]);const o=mid([tip[j],tip[k]]),t=.78+R()*.3;far.push([x+(o[0]-x)*t,y+(o[1]-y)*t])}
/* cells: slivers round the point of impact, and larger plates round those */
const inner=ring.map((p,j)=>{const k=(j+1)%n;return rough([[x,y],half[j],p,ring[k],half[k]])}),outer=ring.map((p,j)=>{const k=(j+1)%n;return rough([p,tip[j],far[j],tip[k],ring[k]])});
const lost=new Set(),first=R()*n|0,holes=dmg<2?0:dmg<4?2:3;
for(let h=0;h<holes;h++)lost.add(inner[(first+h)%n]);if(dmg>=6&&(i%2===0||dmg>=9))lost.add(outer[(first+1)%n]);
wc.clearRect(0,0,P,P);wc.drawImage(g.canvas,0,0);
const cells=dmg>=4?[...inner,...outer.filter((o,j)=>lost.has(o)||(j+first)%3===0)]:inner;
/* the dark of the break, under everything that has come loose */
c.fillStyle='#5e3d28';cells.forEach(p=>{path(c,p);c.fill()});
/* pieces that fall out are noted here; neighbours leave one ragged hole, not several neat ones */
holes_[i]=[...lost];lost.forEach(p=>{const m=mid(p);crumbs.push(p.map(q=>[q[0]-m[0],q[1]-m[1]]))});
cells.filter(p=>!lost.has(p)).forEach(p=>{const m=mid(p);
/* a loose piece: shoved outwards and tipped a little, showing the thickness of the shell along one edge */
const dx=m[0]-x,dy=m[1]-y,d=Math.hypot(dx,dy)||1,push=4+R()*4+Math.min(dmg,8)*.3,shrink=.88+R()*.06,tilt=J(.24);
const move=()=>{c.translate(m[0]+dx/d*push,m[1]+dy/d*push);c.rotate(tilt);c.scale(shrink,shrink);c.translate(-m[0],-m[1])};
c.save();move();c.translate(2.5,4.5);path(c,p);c.fillStyle='#fff1d6';c.fill();c.restore();
c.save();move();path(c,p);c.clip();c.drawImage(was,0,0);c.fillStyle=tilt>0?`rgba(255,255,255,${tilt*2.6})`:`rgba(60,30,20,${-tilt*2.6})`;c.fill();c.restore()});
for(let j=0;j<n;j++){const a=ring[j][2];if(R()<.45)crack(tip[j][0],tip[j][1],a+J(.7),(12+R()*34)*big,2.2);if(R()<.6)crack(ring[j][0],ring[j][1],a,Math.hypot(tip[j][0]-ring[j][0],tip[j][1]-ring[j][1]),3);
if(R()<.3){const k=(j+1)%n;c.strokeStyle='#4a2e20';c.lineWidth=1.6;c.beginPath();for(const p of[tip[j],far[j],tip[k]])c.lineTo(p[0],p[1]);c.stroke()}}})}
/* last of all, so that no later crack or loose piece runs across a gap */
/* a very hard hit also gouges a piece out of the white inside */
holes_.forEach((ps,i)=>{const[d,e]=at_(i);onShell(skin,d,e,P,g=>{c=g;hole(ps);if(i<(egg.hard||0)&&ps.length){const m=mid(ps[0]);scoop(c,(m[0]+P/2)/2,(m[1]+P/2)/2,15)}})});
return{dmg,skin,crumbs}}
/* a ragged, rounded lump, and the hollow one leaves behind */
function lump(c,x,y,r,turn){const p=[];for(let k=0;k<6;k++){const a=turn+k*1.047,q=r*(.75+((k*37)%11)/20);p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}
const m=k=>[(p[k][0]+p[(k+1)%6][0])/2,(p[k][1]+p[(k+1)%6][1])/2];c.beginPath();c.moveTo(...m(5));p.forEach((q,k)=>c.quadraticCurveTo(q[0],q[1],...m(k)));c.closePath()}
function scoop(c,x,y,r){lump(c,x,y,r,x);c.fillStyle='#e6e1d8';c.fill();c.save();c.clip();lump(c,x+3,y+6,r,x);c.fillStyle='#f7f4ec';c.fill();c.restore();c.lineWidth=2;c.strokeStyle='#b9b2a6';lump(c,x,y,r,x);c.stroke()}
/* After very hard hits, lumps of the white tumble out once the foil is off: t is the seconds since then. Says whether any are still on the move. */
function eggBits(c,egg,t){const n=Math.min(12,(egg.hard||0)*3),R_=EGG_I;let moving=false,s=8123;const R=()=>(s=s*16807%2147483647)/2147483647;R();R();R();
/* they come out of the breaks that face the player as the foil comes off */
const holes=HITS.slice(0,Math.min(12,egg.broke.dmg)).map(d=>[0,1,2].map(i=>R_[i*3]*d[0]+R_[i*3+1]*d[1]+R_[i*3+2]*d[2])).filter(p=>p[2]>.2);
for(let i=0;i<n;i++){const h=holes[i%holes.length]||[0,0,1],x0=300+h[0]*170+R()*30-15,y0=285+h[1]*200+R()*20-10,floor=520+R()*52,side=i%2?1:-1,x1=300+side*(10+R()*165),r=11+R()*11,turn=R()*6,
u=Math.max(0,t-i*.16),fall=Math.sqrt((floor-y0)/450),k=Math.min(1,u/fall);
if(!t||u<=0){if(t!=null)moving=true;continue}
const b=u-fall,hop=b>0&&b<.3?Math.sin(b/.3*Math.PI)*16:0,x=x0+(x1-x0)*k,y=k<1?y0+(floor-y0)*k*k:floor-hop;if(b<.3)moving=true;
if(k>=1){c.fillStyle='rgba(58,36,26,.2)';c.beginPath();c.ellipse(x,floor+r*.6,r*1.1,r*.35,0,0,7);c.fill()}
c.save();c.translate(x,y);c.rotate(turn+k*side*3);lump(c,0,0,r,turn);c.fillStyle='#fffdf6';c.fill();c.save();c.clip();lump(c,-3,-4,r,turn);c.rect(60,-60,-120,120);c.fillStyle='rgba(110,105,130,.28)';c.fill('evenodd');c.restore();lump(c,0,0,r,turn);c.lineWidth=2.5;c.lineJoin='round';c.strokeStyle='#8d7c6c';c.stroke();c.restore()}
return moving}
/* the flecks that fell off lie flat below the egg */
function eggCrumbs(c,egg,crumbs){const path=(g,pts)=>{g.beginPath();pts.forEach(p=>g.lineTo(p[0],p[1]));g.closePath()};let s=4447;const R=()=>(s=s*16807%2147483647)/2147483647;R();R();R();c.save();c.lineJoin='round';
crumbs.slice(-16).forEach((p,i)=>{const side=i%2?1:-1,x=300+side*(14+R()*150),y=522+R()*44;c.save();c.translate(x,y);
c.fillStyle='rgba(58,36,26,.22)';c.beginPath();c.ellipse(2,9,17,6,0,0,7);c.fill();c.scale(1,.6);c.rotate(R()*6.283);
const up=R()<.65;c.translate(0,3);path(c,p);c.fillStyle='#d9bd90';c.fill();c.lineWidth=2;c.strokeStyle='#3a241a';c.stroke();c.translate(0,-4);path(c,p);c.fillStyle=up?egg.col:'#fffdf6';c.fill();c.stroke();c.restore()});
c.restore()}
function drawEgg(c,egg,dmg=0){if(!dmg){eggShow(c,egg,eggPaint(egg));return}
if(!egg.broke||egg.broke.dmg!==dmg)egg.broke=breakEgg(egg,dmg);eggShow(c,egg,egg.broke.skin);eggCrumbs(c,egg,egg.broke.crumbs)}
/* dragging turns the egg; a touch that stays put is a tap */
{let d=null;const at=e=>{const r=mg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*600,(e.clientY-r.top)/r.height*600]};
mg.addEventListener('pointerdown',e=>{if(mode!=='mg'||!MG.turn)return;const p=at(e);d={t:MG.turn,p,from:p,moved:false};try{mg.setPointerCapture(e.pointerId)}catch(_){}});
mg.addEventListener('pointermove',e=>{if(!d||d.t!==MG.turn)return;const p=at(e);if(!d.moved&&Math.hypot(p[0]-d.from[0],p[1]-d.from[1])<18)return;d.moved=true;d.t.drag(p[0]-d.p[0],p[1]-d.p[1]);d.p=p});
mg.addEventListener('pointerup',()=>{if(d&&!d.moved&&d.t===MG.turn&&d.t.tap)d.t.tap(...d.from);d=null});mg.addEventListener('pointercancel',()=>d=null)}
