/* ================= VISUAL POLISH: smooth terrain, sprite outlines, contact shadows =================
   Loaded after characters.js/main.js. Wraps existing draw functions; no gameplay logic. */
/* smooth value noise (used by ground tiles so grass no longer looks like a checkerboard) */
function smoothN(x,y){const s=5,gx=x/s,gy=y/s,x0=Math.floor(gx),y0=Math.floor(gy),fx=gx-x0,fy=gy-y0,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hash(x0,y0),b=hash(x0+1,y0),c=hash(x0,y0+1),d=hash(x0+1,y0+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
/* large soft light/dark patches baked over the ground once per region */
(function(){const _bg=buildGround;buildGround=function(){_bg.apply(this,arguments);try{if(!GC||veryLowQuality())return;const g=GC.getContext("2d"),gs=GC.width/(MW*T);g.save();g.setTransform(gs,0,0,gs,0,0);g.globalCompositeOperation="overlay";
let s=(typeof P!=="undefined"&&P?P.ri:0)*977+13;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;const n=lowQuality()?70:170;
for(let i=0;i<n;i++){const x=rnd()*MW*T,y=rnd()*MH*T,r=70+rnd()*150,light=rnd()<.5,gr=g.createRadialGradient(x,y,0,x,y,r);const c=light?"255,255,235":"0,10,25";gr.addColorStop(0,`rgba(${c},${light?.13:.16})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
g.restore()}catch(e){}}})();
/* outlined sprites: render a sprite into a buffer, stamp a dark silhouette around it, then the sprite */
const OB=document.createElement("canvas"),OS=document.createElement("canvas"),OBS=300;OB.width=OB.height=OS.width=OS.height=OBS;
const obx=OB.getContext("2d"),osx=OS.getContext("2d"),OFF=[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]];let obBusy=false;
const SHS=document.createElement("canvas");SHS.width=64;SHS.height=64;{const g=SHS.getContext("2d"),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,"rgba(0,0,0,.55)");gr.addColorStop(.6,"rgba(0,0,0,.3)");gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(0,0,64,64)}
function softShadow(x,y,rx,ry){if(rx<=0)return;ctx.drawImage(SHS,x-rx*1.25,y-ry*1.6,rx*2.5,ry*3.2)}

function outlined(x,y,fn,sh){if(obBusy||QLT<.5||(window.SET&&SET.outline===false))return fn();if(sh)softShadow(x,y+sh[0],sh[1],sh[2]);const real=ctx,h=OBS/2,zm=SET.zm||1;
if(x<-h||y<-h||x>VW/zm+h||y>VH/zm+h)return fn();
obBusy=true;try{obx.setTransform(1,0,0,1,0,0);obx.clearRect(0,0,OBS,OBS);obx.translate(h-x,h-y);ctx=obx;SHC=sh?"rgba(0,0,0,0)":SHC0;try{fn()}finally{ctx=real;SHC=SHC0}
osx.globalCompositeOperation="source-over";osx.clearRect(0,0,OBS,OBS);osx.drawImage(OB,0,0);osx.globalCompositeOperation="source-in";osx.fillStyle="rgba(12,8,6,.9)";osx.fillRect(0,0,OBS,OBS);
const k=1.1;for(const o of OFF)real.drawImage(OS,x-h+o[0]*k,y-h+o[1]*k);real.drawImage(OB,x-h,y-h)}finally{obBusy=false;ctx=real}}
(function(){const _p=drawPlayer,_e=drawEnemy,_n=drawNPC;
drawPlayer=function(){outlined(P.x-cam.x,P.y-cam.y,()=>_p(),[10,11-(P.jz||0)*.1,4.5])};
drawEnemy=function(e){const d=ET[e.t],r=d.r,dk=e.dy>0?Math.max(0,e.dy/.4):1;outlined(e.x-cam.x,e.y-cam.y,()=>_e(e),[r*.7+(d.fly?10:0),r*dk*1.05,r*.42*dk])};
drawNPC=function(tx,ty,a,b,c,d){outlined(tx*T+16-cam.x,ty*T-cam.y,()=>_n(tx,ty,a,b,c,d),[10,11,4.5])}})();
