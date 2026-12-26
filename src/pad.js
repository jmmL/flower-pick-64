/* ===== game controller (Xbox, or any pad the browser knows) ===== */
/* Left stick or d-pad walks, A acts, B jumps (hold it with the Propeller Cap), Menu or Y opens the journal.
   On menus the stick or d-pad moves the highlight, A chooses and B goes back. In the games drawn on a card
   the left stick moves a pointer over the picture and A taps there. Touch, mouse and keys are unchanged. */
/* Edge on Xbox otherwise drives an arrow cursor with the stick; older versions listen to this */
try{navigator.gamepadInputEmulation='gamepad'}catch(e){}
const PAD_DEAD=.28;
const padDot=document.createElement('i');padDot.hidden=true;document.body.appendChild(padDot);padDot.id='paddot';
document.head.appendChild(document.createElement('style')).textContent=`
.padsel{outline:4px solid var(--honey)!important;outline-offset:2px;filter:brightness(1.15)}
#paddot{position:fixed;z-index:12;width:26px;height:26px;margin:-13px 0 0 -13px;border:3px solid #fff;border-radius:50%;box-shadow:0 0 0 3px var(--ink),inset 0 0 0 3px var(--ink);pointer-events:none}
#paddot[hidden]{display:none}`;
let padWas={},padDir='',padWait=0,padEl=null,padAt=null,padScreen='',padCur={x:300,y:300};
function padRead(){const b={};let x=0,y=0,ry=0;
 let list=[];try{list=[...navigator.getGamepads()]}catch(e){}
 for(const p of list){if(!p||!p.connected)continue;p.buttons.forEach((k,i)=>{if(k.pressed)b[i]=1});
  const ax=p.axes;if(Math.hypot(ax[0]||0,ax[1]||0)>Math.hypot(x,y)){x=ax[0];y=ax[1]}if(Math.abs(ax[3]||0)>Math.abs(ry))ry=ax[3]}
 const dx=(b[15]?1:0)-(b[14]?1:0),dy=(b[13]?1:0)-(b[12]?1:0);if(dx||dy){x=dx;y=dy}
 return{b,x,y,ry,m:Math.hypot(x,y)}}
/* what the pad is talking to, front-most first */
function padTop(){return sure?'sure':!artBox.hidden?'art':codeOpen()?'code':mode==='title'?($('tmenu').hidden?'press':'title'):mode==='dialog'&&optOn?'opts':mode==='journal'?'journal':mode==='mg'&&!$('mg').hidden?'mg':mode}
const padRoot={art:()=>artBox,code:()=>$('code'),title:()=>$('tmenu'),journal:()=>$('jour'),sell:()=>$('sell'),mg:()=>$('mg')};
const padItems=root=>[...root.querySelectorAll('button,textarea')].filter(e=>e.getClientRects().length);
const padMid=e=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+r.height/2}};
const padDist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
function padFocus(el){if(padEl&&padEl!==el)padEl.classList.remove('padsel');padEl=el;if(!el)return;el.classList.add('padsel');el.scrollIntoView({block:'nearest'});padAt=padMid(el)}
/* the nearest thing in that direction, things straight ahead first */
function padStep(items,from,dx,dy){const a=padMid(from);let best=null,score=1e9;
 for(const e of items){if(e===from)continue;const p=padMid(e),along=(p.x-a.x)*dx+(p.y-a.y)*dy,across=Math.abs((p.x-a.x)*dy-(p.y-a.y)*dx);
  if(along<4)continue;const s=along*2+across;/* near rows first, then what is most in line */if(s<score){score=s;best=e}}return best}
function padMenu(top,dx,dy){
 if(top==='sure')return surePick(!sureSel);
 if(top==='opts'){const n=dCur.o.length;optIdx=(optIdx+(dy||dx)+n)%n;markOpt();sfx.sel();return}
 const items=padItems(padRoot[top]());if(!items.length)return;
 const from=top==='title'?items[tSel]:padEl;if(!from){padFocus(items[0]);return}
 const to=padStep(items,from,dx,dy);if(!to)return;sfx.sel();
 if(top==='title'){tSel=items.indexOf(to);items.forEach((e,i)=>e.className=i===tSel?'sel':'')}else padFocus(to)}
function padA(top){if(top==='sure')return sureAct();if(top==='press'||top==='title')return titleA();
 if(top==='opts'){if(performance.now()-optAt>350)pickOpt(optIdx);return}
 if(top==='mg'&&MG.slide)return MG.a();if(top==='mg'&&!padDot.hidden)return padTap();
 if(top==='art'||top==='code'||top==='journal'||top==='sell'||(top==='mg'&&padEl)){if(!padEl)return;if(padEl.tagName==='TEXTAREA')padEl.focus();else padEl.click();return}
 act()}
function padB(top){if(top==='art')return closeArt();actB()}
function padTap(){const r=mg.getBoundingClientRect();padDot.style.left=r.left+padCur.x/600*r.width+'px';padDot.style.top=r.top+padCur.y/600*r.height+'px';MG.tap(padCur.x,padCur.y)}
perFrame.push(dt=>{const s=padRead(),was=padWas,hit=i=>s.b[i]&&!was[i];padWas=s.b;
 const top=padTop(),push=s.m>PAD_DEAD;
 if(top!==padScreen){padScreen=top;padFocus(null);padDot.hidden=true;padCur={x:300,y:300}}
 else if(padEl&&!padEl.isConnected&&padRoot[top]){/* the list was drawn again: stay where we were */
  const items=padItems(padRoot[top]());padEl=null;if(items.length)padFocus(items.reduce((a,e)=>padDist(padMid(e),padAt)<padDist(padMid(a),padAt)?e:a))}
 /* walking */
 padWalk=null;
 if(push&&mode==='play'&&top==='play'){const v=rv(s.x/s.m,s.y/s.m);tgt=null;padWalk={x:v.x,z:v.z,sp:Math.min(1,.3+.7*(s.m-PAD_DEAD)/(.9-PAD_DEAD))}}
 else if(push&&mode==='sit')standUp();
 else if(mode==='golf'&&myAim()){/* across aims; up and down chooses how hard, one step a push */
  const v=Math.abs(s.y)>Math.abs(s.x)&&Math.abs(s.y)>.5?-Math.sign(s.y):0;if(v&&v!==G.padUp)golfNudge(v);G.padUp=v;if(!v&&Math.abs(s.x)>PAD_DEAD){G.a-=s.x*dt*1.6;G.msg=''}}
 /* menus: one step per push, then repeating while held */
 const dir=push&&(padRoot[top]||top==='sure'||top==='opts')?Math.abs(s.x)>Math.abs(s.y)?(s.x>0?'r':'l'):(s.y>0?'d':'u'):'';
 /* in a card game the stick is the pointer and the d-pad picks buttons */
 if(top==='mg'&&MG.slide){if(push)MG.turn.drag(s.x*220*dt,0);padDir='';padFocus(null);padDot.hidden=true}
 const pointing=top==='mg'&&!MG.slide&&MG.tap!==noTap&&push&&!(s.b[12]||s.b[13]||s.b[14]||s.b[15]);
 if(pointing){padFocus(null);padDot.hidden=false;padCur.x=clamp(padCur.x+s.x*360*dt,0,600);padCur.y=clamp(padCur.y+s.y*360*dt,0,600);
  const r=mg.getBoundingClientRect();padDot.style.left=r.left+padCur.x/600*r.width+'px';padDot.style.top=r.top+padCur.y/600*r.height+'px';
  if(s.b[0]&&MG.tap===scrape)MG.tap(padCur.x,padCur.y);padDir=''}
 else if(dir&&!(top==='mg'&&MG.slide)){padWait-=dt;if(dir!==padDir||padWait<=0){padWait=dir!==padDir?.4:.16;padDir=dir;if(top==='mg')padDot.hidden=true;
   padMenu(top,dir==='r'?1:dir==='l'?-1:0,dir==='d'?1:dir==='u'?-1:0)}}
 else padDir='';
 /* the right stick scrolls long pages */
 if(Math.abs(s.ry)>PAD_DEAD&&padRoot[top]){const root=padRoot[top](),el=[...root.querySelectorAll(top==='journal'?'#jgrid,.jp,#jdet':'div')].find(e=>e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY));if(el)el.scrollTop+=s.ry*600*dt}
 /* jump stays held for as long as B (or X) is */
 if(hit(1)||hit(2))keys.x=1;else if((was[1]||was[2])&&!s.b[1]&&!s.b[2])keys.x=0;
 if(!Object.keys(s.b).some(i=>!was[i]))return;
 initAudio();if(AC&&AC.state==='suspended')AC.resume();
 /* one press, one thing: whatever it opens must not also take the same press */
 if(hit(0))padA(top);else if(hit(1)||hit(2))padB(top);else if(hit(9)||hit(3)){if(top==='press'||top==='title')titleA();else actS()}
 else if((hit(4)||hit(5))&&top==='journal'){const t=['tFl','tSa','tMa','tFi','tCl','jSet'].filter(id=>!$(id).hidden),i=t.findIndex(id=>$(id).getAttribute('aria-pressed')==='true');$(t[(i+(hit(5)?1:t.length-1))%t.length]).click()}});
