/* ===== boot ===== */
let s0='summer';try{s0=localStorage.getItem('fp64season')||s0}catch(e){}
setRoles();applySeason(s0);applyTime(.3);snapCam();updSky();
requestAnimationFrame(frame);
