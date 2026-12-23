// throwaway: put a test page on the phone without a web server. Opens a bare https page of the live site
// (no scripts of its own) and writes the test page into it, so Safari has nothing to warn about.
const fs=require('fs'),{spawn}=require('child_process');
const url=process.env.PAGE||'https://jmml.github.io/flower-pick-64/src/head.html',html=fs.readFileSync(process.argv[2],'utf8'),port=4723;
const [command,...args]=(process.env.DRIVER||'safaridriver -p').split(' '),capabilities=JSON.parse(process.env.CAPS||'{"browserName":"safari","platformName":"iOS"}');
const sleep=s=>new Promise(r=>setTimeout(r,s*1000));
(async()=>{const driver=spawn(command,args.at(-1)==='-p'?[...args,String(port)]:[...args,`--port=${port}`],{stdio:'ignore'});let session;
const call=async(m,w,b)=>{const r=await fetch(`http://localhost:${port}${w}`,{method:m,body:b&&JSON.stringify(b)}),j=await r.json();if(!r.ok)throw new Error(j.value?.message||r.statusText);return j.value};
const run=(script,...a)=>call('POST',`/session/${session}/execute/sync`,{script,args:a});
try{for(let i=0;i<50&&!(await call('GET','/status').catch(()=>0));i++)await sleep(.2);
session=(await call('POST','/session',{capabilities:{alwaysMatch:capabilities}})).sessionId;
await call('POST',`/session/${session}/url`,{url:url+'?speed'});await sleep(2);
await run('const h=arguments[0];setTimeout(()=>{document.open();document.write(h);document.close()},0)',html);
let parts;for(let i=0;i<120&&!(parts=await run('return window.__speed&&__speed.parts||null').catch(()=>null));i++)await sleep(1);
console.log(process.argv[2],parts||'no result',JSON.stringify(await run('return window.__speed&&__speed.errors')))}
catch(e){console.error(e.message);process.exitCode=1}
finally{if(session)await call('DELETE',`/session/${session}`).catch(()=>{});driver.kill()}})();
