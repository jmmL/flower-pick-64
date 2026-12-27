/* ===== motion: how the bunnies carry themselves ===== */
/* Where a bunny is and how fast it goes is decided in updBuns; this is only its body. Each hop is a crouch, a
   push off the hind feet, a stretch through the air with the ears streaming back, and a landing on the forepaws.
   b.go is how big the hop is (0 for none) and b.ph says how far through it is, one hop to each half turn. */
perFrame.push(dt=>{buns.forEach((b,i)=>{const ease=(k,to,r)=>b[k]+=(to-b[k])*Math.min(1,dt*r);
/* a hop that has started is always finished, so stopping never drops a bunny out of the air */
if(b.go>0){b.u=((b.ph/Math.PI)%1+1)%1;b.amp=b.go}else if(b.u>0){b.u+=dt*3.5;if(b.u>=1)b.u=0}
const hop=b.go>0||b.u>0,amp=hop?b.amp:0,u=b.u,air=Math.sin(Math.PI*u)*amp,lag=Math.sin(Math.PI*Math.max(0,u-.18)/.82)*amp,down=hop?Math.max(0,1-3*Math.sin(Math.PI*u))*amp:0;
/* at rest: breathing, the odd flick of an ear, and now and then up on its haunches for a look */
const munch=b.st==='munch',idle=!hop&&!munch&&b.st!=='cut';b.still=idle?b.still+dt:0;
ease('sit',b.still>1&&(now+i*3.7)%7<2.4?1:0,7);const sit=b.sit,breathe=hop?0:Math.sin(now*3.2+i*2)*.02,nod=munch?.1+Math.sin(now*14+i)*.07:0;
/* sitting up turns about the haunches, not the middle, so they stay on the ground */
const rear=-.42*sit;b.b.rotation.x=rear+nod-.24*amp*Math.sin(2*Math.PI*u);
b.b.position.set(0,.4*air-.3*Math.sin(rear),-.3*(1-Math.cos(rear)));
b.b.scale.set(1+.07*down-.03*air,1-.15*down+.09*air+breathe,1+.1*air-.03*down);
if(!inView(b.g.position))return;
const flick=s=>s*Math.max(0,Math.sin(now*2.1+i*4+s*1.7)-.93)*6,back=-.85*lag+(munch?Math.sin(now*14)*.1:0)+.14*sit;
b.bend({earL:[back,0,hop?0:flick(1)],earR:[back,0,hop?0:-flick(-1)],hind:[.85*air-rear*.9,0,0],fore:[-.7*air+.25*sit,0,0]});
b.nose.scale.set(1.2,.85,.7).multiplyScalar(1+(hop?0:Math.max(0,Math.sin(now*11+i))*.35*(Math.sin(now*.8+i*2)>-.3?1:0)))})});
