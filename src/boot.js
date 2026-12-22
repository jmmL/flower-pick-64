/* ===== boot ===== */
const month=new Date().getMonth();
let s0=month>=2&&month<=4?'spring':month>=5&&month<=7?'summer':month>=8&&month<=10?'autumn':'winter';try{s0=localStorage.getItem('fp64season')||s0}catch(e){}
setRoles();skyGrp.rotation.y=CYAW;applySeason(s0);applyTime(.3);snapCam();
requestAnimationFrame(frame);
