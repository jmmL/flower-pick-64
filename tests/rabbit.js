// The grumpy rabbit, played by tapping: he gives back what he does not like, eats what he does, and is named
// after enough of it. Then his name through a reload and a save code. `node tests/rabbit.js [picture folder]`
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), shots = process.argv[2];
const { STORIES, darkShare } = require('./shot.js');
const SIZES = { small: [320, 568], phone: [390, 664], sideways: [667, 320] };

(async () => {
  const { chromium } = require('playwright');
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  let failed = 0; const check = (ok, what) => { console.log(ok ? 'ok  ' : 'FAIL', what); if (!ok) failed++; };
  try {
    for (const [name, [width, height]] of Object.entries(SIZES)) {
      if (process.env.ONLY && !process.env.ONLY.split(',').includes(name)) continue;
      const context = await browser.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, deviceScaleFactor: shots ? 2 : 1 });
      await context.route('**/three.min.js', r => r.fulfill({ path: path.join(root, 'three.min.js'), contentType: 'application/javascript' }));
      await context.route('http://game/', r => r.fulfill({ body: html, contentType: 'text/html' }));
      const page = await context.newPage(), errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('console', m => { if (/dialogue recovered/.test(m.text())) errors.push(m.text()); });
      await page.addInitScript(() => localStorage.setItem('fp64season', 'summer'));
      const t = c => page.evaluate(c => { const v = __t(c); return v && v.then ? null : v; }, c);
      const until = c => page.waitForFunction(c => __t(c), c, { timeout: 60000 });
      const boot = async () => { await page.goto('http://game/'); await page.waitForFunction(() => window.__t, null, { timeout: 120000 }); await t('window.__draw=render;render=()=>{};0'); };
      const shot = async what => {
        if (!shots) return;
        await t('render=__draw;0'); await page.waitForTimeout(2500);
        const png = await page.screenshot(); check(await darkShare(page, png) < .9, `${name}: the ${what} picture is not black`);
        fs.writeFileSync(path.join(shots, `${name}-${what}.png`), png); await t('render=()=>{};0');
      };
      // Tap through the words until a choice, or the end of the talk.
      const read = async () => { const said = []; for (let i = 0; i < 60; i++) {
        const s = await t(`({on:optOn,play:mode==='play',busy:mode==='busy',text:dCur?dCur.t:''})`);
        if (s.text && said[said.length - 1] !== s.text) said.push(s.text);
        if (s.on || s.play) return said.join(' | ');
        if (!s.busy) await page.locator('#dlg').tap({ force: true }).catch(() => {});
        await page.waitForTimeout(250); }
        throw new Error('a talk never ended: ' + said.join(' | ')); };
      const choices = () => page.$$eval('#dopts > *', l => l.map(e => e.textContent));
      const choose = async text => { await page.waitForTimeout(500); const b = page.locator('#dopts > *').filter({ hasText: text }).first(); await b.scrollIntoViewIfNeeded(); await b.tap(); await page.waitForTimeout(150); };
      let asked = 0;
      const hello = async () => { await t(`endTalk();pl.x=lop.x+1;pl.z=lop.z;lopSpot.act();0`); return read(); };
      const offer = async flower => { await hello(); await choose('Offer him a flower'); await read(); await choose(await t(`SPI['${flower}'].name`)); if (await page.locator('#sure').isVisible()) { asked++; await t('lop.dash=false;lop.t=0;0'); const was = await t('[lop.x,lop.z]'); await page.waitForTimeout(asked > 1 ? 500 : 2500); if (asked === 1) check(await t(`Math.hypot(lop.x-(${was[0]}),lop.z-(${was[1]}))<.3`), `${name}: he waits while you make up your mind`); await page.locator('#sureYes').tap(); await page.waitForTimeout(150); } return read(); };
      const give = ids => t(`S.satchel=${JSON.stringify(ids)}.map(id=>({id,g:'B',cm:7}));0`);

      await boot();
      await t(`begin(false);Object.assign(S.q,${JSON.stringify(STORIES)});S.intro=true;S.wish='${name === 'small' ? 'corn' : 'butter'}';endTalk();mode='play';area='top';lop.x=-6;lop.z=6;pl.x=-5;pl.z=6;pl.y=groundAt(-5,6,0);snapCam();0`);
      await give([]); await hello();
      check(!(await choices()).some(c => /Offer/.test(c)), `${name}: an empty satchel offers nothing`);
      await choose('Leave him be');

      await give(['daisy', 'fox', 'thrift', ...Array(8).fill('corn')]);
      for (const no of ['daisy', 'fox', 'thrift']) await offer(no);
      check(await t(`S.satchel.length===11&&!S.q.lopf`), `${name}: flowers he does not like come back and do not count`);
      for (let i = 1; i < 8; i++) await offer('corn');
      check(await t(`S.q.lopf===7&&S.satchel.length===4&&!S.q.lopn&&mode==='play'`), `${name}: seven he likes are eaten, and he is not yours yet`);
      /* once for the thrift, which is rare, and each time for a flower Erika is wishing for */
      check(asked === (name === 'small' ? 8 : 1), `${name}: you are asked first only about flowers you might want: ${asked}`);
      await offer('corn'); const names = await choices();
      check(names.join() === 'Meatball,Toastie,Bun', `${name}: the eighth asks for a name: ${names}`);
      const fits = await page.$$eval('#dopts > *', l => l.every(e => { const r = e.getBoundingClientRect(); return r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth && e.scrollWidth <= e.clientWidth + 1; }));
      check(fits, `${name}: every name is on the screen`);
      const seen = await t(`updCam(9);cam.updateMatrixWorld();(()=>{const v=new T.Vector3(lop.x,groundAt(lop.x,lop.z,0)+.5,lop.z).project(cam);return{x:(v.x+1)/2*innerWidth,y:(1-v.y)/2*innerHeight}})()`), dlg = await page.locator('#dlg').boundingBox();
      check(seen.x > 0 && seen.y > 0 && seen.x < width && seen.y < height && (seen.y < dlg.y || seen.x > dlg.x + dlg.width), `${name}: he can be seen beside the words`);
      await shot('names');

      // Shut the game before choosing: the question must come again.
      await page.reload(); await page.waitForFunction(() => window.__t); await t('window.__draw=render;render=()=>{};begin(false);0');
      await t(`endTalk();mode='play';area='top';lop.x=-6;lop.z=6;pl.x=-5;pl.z=6;pl.y=groundAt(-5,6,0);snapCam();0`);
      await hello(); check((await choices()).length === 3, `${name}: closing the game before naming him loses nothing`);
      const pick = { small: 'Meatball', phone: 'Toastie', sideways: 'Bun' }[name];
      await choose(pick); await page.waitForTimeout(600); await shot('named'); await read();
      check(await t(`S.q.lopn==='${pick}'&&S.q.lop===1&&mode==='play'`), `${name}: he is called ${pick} and comes along`);
      await t(`pl.x=2;pl.z=9;pl.y=groundAt(2,9,0);snapCam();0`);
      await until(`Math.hypot(lop.x-pl.x,lop.z-pl.z)<5`); check(true, `${name}: he follows`); await shot('following');

      check(/^\w+ glares/.test(await hello()) && (await t('dCur.t')).startsWith(pick), `${name}: he is spoken of by name`);
      await shot('hello'); await choose('Stay here'); await read();
      check(await t(`S.q.lopn==='${pick}'&&!S.q.lop`), `${name}: told to stay, he keeps his name`);
      await give(['corn']); await offer('corn');
      check(await t(`!S.satchel.length&&S.q.lopf===8&&mode==='play'`), `${name}: he still eats once he is yours`);

      check(await t(`LOPNAMES.every(n=>[0,1].every(k=>{const s=JSON.parse(JSON.stringify(S));s.q.lopn=n;if(k)s.q.lop=1;const r=readCode(makeCode(s,'summer'));return r.save&&r.save.q.lopn===n&&r.save.q.lopf===8&&!!r.save.q.lop===!!k}))`), `${name}: every name survives a save code`);
      check(await t(`(()=>{const s=JSON.parse(JSON.stringify(S));delete s.q.lopn;s.q.lopf=5;const r=readCode(makeCode(s,'summer'));return r.save.q.lopf===5&&!r.save.q.lopn})()`), `${name}: so does being half way there`);
      check(await t(`HAMNAMES.every(n=>{const s=JSON.parse(JSON.stringify(S));s.q.ham={n,d:3,s:3,c:0};const r=readCode(makeCode(s,'summer'));return r.save.q.ham.n===n})`), `${name}: hamsters keep their names, old ones too`);
      // A code written by the game before the rabbit could be named (version 19): a hamster called Peanut, the rabbit along.
      const old = await t(`(()=>{const r=readCode('L5XQ7D7LG3DRnCF3W7LFaf');return typeof r==='string'?r:JSON.stringify([r.save.q.ham.n,r.save.q.lop,r.save.q.lopn||0,r.save.coins])})()`);
      check(old === '["Peanut",1,0,321]', `${name}: a version 19 code still loads: ${old}`);

      await t(`applySeason('winter');0`); await give([]); const cold = await hello();
      check(cold.startsWith(pick) || /^He has tucked/.test(cold) || /sits with his back/.test(cold), `${name}: in winter he sulks: ${cold}`);
      check(!errors.length, `${name}: no errors ${errors.join('; ')}`);
      await context.close();
    }
  } finally { await browser.close(); }
  console.log(failed ? `${failed} failed` : 'all passed'); process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
