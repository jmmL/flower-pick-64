// Controller check: `npm run test:pad`. Plays the game with a pretend Xbox pad (the browser's gamepad list is replaced).
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..'), shots = path.join(__dirname, 'shots');
const html = fs.readFileSync(process.env.PAGE || path.join(root, 'index.html'), 'utf8').replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
const three = require.resolve('three/build/three.min.js');
const A = 0, B = 1, Y = 3, LB = 4, RB = 5, MENU = 9, UP = 12, DOWN = 13, LEFT = 14, RIGHT = 15;

(async () => {
  fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' }); // a television
  await context.addInitScript(() => {
    window.__pad = { b: new Set(), axes: [0, 0, 0, 0] };
    navigator.getGamepads = () => [{ connected: true, axes: window.__pad.axes, buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: window.__pad.b.has(i) })) }];
  });
  await context.route('https://game.test/**', r => r.fulfill({ body: html, contentType: 'text/html' }));
  // registered last so it wins over the page route above, which also matches this address
  await context.route('**/three.min.js', r => r.fulfill({ path: three, contentType: 'application/javascript' }));
  const page = await context.newPage(), errors = [];
  page.setDefaultTimeout(120000);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('https://game.test/');
  await page.waitForSelector('#loading', { state: 'detached' });
  const t = c => page.evaluate(c => __t(c), c);
  let failed = 0;
  const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++; };
  const until = c => page.waitForFunction(c => __t(c), c, { timeout: 30000 }).then(() => true, () => false);
  const frames = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
  const down = async i => { await page.evaluate(i => __pad.b.add(i), i); await frames(); };
  const up = async i => { await page.evaluate(i => __pad.b.delete(i), i); await frames(); };
  const press = async i => { await down(i); await up(i); };
  const stick = async (x, y) => { await page.evaluate(([x, y]) => { __pad.axes[0] = x; __pad.axes[1] = y; }, [x, y]); await frames(); };
  const shot = async name => { await t('render=window.__render'); await frames(); await page.screenshot({ path: path.join(shots, `pad-${name}.png`) }); await t('render=()=>{}'); };
  await t('window.__render=render;render=()=>{}'); // drawing is slow without a graphics card

  await press(A);
  check(await until("!$('tmenu').hidden"), 'A on the title screen opens the menu');
  await press(DOWN);
  check(await t('tSel===1'), 'the d-pad moves down the menu');
  await press(UP);
  await press(A);
  check(await until("mode!=='title'"), 'A chooses Start');
  await t("timers.length=0;endTalk();cine(false);mode='play';area='top';S.intro=1;pl.x=4;pl.z=4;snapCam()");

  const from = await t('({x:pl.x,z:pl.z})');
  await stick(0, 1);
  check(await until(`Math.hypot(pl.x-(${from.x}),pl.z-(${from.z}))>1`), 'the left stick walks Gus');
  await stick(0, 0);
  check(await until('Math.hypot(pl.vx,pl.vz)<.1'), 'letting go stops him');
  await down(B);
  check(await until('!pl.gr'), 'B jumps');
  check(await t('keys.x===1'), 'B counts as held, for the Propeller Cap');
  await up(B);
  check(await t('!keys.x'), 'and is let go');
  await until('pl.gr');

  await press(MENU);
  check(await until("mode==='journal'"), 'Menu opens the journal');
  await press(RB);
  check(await t("jTab==='sa'"), 'RB turns to the next tab');
  await press(LB);
  await press(RIGHT); await press(RIGHT);
  check(await t("!!document.querySelector('#jour .padsel')"), 'the d-pad highlights things in the journal');
  await shot('journal');
  await press(B);
  check(await until("mode==='play'"), 'B closes it');
  await press(Y);
  check(await until("mode==='journal'"), 'Y opens it too');
  await t("jTab='se';renderJournal()");
  await press(DOWN);
  for (let i = 0; i < 8 && !(await t("padEl&&padEl.textContent.startsWith('Season')")); i++) await press(i < 4 ? RIGHT : DOWN);
  check(await t("padEl&&padEl.textContent.startsWith('Season')"), 'the settings buttons can be reached');
  await press(A);
  check(await until("!!sure"), 'A presses the highlighted button');
  await page.waitForTimeout(500);
  await press(LEFT);
  check(await t('sureSel===true'), 'the d-pad changes the answer to a question');
  await press(B);
  check(await until("!sure&&season==='summer'"), 'B backs out of it');
  await press(B);

  await t("window.__pick=null;ask('','Which?',['One','Two','Three']).then(i=>{__pick=i;endTalk()});0");
  await until('optOn');
  await page.waitForTimeout(500);
  await press(DOWN);
  await press(A);
  check(await until('__pick===1'), 'a choice in a conversation is picked with the d-pad and A');

  await t("window.__egg=undefined;paintEgg().then(e=>__egg=e);0");
  await until("mode==='mg'");
  await t("window.__taps=[];const f=MG.tap;MG.tap=(x,y)=>{__taps.push([x,y]);f(x,y)}");
  await stick(1, 0); await page.waitForTimeout(300); await stick(0, 0);
  check(await t("!padDot.hidden&&padCur.x>300"), 'the left stick moves a pointer over a card game');
  await press(A);
  check(await t('__taps.length===1'), 'A taps where the pointer is');
  await shot('egg');
  await press(DOWN);
  for (let i = 0; i < 8 && !(await t("padEl&&padEl.id==='mgA'")); i++) await press(i < 4 ? DOWN : RIGHT);
  check(await t("padDot.hidden&&padEl&&padEl.id==='mgA'"), 'the d-pad reaches the buttons under it');
  await press(A);
  check(await until("$('mgt').textContent==='Wrap it up'"), 'and A presses them');
  await press(A);
  check(await until("mode==='play'&&!!__egg"), 'A takes the main button when nothing is highlighted');

  check(!errors.length, `no script errors ${errors.join('; ')}`);
  await browser.close();
  console.log(failed ? `${failed} problem(s)` : 'Controller check passed');
  process.exitCode = failed ? 1 : 0;
})();
