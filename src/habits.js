/* ===== the children's rare movements: Erika's gurp (a burp backwards) and Magnús's hair twizzling ===== */
/* A gurp is what Erika does when something surprises her: she breathes IN, all at once. Both are laid on top of
   whatever animKid has already done, so they work whether she is playing or standing about. */
const GURP=1.3,TWIZ=3.6;
let gurpAt=-99,gurpT=0,twizT=0,twizWant=0,twizAt=-99,boredIn=rand(5,10),knotSide=1;

/* rising, growing and cut off short: a burp played backwards */
sfx.gurp=()=>{if(!AC)return;const t=AC.currentTime,o=osc('sawtooth',85,t),f=AC.createBiquadFilter(),g=gn(.0001,t),rough=osc('square',31,t),depth=gn(.0001,t),am=gn(1,t);
o.frequency.exponentialRampToValueAtTime(260,t+.46);f.type='bandpass';f.Q.value=1.3;f.frequency.setValueAtTime(420,t);f.frequency.exponentialRampToValueAtTime(1300,t+.46);
g.gain.exponentialRampToValueAtTime(.05,t+.18);g.gain.exponentialRampToValueAtTime(.34,t+.44);g.gain.exponentialRampToValueAtTime(.0001,t+.49);
depth.gain.linearRampToValueAtTime(.55,t+.1);rough.frequency.linearRampToValueAtTime(19,t+.46);rough.connect(depth);depth.connect(am.gain);
o.connect(f);f.connect(am);am.connect(g);g.connect(sfxBus);swish(t,.47,500,2600,.09,sfxBus);softTone('sine',t+.52,620,300,.07,.08,sfxBus);
o.start(t);rough.start(t);o.stop(t+.5);rough.stop(t+.5)};

/* Is she there to be seen? Surprise her, though not every time and never twice close together. */
function startle(chance=1){const near=ERI.g.visible&&area!=='reef'&&(HERO===ERI||area==='top'&&Math.hypot(ERI.x-pl.x,ERI.z-pl.z)<16);
 if(!near||mode==='title'||gurpT>0||now-gurpAt<20||Math.random()>chance)return false;
 S.q.gurped=1;gurpAt=now;gurpT=GURP;sfx.gurp();sayAt('gurp!',ERI.x,(ERI.y||0)+2.55,ERI.z,'#ffc0d8',.3);return true}

/* little puffs of air on their way in to her mouth */
const gulps=[0,1,2,3,4,5,6].map(i=>{const m=new T.Mesh(Sph(.035,8,6),B(0xffffff,{transparent:true,opacity:0,depthWrite:false}));m.visible=false;ERI.g.add(m);return m});

/* A knot is left in his hair where he twizzled it, one side and then the other. It works itself out in a minute. */
const knots=[-1,1].map(sx=>{const g=new T.Group(),curl=(r,w,p,q,x,y,z)=>{const m=M(new T.TorusKnotGeometry(r,w,64,8,p,q),hairM);m.position.set(x,y,z);g.add(m);return m};
 curl(.056,.022,2,3,0,0,0);curl(.038,.018,3,4,sx*.035,.065,.02).rotation.set(.9,.6,0);
 /* and the ends that got away */
 for(const[x,y,z,tilt]of[[.02,.14,0,-.45],[.1,.06,.02,-1.35],[-.04,.11,.02,.5]]){const e=M(new T.ConeGeometry(.022,.13,7),hairM);e.position.set(sx*x,y,z);e.rotation.z=sx*tilt;g.add(e)}
 g.position.set(sx*.42,.07,.1);g.rotation.y=sx*1.1;g.visible=false;MAG.hd.add(g);return{g,t:0}});

/* He will, as soon as his hands are free (a few seconds from now at most) */
function twizzle(wait=6){twizWant=Math.max(twizWant,wait)}

const bump=(t,a,b,c,d)=>clamp(Math.min((t-a)/(b-a),(d-t)/(d-c)),0,1);
function gurpPose(k){const t=GURP-gurpT,puff=bump(t,0,.45,.85,1.15),arm=bump(t,0,.2,.55,.75),hand=bump(t,.6,.85,1.05,GURP),jolt=t>.46&&t<.75?Math.sin((t-.46)*65)*(.75-t)*.14:0;
 k.b.scale.x=k.b.scale.z=1+.17*puff;k.b.scale.y=(1+.1*puff)*(1+jolt);k.b.position.y+=.1*puff+Math.abs(jolt);
 k.hd.rotation.x=lerp(k.hd.rotation.x,-.34,puff);k.eyes.scale.y=lerp(k.eyes.scale.y,1.5,Math.max(puff,hand));
 /* mouth round and wide open while the air goes in */
 const o=bump(t,0,.12,.46,.55);k.mouth.scale.x=1+.15*o;k.mouth.scale.y=lerp(k.mouth.scale.y,2.3,o);
 k.arms.forEach((a,j)=>{const sx=j?1:-1,el=k.elbows[j];a.rotation.x=lerp(a.rotation.x,.35,arm);a.rotation.z=lerp(a.rotation.z,sx*1.15,arm);el.rotation.x=lerp(el.rotation.x,-.5,arm)});
 /* and afterwards, a hand over it */
 const a=k.arms[0],el=k.elbows[0];a.rotation.x=lerp(a.rotation.x,-1.7,hand);a.rotation.z=lerp(a.rotation.z,.4,hand);el.rotation.x=lerp(el.rotation.x,-.6,hand);el.rotation.z=lerp(el.rotation.z,0,hand);
 gulps.forEach((m,i)=>{const u=(t-i*.045)/.24,on=u>0&&u<1;m.visible=on;if(!on)return;const an=i*2.4,r=(1-u)*.75;
  m.position.set(Math.cos(an)*r,1.46+Math.sin(an)*r*.7+(k.b.position.y),.46+r*.55);m.scale.setScalar(.5+1.1*(1-u));m.material.opacity=Math.min(1,u*3)*.85});
 if(t>=GURP-.02){k.mouth.scale.x=1;k.b.scale.x=k.b.scale.z=1;gulps.forEach(m=>m.visible=false)}}

function twizPose(k){const t=TWIZ-twizT,e=bump(t,0,.45,TWIZ-.5,TWIZ),a=k.arms[1],el=k.elbows[1],w=t*13;
 a.rotation.x=lerp(a.rotation.x,-.1+Math.sin(w)*.13,e);a.rotation.z=lerp(a.rotation.z,2.6+Math.cos(w)*.07,e);
 el.rotation.x=lerp(el.rotation.x,-.7+Math.cos(w)*.2,e);el.rotation.z=lerp(el.rotation.z,.4+Math.sin(w)*.12,e);
 k.hd.rotation.z=lerp(k.hd.rotation.z,-.2,e);k.hd.rotation.y=lerp(k.hd.rotation.y,-.28+Math.sin(now*1.3)*.08,e);k.hd.rotation.x=lerp(k.hd.rotation.x,.12,e);
 k.mouth.scale.x=1-.35*e;
 const kn=knots[knotSide>0?1:0];if(t>.5){kn.g.visible=true;kn.t=60+TWIZ-t;const s=Math.min(1,(t-.5)/2.4);kn.g.scale.setScalar(.25+.95*s);kn.g.rotation.z=s<1?w*.5:kn.g.rotation.z}}

{const before=animKid;animKid=(k,dt)=>{before(k,dt);
 if(k===ERI&&gurpT>0){gurpPose(k);gurpT-=dt;if(gurpT<=0){k.mouth.scale.x=1;k.b.scale.x=k.b.scale.z=1;gulps.forEach(m=>m.visible=false)}}
 if(k!==MAG)return;
 knots.forEach(o=>{if(o.t>0&&(o.t-=dt)<=0)o.g.visible=false});
 const free=!(k.hop>0)&&!(k.mv>.05)&&!k.pose&&!(k.pout>0)&&!k.air;
 /* bored: standing about with nothing happening, including long spells over his console */
 if(free&&k.st==='base'&&!(k.talk>0)&&mode==='play'&&!isNight()){boredIn-=dt;if(boredIn<=0){boredIn=rand(35,70);twizzle()}}
 if(twizWant>0){twizWant-=dt;if(free&&!(twizT>0)&&now-twizAt>12){twizWant=0;twizAt=now;twizT=TWIZ;knotSide=-knotSide;if(area==='top'&&Math.hypot(MAG.x-pl.x,MAG.z-pl.z)<14)S.q.twirled=1}}
 if(twizT>0){if(!free){twizT=0;k.mouth.scale.x=1;return}twizPose(k);twizT-=dt;if(twizT<=0)k.mouth.scale.x=1}}}

/* What surprises her: big news on the screen, a flower nobody has found before, somebody landing beside her */
{const before=banner;banner=(big,small)=>{before(big,small);if(!/^Day /.test(big))after(.9,()=>startle(.8))}}
{const before=sfx.get;sfx.get=(r,first)=>{before(r,first);if(first)after(.9,()=>startle(.5))}}
onLand.push(()=>{if(area==='top'&&mode==='play'&&HERO!==ERI&&Math.hypot(ERI.x-pl.x,ERI.z-pl.z)<3)after(.15,()=>startle(.35))});
/* What makes him anxious: losing at haggling */
perFrame.push(()=>{if(mode==='haggle'&&H&&!H.gb&&(H.walk||H.offer>=H.V))twizzle(2)});
