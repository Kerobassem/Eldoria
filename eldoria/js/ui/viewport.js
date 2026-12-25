/* ================= FULLY RESPONSIVE VIEWPORT =================
   Match the canvas backing resolution to its container and device pixel ratio while capping render cost.
   The aspect ratio always follows the visible stage; HUD and render buffers are rebuilt on resize. */
let VPK="",vpRO=null;
function applyViewport(force){const st=document.getElementById("stage");if(!st)return;const r=st.getBoundingClientRect(),sw=r.width,sh=r.height;if(sw<1||sh<1)return;const scale=Math.min(window.devicePixelRatio||1,1400/sw,1100/sh),nw=Math.max(1,Math.round(sw*scale)),nh=Math.max(1,Math.round(sh*scale));
const k=nw+"x"+nh;if(k===VPK&&!force)return;VPK=k;VW=nw;VH=nh;cv.width=VW;cv.height=VH;
if(typeof PXHB!=="undefined"){PXHB.width=VW/2;PXHB.height=VH/2}
if(typeof mkOverlays==="function")mkOverlays();
try{lightCacheKey=""}catch(e){}
document.documentElement.style.setProperty("--vw",VW);document.documentElement.style.setProperty("--vh",VH)}
let _vpT=0;function vpSoon(){clearTimeout(_vpT);_vpT=setTimeout(()=>applyViewport(),60)}
addEventListener("resize",vpSoon);addEventListener("orientationchange",()=>{vpSoon();setTimeout(applyViewport,350)});
if(window.visualViewport)visualViewport.addEventListener("resize",vpSoon);
document.addEventListener("fullscreenchange",vpSoon);
if(window.ResizeObserver){vpRO=new ResizeObserver(()=>applyViewport());vpRO.observe(document.getElementById("stage"))}
applyViewport(true);
