/* ================= DROPS & AIM ASSIST (merged from handheld edition) ================= */
const ACT=[0,1,2,4];
function spawnDrops(x,y,amt,boss){amt=Math.max(1,Math.round(amt*DF().gold*.75));const n=Math.min(10,amt,Math.max(1,Math.ceil(amt/12))),per=Math.floor(amt/n);
for(let i=0;i<n;i++){const a=Math.random()*6.283,sp=45+Math.random()*65;DR.push({k:"gold",v:per+(i<amt%n?1:0),x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,t:18,age:0})}
if(Math.random()<.3||boss)DR.push({k:"hp",v:22,x:x+6,y,vx:30,vy:-40,t:18,age:0});if(Math.random()<.3||boss)DR.push({k:"mp",v:20,x:x-6,y,vx:-30,vy:-40,t:18,age:0})}
function aimNow(){let a=null;
if(mouse.active&&!isConsoleActive()){const zm=SET.zm||1,dx=cam.x+mouse.x/zm-P.x,dy=cam.y+mouse.y/zm-(P.y-6),d=Math.hypot(dx,dy);if(d>4)a={x:dx/d,y:dy/d}}
else if(isConsoleActive()){const rng=CL[P.c].rng?275:115;let best=null,bd=rng;for(const e of E){if(e.dy>0||e.intro>0)continue;const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<bd){bd=d;best=e}}if(best){const dx=best.x-P.x,dy=best.y-P.y,d=Math.hypot(dx,dy)||1;a={x:dx/d,y:dy/d}}}
if(a){P.fx=a.x;P.fy=a.y}}

/* ================= EXTRA CONTENT PATCHES ================= */
_w("x3","Vael's Reaver","any",4,30,.8,"#d06aff","great","heavy",{ls:.07,crit:.1},"A blade from Vael's secret armory.");
EGGBY.legend.rw=()=>{giveW("x3");giveA("a4");return"A secret armory! You claim Vael's Reaver and the Dragonscale Mail."};
