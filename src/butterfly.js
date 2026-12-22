/* ===== butterflies ===== */
/* mkButterfly(kind, size) makes one that faces +z, with its wings lying flat so they show from the camera
   above. size is the length of one forewing. b.flutter(dt, t, resting) beats them: in the air, a run of
   quick beats and then a short glide with the wings held up; at rest, slowly opening and closing.
   A wing is one flat piece (fore and hind together) with its pattern painted on it, so each butterfly is
   three things to draw. Nothing here may call rnd(), which would rearrange the island. */
const mkButterfly=(()=>{
/* right-hand wings, seen from above: x out from the body, z forward, in forewing lengths.
   A start point, then curves: two control points and an end. */
const FORE=[[0,.12],[.18,.46,.55,.74,.95,.7],[1.08,.66,1.02,.42,.86,.22],[.76,.08,.62,-.02,.46,-.03],[.3,-.03,.1,-.02,0,0]],
 HIND=[[0,.02],[.3,.06,.74,.02,.76,-.26],[.78,-.52,.5,-.72,.28,-.66],[.1,-.6,.02,-.34,0,-.1]],
 TAIL=[[0,.02],[.3,.06,.74,.02,.76,-.26],[.78,-.46,.62,-.58,.46,-.62],[.5,-.82,.5,-.94,.38,-.96],[.3,-.96,.32,-.78,.28,-.66],[.1,-.6,.02,-.34,0,-.1]];
const trace=(p,P)=>{p.moveTo(...P[0]);for(let i=1;i<P.length;i++)p.bezierCurveTo(...P[i])};
const shape=P=>{const s=new T.Shape();trace(s,P);return new T.ShapeGeometry(s,8)};
const wingGeo=hind=>{const g=merge([shape(FORE),shape(hind)]),p=g.attributes.position,uv=[];
 for(let i=0;i<p.count;i++)uv.push(p.getX(i)/1.1,(p.getY(i)+1)/1.8);
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return g.rotateX(Math.PI/2)};
const round=wingGeo(HIND),tailed=wingGeo(TAIL);
/* the pattern is painted in the same units as the outline: a base colour, a margin inside each edge,
   a few veins and spots */
const coat=(k,hind)=>ctex(256,256,g=>{g.setTransform(256/1.1,0,0,-256/1.8,0,256*.8/1.8);
 g.fillStyle=k.base;g.fillRect(0,-1,1.1,1.8);
 for(const P of[hind,FORE]){g.save();g.beginPath();trace(g,P);g.clip();
  const r=g.createRadialGradient(0,0,.05,0,0,1.05);k.wash.forEach((c,i)=>r.addColorStop(i/(k.wash.length-1),c));g.fillStyle=r;g.fillRect(0,-1,1.1,1.8);
  g.strokeStyle=k.vein;g.lineWidth=.018;g.lineCap='round';
  for(const[x,z]of(P===FORE?[[.95,.68],[.95,.4],[.66,.06]]:[[.72,-.2],[.52,-.62],[.2,-.6]])){g.beginPath();g.moveTo(0,.02);g.quadraticCurveTo(x*.45,z*.62,x*.82,z*.86);g.stroke()}
  g.beginPath();trace(g,P);g.closePath();g.strokeStyle=k.edge;g.lineWidth=k.rim;g.stroke();g.restore()}
 if(k.tip){g.save();g.beginPath();trace(g,FORE);g.clip();g.fillStyle=k.tip;g.beginPath();g.arc(.98,.7,.26,0,7);g.fill();g.restore()}
 for(const[x,z,r,c]of k.spots){g.fillStyle=c;g.beginPath();g.arc(x,z,r,0,7);g.fill()}});
const two=(x,z,r,out,inner)=>[[x,z,r,out],[x,z,r*.5,inner]];
const KINDS={
 white:{base:'#efeadc',wash:['#cfdac8','#efeadc','#f4f0e4'],vein:'#cfcab8',edge:'#e6e0cc',rim:.07,tip:'#5a5650',spots:[[.6,.34,.075,'#4a4640'],[.46,-.3,.05,'#8a857a']]},
 brimstone:{base:'#efd25a',wash:['#c4b648','#efd25a','#f6e07c'],vein:'#d8b038',edge:'#b8862c',rim:.075,spots:[[.56,.3,.07,'#e8782c'],[.4,-.3,.07,'#e8782c']]},
 fritillary:{base:'#ee8a30',wash:['#8a4a24','#ee8a30','#f8a840'],vein:'#7a3a18',edge:'#4a2a1c',rim:.17,spots:[[.5,.44,.065,'#3a2016'],[.66,.28,.055,'#3a2016'],[.36,.2,.05,'#3a2016'],[.82,.56,.045,'#f8e0b0'],[.42,-.3,.06,'#3a2016'],[.3,-.48,.045,'#3a2016']]},
 blue:{base:'#6c92e8',wash:['#4a62b0','#6c92e8','#98bcf8'],vein:'#4a66b8',edge:'#2c3468',rim:.15,spots:[[.84,.62,.035,'#f4f4ff'],[.9,.42,.03,'#f4f4ff'],[.64,-.36,.04,'#f0a04c'],[.44,-.56,.04,'#f0a04c']]},
 opal:{base:'#8ae8e8',wash:['#3a7ad0','#48d0d8','#8ae8c8','#b888e8'],vein:'#5a88c8',edge:'#382c78',rim:.15,spots:[...two(.62,.34,.1,'#f8f0ff','#f098d0'),...two(.44,-.32,.1,'#f8f0ff','#48c8f0'),[.62,.62,.028,'#ffffff'],[.8,.64,.033,'#ffffff'],[.92,.56,.03,'#ffffff'],[.88,.34,.025,'#ffffff'],[.66,-.3,.03,'#ffffff'],[.56,-.48,.03,'#ffffff'],[.41,-.88,.045,'#e8a8f8']]}};
const made={},wingM=(name)=>made[name]||(made[name]=(()=>{const k=KINDS[name],map=coat(k,name==='opal'?TAIL:HIND);
 /* a little of its own light, so the underside of a raised wing is not muddy */
 return L(0xffffff,{map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:name==='opal'?.2:.08,side:T.DoubleSide,opacity:.5/* the thin ink line */})})());
/* the body: abdomen, furry middle, head, and two clubbed antennae */
const body=(()=>{const dark=0x3a2c30,fur=0x6a5048,P=[],ell=(x,y,z,a,b,c,col)=>P.push(tint(Sph(1,10,8).scale(a,b,c).translate(x,y,z),col));
 ell(0,0,-.25,.07,.065,.27,dark);ell(0,.015,.05,.1,.095,.15,fur);ell(0,.03,.23,.085,.08,.085,dark);
 for(const s of[-1,1]){const a=new T.Vector3(s*.04,.08,.27),b=new T.Vector3(s*.24,.2,.62),d=b.clone().sub(a),c=new T.CylinderGeometry(.015,.015,d.length(),4);
  c.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()))).translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);P.push(tint(c,dark));ell(b.x,b.y,b.z,.042,.042,.05,dark);ell(s*.065,.055,.265,.032,.032,.032,0x140c10)}
 return merge(P)})();
const bodyM=L(0xffffff,{vertexColors:true,opacity:.5});
return(kind,size)=>{const g=new T.Group(),inner=new T.Group();g.add(inner);g.scale.setScalar(size);
 const geo=kind==='opal'?tailed:round,w=[1,-1].map(s=>{const m=M(geo,wingM(kind));m.position.set(s*.05,.03,.03);m.scale.x=s;inner.add(m);return m});
 inner.add(M(body,bodyM));
 let ph=0,clock=0,rest=0;
 const set=(flap,sweep,pitch,lift)=>{w.forEach((m,i)=>{m.rotation.z=(i?-1:1)*flap;m.rotation.x=sweep});inner.rotation.x=pitch;inner.position.y=lift};
 const b={g,w,set,flutter(dt,t,resting){rest+=((resting?1:0)-rest)*Math.min(1,dt*6);clock+=dt;
  /* beats for most of a second and a quarter, then coasts */
  const c=clock%1.25,glide=clay.ss(.82,.95,c)*clay.ss(1.25,1.1,c);ph+=dt*(1-.85*glide)*2*Math.PI*4.2;
  const s=Math.sin(ph),air=lerp(.28+.95*s,.5,glide),open=Math.sin(t*1.9),still=.72+.68*Math.sign(open)*Math.pow(Math.abs(open),.6);
  set(lerp(air,still,rest),lerp(.2*Math.cos(ph)*(1-glide),0,rest),lerp(-.32-.14*s*(1-glide),-.12,rest),(1-rest)*(1-glide)*-.16*Math.sin(ph+.5))}};
 set(.5,0,-.3,0);return b}})();
