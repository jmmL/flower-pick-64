/* ===== the shape of the island ===== */
/* The coast is a radius for every bearing (degrees from +x towards +z). The grass ends there, the sand
   reaches SAND further, and you can walk WALK beyond the grass. */
const COAST=[[0,43],[20,42],[38,52],[48,49],[62,40],[85,45],[105,50],[118,39],[135,46],[160,45],[185,39],[205,45],[230,43],[255,48],[275,45],[300,49],[320,42],[340,45],[360,43]];
const SAND=5,WALK=4.3;
function coastR(a){const d=((a*180/Math.PI)%360+360)%360;let i=1;while(COAST[i][0]<d)i++;const[a0,r0]=COAST[i-1],[a1,r1]=COAST[i];return r0+(r1-r0)*(.5-.5*Math.cos((d-a0)/(a1-a0)*Math.PI))}
/* how far out from the edge of the grass: negative inland */
const shoreD=(x,z)=>Math.hypot(x,z)-coastR(Math.atan2(z,x));
/* the spot `out` beyond the grass on a bearing in degrees */
const shoreAt=(deg,out)=>{const a=deg*Math.PI/180,r=coastR(a)+out;return{x:Math.cos(a)*r,z:Math.sin(a)*r}};
