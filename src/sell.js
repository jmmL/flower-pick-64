/* ===== selling: a page of the satchel to pick from, newest first ===== */
const SORTS={new:['Newest',(a,b)=>b.i-a.i],price:['Top price',(a,b)=>b.v-a.v||b.i-a.i],name:['A to Z',(a,b)=>a.s.name.localeCompare(b.s.name)||b.v-a.v||b.i-a.i]};
let sellSort='new';try{const v=localStorage.getItem('fp64sort');if(SORTS[v])sellSort=v}catch(e){}
let sellRes=null,sellAt=0,sellEl=null;
/* a word on anything you might be sorry to sell */
function sellTag(x){if(playAs==='erika'&&!S.ng)return'';
if(x.id===S.wish)return'Wish';
if(S.q.crownAsk&&!S.q.crownDone&&CROWN[season].includes(x.id))return'Crown';
if(S.q.fairAsk&&!S.q.fairDone&&x.g==='S'&&SPI[x.id].r>=3)return'Fair';
return''}
/* resolves with the sample's place in the satchel, or -1 */
function pickSale(){return new Promise(r=>{sellRes=r;sellAt=performance.now();sellEl=null;mode='sell';$('dlg').hidden=true;$('hint').hidden=true;liftPad();$('sell').hidden=false;renderSale();$('sgrid').scrollTop=0})}
function sellDone(i=-1){if(!sellRes)return;const r=sellRes;sellRes=null;$('sell').hidden=true;mode='dialog';sfx[i<0?'close':'ok']();r(i)}
function renderSale(){$('scount').textContent=`${S.satchel.length} in your satchel · ${S.coins} coins`;
for(const k in SORTS)$('sort-'+k).setAttribute('aria-pressed',k===sellSort);
const grid=$('sgrid');grid.innerHTML='';sellEl=null;
S.satchel.map((x,i)=>({x,i,s:SPI[x.id],v:worth(x)})).sort(SORTS[sellSort][1]).forEach(it=>{const{x,s}=it,d=document.createElement('button');d.className='jc';
const add=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;d.appendChild(e);return e};
const c=add('canvas');c.width=c.height=104;drawIcon(c,s,false);
add('div','',s.name);add('div','st',GR[x.g][0]+' · '+x.cm+'cm'+(x.vis?' ★':''));
const p=add('div','price',String(it.v));p.insertAdjacentHTML('afterbegin','<i class="coin"></i>');p.setAttribute('aria-label',`worth ${it.v} coins`);
const t=sellTag(x);if(t)add('b','tag',t);
/* the press that opened the page must not also sell something */
d.addEventListener('click',()=>{if(performance.now()-sellAt>350)sellDone(it.i)});grid.appendChild(d)})}
/* keys: move about the page, choose */
function sellKey(dx,dy){const items=padItems($('sell'));if(!items.length)return;
const to=sellEl&&sellEl.isConnected?padStep(items,sellEl,dx,dy):$('sgrid').firstElementChild;if(!to)return;
if(sellEl)sellEl.classList.remove('padsel');sellEl=to;to.classList.add('padsel');to.scrollIntoView({block:'nearest'});sfx.sel()}
const sellAct=()=>{const e=padEl&&padEl.isConnected&&$('sell').contains(padEl)?padEl:sellEl;if(e&&e.isConnected)e.click()};
for(const k in SORTS)$('sort-'+k).addEventListener('click',()=>{sellSort=k;try{localStorage.setItem('fp64sort',k)}catch(e){}sfx.sel();renderSale();$('sgrid').scrollTop=0});
$('sDone').addEventListener('click',()=>sellDone());

document.head.appendChild(document.createElement('style')).textContent=`
#sell{position:fixed;inset:0;background:rgba(30,18,12,.55);display:grid;grid-template:minmax(0,1fr)/minmax(0,1fr);place-items:center;padding:max(10px,env(safe-area-inset-top)) max(10px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(10px,env(safe-area-inset-left));z-index:7}
#sell[hidden]{display:none}
#sell .jp{display:flex;flex-direction:column;height:auto;max-height:100%;overflow:hidden}
#sell .jh,#sell .jtabs,#sell #sDone{flex:none}
#sell .jtabs button{color:var(--l-ink)}#sell .jtabs button[aria-pressed=true]{color:#fff}
#sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));grid-auto-rows:max-content;gap:12px 10px;padding:8px 4px 6px;overflow-y:auto;flex:0 1 auto;min-height:0;align-content:start}
#sgrid .jc{justify-content:flex-start}
#sgrid canvas{width:58px;height:58px}
#sgrid .price{display:flex;align-items:center;gap:4px;margin-top:auto;font-size:19px;color:var(--l-heading)}
#sgrid .price .coin{width:15px;height:15px;flex:none}
#sgrid .tag{position:absolute;top:8px;right:-3px;background:var(--l-accent);color:#fff;border-radius:999px;padding:1px 7px;font-size:14px;font-weight:700}
#sDone{align-self:center;min-width:160px;min-height:44px;border:2px solid var(--l-ink);border-radius:999px;background:var(--l-paper);color:var(--l-ink);box-shadow:0 2px 0 var(--l-ink);font-size:17px}
@media(max-width:600px){#sgrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 8px}#sgrid .jc{font-size:16px}}
@media(max-width:360px){#sgrid canvas{width:46px;height:46px}#sgrid .tag{font-size:12px}}
/* sideways: the heading and sort buttons share a line, to leave room for flowers */
@media(orientation:landscape) and (max-height:500px){#sell .jp{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr) auto;max-height:100%}
#sell .jh{grid-area:1/1;align-items:center;justify-content:flex-start}#sell .jtabs{grid-area:1/2}#sgrid{grid-area:2/1/3/3}#sDone{grid-area:3/1/4/3;justify-self:center;min-height:36px}#sgrid canvas{width:44px;height:44px}}`;
