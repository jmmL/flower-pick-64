/* ===== boot ===== */
LOADED.built=performance.now();
let s0='summer';try{s0=localStorage.getItem('fp64season')||s0}catch(e){}
setRoles();applySeason(s0);applyTime(.3);snapCam();updSky();
/* Start every shader before drawing with any: the phone prepares them side by side, where the first draw would
   have it do one after another. (Needs the change in three.min.js; see the top of that file.) */
try{R.getContext().getExtension('KHR_parallel_shader_compile');if(post)R.setRenderTarget(rtMain);R.compile(scene,cam);
if(post)for(const m of[brightM,blurM,compM]){pQuad.material=m;R.compile(pScene,pCam)}R.setRenderTarget(null)}catch(e){console.error(e)}
/* draw everything once behind the loading screen, seen or not, so nothing has to be prepared the first time Gus walks up to it */
{const culled=[];scene.traverse(o=>{if(o.frustumCulled){o.frustumCulled=false;culled.push(o)}});render();culled.forEach(o=>o.frustumCulled=true)}
if(window.__speed)R.getContext().finish();/* so the time includes the drawing, not just asking for it */
LOADED.drawn=performance.now();
flowers.forEach(f=>{if(f.st==='grow')f.t=1});/* already in bloom when first seen */
requestAnimationFrame(frame);
/* lift the loading screen once frames are arriving steadily, or after a second and a half regardless */
{const el=$('loading');let first=0,was=0,n=0,good=0;const tick=t=>{first=first||t;good=t-was<90?good+1:0;was=t;
if(++n>3&&(good>=4||t-first>1500)){el.classList.add('done');setTimeout(()=>el.remove(),700)}else requestAnimationFrame(tick)};requestAnimationFrame(tick)}
/* draw the journal's flower pictures a few at a time, so opening it the first time does not stall */
{let i=0;const next=()=>{if(i>=SP.length)return;/* only while Gus stands still: each one holds up a frame */if(mode==='dialog'||(mode==='play'&&Math.hypot(pl.vx,pl.vz)<.05))iconArt(SP[i++]);setTimeout(next,250)};setTimeout(next,2000)}
