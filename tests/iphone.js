// Runs the speed tour on a real iPhone plugged into a Mac, with no clicking: `node tests/iphone.js`.
// Needs, once: on the iPhone, Settings > Apps > Safari > Advanced > Web Inspector and Remote Automation on;
// on the Mac, `safaridriver --enable` (asks for the password). Keep the iPhone unlocked, with Low Power
// Mode off. The automated Safari window starts with an empty journal and leaves the real one alone.
// Uses only Node (18 or later): safaridriver comes with macOS. PAGE=url tries another address.
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');

const url = process.env.PAGE || 'https://jmml.github.io/flower-pick-64/', port = 4723;
const [command, ...args] = (process.env.DRIVER || 'safaridriver -p').split(' ');
const capabilities = JSON.parse(process.env.CAPS || '{"browserName":"safari","platformName":"iOS"}');
const sleep = s => new Promise(r => setTimeout(r, s * 1000));

(async () => {
  const driver = spawn(command, args.at(-1) === '-p' ? [...args, String(port)] : [...args, `--port=${port}`], { stdio: 'inherit' });
  let session;
  const call = async (method, where, body) => {
    const r = await fetch(`http://localhost:${port}${where}`, { method, body: body && JSON.stringify(body) }), j = await r.json();
    if (!r.ok) throw new Error(j.value?.message || r.statusText);
    return j.value;
  };
  const run = script => call('POST', `/session/${session}/execute/sync`, { script, args: [] });
  try {
    for (let i = 0; i < 50 && !(await call('GET', '/status').catch(() => 0)); i++) await sleep(.2);
    session = (await call('POST', '/session', { capabilities: { alwaysMatch: capabilities } })).sessionId;
    await call('POST', `/session/${session}/url`, { url: url + '?speed' });
    for (let i = 0; i < 90 && !(await run('return !!window.__speed && !document.getElementById("loading")')); i++) await sleep(1);
    await run('document.querySelector("#speed button").click()');
    for (let i = 0; i < 300 && !(await run('return window.__speed.done')); i++) await sleep(2);
    const result = await run('return window.__speed');
    console.log(`${result.device}, loaded in ${result.load}s (${result.parts})`);
    console.table(result.tour.map(({ name, fps, slow, worst, calls }) => ({ place: name, fps, 'slow ms': slow, 'worst ms': worst, draws: calls })));
    console.log(result.errors.length ? `errors: ${result.errors.join('; ')}` : 'no errors');
    const shots = path.join(__dirname, 'shots');
    fs.mkdirSync(shots, { recursive: true });
    fs.writeFileSync(path.join(shots, 'real-iphone.png'), await call('GET', `/session/${session}/screenshot`), 'base64');
    if (!result.done) throw new Error('the tour did not finish');
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  } finally {
    if (session) await call('DELETE', `/session/${session}`).catch(() => {});
    driver.kill();
  }
})();
