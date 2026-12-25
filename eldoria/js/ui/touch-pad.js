/* ================= HANDHELD CONSOLE PAD ================= */
const padEl=document.getElementById("console-pad"),togEl=document.getElementById("btn-pad-tog"),rotEl=document.getElementById("rotate-hint"),joyZone=document.getElementById("joy-zone"),joyKnob=document.getElementById("joy-knob");
function syncConsole(){applyTc();const act=isConsoleActive();padEl.classList.add("show");padEl.style.display=act?"":"none";document.getElementById("hud-bar").classList.add("show");togEl.classList.toggle("active-pad",act);togEl.textContent=uiText(act?"🎮 Pad: ON":"🎮 Pad");rotEl.style.display=(act&&!document.body.classList.contains("onmenu")&&innerHeight>innerWidth&&!rotEl.dataset.x)?"block":"none"}
function resetJoy(){joy.active=false;joy.id=null;joy.x=0;joy.y=0;joy.mag=0;joyZone.classList.remove("active");joyKnob.style.transform="translate(0px,0px)"}
function joyMove(e){const r=joyZone.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,mr=r.width*.36;let dx=e.clientX-cx,dy=e.clientY-cy;const d=Math.hypot(dx,dy);if(d>mr){dx=dx/d*mr;dy=dy/d*mr}joy.x=dx/mr;joy.y=dy/mr;joy.mag=Math.min(1,d/mr);joyKnob.style.transform="translate("+dx+"px,"+dy+"px)"}
joyZone.addEventListener("pointerdown",e=>{e.preventDefault();ac();if(state!=="play")return;try{joyZone.setPointerCapture(e.pointerId)}catch(_){}joy.active=true;joy.id=e.pointerId;joyZone.classList.add("active");joyMove(e);haptic(8)});
joyZone.addEventListener("pointermove",e=>{if(joy.active&&e.pointerId===joy.id)joyMove(e)});
["pointerup","pointercancel"].forEach(ev=>joyZone.addEventListener(ev,e=>{if(e.pointerId===joy.id)resetJoy()}));
function hold(id,down,up){const b=document.getElementById(id);b.addEventListener("pointerdown",e=>{e.preventDefault();ac();b.classList.add("pressed");down()});["pointerup","pointerleave","pointercancel"].forEach(ev=>b.addEventListener(ev,()=>{b.classList.remove("pressed");up&&up()}))}
const nonPlay=()=>state!=="play";
hold("btn-a",()=>{if(nonPlay()){press("KeyE");if(state==="pause")state="play";return}atkHold=true;attack()},()=>{atkHold=false});
hold("btn-b",()=>{if(state==="play")doDash()});
hold("btn-x",()=>{if(state==="pause"){state="play";return}if(nonPlay()){press("KeyE");return}interact()});
hold("btn-y",()=>{if(state==="play")usePot()});
hold("btn-secondary",()=>{if(state==="play")secondaryAttack()});
hold("btn-j",()=>{doJump()});
hold("btn-z",()=>{cycZoom()});
["pr-0","pr-1","pr-2","pr-3"].forEach((id,ix)=>hold(id,()=>{if(state==="play")applyPreset(ix)}));
document.querySelectorAll(".c-bumper[data-skill]").forEach(b=>{const slot=+b.dataset.skill-1;hold(b.id,()=>{if(state==="play")castSkill(ACT[slot])})});
hold("c-select",()=>{state==="ui"&&UI.tab===4?closeUI():openUI(4)});
hold("c-start",()=>{state==="ui"?closeUI():openUI(10)});
function updateConsoleHUD(){if(!P||!isConsoleActive()||document.body.classList.contains("onmenu"))return;const sk=SK[P.c];
[["l1",0],["l2",1],["r1",2],["r2",3]].forEach(r=>{const s=sk[ACT[r[1]]],rk=P.sk[s.id]|0,cd=P.scd[s.id]||0,b=document.getElementById("c-"+r[0]),l=document.getElementById(r[0]+"-lbl"),c=document.getElementById(r[0]+"-cd");
const t=rk?s.n.split(" ")[0]+" R"+rk:"Lock "+s.n.split(" ")[0];if(l.textContent!==t)l.textContent=t;b.classList.toggle("locked",!rk||P.mp<s.mp);b.classList.toggle("cdon",cd>0);if(cd>0)c.textContent=cd.toFixed(1)+"s"});
const sb=document.getElementById("btn-secondary"),sd=secondaryInfo(),sc=P.scd.secondary||0,blocked=TANK||!!GUNS[curW().id];document.getElementById("secondary-cd").textContent=uiText(blocked?"Class only":sc>0?sc.toFixed(1)+"s":P.mp<sd.cost?"Low mana":"Ready");sb.classList.toggle("unavailable",blocked||sc>0||P.mp<sd.cost);
const sh=SH.find(q=>Math.hypot(P.x-q.x,P.y-q.y)<50),ch=CH.find(c=>!c.op&&Math.hypot(P.x-c.x,P.y-c.y)<44),near=(ch||sh||Math.hypot(P.x-VIL.x*T-16,P.y-(VIL.y-1)*T)<70)?"Talk":"Talk";
document.getElementById("x-lbl").textContent=uiText(castleNear()?(INT?"Exit":"Enter"):ch?(ch.lk?"Sealed":"Open"):sh?"Pray":"Talk")}
document.querySelectorAll("#hud-bar .hbtn[data-ui]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();ac();if(state==="ui"&&UI.tab===+b.dataset.ui)closeUI();else openUI(+b.dataset.ui)}));
document.getElementById("btn-hub").addEventListener("click",()=>{ac();state==="ui"?closeUI():openUI(10)});
togEl.addEventListener("click",()=>{ac();SET.cm=isConsoleActive()?"off":"on";saveSet();syncConsole();if(P)say(isConsoleActive()?"Touch pad: ON":"Touch pad: OFF")});
rotEl.addEventListener("click",()=>{rotEl.dataset.x=1;rotEl.style.display="none"});
addEventListener("resize",syncConsole);
mkOverlays();applyQuality();genMap();syncConsole();requestAnimationFrame(loop);
window.__eldoria={get P(){return P},ngPlus,padTick,gpStatus,CMB:()=>CMB,TRAPS:()=>TRAPS,start,update,render,save,load,migrate,normalize,REG,BOS,WLIST,EGGS,ACH,SK,found,goRegion,castSkill,hitE,E:()=>E,state:()=>state,setState:s=>state=s,world,F_,press,uiKey,openUI,closeUI,renderUI,ACTS,syncConsole,populate,genMap,eggN,SH:()=>SH,CH:()=>CH,DR:()=>DR,interact,keys,joy,UI:()=>UI,isConsoleActive,SET,toTitle};
