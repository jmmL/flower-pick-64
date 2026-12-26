// Android check: `npm run test:android`. Plays the game in Chrome as a Pixel 7 with real touches
// (not the test hook), and checks the things Android browsers do differently.
const fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');

const root = path.join(__dirname, '..'), shots = path.join(__dirname, 'shots');
const html = fs.readFileSync(process.env.PAGE || path.join(root, 'index.html'), 'utf8').replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
const three = path.join(__dirname, '..', 'three.min.js');
const TYPES = { '.webmanifest': 'application/manifest+json', '.png': 'image/png' };

(async () => {
  fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const context = await browser.newContext({ ...devices['Pixel 7'], reducedMotion: 'reduce' }); // Press Start otherwise pulses, and never counts as still enough to tap
  // https, so Chrome judges the page as it would the published one.
  await context.route('https://game.test/**', r => {
    const file = new URL(r.request().url()).pathname.slice(1);
    return file ? r.fulfill({ path: path.join(root, file), contentType: TYPES[path.extname(file)] }) : r.fulfill({ body: html, contentType: 'text/html' });
  });
  // registered last so it wins over the page route above, which also matches this address
  await context.route('**/three.min.js', r => r.fulfill({ path: three, contentType: 'application/javascript' }));
  const page = await context.newPage(), errors = [];
  page.setDefaultTimeout(120000);
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('https://game.test/');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('#loading', { state: 'detached' });
  const cdp = await context.newCDPSession(page), t = c => page.evaluate(c => __t(c), c);
  let failed = 0;
  const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++; };
  const until = c => page.waitForFunction(c => __t(c), c).then(() => true, () => false);
  const touch = (type, ...points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points });
  const centre = async (s, id) => { const b = await page.locator(s).boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, id }; };

  await page.tap('#press');
  check(await page.isVisible('#tmenu'), 'tapping Press Start opens the menu');
  check(await until("AC&&AC.state==='running'"), 'sound starts on the first tap');
  await page.tap('#tmenu button >> text=Start');
  check(await until("mode!=='title'"), 'tapping Start begins the game');
  await t("timers.length=0;endTalk();cine(false);mode='play';area='top';snapCam()");

  const finger = { x: 100, y: 420, id: 1 };
  const from = await t('({x:pl.x,z:pl.z})');
  await touch('touchStart', finger);
  check(await until(`Math.hypot(pl.x-(${from.x}),pl.z-(${from.z}))>1`), 'touch and hold walks Gus');
  const jump = await centre('#bB', 2);
  await touch('touchStart', finger, jump);
  check(await until('!pl.gr'), 'a second finger on B jumps while walking');
  await touch('touchMove', finger); // a point left out of the list has been lifted
  check(await t('holding'), 'lifting the B finger leaves Gus walking');
  // Long press: Android would offer to select text or open a menu.
  await page.waitForTimeout(1200);
  check(await page.evaluate(() => !String(getSelection())), 'a long press selects nothing');
  await touch('touchEnd');
  check(await until('!holding'), 'lifting the finger stops walking');

  // Dragging down walks Gus towards the camera, however low the finger started.
  const near = () => t('(()=>{const o=rv(0,1);return pl.x*o.x+pl.z*o.z})()');
  await t('pl.x=4;pl.z=4;tgt=null;snapCam()');
  const at = await near(), low = { x: 200, y: 700, id: 1 };
  await touch('touchStart', low);
  await touch('touchMove', { ...low, y: low.y + 60 });
  check(await until(`(()=>{const o=rv(0,1);return pl.x*o.x+pl.z*o.z})()>${at + 2}`), 'dragging down walks Gus towards you');
  await touch('touchEnd');
  check(await until('!holding&&!tgt&&Math.hypot(pl.vx,pl.vz)<.1'), 'lifting after a drag stops him');
  await page.touchscreen.tap(300, 400);
  check(await until('!!tgt&&!holding'), 'a tap sends Gus to the spot');
  check(await until('!tgt'), 'and he stops when he gets there');

  await page.tap('#bS');
  check(await until("mode==='journal'"), 'tapping START opens the journal');
  await page.tap('#jClose');
  check(await until("mode==='play'"), 'tapping Resume closes it');

  // Switching apps and back.
  const hide = hidden => page.evaluate(h => { Object.defineProperty(document, 'hidden', { value: h, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, hidden);
  await hide(true);
  check(await until("AC.state==='suspended'"), 'sound pauses when the browser is put away');
  await hide(false);
  check(await until("AC.state==='running'"), 'sound comes back on return');

  // Phones in dark mode: Chrome's "auto dark theme" must not repaint the game.
  // Compare the buttons alone: the 3D view behind them never holds still.
  await t('render=()=>{}');
  await page.addStyleTag({ content: '#c,#hand{visibility:hidden}' });
  const colours = () => page.evaluate(() => ['#bA', '#dayl', '#bS'].map(s => getComputedStyle(document.querySelector(s)).color).join());
  const box = () => page.locator('#hud .tr').screenshot();
  await page.waitForTimeout(1500);
  const light = [await colours(), await box()];
  await cdp.send('Emulation.setAutoDarkModeOverride', { enabled: true });
  await page.waitForTimeout(1500);
  const dark = [await colours(), await box()];
  fs.writeFileSync(path.join(shots, 'android-light.png'), light[1]);
  fs.writeFileSync(path.join(shots, 'android-auto-dark.png'), dark[1]);
  check(light[0] === dark[0] && light[1].equals(dark[1]), "Chrome's auto dark theme leaves the colours alone");

  // Add to Home screen.
  const app = await cdp.send('Page.getAppManifest');
  check(app.url.endsWith('manifest.webmanifest') && !app.errors.length, 'the home screen manifest loads');
  const { installabilityErrors } = await cdp.send('Page.getInstallabilityErrors');
  // Test browsers are private windows, which can never install; anything else is ours.
  const ours = installabilityErrors.map(e => e.errorId).filter(id => id !== 'in-incognito');
  check(!ours.length, `Chrome can install it ${ours.join(', ')}`);

  check(!errors.length, `no script errors ${errors.join('; ')}`);
  await browser.close();
  console.log(failed ? `${failed} problem(s)` : 'Android check passed');
  process.exitCode = failed ? 1 : 0;
})();
