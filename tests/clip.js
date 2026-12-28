// Do any models cut through each other? `npm run test:clip`
// Loads the real game, visits the seasons, places, events and cutscenes, and looks for points of one model
// that are inside another, and for models that reach down into the ground (the hill above all). It fails on anything that is not listed in tests/clip-known.json.
//   ONLY=winter,reef      just those scenes (by part of their name)
//   PICS=dir              also save a picture of every new finding
//   PICS_ALL=1            ...and of the listed ones
//   GROUND=1              only the ground, which is quicker
//   UPDATE=1              write what is found now into the list (keeps the notes already there)
// Nothing here is part of the game, so it costs a phone nothing.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const { STORIES } = require('./shot.js');
const known = path.join(__dirname, 'clip-known.json');
const DEEP = .08;   // how far one model may sink into another before it counts, in game units (Gus is about 1.5 tall)
const SUNK = .15;  // how far below the ground before it counts: stones and stems are bedded in a little on purpose
const BRUSH = .25; // ...and how far if one of the two is an animal wandering about

// Which source file and line made each thing: the build just joins the files, so line numbers map straight back.
const parts = fs.readFileSync(path.join(root, 'build.sh'), 'utf8').match(/for f in ([\w\s-]+?); do/)[1].trim().split(/\s+/);
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const lines = []; {
  let at = html.slice(0, html.indexOf(fs.readFileSync(path.join(root, 'src/core.js'), 'utf8').slice(0, 200))).split('\n').length;
  for (const f of parts) { const n = fs.readFileSync(path.join(root, `src/${f}.js`), 'utf8').split('\n').length; lines.push([at, f]); at += n; }
}
html = html.replace('})();</script></body>', 'window.__t=c=>eval(c);})();</script></body>');
// three.js, told to remember where every object was added from.
// Its ids come from their own chance, or one more shape anywhere would move every flower on the island.
const three = 'window.__ids=(()=>{let s=99;return()=>(s=s*16807%2147483647)/2147483647})();' + fs.readFileSync(path.join(root, 'three.min.js'), 'utf8').replace(/Math\.random\(\)/g, '__ids()') +
  '\n;{const add=THREE.Object3D.prototype.add;THREE.Object3D.prototype.add=function(...a){if(a.length===1&&a[0]&&!a[0]._at){Error.stackTraceLimit=8;a[0]._at=new Error().stack}return add.apply(this,a)}}';

// Seeded chance and a hand-cranked clock, so that two runs see the same island.
function steady() {
  let s = 1234567; Math.random = () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let now = 0, queue = [];
  performance.now = () => now;
  window.requestAnimationFrame = f => queue.push(f);
  window.__step = n => { for (let i = 0; i < n; i++) { now += 50; const q = queue; queue = []; for (const f of q) f(now); } };
}

/* ---------- runs in the page: find what is inside what ---------- */
function inPage(DEEP, SUNK, lines, groundOnly) {
  const t = window.__t, T = window.THREE, v = new T.Vector3();
  const scene = t('scene');
  const fileAt = stack => {
    for (const m of (stack || '').matchAll(/at (?:async )?([\w$.]+ )?\(?http:\/\/game\/[^:]*:(\d+):(\d+)/g)) {
      const line = +m[2]; let f = null; for (const [start, name] of lines) if (line >= start) f = name;
      // (the little helpers that add a shape for someone else are passed over)
      if (f && !['core', 'weld', 'clay'].includes(f) && !/^prop /.test(m[1] || '')) return `${f}.js`;
    }
    return 'world.js';
  };
  // Names for the things that walk about, and for flowers, which come up in different places.
  const names = new Map(), loose = new Set();
  const name = (o, n, wanders) => { if (o) { names.set(o, n); if (wanders) loose.add(n); } };
  t(`(()=>{const n=(e)=>{try{return eval(e)}catch(_){return null}};return{GUS:n('GUS'),MAG:n('MAG'),ERI:n('ERI'),flowers:n('flowers'),buns:n('buns'),birds:n('birds'),SQUIRRELS:n('SQUIRRELS'),flies:n('flies'),OWL:n('OWL'),rabbit:n('rabbit'),GUESTS:n('GUESTS')}})()`);
  const who = t(`({GUS:typeof GUS!=='undefined'&&GUS.g,MAG:MAG.g,ERI:ERI.g})`);
  try { name(t('OWL'), 'Professor Hoot'); name(t('duckG'), 'the duck', true); } catch (e) {}
  name(who.GUS, 'Gus', true); name(who.MAG, 'Magnús', true); name(who.ERI, 'Erika', true);
  t('flowers').forEach(f => name(f.g, 'a flower', true));
  for (const list of ['typeof buns!=="undefined"?buns:[]', 'typeof birds!=="undefined"?birds:[]', 'SQUIRRELS', 'flies', 'typeof GUESTS!=="undefined"?GUESTS:[]'])
    try { t(list).forEach(a => name(a.g, `${list.match(/buns|birds|SQUIRRELS|flies|GUESTS/)[0].toLowerCase()} (moves)`, true)); } catch (e) {}

  try { t('pigeonry.birds').forEach(a => name(a.g, 'a pigeon (moves)', true)); } catch (e) {}
  try { name(t('catG'), 'the cat', true); } catch (e) {}

  const solid = m => m.isMesh && !m.isInstancedMesh && !m.userData.ao && !m.userData.litter &&
    [].concat(m.material).every(a => a.visible && !a.transparent && a.depthWrite && a.colorWrite);
  const boxOf = o => new T.Box3().setFromObject(o);
  const things = [];
  const trisOf = (meshes) => {
    const out = [];
    for (const m of meshes) {
      const P = m.geometry.attributes.position, I = m.geometry.index, n = I ? I.count : P.count;
      const flip = m.matrixWorld.determinant() < 0, pts = new Float64Array(P.count * 3);
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); pts[i * 3] = v.x; pts[i * 3 + 1] = v.y; pts[i * 3 + 2] = v.z; }
      for (let i = 0; i + 2 < n; i += 3) {
        const a = I ? I.getX(i) : i, b = I ? I.getX(i + 1) : i + 1, c = I ? I.getX(i + 2) : i + 2;
        for (const k of flip ? [a, c, b] : [a, b, c]) out.push(pts[k * 3], pts[k * 3 + 1], pts[k * 3 + 2]);
      }
    }
    return out;
  };
  const bounds = tris => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < tris.length; i++) { const k = i % 3; if (tris[i] < lo[k]) lo[k] = tris[i]; if (tris[i] > hi[k]) hi[k] = tris[i]; } return { lo, hi }; };
  // A thing is known by name, or else by the file that made it and its size, which stays put when lines move.
  // Groups that only hold a lot of separate things. Anything else built as one group is one model, whose parts
  // are allowed to run into one another (leaves into leaves, a handle into a basket).
  const boxes = new Set([scene, ...['reefG', 'decor', 'autG', 'sprG', 'caveGrp'].map(n => { try { return t(n); } catch (e) { return null; } })]);
  const trees = new Set(); try { t('TREES').forEach(a => trees.add(a.g)); } catch (e) {}
  // A group holding things known by name (a flock, the squirrels) is never one model, however close they stand.
  for (const o of names.keys()) for (let p = o.parent; p; p = p.parent) if (!names.has(p)) boxes.add(p);
  let model = null;
  const push = (tris, known, file) => {
    if (!tris.length) return;
    const { lo, hi } = bounds(tris);
    if (hi[1] - lo[1] < .09) return; // flat on the ground: rugs, paths, lily pads
    if (Math.hypot(hi[0] - lo[0], hi[2] - lo[2]) > 14) return; // ground, cliffs, water
    const size = [0, 1, 2].map(k => +(hi[k] - lo[k]).toFixed(1)).join('x');
    things.push({ tris, lo, hi, model, label: known || `${file} ${size}` });
  };
  // A big merged mesh (rocks across the island) is cut back into the pieces that are near one another.
  const pieces = (tris, file) => {
    const key = new Map(), par = [];
    const find = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
    const id = i => { const k = `${Math.round(tris[i] * 500)},${Math.round(tris[i + 1] * 500)},${Math.round(tris[i + 2] * 500)}`; let n = key.get(k); if (n === undefined) { n = par.length; par.push(n); key.set(k, n); } return n; };
    const first = [];
    for (let i = 0; i < tris.length; i += 9) { const a = id(i), b = id(i + 3), c = id(i + 6); par[find(b)] = find(a); par[find(c)] = find(a); first.push(a); }
    const groups = new Map();
    first.forEach((a, n) => { const r = find(a); (groups.get(r) || groups.set(r, []).get(r)).push(...tris.slice(n * 9, n * 9 + 9)); });
    for (const g of groups.values()) { const b = bounds(g); if (b.hi[1] - b.lo[1] > .25) push(g, null, file); }
  };
  const walk = o => {
    if (!o.visible || o === t('skyGrp')) return;
    if (boxes.has(o.parent)) model = boxes.has(o) ? null : o;
    if (o !== scene) {
      const b = boxOf(o); if (b.isEmpty()) return;
      const wide = Math.hypot(b.max.x - b.min.x, b.max.z - b.min.z) > 9;
      if (!wide && !(boxes.has(o) && !names.has(o))) {
        const meshes = []; (function get(m) { if (!m.visible) return; if (solid(m)) meshes.push(m); m.children.forEach(get); })(o);
        const tris = trisOf(meshes); if (!tris.length) return;
        const known = trees.has(o) ? 'a tree' : names.get(o);
        push(tris, known, fileAt(o._at));
        return;
      }
      if (o.isMesh && solid(o)) pieces(trisOf([o]), fileAt(o._at));
    }
    o.children.forEach(walk);
  };
  scene.updateMatrixWorld(true);
  walk(scene);

  // Points over a thing's surface.
  const STEP = .07;
  const sample = th => {
    if (th.pts) return th.pts;
    const tr = th.tris; let area = 0;
    for (let i = 0; i < tr.length; i += 9) { const ax = tr[i + 3] - tr[i], ay = tr[i + 4] - tr[i + 1], az = tr[i + 5] - tr[i + 2], bx = tr[i + 6] - tr[i], by = tr[i + 7] - tr[i + 1], bz = tr[i + 8] - tr[i + 2]; area += Math.hypot(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx) / 2; }
    const step = Math.max(STEP, Math.sqrt(area / 6000)), seen = new Set(), out = [];
    const add = (x, y, z) => { const k = `${Math.round(x / step * 1.6)},${Math.round(y / step * 1.6)},${Math.round(z / step * 1.6)}`; if (!seen.has(k)) { seen.add(k); out.push(x, y, z); } };
    for (let i = 0; i < tr.length; i += 9) {
      const l = Math.max(Math.hypot(tr[i + 3] - tr[i], tr[i + 4] - tr[i + 1], tr[i + 5] - tr[i + 2]), Math.hypot(tr[i + 6] - tr[i], tr[i + 7] - tr[i + 1], tr[i + 8] - tr[i + 2]), Math.hypot(tr[i + 6] - tr[i + 3], tr[i + 7] - tr[i + 4], tr[i + 8] - tr[i + 5]));
      const n = Math.max(1, Math.ceil(l / step));
      for (let a = 0; a <= n; a++) for (let b = 0; a + b <= n; b++) { const u = a / n, w = b / n; add(...[0, 1, 2].map(k => tr[i + k] * (1 - u - w) + tr[i + 3 + k] * u + tr[i + 6 + k] * w)); }
    }
    return th.pts = out;
  };
  // Triangles filed by the squares of ground they stand over.
  const CELL = .3;
  const grid = th => {
    if (th.grid) return th.grid;
    const g = new Map(), tr = th.tris;
    for (let i = 0; i < tr.length; i += 9) {
      const x0 = Math.floor(Math.min(tr[i], tr[i + 3], tr[i + 6]) / CELL), x1 = Math.floor(Math.max(tr[i], tr[i + 3], tr[i + 6]) / CELL);
      const z0 = Math.floor(Math.min(tr[i + 2], tr[i + 5], tr[i + 8]) / CELL), z1 = Math.floor(Math.max(tr[i + 2], tr[i + 5], tr[i + 8]) / CELL);
      for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { const k = x * 100000 + z; (g.get(k) || g.set(k, []).get(k)).push(i); }
    }
    return th.grid = g;
  };
  // Inside means a line straight up and a line straight down both leave through a surface they are within.
  const inside = (th, x, y, z) => {
    x += 1.3e-4; z += 2.1e-4;
    const list = grid(th).get(Math.floor(x / CELL) * 100000 + Math.floor(z / CELL)); if (!list) return false;
    const tr = th.tris; let up = 0, down = 0;
    for (const i of list) {
      const ax = tr[i] - x, az = tr[i + 2] - z, bx = tr[i + 3] - x, bz = tr[i + 5] - z, cx = tr[i + 6] - x, cz = tr[i + 8] - z;
      const u = bx * cz - bz * cx, v_ = cx * az - cz * ax, w = ax * bz - az * bx;
      if (!((u > 0 && v_ > 0 && w > 0) || (u < 0 && v_ < 0 && w < 0))) continue;
      const hy = (u * tr[i + 1] + v_ * tr[i + 4] + w * tr[i + 7]) / (u + v_ + w), side = u > 0 ? 1 : -1;
      if (hy > y) up += side; else down += side;
    }
    return up !== 0 && down !== 0;
  };
  const tri = new T.Triangle(), P = new T.Vector3(), Q = new T.Vector3();
  const depth = (th, x, y, z) => {
    const g = grid(th), tr = th.tris; let best = .36; P.set(x, y, z);
    for (let cx = Math.floor((x - .6) / CELL); cx <= Math.floor((x + .6) / CELL); cx++)
      for (let cz = Math.floor((z - .6) / CELL); cz <= Math.floor((z + .6) / CELL); cz++)
        for (const i of g.get(cx * 100000 + cz) || []) {
          tri.a.fromArray(tr, i); tri.b.fromArray(tr, i + 3); tri.c.fromArray(tr, i + 6);
          tri.closestPointToPoint(P, Q); const d = Q.distanceToSquared(P); if (d < best) best = d;
        }
    return Math.sqrt(best);
  };

  const found = [];
  // The ground is too big to be a thing above, so it has its own look: how far below it does each thing reach?
  const G = t('groundAt'), caveZ = t('CAVE.z');
  for (const A of things) {
    if (A.lo[2] > 500 || Math.abs(A.lo[2] - caveZ) < 60) continue; // the reef and the cave have their own floors
    const pts = sample(A); let deep = 0, count = 0, at = null;
    for (let n = 0; n < pts.length; n += 3) {
      const x = pts[n], y = pts[n + 1], z = pts[n + 2], g = G(x, z, -99);
      if (g < -.05) continue; // the beach and the sea, where things wade and float
      const d = g - y; if (d >= SUNK) count++; if (d > deep) { deep = d; at = [x, y, z]; }
    }
    if (count >= 4) found.push({ key: `${A.label} × the ground`, deep: +deep.toFixed(2), count, at: at.map(n => +n.toFixed(1)), loose: loose.has(A.label) });
  }
  things.sort((a, b) => a.lo[0] - b.lo[0]);
  for (let i = 0; i < (groundOnly ? 0 : things.length); i++) {
    const A = things[i];
    for (let j = i + 1; j < things.length && things[j].lo[0] < A.hi[0] - DEEP; j++) {
      const B = things[j];
      if (A.model && A.model === B.model || A.label === 'a tree' && B.label === 'a tree') continue;
      const lo = [0, 1, 2].map(k => Math.max(A.lo[k], B.lo[k])), hi = [0, 1, 2].map(k => Math.min(A.hi[k], B.hi[k]));
      if (lo.some((l, k) => hi[k] - l < DEEP)) continue;
      let deep = 0, count = 0, at = null;
      for (const [a, b] of [[A, B], [B, A]]) {
        const pts = sample(a);
        for (let n = 0; n < pts.length; n += 3) {
          const x = pts[n], y = pts[n + 1], z = pts[n + 2];
          if (x < lo[0] || x > hi[0] || y < Math.max(lo[1], .02) || y > hi[1] || z < lo[2] || z > hi[2] || !inside(b, x, y, z)) continue;
          const d = depth(b, x, y, z);
          if (d >= DEEP) count++;
          if (d > deep) { deep = d; at = [x, y, z]; }
        }
      }
      if (count < 4) continue;
      const pair = [A.label, B.label].sort();
      found.push({ key: pair.join(' × '), deep: +deep.toFixed(2), count, at: at.map(n => +n.toFixed(1)), loose: pair.some(n => loose.has(n)) });
    }
  }
  return found;
}

/* ---------- the places and moments to look at ---------- */
const still = `timers.length=0;endTalk();cine(false);mode='play';S.intro=true;area='top';camOv=null;`;
const gus = (x, z) => `Object.assign(pl,{x:${x},z:${z},y:groundAt(${x},${z},9),vx:0,vz:0});snapCam();`;
const at = (season, time = .3, x = 0, z = 4) => `${still}if(season!=='${season}')applySeason('${season}');S.wx='clear';setupWeather();tday=S.tday=${time};${gus(x, z)}`;
// A save with everything collected and planted, so that shelves, beds and rockeries are full.
const FULL = `Object.assign(S,{coins:999,day:9,rank:3,intro:true,hats:HAT_LIST.map(h=>h.id),hat:'wizard',
  journal:Object.fromEntries(SP.map(f=>[f.id,{n:3,best:'S',cm:f.cm,day:1}])),
  garden:Array.from({length:12},(_,i)=>({i,id:SP[i%SP.length].id,g:'S',cm:30,day:1}))});
  Object.assign(S.q,${JSON.stringify(STORIES)},{jars:SP.slice(0,12).map(s=>s.id),pumpkins:[0,1,2,3,4],crownAsk:1,fairAsk:1,dived:1});updHud();`;
const cut = call => `${still}void (${call})`;
const SCENES = [
  ['summer day', at('summer')], ['summer night', at('summer', .85)], ['spring day', at('spring')], ['autumn day', at('autumn')],
  ['autumn night', at('autumn', .85)], ['winter day', at('winter')], ['winter night', at('winter', .85)],
  ['cave', `${still}area='cave';Object.assign(pl,{x:CAVE.x,z:CAVE.z,y:0});snapCam()`],
  ['reef', `${at('summer')}area='reef';{const q=rAt(0,8);${gus('q.x', 'q.z')}}`],
  ['summer barbecue', `${at('summer', .85)}S.day=9;`, 'supper()'],
  ['summer choir', `${at('summer', .85)}`, 'concert()'],
  ['summer birthday', `${at('summer')}`, 'bdayPlay()'],
  ['autumn campervan feast', `${at('autumn')}q4().van={met:1,feast:S.day,stay:S.day};`, "SPOTS.find(s=>s.label==='Visit').act()"],
  ['summer goldfish', `${at('summer')}S.q.fish=0;`, 'fishMoment()'],
  ['summer black cat', `${at('summer', .85)}S.q.cat=0;`, 'catMoment()'],
  ['autumn apple bobbing', `${at('autumn')}`, "SPOTS.find(s=>s.label==='Bob').act()"],
  ['winter stargazing', `${at('winter', .85)}`, "SPOTS.find(s=>s.label==='Stars').act()"],
  ['spring torch walk', `${at('spring', .8)}`, 'walkStart()'],
  ['summer water race', `${at('summer')}S.day=9;WG&&bdEnd();bdBegin('race');`],
  ['summer water fight', `${at('summer')}S.day=9;WG&&bdEnd();bdBegin('fight');`],
  ['winter hockey', `${at('winter')}`, 'hockeyStart()'],
  ['summer hat stall', `${at('summer')}S.q.stall=0;`, 'stallMoment()'],
];

(async () => {
  const { chromium } = require('playwright');
  const only = process.env.ONLY && process.env.ONLY.split(','), pics = process.env.PICS;
  const listed = fs.existsSync(known) ? JSON.parse(fs.readFileSync(known, 'utf8')) : {};
  const browser = await chromium.launch({ executablePath: process.env.CHROME, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const all = new Map(), problems = [], pictured = new Map();
  // Three scenes at a time; their findings are put together in the list's order, so the answer does not depend on which finishes first.
  const run1 = async ([scene, setup, moment]) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 664 }, hasTouch: true });
    await context.route('**/three.min.js', r => r.fulfill({ body: three, contentType: 'application/javascript' }));
    await context.route('http://game/', r => r.fulfill({ body: html, contentType: 'text/html' }));
    const page = await context.newPage(); page.setDefaultTimeout(300000);
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.addInitScript(steady);
    await page.addInitScript(s => { if (/^(spring|summer|autumn|winter)$/.test(s)) localStorage.setItem('fp64season', s); }, scene.split(' ')[0]);
    await page.goto('http://game/');
    await page.waitForFunction(() => window.__t, null, { polling: 100 }); // (not by animation frame: those are cranked by hand)
    const run = c => page.evaluate(c => { __t(c); }, c);
    const step = n => page.evaluate(n => __step(n), n);
    const mine = new Map();
    const look = async () => {
      for (const f of await page.evaluate(`(${inPage})(${DEEP},${SUNK},${JSON.stringify(lines)},${!!process.env.GROUND})`)) {
        // The same two models in the same spot are one finding, however often they are seen.
        const id = `${f.key} @ ${f.at.map(n => Math.round(n / 1.5)).join(',')}`, old = mine.get(id);
        if (!old || f.deep > old.deep) { mine.set(id, f); if (old) f.pic = old.pic;
          if (pics && !pictured.has(f.key) && (process.env.PICS_ALL || !isListed(f))) { pictured.set(f.key, null); f.pic = await picture(page, pics, scene, f); pictured.set(f.key, f.pic); } }
      }
    };
    const isListed = f => listed[f.key] && f.deep <= listed[f.key].deep + .05;
    try {
      await run(`render=(()=>{const r=render;window.__draw=r;return()=>{}})();begin(false);${FULL}${setup}`);
      await step(60);
      if (!moment) { await run(setup); await step(40); await look(); await step(100); await look(); }
      else {
        await run(cut(moment));
        for (let i = 0; i < 60; i++) {
          await step(20);
          await look();
          // Read on: press through the talk, taking the first choice.
          const state = await page.evaluate(() => __t(`(()=>{if(dCur){if(optOn){const b=document.querySelector('#dopts button');b&&b.click()}else{advance();advance()}}return inCut||!!dCur||mode!=='play'})()`));
          if (!state && i > 2) break;
        }
      }
    } catch (e) { errors.push(e.message.split('\n')[0]); }
    if (errors.length) problems.push(`${scene}: ${[...new Set(errors)].join('; ')}`);
    console.log(`     ${scene}: ${mine.size} overlaps${errors.length ? ' (script errors)' : ''}`);
    await context.close();
    return { scene, mine };
  };
  const queue = SCENES.filter(([scene]) => !only || only.some(o => scene.includes(o))), results = [];
  let next = 0;
  await Promise.all(Array.from({ length: +(process.env.JOBS || 3) }, async () => { while (next < queue.length) { const i = next++; results[i] = await run1(queue[i]); } }));
  for (const { scene, mine } of results) {
    const perKey = new Map();
    for (const f of mine.values()) (perKey.get(f.key) || perKey.set(f.key, []).get(f.key)).push(f);
    for (const [key, list] of perKey) {
      const worst = list.reduce((a, b) => b.deep > a.deep ? b : a), old = all.get(key);
      if (!old) all.set(key, { ...worst, places: list.length, scenes: [scene] });
      else { old.scenes.push(scene); old.places = Math.max(old.places, list.length); if (worst.deep > old.deep) Object.assign(old, worst); }
    }
  }
  await browser.close();

  const worst = [...all.values()].sort((a, b) => b.deep * Math.log(1 + b.count) - a.deep * Math.log(1 + a.count));
  const bad = worst.filter(f => {
    const k = listed[f.key];
    // Things that wander land in different places each time the code changes, so only new pairs count for them.
    // A wandering animal brushing past something for a moment is not a fault, and where it wanders changes with any edit.
    if (!k && f.key.includes('(moves)') && f.deep <= BRUSH) return false;
    return !k || f.deep > k.deep + .05 || (!f.loose && f.places > k.places);
  });
  if (process.env.UPDATE) {
    const next = only || process.env.GROUND ? { ...listed } : {};
    for (const f of worst) next[f.key] = { deep: f.deep, places: f.places, note: listed[f.key]?.note || 'not looked at', at: f.at, scene: f.scenes[0] };
    fs.writeFileSync(known, '{\n' + Object.entries(next).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n') + '\n}\n');
  }
  for (const f of worst) f.pic = pictured.get(f.key) || undefined;
  if (pics) fs.writeFileSync(path.join(pics, 'findings.json'), JSON.stringify(worst, null, 1));
  for (const f of bad.slice(0, +(process.env.SHOW || 40))) console.log(`FAIL ${f.key}: ${f.deep} deep, ${f.places} place(s), at ${f.at} in ${f.scenes.join(', ')}${f.pic ? `  [${f.pic}]` : ''}`);
  problems.forEach(p => console.log(`FAIL ${p}`));
  console.log(bad.length || problems.length ? `${bad.length} new overlap(s), ${problems.length} broken scene(s)` : `Clipping check passed (${worst.length} listed overlaps)`);
  process.exitCode = !process.env.UPDATE && (bad.length || problems.length) ? 1 : 0;
})().catch(e => { console.error(e); process.exit(1); });

// A picture of one finding, from whichever side has the clearest view of it.
let shots = 0;
async function picture(page, dir, scene, f) {
  fs.mkdirSync(dir, { recursive: true });
  const data = await page.evaluate(([x, y, z]) => window.__t(`(()=>{const T=THREE,p=new T.Vector3(${x},${y},${z}),ray=new T.Raycaster(),keep=cam.position.clone(),q=cam.quaternion.clone();
    let best=null;for(let i=0;i<8;i++){const a=i*Math.PI/4,c=new T.Vector3(p.x+Math.sin(a)*4,p.y+2.6,p.z+Math.cos(a)*4),d=c.clone().sub(p),len=d.length();ray.set(p.clone().addScaledVector(d,.12),d.normalize());ray.far=len;ray.camera=cam;
      const hits=ray.intersectObjects(scene.children,true).filter(h=>h.object.isMesh&&h.object.visible&&!h.object.material.transparent).length;if(!best||hits<best.hits)best={c,hits}}
    cam.position.copy(best.c);cam.lookAt(p);cam.updateMatrixWorld();const fog=scene.fog.near;scene.fog.near=60;__draw();const url=$('c').toDataURL('image/jpeg',.85);scene.fog.near=fog;cam.position.copy(keep);cam.quaternion.copy(q);return url})()`), f.at);
  const file = `${String(++shots).padStart(3, '0')}-${scene.replace(/ /g, '-')}.jpg`;
  fs.writeFileSync(path.join(dir, file), Buffer.from(data.split(',')[1], 'base64'));
  return file;
}
