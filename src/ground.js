/* ===== the ground: meadow, hill, cliffs and beach, painted to sit quietly under the flowers =====
   Grass is one flat colour with broad soft-edged patches and small clumps of blades, laid out by where
   they are in the world. So nothing repeats as a grid, and the hill matches the meadow instead of
   stretching it into stripes. Colours are in style.js. */
{let s=41;const r=()=>(s=s*16807%2147483647)/2147483647;
/* smooth noise that tiles, ranked so that a threshold of .7 always means the top 30% */
const noiseT=(()=>{const N=256,v=new Float32Array(N*N);for(const[n,a]of[[5,1],[11,.45],[23,.16]]){const g=Array.from({length:n*n},r),at=(i,j)=>g[(j%n)*n+i%n],ease=t=>t*t*(3-2*t);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const fx=x*n/N,fy=y*n/N,i=fx|0,j=fy|0,u=ease(fx-i),w=ease(fy-j);v[y*N+x]+=a*lerp(lerp(at(i,j),at(i+1,j),u),lerp(at(i,j+1),at(i+1,j+1),u),w)}}
 const order=Array.from(v.keys()).sort((a,b)=>v[a]-v[b]);return ctex(N,N,g=>{const im=g.createImageData(N,N);order.forEach((k,rank)=>{im.data.fill(rank*256/order.length|0,k*4,k*4+3);im.data[k*4+3]=255});g.putImageData(im,0,0)})})();
/* clumps of blades and the odd clover: red is where the darker ink goes, green the lighter */
const marksT=ctex(512,512,g=>{g.fillStyle='#000';g.fillRect(0,0,512,512);g.globalCompositeOperation='lighter';
 const wrap=(x,y,draw)=>{for(const dx of[-512,0,512])for(const dy of[-512,0,512]){g.save();g.translate(x+dx,y+dy);draw();g.restore()}};
 const clump=(k,col)=>{g.fillStyle=col;for(const[dx,lean,h]of[[-5,-8,11],[0,1,17],[5,9,12]]){g.beginPath();g.moveTo((dx-3)*k,0);g.quadraticCurveTo((dx-1+lean*.3)*k,-h*.6*k,(dx+lean)*k,-h*k);g.quadraticCurveTo((dx+2+lean*.4)*k,-h*.5*k,(dx+3)*k,0);g.fill()}};
 const clover=col=>{g.fillStyle=col;for(let i=0;i<3;i++){const a=i*2.094-1.57;g.beginPath();g.arc(Math.cos(a)*4.5,Math.sin(a)*4.5,4,0,7);g.fill()}};
 for(let j=0;j<8;j++)for(let i=0;i<8;i++){const x=i*64+8+r()*48,y=j*64+8+r()*48,k=.75+r()*.55,q=r();
  wrap(x,y,()=>{if(q<.5)clump(k,'#f00');else if(q<.76)clump(k*.85,'#0f0');else if(q<.82)clover('#0f0')})}});
const groundU={map:{value:marksT},noise:{value:noiseT},dark:{value:new T.Color()},lite:{value:new T.Color()},ink:{value:new T.Color()},glint:{value:new T.Color()},marks:{value:1}};
topM.onBeforeCompile=sh=>{cloudy(sh);for(const k in groundU)sh.uniforms['uG'+k]=groundU[k];
 sh.fragmentShader='uniform sampler2D uGmap,uGnoise;uniform vec3 uGdark,uGlite,uGink,uGglint;uniform float uGmarks;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec2 w=vCl;
float n=texture2D(uGnoise,w/67.).r*.64+texture2D(uGnoise,vec2(w.y,-w.x)/23.+.37).r*.36;
diffuseColor.rgb=mix(diffuseColor.rgb,uGdark,1.-smoothstep(.34,.37,n));
diffuseColor.rgb=mix(diffuseColor.rgb,uGlite,smoothstep(.64,.67,n));
/* the marks lie so that blades point up the screen, and gather in drifts with bare ground between */
vec2 q=vec2(w.x*${CYc.toFixed(5)}-w.y*${CYs.toFixed(5)},-(w.x*${CYs.toFixed(5)}+w.y*${CYc.toFixed(5)}))/12.;
vec3 m=texture2D(uGmap,q).rgb*smoothstep(.3,.55,texture2D(uGnoise,w/31.+.61).r)*uGmarks;
diffuseColor.rgb=mix(mix(diffuseColor.rgb,uGink,m.r),uGglint,m.g);}`)};

/* the lip of the island: earth in two layers, with the turf hanging over it in the ground's own colour */
const cliff=top=>ctex(128,128,g=>{g.fillStyle='#b0825c';g.fillRect(0,0,128,128);g.fillStyle='#98704f';g.beginPath();g.moveTo(0,88);for(let x=0;x<=128;x+=4)g.lineTo(x,86+Math.sin(x/128*Math.PI*4)*5);g.lineTo(128,128);g.lineTo(0,128);g.fill();
 for(const[x,y,w]of[[18,62,9],[70,104,11],[102,66,6],[44,112,5]]){g.fillStyle='#c49c74';g.beginPath();g.ellipse(x,y,w,w*.65,0,0,7);g.fill()}
 const turf=(y,col)=>{g.fillStyle=col;g.fillRect(0,0,128,y);for(let x=0;x<128;x+=16){g.beginPath();g.ellipse(x+8,y,9,x%32?11:7,0,0,Math.PI);g.fill()}};
 turf(40,'rgba(70,45,25,.28)');turf(33,top)},24,1);

/* beach: smooth sand with a few wind ripples and a shell here and there */
const beach=ctex(256,256,g=>{g.fillStyle='#ecd7a6';g.fillRect(0,0,256,256);blots(g,30,['rgba(228,204,154,.35)','rgba(246,231,196,.4)'],10,30,256);g.lineCap='round';g.lineWidth=3;
 for(let i=0;i<14;i++){const x=20+r()*200,y=20+r()*216,w=10+r()*14;g.strokeStyle=i%3?'rgba(206,176,124,.55)':'rgba(255,244,214,.8)';g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x,y-6,x+w,y);g.stroke()}
 for(let i=0;i<9;i++){g.fillStyle=['#fbf1dc','#d9b98a','#f1c4ac'][i%3];g.beginPath();g.ellipse(8+r()*240,8+r()*240,3.5,2.6,r()*3,0,7);g.fill()}},12,12);
/* a darker band of damp sand along the water */
const damp={value:1},shore=scene.children.find(o=>o.material===shoreM).geometry,sp=shore.attributes.position;
shore.setAttribute('aSea',new T.BufferAttribute(Float32Array.from({length:sp.count},(_,i)=>shoreD(sp.getX(i),sp.getZ(i))),1));
shoreM.onBeforeCompile=sh=>{cloudy(sh);sh.uniforms.uDamp=damp;sh.uniforms.uGnoise=groundU.noise;
 sh.vertexShader='attribute float aSea;varying float vSea;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvSea=aSea;');
 sh.fragmentShader='uniform float uDamp;uniform sampler2D uGnoise;varying float vSea;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
diffuseColor.rgb*=mix(vec3(1.),vec3(.9,.85,.78),uDamp*smoothstep(-.06,.06,vSea+texture2D(uGnoise,vCl/29.).r*1.1-${(SAND-.9).toFixed(2)}));`)};

const flat=c=>ctex(4,4,g=>{g.fillStyle=c;g.fillRect(0,0,4,4)}),paint={};
for(const k in STYLE.ground){const[base,dark,lite,ink,glint]=STYLE.ground[k];paint[k]={map:flat(base),side:cliff(base),dark,lite,ink,glint}}
for(const k in paint){SEAS[k].ground=paint[k].map;SEAS[k].side=paint[k].side;SEAS[k].shore=beach}
/* winter keeps its snow, with broad blue hollows and no grass showing through */
SEAS.winter.side=cliff('#f4f0ea');
const snow={dark:'#e6e9f2',lite:'#fbf8f2',ink:'#000000',glint:'#000000'};
onSeason.push(k=>{const c=paint[k]||snow;for(const n of['dark','lite','ink','glint'])groundU[n].value.set(c[n]);groundU.marks.value=paint[k]?1:0;damp.value=paint[k]?1:.4;topM.color.setHex(0xffffff)});}
