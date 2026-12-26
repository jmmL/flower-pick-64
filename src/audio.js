/* ===== audio ===== */
const MUSIC_LEVEL=.7;
let AC=null,master,revOut,revIn,musBus,sfxBus,noiseB,muted=false;try{muted=localStorage.getItem('fp64mute')==='1'}catch(e){}
function impulse(sec,decay){const n=AC.sampleRate*sec|0,b=AC.createBuffer(2,n,AC.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,decay)*(i<AC.sampleRate*.01?i/(AC.sampleRate*.01):1)}return b}
/* iOS can leave the context suspended or interrupted (first touch, calls, screen lock). Restart it from a gesture,
   playing one silent sample to unlock it. */
/* The game plays even when an iPhone is on silent (a deliberate choice); the Sound setting is what turns it off.
   With sound off the session is 'ambient', so other apps' audio carries on. Safari 16.4+. */
function audioSession(){try{if(navigator.audioSession)navigator.audioSession.type=muted?'ambient':'playback'}catch(e){}}
function wakeAudio(){if(!AC||AC.state==='running'||document.hidden)return;try{const s=AC.createBufferSource();s.buffer=AC.createBuffer(1,1,22050);s.connect(AC.destination);s.start(0)}catch(e){}AC.resume().catch(()=>{})}
['touchend','pointerup','click','keydown'].forEach(t=>addEventListener(t,wakeAudio,true));
function initAudio(){if(AC)return;audioSession();try{AC=new(window.AudioContext||window.webkitAudioContext)();
const comp=AC.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.2;
master=AC.createGain();master.gain.value=muted?0:.8;master.connect(comp);comp.connect(AC.destination);
const rev=AC.createConvolver();rev.buffer=impulse(2.6,2.4);revIn=AC.createGain();revIn.connect(rev);revOut=AC.createGain();revOut.gain.value=.32;rev.connect(revOut);revOut.connect(master);
musBus=AC.createGain();musBus.gain.value=MUSIC_LEVEL;musBus.connect(master);const ms=AC.createGain();ms.gain.value=.55;musBus.connect(ms);ms.connect(revIn);
sfxBus=AC.createGain();sfxBus.gain.value=1;sfxBus.connect(master);const ss=AC.createGain();ss.gain.value=.35;sfxBus.connect(ss);ss.connect(revIn);
noiseB=AC.createBuffer(1,AC.sampleRate*1,AC.sampleRate);const d=noiseB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
initAmb()}catch(e){AC=null}}
const mtof=m=>440*Math.pow(2,(m-69)/12),at=d=>AC?AC.currentTime+d:0;
function osc(type,f,t){const o=AC.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);return o}
function gn(v,t){const g=AC.createGain();g.gain.setValueAtTime(v,t);return g}
function panTo(node,p,out){if(AC.createStereoPanner&&p){const s=AC.createStereoPanner();s.pan.value=p;node.connect(s);s.connect(out)}else node.connect(out)}
function adsr(g,t,a,v,dec,sus,dur,rel){g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setTargetAtTime(v*sus,t+a,dec);g.gain.setTargetAtTime(0.0001,t+dur,rel)}
/* instruments: (midi, time, dur, vel, out, pan) */
let stringWave;
const INST={
 // A soft struck fundamental with a much shorter wooden overtone.
 wood(m,t,d,v,out,pan){
  const f=mtof(m),body=osc('sine',f,t),knock=osc('sine',f*3.98,t);
  const g=gn(.0001,t),k=gn(.0001,t);
  g.gain.linearRampToValueAtTime(v,t+.006);
  g.gain.setTargetAtTime(.0001,t+.006,Math.min(.27,d*.55));
  k.gain.linearRampToValueAtTime(v*.28,t+.003);
  k.gain.setTargetAtTime(.0001,t+.003,.033);
  body.connect(g);knock.connect(k);panTo(g,pan,out);panTo(k,pan,out);
  body.start(t);body.stop(t+1.9);knock.start(t);knock.stop(t+.25)
 },
 // Lightly picked strings. The filter closes as the string rings out.
 nylon(m,t,d,v,out,pan){
  const f=mtof(m),string=osc('sine',f,t),filter=AC.createBiquadFilter(),g=gn(.0001,t);
  if(!stringWave)stringWave=AC.createPeriodicWave(new Float32Array(8),new Float32Array([0,1,.54,.25,.09,.13,.055,.03]));
  string.setPeriodicWave(stringWave);
  string.frequency.setTargetAtTime(f*.996,t,.045);
  filter.frequency.setValueAtTime(f*7,t);filter.frequency.setTargetAtTime(f*1.7,t,.043);
  g.gain.linearRampToValueAtTime(v,t+.005);g.gain.setTargetAtTime(.0001,t+.005,d*.36);
  string.connect(filter);filter.connect(g);panTo(g,pan,out);
  string.start(t);string.stop(t+d*2.6)
 },
 ep(m,t,d,v,o,p){const f=mtof(m),c=osc('sine',f,t),mo=osc('sine',f,t),mg=gn(f*1.6,t);mg.gain.setTargetAtTime(f*.08,t,.25);mo.connect(mg);mg.connect(c.frequency);const t2=osc('sine',f*14,t),tg=gn(v*.08,t);tg.gain.setTargetAtTime(0.0001,t,.02);t2.connect(tg);
  const g=AC.createGain();adsr(g,t,.004,v,.5,.35,d,.25);c.connect(g);tg.connect(g);panTo(g,p,o);const e=t+d+1.4;[c,mo,t2].forEach(x=>{x.start(t);x.stop(e)})},
 mar(m,t,d,v,o,p){const f=mtof(m),a=osc('sine',f,t),b=osc('sine',f*4,t),g=AC.createGain(),gb=gn(v*.35,t);gb.gain.setTargetAtTime(0.0001,t,.03);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.setTargetAtTime(0.0001,t+.003,.18);a.connect(g);b.connect(gb);gb.connect(g);panTo(g,p,o);[a,b].forEach(x=>{x.start(t);x.stop(t+1.2)})},
 bell(m,t,d,v,o,p){const f=mtof(m),c=osc('sine',f,t),mo=osc('sine',f*3.5,t),mg=gn(f*2.2,t);mg.gain.setTargetAtTime(f*.2,t,.6);mo.connect(mg);mg.connect(c.frequency);const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.setTargetAtTime(0.0001,t+.004,.7);c.connect(g);panTo(g,p,o);[c,mo].forEach(x=>{x.start(t);x.stop(t+3.2)})},
 glock(m,t,d,v,o,p){const f=mtof(m),a=osc('sine',f,t),b=osc('sine',f*2.76,t),g=AC.createGain(),gb=gn(v*.4,t);gb.gain.setTargetAtTime(0.0001,t,.15);g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.002);g.gain.setTargetAtTime(0.0001,t+.002,.45);a.connect(g);b.connect(gb);gb.connect(g);panTo(g,p,o);[a,b].forEach(x=>{x.start(t);x.stop(t+2)})},
 fl(m,t,d,v,o,p){const f=mtof(m),a=osc('sine',f,t),b=osc('triangle',f,t),lfo=osc('sine',5.2,t),lg=gn(0,t);lg.gain.linearRampToValueAtTime(f*.006,t+.3);lfo.connect(lg);lg.connect(a.frequency);lg.connect(b.frequency);const gb=gn(.25,t);b.connect(gb);
  const g=AC.createGain();adsr(g,t,.06,v,.3,.8,d,.09);a.connect(g);gb.connect(g);const n=AC.createBufferSource();n.buffer=noiseB;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f*2;bp.Q.value=2;const ng=gn(v*.05,t);ng.gain.setTargetAtTime(v*.012,t+.05,.1);ng.gain.setTargetAtTime(0.0001,t+d,.08);n.connect(bp);bp.connect(ng);ng.connect(g);panTo(g,p,o);const e=t+d+.6;[a,b,lfo,n].forEach(x=>{x.start(t);x.stop(e)})},
 pad(m,t,d,v,o,p){const f=mtof(m),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1000;lp.Q.value=.4;const g=AC.createGain();adsr(g,t,.5,v,1,.9,d,.7);const os=[-7,7].map(c=>{const x=osc('sawtooth',f*Math.pow(2,c/1200),t);x.connect(lp);return x});lp.connect(g);panTo(g,p,o);os.forEach(x=>{x.start(t);x.stop(t+d+3)})},
 bass(m,t,d,v,o){const f=mtof(m),a=osc('sine',f,t),b=osc('triangle',f,t),g=AC.createGain();adsr(g,t,.008,v,.18,.45,d,.08);const gb=gn(.4,t);b.connect(gb);gb.connect(g);a.connect(g);g.connect(o);[a,b].forEach(x=>{x.start(t);x.stop(t+d+.5)})},
 pizz(m,t,d,v,o,p){const f=mtof(m),a=osc('sawtooth',f,t),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(f*8,t);lp.frequency.setTargetAtTime(f*1.5,t,.05);const g=AC.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.setTargetAtTime(0.0001,t+.004,.12);a.connect(lp);lp.connect(g);panTo(g,p,o);a.start(t);a.stop(t+.8)},
 clar(m,t,d,v,o,p){const f=mtof(m),a=osc('square',f,t),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=f*3;const g=AC.createGain();adsr(g,t,.02,v,.1,.7,d,.05);a.connect(lp);lp.connect(g);panTo(g,p,o);a.start(t);a.stop(t+d+.4)},
 brass(m,t,d,v,o,p){const f=mtof(m),lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(300,t);lp.frequency.linearRampToValueAtTime(2600,t+.06);lp.frequency.setTargetAtTime(1400,t+.06,.2);const g=AC.createGain();adsr(g,t,.03,v,.2,.7,d,.12);[-5,5].forEach(c=>{const x=osc('sawtooth',f*Math.pow(2,c/1200),t);x.connect(lp);x.start(t);x.stop(t+d+.6)});lp.connect(g);panTo(g,p,o)}};
function nz(t,dur,v,type,freq,q,out,p){const s=AC.createBufferSource();s.buffer=noiseB;s.playbackRate.value=1;const f=AC.createBiquadFilter();f.type=type;f.frequency.value=freq;f.Q.value=q||1;const g=AC.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);panTo(g,p,out);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
const DR={kick(t,v,o){const a=osc('sine',130,t);a.frequency.exponentialRampToValueAtTime(45,t+.12);const g=gn(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+.25);a.connect(g);g.connect(o);a.start(t);a.stop(t+.3)},
 shk(t,v,o){nz(t,.05,v,'highpass',7000,1,o,.3)},brush(t,v,o){nz(t,.16,v,'bandpass',2200,.7,o,-.2)},tamb(t,v,o){nz(t,.12,v,'highpass',6500,1,o,-.3);nz(t+.02,.08,v*.6,'bandpass',9000,3,o,-.3)},
 jing(t,v,o){for(let i=0;i<3;i++)nz(t+i*.012,.09,v,'bandpass',7000+i*900,6,o,.25)}};
/* note parsing */
const NN={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
function nm(s){const m=/^([a-g])([#b]?)(\d)$/.exec(s);if(!m)return 0;return 12*(+m[3]+1)+NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)}
function mel(s){const tk=s.replace(/\|/g,' ').trim().split(/\s+/),out={};for(let i=0;i<tk.length;i++){const t=tk[i];if(t==='.'||t==='-')continue;let len=1;while(tk[i+len]==='-')len++;out[i]=[nm(t),len]}return{ev:out,n:tk.length}}
const CQ={'':[0,4,7],m:[0,3,7],'7':[0,4,7,10],maj7:[0,4,7,11],m7:[0,3,7,10],sus4:[0,5,7],dim:[0,3,6]};
function chord(s){const m=/^([A-G])([#b]?)(.*)$/.exec(s);const root=48+NN[m[1].toLowerCase()]+(m[2]==='#'?1:m[2]==='b'?-1:0);return{root:root>=54?root-12:root,tones:CQ[m[3]]||CQ['']}}
const SONGS={
 day:{bpm:104,sw:.22,ch:'Cmaj7 G Am7 Fmaj7 Em7 Am7 Dm7 G Cmaj7 G Am7 Fmaj7 Dm7 Em7 Fmaj7 G7',m:mel(`
  c5 d5 g5 - . e5 - . | d5 - b4 . g4 - . . | c5 e5 a5 - - g5 e5 . | f5 - - . e5 c5 - . |
  . b4 d5 e5 g5 - . . | a5 - g5 e5 - . c5 . | d5 f5 a5 - g5 f5 - . | d5 - - - . . g4 b4 |
  c5 d5 g5 - . e5 - . | d5 - b4 . g4 - . . | c5 e5 a5 - - g5 e5 . | f5 - a5 - g5 - . . |
  a4 - c5 d5 f5 - . . | g5 - e5 d5 b4 - g4 . | a4 c5 f5 - e5 - c5 . | d5 - - b4 g4 - . .`),lead:'wood',sty:'day'},
 win:{bpm:94,sw:.08,ch:'F Bb Bb C F Am Bb C7',m:mel('c6 - a5 - f5 - a5 c6 | d6 - - - bb5 - . . | d6 - bb5 - f5 - g5 a5 | g5 - - - e5 - c5 . | c6 - a5 - f5 - g5 a5 | e5 - - - c5 - e5 - | f5 - g5 - bb5 - d6 - | c6 - - - . . . .'),lead:'bell',sty:'win'},
 night:{bpm:70,sw:0,ch:'Fmaj7 Em7 Dm7 Cmaj7 Fmaj7 Em7 Dm7 E7',m:mel('a5 - - - g5 - e5 - | g5 - - - - - . . | f5 - - - e5 - d5 - | e5 - - - - - . . | c6 - - - b5 - a5 - | b5 - - - g5 - . . | a5 - - - f5 - d5 - | e5 - - - - - . .'),lead:'fl',sty:'night'},
 rain:{bpm:78,sw:.06,ch:'Dmaj7 Bm7 Gmaj7 A Dmaj7 F#m7 Em7 A7',m:mel('f#5 - a5 - - - e5 - | d5 - - - b4 - . . | d5 - g5 - - - f#5 - | e5 - - - - - . . | f#5 - a5 - d6 - c#6 - | a5 - - - f#5 - . . | g5 - f#5 - e5 - d5 - | e5 - - - - - . .'),lead:'ep',sty:'rain'},
 reef:{bpm:82,sw:0,ch:'Gmaj7 Bm7 Em7 Cmaj7 Am7 Em7 Cmaj7 Dsus4',m:mel('b4 - d5 - g5 - f#5 - | d5 - - . a4 - b4 - | b4 - e5 - g5 - b5 - | g5 - - - e5 - . . | c5 - e5 - a5 - g5 - | b5 - g5 - e5 - . d5 | e5 - g5 - d5 - c5 - | g5 - - a5 d5 - . .'),lead:'fl',sty:'reef'},
 cave:{bpm:66,sw:0,ch:'Em C Am B7 Em C Am B7',m:mel('b5 - - - . . g5 - | e5 - - - . . . . | a5 - - - c6 - - - | b5 - - - d#5 - . . | e6 - - - . . b5 - | g5 - - - . . . . | a5 - c6 - b5 - a5 - | b5 - - - - - . .'),lead:'bell',sty:'cave'},
 haggle:{bpm:126,sw:.14,ch:'G Em C D7 G Em Am7 D7',m:mel('d5 . g5 . b5 a5 g5 . | e5 . g5 . b5 . e6 . | c6 b5 a5 g5 e5 . c5 . | d5 . f#5 . a5 . c6 . | b5 . a5 . g5 . d5 . | e5 . g5 . b5 a5 g5 e5 | c5 . e5 . g5 . c6 . | a5 . f#5 . d5 . . .'),lead:'clar',sty:'haggle'},
 maypole:{bpm:132,sw:0,ch:'D D G A D G A7 D',m:mel('a5 f#5 a5 d6 a5 f#5 a5 - | b5 a5 g5 f#5 e5 - - - | b5 g5 b5 d6 b5 g5 b5 - | c#6 b5 a5 g5 f#5 - e5 - | a5 f#5 a5 d6 a5 f#5 a5 - | b5 d6 b5 g5 e5 - g5 - | f#5 a5 g5 e5 c#5 - e5 - | d5 - f#5 - d5 - . .'),lead:'fl',sty:'maypole'},
};
// Science fair: a small chamber ensemble plays the meadow theme under the judges.
SONGS.fair={...SONGS.day,bpm:98,sw:.08,lead:'clar',sty:'fair'};
SONGS.credits={...SONGS.day,bpm:84,sw:.05,lead:'fl',sty:'night'};
Object.values(SONGS).forEach(s=>s.chs=s.ch.split(' ').map(chord));
let song=null,songG=null,step=0,nextT=0,musicOn=false,want='day';
let beforeHaggle=null;
function setSong(id){
 const incoming=SONGS[id];
 if(!AC||!incoming||song===incoming)return;
 const old=songG,now=AC.currentTime;
 if(id==='haggle')beforeHaggle={song,step:Math.ceil(step/16)*16};
 const resume=song===SONGS.haggle&&beforeHaggle?.song===incoming;
 // Start the new downbeat on the next unscheduled subdivision. Leave tails
 // connected while the old instruments decay, even if the tab is suspended.
 const start=old?Math.max(now+.025,Math.min(nextT,now+.28)):now+.15;
 if(old){
  old.gain.setTargetAtTime(.0001,start,.16);
  const timer=AC.createBufferSource();
  timer.buffer=AC.createBuffer(1,1,AC.sampleRate);
  timer.onended=()=>old.disconnect();timer.connect(old);timer.start(start+2)
 }
 song=incoming;songG=gn(.0001,now);
 songG.gain.setTargetAtTime(1,old?start-.025:now,old?.105:.3);
 songG.connect(musBus);step=resume?beforeHaggle.step:0;nextT=start
}
function music(){if(!AC||!musicOn)return;setSong(want);if(!song)return;const S=song,spb=60/S.bpm/4,o=songG;if(nextT<AC.currentTime-.2)nextT=AC.currentTime+.05;
while(nextT<AC.currentTime+.2){const s=step%(S.chs.length*16),si=s%16,bar=s>>4,C=S.chs[bar],nb=S.chs[(bar+1)%S.chs.length];let t=nextT;if(si%4===2)t+=S.sw*spb;
const tone=(i,oct)=>(i=Math.floor(i),C.root+C.tones[i%C.tones.length]+12*(oct+Math.floor(i/C.tones.length)));
// Every other meadow chorus leaves eight bars for the rhythm section.
const reprise=S.sty==='day'&&Math.floor(step/(S.chs.length*16))%2===1;
const interlude=reprise&&bar<8;
if(si%2===0&&!interlude){
 const e=S.m.ev[(bar*8+si/2)%S.m.n];
 if(e){
  const [pitch,length]=e,d=length*spb*2;
  if(S.sty==='day'){
   // Trade the tune between the seasonal soloist and a second player.
   const reply=(bar%8>=4)!==reprise;
   const answer=S.lead==='fl'?'wood':'fl';
   const lead=reply?answer:S.lead;
   const accent=si===0||length>1?1:.78;
   if(bar>=8&&si===0)INST.nylon(pitch-12,t+.012,d*.9,.058,o,-.27);
   INST[lead](pitch,t,d*.85,accent*(lead==='fl'?.076:.126),o,reply?.17:-.12)
  }else if(S.sty==='fair'){
   if(bar%2===0)INST.clar(pitch-12,t,d*.76,.048,o,-.14);
   else INST.wood(pitch,t,d*.8,.068,o,.16)
  }else if(S.sty==='haggle')INST.clar(pitch,t,spb*1.4,.09,o,.1);
  else INST[S.lead](pitch,t,d*.95,S.lead==='fl'?.11:S.sty==='cave'?.045:S.lead==='bell'?.09:.12,o,.1)
 }
}
switch(S.sty){
case 'fair':
 if(si===0||si===8)INST.pizz(C.root-12+(si?7:0),t,spb*2,.115,o);
 if(si===4||si===12)C.tones.forEach((n,i)=>INST.pizz(C.root+12+n,t+i*.018,spb,.034,o,.25));
 if(si===14&&bar%4===3)INST.glock(tone(2,2),t,.2,.025,o,-.22);
 break;
case 'day':{
 const turnaround=bar%4===3;
 const root=C.root>=48?C.root-12:C.root;
 if(interlude){
  // Fingerpick the current chord. Bring the soloist back with a short pickup.
  if(si===0)INST.bass(root,t,spb*10,.12,o);
  const strings={0:0,6:2,10:1,14:2};
  if(si in strings&&(!turnaround||si<10))
   INST.nylon(tone(strings[si],1),t,spb*6,si===0?.092:.07,o,-.18);
  if(si===4)INST.ep(tone(1,2),t,spb*6,.045,o,.24);
  if(bar>=4&&si===8)DR.shk(t,.018,o);
  if(bar===7&&(si===12||si===14))INST[S.lead](si===12?67:71,t,spb*1.6,.065,o,.1);
  break
 }
 if(si===0)INST.bass(root,t,spb*5,.155,o);
 if(si===8&&!turnaround)INST.bass(root+7,t,spb*3,.112,o);
 if(si===14&&bar%4===2)INST.bass(nb.root,t,spb*1.5,.072,o);
 // Close inversions keep the offbeat strums below the melody.
 if(S===SONGS.spring){
  // Light plucked answers to the flute.
  if(si===2||si===6||si===10)INST.pizz(tone(si===6?2:1,1),t,spb*2,.087,o,.32);
  if(si===14&&bar%2===0)INST.glock(tone(2,2),t,.21,.025,o,-.24)
 }else if(S===SONGS.autumn){
  if(si===0)C.tones.forEach((n,i)=>INST.ep(C.root+12+n,t+i*.025,spb*11,.036,o,.28));
  if(si===10)INST.nylon(tone(2,1),t,spb*5,.068,o,-.22)
 }else if(si===2||si===10||(si===6&&bar%2===1)){
  const notes=C.tones.map(n=>C.root+n+(C.root+n<55?12:0)).sort((a,b)=>a-b);
  notes.forEach((m,i)=>INST.nylon(m,t+i*.014,si===2?.72:.44,si===2?.065:.043,o,.32));
 }
 if(si===0&&bar%2===0)DR.kick(t,.13,o);
 if(!turnaround){
  if(si===4||si===12){
   swish(t,.125,2950,1000,si===4?.048:.038,o,-.26);
   if(bar>=8)softTone('triangle',t,380,220,.084,.037,o)
  }
  if(si===6||si===14)DR.shk(t,.022,o)
 }
 if(bar>=8&&si===0)INST.pad(tone(2,1),t,spb*14,.018,o,-.38);
 if(bar%4===1&&(si===12||si===14))INST.wood(tone(si===12?1:2,2),t,.23,.052,o,-.34);
 break}
case 'win':if(si===0)INST.bass(C.root-12,t,spb*7,.2,o);if(si===8)INST.bass(C.root-5,t,spb*6,.15,o);
 if(si===0)C.tones.forEach((n,i)=>INST.pad(C.root+12+n,t,spb*15,.025,o,i%2?.4:-.4));
 if(si%4===2)INST.glock(tone(si/4+3,1),t,spb,.035,o,.3);
 if(si%2===0)DR.jing(t,si%4===0?.03:.018,o);if(si===0)DR.kick(t,.18,o);break;
case 'night':if(si===0){INST.bass(C.root-12,t,spb*15,.16,o);C.tones.forEach((n,i)=>INST.pad(C.root+12+n,t,spb*15,.03,o,i%2?.5:-.5))}
 if(si%4===0)INST.ep(tone(si/4+2,1),t,spb*3,.035,o,si%8?.4:-.4);break;
case 'rain':if(si===0){INST.bass(C.root-12,t,spb*12,.16,o);C.tones.forEach((n,i)=>INST.pad(C.root+12+n,t,spb*15,.022,o,i%2?.5:-.5))}
 if(si===6||si===14)C.tones.forEach((n,i)=>INST.ep(C.root+12+n,t,spb*3,.035,o,i%2?.25:-.25));
 if(si%4===1&&Math.random()<.5)INST.mar(tone((Math.random()*4|0)+3,1),t,spb,.03,o,Math.random()-.5);if(si%4===0)DR.shk(t,.012,o);break;
case 'reef':
 if(si===0){INST.bass(C.root-12,t,spb*13,.15,o);C.tones.forEach((n,i)=>INST.pad(C.root+12+n,t,spb*14,.019,o,i%2?.45:-.45))}
 if(si===3||si===9||si===14)INST.mar(tone(si===3?2:si===9?4:3,1),t,spb,.053,o,si===9?.4:-.35);
 if(si===11&&bar%2===1)INST.ep(tone(2,1),t,spb*3,.033,o,.25);break;
case 'cave':if(si===0){INST.bass(C.root-12,t,spb*15,.15,o);INST.pad(C.root+C.tones[1]+12,t,spb*15,.025,o,.3);INST.pad(C.root+12,t,spb*15,.025,o,-.3)}
 if(si%3===0&&Math.random()<.7)INST.mar(tone((si/3|0)+2,1),t,spb,.04,o,Math.random()*1.4-.7);if(si===10&&Math.random()<.5)INST.glock(tone(4,2),t,spb,.011,o,.5);break;
case 'haggle':if(si%4===0)INST.pizz((si%8?C.root+7:C.root)-12,t,spb,.2,o);if(si%4===2)C.tones.forEach((n,i)=>INST.pizz(C.root+n+12,t,spb,.05,o,i%2?.3:-.3));
 if(si===0||si===8)DR.kick(t,.2,o);if(si===4||si===12)DR.brush(t,.08,o);if(si%2===0)DR.shk(t,.03,o);break;
case 'maypole':if(si%4===0)INST.pizz(C.root-12+(si%8?7:0),t,spb,.22,o);if(si%4===2)C.tones.forEach((n,i)=>INST.pizz(C.root+n+12,t,spb,.06,o,i%2?.35:-.35));
 if(si%4===0)DR.kick(t,.16,o);if(si%4===2)DR.tamb(t,.05,o);if(si%8===4)INST.glock(tone(si/4+4,1),t,spb,.03,o,-.4);break}
nextT+=spb;step++}}
/* ambience */
let ambRain,ambWind;
function initAmb(){const mk=(type,f,q)=>{const s=AC.createBufferSource();s.buffer=noiseB;s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=gn(0,AC.currentTime);s.connect(fl);fl.connect(g);g.connect(sfxBus);s.start();return{g,fl}};ambRain=mk('lowpass',1800,.5);ambWind=mk('bandpass',500,.8)}
function chirp(){if(!AC)return;const t=AC.currentTime,base=rand(2200,3800),n=2+(Math.random()*4|0),p=rand(-.8,.8);for(let i=0;i<n;i++){const a=osc('sine',base,t+i*.11);a.frequency.exponentialRampToValueAtTime(base*rand(1.2,1.6),t+i*.11+.07);const g=gn(0.0001,t+i*.11);g.gain.linearRampToValueAtTime(.025,t+i*.11+.01);g.gain.exponentialRampToValueAtTime(.0001,t+i*.11+.09);a.connect(g);panTo(g,p,sfxBus);a.start(t+i*.11);a.stop(t+i*.11+.1)}}
function cricket(){if(!AC)return;const t=AC.currentTime,f=rand(4200,4800),p=rand(-.9,.9);for(let i=0;i<3;i++){const a=osc('sine',f,t+i*.06),g=gn(0.0001,t+i*.06);g.gain.linearRampToValueAtTime(.012,t+i*.06+.01);g.gain.exponentialRampToValueAtTime(.0001,t+i*.06+.04);a.connect(g);panTo(g,p,sfxBus);a.start(t+i*.06);a.stop(t+i*.06+.05)}}
/* voices: formant babble */
const VOW=[[800,1150],[400,1700],[300,2300],[480,850],[350,1900]];
const VOX={'Gus':[175,.9],'Magnús':[255,1],'Erika':[370,1.05],'Professor Hoot':[140,.8],'Duck':[520,.7],'Robin':[760,.65],'':[300,1]};
function voice(who,delay=0){if(!AC)return;const[b,sp]=VOX[who]||VOX[''];const t=at(delay),f0=b*rand(.94,1.15),vw=pickOne(VOW),o=osc('sawtooth',f0,t);
o.frequency.exponentialRampToValueAtTime(f0*(who==='Gus'?1.18:rand(.86,1.04)),t+.055);
const g=gn(.0001,t);g.gain.linearRampToValueAtTime(.061,t+.014);g.gain.exponentialRampToValueAtTime(.0001,t+.077*sp);
const hum=osc('sine',f0,t),body=gn(.19,t);
hum.frequency.exponentialRampToValueAtTime(f0*1.09,t+.04);
hum.connect(body);body.connect(g);hum.start(t);hum.stop(t+.085);
vw.forEach((fr,i)=>{const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fr*(who==='Erika'?1.15:1);bp.Q.value=3;const bg=gn(i?.35:1,t);o.connect(bp);bp.connect(bg);bg.connect(g)});g.connect(sfxBus);o.start(t);o.stop(t+.085)}
// Pitch, syllable spacing in letters, vocal tract scale, vowel pattern, pitch contour (semitones).
const SPEECH={
 'Magnús':[216,6,.94,[3,0,2,1],[1,-2,3,0,-3]],
 'Erika':[322,5,1.16,[1,4,0,1],[0,4,2,6,1]],
 'Gus':[164,6,.84,[2,3,0,3],[-2,2,-1,0]],
 'Professor Hoot':[126,8,.76,[3,2,2,3],[2,-2,-4,0]],
 'Sue':[268,7,.98,[4,2,1,3],[1,3,-1,-2]],
 'Egg Rolling Rabbit':[284,5,1.07,[0,1,3,1],[3,0,3,-3]],
 'Duck':[392,6,1.23,[0,0,1],[2,-3,1]],
 'Robin':[604,5,1.38,[4,1,4],[0,5,2]]
};
// Follow the text reveal so skipping a line never queues a trail of sounds.
function chatter(line,n){
 if(!AC||!line.w||n<(line.nextVoice||0))return;
 const [base,gap,scale,vowels,curve]=SPEECH[line.w]||[240,6,1,[0,3,1],[0,2,-1]];
 const text=line.t,i=line.syllable||0,t=AC.currentTime;
 if(song===SONGS.haggle&&n>=(line.nextDip||0)){
  duckMusic(.52,.38);line.nextDip=n+12
 }
 const ahead=text.slice(n,n+gap),stop=ahead.search(/[,;:.!?…]/);
 if(!/[\p{L}\p{N}]/u.test(ahead)){line.nextVoice=n+gap;return}
 const last=stop>=0||n+gap>=text.length;
 const mark=stop>=0?ahead[stop]:'';
 line.nextVoice=n+(stop>=0?Math.max(gap,stop+4):gap+(i%3===1?1:0));
 line.syllable=last?0:i+1;
 const f=base*2**((curve[i%curve.length]+(mark==='!'?3:0))/12);
 const d=gap/44*(last?1.04:i%2?.66:.84);
 const vowel=vowels[(i+text.length)%vowels.length];
 const bend=mark==='?'?1.38:last?.79:i%2?.93:1.14;
 const env=gn(.0001,t),body=osc('sine',f,t),reed=osc('sawtooth',f,t);
 env.gain.linearRampToValueAtTime(i%2?.045:.059,t+.012);
 env.gain.linearRampToValueAtTime(.033,t+d*.58);
 env.gain.exponentialRampToValueAtTime(.0001,t+d);
 env.connect(sfxBus);
 for(const o of [body,reed]){
  o.frequency.setValueAtTime(f*.91,t);
  o.frequency.exponentialRampToValueAtTime(f,t+.018);
  o.frequency.exponentialRampToValueAtTime(f*bend,t+d*.85);
  o.start(t);o.stop(t+d)
 }
 const hum=gn(.37,t);body.connect(hum);hum.connect(env);
 VOW[vowel].forEach((hz,j)=>{
  const filter=AC.createBiquadFilter(),level=gn(j?.54:1.15,t);
  filter.type='bandpass';filter.Q.value=3;
  filter.frequency.setValueAtTime(hz*scale,t);
  filter.frequency.linearRampToValueAtTime(VOW[(vowel+1)%5][j]*scale,t+d);
  reed.connect(filter);filter.connect(level);level.connect(env)
 })
}
// A rising then falling band of noise gives a swish a soft leading edge.
function swish(t,d,from,to,vol,out,pan=0){
 const source=AC.createBufferSource(),filter=AC.createBiquadFilter(),g=gn(.0001,t);
 source.buffer=noiseB;filter.type='bandpass';filter.Q.value=.85;
 filter.frequency.setValueAtTime(from,t);filter.frequency.exponentialRampToValueAtTime(to,t+d);
 g.gain.linearRampToValueAtTime(vol,t+d*.26);
 g.gain.exponentialRampToValueAtTime(.0001,t+d);
 source.connect(filter);filter.connect(g);panTo(g,pan,out);
 source.start(t,rand(0,.5));source.stop(t+d)
}
function softTone(type,t,from,to,dur,vol,out){const o=osc(type,from,t),g=gn(.0001,t);
o.frequency.exponentialRampToValueAtTime(to,t+dur*.7);
g.gain.linearRampToValueAtTime(vol,t+.007);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.008)}
let duckUntil=0,duckLevel=1;
function duckMusic(level,hold){const t=AC.currentTime,g=musBus.gain;
duckLevel=t<duckUntil?Math.min(duckLevel,level):level;duckUntil=Math.max(duckUntil,t+hold);
g.cancelScheduledValues(t);g.setTargetAtTime(MUSIC_LEVEL*duckLevel,t,.035);g.setTargetAtTime(MUSIC_LEVEL,duckUntil,.22)}
let stemBuffer;
function pickupTexture(kind,t){
 if(kind==='sea'){
  swish(t,.21,480,1900,.09,sfxBus);
  softTone('sine',t,310,570,.095,.073,sfxBus);
  softTone('sine',t+.072,660,1010,.075,.042,sfxBus);
 }else if(kind==='shell'){
  nz(t,.065,.12,'bandpass',2600,1.3,sfxBus,-.09);
  softTone('triangle',t,1470,1230,.06,.052,sfxBus);
  softTone('sine',t+.038,1900,1780,.05,.036,sfxBus);
 }else{
  if(!stemBuffer){
   const bytes=atob(pickPCM);
   stemBuffer=AC.createBuffer(1,bytes.length/2,24000);
   const samples=stemBuffer.getChannelData(0);
   for(let i=0;i<samples.length;i++){
    const lo=bytes.charCodeAt(i*2),hi=bytes.charCodeAt(i*2+1);
    samples[i]=((hi>=128?hi-256:hi)*256+lo)/32768
   }
  }
  const stem=AC.createBufferSource();
  stem.buffer=stemBuffer;stem.playbackRate.value=rand(.89,1.08);
  const level=gn(.75,t);stem.connect(level);level.connect(sfxBus);stem.start(t)
 }
}
const sfx={
 get:(r,first,kind)=>{if(!AC)return;const t=AC.currentTime;
 pickupTexture(kind,t);
 const chime=t+.075;
 if(!first){INST.wood(72,chime,.15,.09,sfxBus,-.1);INST.wood(r>2?84:79,chime+.085,.29,.085,sfxBus,.1);return}
 const seq=[72,74,79,76,84,88,91].slice(0,3+r);
 duckMusic(.52,.16+seq.length*.085);
 seq.forEach((m,i)=>INST.wood(m,chime+i*.085,.36,.115,sfxBus,i%2?.18:-.18));
 INST.glock(seq[seq.length-1],chime+(seq.length-1)*.085,.3,.046,sfxBus)
 },
 coin:()=>{if(!AC)return;const t=AC.currentTime;
  INST.wood(83,t,.14,.072,sfxBus);INST.glock(88,t+.068,.2,.045,sfxBus)},
 deal:()=>{if(!AC)return;[72,76,79,84].forEach((m,i)=>INST.brass(m,at(i*.08),i===3?.5:.12,.09,sfxBus));INST.glock(96,at(.32),.3,.06,sfxBus)},
 fanfare:()=>{if(!AC)return;const t=AC.currentTime;
  duckMusic(.48,1.35);
  [72,74,79,76,79,84].forEach((m,i)=>{
   const start=t+[0,.14,.28,.64,.79,.96][i];
   INST.wood(m,start,.5,.115,sfxBus,-.14);
   INST.brass(m-12,start,i===5?.62:.13,.045,sfxBus,.14)
  });
  [60,64,67,71].forEach(m=>INST.pad(m,t+.78,1,.023,sfxBus));
  DR.kick(t+.96,.16,sfxBus);INST.glock(88,t+1.09,.32,.048,sfxBus)
 },
 hmph:()=>{if(!AC)return;const a=osc('triangle',260,at(0));a.frequency.exponentialRampToValueAtTime(150,at(.22));const g=gn(.12,at(0));g.gain.exponentialRampToValueAtTime(.0001,at(.25));a.connect(g);g.connect(sfxBus);a.start();a.stop(at(.3))},
 jump:()=>{if(!AC)return;const t=AC.currentTime;
  swish(t,.18,500,2200,.095,sfxBus);
  const spring=osc('triangle',230,t),g=gn(.0001,t);
  spring.frequency.exponentialRampToValueAtTime(540,t+.115);
  spring.frequency.exponentialRampToValueAtTime(485,t+.19);
  g.gain.linearRampToValueAtTime(.088,t+.028);g.gain.linearRampToValueAtTime(.055,t+.105);
  g.gain.exponentialRampToValueAtTime(.0001,t+.23);
  spring.connect(g);g.connect(sfxBus);spring.start(t);spring.stop(t+.24)
 },
 land:(surface='grass',strength=.6)=>{if(!AC)return;const t=AC.currentTime;
  sfx.step(surface,.65+strength*.35);
  swish(t,.17,830,250,.07+strength*.13,sfxBus);
  if(surface!=='water')softTone('triangle',t,205,78,.19,.055+strength*.16,sfxBus)
 },
 step:(surface='grass',speed=.65)=>{if(!AC)return;
  const t=AC.currentTime,vol=(.03+speed*.035)*rand(.63,1.15),pan=rand(-.2,.2);
  if(surface==='stone'){nz(t,.06,vol*1.6,'bandpass',rand(1300,1850),1,sfxBus,pan);return}
  if(surface==='water'){swish(t,.14,730,2750,vol*1.4,sfxBus,pan);softTone('sine',t+.045,355,570,.09,vol*.38,sfxBus);return}
  const snow=surface==='snow';
  swish(t,rand(.07,.15),snow?3600:rand(900,2150),snow?1650:540,vol,sfxBus,pan);
  swish(t+rand(.012,.043),.087,450,snow?2300:900,vol*.72,sfxBus,pan)
 },
 dig:()=>{if(!AC)return;for(let i=0;i<4;i++)nz(at(i*.2),.1,.16,'bandpass',600,1.5,sfxBus)},
 magic:()=>{if(!AC)return;for(let i=0;i<10;i++)INST.glock(84+[0,4,7,11,12,16,19,23,24,28][i],at(i*.05),.2,.05,sfxBus,i%2?.5:-.5);INST.pad(72,at(0),1.5,.04,sfxBus)},
 sel:()=>{if(!AC)return;softTone('triangle',at(0),600,520,.044,.035,master)},
 ok:()=>{if(!AC)return;const t=AC.currentTime;softTone('sine',t,523,523,.074,.05,master);softTone('triangle',t+.055,784,784,.105,.048,master)},
 open:()=>{if(!AC)return;const t=AC.currentTime;
  swish(t,.23,700,3900,.12,master,-.2);swish(t+.085,.19,3000,850,.075,master,.2)},
 close:()=>{if(!AC)return;const t=AC.currentTime;
  swish(t,.19,3200,500,.09,master);softTone('triangle',t+.11,220,105,.13,.078,master)},
 tunnel:()=>{if(!AC)return;const s=AC.createBufferSource();s.buffer=noiseB;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(3000,at(0));f.frequency.exponentialRampToValueAtTime(200,at(.8));const g=gn(.2,at(0));g.gain.exponentialRampToValueAtTime(.0001,at(.9));s.connect(f);f.connect(g);g.connect(sfxBus);s.start();s.stop(at(1));const a=osc('sine',400,at(0));a.frequency.exponentialRampToValueAtTime(80,at(.7));const ag=gn(.1,at(0));ag.gain.exponentialRampToValueAtTime(.0001,at(.8));a.connect(ag);ag.connect(sfxBus);a.start();a.stop(at(.9))},
 pop:()=>{if(!AC)return;const a=osc('sine',200,at(0));a.frequency.exponentialRampToValueAtTime(900,at(.12));const g=gn(.14,at(0));g.gain.exponentialRampToValueAtTime(.0001,at(.18));a.connect(g);g.connect(sfxBus);a.start();a.stop(at(.2));nz(at(0),.15,.1,'bandpass',800,1,sfxBus)},
 splash:()=>{if(!AC)return;const t=AC.currentTime;
 nz(t,.23,.22,'bandpass',1150,.75,sfxBus);nz(t+.043,.33,.13,'lowpass',580,.6,sfxBus)},
 dive:()=>{if(!AC)return;const t=AC.currentTime;nz(t,.24,.12,'lowpass',510,.7,sfxBus);
 for(const [offset,pitch,pan] of [[.055,190,-.15],[.125,290,.17],[.23,375,-.08]]){
  const start=t+offset,o=osc('sine',pitch,start),g=gn(.0001,start);
  o.frequency.exponentialRampToValueAtTime(pitch*1.5,start+.075);
  g.gain.linearRampToValueAtTime(.048,start+.012);g.gain.exponentialRampToValueAtTime(.0001,start+.15);
  o.connect(g);panTo(g,pan,sfxBus);o.start(start);o.stop(start+.16)
 }},
 munch:()=>{if(!AC)return;for(let i=0;i<5;i++)nz(at(i*.11),.05,.08,'bandpass',2500,2,sfxBus)},
 star:()=>{if(!AC)return;const s=AC.createBufferSource();s.buffer=noiseB;const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=4;f.frequency.setValueAtTime(6000,at(0));f.frequency.exponentialRampToValueAtTime(900,at(1.2));const g=gn(.0001,at(0));g.gain.linearRampToValueAtTime(.08,at(.3));g.gain.exponentialRampToValueAtTime(.0001,at(1.3));s.connect(f);f.connect(g);g.connect(sfxBus);s.start();s.stop(at(1.4));INST.bell(91,at(1.1),1,.05,sfxBus)},
 hoot:()=>{if(!AC)return;[0,.35].forEach(d=>{const a=osc('sine',420,at(d));a.frequency.linearRampToValueAtTime(360,at(d+.25));const g=gn(.0001,at(d));g.gain.linearRampToValueAtTime(.1,at(d+.05));g.gain.exponentialRampToValueAtTime(.0001,at(d+.3));a.connect(g);g.connect(sfxBus);a.start(at(d));a.stop(at(d+.35))})},
 /* Professor Hoot at the top of his voice: hoo, hoo, HOOOO. The upper partials are what a phone speaker can
    carry, and the music makes way for him */
 bigHoot:()=>{if(!AC)return;const t=AC.currentTime;duckMusic(.15,2.1);
 [[0,.34],[.55,.34],[1.1,.85]].forEach(([d,len])=>[[1,.3],[2,.16],[3,.06]].forEach(([k,v])=>{const a=osc('sine',430*k,t+d);a.frequency.linearRampToValueAtTime(365*k,t+d+len);const g=gn(.0001,t+d);g.gain.linearRampToValueAtTime(v,t+d+.05);g.gain.setValueAtTime(v,t+d+len*.6);g.gain.exponentialRampToValueAtTime(.0001,t+d+len);a.connect(g);g.connect(sfxBus);a.start(t+d);a.stop(t+d+len+.05)}))},
 cheer:()=>{if(!AC)return;for(let i=0;i<8;i++)voice(i%2?'Erika':'Magnús',i*.06)}};
let buzzG=null,buzzP=null;
/* A bee: two soft voices a few Hz apart so the hum throbs, a quick wing flutter, and a pitch that wanders as it
   works. Kept to low partials, because a phone speaker turns a bright saw into a rasp. It comes from the side
   the bee is on. */
function buzz(v,pan=0){if(!AC)return;if(!buzzG){const t=AC.currentTime,wave=AC.createPeriodicWave(new Float32Array(8),new Float32Array([0,1,.75,.5,.28,.15,.08,.04])),
  wings=gn(1,t),wob=(node,hz,depth)=>{const l=osc('sine',hz,t),g=gn(depth,t);l.connect(g);g.connect(node);l.start(t)};
 [[196,.6],[203,.4]].forEach(([f,a])=>{const o=osc('sine',f,t),g=gn(a,t);o.setPeriodicWave(wave);wob(o.frequency,1.3,11);wob(o.frequency,.47,9);wob(o.frequency,6.1,3);o.connect(g);g.connect(wings);o.start(t)});
 wob(wings.gain,29,.22);wob(wings.gain,2.3,.16);
 buzzG=gn(0,t);wings.connect(buzzG);if(AC.createStereoPanner){buzzP=AC.createStereoPanner();buzzG.connect(buzzP);buzzP.connect(sfxBus)}else buzzG.connect(sfxBus)}
 buzzG.gain.setTargetAtTime(v*.034,AC.currentTime,.1);if(buzzP)buzzP.pan.setTargetAtTime(clamp(pan,-.7,.7),AC.currentTime,.1)}
