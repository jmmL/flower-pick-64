/* ===== the look: "tidy the toy box", cel shaded =====
   Every choice of colour, lettering, button, line, camera, shading and light lives in STYLE, so it is easy to adjust.
   look.js arranges them. This file loads early because the shading has to be in place before headlamp.js
   adds to the same shaders.

   Building a model? Use L() or Ph() and it is cel shaded and outlined with no extra work. A mesh that
   writes no depth gets no line. An opaque material with opacity .5 gets the thin line that flowers have. */
const STYLE={
 font:{family:"'M PLUS Rounded 1c'",load:'M+PLUS+Rounded+1c:wght@700;800',size:18},
 colours:{paper:'#fff8e7',page:'#fbf1d9',card:'#fffdf6',ink:'#3a241a',accent:'#e8845f',heading:'#a4483a',small:'#8a5f26',
  binding:'#8a5b3a',aButton:'#5b8bd8',bButton:'#55a86c',gus:'#a86a36',hoot:'#8066b4'},
 winter:{accent:'#cf5148',heading:'#a83a3c'},
 journal:{hand:"'Caveat'",load:'Caveat:wght@600;700',tape:['rgba(242,194,92,.7)','rgba(134,168,90,.55)','rgba(232,132,95,.55)'],pressed:'saturate(.82) sepia(.12)'},
 counters:{seconds:3.5},/* coins and flowers appear only when they change */
 buttons:{a:74,b:56,ring:5,scale:.88,showJumpLabel:false},
 /* ink lines, widths in screen points: bold round shapes, finer along creases, and thin on flowers */
 outline:{on:true,colour:0x3a241a,width:1.9,thin:.9,strength:1,crease:.75},
 /* cel shading: how light the shaded side is (1 = no shading), and the edge between the two tones */
 cel:{shade:.5,edge:[.02,.07],hemi:.82,sun:.6,fill:.4,saturation:1.12,flowerLift:.12},
 talk:{portrait:{dist:8.6,side:.9,height:3.3,aim:.25},wide:{dist:6,side:.4,height:2.7,aim:.8}},
 grass:{height:.55,/* a little light of its own by day, so the blades are not black spikes */
  lift:{spring:0x2c4418,summer:0x385014,autumn:0x342608,winter:0},},
 /* the ground (ground.js): base, darker patch, lighter patch, dark clump, light clump. Winter keeps its snow */
 ground:{spring:['#8ccc55','#7fc04b','#9bd660','#69aa40','#b2e474'],summer:['#84c23c','#76b535','#93cc43','#5f9e2b','#abdc58'],autumn:['#aaa86e','#a29c63','#b4b276','#8c8a54','#c6c48a']},
 /* colour wash over the whole picture: saturation, a lift towards white, and a tint */
 grade:{sat:1,lift:0,tint:[1,1,1]},
 /* sun shadows: how fast the edge softens with distance, and the softest it gets (share of the shadow map) */
 shadow:{grow:.1,widest:.003},
 light:{glare:.93,bloom:.12,nightBloom:.38,warm:.04,vignette:.2,nightDim:.8,sun:0xfff0d8,sky:0xf2f0ff,soften:.5,
  /* under cloud: how much sun becomes soft light, how much darker the shadows under things get, and extra light on snow */
  cloudSoften:.45,cloudContact:.7,snowLift:.08,snowSky:0xf0f4ff,snowBounce:0xb4bcd4}};

/* every Lambert and Phong surface is lit per pixel in two flat tones */
const celV=n=>n.toFixed(3);
for(const lib of[T.ShaderLib.lambert,T.ShaderLib.phong]){lib.vertexShader=T.ShaderLib.toon.vertexShader;
lib.fragmentShader=T.ShaderLib.toon.fragmentShader.replace('#include <gradientmap_pars_fragment>',
 `vec3 getGradientIrradiance(vec3 n,vec3 l){return vec3(smoothstep(${celV(STYLE.cel.edge[0])},${celV(STYLE.cel.edge[1])},dot(n,l))*${celV(1-STYLE.cel.shade)}+${celV(STYLE.cel.shade)});}`)}
