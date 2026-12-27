/* ===== the New Game+ journal pages =====
   Finds opens on a contents page, one card a chapter with its own progress. A chapter is a spread: what has been
   found, taped in with its day, then quiet outlines for what has not. Every group in FINDS (ngplus.js) gets a
   chapter by itself, so a new collection needs no layout of its own. The first game's journal is left as it was. */
let findPage=null,findSel=null;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const bar=(n,of)=>{const i=el('i','jbar'),b=el('b');b.style.width=(of?n/of*100:0)+'%';i.appendChild(b);return i};
const findArt=(f,have,size,cls)=>{const c=el('canvas',cls);c.width=c.height=size;findIcon(c,f,have);return c};
/* something noted today, on a journal that has been going for more than a day */
const newToday=f=>S.day>1&&notes()[f[0]]===S.day;

/* the duck's verdicts, one for every flower, are too many for FINDS: they come from duckVerdicts() when it exists */
const verdicts=()=>typeof duckVerdicts==='function'?duckVerdicts():null;
const chapter=(grid,g,name,n,of,art,fresh)=>{const d=el('button','jc chap'+(n===of?' done':''));d.dataset.group=g;
 d.append(art,el('div','nm',name),el('div','ss',n===of?'All found!':`${n} of ${of}`),bar(n,of));if(fresh)d.appendChild(el('span','stamp','New'));
 d.addEventListener('click',()=>{findPage=g;findSel=null;sfx.pop();renderJournal()});grid.appendChild(d)};
const flowerArt=(id,have,size,cls)=>{const c=el('canvas',cls);c.width=c.height=size;drawIcon(c,SPI[id],!have);return c};
const spreadHead=(grid,name,n,of)=>{const head=el('div','chead'),back=el('button','cback','‹ Back');back.setAttribute('aria-label','Back to all chapters');back.addEventListener('click',()=>{findPage=null;sfx.close();renderJournal()});
 const title=el('div');title.append(el('h3','',name),bar(n,of));head.append(back,title,el('span','n',`${n}/${of}`));grid.appendChild(head)};

function renderChapters(grid){const groups=Object.keys(GROUPS).filter(g=>FINDS.some(f=>f[1]===g));
 for(const g of groups){const list=FINDS.filter(f=>f[1]===g),got=list.filter(f=>notes()[f[0]]),latest=got.reduce((a,f)=>!a||notes()[f[0]]>=notes()[a[0]]?f:a,null);
  chapter(grid,g,GROUPS[g][0],got.length,list.length,findArt(latest||list[0],!!latest,128),got.some(newToday))}
 const v=verdicts();if(v){const got=v.filter(x=>x.n),top=got[got.length-1]||v[0];chapter(grid,'verdicts',"Duck's verdicts",got.length,v.length,flowerArt(top.id,!!top.n,128))}}

function renderVerdicts(grid,det){const v=verdicts(),got=v.filter(x=>x.n),sel=v.find(x=>x.id===findSel)||got[0]||v[0];
 spreadHead(grid,"Duck's verdicts",got.length,v.length);
 for(const x of[...got,...v.filter(x=>!x.n)]){const d=el('button','jc'+(x.n?'':' unk')+(x===sel?' sel':''));d.appendChild(flowerArt(x.id,!!x.n,104));
  if(x.n)d.append(el('div','nm',x.name),el('div','ss',`Quacks: ${x.n}`));else d.setAttribute('aria-label','Not tasted yet');
  d.addEventListener('click',()=>{findSel=x.id;renderJournal()});grid.appendChild(d)}
 det.append(flowerArt(sel.id,!!sel.n,192,'art'),el('b','',sel.n?sel.name:'???'),el('br'),sel.n?sel.line:'The duck has not tried this one.');det.scrollTop=0}

function renderSpread(grid,det){const list=FINDS.filter(f=>f[1]===findPage),got=list.filter(f=>notes()[f[0]]),rest=list.filter(f=>!notes()[f[0]]);
 spreadHead(grid,GROUPS[findPage][0],got.length,list.length);
 const sel=list.find(f=>f[0]===findSel)||got[0]||list[0];
 for(const f of[...got,...rest]){const have=!!notes()[f[0]],d=el('button','jc'+(have?'':' unk')+(f===sel?' sel':''));d.dataset.find=f[0];
  d.appendChild(findArt(f,have,128));
  if(have){d.append(el('div','nm',findName(f)),el('div','ss',`Day ${notes()[f[0]]}`));if(newToday(f))d.appendChild(el('span','stamp','New'))}
  else d.setAttribute('aria-label','Not found yet');
  d.addEventListener('click',()=>{findSel=f[0];renderJournal()});grid.appendChild(d)}
 const have=!!notes()[sel[0]];det.append(findArt(sel,have,192,'art'),el('b','',have?findName(sel):'???'),el('br'));det.scrollTop=0;
 det.append(have?`${sel[1]==='hat'?'A hat of your own.':sel[3]}${sel[1]==='shell'?` You have ${S.q.shells[sel[5]]}.`:''} Noted on day ${notes()[sel[0]]}.`:`Not yet. ${GROUPS[sel[1]][1]}`)}

function renderFinds(grid,det){const view=findPage||'index',at=grid.dataset.view===view?grid.scrollTop:0;grid.dataset.tab='fi';grid.dataset.view=view;grid.innerHTML='';det.innerHTML='';det.hidden=!findPage;
 findPage==='verdicts'&&verdicts()?renderVerdicts(grid,det):findPage&&GROUPS[findPage]?renderSpread(grid,det):renderChapters(grid);grid.scrollTop=at}
/* the Finds tab always opens on the contents */
$('tFi').addEventListener('click',()=>{if(findPage){findPage=null;renderJournal()}});

/* the heading: whose journal it is, and how far along. Club keeps only what no chapter shows */
{const before=renderJournal;renderJournal=()=>{before();document.querySelector('.jh h2').textContent=S.ng?"Erika's Journal":'Flora Journal';
 $('jour').classList.toggle('ng',!!S.ng);const grid=$('jgrid');if(jTab!=='fi')delete grid.dataset.view;if(!S.ng)return;
 const extra=$('jperfect'),flowers=flowerList().length,count=$('jcount');count.textContent='';
 const meter=(name,n,of)=>{const m=el('span','jm');m.append(el('span','',`${name} ${n}/${of}`),bar(n,of));return m};
 count.append(meter('Flowers',found(),flowers),meter('Finds',findsGot(),findList().length),el('span','jd',`Day ${S.day}\n${S.coins} coins`));/* perfect.js counts them: shown here as a third meter, in gold */
 if(extra){const m=meter('★ Perfect',perfectCount(),flowers);m.id='jperfect';count.insertBefore(m,count.querySelector('.jd'))}
 if(jTab==='cl'){const w=grid.querySelector('.club');if(!w)return;
  for(const h of[...w.querySelectorAll('h3')])if(h.textContent==='Garden visitors'||h.textContent==='Shell collection'){h.nextElementSibling.remove();h.remove()}}}}

document.head.appendChild(document.createElement('style')).textContent=`
.jbar{display:block;height:7px;border-radius:9px;background:rgba(58,36,26,.14);overflow:hidden}.jbar b{display:block;height:100%;border-radius:9px;background:var(--l-accent)}
#jour.ng #jcount{display:flex;flex:1 1 100%;flex-wrap:wrap;align-items:flex-end;gap:2px 14px;line-height:1.05}
.jd{white-space:pre;text-align:right}
/* upright, the day and coins sit beside the title, which saves a line for the pages below */
@media(orientation:portrait){#jour.ng .jh{position:relative}#jour.ng .jd{position:absolute;right:56px;top:7px;line-height:1;font-size:14px}}
@media(orientation:portrait) and (max-width:370px){#jour.ng .jd{right:20px}}
.jm{display:flex;flex-direction:column;gap:2px;min-width:86px}#jperfect .jbar b{background:#e8b030}
#jdet .pfline{margin:2px 0;font-weight:700;color:var(--l-small)}.jd{margin-left:auto}
#jgrid[data-tab=fi]{gap:14px 10px;align-content:start}
#jgrid .chap{gap:3px;padding:8px 8px 9px;min-height:0}
#jgrid .chap canvas{width:60px;height:60px}
#jgrid .chap .nm{font-size:21px}
.chap .jbar{align-self:stretch;margin:2px 6px 0}
#jgrid .chap.done .jbar b{background:#86a85a}
#jgrid[data-view=index]{grid-template-columns:repeat(auto-fill,minmax(128px,1fr))}
.chead{grid-column:1/-1;display:flex;align-items:center;gap:10px}.chead>div{flex:1;min-width:0}
.chead h3{margin:0 0 3px;font:800 16px var(--l-font);color:var(--l-heading)}
.chead .n{font-size:19px}
.cback{flex:none;min-height:40px;padding:4px 12px;border:2px solid var(--l-ink);border-radius:999px;background:var(--l-paper);color:var(--l-ink);box-shadow:0 2px 0 var(--l-ink);font-size:15px}
#jgrid[data-tab=fi] .jc .nm{overflow-wrap:anywhere}
#jgrid .jc.unk{background:transparent;border:2px dashed rgba(58,36,26,.28);box-shadow:none;transform:none;justify-content:center}
#jgrid .jc.unk::before{display:none}
#jgrid .jc.unk canvas{opacity:.5}
#jgrid .jc.unk.sel{border-color:var(--l-accent);background:rgba(232,132,95,.12)}
.stamp{position:absolute;right:-3px;top:4px;padding:0 6px;border:2px solid var(--l-accent);border-radius:6px;background:var(--l-paper);color:var(--l-heading);font-size:14px;transform:rotate(9deg)}
/* two chapters across on a phone, and finds three across */
@media(max-width:600px){#jgrid[data-view=index]{grid-template-columns:repeat(2,minmax(0,1fr));min-height:272px}}
@media(max-width:420px){.jm{min-width:0;font-size:17px}#jour.ng #jcount{gap:2px 9px}}
@media(max-width:359px){.jm{font-size:14px}#jour.ng #jcount{gap:2px 6px}}
@media(max-width:360px){#jgrid .chap canvas{width:48px;height:48px}#jgrid .chap .nm{font-size:18px}}
@media(max-height:600px) and (orientation:portrait){#jgrid[data-view=index]{min-height:232px}#jgrid .chap canvas{width:40px;height:40px}}
@media(orientation:landscape) and (max-height:500px){#jgrid[data-view=index]{grid-area:3/1/4/3;grid-template-columns:repeat(4,minmax(0,1fr))}.jp:has(#jgrid[data-view=index]) .jf{grid-column:1/-1}
#jgrid .chap canvas{width:40px;height:40px}#jgrid .chap{padding:6px}#jgrid .chap .nm{font-size:18px}
#jour.ng #jcount{flex:1 1 0;justify-content:flex-end;font-size:16px}.jd{margin-left:6px;white-space:normal}}`;
