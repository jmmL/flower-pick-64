// throwaway: variants of the page that say where the first draw goes
const fs=require('fs');
const page=fs.readFileSync('index.html','utf8');
const sub=(s,a,b)=>{if(s.split(a).length!==2)throw new Error('not once: '+a);return s.replace(a,()=>b)};
const timer=`<script>{const T={},n={};window.__gl={T,n,on:true};for(const C of[window.WebGL2RenderingContext,window.WebGLRenderingContext])if(C)for(const k of Object.getOwnPropertyNames(C.prototype)){const d=Object.getOwnPropertyDescriptor(C.prototype,k);if(typeof d.value!=='function'||k==='constructor')continue;const f=d.value;C.prototype[k]=function(...a){if(!__gl.on)return f.apply(this,a);const t=performance.now(),r=f.apply(this,a);T[k]=(T[k]||0)+performance.now()-t;n[k]=(n[k]||0)+1;return r}}}</script>`;
const report=`__gl.on=false;LOADED.extra+=' | programs '+R.info.programs.length+' | '+Object.entries(__gl.T).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v])=>k+' '+(v/1000).toFixed(2)+'s x'+__gl.n[k]).join(', ');`;
const warm="{const culled=[];scene.traverse(o=>{if(o.frustumCulled){o.frustumCulled=false;culled.push(o)}});render();culled.forEach(o=>o.frustumCulled=true)}";
const base=s=>{s=sub(s,'<head>','<head>'+timer);s=sub(s,"fade in ${s(LOADED.drawn,out.load*1000)}`","fade in ${s(LOADED.drawn,out.load*1000)}${LOADED.extra}`");return s};
const lap="const lap=(name,fn)=>{const t=performance.now();fn();R.getContext().finish();LOADED.extra+=' | '+name+' '+((performance.now()-t)/1000).toFixed(2)+'s, '+R.info.programs.length+' programs'};LOADED.extra='';";
const variants={
  // a: as it is now, with the graphics calls timed
  a:`${lap}lap('draw everything',()=>${warm});lap('second draw',()=>render());${report}`,
  // b: only what the camera sees first, then everything else
  b:`${lap}lap('draw what is seen',()=>render());lap('then the rest',()=>${warm});${report}`,
};
for(const[k,v]of Object.entries(variants))fs.writeFileSync(`exp/${k}.html`,sub(base(page),warm,v));
/* c: as a, but every shader made new each run, so the phone cannot have it saved from before */
const salt=`<script>{const salt=1+Math.random()*1000|0,bad={n:0};for(const C of[window.WebGL2RenderingContext,window.WebGLRenderingContext])if(C){const src=C.prototype.shaderSource,link=C.prototype.getProgramParameter;C.prototype.shaderSource=function(sh,s){const v=/gl_Position\\s*=/.test(s);return src.call(this,sh,s.replace(/}\\s*$/,(v?'gl_Position.x+=':'gl_FragColor.r+=')+salt+'.*1e-9;}'))};const waits=window.__waits||(window.__waits=[]);C.prototype.getProgramParameter=function(p,n){const t=performance.now(),r=link.call(this,p,n);waits.push(performance.now()-t);if(n===0x8B86&&!link.call(this,p,0x8B82))bad.n++;return r}}window.__bad=bad}</script>`;
const long="LOADED.extra+=' | waits over 50ms: '+__waits.filter(w=>w>50).map(w=>Math.round(w)).join(' ')+' | unlinked '+__bad.n+' | parallel '+!!R.getContext().getExtension('KHR_parallel_shader_compile');";
fs.writeFileSync('exp/c.html',sub(sub(base(page),warm,variants.a+long),'<head>','<head>'+salt));
/* d: as c, but every shader is started before the first one is waited for */
{const early="lap('start all shaders',()=>{R.getContext().getExtension('KHR_parallel_shader_compile');R.setRenderTarget(rtMain);R.compile(scene,cam);for(const m of[brightM,blurM,compM]){pQuad.material=m;R.compile(pScene,pCam)}R.setRenderTarget(null)});";
const c=fs.readFileSync('exp/c.html','utf8');fs.writeFileSync('exp/d.html',sub(c,"lap('draw everything'",early+"lap('draw everything'"))}
/* e: as d, with the library changed so that starting a shader does not wait for it */
{const d=fs.readFileSync('exp/d.html','utf8'),lib=fs.readFileSync('exp/three.patched.js','utf8');if(lib.includes('</script'))throw new Error('cannot inline');
fs.writeFileSync('exp/e.html',sub(d,'<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>','<script>'+lib+'</script>'))}
