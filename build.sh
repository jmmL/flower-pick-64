#!/bin/sh
cd "$(dirname "$0")"
{ cat src/head.html
  printf '%s\n' '<script src="three.min.js"></script><script>(async()=>{/* let the loading screen paint before the island is built */await new Promise(r=>setTimeout(r,60));'
  for f in core clay weld butterfly layout hatmodels things sky world outfits actors flora species pick audio rabbit beaver turtle game1 game2 game3 seasons critters events egg stream oak rockery squirrel motion sue autumn garden jars places reef carnations shells tips lamb duck vineyard campervan leaves footprints polish paintings hats hatstand answers dinner well style headlamp story handheld visitors look ground title ux savecode recall sit family tower hockey wardrobe admire sell feastpic ngplus tutor cap pets habits birthday nights art bugs skywalk dollhouse finds perfect journal foil pad physics place batch speed boot; do cat src/$f.js; printf '\n'; done
  printf '%s\n' '})();</script></body></html>'
} > index.html
