/* ================= CONTROL CUSTOMIZATION ================= */
/* Remappable keyboard + gamepad bindings and touch-layout options.
   Bindings live in SET (eldoria_settings): SET.kb {action:code}, SET.gpb {action:button},
   SET.tc {sz,op,side}. Device-level preferences - independent of the save slots.
   Menus, dialogs and pause keep their standard keys (E / Space / Enter / Esc / P, tab letters);
   arrow keys always work as movement alternates. */
let atkHold=false,mouseAtkHold=false; /* held attack inputs, read by update */
const KBA=[
 {id:"up",n:"Move up",d:"KeyW"},{id:"down",n:"Move down",d:"KeyS"},
 {id:"left",n:"Move left",d:"KeyA"},{id:"right",n:"Move right",d:"KeyD"},
 {id:"jump",n:"Jump",d:"Space"},{id:"attack",n:"Strike / attack",d:"KeyX"},
 {id:"dash",n:"Dash",d:"ShiftLeft"},{id:"potion",n:"Drink potion",d:"KeyQ"},
 {id:"interact",n:"Talk / use",d:"KeyE"},{id:"zoom",n:"Camera zoom",d:"KeyZ"},
 {id:"special",n:"Cast selected skill",d:"KeyF"},{id:"cycle",n:"Cycle selected skill",d:"KeyR"},
 {id:"music",n:"Music on/off",d:"KeyM"},
 {id:"mark",n:"Drop flag waypoint",d:"KeyV"},{id:"track",n:"Cycle tracked waypoint",d:"Period"},
 {id:"skill1",n:"Skill 1",d:"Digit1"},{id:"skill2",n:"Skill 2",d:"Digit2"},
 {id:"skill3",n:"Skill 3",d:"Digit3"},{id:"skill4",n:"Skill 4",d:"Digit4"},
 {id:"preset1",n:"Equipment preset 1",d:"Digit6"},{id:"preset2",n:"Equipment preset 2",d:"Digit7"},
 {id:"preset3",n:"Equipment preset 3",d:"Digit8"},{id:"preset4",n:"Equipment preset 4",d:"Digit9"}];
const KB_RESERVED=["Escape","KeyP","Tab","F11","Enter","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","KeyI","KeyK","KeyU","KeyJ","KeyN","KeyG","KeyH","KeyC","KeyO","KeyL"];
const GPA=[
 {id:"attack",n:"Strike / confirm",d:0},{id:"dash",n:"Dash",d:1},
 {id:"interact",n:"Talk / use",d:2},{id:"potion",n:"Potion",d:3},
 {id:"skill1",n:"Skill 1 (hold + D-pad: presets)",d:4},{id:"skill2",n:"Skill 2",d:5},
 {id:"skill3",n:"Skill 3",d:6},{id:"skill4",n:"Skill 4",d:7},
 {id:"map",n:"Map screen",d:8},{id:"menu",n:"Menu",d:9},{id:"zoom",n:"Camera zoom",d:10}];
const GPBN=["A","B","X","Y","LB","RB","LT","RT","Select","Start","L3","R3","D-Up","D-Down","D-Left","D-Right"];
const GP_RESERVED=[12,13,14,15]; /* D-pad: menu scrolling + preset chords */
function kbName(id){const a=KBA.find(x=>x.id===id);return a?a.n:id}
function kbDef(id){const a=KBA.find(x=>x.id===id);return a?a.d:null}
function kbBind(id){const v=SET.kb&&SET.kb[id];return typeof v==="string"&&v?v:kbDef(id)}
function kbLabel(c){return c?c.replace(/^Key/,"").replace(/^Digit/,"").replace("ShiftLeft","Shift").replace("ShiftRight","Shift"):"-"}
function kbAction(code){for(const a of KBA){const b=kbBind(a.id);if(b===code)return a.id;if(b==="ShiftLeft"&&code==="ShiftRight")return a.id}return null}
function kbConflict(code,forId){
 if(KB_RESERVED.includes(code))return "reserved for menus/system";
 const a=KBA.find(x=>x.id!==forId&&kbBind(x.id)===code);return a?a.n:null}
function kbAssign(id,code){const c=kbConflict(code,id);if(c)return c;
 SET.kb=SET.kb||{};if(code===kbDef(id))delete SET.kb[id];else SET.kb[id]=code;saveSet();return null}
function kbReset(){if(SET.kb)delete SET.kb;saveSet()}
function gpName(id){const a=GPA.find(x=>x.id===id);return a?a.n:id}
function gpDef(id){const a=GPA.find(x=>x.id===id);return a?a.d:null}
function gpBtn(id){const v=SET.gpb&&SET.gpb[id];return Number.isInteger(v)&&v>=0&&v<=11?v:gpDef(id)}
function gpConflict(i,forId){
 if(GP_RESERVED.includes(i))return "reserved for the D-pad";
 if(i<0||i>15)return "not a standard button";
 const a=GPA.find(x=>x.id!==forId&&gpBtn(x.id)===i);return a?a.n:null}
function gpAssign(id,i){const c=gpConflict(i,id);if(c)return c;
 SET.gpb=SET.gpb||{};if(i===gpDef(id))delete SET.gpb[id];else SET.gpb[id]=i;saveSet();return null}
function gpReset(){if(SET.gpb)delete SET.gpb;saveSet()}
/* capture state for the Settings > Controls screen */
let capKb=null,capGp=null,capGpMask=[],ctlMsg="";
function kbCapStart(id){capKb=id;capGp=null;ctlMsg=""}
function kbCapture(code){const id=capKb;capKb=null;
 if(code==="Escape"){ctlMsg="Cancelled.";return}
 const c=kbAssign(id,code);
 ctlMsg=c?("Not assigned: "+kbLabel(code)+" is "+(c.indexOf("reserved")===0?c:("already bound to "+c))+"."):(kbName(id)+" is now "+kbLabel(kbBind(id))+".")}
function gpCapStart(id){capGp=id;capKb=null;ctlMsg="";const g=gpPad();capGpMask=g?g.buttons.map(x=>!!x.pressed):[]}
function gpCapture(i){const id=capGp;capGp=null;
 const c=gpAssign(id,i);
 ctlMsg=c?("Not assigned: "+(GPBN[i]||"button "+i)+" is "+(c.indexOf("reserved")===0||c.indexOf("not a")===0?c:("already bound to "+c))+"."):(gpName(id)+" is now "+(GPBN[i]||i)+".")}
/* touch layout options */
const TC_SZ=[.85,1,1.18],TC_OP=[.6,.8,1];
function tcGet(){const t=SET.tc||{};
 return{sz:TC_SZ.includes(t.sz)?t.sz:1,op:TC_OP.includes(t.op)?t.op:1,side:t.side==="r"?"r":"l"}}
function tcSet(k,v){const t=tcGet();t[k]=v;SET.tc=t;saveSet();applyTc()}
function tcReset(){if(SET.tc)delete SET.tc;saveSet();applyTc()}
function applyTc(){const t=tcGet(),p=document.getElementById("console-pad");if(!p)return;
 p.style.opacity=t.op;
 document.body.classList.toggle("tc-s",t.sz===.85);
 document.body.classList.toggle("tc-l",t.sz===1.18);
 document.body.classList.toggle("tc-r",t.side==="r")}
/* Settings > Controls box */
function tCtl(){const t=tcGet();
 let h='<p>Left click: basic attack. Right click / touch Alt: class secondary attack, mana cost and 2s cooldown.</p><small>Tap a binding, then press the new key / pad button (Esc cancels). Conflicts and reserved menu keys are refused. Menus and dialogs always keep their standard keys.</small>';
 if(ctlMsg)h+='<div style="margin:6px 0;color:#ffe28a">'+esc(ctlMsg)+'</div>';
 h+='<h4 style="margin:10px 0 4px">Keyboard</h4><div class="grid3">'+KBA.map(a=>'<div class="stat-row" style="align-items:center"><span>'+a.n+'</span>'+bt("kbCap",a.id,capKb===a.id?"press a key…":kbLabel(kbBind(a.id)))+'</div>').join("")+'</div>'+bt("kbRst","0","Restore keyboard defaults");
 h+='<h4 style="margin:10px 0 4px">Gamepad</h4><small>'+gpStatus()+'</small><div class="grid3">'+GPA.map(a=>'<div class="stat-row" style="align-items:center"><span>'+a.n+'</span>'+bt("gpCap",a.id,capGp===a.id?"press a pad button…":GPBN[gpBtn(a.id)])+'</div>').join("")+'</div>'+bt("gpRst","0","Restore gamepad defaults");
 h+='<h4 style="margin:10px 0 4px">Touch pad</h4>'
  +'<div class="stat-row" style="align-items:center"><span>Button size</span><span>'+[[.85,"Small"],[1,"Medium"],[1.18,"Large"]].map(v=>bt("tcSz",String(v[0]),v[1],t.sz===v[0])).join(" ")+'</span></div>'
  +'<div class="stat-row" style="align-items:center"><span>Pad opacity</span><span>'+TC_OP.map(v=>bt("tcOp",String(v),Math.round(v*100)+"%",t.op===v)).join(" ")+'</span></div>'
  +'<div class="stat-row" style="align-items:center"><span>Stick side</span><span>'+bt("tcSide","l","Left",t.side==="l")+" "+bt("tcSide","r","Right",t.side==="r")+'</span></div>'
  +bt("tcRst","0","Restore touch defaults");
 h+='<h4 style="margin:10px 0 4px">Fixed keys</h4><small>WASD/arrows scroll menus · I K U J N G H C O L tabs · Esc close · P pause · E/Space/Enter confirm dialogs · F11 fullscreen</small>';
 return h}
