/* ===== what Magnús and Erika remember =====
   When something happens to Gus it is noted here with the day, and the next time he says hello one of the two may
   bring it up. Every line is said once and never again, so it is always news. With nothing to say they fall back
   on greet() in game1.js. Kept in the save: S.q.mem is what they could mention, S.q.told how far through the
   lines for each thing they have got. */
const memBook=()=>S.q.mem||(S.q.mem={}),toldBook=()=>S.q.told||(S.q.told={});
function noteMemory(k,o={}){if(HERO!==GUS&&k!=='season')return;memBook()[k]=Object.assign({d:S.day},o)}
const flowerName=id=>SPI[id]?SPI[id].name:'flower',aFlower=id=>(/^[AEIOU]/.test(flowerName(id))?'an ':'a ')+flowerName(id);
const ago=m=>S.day-m.d<=0?'today':S.day-m.d===1?'yesterday':'the other day',Ago=m=>{const s=ago(m);return s[0].toUpperCase()+s.slice(1)};
/* In order: the first that applies is the one they say. from and to: how many days after it can come up.
   Never give away how a secret is done; they only know what Gus has already managed. */
const MEMORIES=[
{k:'back',from:0,to:1,say:[()=>[[SE,'GUS! You came back!'],[SM,'She saved you a biscuit. It has been a very brave biscuit.']],
 ()=>[[SM,'There you are! We kept your place on the blanket.'],[SE,'I only sat in it a bit.']]]},
{k:'turtle',from:0,to:4,say:[()=>[[SE,'Gus. GUS. Is it true? A real TURTLE?'],[SM,'I have been to the beach every day of my life and I have seen one crab.']]]},
{k:'chest',from:0,to:4,say:[()=>[[SM,'A captain\'s hat, out of a chest, on our beach. Nothing like that ever happens to me.'],[SE,'Do we have to call you Captain now?'],[SG,'I would not object.']]]},
{k:'nest',from:0,to:4,say:[()=>[[SE,'We saw you on top of the tall stone! You were THIS big!'],[SM,'I covered my eyes. Then I uncovered one.']]]},
{k:'fair',from:1,to:6,say:[()=>[[SM,'I wore the ribbon to breakfast.'],[SE,'He wore it to BED.']]]},
{k:'crown',from:1,to:6,say:[()=>[[SE,'I am still wearing my crown! Look!'],[SM,'There is a beetle living in it. She has named him.']]]},
{k:'golf',from:0,to:3,say:[()=>[[SM,'You beat a giant rabbit at egg golf.'],[SE,'Was he sad? Did you shake his paw?']],()=>[[SE,'You won the egg golf AGAIN!'],[SM,'I hope somebody is eating all these eggs.']]]},
{k:'crumble',from:0,to:3,say:[()=>[[SE,'Professor Hoot had crumble on his beak. He said it was "research".'],[SM,'He did not offer us any research.']]]},
{k:'sue',from:0,to:4,say:[()=>[[SE,'You mended Sue! She told me. She said it only tickled.'],[SM,'You did very neat stitches, Gus. For someone with claws.']]]},
{k:'jam',from:0,to:3,say:[()=>[[SM,'The stream has gone back to being a stream. Was that you?'],[SE,'Did you say sorry to the beaver?']]]},
{k:'frogs',from:0,to:3,say:[()=>[[SE,'I heard the frogs! They did a SONG!'],[SM,'She has been croaking ever since. Please find her a different hobby.']]]},
{k:'dived',from:0,to:3,say:[()=>[[SE,'Your ears are all wet! Did you see any fish?'],[SM,S.q.fish?`Did you tell them ${S.q.fish} says hello?`:'Did they look surprised? I would be surprised.']]]},
{k:'walled',from:0,to:3,say:[()=>[[SE,'You smell of old roses and moss. Where have you BEEN?'],[SG,'Out.'],[SM,'He is not going to tell us, Erika.']]]},
{k:'cave',from:0,to:3,say:[()=>[[SM,'You have got something sparkly on your nose.'],[SE,'It suits you! Leave it on.']]]},
{k:'wish',from:1,to:3,say:[m=>[[SE,`I said good night to my ${flowerName(m.id)}. It did not say it back.`],[SM,'She waited quite a long time.']],
 m=>[[SM,`You brought her ${aFlower(m.id)} ${ago(m)}. She has told everybody. She told the postman.`],[SE,'He was very pleased for me.']],
 ()=>[[SE,'You always remember what I wish for.'],[SM,'And you always remember to charge for it.']]]},
{k:'rare',from:0,to:2,say:[m=>[[SM,`We peeked in your journal. You found ${aFlower(m.id)}!`],[SE,'I drew it. That is the petals and that is you being surprised.']],
 m=>[[SE,`${flowerName(m.id)}! I practised saying it all through lunch.`],[SM,'ALL through lunch.']],
 m=>[[SM,`${Ago(m)} I looked up your ${flowerName(m.id)}. My book just says "good luck".`],[SE,'You had good luck!']],
 m=>[[SE,`If I was a flower I would be ${aFlower(m.id)}, like yours.`],[SM,'You would be a daisy with jam on it.']]]},
{k:'bargain',from:1,to:3,say:[m=>[[SM,`${m.c} coins. For one ${flowerName(m.id)}. I have been lying awake.`],[SG,'I slept beautifully.']],
 m=>[[SE,`Magnús practised his "no" on ${S.q.cat||'a tree'} after you sold us that ${flowerName(m.id)}.`],[SM,`I still lost.`]],
 ()=>[[SM,'I have made a chart of how much you have cost us.'],[SE,'It goes up! That is good, isn\'t it?']]]},
{k:'sat',from:0,to:1,say:[m=>[[SE,`We saw you sitting ${m.at}! You were there for AGES.`],[SM,'Were you thinking?'],[SG,'I was thinking about sitting.']],
 m=>[[SM,`Was it nice ${m.at}?`],[SG,'It was very nice.'],[SE,'I can sit for four whole seconds. Watch. ...There.']],
 m=>[[SE,`Did anybody come and sit with you ${m.at}?`],[SG,'One or two.'],[SM,'I think they like you best when you keep still.']]]},
{k:'duck',from:0,to:2,say:[m=>[[SE,'The duck says thank you for its dinner.'],[SM,'Ducks can\'t talk, Erika.'],[SE,'Not to YOU.']]]},
{k:'bunny',from:0,to:2,say:[()=>[[SE,'I saw a bunny following you! Or were you following the bunny?'],[SG,'We took turns.']]]},
{k:'guest',from:0,to:2,say:[()=>[[SE,'Somebody came to visit your garden! I saw their bottom going behind a flower.'],[SM,'She means that in a scientific way.']],
 ()=>[[SM,'Your garden gets more visitors than we do.'],[SE,'We should be more flowery.']]]},
{k:'plant',from:1,to:5,say:[m=>[[SE,`I said hello to the ${flowerName(m.id)} in your garden.`],[SM,'She introduced herself first. It was all very polite.']],
 m=>[[SM,`Your ${flowerName(m.id)} has settled in nicely. I walked past twice to check.`],[SE,'THREE times.']]]},
{k:'season',from:0,to:2,say:[()=>({spring:[[SE,'It\'s SPRING! I took one sock off!'],[SM,'She is taking it slowly.']],summer:[[SM,'It\'s summer! We are having our lemonade outside.'],[SE,'We always have it outside. But now it\'s WARM.']],
 autumn:[[SE,'All the leaves went orange! I didn\'t touch them!'],[SM,'Nobody is blaming you, Erika.']],winter:[[SE,'Everything went WHITE!'],[SM,'I had only just put my shorts on.']]}[season])],key:()=>'season-'+season},
{k:'sky',from:1,to:1,say:[m=>({rain:[[SM,'It rained on our sandwiches yesterday.'],[SE,'I had soup instead. It was the same sandwich.']],fog:[[SE,'Yesterday was so foggy I said good morning to a bush!'],[SM,'It was a very well-mannered bush.']],
 stars:[[SM,'Did you see the stars last night? I got up to forty.'],[SE,'I got up to eleventy!']],fullmoon:[[SE,'The moon was looking in my window last night. ALL of it.'],[SM,'I drew the curtains. It is rude to stare.']],
 snow:[[SE,'I caught a snowflake on my tongue yesterday! It tasted of cold.'],[SM,'I caught one in my ear.']]}[m.w])],key:m=>'sky-'+m.w}];

/* the line they would say now, or nothing. Saying it uses it up */
function recall(){const mem=memBook(),told=toldBook();
for(const M_ of MEMORIES){const m=mem[M_.k];if(!m)continue;const age=S.day-m.d;if(age>M_.to||age<0){delete mem[M_.k];continue}if(age<M_.from)continue;
 const key=M_.key?M_.key(m):M_.k,n=told[key]||0,line=M_.say[n]&&M_.say[n](m);delete mem[M_.k];if(!line)continue;told[key]=n+1;return line}
return null}
{const before=greet;greet=()=>{const usual=before();/* it also picks Erika's next wish */const line=recall();if(line)save();return line||usual}}

/* --- noticing things --- */
/* sums that go up when something happens. A journal that has just been opened is only read, not remarked on */
const NOTICE={turtle:()=>S.q.turtle?1:0,chest:()=>q4().chest===2?1:0,nest:()=>S.q.nest?1:0,fair:()=>S.q.fairDone?1:0,crown:()=>S.q.crownDone?1:0,golf:()=>q4().golfWins||0,crumble:()=>q4().crumbles||0,
 sue:()=>q4().sue&&q4().sue.done?1:0,jam:()=>q4().jamPaid?1:0,frogs:()=>q4().frogsMet?1:0,dived:()=>S.q.dived?1:0,walled:()=>S.q.walled?1:0,cave:()=>S.seen.cave?1:0,bunny:()=>S.seen.bun2?1:0,
 guest:()=>Object.keys(S.q.guests||{}).length,duck:()=>Object.keys(S.q.duck||{}).length};
let noticed=null;
perFrame.push(()=>{if(mode==='title')return;
 if(!noticed||noticed.S!==S){noticed={S,n:{},day:S.day,wx:S.wx,season,beds:S.garden.length,t:0};for(const k in NOTICE)noticed.n[k]=NOTICE[k]();
  /* a few days away from the game, by the real clock: pleased to see him, never cross */
  if(S.intro&&S.q.seenAt&&Date.now()-S.q.seenAt>3*864e5)noteMemory('back')}
 const p=noticed;for(const k in NOTICE){const v=NOTICE[k]();if(v>p.n[k])noteMemory(k);p.n[k]=v}
 if(S.day!==p.day){if(S.day===p.day+1)noteMemory('sky',{w:p.wx,d:p.day});p.day=S.day}p.wx=S.wx;
 if(season!==p.season){p.season=season;noteMemory('season')}
 if(S.garden.length>p.beds)noteMemory('plant',{id:S.garden[S.garden.length-1].id});p.beds=S.garden.length;
 S.q.seenAt=Date.now()});
{const before=takeSample;takeSample=f=>{const first=!S.journal[f.sp.id];before(f);if(first&&f.sp.r>=3)noteMemory('rare',{id:f.sp.id})}}
{const before=haggle;haggle=async i=>{const x=S.satchel[i],coins=S.coins,wish=x.id===S.wish,out=await before(i),c=S.coins-coins;
 if(HERO===GUS){if(wish)noteMemory('wish',{id:x.id});else if(c>=40&&c>=VAL[SPI[x.id].r]*GR[x.g][1]*1.6)noteMemory('bargain',{id:x.id,c})}return out}}
