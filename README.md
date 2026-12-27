# Flower Pick 64

A cosy 3D flower-hunting game for phones and computers, styled after early-2000s home consoles.

**Play it: https://jmml.github.io/flower-pick-64/**

You are Gus the gopher, a naturalist and famously good haggler, looking for 45 rare flowers and seaweeds across a meadow island.

## Controls

- **Phone:** drag anywhere to walk that way (further is faster), or tap a spot to go there; **A** and **B** buttons to act and jump.
- **Computer:** arrow keys or WASD to move, or drag or click with the mouse; **Space** or **Z** to act, **X** or **Shift** to jump, **Enter** for the journal.
- **Game controller (Xbox and others):** left stick or d-pad to walk, **A** to act, **B** to jump, **Menu** or **Y** for the journal. On menus, move with the stick and choose with **A**; **LB**/**RB** turn journal pages.
- **Old Kindle Fire and similar:** the game gives itself a lighter picture (no cast shadows, glow or ink lines, fewer pixels). The 2019 Fire HD 10 keeps the whole look, with fewer pixels and plain-edged shadows. Add `?lite` to the address to try it on any device, or `?lite=0` to turn it off.
- Progress saves in your browser, on the device you play on.

## Building

The game is a single page, `index.html`, built from the files in `src/`:

```sh
./build.sh
```

Edit `src/`, run the build, and commit both. It loads Three.js r128 from `three.min.js` beside it (slightly changed; see the top of the file) and Google fonts from the web.

## Visual tests

The game is designed for phones first. `npm test` opens it at iPhone, small and Android (Pixel and Galaxy) phone sizes, upright, sideways and with iPhone notch margins, in summer and winter, fails if text or controls collide or fall off the screen, and saves screenshots to `tests/shots/` to look over:

```sh
npm install
npx playwright install chromium
npm test
```

`npm run test:phones` plays the game with taps as an iPhone (including turning it over, putting it away and coming back), checks how much each busy place asks an old or new iPhone to draw, and tries the bad cases: no WebGL 2, graphics memory taken away, storage full, fonts or the 3D library not arriving. Run it in Safari's engine with `npx playwright install webkit` then `BROWSER=webkit npm run test:phones`.

Add `?speed` to the game's address to see frames a second on a real phone, with a one-minute tour of the busiest places. Nothing is saved while it is on. With an iPhone plugged into a Mac, `npm run test:iphone` runs that tour by itself (setup is at the top of tests/iphone.js).

`npm test` also plays the game in Chrome as a Pixel 7 with real touches, and checks sound, dark mode and Add to Home screen. For just the Android phones and that check, run `npm run test:android`. Samsung Internet, Firefox for Android and real hardware are not covered.

`npm run test:gpu` covers Arm Mali phones such as the Pixel 8a. It draws every season, day and night, the weathers, the cave and the reef twice, once as usual and once with texture reads rounded to half precision, as those phones do them, and fails if the picture changes. It does not run on the real chip, so driver bugs and speed still need the phone.
