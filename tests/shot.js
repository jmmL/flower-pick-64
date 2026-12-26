// A picture of any spot on the island: `node tests/shot.js out.png winter -3.2,-4.4`
// The last argument is where Gus stands, as x,z beside the cottage. The game's own camera frames the shot.
// Exits with an error rather than saving a picture taken during a fade or a cutscene, or an all-dark one.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');

// Story moments a fresh save would otherwise play over the top of whatever you set up (they fade to black first).
const STORIES = { cat: 'Soot', stall: 1, fish: 'Marmalade', handheld: 1 };

// How much of a PNG is near-black, 0 to 1. The letterbox bars are under a tenth; a fade is all of it.
const darkShare = (page, png) => page.evaluate(async b64 => {
  const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'); g.drawImage(img, 0, 0, 64, 64);
  const d = g.getImageData(0, 0, 64, 64).data; let n = 0;
  for (let i = 0; i < d.length; i += 4) if (Math.max(d[i], d[i + 1], d[i + 2]) < 28) n++;
  return n / (d.length / 4);
}, png.toString('base64'));
module.exports = { STORIES, darkShare };

if (require.main === module) (async () => {
  const [out, season = 'summer', at = '0,4'] = process.argv.slice(2), [x, z] = at.split(',').map(Number);
  if (!out || !Number.isFinite(x) || !Number.isFinite(z)) throw new Error('usage: node tests/shot.js out.png [season] [x,z]');
  const { chromium } = require('playwright');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 664 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
    await context.route('**/three.min.js', r => r.fulfill({ path: path.join(root, 'three.min.js'), contentType: 'application/javascript' }));
    await context.route('http://game/', r => r.fulfill({ body: html, contentType: 'text/html' }));
    const page = await context.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(s => localStorage.setItem('fp64season', s), season);
    await page.goto('http://game/');
    await page.waitForFunction(() => window.__t, null, { timeout: 120000 });
    const run = c => page.evaluate(c => { __t(c); }, c);
    // Gus is put in place twice, because a greeting from the children can move him while the clock runs.
    const place = `endTalk();mode='play';area='top';camOv=null;talkCam=false;{const q=cot(${x},${z});pl.x=q.x;pl.z=q.z;pl.y=groundAt(q.x,q.z,0)}snapCam()`;
    // Software drawing is slow, so stop drawing while game time passes, then draw for the picture.
    await run(`window.__draw=render;render=()=>{};begin(false);Object.assign(S.q,${JSON.stringify(STORIES)});S.intro=true;${place}`);
    await page.waitForTimeout(3000);
    await run(`${place};render=__draw`);
    await page.waitForTimeout(3000);
    const busy = await page.evaluate(() => __t(`inCut||mode!=='play'||$('fade').classList.contains('on')`));
    const png = await page.screenshot(), dark = await darkShare(page, png);
    if (errors.length) throw new Error(errors.join('; '));
    if (busy || dark > .9) throw new Error(`no usable picture: ${busy ? 'a cutscene or fade is on screen' : `${Math.round(dark * 100)}% of it is dark`}`);
    fs.writeFileSync(out, png);
  } finally { await browser.close(); }
})().catch(e => { console.error(e.message); process.exit(1); });
