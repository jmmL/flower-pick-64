/* ===== boot ===== */
LOADED.built=performance.now();
let s0='summer';try{s0=localStorage.getItem('fp64season')||s0}catch(e){}
setRoles();applySeason(s0);applyTime(.3);snapCam();updSky();
/* Get everything ready behind the loading screen: shaders, shapes and textures, including what is hidden until later
   (the reef, moon and weather things, other seasons), which otherwise freezes the game the first time it appears. */
beforeShow.forEach(f=>f());
/* a graphics chip that can only count to 65535 in a shape draws nothing at all of a bigger one */
if(!R.capabilities.isWebGL2&&!R.getContext().getExtension('OES_element_index_uint')){const done=new Map();
 scene.traverse(o=>{const g=o.geometry;if(!g||!g.index||!(g.index.array instanceof Uint32Array))return;
  if(!done.has(g))done.set(g,g.toNonIndexed());o.geometry=done.get(g)})}
{const culled=[],hidden=[],dark=[];
/* a light that is off stays off: an extra lamp would mean different shaders from the ones the game then uses */
scene.traverse(o=>{if(o.isLight){for(let p=o;p;p=p.parent)if(!p.visible){dark.push([o,o.visible]);break}}});
dark.forEach(([o])=>o.visible=false);
scene.traverse(o=>{if(o.frustumCulled){o.frustumCulled=false;culled.push(o)}if(!o.visible&&!o.isLight){o.visible=true;hidden.push(o)}});
/* Start every shader before drawing with any: the phone prepares them side by side, where drawing would have it
   do one after another. (Needs the change in three.min.js; see the top of that file.) */
try{R.getContext().getExtension('KHR_parallel_shader_compile');if(post)R.setRenderTarget(rtMain);R.compile(scene,cam);
if(post)for(const m of[brightM,blurM,compM]){pQuad.material=m;R.compile(pScene,pCam)}R.setRenderTarget(null)}catch(e){console.error(e)}
render();
culled.forEach(o=>o.frustumCulled=true);hidden.forEach(o=>o.visible=false);dark.forEach(([o,was])=>o.visible=was);
render()}
iconArt(SP[0]);/* and the shaders for the journal pictures */
if(window.__speed)R.getContext().finish();/* so the time includes the drawing, not just asking for it */
LOADED.drawn=performance.now();
flowers.forEach(f=>{if(f.st==='grow')f.t=1});/* already in bloom when first seen */
requestAnimationFrame(frame);
/* lift the loading screen once frames are arriving steadily, or after a second and a half regardless */
{const el=$('loading');let first=0,was=0,n=0,good=0;const tick=t=>{first=first||t;good=t-was<90?good+1:0;was=t;
if(++n>3&&(good>=4||t-first>1500)){el.classList.add('done');setTimeout(()=>el.remove(),700)}else requestAnimationFrame(tick)};requestAnimationFrame(tick)}
/* draw the journal's flower pictures a few at a time, so opening it the first time does not stall */
{let i=0;const next=()=>{if(i>=SP.length)return;/* only while Gus stands still: each one holds up a frame */if(mode==='dialog'||(mode==='play'&&Math.hypot(pl.vx,pl.vz)<.05))iconArt(SP[i++]);setTimeout(next,250)};setTimeout(next,2000)}
