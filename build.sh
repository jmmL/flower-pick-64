#!/bin/sh
cd "$(dirname "$0")"
{ cat src/head.html
  printf '%s\n' '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script>(async()=>{/* let the loading screen paint before the island is built */await new Promise(r=>setTimeout(r,60));'
  for f in core clay weld butterfly layout sky world outfits actors flora species audio rabbit beaver turtle game1 game2 game3 seasons events stream oak rockery squirrel motion autumn garden jars places reef duck leaves footprints polish paintings hats answers well style headlamp story visitors look ground title ux savecode recall sit wardrobe pad speed boot; do cat src/$f.js; printf '\n'; done
  printf '%s\n' '})();</script></body></html>'
} > index.html
