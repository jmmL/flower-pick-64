// Phone-first visual tests: `npm test`. Screenshots land in tests/shots/ to look over by eye;
// the checks below catch text and controls that collide or fall off the screen.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..'), shots = path.join(__dirname, 'shots');
const file = process.env.PAGE || path.join(root, 'index.html');
// The game runs inside a closure, so the test copy gets a hook to set up each screen.
const html = fs.readFileSync(file, 'utf8').replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
const three = require.resolve('three/build/three.min.js');

const PHONES = { small: [320, 568], android: [360, 640], iphone: [390, 664], 'iphone-sideways': [844, 390], 'small-sideways': [667, 343] };

const SAVE = `Object.assign(S,{coins:1234,rank:1,wish:'poppy',q:{crownAsk:1,fairAsk:1},
  journal:Object.fromEntries(SP.slice(0,9).map(s=>[s.id,{n:1,best:'S',cm:30,day:1}])),
  satchel:SP.slice(0,8).map(s=>({id:s.id,g:'S',cm:33,vis:1}))});clover=3;updHud()`;

// Runs in the page: returns a list of layout problems on the current screen.
function problems() {
  const out = [], seen = el => el && el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const box = s => { const el = document.querySelector(s); return seen(el) ? el.getBoundingClientRect() : null; };
  const hit = (a, b) => a && b && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const apart = (a, b) => { if (hit(box(a), box(b))) out.push(`${a} overlaps ${b}`); };
  const onScreen = s => { const r = box(s); if (r && (r.left < -1 || r.top < -1 || r.right > innerWidth + 1 || r.bottom > innerHeight + 1)) out.push(`${s} is off screen`); };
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
  return out;
}

const SCREENS = [
  ['title', ''],
  ['menu', `localStorage.setItem('fp64save',JSON.stringify(Object.assign(fresh(),{erika:1,intro:true})));titleA()`],
  ['play', `begin(false);${SAVE};hint('Magnús and Erika want to see you!',999)`],
  ['banner', `banner('Golden Tooth!','Hardest Bargainer in the Whole World')`],
  ['journal-flowers', `$('banner').remove();hint('',0);openJournal()`],
  ['journal-satchel', `jTab='sa';renderJournal()`],
  ['journal-club', `jTab='cl';renderJournal()`],
  ['specimen-card', `closeJournal();takeSample(mkFlower(SPI.rainbow,pl.x,pl.z,{bloom:1}))`],
  ['sell', `closeCard();hint('',0);sellFlow();advance()`],
  ['haggle', `pickOpt(0);advance()`],
  ['hat-shop', `H=null;hagRes=null;endTalk();S.seen.shop=1;hatShop();advance()`],
];

(async () => {
  fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  let failed = 0;
  for (const season of ['summer', 'winter']) for (const [phone, [width, height]] of Object.entries(PHONES)) {
    const context = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    await context.route('**/three.min.js', r => r.fulfill({ path: three, contentType: 'application/javascript' }));
    await context.route('http://game/', r => r.fulfill({ body: html, contentType: 'text/html' }));
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(s => localStorage.setItem('fp64season', s), season);
    await page.goto('http://game/');
    await page.evaluate(() => document.fonts.ready);
    for (const [name, setup] of SCREENS) {
      await page.evaluate(c => { __t(c); }, setup);
      await page.waitForTimeout(1500);
      const found = [...await page.evaluate(problems), ...errors.splice(0)];
      await page.screenshot({ path: path.join(shots, `${season}-${phone}-${name}.png`) });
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
