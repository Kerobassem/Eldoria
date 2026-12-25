/* ================= START / INPUT ================= */
function start(d){releaseInputs();BLOOD=[];TANK=false;garageCache=null;ac();if(!VG)mkOverlays();
if(d){P=normalize(d);P.jt=0;state="play";if(d.comp&&P.comp)COMP={x:P.x,y:P.y,t:0}}else{P=newPlayer((document.getElementById("nm").value.trim()||"Traveler").slice(0,14),chosen,chosenG);P.mode=document.getElementById("game-mode")?.value==="insane"?"insane":"normal";P.diff=chosenDiff;P.jt=0;dayT=60;}
if(!ACT.includes(P.ss))P.ss=0;INT=null;genMap();populate();if(isSolid(P.x,P.y)){placePlayerHome()}
musI=0;musT=0;state="play";document.getElementById("menu").classList.add("hide");document.body.classList.remove("onmenu");syncConsole();say(d?"Welcome back, "+P.n+".":"Speak to Elder Maren in the village.");save();if(!d){P.rs[0].iv=1;CIN={k:"in",t:0,dur:5.4};state="cin";sfx("quest")}chkAch()}
function revive(){TANK=false;P.dead=false;P.hp=P.mh;P.gold=Math.floor(P.gold/2);P.dt=0;placePlayerHome();P.inv=1.5;state="play";bossNow=null;E.forEach(e=>{if(e.t==="boss"){e.eng=false;e.at=null;e.q=[];e.hp=Math.min(e.mx,e.hp+e.mx*.3)}});EP.length=0;HZ.length=0;P.st.ns=0;save()}
function press(c){if(!P||state==="menu"||TR&&TR.ph===0)return;
if(state==="cin"){if((c==="KeyE"||c==="Space"||c==="Enter")&&CIN&&CIN.t>1)CIN.t=CIN.dur;return}
if(state==="end"){if(c==="KeyE"||c==="Space"||c==="Enter")endAdv();return}
if(state==="ui"){uiKey(c);return}
if(state==="over"){if(c==="KeyE"||c==="Enter")revive();return}
if(state==="pause"){if(c==="KeyP"||c==="Escape")state="play";return}
if(state==="dlg"){if(c==="KeyE"||c==="Space"||c==="Enter")interact();return}
kc.push(c);kc=kc.slice(-10);if(kc.join()==="ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,KeyB,KeyA"&&state==="play")found(EGGBY.konami);
if(state!=="play")return;
if(UIK[c]!==undefined){openUI(UIK[c]);return}if(c==="Escape"){openUI(UI.tab);return}if(c==="KeyP"){state="pause";return}
const ka=kbAction(c);
if(ka==="interact")interact();else if(ka==="potion")usePot();
else if(ka==="zoom")cycZoom();
else if(ka==="dash")doDash();
else if(ka==="jump")doJump();
else if(ka==="attack")attack();
else if(ka==="mark")wpAdd("flag");
else if(ka==="track")wpCycle();
else if(ka==="music"){SET.mo=!SET.mo;applyVol();saveSet();say(SET.mo?"Music on":"Music off")}
else if(ka&&ka.indexOf("skill")===0)castSkill(ACT[+ka[5]-1]);else if(ka&&ka.indexOf("preset")===0)applyPreset(+ka[6]-1);
else if(ka==="special")castSkill(P.ss);else if(ka==="cycle"){P.ss=ACT[(ACT.indexOf(P.ss)+1)%4];say("Selected: "+SK[P.c][P.ss].n)}}
function doDash(){if(TANK)return;if(state==="play"&&P.mp>=20&&P.dash<=0){P.mp-=20;P.dash=.16;P.inv=Math.max(P.inv,.3);sfx("dash");haptic(10)}}
function doJump(){if(TANK)return;if(state==="play"&&!(P.jt>0)){tutAdv("jump");P.jt=.55;sfx("jump");burst(P.x,P.y+8,"rgba(220,220,200,.6)",6,40,-10)}}
addEventListener("keydown",e=>{ac();if(capKb){e.preventDefault();kbCapture(e.code);if(state==="ui")renderUI();return}if(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(e.code)&&e.target.tagName!=="INPUT")e.preventDefault();if(e.target.tagName==="INPUT")return;keys[e.code]=true;if(e.repeat)return;press(e.code)});
addEventListener("keyup",e=>keys[e.code]=false);
function releaseInputs(){for(const k in keys)keys[k]=false;atkHold=false;mouseAtkHold=false;resetJoy()}
addEventListener("blur",releaseInputs);
document.addEventListener("visibilitychange",()=>{if(document.hidden){releaseInputs();if(P)save();if(state==="play")state="pause"}});
function setMouse(e){const r=cv.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width*VW;mouse.y=(e.clientY-r.top)/r.height*VH;mouse.active=true}
cv.addEventListener("pointermove",e=>{if(e.pointerType==="mouse")setMouse(e)});
cv.addEventListener("pointerdown",e=>{ac();if(!P)return;if(e.button===2){e.preventDefault();if(state==="play"){setMouse(e);secondaryAttack()}return}if(e.button!==0)return;
if(TR&&TR.ph===0)return;if(state==="cin"){press("KeyE");return}if(state==="end"){endAdv();return}if(state==="over"){revive();return}if(state==="pause"){state="play";return}if(state==="dlg"){interact();return}if(state==="ui")return;
if(state==="play"){const con=isConsoleActive();if(con&&e.pointerType!=="mouse")return;setMouse(e);const x=mouse.x,y=mouse.y;
if(!con&&y>VH-64&&y<VH-14&&x>VW/2-116&&x<VW/2+116){castSkill(ACT[Math.floor((x-(VW/2-116))/58)]);return}mouseAtkHold=e.pointerType==="mouse"&&P.mode==="insane"&&!!GUNS[curW().id];attack()}});
addEventListener("pointerup",e=>{if(e.button===0)mouseAtkHold=false});
addEventListener("pointercancel",()=>mouseAtkHold=false);
cv.addEventListener("pointerup",()=>{keys[kbBind("jump")]=false;keys[kbBind("attack")]=false;atkHold=false});cv.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")mouse.active=false});
let chosenG="m";document.querySelectorAll(".gen").forEach(b=>b.onclick=()=>{ac();chosenG=b.dataset.g;document.querySelectorAll(".gen").forEach(x=>x.classList.toggle("on",x===b));tone(500,.1,"triangle",.1)});
let chosenDiff="medium";document.querySelectorAll(".dif").forEach(b=>b.onclick=()=>{ac();chosenDiff=b.dataset.d;document.querySelectorAll(".dif").forEach(x=>x.classList.toggle("on",x===b));tone(500,.1,"triangle",.1)});
document.querySelectorAll(".cls").forEach(b=>b.onclick=()=>{ac();chosen=b.dataset.c;document.querySelectorAll(".cls").forEach(x=>x.classList.toggle("on",x===b));tone(500,.1,"triangle",.1)});
document.getElementById("go").onclick=()=>{ac();const fe=firstEmptySlot();if(fe){setSlot(fe);start(null)}else{slConfirm=null;renderSlots();showTitlePanel("saves");say("All save slots are full - pick a slot below and confirm New to overwrite.")}};
migrateLegacySlot();
let slConfirm=null;
function renderSlots(){const el=document.getElementById("slots");if(!el)return;let h='<p class="sl-head">Save Slots</p>';
for(let k=1;k<=SLOT_N;k++){const inf=slotPeek(k),cfm=slConfirm&&slConfirm.i===k?slConfirm.a:null;
 if(inf){const dt=inf.ts?new Date(inf.ts).toLocaleDateString():"";
  h+='<div class="slot"><div class="sl-info"><div class="sl-name">'+esc(inf.n)+' · Lv '+inf.cl+' '+inf.c+(inf.ng?' · NG+'+inf.ng:'')+'</div><div class="sl-meta">'+(inf.mode==='insane'?'☠ Insane Mode · ':'◆ Normal Adventure · ')+REG[inf.ri].n+' · '+inf.gold+'g'+(dt?' · saved '+dt:'')+'</div></div>'
  +'<button data-sl="'+k+'" data-a="cont">Continue</button>'
  +'<button data-sl="'+k+'" data-a="new" class="'+(cfm==="new"?"warn":"")+'">'+(cfm==="new"?"Sure?":"New")+'</button>'
  +'<button data-sl="'+k+'" data-a="del" class="'+(cfm==="del"?"warn":"")+'">'+(cfm==="del"?"Sure?":"Delete")+'</button></div>'}
 else h+='<div class="slot empty"><div class="sl-info"><div class="sl-name">Empty slot</div><div class="sl-meta">Start a new adventure here</div></div><button data-sl="'+k+'" data-a="new">New</button></div>'}
el.innerHTML=h;applyLanguage()}
document.getElementById("slots").addEventListener("click",e=>{const b=e.target.closest("button[data-sl]");if(!b)return;ac();const k=+b.dataset.sl,a=b.dataset.a;
if(a==="cont"){const d=load(k);if(d){setSlot(k);start(d)}return}
if(a==="del"){if(slConfirm&&slConfirm.i===k&&slConfirm.a==="del"){try{localStorage.removeItem(slotKey(k))}catch(e2){}slConfirm=null}else slConfirm={i:k,a:"del"};renderSlots();return}
if(a==="new"){if(slotPeek(k)&&!(slConfirm&&slConfirm.i===k&&slConfirm.a==="new")){slConfirm={i:k,a:"new"};renderSlots();return}slConfirm=null;setSlot(k);start(null)}});
renderSlots();
let qAcc=0,qN=0;
function qSample(dt){if(SET.quality&&SET.quality!=='auto'){applyQuality();return}qAcc+=dt;qN++;if(qN>=90){const avg=qAcc/qN;qAcc=0;qN=0;if(lowQuality())QLT=veryLowQuality()?.1:.25;else if(avg>.021&&QLT>.4)QLT=Math.max(.4,QLT-.15);else if(avg<.0125&&QLT<1)QLT=Math.min(1,QLT+.1)}}
let perfLast=0;
function loop(t){if(document.hidden){T0=t;requestAnimationFrame(loop);return}if(lowQuality()&&perfLast&&t-perfLast<32){requestAnimationFrame(loop);return}perfLast=t;const dt=Math.min(.05,(t-T0)/1000||0);T0=t;try{if(SET.gp!==false)padTick();qSample(dt);update(dt);if(P&&state==="play"&&!P.dead){if(mouse.active&&!isConsoleActive())aimNow();if(P.mv&&Math.random()<.35&&FX.length<500*QLT)FX.push({x:P.x+(Math.random()-.5)*10,y:P.y+4,vx:(Math.random()-.5)*20,vy:-16-Math.random()*14,l:.7,c:"#ffe9a0",s:2,g:0})}cv.style.cursor=(state==="play"&&mouse.active&&!isConsoleActive())?"none":"default";render();if(!lowQuality()||!loop.hudAt||t-loop.hudAt>100){updateConsoleHUD();loop.hudAt=t}}catch(err){console.error(err)}requestAnimationFrame(loop)}

function selectAdventureMode(mode){const val=mode==='insane'?'insane':'normal';document.getElementById('game-mode').value=val;document.querySelectorAll('[data-mode]').forEach(b=>{const on=b.dataset.mode===val;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));b.querySelector('.mode-status').textContent=uiText(on?'✓ SELECTED':'SELECT')});document.getElementById('go').textContent=uiText(val==='insane'?'Begin Insane Mode':'Begin Normal Adventure')}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{selectAdventureMode(b.dataset.mode);sfx('equip')});

/* Keep the start screen fitted when readable; allow scrolling rather than shrinking controls too far. */
function showTitlePanel(name){document.querySelectorAll('[data-title-panel]').forEach(e=>e.hidden=e.dataset.titlePanel!==name);document.querySelectorAll('[data-title-tab]').forEach(e=>{const on=e.dataset.titleTab===name;e.classList.toggle('active',on);e.setAttribute('aria-selected',String(on))});document.getElementById('menu').scrollTop=0;fitTitleCard()}
function fitTitleCard(){const menu=document.getElementById('menu'),card=menu&&menu.querySelector('.card');if(!card||menu.classList.contains('hide'))return;card.style.transform='none';const pad=12,top=44,w=menu.clientWidth-pad*2,h=menu.clientHeight-top-pad,scale=Math.min(1,w/card.offsetWidth,h/card.offsetHeight);
if(scale<.82){menu.classList.add('scroll-title');card.style.left='';card.style.top='';card.style.marginLeft='';return}
menu.classList.remove('scroll-title');card.style.transform='scale('+scale+')';card.style.left='50%';card.style.top=(top+Math.max(0,(h-card.offsetHeight*scale)/2))+'px';card.style.marginLeft=(-card.offsetWidth/2)+'px'}
function initTitleLayout(){document.querySelectorAll('[data-title-tab]').forEach(b=>b.addEventListener('click',()=>showTitlePanel(b.dataset.titleTab)));addEventListener('resize',fitTitleCard);if(window.visualViewport)visualViewport.addEventListener('resize',fitTitleCard);if(window.ResizeObserver){const ro=new ResizeObserver(fitTitleCard);ro.observe(document.getElementById('menu').querySelector('.card'))}fitTitleCard()}
