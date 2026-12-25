/* ================= TUTORIAL ================= */
/* First-minutes guided hints. Steps advance when the player performs the action.
   P.tut: 0..N-1 active step, -1 = done (default for old saves). */
const TUTS=[
{id:"move",h:()=>"Move: "+kbLabel(kbBind("up"))+kbLabel(kbBind("left"))+kbLabel(kbBind("down"))+kbLabel(kbBind("right"))+" / arrow keys"+(isConsoleActive()?" / left stick":"")},
{id:"jump",h:()=>"Jump: "+kbLabel(kbBind("jump"))+(isConsoleActive()?" / Jump":"")+" - hop over hazards and water edges"},
{id:"attack",h:()=>"Attack: "+kbLabel(kbBind("attack"))+(isConsoleActive()?" / Strike":"")+" - chain 3 hits for a finisher. Right click / Alt: secondary attack (mana, 2s)."},
{id:"kill",h:()=>"Defeat a monster - they drop gold, essence and sometimes potions"},
{id:"potion",h:()=>"Heal: "+kbLabel(kbBind("potion"))+(isConsoleActive()?" / Y":"")+" drinks a potion when hurt"},
{id:"menu",h:()=>"Menus: I Gear, K Skills, U Forge, L Bestiary - or the buttons up top"}];
function tutAdv(id){if(!P||P.tut<0||P.tut>=TUTS.length)return;if(TUTS[P.tut].id!==id)return;P.tut++;sfx("quest");
if(P.tut>=TUTS.length){P.tut=-1;P.gold+=19;notify("Tutorial Complete","You know the ropes, hero. +19g","#ffd35a");save()}}
