/* ===== boot ===== */
let s0='summer';try{s0=localStorage.getItem('fp64season')||s0}catch(e){}
setRoles();applySeason(s0);applyTime(.3);snapCam();updSky();
requestAnimationFrame(frame);
/* draw the journal's flower pictures a few at a time, so opening it the first time does not stall */
{let i=0;const next=()=>{if(i>=SP.length)return;if(mode==='title'||mode==='play')iconArt(SP[i++]);setTimeout(next,250)};setTimeout(next,2000)}
