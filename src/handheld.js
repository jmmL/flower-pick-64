/* ===== Magnús's handheld: once 250 coins have been earned, he buys a little folding console with two
   screens and a copy of Germ Warfare. Kept in S.q.handheld. It has no name or maker's mark. */
const HANDHELD_AT=250;
/* every coin ever earned, spent or not, in S.earned. A save from before this was counted starts from
   what it still has plus what it can be seen to have spent */
let earnBook=null,earnSeen=0;
function tallyCoins(){if(earnBook!==S){earnBook=S;earnSeen=S.coins;
 if(S.earned===undefined)S.earned=S.coins+10*S.hintN+(S.q.snork?PRICE:0)+S.hats.reduce((t,id)=>t+((HAT_LIST.find(h=>h.id===id)||{}).p||0),0)}
 S.earned+=Math.max(0,S.coins-earnSeen);earnSeen=S.coins}
{const before=save;save=show=>{tallyCoins();before(show)}}
perFrame.push(tallyCoins);

/* --- the games he owns. To add one: push {id,name,has,draw} here, where draw(top,bottom,t) paints the two
   GW by GH screens, and give it its own story moment and flag. The screens show the last one he has --- */
const HANDHELD_GAMES=[{id:'germ',name:'Germ Warfare',has:()=>!!S.q.handheld,draw:drawGermWar}];
function drawGame(t){const g=HANDHELD_GAMES.filter(g=>g.has()).pop()||HANDHELD_GAMES[0];g.draw(...gwScreens.map(c=>c.getContext('2d')),t)}

/* --- Germ Warfare on its screens, in its own look: stained-slide pink, purple germs, a white blood cell --- */
const GW=96,GH=72,gwScreens=[0,1].map(()=>{const c=document.createElement('canvas');c.width=GW;c.height=GH;return c});
/* just the letters of the name, 5 wide and 5 tall, one number a row */
const GWFONT={G:[15,16,19,17,15],E:[31,16,30,16,31],R:[30,17,30,18,17],M:[17,27,21,17,17],W:[17,17,21,27,17],A:[14,17,31,17,17],F:[31,16,30,16,16]};
function gwWord(g,word,y){let x=(GW-word.length*7+2)>>1;for(const ch of word){GWFONT[ch].forEach((row,j)=>{for(let i=0;i<5;i++)if(row&(16>>i)){g.fillStyle='#e0518a';g.fillRect(x+i+1,y+j*2+1,1,2);g.fillStyle='#fff';g.fillRect(x+i,y+j*2,1,2)}});x+=7}}
const gwDisc=(g,x,y,r,fill,edge)=>{for(const[rr,col]of[[r,edge],[r-1,fill]]){g.fillStyle=col;for(let j=-rr;j<=rr;j++){const w=Math.round(Math.sqrt(rr*rr-j*j+rr*.8));g.fillRect(Math.round(x)-w,Math.round(y)+j,w*2+1,1)}}};
/* a short chain of cocci */
function gwGerm(g,x,y,n,a){for(let i=0;i<n;i++){const px=x+Math.cos(a)*i*4,py=y+Math.sin(a)*i*4+(i&1);gwDisc(g,px,py,3,'#7b35b5','#35104f');g.fillStyle='#c48ae8';g.fillRect(Math.round(px)-1,Math.round(py)-1,1,1)}}
function gwSlide(g,scroll){g.fillStyle='#c39aab';g.fillRect(0,0,GW,GH);g.fillStyle='#b88a9e';
for(let j=-1;j<6;j++)for(let i=0;i<7;i++){const x=i*18+(j&1)*9-6,y=j*16+scroll%32;g.fillRect(x,y,14,1);g.fillRect(x,y,1,11);g.fillStyle='#a8748c';g.fillRect(x+6,y+5,3,3);g.fillStyle='#b88a9e'}}
function drawGermWar(a,b,t){
/* top screen: the name, and more germs on their way */
gwSlide(a,t*9);for(let i=0;i<4;i++)gwGerm(a,(i*29+13+Math.sin(t*1.4+i*2)*5)%GW,(i*23+t*8)%(GH+16)-8,2+i%3,i*1.7+t*.6);
a.fillStyle='rgba(30,16,48,.82)';a.fillRect(0,4,GW,36);gwWord(a,'GERM',9);gwWord(a,'WARFARE',25);
/* bottom screen: a neutrophil holding them off */
gwSlide(b,t*9);const hx=48+Math.sin(t*1.1)*26,hy=56;
for(let i=0;i<3;i++){const k=(t*.55+i/3)%1,x=16+i*31+Math.sin(t*2+i)*4,y=k*40-4;if(k<.78)gwGerm(b,x,y,2+i%2,i*2+t);
 else{b.fillStyle='#ffd24a';for(let j=0;j<8;j++){const q=j*.785,r=(k-.78)*55;b.fillRect(Math.round(x+Math.cos(q)*r),Math.round(y+Math.sin(q)*r),2,2)}}}
for(let i=0;i<4;i++){const k=(t*2.2+i/4)%1;gwDisc(b,48+Math.sin((t-k*.45)*1.1)*26,hy-8-k*48,2,'#fff2a8','#d9791f')}
gwDisc(b,hx,hy+Math.sin(t*5),8,'#f6dbe8','#a9467c');for(const[dx,dy]of[[-3,-1],[1,-3],[3,1],[-1,3]])gwDisc(b,hx+dx,hy+dy+Math.sin(t*5),3,'#6f78c8','#3c3f8c');
b.fillStyle='rgba(30,16,48,.82)';b.fillRect(0,GH-7,GW,7);b.fillStyle='#e0518a';b.fillRect(3,GH-5,42,3);b.fillStyle='#ffd24a';for(let i=0;i<3;i++)b.fillRect(GW-6-i*6,GH-5,4,3)}
drawGame(0);

/* --- the handheld itself, small enough for his hands --- */
const ds=new T.Group(),gwTex=gwScreens.map(c=>{const t=new T.CanvasTexture(c);t.magFilter=t.minFilter=T.NearestFilter;t.generateMipmaps=false;return t});
{const shell=L(0x3f6fb5),dark=L(0x22242c),lid=new T.Group(),box=(p,w,h,d,m,x,y,z)=>prop(p,new T.BoxGeometry(w,h,d),m,x,y,z);
const screen=(p,i,x,y,z,rx)=>{box(p,.29,.012,.22,dark,x,y,z).rotation.x=rx;const s=prop(p,new T.PlaneGeometry(.26,.195),B(0xffffff,{map:gwTex[i]}),x,y,z);s.rotation.x=rx-Math.PI/2;s.translateZ(.008)};
/* the near half lies flat in his paws: screen, a cross on the left, four buttons on the right */
box(ds,.54,.05,.3,shell,0,0,0);screen(ds,1,0,.022,0,0);
box(ds,.07,.02,.025,dark,-.205,.03,.01);box(ds,.025,.02,.07,dark,-.205,.03,.01);
for(const[x,z,c]of[[0,-.032,0x4fb06a],[0,.032,0xf2c25c],[-.032,0,0x5a8ae0],[.032,0,0xe0564a]])prop(ds,new T.CylinderGeometry(.017,.017,.02,10),L(c),.205+x,.03,.01+z);
/* the far half stands up from the hinge and leans away from him */
lid.position.set(0,.02,.165);lid.rotation.x=-1.27;box(lid,.54,.04,.3,shell,0,0,.15);
box(lid,.29,.006,.22,dark,0,.021,.15);
const s=prop(lid,new T.PlaneGeometry(.26,.195),B(0xffffff,{map:gwTex[0]}),0,.026,.15);s.rotation.set(-Math.PI/2,0,Math.PI);
prop(lid,Sph(.012,8,6),B(0x8affb0),.19,-.022,.04);
ds.add(lid);ds.scale.setScalar(1.15);shad(ds);ds.traverse(m=>{if(m.isMesh)m.receiveShadow=false})}

/* He sits over it whenever he is at the club with nothing else to do */
let dsShow=false;/* true while the scene brings it out */
const dsWanted=()=>(dsShow||!!S.q.handheld&&MAG.st==='base'&&!isNight())&&!MAG.pose&&!(MAG.hop>0)&&MAG.hold.children.every(c=>c===ds);
{const before=animKid;animKid=(k,dt)=>{if(k===MAG){const want=dsWanted();if(want!==(ds.parent===MAG.hold))want?MAG.hold.add(ds):MAG.hold.remove(ds)}
before(k,dt);if(k===MAG&&ds.parent&&!(k.talk>0))k.hd.rotation.x=.3}}

/* --- a close look, held up above the talk box --- */
let dsBig=null,gwT=0,gwDrawn=0;
document.head.appendChild(document.createElement('style')).textContent=`
#ds{position:fixed;z-index:5;left:8px;right:8px;top:calc(max(8px,env(safe-area-inset-top)) + 8vh);bottom:calc(var(--lift,0px) + max(12px,env(safe-area-inset-bottom)) + 14px);display:flex;align-items:center;justify-content:center;pointer-events:none}
#ds canvas{max-width:100%;max-height:100%;filter:drop-shadow(0 8px 14px rgba(0,0,0,.35))}
@media(max-height:500px){#ds{top:8px}}`;
function drawHandheld(){const g=dsBig.getContext('2d');g.imageSmoothingEnabled=false;g.clearRect(0,0,500,560);
const panel=(x,y,w,h,r,fill)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();g.fillStyle=fill;g.fill();g.lineWidth=5;g.strokeStyle='#22140e';g.stroke()};
const dot=(x,y,r,fill)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=fill;g.fill();g.lineWidth=3;g.strokeStyle='#22140e';g.stroke()};
panel(20,6,460,262,26,'#3f6fb5');panel(130,262,240,18,8,'#2c5590');panel(4,276,492,278,30,'#4a7cc4');
panel(98,24,304,232,8,'#22242c');g.drawImage(gwScreens[0],106,32,288,216);
panel(98,296,304,232,8,'#22242c');g.drawImage(gwScreens[1],106,304,288,216);
panel(30,388,42,14,3,'#22242c');panel(44,374,14,42,3,'#22242c');g.fillStyle='#22242c';g.fillRect(33,391,36,8);
for(const[x,y,c]of[[0,-22,'#4fb06a'],[0,22,'#f2c25c'],[-22,0,'#5a8ae0'],[22,0,'#e0564a']])dot(449+x,395+y,11,c);
for(const x of[44,56,68])for(const y of[80,92,104,116]){dot(x,y,2,'#22242c');dot(500-x,y,2,'#22242c')}
dot(456,252,5,'#8affb0')}
function showHandheld(on){if(!on){if(dsBig)dsBig.parentNode.remove();dsBig=null;return}
if(dsBig)return;const d=document.createElement('div');d.id='ds';dsBig=document.createElement('canvas');dsBig.width=500;dsBig.height=560;dsBig.setAttribute('role','img');dsBig.setAttribute('aria-label','A little two-screen console playing Germ Warfare');d.appendChild(dsBig);document.body.appendChild(d);drawHandheld()}
/* redraw a dozen times a second, and only while someone can see it */
perFrame.push(dt=>{gwT+=dt;if(dsBig&&mode==='title')showHandheld(false);
if(gwT-gwDrawn<.08||!dsBig&&!(ds.parent&&area==='top'&&Math.hypot(pl.x-MAG.x,pl.z-MAG.z)<14))return;gwDrawn=gwT;
drawGame(gwT);gwTex.forEach(t=>t.needsUpdate=true);if(dsBig)drawHandheld()});
const bleeps=()=>[523,659,784,1047,784,1047].forEach((f,i)=>tweet(i*.09,f,f,.08,.05,'square'));

async function handheldMoment(){
await storyStart(BASE.x,BASE.z,[.2,2.7,5.2],[0,1,0],[[MAG,.1,.3,0],[ERI,-1.35,.1,.6],[GUS,1.5,.7,-1.2]],CYAW,[-1.6,1.2]);
await say([[SE,'Gus has had SO many coins off us. I did a sum.'],[SM,'So I counted mine. I have been saving since for ever.']]);
dsShow=true;sfx.magic();burst(MAG.x,1.3,MAG.z,[0xfff6d0,0x9ad8ff,0xffc0d8],26,{spd:1.6,up:2.5});MAG.hop=.6;await wait(.9);
showHandheld(true);bleeps();
await say([[SM,'LOOK. It folds. It has two screens. TWO.'],[SM,'And I got a game. Germ Warfare! You are a white blood cell, and you zap germs.'],[SE,'Is that germ me? I had a cold.'],[SM,"It's very educational. I can say neutrophil now."],[SG,'What would you take for it?'],[SM,'NO.']]);
showHandheld(false);S.q.handheld=1;save(true);await storyEnd();dsShow=false}
async function peekGame(){showHandheld(true);bleeps();
await say([[SM,pickOne(['No touching. You have soil on your paws.','I am on the lungs. It is extremely serious down there.','Watch this! Zap. ZAP. Did you see?','I nearly beat the big one. Then Mum said tea.'])]]);showHandheld(false)}
