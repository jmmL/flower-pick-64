// Phone-GPU check: `npm run test:gpu`. Arm Mali phones (the Pixel 8a among them) read a texture at half
// precision unless the shader asks for more. Desktop GPUs ignore that, so nothing else here can show it.
// Each scene is drawn twice, frame for frame the same: once as it is, and once with every such read rounded
// the way the phone rounds it. A picture that changes is a picture that looks wrong on the phone.
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..'), shots = path.join(__dirname, 'shots');
const html = fs.readFileSync(process.env.PAGE || path.join(root, 'index.html'), 'utf8').replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
const three = require.resolve('three/build/three.min.js');

// Pixel 8a, upright and sideways, with Chrome's bars showing.
const PHONES = { 'pixel-8a': [412, 765], 'pixel-8a-sideways': [846, 340] };
const at = (season, day, wx, time, x, z) => `applySeason('${season}');S.day=${day};S.wx='${wx}';setupWeather();tday=${time};pl.x=${x};pl.z=${z};updHud();snapCam()`;
const SCENES = {
  'full-moon-garden': at('summer', 4, 'fullmoon', .8, -21, -4),
  'summer-day-hill': at('summer', 5, 'clear', .3, 14, 8),
  'winter-dusk': at('winter', 5, 'clear', .62, -21, -4),
};
// How far apart two pixels must be to count (0-255), and how much of the picture may differ.
const APART = 24, ALLOWED = .002;

// Runs in the page before the game. Frames are stepped by hand so both runs draw the same moment.
function harness(weak) {
  let seed = 7, clock = 0, queue = [];
  Math.random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  performance.now = () => clock;
  Date.now = () => 1.8e12 + clock;
  window.requestAnimationFrame = f => queue.push(f);
  window.__step = n => { while (n--) { clock += 50; const q = queue; queue = []; q.forEach(f => f(clock)); } };
  window.__gpu = { rounded: 0, errors: [] };
  if (!weak) return;
  const gl = WebGL2RenderingContext.prototype, source = gl.shaderSource, compile = gl.compileShader;
  // What a half float keeps: ten bits after the first.
  const round = 'vec4 weakRead(vec4 v){vec4 e=exp2(floor(log2(max(abs(v),vec4(6e-5))))-10.);return floor(v/e+.5)*e;}';
  gl.shaderSource = function (shader, src) {
    if (!/precision\s+highp\s+sampler2D/.test(src)) {
      const names = [...src.matchAll(/uniform\s+(?:(?:lowp|mediump)\s+)?sampler2D\s+([^;[]+);/g)].flatMap(m => m[1].split(',').map(n => n.trim()));
      let hits = 0;
      for (const n of names) src = src.replace(new RegExp(`\\btexture(?:2D)?\\(\\s*${n}\\s*,((?:[^()]|\\((?:[^()]|\\([^()]*\\))*\\))*)\\)`, 'g'), (_, uv) => (hits++, `weakRead(texture(${n},${uv}))`));
      if (hits) { src = src.replace(/precision highp int;/, m => `${m}\n${round}`); window.__gpu.rounded += hits; }
    }
    return source.call(this, shader, src);
  };
  gl.compileShader = function (shader) {
    compile.call(this, shader);
    if (!this.getShaderParameter(shader, this.COMPILE_STATUS)) window.__gpu.errors.push(this.getShaderInfoLog(shader));
  };
}

(async () => {
  fs.mkdirSync(shots, { recursive: true });
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const draw = async (width, height, setup, weak) => {
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    await context.route('**/three.min.js', r => r.fulfill({ path: three, contentType: 'application/javascript' }));
    await context.route('http://game/', r => r.fulfill({ body: html, contentType: 'text/html' }));
    const page = await context.newPage(), errors = [];
    page.setDefaultTimeout(300000);
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(harness, weak);
    await page.goto('http://game/');
    await page.waitForFunction(() => window.__t, null, { polling: 200 });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(c => {
      __t('window.__draw=render;render=()=>{}');
      __t(`begin(false);timers.length=0;endTalk();cine(false);mode='play';area='top';${c}`);
      __step(40);
      __t(`hint('',0);$('banner')?.remove();$('loading')?.remove();render=window.__draw;snapCam()`);
      __step(1);
    }, setup);
    const picture = await page.screenshot({ scale: 'css' }), gpu = await page.evaluate(() => __gpu);
    await context.close();
    return { picture, errors: errors.concat(gpu.errors), rounded: gpu.rounded };
  };
  const compare = await (await browser.newContext()).newPage();
  const differs = (a, b) => compare.evaluate(async ([a, b, apart]) => {
    const pixels = async src => {
      const i = new Image(); i.src = 'data:image/png;base64,' + src; await i.decode();
      const g = Object.assign(document.createElement('canvas'), { width: i.width, height: i.height }).getContext('2d');
      g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data;
    };
    const [p, q] = [await pixels(a), await pixels(b)];
    let n = 0;
    for (let i = 0; i < p.length; i += 4) if (Math.max(Math.abs(p[i] - q[i]), Math.abs(p[i + 1] - q[i + 1]), Math.abs(p[i + 2] - q[i + 2])) > apart) n++;
    return n / (p.length / 4);
  }, [a.toString('base64'), b.toString('base64'), APART]);

  let failed = 0;
  const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++; };
  const only = process.env.ONLY?.split(',');
  for (const [phone, [w, h]] of Object.entries(PHONES)) for (const [scene, setup] of Object.entries(SCENES)) {
    if (only && !only.includes(phone)) continue;
    const full = await draw(w, h, setup, false), weak = await draw(w, h, setup, true);
    fs.writeFileSync(path.join(shots, `gpu-${phone}-${scene}.png`), full.picture);
    fs.writeFileSync(path.join(shots, `gpu-${phone}-${scene}-weak.png`), weak.picture);
    const errors = [...full.errors, ...weak.errors];
    check(!errors.length, `${phone} ${scene}: no script or shader errors ${errors.join('; ')}`);
    check(weak.rounded > 0, `${phone} ${scene}: the rounding reached the shaders`);
    const share = await differs(full.picture, weak.picture);
    check(share <= ALLOWED, `${phone} ${scene}: looks the same at phone precision (${(share * 100).toFixed(2)}% of pixels differ)`);
  }
  await browser.close();
  console.log(failed ? `${failed} problem(s)` : 'Phone GPU check passed');
  process.exitCode = failed ? 1 : 0;
})();
