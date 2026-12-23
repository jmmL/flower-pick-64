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
