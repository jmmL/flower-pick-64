/* ===== title screen: the logo, and a close-up of the three friends outside the cottage ===== */

/* ---- logo ---- */
const LOGOS={
 summer:{top:['#fffaf0','#ffd45c','#c9822c'],low:['#ff9a6e','#e4503c','#9c2f27'],bloom:[8,'#fffaf0','#f2a93c'],leaf:'#6fae45',badge:['#f2a93c','#2f8a4c','#1d5c31']},
 spring:{top:['#fffaf0','#ffe07a','#c9902c'],low:['#ff9ebd','#e2588a','#99305c'],bloom:[5,'#ffc4d8','#ffd45c'],leaf:'#8cc44e',badge:['#ff9ebd','#3f9a55','#246a37']},
 autumn:{top:['#fff4d6','#ffc247','#b06a1c'],low:['#f98a3c','#cf4a24','#83280f'],bloom:[12,'#ffb52e','#7a3f1d'],leaf:'#d9772b',badge:['#ffb52e','#8a4a24','#5a2c12']},
 winter:{top:['#ffffff','#d8ecff','#6f95c4'],low:['#f0685c','#bd2f2c','#7c1a1e'],bloom:[7,'#e0453c','#ffd45c'],leaf:'#3f8456',badge:['#fffaf0','#2e6b4a','#184530'],snow:true},
};
function drawLogo(){const c=LOGOS[season]||LOGOS.summer,K='#3a241a',F="'Lilita One',system-ui,sans-serif";
const petals=(n,rx,ry,d,fill,sw)=>Array.from({length:n},(_,i)=>`<ellipse cy="${-d}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${K}" stroke-width="${sw}" transform="rotate(${i*360/n})"/>`).join('');
const leaf=(x,y,r)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(1.05)" d="M0 0C14-18 42-18 58 0C42 18 14 18 0 0ZM8 0H40" fill="${c.leaf}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>`;
/* one chunky letter with a solid side under it */
const letter=(ch,x,y,size,rot,face,side)=>{const t=(dy,fill,st,sw)=>`<text y="${dy}" font-family="${F}" font-size="${size}" text-anchor="middle" fill="${fill}" stroke="${st}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke">${ch}</text>`;
 let s=t(11,K,K,13);for(let d=9;d>0;d-=1.5)s+=t(d,side,side,3);return `<g transform="translate(${x} ${y}) rotate(${rot})">${s}${t(0,K,K,7)}${t(0,face,face,0)}</g>`};
const cap=(x,y,r,w)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${w})" d="M-22 4C-28-6-12-12-4-9C2-16 18-13 20-6C30-3 26 8 18 5C14 12 6 10 4 4C-4 2-8 14-14 8C-16 5-19 6-22 4Z" fill="#fff" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/>`;
const grad=(id,g)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="${g[0]}"/><stop offset="1" stop-color="${g[1]}"/></linearGradient>`;
const [n,pc,mid]=c.bloom;
let s=`<defs>${grad('lgTop',c.top)}${grad('lgLow',c.low)}</defs>`+leaf(52,150,155)+leaf(346,62,-30);
for(const [ch,x,y,r] of [['F',47,108,-9],['L',105,100,-4],['W',245,94,2],['E',311,100,5],['R',368,111,10]])s+=letter(ch,x,y,104,r,'url(#lgTop)',c.top[2]);
s+=`<g transform="translate(169 64) scale(1.2)"><g class="spin">${petals(n,n<7?17:n>9?8:11,n<7?21:19,n<7?20:22,pc,4)}</g><circle r="16" fill="${mid}" stroke="${K}" stroke-width="4"/><circle cx="-5" cy="-6" r="4" fill="#fff" opacity=".6"/></g>`;
for(const [ch,x,y,r] of [['P',92,218,-7],['I',152,211,-2],['C',212,212,3],['K',294,220,7]])s+=letter(ch,x,y,134,r,'url(#lgLow)',c.low[2]);
if(c.snow)s+=cap(46,36,-9,1)+cap(103,28,-4,.85)+cap(313,28,5,.9)+cap(372,40,10,.85)+cap(88,123,-7,1.05)+cap(154,117,-2,.8)+cap(300,126,7,.95);
s+=`<g transform="translate(330 250) rotate(9)">${petals(12,11,15,38,c.badge[0],4)}<circle r="39" fill="${c.badge[1]}" stroke="${K}" stroke-width="5"/></g>`+letter('64',330,265,46,9,'#fffaf0',c.badge[2]);
$('logo').innerHTML=s}
onSeason.push(drawLogo);

/* ---- the scene behind it ---- */
let tScene=null;
/* the ink lines read depth, so they have to be told whenever the near edge of the view moves */
const NEAR=cam.near,setNear=n=>{cam.near=n;cam.updateProjectionMatrix();const u=compM.uniforms.lNF;if(u)u.value.x=n};
const tSpot=cot(1.5,8.5),tOut=rv(0,1),tRight=rv(1,0),tAt=(a,b)=>({x:tSpot.x+tRight.x*a+tOut.x*b,z:tSpot.z+tRight.z*a+tOut.z*b});
/* a few blooms set round the friends; they are scenery, so they stay out of the list you can pick from */
const TBEDS=[[-3.4,-.6],[-3.1,1],[-2.8,2.3],[3.3,-.4],[3,1.3],[2.7,2.4],[3.8,-2.6]];
function dressTitle(){const pool=SP.filter(s=>s.common&&inSeason(s)),beds=[];
if(pool.length)TBEDS.forEach(([a,b],i)=>{const p=tAt(a,b),f=mkFlower(pool[i%Math.min(2,pool.length)],p.x,p.z,{bloom:1});flowers.pop();f.g.scale.setScalar(f.sc*.55);beds.push(f)});
tScene={season,beds,hid:[]};clearTitle();
/* whatever stands right in front of the lens is cut away, not drawn across the picture */
setNear(3)}
/* sliding the camera across swings near things further than far ones, so the blooms slide with it */
function slideBeds(side,d){tScene.beds.forEach((f,i)=>{const [a,b]=TBEDS[i],p=tAt(a+side*b/d,b);f.g.position.x=p.x;f.g.position.z=p.z})}
/* meadow flowers that grow near the camera would fill the screen, so they wait out of sight */
function clearTitle(){for(const f of flowers)if(f.g.visible&&f.st!=='held'&&Math.hypot(f.x-tSpot.x,f.z-tSpot.z)<13){f.g.visible=false;tScene.hid.push(f)}}
function undressTitle(){if(!tScene)return;tScene.beds.forEach(f=>scene.remove(f.g));tScene.hid.forEach(f=>f.g.visible=true);tScene=null;setNear(NEAR)}
/* frame the three in whatever room the logo and the buttons leave: below the logo on an upright screen,
   beside it on a wide one. TFITW is the room they need across, TFITH up, in world units */
const TFITW=5.1,TFITH=3.1,TEYE=2.7,TFITB=1.5;
function titleCam(){if(tScene&&tScene.season!==season)undressTitle();if(!tScene)dressTitle();
const W=innerWidth,H=innerHeight,f=H/2/Math.tan(cam.fov*Math.PI/360),
 logo=$('logo').getBoundingClientRect(),ui=($('tmenu').hidden?$('press'):$('tmenu')).getBoundingClientRect(),
 wide=W>H,x0=wide?Math.max(logo.right,ui.right):0,y0=wide?0:logo.bottom-H*.02,y1=wide?H-22:ui.top,
 fw=Math.max(80,W-x0),fh=Math.max(80,y1-y0),
 d=Math.max(wide?8.5:9,TFITW*f/fw-TFITB,TFITH*f/fh),
 /* feet rest near the foot of the space, and the picture is slid across to centre them in it */
 feet=y1-Math.max(8,(fh-TFITH*f/d)*.3),
 ly=TEYE+d*Math.tan(Math.atan(-TEYE/d)-Math.atan((H/2-feet)/f)),
 side=-(x0+fw/2-W/2)/f*d+Math.sin(now*.25)*.12;
slideBeds(side,d);
camT.set(tSpot.x+tOut.x*d+tRight.x*side,TEYE,tSpot.z+tOut.z*d+tRight.z*side);lookT.set(tSpot.x+tRight.x*side,ly,tSpot.z+tRight.z*side)}
/* stand the friends on their marks; leaving the title, starting the game puts everyone back */
perFrame.push(()=>{if(mode!=='title'){undressTitle();return}
if(tScene)clearTitle();
/* whose journal is open stands in the middle: Erika's, in New Game+ */
const mid=slot==='plus'?ERI:HERO,side=mid===ERI?GUS:ERI,stand=(k,x,z,ang)=>{Object.assign(k,{x,z,y:0,ang,mv:0});if(k===HERO)Object.assign(pl,{x,z,y:0,vx:0,vz:0,vy:0,ang,pose:''});else k.st='cut';k.g.visible=true};
stand(mid,tSpot.x,tSpot.z,CYAW+.1);
for(const [k,a,turn] of [[side,1.75,-.2],[MAG,-1.8,.25]]){const p=tAt(a,-TFITB);stand(k,p.x,p.z,CYAW+turn)}});
drawLogo();
