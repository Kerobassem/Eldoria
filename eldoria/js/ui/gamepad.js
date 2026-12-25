/* ================= HARDWARE GAMEPAD (Gamepad API) ================= */
/* Standard mapping: left stick move, right stick aim, A strike/confirm,
   B dash, X talk/use, Y potion, LB/RB/LT/RT skills 1-4, Select map, Start menu, D-pad scrolls menus. */
let GP=null,GPB=[],gpAtk=0;
addEventListener("gamepadconnected",e=>{GP=e.gamepad;if(P)say("Gamepad connected: "+String(GP.id).slice(0,30))});
addEventListener("gamepaddisconnected",e=>{if(GP&&e.gamepad.index===GP.index)GP=null;gpRelease();if(P)say("Gamepad disconnected.")});
function gpRelease(){if(joy.id==="gp"){joy.active=false;joy.id=null;joy.x=0;joy.y=0;joy.mag=0}if(gpAtk){atkHold=false;gpAtk=0}}
function gpPad(){const ps=navigator.getGamepads?navigator.getGamepads():[];
if(GP&&(!ps[GP.index]||!ps[GP.index].connected))GP=null;
if(!GP)for(const g of ps)if(g&&g.connected){GP=g;break}
return GP}
function gpStatus(){const g=gpPad();return g?String(g.id).slice(0,26):"Not detected (press any pad button)"}
function gpRumble(ms,s){try{const g=gpPad(),a=g&&g.vibrationActuator;if(a&&a.playEffect)a.playEffect("dual-rumble",{duration:ms|0,strongMagnitude:s||.6,weakMagnitude:(s||.6)*.5})}catch(e){}}
function padTick(){if(window.ARENA_ON)return;const g=gpPad();if(!g){gpRelease();return}
const dz=v=>Math.abs(v)<.22?0:v,ax0=dz(g.axes[0]||0),ax1=dz(g.axes[1]||0);
if(joy.id===null&&joy.active===false&&(ax0||ax1)){joy.id="gp"}
if(joy.id==="gp"){if(ax0||ax1){joy.active=true;joy.x=ax0;joy.y=ax1;joy.mag=Math.min(1,Math.hypot(ax0,ax1))}else{joy.active=false;joy.id=null;joy.x=0;joy.y=0;joy.mag=0}}
const rx=dz(g.axes[2]||0),ry=dz(g.axes[3]||0);
if(P&&state==="play"&&(rx||ry)){const m=Math.hypot(rx,ry)||1;P.fx=rx/m;P.fy=ry/m}
const b=i=>!!(g.buttons[i]&&g.buttons[i].pressed);
if(capGp){for(let i=0;i<g.buttons.length;i++)if(b(i)&&!capGpMask[i]){gpCapture(i);if(state==="ui")renderUI();break}return}
const edge=(i,f)=>{const p=b(i);if(p&&!GPB[i])f();GPB[i]=p};
const ba=gpBtn("attack"),bd2=gpBtn("dash"),bx=gpBtn("interact"),by=gpBtn("potion"),bz=gpBtn("zoom"),b1=gpBtn("skill1");
edge(ba,()=>{if(state==="play"){gpAtk=1;atkHold=true;attack()}else{press("KeyE");if(state==="pause")state="play"}});
if(gpAtk&&!b(ba)){atkHold=false;gpAtk=0}
edge(bd2,()=>doDash());
edge(bx,()=>{if(state==="play")interact();else press("KeyE")});
edge(by,()=>usePot());
edge(bz,()=>cycZoom());
{const p4=b(b1);if(p4&&!GPB[b1]){GP.lbT=0;GP.lbU=0}
if(p4){GP.lbT=(GP.lbT||0)+.017;for(const dp of[[14,0],[13,1],[15,2],[12,3]])if(b(dp[0])&&!GPB[dp[0]]){applyPreset(dp[1]);GP.lbU=1}}
if(!p4&&GPB[b1]&&!GP.lbU&&(GP.lbT||0)<.45)castSkill(ACT[0]);GPB[b1]=p4}
edge(gpBtn("skill2"),()=>castSkill(ACT[1]));
edge(gpBtn("skill3"),()=>castSkill(ACT[2]));
edge(gpBtn("skill4"),()=>castSkill(ACT[3]));
edge(gpBtn("map"),()=>{if(state==="ui"&&UI.tab===4)closeUI();else openUI(4)});
edge(gpBtn("menu"),()=>{if(state==="ui"&&UI.tab===0)closeUI();else openUI(0)});
edge(12,()=>press("ArrowUp"));
edge(13,()=>press("ArrowDown"));
edge(14,()=>press("ArrowLeft"));
edge(15,()=>press("ArrowRight"))}
