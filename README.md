# Flower Pick 64

A cosy 3D flower-hunting game for phones and computers, styled after early-2000s home consoles.

**Play it: https://jmml.github.io/flower-pick-64/**

You are Gus the gopher, a naturalist and famously good haggler, looking for 27 rare flowers across a meadow island.

## Controls

- **Phone:** touch to move; **A** and **B** buttons to act and jump.
- **Computer:** arrow keys or WASD to move, or hold the mouse; **Space** or **Z** to act, **X** or **Shift** to jump, **Enter** for the journal.
- Progress saves in your browser, on the device you play on.

## Building

The game is a single page, `index.html`, built from the files in `src/`:

```sh
./build.sh
```

Edit `src/`, run the build, and commit both. It loads Three.js r128 and a Google font from the web.
