/* ===== small family touches (2026-12-26): the frogs that move in by the freezer for the winter, and Erika's bat ===== */
/* Erika's lines are said by Magnús when she is the one playing, so New Game+ works too. */
const erikaSays=t=>HERO===ERI?[SM,'Erika says: '+t]:[SE,t];

/* --- winter: two frogs sit by the freezer behind the cottage, to keep warm. Nothing in summer or autumn. --- */
/* one each side of the freezer, outside the brick wall, turned in towards it. A spot each, small enough
   that the freezer itself can still be opened from in front. */
{const frogs=[[-4.15,.55],[-2.25,-.55]].map(([x,turn])=>{const q=cot(x,-2.35),f=frogModel(),g=f.g;g.position.set(q.x,groundAt(q.x,q.z,0),q.z);g.rotation.y=CYAW+turn;g.visible=false;scene.add(g);cols.push({x:q.x,z:q.z,r:.3,s:'winter'});return{g,f,x:q.x,z:q.z,t:rand(0,4)}});
perFrame.push(dt=>{const on=season==='winter'&&area==='top'&&mode!=='title';frogs.forEach(o=>{o.g.visible=on;if(!on)return;o.t+=dt;const t=o.t%4.2,c=t<.5?Math.sin(t/.5*Math.PI):0;o.f.throat.scale.set(1+c*.5,.7+c*.5,.7+c*.5)})});
for(const o of frogs)spot({x:o.x,z:o.z,r:1.3,label:'Hello',on:()=>season==='winter'&&area==='top',act:async()=>{
 if(!S.q.frogWinter){S.q.frogWinter=1;save();await say(erikaSays('The frogs moved in by the freezer for the winter. They say it is to keep warm.').concat([[SM,'Frogs do not talk, Erika.']].concat(erikaSays('They do when you are quiet enough.'))));endTalk();return}
 await narrate(pickOne(['The frogs are very warm, by their standards. The freezer hums at them.','One frog opens an eye, decides you are not a fly, and shuts it again.']))}});}

/* --- the freezer's warm-up line, and Erika's bat: she is sure one flew into the rock with the key under it. It did not. --- */
{const KEYROCK={x:HILL.x-1.75,z:HILL.z+.25}; /* the rock with the key under it, as rockery.js places it */
perFrame.push(()=>{if(S.q.bat||q4().key||area!=='top'||mode!=='play')return;if(Math.hypot(pl.x-KEYROCK.x,pl.z-KEYROCK.z)>4.5)return;
 S.q.bat=1;save();if(HERO===ERI)startle();say(erikaSays('A bat flew into that rock! I saw it go straight in. Something is under there, I am sure of it.')).then(endTalk)})}

/* --- the pet website: Erika's one-time story, after the first hint is bought. Base game only, Gus is the player. --- */
async function petSiteTale(){if(S.q.petSite||HERO!==GUS)return;S.q.petSite=1;save();
 await say([[SE,'Ten coins is a lot! My friend gave away ALL of hers on a website about raising digital pets.'],[SM,'How did she do that?'],[SE,'She shared her password with somebody. Then they were gone, gone, GONE. Keep yours secret, Gus.']])}
