// iPhone and hard-times check: `npm run test:phones`. Plays the game with taps as an iPhone, then as an old
// phone, then with things going wrong. `BROWSER=webkit npm run test:phones` runs it in Safari's engine
// (`npx playwright install webkit` first). Neither is a real phone: speed and sound still need one.
const fs = require('fs'), path = require('path');
const playwright = require('playwright');

const root = path.join(__dirname, '..'), shots = path.join(__dirname, 'shots');
const html = fs.readFileSync(process.env.PAGE || path.join(root, 'index.html'), 'utf8').replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
const three = path.join(__dirname, '..', 'three.min.js');
const engine = process.env.BROWSER || 'chromium', { devices } = playwright;

// The most each place may cost to draw: about a third over what it cost when this was last set
// (2026-12-27, once batch.js and place.js were in). Frame times in a test browser mean nothing, so this is what guards speed on old phones.
// If something is meant to cost more, check it with ?speed on a real phone, then raise the number.
const BUDGET = { // [draw calls, triangles]
  'Summer meadow': [820, 1200000], 'Spring stream, rain': [400, 700000], 'Autumn hill, dusk': [560, 1100000],
  'Winter, snowing': [340, 480000], 'Full moon': [360, 550000], 'Crystal cave': [120, 140000], 'Coral reef': [200, 360000],
  'Winter cottage, night': [810, 1070000],
};
// (Everything is sent to the graphics chip while loading, hidden things too, so that none of it stalls play.)
const MEMORY = { geometries: 2100, textures: 110 };

let failed = 0;
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++; };

(async () => {
  fs.mkdirSync(shots, { recursive: true });
  // CHROME=/path/to/chromium uses a browser that is already installed.
  const browser = await playwright[engine].launch(engine === 'chromium' ? { executablePath: process.env.CHROME, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } : {});

  // A fresh phone with the game open. `setup` runs before the game does.
  const open = async ({ device = 'iPhone 14', query = '', setup, arg, three: cdn = true, fonts = true, wait = true } = {}) => {
    const context = await browser.newContext({ ...devices[device], reducedMotion: 'reduce' });
    if (!fonts) await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await context.route('http://game/**', r => r.fulfill({ body: html, contentType: 'text/html' }));
    // Registered after the page, so it wins for the library that sits beside it.
    await context.route('**/three.min.js', r => cdn ? r.fulfill({ path: three, contentType: 'application/javascript' }) : r.abort());
    const page = await context.newPage(), errors = [];
    page.setDefaultTimeout(180000);
    page.on('pageerror', e => errors.push(e.message));
    if (setup) await page.addInitScript(setup, arg);
    await page.goto('http://game/' + query);
    if (wait) await page.waitForSelector('#loading', { state: 'detached' });
    const t = c => page.evaluate(c => __t(c), c);
    const until = c => page.waitForFunction(c => __t(c), c, { polling: 100 }).then(() => true, () => false);
    return { context, page, errors, t, until };
  };
  const start = async g => {
    await g.page.tap('#press');
    await g.page.tap('#tmenu button >> text=/^(Start|Continue)$/');
    await g.until("mode!=='title'");
    await g.t("timers.length=0;endTalk();cine(false);mode='play';S.intro=true;area='top';snapCam()");
  };
  const shot = (g, name) => g.page.screenshot({ path: path.join(shots, `${engine}-${name}.png`), scale: 'css' });
  // How many different colours the game just drew, read straight from the graphics chip. (A screenshot
  // of a slow software-drawn Safari is often black, so it cannot tell a lost picture from a late one.)
  const colours = g => g.t(`(()=>{render();const gl=R.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,px=new Uint8Array(4),seen=new Set();
    for(let i=1;i<12;i++)for(let j=1;j<12;j++){gl.readPixels(w*i/12|0,h*j/12|0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);seen.add(px[0]>>3<<10|px[1]>>3<<5|px[2]>>3)}return seen.size})()`);
  const done = async (g, what) => { check(!g.errors.length, `${what}: no script errors ${g.errors.join('; ')}`); await g.context.close(); };

  // 1. A first visit and a return, by touch alone.
  {
    const g = await open();
    await start(g);
    check(await g.t('mode') === 'play', 'iPhone: taps get from the title into the game');
    const from = await g.t('({x:pl.x,z:pl.z})');
    await g.page.touchscreen.tap(90, 450);
    check(await g.until(`Math.hypot(pl.x-(${from.x}),pl.z-(${from.z}))>1`), 'iPhone: tapping the ground walks Gus');
    await g.page.tap('#bB');
    check(await g.until('!pl.gr'), 'iPhone: B jumps');
    await g.page.tap('#bS');
    check(await g.until("mode==='journal'"), 'iPhone: START opens the journal');
    await g.page.tap('#jClose');
    check(await g.until("mode==='play'"), 'iPhone: Resume closes it');
    // Turning the phone over mid-game.
    const size = g.page.viewportSize();
    for (const [width, height, how] of [[size.height, size.width, 'sideways'], [size.width, size.height, 'upright again']]) {
      await g.page.setViewportSize({ width, height });
      check(await g.until(`SW===${width}&&SH===${height}&&Math.abs(PW/PH-${width / height})<.02`), `iPhone: the picture refits ${how}`);
      await shot(g, `iphone-${how.split(' ')[0]}`);
    }
    // Put away and brought back, as when a message arrives.
    await g.t('S.coins=4321');
    const hide = hidden => g.page.evaluate(h => { Object.defineProperty(document, 'hidden', { value: h, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); }, hidden);
    await hide(true);
    check((await g.page.evaluate(() => localStorage.getItem('fp64save') || '')).includes('4321'), 'iPhone: putting the game away saves it');
    await hide(false);
    await g.page.reload();
    await g.page.waitForSelector('#loading', { state: 'detached' });
    await start(g);
    check(await g.t('S.coins') === 4321, 'iPhone: Continue brings the progress back after a reload');
    await done(g, 'iPhone');
  }

  // 2. Old and small phones: how much each busy place asks the phone to draw.
  for (const device of ['iPhone SE', 'iPhone 14']) {
    const g = await open({ device });
    await start(g);
    await g.t('window.__draw=render;render=()=>{}');
    for (let i = 0, n = await g.t('TOUR.length'); i < n; i++) {
      const name = await g.t(`timers.length=0;endTalk();cine(false);mode='play';TOUR[${i}][1]();updHud();snapCam();TOUR[${i}][0]`);
      await g.page.waitForTimeout(1500);
      const cost = await g.t('snapCam();countDraws();__draw();countDraws()');
      const [calls, triangles] = BUDGET[name] || [];
      check(cost.calls <= calls && cost.triangles <= triangles, `${device} ${name}: ${cost.calls} draws (limit ${calls}), ${cost.triangles} triangles (limit ${triangles})`);
    }
    const memory = await g.t('({...R.info.memory,pixels:PW*PH})');
    for (const k of ['geometries', 'textures']) check(memory[k] <= MEMORY[k], `${device}: ${memory[k]} ${k} held after visiting everywhere (limit ${MEMORY[k]})`);
    check(memory.pixels <= 1.5e6, `${device}: draws ${memory.pixels} pixels, within the phone limit`);
    await done(g, device);
  }

  // 3. An old phone without WebGL 2 (iOS 14 and before): no glow, but it must still play.
  {
    const g = await open({ device: 'iPhone SE', setup: () => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (type, o) { return type === 'webgl2' ? null : get.call(this, type, o); }; delete window.WebGL2RenderingContext; } });
    await start(g);
    check(await g.t('!R.capabilities.isWebGL2&&!post') && await colours(g) > 20, 'no WebGL 2: the game still draws and plays');
    await shot(g, 'webgl1');
    await done(g, 'no WebGL 2');
  }

  // 3b. An old Kindle Fire (2015 and 2017 Fire 7): no WebGL 2, no full precision in fragment shaders, shapes
  // of at most 65535 points. It gets the lighter picture, and every shader and shape must still draw.
  {
    const g = await open({ device: 'iPhone SE', setup: () => {
      const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (type, o) { return type === 'webgl2' ? null : get.call(this, type, o); }; delete window.WebGL2RenderingContext;
      const P = WebGLRenderingContext.prototype, kinds = new WeakMap(), bad = window.__gpu = { shaders: 0, shapes: 0 };
      const format = P.getShaderPrecisionFormat; P.getShaderPrecisionFormat = function (s, p) { return s === this.FRAGMENT_SHADER && p === this.HIGH_FLOAT ? { rangeMin: 0, rangeMax: 0, precision: 0 } : format.call(this, s, p); };
      const extension = P.getExtension; P.getExtension = function (n) { return n === 'OES_element_index_uint' ? null : extension.call(this, n); };
      const make = P.createShader; P.createShader = function (t) { const s = make.call(this, t); kinds.set(s, t); return s; };
      const give = P.shaderSource; P.shaderSource = function (s, src) { if (kinds.get(s) === this.FRAGMENT_SHADER && src.split('\n').some(l => /\bhighp\b/.test(l) && !/^\s*#/.test(l))) bad.shaders++; give.call(this, s, src); };
      const elements = P.drawElements; P.drawElements = function (mode, count, type, at) { if (type === this.UNSIGNED_INT) bad.shapes++; else elements.call(this, mode, count, type, at); };
    } });
    await start(g);
    check(await g.t('LITE&&!post&&!R.shadowMap.enabled'), 'old Kindle Fire: gets the lighter picture');
    for (let i = 0; i < await g.t('TOUR.length'); i++) { await g.t(`timers.length=0;endTalk();cine(false);mode='play';TOUR[${i}][1]();updHud();snapCam()`); await g.page.waitForTimeout(1000); await g.t('render()'); }
    const bad = await g.page.evaluate(() => __gpu);
    check(!bad.shaders && !bad.shapes && await colours(g) > 20, `old Kindle Fire: nothing it cannot draw (${bad.shaders} shaders, ${bad.shapes} shapes)`);
    await g.t("timers.length=0;TOUR[0][1]();updHud();snapCam()");
    const cost = await g.t('countDraws();render();countDraws()');
    check(cost.calls <= 450, `old Kindle Fire summer meadow: ${cost.calls} draws (limit 450)`);
    await shot(g, 'old-kindle');
    await done(g, 'old Kindle Fire');
  }

  // 3d. The 2019 Fire 7: WebGL 2 on a small chip, so the lighter picture, whichever view Silk asks for.
  for (const [view, size, agent] of [['mobile, sideways', { width: 1024, height: 470 }, 'Mozilla/5.0 (Linux; Android 9; KFMUWI) AppleWebKit/537.36 (KHTML, like Gecko) Silk/108.4 like Chrome/108.0 Safari/537.36'],
    ['desktop, upright', { width: 600, height: 880 }, 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Silk/108.4 like Chrome/108.0 Safari/537.36']]) {
    const g = await open({ device: 'iPhone SE', arg: agent, setup: agent => {
      Object.defineProperty(navigator, 'userAgent', { get: () => agent });
      for (const P of [WebGLRenderingContext.prototype, WebGL2RenderingContext.prototype]) { const get = P.getParameter; P.getParameter = function (k) { return k === 0x9246 || k === this.RENDERER ? 'Mali-T720' : get.call(this, k); }; }
    } });
    await g.page.setViewportSize(size);
    await start(g);
    check(await g.t('LITE&&!post&&!R.shadowMap.enabled&&R.capabilities.isWebGL2') && await colours(g) > 20, `2019 Fire 7, ${view}: lighter picture, ${await g.t('PW*PH')} pixels`);
    await done(g, `2019 Fire 7, ${view}`);
  }

  // 3c. The 2019 Fire HD 10, asking for mobile or desktop sites: the whole look, at about a million pixels.
  for (const [view, agent, chip] of [['mobile', 'Mozilla/5.0 (Linux; Android 9; KFMAWI) AppleWebKit/537.36 (KHTML, like Gecko) Silk/108.4 like Chrome/108.0 Safari/537.36'],
    ['desktop', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Silk/108.4 like Chrome/108.0 Safari/537.36', 'Mali-G72']]) {
    const g = await open({ device: 'iPad (gen 7) landscape', arg: [agent, chip], setup: ([agent, chip]) => {
      Object.defineProperty(navigator, 'userAgent', { get: () => agent });
      if (chip) for (const P of [WebGLRenderingContext.prototype, WebGL2RenderingContext.prototype]) { const get = P.getParameter; P.getParameter = function (k) { return k === 0x9246 || k === this.RENDERER ? chip : get.call(this, k); }; }
    } });
    await start(g);
    check(await g.t('MID&&!LITE&&post&&R.shadowMap.enabled&&PW*PH<=1.05e6') && await colours(g) > 20, `Fire HD 10, ${view} view: whole look, ${await g.t('PW*PH')} pixels`);
    await shot(g, `fire-hd-10-${view}`);
    await done(g, `Fire HD 10, ${view} view`);
  }

  // 4. The phone takes the graphics memory back (iOS does this to tabs left in the background).
  {
    const g = await open();
    await start(g);
    // Software drawing can take seconds a frame, so wait for frames (20 a game second at most), not for the clock.
    const frames = async () => { const then = await g.t('now'); await g.until(`now>${then + .2}`); };
    await frames();
    const before = await colours(g);
    await g.t("window.__ctx=R.getContext().getExtension('WEBGL_lose_context');__ctx.loseContext()");
    await g.page.waitForTimeout(1000);
    await g.t('__ctx.restoreContext()');
    await frames();
    const after = await colours(g);
    check(before > 20 && after > before * .7, `graphics taken and given back: the picture returns (${after} colours, ${before} before)`);
    await done(g, 'graphics lost');
  }

  // 5. Things going wrong on the way in.
  {
    const g = await open({ setup: () => { Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }; } });
    await start(g);
    await g.t('save(true)');
    check(await g.t('mode') === 'play', 'storage refuses to save: the game still plays');
    await done(g, 'no storage');
  }
  {
    const g = await open({ fonts: false });
    await start(g);
    check(await g.t('mode') === 'play', 'fonts never arrive: the game still plays');
    await done(g, 'no fonts');
  }
  for (const [what, options, words] of [
    ['the 3D library never arrives', { three: false }, '3D engine failed to load'],
    ['the phone has no WebGL', { setup: () => { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (type, o) { return /webgl/.test(type) ? null : get.call(this, type, o); }; } }, 'WebGL is not available'],
  ]) {
    const g = await open({ ...options, wait: false });
    const said = await g.page.waitForSelector(`#press >> text=${words}`).then(() => true, () => false);
    check(said && !(await g.page.locator('#loading').count()), `${what}: says "${words}" instead of loading for ever`);
    await g.context.close();
  }

  // 6. The hidden speed readout: its tour finishes and leaves a real journal alone.
  {
    const g = await open({ query: '?speed', setup: () => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('fp64save', '{"coins":77}'); localStorage.setItem('fp64season', 'autumn'); sessionStorage.setItem('seeded', 1); } } });
    await g.page.tap('#speed button >> text=Run 1-minute tour');
    await g.page.waitForFunction(() => window.__speed.done, null, { timeout: 400000, polling: 1000 });
    const r = await g.page.evaluate(() => __speed);
    check(r.tour.length === await g.t('TOUR.length') && r.tour.every(p => p.fps >= 0 && p.calls > 0) && !r.errors.length, `speed readout: the tour measures every place ${r.errors.join('; ')}`);
    check(/^download [\d.]+ · build [\d.]+ · first draw [\d.]+ · fade in [\d.]+$/.test(r.parts), `speed readout: says where the loading time went (${r.parts})`);
    await shot(g, 'speed-results');
    check(await g.page.evaluate(() => localStorage.getItem('fp64save') === '{"coins":77}' && localStorage.getItem('fp64season') === 'autumn'), 'speed readout: the journal and season are untouched');
    await done(g, 'speed readout');
  }

  await browser.close();
  console.log(failed ? `${failed} problem(s)` : `Phone check passed (${engine})`);
  process.exitCode = failed ? 1 : 0;
})().catch(e => { console.error(e); process.exit(1); });
