/* ================= SECRETS ================= */
EGGBY.night.rw=()=>{P.gold+=300;P.mats+=2;return"The Night Stalker falls! +300 gold, +2 Soul Essence"};
EGGBY.merch.rw=()=>{P.mats+=2;P.pots+=3;return"The merchant grins: 'Pleasure doing business.' +2 Soul Essence, +3 potions"};
function found(g){if(!g||P.eggs[g.id])return;P.eggs[g.id]=1;const m=g.rw?g.rw():"";sfx("secret");haptic(40);SECA={t:3.2,n:g.n};flash=.6;burst(P.x,P.y,"#ffe28a",50,180,-30);ring(P.x,P.y,"#ffe28a",110,.9);notify("Secret Discovered ("+eggN()+"/20)",g.n,"#ffd35a");if(m)say(m);save();chkAch()}
function chkAch(){for(const a of ACH){if(!P.ach[a.id]&&a.f()){P.ach[a.id]=1;P.gold+=75;notify("Achievement Unlocked",a.n+" (+75g)","#8ad4ff");sfx("quest");save()}}}
function useEgg(o){const g=o.g,d=Math.hypot(P.x-o.x,P.y-o.y);if(g.k==="combo"){if(o.i===g.seq[g.pr|0]){g.pr=(g.pr|0)+1;o.on=1;tone(520+g.pr*180,.4,"sine",.12);burst(o.x,o.y,"#8affd8",16,70);if(g.pr>=3)found(g);else say(g.w1||"The rune hums...")}else{g.pr=0;EO.forEach(q=>{if(q.g===g)q.on=0});sfx("error");say(g.w2||"The runes flicker and fade. Wrong order.")}return}
if(g.k==="dig"&&d>46)return;sfx("chest");found(g)}
function hintLine(){const pool=EGGS.filter(g=>!P.eggs[g.id]&&(g.ri===P.ri||(g.ri===-1&&P.ri===3)));if(!pool.length)return null;P.hi=((P.hi|0)+1)%pool.length;return"Rumor: "+pool[P.hi].hint}
