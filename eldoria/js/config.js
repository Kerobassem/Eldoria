/* Constants, class stats, rarity table, save keys */

/* ===================================================================
   ELDORIA v2 — NAMING NOTE
   P.ri = regionIndex   (story chapter 0-9, was "P.lv" in save v1)
   P.cl = characterLevel (hero level,        was "P.lvl" in save v1)
   Save format v2 stores them as "regionIndex" / "characterLevel";
   save v1 files are migrated automatically (see migrate()).
   =================================================================== */
let VW=960,VH=540;const T=32,MW=88,MH=64,cv=document.getElementById("cv");let ctx=cv.getContext("2d");
const SAVE_KEY="eldoria_save",SET_KEY="eldoria_settings",SAVE_V=6;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const CL={warrior:{hp:150,mp:40,atk:20,def:6,spd:105,col:"#a84d42",rng:0,cd:.4},mage:{hp:90,mp:140,atk:26,def:2,spd:100,col:"#5a6fd0",rng:1,cd:.5},ranger:{hp:110,mp:70,atk:18,def:4,spd:125,col:"#4f8a4a",rng:1,cd:.5}};
const PRE={warrior:"w",mage:"m",ranger:"r"};
const RAR=[{n:"Common",c:"#cfcfcf"},{n:"Uncommon",c:"#6fcf6a"},{n:"Rare",c:"#5aa0ff"},{n:"Epic",c:"#b36bff"},{n:"Legendary",c:"#ffb347"},{n:"Mythical",c:"#ff5a8a"}];

let SHC="rgba(0,0,0,.35)";const SHC0=SHC;
