// Phone-first visual tests: `npm test`. Screenshots land in tests/shots/ to look over by eye;
// the checks below catch text and controls that collide or fall off the screen.
const fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const { STORIES, darkShare } = require('./shot.js');

const root = path.join(__dirname, '..'), shots = path.join(__dirname, 'shots');
const file = process.env.PAGE || path.join(root, 'index.html');
// The game runs inside a closure, so the test copy gets a hook to set up each screen.
const html = fs.readFileSync(file, 'utf8').replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
const three = path.join(__dirname, '..', 'three.min.js');

// Width, height, then the notch and home-bar margins (top, right, bottom, left) that iPhones reserve.
const PHONES = {
  small: [320, 568], android: [360, 640], iphone: [390, 664], 'iphone-sideways': [844, 390], 'small-sideways': [667, 343],
  'iphone-notch': [390, 844, [47, 0, 34, 0]], 'iphone-notch-sideways': [844, 390, [0, 47, 21, 47]],
};

// Chrome on Android: Playwright's profiles bring the screen size (with the address bar showing), pixel density and browser name.
for (const [name, device] of Object.entries({ pixel: 'Pixel 7', 'pixel-sideways': 'Pixel 7 landscape', galaxy: 'Galaxy S24', 'galaxy-sideways': 'Galaxy S24 landscape' })) {
  const d = devices[device];
  if (!d) throw new Error(`This Playwright has no "${device}" profile: run npm install`);
  PHONES[name] = [d.viewport.width, d.viewport.height, undefined, { userAgent: d.userAgent, deviceScaleFactor: d.deviceScaleFactor }];
}
// Playwright has no Pixel 8a profile, so it is written out here, with Chrome's bars showing.
for (const [name, size] of Object.entries({ 'pixel-8a': [412, 765], 'pixel-8a-sideways': [846, 340] })) PHONES[name] = [...size, undefined, { deviceScaleFactor: 2.625 }];

const SAVE = `Object.assign(S,{coins:1234,rank:1,wish:'poppy',q:{crownAsk:1,fairAsk:1,...${JSON.stringify(STORIES)}},
  journal:Object.fromEntries(SP.slice(0,9).map(s=>[s.id,{n:1,best:'S',cm:30,day:1}])),
  satchel:SP.slice(0,8).map(s=>({id:s.id,g:'S',cm:33,vis:1}))});clover=3;updHud()`;

// Runs in the page: returns a list of layout problems on the current screen.
function problems(insets) {
  const out = [], seen = el => el && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const box = s => { const el = document.querySelector(s); return seen(el) ? el.getBoundingClientRect() : null; };
  const hit = (a, b) => a && b && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const apart = (a, b) => { if (hit(box(a), box(b))) out.push(`${a} overlaps ${b}`); };
  const onScreen = s => { const r = box(s); if (r && (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1)) out.push(`${s} is off screen`); };
  const [t, r, b, l] = insets;
  for (const s of ['#bS', '#bA', '#bB', '#dlg', '#card', '#sure .box', '#code .box', '#hint', '#tmenu', '.jp', '#sc', '.mgp']) {
    const e = box(s);
    if (e && (e.top < t - 1 || e.left < l - 1 || e.right > innerWidth - r + 1 || e.bottom > innerHeight - b + 1)) out.push(`${s} is under the notch or home bar`);
  }
  apart('#dname', '#bS'); apart('#dname', '#dayl'); apart('#dlg', '#bS'); apart('#card', '#dlg');
  if (box('#title')) ['#logo', '#tmenu', '#title .foot'].forEach(onScreen);
  if (box('#jour')) {
    ['.jh', '.jtabs', '.jf', '#jdet'].forEach(onScreen);
    apart('#jdet', '.jf'); apart('#jgrid', '#jdet'); apart('#jgrid', '.jf');
    const d = document.querySelector('#jdet');
    if (getComputedStyle(d).overflowY === 'visible' && d.scrollHeight > d.clientHeight + 1) out.push('journal description spills over the buttons');
    for (const c of document.querySelectorAll('.jc')) if (c.scrollHeight > c.clientHeight + 1) { out.push('journal entry text spills out of its card'); break; }
  } else {
    ['#bA', '#bB', '#la', '#lb'].forEach(c => ['#bS', '#ls', '#dayl', '#dlg', '#dname'].forEach(o => apart(c, o)));
    for (const b of document.querySelectorAll('#dopts button')) {
      if (seen(b) && (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1)) out.push(`option "${b.textContent}" is clipped`);
    }
    apart('#banner small', '#hint');
  }
  if (box('#golfPow')) {
    onScreen('#golfPow');
    ['#bA', '#bB', '#bS', '#la', '#lb', '#dayl'].forEach(o => apart('#golfPow', o));
    for (const b of document.querySelectorAll('#golfPow button')) if (b.scrollWidth > b.clientWidth + 1 || b.scrollHeight > b.clientHeight + 1) out.push(`golf button "${b.textContent}" is clipped`);
  }
  if (box('#sell')) {
    ['#sell .jh', '#sell .jtabs', '#sDone'].forEach(onScreen);
    apart('#sgrid', '#sDone'); apart('#sgrid', '#sell .jtabs');
    for (const c of document.querySelectorAll('#sgrid .jc')) if (c.scrollHeight > c.clientHeight + 1) { out.push('sell card text spills out'); break; }
  }
  if (box('.mgp')) {
    ['.mgp', '#mgc', '#mgA', '#mgB', '#mgt'].forEach(onScreen);
    apart('#mgc', '.mgf'); apart('#mgc', '#mgo'); apart('#mgo', '.mgf');
  }
  return out;
}

// The 2019 Fire 7 (1024x600, one dot to the pixel), less Android's bars and Silk's toolbar.
const FIRE7 = 'Mozilla/5.0 (Linux; Android 9; KFMUWI) AppleWebKit/537.36 (KHTML, like Gecko) Silk/108.4 like Chrome/108.0 Safari/537.36';
for (const [name, size] of Object.entries({ 'fire-7': [600, 880], 'fire-7-sideways': [1024, 470] })) PHONES[name] = [...size, undefined, { userAgent: FIRE7, deviceScaleFactor: 1 }];

// A save code must bring back what it was made from, and every flower and hat needs a place in it.
const CODES = `(()=>{const out=[],miss=SP.filter(s=>!CODE.flowers.includes(s.id)).map(s=>s.id).concat(HAT_LIST.filter(h=>!CODE.hats.includes(h.id)).map(h=>h.id));
  if(miss.length)out.push('save codes have no place for '+miss.join(', '));
  const s=fresh();Object.assign(s,{coins:123456,day:77,rank:3,intro:true,hats:['beret','captain'],hat:'captain',garden:[{i:4,id:'ghost',g:'S',cm:9,day:2}],journal:Object.fromEntries(SP.map((f,i)=>[f.id,{n:1,best:i%2?'S':'B',cm:f.cm,day:1}]))});
  s.q={tips:['moon','harpoon'],wishes:19,jars:['poppy','daisy','ghost'],crownAsk:1,walled:1,fish:'Marmalade',stall:3,holes:{wood:1}};
  const code=makeCode(s,'autumn'),r=readCode(code.replace(/(.{4})/g,'$1 '));
  if(typeof r==='string')return out.concat(r);
  const t=r.save,same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
  for(const k of['coins','day','rank','intro','hat','hats'])if(!same(t[k],s[k]))out.push('save code loses '+k);
  if(Object.keys(t.journal).length!==SP.length||t.journal.butter.best!=='S'||t.garden[0].id!=='ghost'||t.q.fish!=='Marmalade'||t.q.wishes!==19||t.q.tips.join()!=='moon,harpoon'||t.q.jars.join()!=='poppy,daisy,ghost'||!t.q.walled||!t.q.holes.wood||r.season!=='autumn')out.push('save code loses progress');
  for(let i=0;i<code.length;i++){const wrong=code.slice(0,i)+CODE.ABC[(CODE.ABC.indexOf(code[i])+1)%CODE.ABC.length]+code.slice(i+1);if(typeof readCode(wrong)!=='string'){out.push('save code accepts a wrong letter');break}}
  /* a version 1 code someone has on paper: 9 flowers, 234 coins, the hat stall open */
  const old=readCode('nkfe xj3c hja7 dwrf p2n4 efkq 3vrh v2v35');
  if(typeof old==='string'||old.save.coins!==234||Object.keys(old.save.journal).length!==9||!old.save.q.stall||old.season!=='summer')out.push('version 1 save codes no longer load');
  return out})()`;

const SCREENS = [
  ['title', ''],
  ['menu', `localStorage.setItem('fp64save',JSON.stringify(Object.assign(fresh(),{erika:1,intro:true})));titleA()`],
  ['play', `begin(false);${SAVE};hint('Magnús and Erika want to see you!',999)`],
  ['banner', `banner('Golden Tooth!','Hardest Bargainer in the Whole World')`],
  ['journal-flowers', `$('banner')?.remove();hint('',0);openJournal()`],
  ['journal-satchel', `jTab='sa';renderJournal()`],
  ['journal-club', `jTab='cl';renderJournal()`],
  ['journal-map', `jTab='ma';renderJournal()`],
  ['journal-settings', `jTab='se';renderJournal()`],
  ['ng-finds', `S.ng=1;S.notes={turtle:1,cat:1,'shell-g':1};S.q.shells={g:2};jTab='fi';findPage=null;renderJournal()`],
  ['ng-chapter', `findPage='shell';renderJournal()`],
  ['ng-flowers', `findPage=null;jTab='fl';renderJournal()`],
  ['ng-back', `S.ng=0;delete S.q.shells;jTab='se';renderJournal()`],
  ['save-code', `showCode()`],
  ['enter-code', `closeCode();enterCode()`],
  ['are-you-sure', `askSure('Change to autumn?','The whole island changes, and so do its flowers. Your journal is kept.','Stay in summer','Change',()=>{})`],
  ['specimen-card', `closeCode();sureEnd(false);closeJournal();jTab='fl';takeSample(mkFlower(SPI.rainbow,pl.x,pl.z,{bloom:1}))`],
  ['sell', `closeCard();hint('',0);sellFlow()`],
  ['haggle', `document.querySelector('#sgrid .jc').click()`],
  ['hat-shop', `H=null;hagRes=null;endTalk();S.seen.shop=1;hatShop();advance()`],
  ['kids-menu', `endTalk();S.seen.disc=1;S.satchel=[];kidsTalk();advance()`],
  ['tunnel', `endTalk();burrow(TUN[0]);advance()`],
  ['plant', `endTalk();mode='play';S.satchel=SP.slice(0,8).map(s=>({id:s.id,g:'S',cm:33}));plantAt(0);advance()`],
  ['sitting', `endTalk();mode='play';area='top';sitDown(SEATS[1])`],
  ['intro-talk', `sit.t=9;standUp();endTalk();talkCam=true;mode='play';snapCam();say([['Erika','Some flowers are super duper rare! They hide in funny places. And some only come out in rain, or fog, or at night!']]);talkCam=true;advance();snapCam()`],
  ['cave', `endTalk();area='cave';pl.x=CAVE.x;pl.z=CAVE.z;snapCam();banner('Crystal Cave','Deep under the island')`],
  ['science-fair', `$('banner')?.remove();area='top';endTalk();scienceFair({id:'thrift',g:'S',cm:30})`, 'dlg'],
  ['maypole', `timers.length=0;heroCut=false;inCut=false;camOv=null;fair.visible=false;OWL.visible=false;owlMode='';endTalk();cine(false);S.q.crownDone=1;maypoleDance(true)`, 'dlg'],
  ['credits', `timers.length=0;dancers=[];dancing=false;heroCut=false;inCut=false;endTalk();$('fade').classList.remove('on');rollCredits()`, 'credits'],
];

// Each season's mini-game panels, opened the way a player would reach them.
const AWAY = `closeMg();endTalk();mode='play';area='top'`;
const GAMES = {
  spring: [
    ['egg-paint', `${AWAY};paintEgg()`],
    ['egg-wrap', `MG.a()`],
    ['egg-golf', `MG.a()`],
  ],
  autumn: [
    ['apple-bob', `${AWAY};SPOTS.find(s=>s.label==='Bob').act()`],
    ['pumpkin', `${AWAY};SPOTS.find(s=>s.label==='Carve').act()`],
    ['crumble', `${AWAY};q4().berries=3;q4().picked=2;q4().crumble=0;SPOTS.find(s=>s.label==='Oven').act()`],
  ],
};
const screensFor = season => {
  const at = SCREENS.findIndex(([name]) => name === 'cave'), games = GAMES[season] || [];
  return [...SCREENS.slice(0, at), ...games, ['after-games', AWAY], ...SCREENS.slice(at)];
};

(async () => {
  fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  let failed = 0;
  // ONLY=iphone,small-sideways limits the run while working on a fix.
  const phones = Object.entries(PHONES).filter(([name]) => !process.env.ONLY || process.env.ONLY.split(',').includes(name));
  for (const season of (process.env.SEASON || 'spring,summer,autumn,winter').split(',')) for (const [phone, [width, height, insets = [0, 0, 0, 0], profile]] of phones) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, ...profile });
    await context.route('**/three.min.js', r => r.fulfill({ path: three, contentType: 'application/javascript' }));
    await context.route('http://game/', r => r.fulfill({ body: html.replace(/env\(safe-area-inset-(top|right|bottom|left)\)/g, (_, side) => insets[['top', 'right', 'bottom', 'left'].indexOf(side)] + 'px'), contentType: 'text/html' }));
    const page = await context.newPage(), errors = [];
    page.setDefaultTimeout(180000); // software drawing is slow, more so with other tests running
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(s => localStorage.setItem('fp64season', s), season);
    await page.goto('http://game/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => window.__t); // the island is built after the loading screen has painted
    // Software drawing is so slow that the game would crawl, and a screen be looked at before it had finished changing.
    // So the game runs without drawing, and draws only when a picture is about to be taken.
    await page.evaluate(() => { __t('window.__shoot=0;{const draw=render;render=()=>{if(__shoot>0){draw();__shoot--}}}'); });
    for (const p of await page.evaluate(c => __t(c), CODES)) { console.log(`FAIL ${season} ${phone}: ${p}`); failed++; }
    // FROM=sell skips the screens between starting to play and that one.
    const list = screensFor(season), names = list.map(s => s[0]), from = process.env.FROM;
    for (const [name, setup, until] of from ? [...list.slice(0, names.indexOf('play') + 1), ...list.slice(names.indexOf(from))] : list) {
      await page.evaluate(c => { __t(c); }, setup);
      // Cutscenes fade in on game time, so wait for what they show rather than for the clock.
      if (until) await page.waitForSelector(`#${until}`, { state: 'visible', timeout: 60000 }).catch(() => errors.push(`${name} never appeared`));
      await page.waitForTimeout(until ? 4000 : 1500);
      const found = [...await page.evaluate(problems, insets), ...errors.splice(0)];
      await page.evaluate(() => { __shoot = 1; });
      await page.waitForFunction(() => __shoot === 0);
      const png = await page.screenshot({ path: path.join(shots, `${season}-${phone}-${name}.png`) });
      // A page left open would hide every screen after it.
      if (name !== 'sell' && await page.evaluate(() => !document.getElementById('sell').hidden)) found.push('the selling page is still open');
      // A fade or a surprise cutscene leaves nothing on screen to collide, so it must fail here.
      if (await darkShare(page, png) > .9) found.push('the picture is black');
      for (const p of found) console.log(`FAIL ${season} ${phone} ${name}: ${p}`);
      failed += found.length;
    }
    console.log(`checked ${season} ${phone}`);
    await context.close();
  }
  await browser.close();
  console.log(failed ? `${failed} problem(s)` : 'All screens passed');
  process.exitCode = failed ? 1 : 0;
})();
