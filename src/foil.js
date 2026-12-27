/* ===== gold foil on the New Game+ journal =====
   Erika's journal only: a foil fillet and corner fittings on the page, her name stamped in foil on a leather label,
   and foil on what has been finished (complete chapters, Perfect flowers). The first journal is left as it was.
   All CSS, so there is nothing for a phone's graphics chip to get wrong. After journal.js in build.sh. */
/* the heading is rebuilt on every render; it keeps its gleam class only for the moment after the book opens */
{const before=renderJournal;renderJournal=()=>{before();if(!S.ng)return;const h=document.querySelector('.jh h2'),s=document.createElement('span');s.textContent=h.textContent;h.textContent='';h.appendChild(s)};
 let t=0;const open=openJournal;openJournal=()=>{const j=$('jour');clearTimeout(t);j.classList.add('gleam');t=setTimeout(()=>j.classList.remove('gleam'),2600);open()}}
{const FOIL='linear-gradient(105deg,#d9a53c 0%,#f7d774 14%,#fff8d6 22%,#e9bb4e 32%,#d29c34 46%,#f4d06a 62%,#fffbe4 70%,#e3b044 82%,#f7d774 100%)',
 /* a brighter cut for small things, light enough for dark ink to sit on */
 SOFT='linear-gradient(105deg,#e5b54a,#fbe08a 24%,#fff6c8 34%,#e9bd55 52%,#f8da7c 76%,#e5b54a)',
 /* one corner fitting: a curl each way and a leaf between, turned for the other three */
 corner=turn=>{const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a5731c"/><stop offset=".3" stop-color="#f3ce66"/><stop offset=".45" stop-color="#fff2b4"/><stop offset=".7" stop-color="#c68f2a"/><stop offset="1" stop-color="#8f6216"/></linearGradient></defs><g transform="rotate(${turn} 20 20)" fill="url(#g)" stroke="#7a5214" stroke-width=".8" stroke-linejoin="round"><path d="M2 2H36C33 3 31 5 31 7.500C31 10 34.5 10 34 7.800C37 9 35.5 14 31 13C27 12 26 8 27 6.500H12C9 6.500 6.500 9 6.500 12V27C8 26 12 27 13 31C14 35.500 9 37 7.800 34C10 34.500 10 31 7.500 31C5 31 3 33 2 36Z"/><path d="M9.500 9.500C16 9 21 12 22 22C12 21 9 16 9.500 9.500Z"/></g></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(svg)}")`},
 line=(at,size)=>`${FOIL} ${at}/${size} no-repeat`,
 page=[...[[0,'left 2px top 2px'],[90,'right 2px top 2px'],[180,'right 2px bottom 2px'],[270,'left 2px bottom 2px']].map(([turn,at])=>`${corner(turn)} ${at}/34px 34px no-repeat`),
  line('center top 3px','calc(100% - 20px) 2.5px'),line('center bottom 3px','calc(100% - 20px) 2.5px'),line('left 3px center','2.5px calc(100% - 20px)'),line('right 3px center','2.5px calc(100% - 20px)'),
  'repeating-linear-gradient(transparent 0 27px,rgba(138,91,58,.12) 27px 28px)'].join(',');
document.head.appendChild(document.createElement('style')).textContent=`
#jour.ng .jp.box{background:${page},var(--l-page);box-shadow:0 0 0 3px var(--ink),0 0 0 5px #d9a53c,0 0 0 7px var(--ink),0 8px 0 7px rgba(0,0,0,.25),inset 7px 0 10px -6px rgba(58,36,26,.45)}
/* her name, stamped on a leather label */
#jour.ng .jh h2{padding:0 6px;background:#43221b;border:2px solid var(--ink);border-radius:10px;box-shadow:inset 0 0 0 2px #43221b,inset 0 0 0 3.5px #d9a53c,0 2px 0 rgba(58,36,26,.3);line-height:1;font-size:33px}
#jour.ng .jh h2 span{display:block;padding:2px 9px 3px 5px;background:${FOIL} 0 0/100% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;filter:drop-shadow(0 1.5px 0 rgba(0,0,0,.55))}
#jour.gleam.ng .jh h2 span{background-size:260% 100%;animation:foilgleam 2.2s .15s ease-out both}
@keyframes foilgleam{from{background-position:100% 0}to{background-position:0 0}}
@media(prefers-reduced-motion:reduce){#jour.gleam.ng .jh h2 span{animation:none;background-size:100% 100%}}
#jour.ng .jtabs button[aria-pressed=true],#jour.ng .jf button[aria-pressed=true]{background:${SOFT};color:var(--l-ink)}
#jour.ng #jdet{border-image:${FOIL} 1;border-top-style:solid;border-top-width:2.5px}
/* finished things earn foil: a full chapter, and a Perfect flower */
#jour.ng #jgrid .chap.done,#jour.ng #jgrid .jc:has(.pf){box-shadow:0 0 0 2px #c8922e,0 0 0 3.5px #f7d774,0 4px 8px rgba(58,36,26,.22)}
#jour.ng #jgrid .jc.sel:has(.pf){box-shadow:0 0 0 2px var(--l-accent),0 0 0 4.5px #e9bb4e,0 4px 8px rgba(58,36,26,.22)}
#jour.ng #jgrid .chap.done::before,#jour.ng #jgrid .jc:has(.pf)::before{background:${SOFT};box-shadow:0 0 0 1px rgba(122,82,20,.55)}
#jour.ng #jgrid .chap.done .jbar b,#jour.ng .chead .jbar b[style*="100%"],#jour.ng #jperfect .jbar b{background:${SOFT}}
@media(orientation:landscape) and (max-height:500px){#jour.ng #jdet{border:0}#jour.ng .jh h2{font-size:24px}}
@media(max-height:600px) and (orientation:portrait){#jour.ng .jh h2{font-size:25px}}
@media(max-width:360px){#jour.ng .jh h2{font-size:25px}}`}
