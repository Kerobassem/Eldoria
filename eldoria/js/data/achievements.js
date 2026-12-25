/* Achievements */
/* ---------- achievements ---------- */
const eggN=()=>EGGS.filter(g=>P.eggs[g.id]).length;
const ACH=[
{id:"first",n:"First Blood",d:"Defeat your first enemy",f:()=>P.st.k>=1},
{id:"k100",n:"Monster Hunter",d:"Defeat 100 enemies",f:()=>P.st.k>=100},
{id:"k500",n:"Legend Slayer",d:"Defeat 500 enemies",f:()=>P.st.k>=500},
{id:"g1000",n:"Fat Purse",d:"Hold 1000 gold",f:()=>P.gold>=1000},
{id:"l10",n:"Seasoned",d:"Reach level 10",f:()=>P.cl>=10},
{id:"l25",n:"Veteran",d:"Reach level 25",f:()=>P.cl>=25},
{id:"b1",n:"Guardian Slain",d:"Defeat the Forest Guardian",f:()=>P.rs[0].cl},
{id:"b5",n:"Halfway There",d:"Restore 5 crystals",f:()=>P.rs.filter(r=>r.cl).length>=5},
{id:"b10",n:"Hero of Eldoria",d:"Restore all 10 crystals",f:()=>P.rs.every(r=>r.cl)},
{id:"arms",n:"Collector",d:"Own 8 weapons",f:()=>P.owned.length>=8},
{id:"smith",n:"Master Smith",d:"Max a weapon's damage upgrade",f:()=>Object.keys(P.wu).some(k=>P.wu[k].d>=10)},
{id:"skills",n:"Disciple",d:"Learn all 5 class skills",f:()=>SK[P.c].every(s=>P.sk[s.id]>0)},
{id:"e5",n:"Secret Seeker",d:"Find 5 secrets",f:()=>eggN()>=5},
{id:"e20",n:"Completionist",d:"Find every secret",f:()=>eggN()>=EGGS.length},
{id:"trav",n:"Wanderer",d:"Visit all 10 regions",f:()=>P.vis.length>=10},
{id:"end",n:"The Final Awakening",d:"Finish the story",f:()=>!!P.fl.done},
{id:"sec",n:"True Ending",d:"See the secret ending",f:()=>!!P.fl.sec},
{id:"ng1",n:"Second Dawn",d:"Begin New Game+",f:()=>(P.ng|0)>=1},
{id:"ng3",n:"Eternal Cycle",d:"Reach New Game+ 3",f:()=>(P.ng|0)>=3},
{id:"lore",n:"Scholar of Eldoria",d:"Record 15 different kinds of enemies in the Bestiary",f:()=>Object.keys(P.best||{}).filter(k=>!k.startsWith("boss_")).length>=15},
{id:"combo",n:"Relentless",d:"Reach a 10-kill combo",f:()=>CMB.best>=10}];
