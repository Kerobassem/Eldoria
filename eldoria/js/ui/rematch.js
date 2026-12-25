/* ================= BOSS REMATCH ARENA ================= */
/* After a guardian is defeated, an obelisk at its arena offers rematches:
   Normal / Hard / Challenge. Best time per mode is saved; first clear per mode pays a reward. */
let RM=null,rmSel=0;
const RMM=[{id:"normal",n:"Normal",d:"The guardian returns as it was.",g:80,m:1},
{id:"hard",n:"Hard",d:"+60% HP, +25% attack, faster attacks.",g:160,m:2},
{id:"challenge",n:"Challenge",d:"+80% HP, +35% attack, faster. Potions are sealed.",g:280,m:4}];
const rmEl=document.getElementById("rm-modal"),rmRow=document.getElementById("rm-row");
function rmIsOpen(){return rmEl.classList.contains("show")}
function openRm(){if(state!=="play")return;if(!P.rs[P.ri].bd)return;state="ui";rmSel=0;sfx("equip");renderRm();rmEl.classList.add("show")}
function closeRm(){rmEl.classList.remove("show");if(state==="ui")state="play"}
function rmMove(d){rmSel=(rmSel+3+d)%3;sfx("equip");renderRm()}
function rmConfirm(){startRematch(RMM[rmSel].id)}
function renderRm(){const i=P.ri;rmRow.innerHTML=RMM.map((m,k)=>{const best=P.rm&&P.rm[i+"_"+m.id];
return '<button class="rm-mode'+(k===rmSel?" on":"")+'" data-m="'+m.id+'"><b>'+m.n+'</b><small>'+m.d+'</small><span>'+(best?"Best: "+best.toFixed(1)+"s":"Not cleared yet")+' &middot; First clear: '+(m.g+i*40)+'g + '+m.m+'&#9670;</span></button>'}).join("");
rmRow.querySelectorAll(".rm-mode").forEach(el=>el.addEventListener("click",()=>{ac();startRematch(el.dataset.m)}))}
document.getElementById("rm-cancel").addEventListener("click",()=>{ac();closeRm()});
function startRematch(m){if(!P.rs[P.ri].bd)return closeRm();if(E.some(e=>e.t==="boss")){closeRm();return say("A guardian already walks here. Finish that fight first.")}
closeRm();const i=P.ri,bp={x:ARE.x*T+16,y:ARE.y*T+16},b=mkBoss(BOS[i],i,bp);b.rm=m;b.rmT=0;
if(m==="hard"){b.hp=b.mx=Math.round(b.mx*1.6);b.atk*=1.25;b.spm=1.15;b.cdm=.8}
else if(m==="challenge"){b.hp=b.mx=Math.round(b.mx*1.8);b.atk*=1.35;b.spm=1.2;b.cdm=.72}
E.push(b);sfx("boss");shake=.5;ring(bp.x,bp.y,BOS[i].c2,120,.8);say("The obelisk pulses... "+BOS[i].n+" returns ("+RMM.find(q=>q.id===m).n+")!")}
