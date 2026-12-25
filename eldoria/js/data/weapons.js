/* Weapons, rarities and special effects */
/* ---------- weapons ---------- */
const WPD={},WLIST=[];
const _w=(id,n,cls,r,a,sp,c,anim,snd,fx,desc)=>{const w={id,n,cls,r,a,sp,c,anim,snd,fx,desc};WPD[id]=w;WLIST.push(w)};
_w("w0","Rusty Sword","warrior",0,0,1,"#d6dbe6","sword","sword",{},"Plain, dependable steel.");
_w("w1","Moonsteel Sword","warrior",1,7,.95,"#bfe0ff","sword","sword",{crit:.08},"Keen edge. +8% crit chance.");
_w("w2","Fire Blade","warrior",2,14,.95,"#ff9a4a","flame","fire",{burn:1},"Sets enemies ablaze.");
_w("w3","Ice Sword","warrior",2,16,1,"#9fe0ff","ice","ice",{slow:1},"Chills foes, slowing them.");
_w("w4","Dual Blades","warrior",3,20,.7,"#e6e6ff","dual","dual",{dbl:1},"Strikes twice, very fast.");
_w("w5","Dragon Slayer","warrior",4,38,1.15,"#ff6a3a","great","heavy",{boss:.35,cleave:1},"+35% vs bosses, wide cleave.");
_w("w6","Legendary Crystal Sword","warrior",5,58,.9,"#9fe0ff","crystal","crystal",{ls:.08,crit:.1,aoe:1},"Lifesteal, crit and shockwave.");
_w("m0","Apprentice Staff","mage",0,0,1,"#8fb0ff","staff","staff",{},"A simple focus for bolts.");
_w("m1","Fire Staff","mage",1,8,1,"#ff8a3a","staffF","fire",{burn:1},"Burning bolts.");
_w("m2","Ice Staff","mage",2,12,1,"#9fe0ff","staffI","ice",{slow:1},"Freezing bolts slow foes.");
_w("m3","Lightning Staff","mage",2,16,.9,"#ffe85a","staffL","bolt",{chain:2},"Arcs to 2 nearby foes.");
_w("m4","Shadow Wand","mage",3,20,.7,"#b36bff","wand","shadow",{ls:.08},"Fast casts that drain life.");
_w("m5","Ancient Arcane Staff","mage",4,36,.95,"#6affd8","staffA","arcane",{pierce:1,aoe:1},"Piercing, exploding bolts.");
_w("m6","Legendary Heart Staff","mage",5,56,.85,"#ff6aa8","staffH","heart",{chain:2,aoe:1,ls:.06,crit:.1},"Chain, blast, lifesteal.");
_w("r0","Wooden Bow","ranger",0,0,1,"#c8a46a","bow","bow",{},"A hunter's first bow.");
_w("r1","Hunter Bow","ranger",1,6,.95,"#8fd08a","bow","bow",{crit:.1},"+10% crit chance.");
_w("r2","Fire Bow","ranger",2,12,.95,"#ff8a3a","bowF","fire",{burn:1},"Flaming arrows.");
_w("r3","Ice Bow","ranger",2,14,1,"#9fe0ff","bowI","ice",{slow:1},"Frost arrows slow foes.");
_w("r4","Crossbow","ranger",3,24,1.25,"#d6c08a","xbow","xbow",{pierce:1},"Heavy bolts pierce enemies.");
_w("r5","Dragon Bow","ranger",4,38,.95,"#ff6a3a","bowD","dbow",{burn:1,pierce:1,boss:.25},"Piercing flame, +25% vs bosses.");
_w("r6","Legendary Crystal Bow","ranger",5,56,.8,"#9fe0ff","bowC","cbow",{crit:.15,pierce:1,aoe:1},"Crit, pierce, and burst.");
_w("x1","Whisker Blade","any",3,15,.85,"#ffb3e6","sword","crystal",{crit:.12},"Purrs when it crits. A secret of the forest.");
_w("x2","Phantom Edge","any",3,18,.8,"#cfd8ff","dual","shadow",{ls:.06,crit:.08},"A gift from the untouched fallen.");
const FIST={id:null,n:"Bare Fists",a:0,sp:1,c:"#f1c9a0",fx:{},r:0,anim:"fist",snd:"sword",cls:"any",desc:"Nothing equipped."};

/* Insane Mode is an optional armory, not a new hero class or difficulty. */
_w('gun_p','Insane Pistol','any',1,9,1,'#f4d28a','pistol','xbow',{},'Insane Mode: precise semi-automatic pistol. Hold fire to repeat; 8-round magazine, automatic reload.');
_w('gun_ak','Insane AK-47','any',3,15,1,'#ffbc69','ak47','xbow',{},'Insane Mode: automatic rifle, 24-round magazine. Lower damage per bullet; reload leaves you exposed.');
_w('gun_bz','Insane Bazooka','any',4,26,1,'#b8e88a','bazooka','explode',{},'Insane Mode: one slow rocket, then a long reload. Blast hits nearby foes; keep moving.');
_w('gun_sg','Insane Shotgun','any',2,14,1,'#ffa876','shotgun','heavy',{},'Insane Mode: five pellets, 4-shell magazine. Strong up close; spread loses range.');
const GUNS={gun_sg:{mag:4,reload:1.9,cd:.9,m:.28,sp:480},gun_p:{mag:8,reload:1.35,cd:.48,m:.95,sp:620},gun_ak:{mag:24,reload:2.1,cd:.15,m:.32,sp:680},gun_bz:{mag:1,reload:2.8,cd:1.1,m:2.3,sp:250}};
