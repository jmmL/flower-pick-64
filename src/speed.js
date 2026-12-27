/* ===== speed readout: hidden, only with ?speed on the address =====
   Shows frames a second while you play. The button takes a one-minute tour of the busiest places and
   lists how each one ran. Nothing is saved while it is on, so it cannot touch a real journal.
   TOUR is also what tests/phones.js measures, and window.__speed is there to read from Web Inspector. */
const tourAt=(s,wx,time,x,z)=>()=>{if(season!==s)applySeason(s);area='top';S.day=5;S.wx=wx;setupWeather();WX.rain=+(wx==='rain');WX.fog=+(wx==='fog');WX.heavy=+(wx==='snow');tday=time;Object.assign(pl,{x,z,y:groundAt(x,z,9),vx:0,vz:0})};
const TOUR=[
  ['Summer meadow',tourAt('summer','clear',.3,-21,-4)],
  ['Spring stream, rain',tourAt('spring','rain',.3,18,8)],
  ['Autumn hill, dusk',tourAt('autumn','clear',.62,14,8)],
  ['Winter, snowing',tourAt('winter','snow',.3,29,-12)],
  ['Full moon',tourAt('summer','fullmoon',.8,19,2)],
  ['Crystal cave',()=>{area='cave';tday=.3;Object.assign(pl,{x:CAVE.x,z:CAVE.z,y:0})}],
  ['Coral reef',()=>{if(season!=='summer')applySeason('summer');tday=.35;S.q.dived=1;area='reef';const q=rAt(0,8);Object.assign(pl,{x:q.x,z:q.z,y:0})}],
  ['Winter cottage, night',tourAt('winter','clear',.85,-26,-10)],
];
/* everything the last frame drew, shadows and glow included */
function countDraws(){R.info.autoReset=false;const n={calls:R.info.render.calls,triangles:R.info.render.triangles};R.info.reset();return n}
if(/[?&]speed\b/.test(location.search)){
  save=()=>{};
  const out=window.__speed={device:'',load:0,now:null,tour:[],done:false,errors:[]};
  addEventListener('error',e=>out.errors.push(String(e.message)));addEventListener('unhandledrejection',e=>out.errors.push(String(e.reason)));
  const box=document.createElement('div'),text=document.createElement('pre'),go=document.createElement('button');
  box.id='speed';box.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top) + 4px);z-index:20;background:rgba(0,0,0,.78);color:#fff;font:11px/1.35 ui-monospace,monospace;padding:5px 8px;border-radius:8px;text-align:center;width:max-content;max-width:96vw;max-height:80vh;overflow:auto;user-select:text;-webkit-user-select:text';
  text.style.cssText='margin:0;white-space:pre-wrap;text-align:left';go.textContent='Run 1-minute tour';go.style.cssText='margin-top:4px;color:#000;font:inherit;padding:4px 10px';
  box.append(text,go);document.body.append(box);
  let frames=[],draws={calls:0,triangles:0},prev=0;
  /* the middle and the slow end of a run of frame times, in ms */
  const sum=list=>{const a=[...list].sort((x,y)=>x-y),total=a.reduce((s,v)=>s+v,0);return a.length?{fps:Math.round(1000*a.length/total),slow:Math.round(a[a.length*.95|0]),worst:Math.round(a[a.length-1])}:null};
  const tick=t=>{if(!out.load&&!$('loading')){out.load=+(t/1000).toFixed(1);out.parts=parts()}if(prev&&t-prev<2000)frames.push(t-prev);prev=t;requestAnimationFrame(tick)};requestAnimationFrame(tick);
  perFrame.push(()=>{draws=countDraws()});
  /* where the loading time went, in seconds */
  const parts=()=>{const s=(a,b)=>((b-a)/1000).toFixed(1);return`download ${s(0,LOADED.script)} · build ${s(LOADED.script,LOADED.built)} · first draw ${s(LOADED.built,LOADED.drawn)} · fade in ${s(LOADED.drawn,out.load*1000)}`};
  const wait=s=>new Promise(r=>setTimeout(r,s*1000));
  let touring=false;
  setInterval(()=>{out.device=`${innerWidth}x${innerHeight} at ${devicePixelRatio}, drawing ${PW}x${PH}`;if(touring||out.done)return;
    out.now=Object.assign(sum(frames.slice(-120))||{},draws);text.textContent=out.now.fps?`${out.now.fps} fps · slow frame ${out.now.slow} ms · ${draws.calls} draws · loaded in ${out.load}s`:'measuring...'},500);
  go.addEventListener('click',async()=>{
    if(out.done){location.href=location.pathname;return}
    const kept=['fp64season','fp64as'].map(k=>[k,localStorage.getItem(k)]);
    touring=true;go.hidden=true;initAudio();begin(true);
    for(const[name,goTo]of TOUR){timers.length=0;endTalk();cine(false);mode='play';S.intro=true;goTo();updHud();snapCam();text.textContent=`Testing: ${name}...`;await wait(2);frames=[];await wait(6);out.tour.push(Object.assign({name},sum(frames),draws))}
    for(const[k,v]of kept)try{v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}
    out.done=true;go.hidden=false;go.textContent='Close and play';
    text.textContent=`${out.device}\nloaded in ${out.load}s\n${out.parts}\n\n`+'place               fps  slow ms\n'+out.tour.map(r=>`${r.name.padEnd(20)}${String(r.fps).padStart(3)}  ${r.slow}`).join('\n')+(out.errors.length?'\n\nerrors: '+out.errors.join('; '):'\n\nno errors');
  });
}
