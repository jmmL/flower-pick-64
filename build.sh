#!/bin/sh
cd "$(dirname "$0")"
{ cat src/head.html
  printf '%s\n' '<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script><script>(()=>{'
  for f in core clay weld layout sky world actors flora species audio rabbit beaver turtle game1 game2 game3 seasons events stream oak rockery squirrel motion autumn garden places reef leaves style headlamp story look ux boot; do cat src/$f.js; printf '\n'; done
  printf '%s\n' '})();</script></body></html>'
} > index.html
