/* ===== Gus's three ways of painting, and Erika's fourth =====
   Each style turns the same captured view into a picture, on the CPU with a 2D canvas (no shaders, so every
   phone paints alike). A view is {W,H,col,ink}: the pixels without the game's outlines, and with them.
   To change one, edit its paint(); to add or swap one, edit the PAINTINGS list at the bottom. */
const PAINTINGS=(()=>{
const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const step=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
/* smooth noise, 0 to 1, with a bump every `size` pixels */
function noise(W,H,size){const w=Math.ceil(W/size)+2,h=Math.ceil(H/size)+2,g=new Float32Array(w*h),o=new Float32Array(W*H);for(let i=0;i<g.length;i++)g[i]=Math.random();
for(let y=0;y<H;y++){const fy=y/size,j=fy|0,v=step(0,1,fy-j);for(let x=0;x<W;x++){const fx=x/size,i=fx|0,u=step(0,1,fx-i),k=j*w+i;o[y*W+x]=lerp(lerp(g[k],g[k+1],u),lerp(g[k+w],g[k+w+1],u),v)}}return o}
/* a box blur of one channel, run twice so it is round enough */
function blur(a,W,H,r){let src=a;const out=new Float32Array(a.length),tmp=new Float32Array(a.length);
for(let pass=0;pass<2;pass++){for(let y=0;y<H;y++){let s=0;const row=y*W;for(let x=-r;x<=r;x++)s+=src[row+clamp(x,0,W-1)];for(let x=0;x<W;x++){tmp[row+x]=s/(2*r+1);s+=src[row+Math.min(W-1,x+r+1)]-src[row+Math.max(0,x-r)]}}
for(let x=0;x<W;x++){let s=0;for(let y=-r;y<=r;y++)s+=tmp[clamp(y,0,H-1)*W+x];for(let y=0;y<H;y++){out[y*W+x]=s/(2*r+1);s+=tmp[Math.min(H-1,y+r+1)*W+x]-tmp[Math.max(0,y-r)*W+x]}}src=out}return out}
const planes=(px,n)=>[0,1,2].map(c=>{const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=px[i*4+c];return a});
const lumOf=px=>{const a=new Float32Array(px.length/4);for(let i=0;i<a.length;i++)a[i]=.299*px[i*4]+.587*px[i*4+1]+.114*px[i*4+2];return a};
const put=(W,H,f)=>{const c=sheet(W,H),g=c.getContext('2d'),d=g.createImageData(W,H),p=[0,0,0];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;f(i,x,y,p);d.data[i*4]=p[0];d.data[i*4+1]=p[1];d.data[i*4+2]=p[2];d.data[i*4+3]=255}g.putImageData(d,0,0);return c};
/* which pixels the game's own outline darkened: a clean drawing of every shape in view */
const lineMask=v=>{const a=lumOf(v.col),b=lumOf(v.ink),o=new Float32Array(a.length);for(let i=0;i<o.length;i++)o[i]=step(8,60,a[i]-b[i]);return o};

/* --- charcoal: the outlines, a few details, smudged and hatched shade, all catching the tooth of the paper --- */
function charcoal(v){const{W,H}=v,n=W*H,L=lumOf(v.col),lines=lineMask(v),soft=blur(L,W,H,3),fine=blur(L,W,H,1),wide=blur(L,W,H,4);
const sorted=Float32Array.from(soft).sort(),lo=sorted[n*.03|0],hi=Math.max(lo+70,sorted[n*.92|0]),mean=sorted[n>>1];
const night=step(130,60,mean),wx=noise(W,H,7),wy=noise(W,H,7),tooth=noise(W,H,2.2),fibre=noise(W,H,1),cloud=noise(W,H,46),
streak=(()=>{const s=noise(W*2,H*2,1.4);const long=noise(W*2,H*2,26);return(x,y)=>{const u=(x+y*.9)|0,w=(y-x*.5+W)|0;return s[clamp(w,0,H*2-1)*W*2+clamp(u>>3,0,W*2-1)]*.75+long[y*W*2+x]*.25}})();
const at=(a,x,y)=>a[clamp(y|0,0,H-1)*W+clamp(x|0,0,W-1)];
return put(W,H,(i,x,y,p)=>{
 const dx=(wx[i]-.5)*4,dy=(wy[i]-.5)*4;
 /* two passes of the same line, a little apart, as a hand goes over it */
 const line=Math.max(at(lines,x+dx*.6,y+dy*.6),.5*at(lines,x-dy+1,y+dx))*(.75+.5*cloud[i]);
 const detail=step(5,22,at(wide,x+dx*.5,y+dy*.5)-at(fine,x+dx*.5,y+dy*.5))*.6;
 const tone=clamp(1-(at(soft,x+dx*2,y+dy*2)-lo)/(hi-lo),0,1),shade=Math.pow(tone,1.5)*(1-.18*night)+.2*night;
 const s=streak(x,y),hatch=step(.62-shade*.45,.95-shade*.3,s)*step(.15,.3,shade);
 let d=shade*.5*(.8+.45*cloud[i])+hatch*.34+Math.max(line*.92,detail);
 d=clamp(d*(.62+.78*tooth[i])-.035,0,.94);
 const paper=242+(fibre[i]-.5)*16+(cloud[i]-.5)*10;
 p[0]=lerp(paper,38,d);p[1]=lerp(paper-4,33,d);p[2]=lerp(paper-13,32,d)})}

/* --- watercolour: flat wet washes that wander off their lines, darker where they dried, on rough white paper --- */
function kuwahara(px,W,H,r){const w=W+1,tab=[0,1,2,3].map(()=>new Float64Array(w*(H+1)));
for(let y=0;y<H;y++){const run=[0,0,0,0];for(let x=0;x<W;x++){const i=(y*W+x)*4,l=.299*px[i]+.587*px[i+1]+.114*px[i+2];run[0]+=px[i];run[1]+=px[i+1];run[2]+=px[i+2];run[3]+=l*l;for(let c=0;c<4;c++)tab[c][(y+1)*w+x+1]=tab[c][y*w+x+1]+run[c]}}
const out=[0,1,2].map(()=>new Float32Array(W*H)),m=[0,0,0];
for(let y=0;y<H;y++)for(let x=0;x<W;x++){let best=1e18;const i=y*W+x;
 for(let q=0;q<4;q++){const x0=Math.max(0,q&1?x:x-r),x1=Math.min(W,(q&1?x+r:x)+1),y0=Math.max(0,q&2?y:y-r),y1=Math.min(H,(q&2?y+r:y)+1),k=(x1-x0)*(y1-y0),a=y1*w+x1,b=y0*w+x1,c=y1*w+x0,d=y0*w+x0;
  for(let j=0;j<3;j++){const t=tab[j];m[j]=(t[a]-t[b]-t[c]+t[d])/k}
  const t=tab[3],lm=.299*m[0]+.587*m[1]+.114*m[2],vary=(t[a]-t[b]-t[c]+t[d])/k-lm*lm;
  if(vary<best){best=vary;out[0][i]=m[0];out[1][i]=m[1];out[2][i]=m[2]}}}
return out}
function watercolour(v){const{W,H}=v,n=W*H,flat=kuwahara(v.col,W,H,5),wet=flat.map(a=>blur(a,W,H,7)),lines=lineMask(v);
const wx=noise(W,H,16),wy=noise(W,H,16),jx=noise(W,H,4),jy=noise(W,H,4),bleedN=noise(W,H,58),pool=noise(W,H,34),bloom=noise(W,H,12),tooth=noise(W,H,2),grain=noise(W,H,5),edgeN=noise(W,H,22),edgeF=noise(W,H,5);
const idx=new Int32Array(n);for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i++){const X=clamp(x+(wx[i]-.5)*13+(jx[i]-.5)*5|0,0,W-1),Y=clamp(y+(wy[i]-.5)*13+(jy[i]-.5)*5|0,0,H-1);idx[i]=Y*W+X}
const c=flat.map((a,k)=>{const o=new Float32Array(n);for(let i=0;i<n;i++)o[i]=lerp(a[idx[i]],wet[k][idx[i]],step(.5,.78,bleedN[i]));return o}),soft=c.map(a=>blur(a,W,H,3));
return put(W,H,(i,x,y,p)=>{
 const rim=clamp((Math.abs(c[0][i]-soft[0][i])+Math.abs(c[1][i]-soft[1][i])+Math.abs(c[2][i]-soft[2][i]))/70,0,1);
 const mid=(c[0][i]+c[1][i]+c[2][i])/3,line=lines[idx[i]];
 const paper=247+(tooth[i]-.5)*13+(grain[i]-.5)*5;
 /* the white margin, ragged where the brush stopped */
 const far=Math.min(x,W-1-x,y,H-1-y)+(edgeN[i]-.5)*22+(edgeF[i]-.5)*6+(tooth[i]-.5)*5,on=step(2,12,far),lip=on*(1-step(9,19,far));
 for(let k=0;k<3;k++){const col=clamp(mid+(c[k][i]-mid)*1.22,0,255);let d=1-col/255;
  d*=.84*(.88+.24*pool[i]+.1*(bloom[i]-.5));d*=1+rim*.45+lip*.35;d+=rim*.03+line*.14;d*=1+(grain[i]-.5)*.16+(.5-tooth[i])*.14;
  p[k]=paper*(1-clamp(d*on,0,.93))}
 p[2]*=.975})}

/* --- impressionist oil: thick dabs of broken colour that follow the shapes, lit so the paint stands up --- */
function oil(v){const{W,H}=v,n=W*H,px=v.col,L=lumOf(px);
/* which way the shapes run at each spot, so a stroke can lie along them */
const xx=new Float32Array(n),yy=new Float32Array(n),xy=new Float32Array(n);
for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x,gx=L[i+1]-L[i-1]+.5*(L[i-W+1]-L[i-W-1]+L[i+W+1]-L[i+W-1]),gy=L[i+W]-L[i-W]+.5*(L[i+W-1]-L[i-W-1]+L[i+W+1]-L[i-W+1]);xx[i]=gx*gx;yy[i]=gy*gy;xy[i]=gx*gy}
const Jx=blur(xx,W,H,7),Jy=blur(yy,W,H,7),Jd=blur(xy,W,H,7),swirl=noise(W,H,60);
const angle=(x,y)=>{const i=clamp(y|0,0,H-1)*W+clamp(x|0,0,W-1),a=Jx[i]-Jy[i],b=2*Jd[i],sure=Math.hypot(a,b)/(Jx[i]+Jy[i]+1),busy=step(30,500,Jx[i]+Jy[i]);
 return sure*busy>.18?.5*Math.atan2(b,a)+Math.PI/2:-.55+(swirl[i]-.5)*3.4};
const colour=sheet(W,H),g=colour.getContext('2d'),high=sheet(W,H),h=high.getContext('2d');
const src=sheet(W,H);src.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px),W,H),0,0);
g.filter='blur(4px)';g.drawImage(src,-6,-6,W+12,H+12);g.filter='none';g.drawImage(colour,0,0);h.fillStyle='#808080';h.fillRect(0,0,W,H);
g.lineCap=h.lineCap='round';g.lineJoin=h.lineJoin='round';
const dab=(x,y,wid,len,ref,jit)=>{const i=clamp(y|0,0,H-1)*W+clamp(x|0,0,W-1);
 let r=ref[0][i],gg=ref[1][i],b=ref[2][i];const m=(r+gg+b)/3,warm=rand(-jit,jit),light=rand(-jit,jit)*.8;
 r=m+(r-m)*1.28+light+warm;gg=m+(gg-m)*1.28+light+rand(-jit,jit)*.5;b=m+(b-m)*1.28+light-warm;
 const a=angle(x,y)+rand(-.22,.22),ux=Math.cos(a),uy=Math.sin(a),bend=rand(-.22,.22)*len;
 const path=(ctx,off,short)=>{const hl=len*short/2,ox=-uy*off,oy=ux*off;ctx.beginPath();ctx.moveTo(x-ux*hl+ox,y-uy*hl+oy);ctx.quadraticCurveTo(x-uy*bend+ox,y+ux*bend+oy,x+ux*hl+ox,y+uy*hl+oy);ctx.stroke()};
 const rgb=k=>`rgb(${clamp(r+k,0,255)|0},${clamp(gg+k,0,255)|0},${clamp(b+k,0,255)|0})`;
 g.strokeStyle=rgb(0);g.lineWidth=wid;path(g,0,1);
 h.strokeStyle=`rgb(${140+rand(-14,14)|0},128,128)`;h.lineWidth=wid;path(h,0,1);
 /* bristle tracks through the dab */
 for(const off of[-.27,.05,.3]){const k=rand(-24,26);g.strokeStyle=rgb(k);g.lineWidth=Math.max(.8,wid*.14);path(g,off*wid,rand(.6,.95));h.strokeStyle=k>0?'#b4b4b4':'#5c5c5c';h.lineWidth=g.lineWidth;path(h,off*wid,.85)}};
const layer=(gap,wid,len,soften,need,jit)=>{const ref=planes(px,n).map(a=>soften?blur(a,W,H,soften):a),now_=need?g.getImageData(0,0,W,H).data:null,spots=[];
 for(let y=gap/2;y<H;y+=gap)for(let x=gap/2;x<W;x+=gap){const X=clamp(x+rand(-.5,.5)*gap,0,W-1),Y=clamp(y+rand(-.5,.5)*gap,0,H-1),i=(Y|0)*W+(X|0);
  if(!need||Math.abs(ref[0][i]-now_[i*4])+Math.abs(ref[1][i]-now_[i*4+1])+Math.abs(ref[2][i]-now_[i*4+2])>need)spots.push([X,Y,Math.random()])}
 spots.sort((a,b)=>a[2]-b[2]);for(const[x,y]of spots)dab(x,y,wid*rand(.8,1.2),len*rand(.7,1.3),ref,jit)};
layer(8,13,24,4,0,17);layer(6,7.5,16,2,30,15);layer(3.5,4.2,9,1,46,11);layer(2.5,2.4,5,0,80,7);
const c=g.getImageData(0,0,W,H).data,t=h.getImageData(0,0,W,H).data,weave=noise(W,H,2.4),H_=new Float32Array(n);for(let i=0;i<n;i++)H_[i]=t[i*4];
const relief=blur(H_,W,H,1);
return put(W,H,(i,x,y,p)=>{const a=Math.max(0,y-1)*W+Math.max(0,x-1),b=Math.min(H-1,y+1)*W+Math.min(W-1,x+1),lit=1+clamp((relief[a]-relief[b])/210,-.2,.22)+(weave[i]-.5)*.05;
 for(let k=0;k<3;k++)p[k]=c[i*4+k]*lit+(lit>1.06?(lit-1.06)*150:0)})}

/* --- wax crayon, New Game+ only: a box of sixteen colours scribbled back and forth on white paper,
   waxy where the paper stands up and bare where it dips, fat wobbly outlines and a sun drawn in the corner --- */
const BOX=[[252,250,242],[255,214,40],[250,140,35],[226,58,52],[240,130,170],[142,86,184],[52,92,196],[92,176,236],[34,128,72],[126,190,58],[158,210,52],[48,98,56],[138,86,50],[222,172,112],[150,150,160],[52,44,60]];
function crayon(v){const{W,H}=v,n=W*H,flat=kuwahara(v.col,W,H,4),lines=lineMask(v),night=step(125,65,blur(lumOf(v.col),W,H,8).sort()[n>>1]);
const wx=noise(W,H,24),wy=noise(W,H,24),jx=noise(W,H,5),jy=noise(W,H,5),tooth=noise(W,H,2.4),fine=noise(W,H,1.2),press=noise(W,H,40);
/* a child presses harder and picks brighter than the world really is */
const pick=new Uint8Array(n);for(let i=0;i<n;i++){const r=flat[0][i],g=flat[1][i],b=flat[2][i],m=(r+g+b)/3,lift=1+.3*night,R=clamp((m+(r-m)*1.3)*lift,0,255),G=clamp((m+(g-m)*1.3)*lift,0,255),B=clamp((m+(b-m)*1.3)*lift,0,255);
 let best=1e9;for(let k=0;k<BOX.length-1;k++){const c=BOX[k],dr=R-c[0],dg=G-c[1],db=B-c[2],rm=(R+c[0])/2,d=(2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db;if(d<best){best=d;pick[i]=k}}}
/* long streaks, one sheet of them for each direction of the hand */
const long=Math.ceil(Math.hypot(W,H))+4,along=noise(long,long,3),gaps=noise(long,long,13);
const angles=BOX.map((c,k)=>-.9+(k*.61%1.5));
const at=(x,y)=>clamp(y|0,0,H-1)*W+clamp(x|0,0,W-1);
const pic=put(W,H,(i,x,y,p)=>{
 /* the colouring wanders over its lines */
 const j=at(x+(wx[i]-.5)*9+(jx[i]-.5)*4,y+(wy[i]-.5)*9+(jy[i]-.5)*4),k=pick[j],c=BOX[k];
 const a=angles[k],ca=Math.cos(a),sa=Math.sin(a),u=x*ca+y*sa+long/2-(W*ca+H*sa)/2,w=y*ca-x*sa+long/2-(H*ca-W*sa)/2;
 /* squeeze along the stroke, so the noise draws out into streaks */
 const q=clamp(w*.8|0,0,long-1)*long+clamp(u/9|0,0,long-1),s=along[q]*.7+gaps[clamp(w|0,0,long-1)*long+clamp(u/3|0,0,long-1)]*.3;
 const wax=clamp((s-.5)*2.6+(tooth[i]-.5)*.9+(fine[i]-.5)*.5+(press[i]-.5)*.5+.9,0,1),cover=k?step(.12,.62,wax):0;
 const paper=250+(fine[i]-.5)*10+(tooth[i]-.5)*6,shade=1+(s-.5)*.34;
 for(let m=0;m<3;m++)p[m]=lerp(paper-(m===2?9:m),c[m]*shade,cover*.96);
 /* one fat dark line round everything, gone over a little crookedly */
 const lx=x+(jx[i]-.5)*5,ly=y+(jy[i]-.5)*5,line=Math.max(lines[at(lx,ly)],lines[at(lx+1.6,ly)],lines[at(lx,ly+1.6)]);
 const d=clamp(step(.15,.9,line)*(.45+1.1*tooth[i])*(.8+.4*press[i]),0,.88);
 for(let m=0;m<3;m++)p[m]=lerp(p[m],BOX[BOX.length-1][m],d)});
/* the sun (or the moon and stars) that every good drawing has in its corner */
const g=pic.getContext('2d'),R=W*.085,cx=W-R*1.7,cy=R*1.7;g.lineCap=g.lineJoin='round';
const wobble=(pts,col,wid)=>{g.strokeStyle=col;g.lineWidth=wid;g.globalAlpha=.9;for(let pass=0;pass<2;pass++){g.beginPath();pts.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x+rand(-1.8,1.8),y+rand(-1.8,1.8)));g.stroke()}g.globalAlpha=1};
const scribble=(x,y,r,col)=>{const pts=[];for(let t=-r;t<=r;t+=3.4){const h=Math.sqrt(Math.max(0,r*r-t*t)),up=pts.length%2?h:-h;pts.push([x+t+up*.35,y+up])}wobble(pts,col,3.6)};
const ring=(x,y,r,col,wid)=>wobble(Array.from({length:22},(_,i)=>[x+Math.cos(i/20*6.283)*r,y+Math.sin(i/20*6.283)*r]),col,wid);
if(night){scribble(cx,cy,R*.8,'#fff0a0');ring(cx,cy,R*.8,'#fad028',3.5);
 for(const[sx,sy]of[[W*.16,R],[W*.38,R*2.1],[W*.6,R*.9]])for(let k=0;k<3;k++){const a=k*1.047+.3,r=R*.42;wobble([[sx-Math.cos(a)*r,sy-Math.sin(a)*r],[sx+Math.cos(a)*r,sy+Math.sin(a)*r]],'#ffd628',2.6)}}
else{scribble(cx,cy,R*.82,'#ffd628');ring(cx,cy,R*.82,'#fa8c23',3.5);
 for(let k=0;k<10;k++){const a=k*.628+.2,far=R*(k%2?1.55:1.9);wobble([[cx+Math.cos(a)*R*1.15,cy+Math.sin(a)*R*1.15],[cx+Math.cos(a)*far,cy+Math.sin(a)*far]],'#fa8c23',4.5)}}
return pic}

return[{id:'charcoal',name:'Charcoal',clearAir:true,paint:charcoal},{id:'water',name:'Watercolour',paint:watercolour},{id:'oil',name:'Oils',paint:oil},{id:'crayon',name:'Crayon',plus:true,paint:crayon}]})();
