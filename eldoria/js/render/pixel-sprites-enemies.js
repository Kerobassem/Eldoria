/* ================= PIXEL SPRITES: ENEMIES (ASCII, 1 char = 1 art pixel) =================
   B / C are auto-shaded body colours; see pixel-engine.js for the key legend.
   Front-view creatures are mirrored with pxS (even) / pxM (odd, centre column included).
   Side-view creatures face RIGHT; the renderer flips them toward the player. */

/* ---------- FOREST SLIME: gooey blob, half-dissolved skull inside, needle teeth ---------- */
PXS.slime={fps:3,rows:pxS([
"..........",
"......BBBB",
"....BBBBBB",
"...BBBBBBB",
"..BBBBBBBB",
".BBBBBBBBB",
".BBBBEEBBB",
".BBBBEeBBB",
".BBBBBBBBB",
"BBBBkkkkkk",
"BBBkWkWkWk",
"BBBkkWkWkk",
"BBBBkkkkBB",
"BBBwwBBBBB",
"BBBwkwBBBB",
"BBBBwBBBBB",
".BBBBBBBBB",
"..DDDDDDDD",
]),alt:{at:15,rows:pxS([
"BBBBBwBBBB",
"BBBBBBBBBB",
"BBBBBBBBBB",
".DDDDDDDDD",
])}};

/* ---------- WOLF (side view, faces right): maned back, red eye, bared fangs ---------- */
PXS.wolf={fps:6,rows:[
"..................B..B......",
".................BBB.BB.....",
"..........AAAAA..BBBBBBB....",
"....B....AAAAAAABBBBBBBBB...",
"...BB...AAAAAAABBBBBBBeEBB..",
"..BBB..BBBBBBBBBBBBBBBBBBBB.",
"..BBBBBBBBBBBBBBBBBBBBBkkkk.",
"...BBBBBBBBBBBBBBBBBBBBkWkWk",
"....BBBBBBBBBBBBBBBBBBBBkkkk",
".....BBBBBBBBBBBBBBBBBBBBBB.",
".....BBBBBBBBBBBBBBBBBBBB...",
".....BB.BBBBBBBBBBBBB.BB....",
".....BB..BB.....BB..BB......",
"....BBB..BB.....BB..BBB.....",
"....BBB..BBB....BBB.BBB.....",
"....kkk..kkk....kkk.kkk.....",
],alt:{at:11,rows:[
".....BBBBBBBBBBBBBBBB.......",
"......BB.BB....BB..BB.......",
"......BBB.BBB..BB..BBB......",
".....BBB...BB..BBB.BB.......",
".....kkk...kk..kkk.kk.......",
]}};

/* ---------- SKELETON BASE (front view, 20x21) ---------- */
const SKH=[
"....BBBB",
"..BBBBBB",
"..BkkkBB",
"..BkEkBB",
"..BkkkBB",
"..BBBBBk",
"...BkBkB",
"....BBBB",
".BBBBBBB",
"B.BkBkBB",
"B.BBBBBB",
"B.BkBkBB",
"B..BBBBB",
"BB..BkBB",
"....BBBB",
"...BBBBB",
"...BB...",
"...BB...",
"...Bk...",
"..BBB...",
"..BBB...",
];
const SKA=[ /* walk frame: legs close together */
"....BB..",
"....BB..",
"....Bk..",
"...BBB..",
"...BBB..",
];
const skelBase=()=>pxPadR(pxPad(pxS(SKH),2),2);
const skelAlt=()=>({at:16,rows:pxPadR(pxPad(pxS(SKA),2),2)});

/* CORRUPTED HUSK: rotted rags, rusty cleaver */
PXS.skel={fps:4,pal:{M:"#9a6a3a",N:"#c88a50",m:"#5a3a1a",Y:"#6b4a2e",y:"#3c2a1a",E:"#ffb030"},
rows:pxOv(pxOv(skelBase(),17,3,[
"NN",
"NM","NM","NM","NM","NM","mM","mM",
"YY","y"]),5,13,[
"YYYYYYYYYY",
"YyYYYyYYYY",
"Y.YYy.YYYy",
".y..Y..y..",
]),alt:skelAlt()};

/* FROZEN SKELETON: ice-blue bones, crystal shoulders, frost crown */
PXS.fskel={fps:4,pal:{E:"#6fe8ff",e:"#e8ffff",A:"#9fe8ff",a:"#4a98b8",g:"#e8ffff"},
rows:pxOv(skelBase(),0,0,[
"",
"       g g g g",
"       a a a a",
]).map((r,i)=>r),alt:skelAlt()};
PXS.fskel.rows=pxOv(PXS.fskel.rows,2,7,[
"  g  ","  A  ","  a  "]);
PXS.fskel.rows=pxOv(PXS.fskel.rows,15,7,[
"  g  ","  A  ","  a  "]);
PXS.fskel.rows=pxOv(PXS.fskel.rows,4,0,[
"A A A A A A A A".replace(/ /g,"")+"",
]);

/* SKELETON WARRIOR: horned iron helm, round shield, notched longsword */
PXS.skelw={fps:4,pal:{B:"#d8d4bc",E:"#ff4030",e:"#ffd0a0",M:"#7a8aa8",N:"#b8c8e0",m:"#3a4658",Y:"#c8a84a",y:"#7a6020"},
rows:pxOv(pxOv(pxOv(skelBase(),3,0,[
"W        W",
"WW      WW",
" Wmmmmmmmm",
]),0,9,[
"mmmmm",
"mMMMm",
"mMYMm",
"mMMMm",
" mmm ",
]),17,2,[
"NN",
"NN","NM","NM","NM","NM","NM","mM",
"YYY"," y"]),alt:skelAlt()};

/* ---------- ICE WOLF: pale fur, ice-spine crest, frost breath ---------- */
PXS.iwolf={fps:6,pal:{E:"#6fe8ff",e:"#ffffff",A:"#dff4ff",a:"#7ab8e0",g:"#ffffff"},rows:[
"..................g..g......",
"...........g.g...BBB.BB.....",
"..........gAgAg..BBBBBBB....",
"....B.....AaAaAaBBBBBBBBB...",
"...BB...gAAAAAAABBBBBBBeEBB.",
"..BBB..BBBBBBBBBBBBBBBBBBBB.",
"..BBBBBBBBBBBBBBBBBBBBBkkkk.",
"...BBBBBBBBBBBBBBBBBBBBkWkWk",
"....BBBBBBBBBBBBBBBBBBBBkkkk",
".....BBBBBBBBBBBBBBBBBBBBBB.",
".....BBBBBBBBBBBBBBBBBBBB...",
".....BB.BBBBBBBBBBBBB.BB....",
".....BB..BB.....BB..BB......",
"....BBB..BB.....BB..BBB.....",
"....BBB..BBB....BBB.BBB.....",
"....kkk..kkk....kkk.kkk.....",
],alt:{at:11,rows:[
".....BBBBBBBBBBBBBBBB.......",
"......BB.BB....BB..BB.......",
"......BBB.BBB..BB..BBB......",
".....BBB...BB..BBB.BB.......",
".....kkk...kk..kkk.kk.......",
]}};

/* ---------- KNIGHT FAMILY: shared armoured body (rows 8-23), unique heads + kit ---------- */
const KBODY=[
".BBBBBBBB",
"BBBBBBBBB",
"BBKBBBBBB",
"BBKBBBBAA",
"BBKBBBBAA",
"MMKBBBBBB",
"MMKBBBBBB",
".mKBBBBBB",
"..KYyYYYY",
"..KBBBBBB",
"...BBBkBB",
"...BBBBBB",
"....BBBB.",
"....BMMB.",
"....BBBB.",
"...KKKKK.",
];
const KALT=[ /* legs apart */
"...BBBB..",
"...BMMB..",
"...BBBB..",
"..KKKKK..",
];
const knight=(head,padL,padR)=>pxPadR(pxPad(pxS(head.concat(KBODY)),padL||2),padR||2);
const knightAlt=(padL,padR)=>({at:20,rows:pxPadR(pxPad(pxS(KALT),padL||2),padR||2)});
/* sword in the right hand, shield on the left (ox are for the default 2/2 padding) */
const SWORD=[
"NN","NN","NM","NM","NM","NM","NM","NM","mM","YY","y"];

/* DARK KNIGHT: horned great-helm, red slit, black plate, notched sword and tower shield */
PXS.dknight={fps:4,pal:{W:"#c9bfa8",E:"#ff3a2a",e:"#ffd0b0",A:"#7a1020",M:"#5a5a6a",N:"#b8bcc8",m:"#2a2a34",Y:"#8a6a30",y:"#4a3818"},
rows:pxOv(pxOv(knight([
"..W......",
"..WW.BBBB",
"...WBBBBB",
"....BEkkk",
"....BBBBB",
"....BBkBk",
".....BBBB",
"..BBBBBBB",
]),20,5,SWORD),0,9,[
"MMMM",
"MAAM",
"MAAM",
"MARM",
"MAAM",
" MM ",
]),alt:knightAlt()};

/* CURSED WARRIOR: tattered hood, golden death-mask, dead-god sigil, curved blade */
PXS.curse={fps:4,pal:{E:"#7affd0",e:"#e0fff0",A:"#5a4a2a",a:"#2a2010",Y:"#f0c04a",y:"#8a6a1a",M:"#7a6a4a",N:"#d8c898",m:"#3a2f1c"},
rows:pxOv(knight([
"....AAAAA",
"...AAAAAA",
"...AYYYYY",
"...AYkEYY",
"...AYYYYY",
"...AYYkkY",
"....AYYYY",
"..AAAAAAA",
]),20,2,[
"  NN",
" NNM",
"NNM ",
"NMM ",
"NM  ",
"YM  ",
"yM  ",
"y   ",
"    ",
"YY  ",
"y   "]),alt:knightAlt()};

/* DROWNED WARRIOR: kelp-draped, barnacle-crusted helm, trident */
PXS.drown={fps:4,pal:{E:"#7affd0",e:"#e0fff0",A:"#2f6a4a",a:"#173626",g:"#6aa888",M:"#8aa89a",N:"#cfe8dc",m:"#3a584c",Y:"#c8a860",y:"#6a5428"},
rows:pxOv(pxOv(knight([
"...A.A.A.",
"..AAAAAAA",
"..AaBBBBB",
"..ABEkkkk",
"..ABBBBBB",
"..AaBBkBk",
"...AAABBB",
"..AAaAAAA",
]),20,0,[
"M M M",
"M M M",
"MMMMM",
" MM  ",
" MM  ",
" MM  ",
" MM  ",
" MM  ",
" MM  ",
" mm  ",
" mm  ",
" mm  "]),3,14,[
"AA",
"aA",
"A",
"a"]),alt:knightAlt()};

/* HAUNTED KNIGHT: spectral cyan visor, tattered cape, broken crest, ghost-flame sword */
PXS.hknight={fps:4,pal:{E:"#6fe8ff",e:"#ffffff",A:"#3a4a6a",a:"#1c2438",g:"#9ad8ff",Q:"#6fe8ff",q:"#ffffff",M:"#7a8aa8",N:"#c8d8f0",m:"#2c3850",Y:"#8aa0d0",y:"#44587f"},
rows:pxOv(pxOv(knight([
"....gg...",
"....BBBBB",
"...BBBBBB",
"...BEkkkk",
"...BBBBBB",
"...BBkBkB",
"....BBBBB",
"..BBBBBBB",
],2,4),22,1,[
"QQ",
"qQ",
"qQ",
"QQ",
"NN","NN","NM","NM","NM","mM","YY","y"]),0,12,[
"aA",
"AA",
"aAA",
"AAA",
"aAAa",
" AAA",
" aAa",
"  aA",
"   a"]),alt:knightAlt(2,4)};

/* SKY GUARDIAN: golden-winged marble sentinel, crowned helm, thunder core */
PXS.skyg={fps:5,pal:{E:"#ffffff",e:"#ffe85a",A:"#ffe85a",a:"#b89a1a",g:"#fff6c0",Y:"#ffe85a",y:"#b89a1a",M:"#f0e8b0",N:"#ffffff",m:"#a89a60",Q:"#ffe85a",q:"#ffffff"},
rows:(()=>{const body=knight([
"..A.A.A..",
"..AAAAA..",
"...BBBBBB",
"...BEkkkk",
"...BBBBBB",
"...BBkBkB",
"....BBBBB",
"..BBBBBBB",
],11,11);const w=body[0].length;
const wings=pxPaint(w,body.length,a=>{a.sym(true);
 a.poly([[11,8],[2,2],[0,6],[3,9],[1,13],[5,15],[3,19],[9,18],[11,14]],"A");
 a.poly([[11,9],[4,5],[3,8],[8,11]],"g");
 for(const [x,y] of [[2,6],[3,9],[2,13],[4,15]])a.put(x,y,"a")});
return body.map((r,y)=>r.split("").map((c,x)=>c==="."?wings[y][x]:c).join(""))})(),
alt:knightAlt(11,11)};

/* SHADOW WARRIOR: void-black plate, amethyst horns & edges, razor claws, wraith blade */
PXS.shadw={fps:5,pal:{E:"#e08aff",e:"#ffffff",A:"#8a3ab0",a:"#3a1458",g:"#c86aff",W:"#b36bff",M:"#4a2a6a",N:"#a86aff",m:"#1a0a28",Y:"#6a2a8a",y:"#2a0a3a",Q:"#c86aff",q:"#ffffff"},
rows:pxOv(pxOv(knight([
".W.....W.",
".WW...WWB",
"..WWBBBBB",
"...BEkkkk",
"...BBBBBB",
"...BBkWkW",
"....BBBBB",
"..BBBBBBB",
]),20,5,[
"gg","NN","NA","NA","NA","NA","NA","NA","aA","Y"]),0,12,[
"WWW",
"W W",
"W  "]),alt:knightAlt()};
PXS.shadw.rows=pxOv(PXS.shadw.rows,19,12,[
"WWW",
"W W",
"  W"]);

/* ---------- SNOW MONSTER: shaggy yeti with icicle horns and a maw of ice fangs ---------- */
PXS.snowm={fps:3,pal:{E:"#6fe8ff",e:"#ffffff",A:"#cfe8ff",a:"#7ab0d8",g:"#ffffff",D:"#a8c8e8",S:"#6e92b8",L:"#ffffff"},rows:pxS([
"..g.........",
"..gg........",
"..AgBB......",
"..AaBBBBBBBB",
"...BBBBBBBBB",
"...BBkkBBBBB",
"..BBkEEkBBBB",
"..BBBkkBBBBB",
".BBBBBBBBBBB",
"BBBBkkkkkkkk",
"BBBkWkWkWkWk",
"BBBkkWkWkWkk",
"BBBBkkkkkkkk",
"BBBBBBBBBBBB",
"BBBBBBBBBBBB",
"BkBBBBBBBBBB",
"BBBBBBBBBBBB",
".BBBBBBBBBBB",
".BBBBBB.BBBB",
".BBBB....BBB",
"..BBB.....BB",
"..kkk......k",
]),alt:{at:18,rows:pxS([
".BBBBBBBBBBB",
".BBB....BBBB",
"..BBB....BBB",
"..kkk.....kk",
])}};

/* ---------- DEMON: horned fiend with bat wings, flame crest, talons ---------- */
PXS.demon={fps:8,pal:{E:"#ffee66",e:"#ffffff",A:"#ff8a2a",a:"#a8381a",g:"#ffd35a",C2:"#7a1a22",W:"#e8d8b8",Q:"#ff8a2a",q:"#ffe28a"},C2:"#7a1a22",rows:pxS([
"..........Q",
"......W..QQ",
"......WWBBQ",
".C....WBBBB",
".CC...BBBBB",
".CCC..BBkEB",
".CCCCCBBBBB",
".CCCCCCBBkW",
"CCCCCCCBBBB",
"CCCCCCCCBBB",
"CCkCCCCBBBB",
"CC.kCCCBBBB",
"C...kCCBBBB",
"C....CCCBBB",
".....C..BBB",
"..........B",
"..........A",
]),alt:{at:2,rows:pxS([
"......WWBBQ",
"C.....WBBBB",
"CC....BBBBB",
"CCC...BBkEB",
"CCCC..BBBBB",
"CCCCCCBBBkW",
"CCCCCCCBBBB",
".CCCCCCCBBB",
".CkCCCCBBBB",
"..CkCCCBBBB",
"...CkCCBBBB",
"....CCCCBBB",
".....C..BBB",
"..........B",
"..........A",
])}};

/* ---------- SHADOW CREATURE: hooded wraith, void face, ragged cloak ---------- */
PXS.shade={fps:4,pal:{E:"#e08aff",e:"#ffffff",A:"#2a1a4a",a:"#120a24",W:"#c8a0ff"},rows:pxPad(pxPadR(pxS([
"........B",
".......BB",
"......BBB",
".....BBBB",
"....BBBBB",
"....BBBBB",
"...BAkkkk",
"...BkEEkk",
"...BkkkkK",
"...BBkWkW",
"..BBBBBBB",
".BBBBBBBB",
"WBBBBBBBB",
"WWBBBBBBB",
"BBBBBBBBB",
"BBBBBBBBB",
"BBBBBBBBB",
"BB.BBBB.B",
"B...BB...",
"....B....",
]),2),2),alt:{at:17,rows:pxPad(pxPadR(pxS([
"BBBBBBBBB",
"B.BBBB.BB",
"....BB..B",
".....B...",
]),2),2)}};

/* ---------- SCORPION (side view): armoured, hooked stinger, snapping claws ---------- */
const scorpF=ph=>pxPaint(28,18,a=>{
 a.ell(10,11,6,3,"B");a.ell(17,10,4,3,"B");
 a.put(18,7,"E");a.put(20,7,"E");
 /* tail arching over the back */
 a.line(4,11,2,8,"B",2);a.line(2,8,2,4,"B",2);a.line(2,4,5,1,"B",2);a.line(5,1,10,0,"B",2);a.line(10,0,14,2,"B",2);a.line(14,2,15,5,"B",2);
 a.poly([[14,5],[17,8],[15,9],[13,6]],"R");a.put(16,9,"Q");
 for(let i=0;i<4;i++)a.put(8+i*3,9,"D");
 /* claws */
 const o=ph?1:0;
 a.line(21,9,23,8-o,"A",2);a.ell(25,7-o,2,2,"A");a.put(26,7-o,".");a.put(27,6-o,".");a.put(26,6-o,"W");
 a.line(21,11,23,12+o,"A",2);a.ell(25,13+o,2,2,"A");a.put(26,13+o,".");a.put(27,14+o,".");a.put(26,14+o,"W");
 /* legs */
 for(let i=0;i<4;i++){const x=8+i*3,j=(i+ph)%2;a.line(x,13,x+(j?-2:1),15,"k");a.line(x+(j?-2:1),15,x+(j?-3:2),17,"k")}
});
PXS.scorp={fps:6,pal:{E:"#ff3a2a",A:"#a87a3a",W:"#f2ece0"},rows:scorpF(0),alt:{at:0,rows:scorpF(1)}};

/* ---------- SAND MONSTER: dune-mound with plated shell, claws, swallowed skulls ---------- */
PXS.sandm={fps:3,pal:{E:"#ff4a2a",e:"#ffe0a0",A:"#b89a5a",a:"#7a6430",W:"#f2ece0",w:"#b8aa88"},rows:pxPad(pxPadR(pxS([
"..........",
"......AAAA",
"....AAAAAA",
"...AaAAaAA",
"..BBBBBBBB",
".BBBBBBBBB",
".BBBkkBBBB",
"BBBkEEkBBB",
"BBBBkkBBBB",
"BBBBBBBBBB",
"BBkkkkkkkk",
"BkWkWkWkWk",
"BBkWkWkWkk",
"BBBkkkkkkk",
"BWwBBBBBBB",
"BwkBBBBwBB",
"BBBBBBWkWB",
"BBBBBBBwBB",
".BBBBBBBBB",
"..DDDDDDDD",
]),2),2),alt:{at:17,rows:pxPad(pxPadR(pxS([
"BBBBBBBwBB",
"BBBBBBBBBB",
".BBBBBBBBB",
"DDDDDDDDDD",
]),2),2)}};

/* ---------- SEA CREATURE (side view): anglerfish with a living lantern and a mouth full of needles ---------- */
const seaF=ph=>pxPaint(26,20,a=>{
 a.ell(13,12,9,6,"B");
 a.poly([[5,12],[0,6+ph],[1,12],[0,18-ph]],"A");           /* tail fin */
 a.poly([[11,6],[14,2],[17,6]],"A");                          /* dorsal */
 a.poly([[11,17],[13,20],[16,17]],"A");
 /* lantern stalk */
 a.line(18,7,19,3,"A");a.line(19,3,23,2,"A");a.line(23,2,24,4,"A");
 a.ell(24,6,1,1,"Q");a.put(24,5,"q");a.put(24,6,"q");
 a.put(21,10,"W");
 a.ell(20,9,2,2,"W");a.put(20,9,"k");a.put(20,8,"E");
 /* maw */
 a.poly([[17,12],[25,11],[25,17],[17,16]],"k");
 for(let i=0;i<4;i++){a.put(18+i*2,12,"W");a.put(18+i*2,13,"W");a.put(19+i*2,16,"W");a.put(19+i*2,15,"W")}
 a.line(8,10,8,15,"D");a.line(10,9,10,16,"D");
});
PXS.seacr={fps:5,pal:{E:"#ff4a6a",Q:"#7af0ff",q:"#e8ffff",A:"#2a7a96",W:"#f2fafc"},rows:seaF(0),alt:{at:0,rows:seaF(1)}};

/* ---------- SHARK (side view): ridge of fins, rows of teeth, dead black eye ---------- */
const sharkF=ph=>pxPaint(34,17,a=>{
 a.ell(17,9,14,5,"B");a.poly([[29,9],[34,10],[29,13]],"B");
 a.poly([[3,9],[0,3+ph],[5,8]],"B");a.poly([[3,9],[0,15-ph],[6,11]],"B");   /* tail */
 a.poly([[14,5],[19,0],[22,5]],"D");                                          /* dorsal */
 a.poly([[18,13],[15,17],[22,13]],"D");
 a.ell(18,11,10,2,"W");                                                       /* belly */
 a.put(26,7,"E");a.put(27,7,"E");a.put(26,6,"k");a.put(27,6,"k");
 for(let i=0;i<3;i++)a.line(21+i,6,21+i,9,"D");
 a.poly([[24,11],[33,11],[30,13],[25,13]],"k");
 for(let i=0;i<5;i++){a.put(25+i*2,11,"W");a.put(26+i*2,12,"W");a.put(25+i*2,13,"W")}
});
PXS.shark={fps:5,pal:{E:"#ff3a2a",W:"#f2f6fa"},rows:sharkF(0),alt:{at:0,rows:sharkF(1)}};

/* ---------- DRAGONLING (side view): wings half-open, curved horns, ember in the throat ---------- */
const dlF=ph=>pxPaint(28,20,a=>{
 a.ell(12,13,7,4,"B");a.ell(20,9,4,3,"B");a.poly([[22,10],[27,11],[27,13],[22,13]],"B");
 a.poly([[18,5],[16,2],[21,4]],"W");a.poly([[22,5],[22,1],[24,5]],"W");
 a.put(22,8,"E");a.put(23,8,"E");a.put(26,13,"Q");a.put(25,12,"W");a.put(24,12,"W");
 /* tail */
 a.line(6,13,2,12,"B",2);a.line(2,12,0,9,"B",2);a.poly([[0,8],[2,7],[1,10]],"A");
 /* wing */
 a.poly([[10,10],[5+ph,2],[9,5],[12+ph,0],[14,6],[17+ph,3],[16,10]],"A");
 a.line(10,10,5+ph,2,"a");a.line(11,10,12+ph,0,"a");a.line(13,10,17+ph,3,"a");
 /* legs */
 a.rect(9,16,2,3,"B");a.rect(16,16,2,3,"B");a.rect(8+ph,19,3,1,"k");a.rect(15+ph,19,3,1,"k");
 a.line(14,8,18,8,"A");
});
PXS.dling={fps:6,pal:{E:"#ffee66",Q:"#ff8a2a",A:"#ffb03a",a:"#a8481a",W:"#f2ece0"},rows:dlF(0),alt:{at:0,rows:dlF(1)}};

/* ---------- FIRE CREATURE: living wildfire with a screaming face ---------- */
const fireF=ph=>pxPaint(20,24,a=>{
 a.sym(true);
 a.ell(9.5,15,6.5,6,"B");
 a.poly([[3,14],[2+ph,6],[6,11],[7,3],[9.5,9]],"B");
 a.poly([[16,14],[17-ph,6],[13,11],[12,3],[10,9]],"B");
 a.poly([[7,15],[9.5,5+ph],[12,15]],"B");
 a.ell(9.5,16,4,4,"A");a.poly([[7,16],[9.5,9],[12,16]],"A");
 a.rect(5,13,3,2,"k");a.put(6,14,"e");a.put(7,13,"E");
 a.rect(8,19,4,1,"k");a.put(9,20,"k");a.put(10,20,"k");a.put(8,19,"W");a.put(11,19,"W");
 a.put(2,10-ph,"q");a.put(17,8+ph,"q");
});
PXS.firec={fps:8,pal:{E:"#ffffff",e:"#ffffff",A:"#ffd35a",W:"#fff6d0"},rows:fireF(0),alt:{at:0,rows:fireF(1)}};

/* ---------- LAVA MONSTER: cooled-basalt golem split by glowing magma, spiked back ---------- */
PXS.lavam={fps:3,C2:"#2e1c18",pal:{Q:"#ff8a2a",q:"#ffe08a",E:"#ffe08a",e:"#ffffff",A:"#3a1a0a",a:"#1a0a04"},rows:pxPad(pxPadR(pxS([
".A.....AA.",
".AA..A.AA.",
"..CCCCCCCC",
"..CCCCCCCC",
".CCCCCCCCC",
".CCQCCCCCC",
"CCCCQkkkkC",
"CCCCqkEEkC",
"CCCCCkkkkC",
"CCQCCCCCCC",
"CCQQCkkkkk",
"CCCQCkQqQq",
"CCCCCkQQQQ",
"CCQCCCCCCC",
"CQQCCCCQCC",
"CCQCCCCQQC",
"CCCCCCCCQC",
".CCCCCCCCC",
"..CCCC.CCC",
"..kkk...kk",
]),2),2),alt:{at:17,rows:pxPad(pxPadR(pxS([
".CCCCCCCCC",
"..CCC.CCCC",
"..CCC..CCC",
"..kkk...kk",
]),2),2)}};

/* ---------- GHOST: pale drowned spectre, hollow sockets, wailing mouth ---------- */
const ghostBase=[
"....BBBBB",
"..BBBBBBB",
".BBBBBBBB",
".BBBBBBBB",
"BBBkkkBBB",
"BBkkkkBBB",
"BBkkEkBBB",
"BBkkkkBBB",
"BBBBBBBBB",
"BBBBBkkkk",
"BBBBkkkkk",
"BBBBkkkkk",
"BBBBBkkkk",
"BBBBBBBBB",
"BBBBBBBBB",
".BBBBBBBB",
".BBBBBBBB",
];
PXS.ghost={fps:4,pal:{E:"#bfe0ff",e:"#ffffff",D:"#8aa4d8",S:"#5c78b0"},rows:pxPad(pxPadR(pxS(ghostBase.concat([
"BB.BBBB.B",
"B...BB..B",
"....B....",
])),2),2),alt:{at:17,rows:pxPad(pxPadR(pxS([
"BBBB.BBBB",
"B.BB...BB",
"...B....B",
])  ,2),2)}};

/* ---------- FLYING MONSTER: eight-eyed moth-bat with antennae and a hooked beak ---------- */
const flyF=ph=>pxPaint(30,22,a=>{
 a.sym(true);
 a.ell(14.5,11,4,6,"B");
 a.ell(14.5,5,3,3,"B");
 a.line(12,3,9,0,"A");a.put(9,0,"g");
 a.poly([[11,9],[1,2+ph*3],[2,8],[0,12+ph*2],[5,14],[10,15]],"C");
 a.line(11,9,1,2+ph*3,"A");a.line(11,10,0,12+ph*2,"A");
 a.put(13,5,"E");a.put(12,4,"E");a.put(13,4,"k");
 a.put(14,7,"W");a.put(14,8,"W");
 a.put(12,10,"k");a.put(13,12,"k");
 a.line(12,17,11,20,"k");a.line(13,17,14,21,"k");
});
PXS.flyer={fps:9,C2:"#5a2a88",pal:{E:"#ff4a8a",A:"#c86aff",a:"#6a2a98",g:"#f0c8ff",W:"#f2ece0"},rows:flyF(0),alt:{at:0,rows:flyF(1)}};

/* ---------- LIGHTNING CREATURE: a living thunderhead, hair of sparks, white-hot jagged body ---------- */
const lightF=ph=>pxPaint(22,26,a=>{
 a.sym(true);
 a.ell(10.5,13,6,8,"B");
 a.poly([[10,0],[7,8],[10,8],[6,16],[10,15],[8,25],[14,13],[11,13],[15,4],[12,4]],"A");
 a.ell(10.5,8,4,4,"B");
 a.rect(7,7,3,2,"k");a.put(8,7,"E");a.put(9,7,"e");a.rect(8,12,4,1,"k");a.put(9,13,"W");a.put(11,13,"W");
 a.line(2,4+ph,5,8,"q");a.line(1,12,5,14+ph,"q");a.line(3,19-ph,6,16,"q");
 a.put(1,4+ph,"Q");a.put(0,12,"Q");a.put(2,19-ph,"Q");
});
PXS.lightc={fps:10,pal:{E:"#ffffff",e:"#ffffff",A:"#fff6c0",a:"#c8a81a",Q:"#fff6a0",q:"#ffffff",D:"#c8a81a",S:"#8a6a10",L:"#fff6a0"},rows:lightF(0),alt:{at:0,rows:lightF(1)}};

/* ---------- CORRUPTED ECHO: a fractured, torn copy of the hero, hollow white eyes, dripping glitch ---------- */
PXS.echo={fps:5,pal:{E:"#ffffff",e:"#ffffff",A:"#c86aff",a:"#3a1458",g:"#f0c8ff",Q:"#c86aff",W:"#e8d0ff"},rows:pxPad(pxPadR(pxS([
"........g.",
".......BBB",
"......BBBB",
".....BBBBB",
".....BEkkk",
".....BkEkk",
".....BBkkk",
".....BBkWk",
"......BBBB",
"...BBBBBBB",
"..BBBBBBBB",
".BBBBBBBBB",
"BBABBBBBBB",
"BBBBBBBBBB",
"WBBBBBBBBB",
"WWBBBBBBAB",
".BBBBBBBBB",
".BBBBBBBBB",
"..BBBBBBBB",
"..BBBABBBB",
"..BB.BBBBB",
"..B..BB.BB",
"..B...B..B",
"..a...a...",
]),2),2),alt:{at:20,rows:pxPad(pxPadR(pxS([
"..BBBBBBBB",
"..BB.B.BBB",
"..B...B.BB",
"..a....a.a",
]),2),2)}};

/* ---------- VOID BEAST (side view): spined hound torn from the void, five eyes, violet fissures ---------- */
const voidF=ph=>pxPaint(32,22,a=>{
 a.ell(14,12,10,5,"B");a.ell(24,9,5,4,"B");a.poly([[26,11],[31,12],[31,14],[26,14]],"B");
 /* back spines */
 for(let i=0;i<6;i++){const x=6+i*3;a.poly([[x,8],[x+1,2+(i%2)*2],[x+2,8]],"A")}
 a.poly([[22,5],[20,0],[25,4]],"W");a.poly([[26,5],[28,0],[28,6]],"W");
 /* eyes */
 a.put(24,8,"E");a.put(25,8,"E");a.put(27,9,"E");a.put(22,10,"E");a.put(21,7,"E");a.put(23,6,"e");
 /* jaw & fangs */
 a.poly([[26,13],[31,13],[30,15],[26,15]],"k");
 for(let i=0;i<3;i++){a.put(27+i*2,13,"W");a.put(27+i*2,14,"W");a.put(28+i*2,15,"W")}
 /* fissures */
 a.line(8,10,12,12,"Q");a.line(12,12,11,15,"Q");a.line(17,9,19,13,"Q");
 /* tail */
 a.line(5,10,1,6,"B",2);a.line(1,6,0,3,"B",2);a.poly([[0,2],[2,1],[1,4]],"A");
 /* legs */
 a.line(8,15,7+ph*2,20,"B",2);a.line(11,16,12-ph*2,20,"B",2);a.line(18,16,17+ph*2,20,"B",2);a.line(21,15,22-ph*2,20,"B",2);
 a.rect(5+ph*2,20,4,2,"k");a.rect(10-ph*2,20,4,2,"k");a.rect(15+ph*2,20,4,2,"k");a.rect(20-ph*2,20,4,2,"k");
});
PXS.sbeast={fps:6,pal:{E:"#ff6af0",e:"#ffffff",A:"#6a2a8a",Q:"#c86aff",W:"#e8d0ff"},rows:voidF(0),alt:{at:0,rows:voidF(1)}};
