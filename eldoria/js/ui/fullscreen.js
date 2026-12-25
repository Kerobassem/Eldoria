/* ================= FULLSCREEN / RESPONSIVE ================= */
const isFS=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)||document.body.classList.contains("pfs");
function syncFS(){document.body.classList.toggle("isfs",isFS())}
function toggleFS(){const d=document.documentElement,b=document.body;
if(document.fullscreenElement||document.webkitFullscreenElement){const x=document.exitFullscreen||document.webkitExitFullscreen;try{x.call(document)}catch(e){}try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(e){}return}
if(b.classList.contains("pfs")){b.classList.remove("pfs");syncFS();return}
const rq=d.requestFullscreen||d.webkitRequestFullscreen;
const fallback=()=>{b.classList.add("pfs");syncFS();if(P)say("Fullscreen isn't supported here. Tip: on iPhone use Share > Add to Home Screen.")};
if(!rq){fallback();return}
try{const r=rq.call(d,{navigationUI:"hide"});if(r&&r.then)r.then(()=>{try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}catch(e){}}).catch(fallback);else syncFS()}catch(e){fallback()}}
document.addEventListener("fullscreenchange",syncFS);document.addEventListener("webkitfullscreenchange",syncFS);
["fs","fs2"].forEach(id=>{const el=document.getElementById(id);el.addEventListener("click",e=>{e.stopPropagation();ac();toggleFS()});el.addEventListener("pointerdown",e=>e.stopPropagation())});
addEventListener("keydown",e=>{if(e.code==="F11"){/* browser native fullscreen is fine */}});
addEventListener("contextmenu",e=>e.preventDefault());
addEventListener("resize",()=>{syncFS()});
