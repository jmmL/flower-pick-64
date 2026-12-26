// The secret garden on a real iPhone, from a copy of the game that need not be live yet. Set up as in iphone.js, then
// `node tests/iphone-garden.js`. It opens an empty page beside the live game, writes this folder's index.html into it
// (three.min.js and storage come from that address; automated Safari has its own empty journal), plays through the
// garden and saves tests/shots/iphone-garden-*.png. Look at every picture: a black or blank one is a failure.
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');

const site = process.env.PAGE || 'https://jmml.github.io/flower-pick-64/', port = 4724;
const [command, ...args] = (process.env.DRIVER || 'safaridriver -p').split(' ');
const capabilities = JSON.parse(process.env.CAPS || '{"browserName":"safari","platformName":"iOS"}');
const sleep = s => new Promise(r => setTimeout(r, s * 1000));
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8')
  .replace('<head>', '<head><script>window.__errors=[];addEventListener("error",e=>__errors.push(e.message));addEventListener("unhandledrejection",e=>__errors.push(String(e.reason)))</script>')
  .replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');

(async () => {
  const driver = spawn(command, args.at(-1) === '-p' ? [...args, String(port)] : [...args, `--port=${port}`], { stdio: 'inherit' });
  let session, failed = 0;
  const call = async (method, where, body) => {
    const r = await fetch(`http://localhost:${port}${where}`, { method, body: body && JSON.stringify(body) }), j = await r.json();
    if (!r.ok) throw new Error(j.value?.message || r.statusText);
    return j.value;
  };
  const run = (script, ...a) => call('POST', `/session/${session}/execute/sync`, { script, args: a });
  const t = c => run('return window.__t(arguments[0])', c);
  const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) failed++; };
  const shots = path.join(__dirname, 'shots');
  const shot = async name => fs.writeFileSync(path.join(shots, `iphone-garden-${name}.png`), await call('GET', `/session/${session}/screenshot`), 'base64');
  const fps = () => call('POST', `/session/${session}/execute/async`, { script: 'const done=arguments[0];let n=0;const a=performance.now();(function f(){if(performance.now()-a<3000){n++;requestAnimationFrame(f)}else done(Math.round(n/3))})()', args: [] });
  const at = async (x, z, wait = 2) => { await t(`pl.x=${x};pl.z=${z};pl.vx=pl.vz=0;snapCam();0`); await sleep(wait); };
  const quiet = () => t("timers.length=0;endTalk();cine(false);mode='play';area='top';$('hint').hidden=true;0");
  try {
    fs.mkdirSync(shots, { recursive: true });
    for (let i = 0; i < 50 && !(await call('GET', '/status').catch(() => 0)); i++) await sleep(.2);
    session = (await call('POST', '/session', { capabilities: { alwaysMatch: capabilities } })).sessionId;
    await call('POST', `/session/${session}/url`, { url: site + 'no-such-page' });
    await run('const h=arguments[0];setTimeout(()=>{document.open();document.write(h);document.close()},50)', html);
    for (let i = 0; i < 90 && !(await run('return !!window.__t && !document.getElementById("loading")').catch(() => 0)); i++) await sleep(1);
    for (const ng of [false, true]) {
      const who = ng ? 'ng-plus' : 'first';
      if (ng) await t("setSlot('plus')");
      await t("applySeason('summer');begin(true);S.intro=1;0"); await quiet(); await t('tday=.3;0');
      await at(-10.8, -27, 3);
      await shot(`${who}-1-weeds`);
      const weeds = await t("JSON.stringify(SPOTS.filter(s=>s.label==='Pull').map(s=>[s.x,s.z]))").then(JSON.parse);
      for (const [i, [x, z]] of weeds.entries()) { await at(x, z, .6); await t(`SPOTS.filter(s=>s.label==='Pull')[${i}].act();0`); }
      await sleep(4); await shot(`${who}-2-thank-you`);
      await quiet(); await at(-11.5, -28, 3);
      check(await t('S.q.vine.w===255&&S.q.vine.v===1'), `${who}: all eight weeds pulled, vines up`);
      await shot(`${who}-3-cleared`);
      console.log(`${who}: ${await fps()} frames a second in the cleared garden`);
      await t('S.day=4;tday=.3;0'); await at(1, 16.5, 3); await shot(`${who}-4-oak`);
      for (const s of ['autumn', 'winter', 'spring']) {
        await t(`q4().sue={ask:1,eye:1,fluff:7,thread:1,done:1};applySeason('${s}');0`); await quiet(); await at(-10.8, -27, 3);
        await shot(`${who}-5-${s}`);
      }
      await t('S.day=6;tday=.3;0'); await sleep(2);
      await t("SPOTS.find(s=>s.label==='Sue'&&s.on()).act();0"); await sleep(4); await shot(`${who}-6-wine`);
      check(await t('q4().wine===1'), `${who}: Sue pours a glass in spring`);
      await quiet(); await t("duckFeed({id:'wine'});0"); await at(await t('duck.x-2'), await t('duck.z'), 3); await shot(`${who}-7-duck`);
      check(await t('S.q.duck.wine===5'), `${who}: the duck has had the wine`);
      await quiet();
    }
    const errors = await run('return window.__errors');
    check(!errors.length, `no script errors ${errors.join('; ')}`);
  } catch (e) {
    console.error(e.message);
    failed++;
  } finally {
    if (session) await call('DELETE', `/session/${session}`).catch(() => {});
    driver.kill();
  }
  console.log(failed ? `${failed} problem(s)` : 'Garden check passed: now look at the pictures');
  process.exitCode = failed ? 1 : 0;
})();
