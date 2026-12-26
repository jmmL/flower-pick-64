// Render the actual Web Audio graph, including the second meadow chorus.
const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM});
 try{
  const page=await browser.newPage();
  await page.addScriptTag({content:`
   const rand=(a,b)=>a+(b-a)*Math.random();
   window.AudioContext=function(){return new OfflineAudioContext(2,24000*8,24000)};
   `+fs.readFileSync('src/pick.js','utf8')+fs.readFileSync('src/audio.js','utf8')});
  const pcm=await page.evaluate(async()=>{
   initAudio();musicOn=true;setSong('day');
   step=16*15;
   music();
   const events={20:'flower',40:'sea',60:'shell'};
   for(let i=1;i<80;i++)AC.suspend(i/10).then(()=>{
    music();
    if(events[i])sfx.get(3,i===20,events[i]);
    AC.resume()
   });
   const render=AC.startRendering();
   const data=await render;
   if(!stemBuffer||step<16*18)throw Error("Pickup or reprise missing");
   return Array.from(data.getChannelData(0))
  });
  for(let i=0;i<pcm.length;i+=24000){
   const peak=pcm.slice(i,i+24000).reduce((p,x)=>Math.max(p,Math.abs(x)),0);
   assert(peak>.005&&peak<1,'Unexpected peak '+peak+' at '+i/24000+'s')
  }
  if(process.env.AUDIO_OUT)fs.writeFileSync(process.env.AUDIO_OUT,Buffer.from(new Float32Array(pcm).buffer));
 }finally{await browser.close()}
})();
