/* ===== journal pictures of things that are not flowers, hats or shells =====
   drawArt(canvas, id, have) draws the picture for id and returns true; where there is none yet it returns false
   and the caller draws its own. have=false gives the flat outline of something not yet found.
   ids: those in FINDS (ngplus.js); 'fish:'+a slug of the fish's name, e.g. 'fish:ornate-wrasse' (reef.js);
   'feather'. Flowers, carnations included, stay with drawIcon; hats with drawHat; shells with drawShell.
   ART holds id -> [make(), light]: make builds the model, turned as it should be seen. */
const ART={};
function drawArt(cv,id,have=true){const a=ART[id];if(!a)return false;drawModel(cv,'art:'+id,a[0],!have,a[1]);return true}
{const before=findIcon;findIcon=(c,f,have)=>{if(!drawArt(c,f[0],have))before(c,f,have)}}
