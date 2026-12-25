/* ================= PIXEL SPRITES: BOSSES (painted at art-pixel resolution, 2 frames each) =================
   Each boss has its own colours (col / acc / pal) and animates with a 2-frame breathe / flap / writhe. */

/* ---- 0. FOREST GUARDIAN: gnarled treant, antlers of bone-white wood, corruption glowing in its chest ---- */
const bFG=ph=>pxPaint(56,60,a=>{a.sym(true);
 a.poly([[18,42],[11,52],[4,59],[13,59],[19,54],[24,47]],"B");a.poly([[22,46],[20,59],[27,59],[28,48]],"B");
 a.ell(27.5,34,13,13,"B");a.poly([[15,32],[9,38],[11,48],[19,45]],"B");
 a.ell(12,27,6,5,"B");a.line(10,30,7,41,"B",5);a.line(7,41,6,49+ph,"B",4);
 a.poly([[3,49+ph],[0,58],[4,53],[6,59],[8,51]],"B");a.poly([[9,50+ph],[9,58],[12,52]],"B");
 a.ell(27.5,15,11,10,"B");a.poly([[18,18],[21,27],[27.5,27],[22,16]],"B");
 a.line(20,9,15,1,"W",2);a.line(17,5,11,5,"W");a.line(15,3,12,-1,"W");a.line(22,7,22,0,"W");a.line(18,7,13,10,"W");
 a.ell(15,23,4,2,"C");a.ell(37,26,5,2,"C");a.rect(21,5,6,2,"C");a.ell(13,25,4,2,"C");a.rect(20,36,4,2,"C");
 a.poly([[19,13],[27,15],[27,18],[20,17]],"k");a.rect(21,15,5,4,"k");a.put(23,17,"E");a.put(24,17,"E");a.put(22,16,"E");a.put(25,16,"e");
 a.poly([[22,22],[33,22],[31,26],[24,26]],"k");for(let i=0;i<5;i++){a.put(23+i*2,22,"W");a.put(24+i*2,25,"W")}
 a.line(26,29,23,36,"Q");a.line(23,36,27,43,"Q");a.line(31,31,34,38,"Q");a.line(21,33,18,38,"Q");a.put(27,38,"q");a.put(28,38,"q");a.put(26,39,"q");
 a.line(12,22,8,32,"C");a.line(9,34,10,42,"C");
 a.put(5,38,"C");a.put(8,45,"C");
});
PXS.boss0={col:"#4b3a24",acc:"#3f6b34",C2:"#4f8a3c",pal:{E:"#ff7a3a",e:"#ffe0b0",Q:"#ff7a2a",q:"#ffd890",W:"#e0d8a8",A:"#3f6b34"},rows:bFG(0),alt:{at:0,rows:bFG(1)},fps:2};

/* ---- 1. FROST WARDEN: towering ice-armoured warden, crystal pauldrons, crown of icicles, frost greatsword ---- */
const bFW=ph=>pxPaint(60,64,a=>{
 a.sym(true);
 a.poly([[18,40],[10,58],[16,63],[27,59],[29,44]],"C");a.poly([[19,43],[25,63],[29,63],[29,46]],"c");
 a.ell(29.5,34,13,12,"B");a.poly([[18,24],[41,24],[43,40],[16,40]],"B");
 a.rect(23,28,14,10,"C");a.put(29,32,"E");a.put(30,32,"E");a.put(29,33,"e");a.put(30,33,"e");
 a.poly([[11,22],[6,11],[10,14],[8,2],[14,12],[17,6],[20,19],[19,28],[12,28]],"C");   /* shoulder crystals */
 a.poly([[11,20],[9,12],[13,16]],"g");
 a.line(12,28,8,42,"B",5);a.ell(8,44,4,3,"B");
 a.ell(29.5,16,8,8,"B");a.rect(23,15,14,4,"k");a.put(25,16,"E");a.put(26,16,"E");a.put(25,17,"e");a.put(26,17,"e");
 a.poly([[20,10],[22,0],[25,8],[27,-1],[29.5,7],[32,-1],[34,8],[37,0],[39,10]],"g");a.rect(21,9,18,3,"C");
 a.poly([[23,22],[29.5,31],[36,22],[34,20],[25,20]],"g");
 a.sym(false);
 a.line(48,48,48,6,"C",4);a.poly([[45,10],[48,0],[51,10]],"g");a.rect(43,46,10,3,"A");a.line(48,48,48,60,"B",3);a.put(48,10,"E");a.line(47,12,47,40,"g");
});
PXS.boss1={col:"#5a7a9a",acc:"#7ab0d8",C2:"#bfe4ff",pal:{E:"#6fe8ff",e:"#ffffff",A:"#7ab0d8",a:"#4a7a9a",g:"#ffffff"},rows:bFW(0),alt:{at:0,rows:bFW(1)},fps:2};

/* ---- 2. DARK LORD VAEL: horned black plate, billowing crimson cape, blade wreathed in corruption ---- */
const bVael=ph=>pxPaint(64,64,a=>{
 a.sym(true);
 a.poly([[24,26],[6,52+ph],[10,62],[20,56],[26,62],[32,57],[38,62],[44,56],[54,62],[58,52+ph],[40,26]],"C");     /* cape */
 a.poly([[24,26],[18,44],[26,60],[32,50]],"c");
 a.ell(32,34,12,11,"B");a.rect(21,26,22,5,"B");
 a.poly([[20,50],[18,62],[28,62],[29,50]],"B");
 a.ell(16,26,8,6,"B");a.poly([[9,24],[4,12],[13,20]],"B");a.poly([[14,20],[11,10],[19,18]],"B");     /* spiked pauldrons */
 a.put(9,22,"R");a.put(14,19,"R");
 a.line(13,30,10,44,"B",5);a.ell(10,46,3,3,"B");
 a.ell(32,17,8,9,"B");a.rect(26,16,12,3,"k");a.put(27,16,"E");a.put(28,16,"E");a.put(36,16,"E");a.put(35,16,"E");a.put(27,17,"e");a.put(36,17,"e");
 a.rect(28,22,8,1,"k");a.put(29,22,"W");a.put(31,22,"W");a.put(33,22,"W");a.put(35,22,"W");
 a.line(26,10,20,5,"W",2);a.line(20,5,17,-1,"W",2);a.line(24,12,16,12,"W",2);a.line(16,12,14,6,"W",2);
 a.poly([[28,32],[32,28],[36,32],[32,40]],"R");a.put(32,34,"q");
 a.sym(false);
 a.line(52,44,52,6,"M",3);a.poly([[50,10],[52,-1],[54,10]],"N");a.rect(46,43,13,3,"Y");a.line(52,46,52,54,"m",3);
 a.line(53,8,53,40,"N");for(let i=0;i<6;i++)a.put(50+(i%2)*4,12+i*6,"Q");
});
PXS.boss2={col:"#2f2036",acc:"#6a2a4a",C2:"#7a2a4a",pal:{E:"#ff3a5a",e:"#ffd0d8",A:"#6a2a4a",Q:"#ff3a5a",q:"#ffd0d8",M:"#4a3a5a",N:"#9a8aaa",m:"#241a30",Y:"#8a6a30"},rows:bVael(0),alt:{at:0,rows:bVael(1)},fps:2};

/* ---- 3. SAND TITAN: cracked sandstone colossus in a pharaoh crown, pillar arms, sand pouring from the seams ---- */
const bST=ph=>pxPaint(68,64,a=>{
 a.sym(true);
 a.rect(22,44,10,18,"B");a.rect(17,60,16,4,"c");
 a.poly([[18,24],[49,24],[52,46],[15,46]],"B");a.ell(33.5,36,16,12,"B");
 a.rect(24,26,20,16,"C");for(let i=0;i<4;i++)a.line(25,29+i*4,43,29+i*4,"c");
 a.poly([[14,20],[18,8],[20,18],[26,4],[28,20],[22,26],[12,28]],"C");
 a.poly([[6,22],[2,10],[12,18],[16,24]],"B");
 a.rect(7,26,9,24,"B");a.rect(5,48,13,10,"B");for(let i=0;i<4;i++)a.rect(5+i*3,57+ph,2,5,"B");
 a.ell(33.5,15,9,10,"B");a.poly([[22,4],[26,0],[41,0],[45,4],[47,18],[42,12],[25,12],[20,18]],"Y");
 for(let i=0;i<4;i++)a.line(25+i*4,2,24+i*4,10,"y");
 a.rect(26,15,6,4,"k");a.put(28,16,"E");a.put(29,16,"E");a.put(28,17,"e");a.put(29,17,"e");
 a.rect(29,22,10,5,"k");for(let i=0;i<5;i++){a.put(30+i*2,22,"W");a.put(31+i*2,26,"W")}
 a.line(28,28,26,40,"k");a.line(36,34,42,44,"k");a.line(18,36,20,44,"k");
 a.put(26,40,"Q");a.put(27,41,"Q");a.put(41,43,"Q");
 for(let i=0;i<5;i++){a.put(10+i*3,44+(i+ph)%3*2,"Y");a.put(6+i*2,52+(i+ph)%3,"Y")}
});
PXS.boss3={col:"#b8944a",acc:"#d8b868",C2:"#8a6a2a",pal:{E:"#ffd35a",e:"#ffffff",Y:"#f0c040",y:"#7a5410",Q:"#ffb030",A:"#d8b868"},rows:bST(0),alt:{at:0,rows:bST(1)},fps:2};

/* ---- 4. ABYSSAL LEVIATHAN: gaping deep-sea horror, lantern eyes, writhing tentacle crown ---- */
const bLV=ph=>pxPaint(72,60,a=>{
 a.sym(true);
 for(let i=0;i<4;i++){const s=i*5,w=(ph?2:-2)*(i%2?1:-1);a.line(22-s,36,12-s+w,44+i*3,"C",4);a.line(12-s+w,44+i*3,8-s,55,"C",3);a.put(8-s,56,"g")}
 a.poly([[28,2],[34,-1],[36,10],[30,14],[24,12]],"C");a.poly([[34,3],[38,6],[38,14],[34,12]],"c");
 a.ell(36,32,22,22,"B");a.ell(36,24,18,14,"B");
 a.poly([[20,12],[12,-1],[20,6],[16,-3],[26,8]],"C");
 a.ell(18,26,7,6,"k");a.ell(18,26,5,4,"E");a.rect(17,22,2,8,"k");a.put(16,24,"e");a.put(17,24,"e");
 a.poly([[18,38],[54,38],[60,56],[12,56]],"k");
 for(let i=0;i<9;i++){const x=15+i*4;a.poly([[x,38],[x+2,38],[x+1,46+(i%2)*2]],"W");a.poly([[x+1,56],[x+3,56],[x+2,49-(i%2)*2]],"W")}
 a.ell(36,48,8,4,"r");a.line(30,46,42,46,"R");
 a.line(36,2,36,-0,"C");
 a.sym(false);a.line(36,3,36,-2,"Q");a.put(36,-3,"q");
 for(let i=0;i<8;i++)a.put(8+i*3,24+(i%3)*5,"A");
});
PXS.boss4={col:"#1f4366",acc:"#3a7aa8",C2:"#3a7aa8",pal:{E:"#8affd8",e:"#ffffff",Q:"#8affd8",q:"#ffffff",A:"#7ae0e8",W:"#e8f4f0",R:"#a8284a",r:"#4a0c20"},rows:bLV(0),alt:{at:0,rows:bLV(1)},fps:3};

/* ---- 5. ANCIENT DRAGON: spread wings, swept horns, scorched maw with fire at the back of the throat ---- */
const bDR=ph=>pxPaint(76,64,a=>{
 a.sym(true);
 a.poly([[28,34],[4+ph*2,6],[12,16],[6+ph*2,24],[14,30],[10,40],[24,44]],"C");
 a.line(28,34,4+ph*2,6,"B",2);a.line(26,36,6+ph*2,24,"B",2);a.line(25,40,10,40,"B",2);
 a.ell(37.5,46,13,14,"B");a.ell(37.5,50,8,10,"Y");for(let i=0;i<5;i++)a.line(31,42+i*4,44,42+i*4,"y");
 a.poly([[24,52],[18,62],[28,62],[32,56]],"B");a.rect(17,62,3,2,"W");a.rect(21,62,3,2,"W");a.rect(25,62,3,2,"W");
 a.ell(37.5,24,12,10,"B");a.poly([[28,28],[47,28],[44,40],[31,40]],"B");
 a.poly([[28,16],[20,6],[16,-1],[26,8],[30,12]],"W");a.poly([[30,14],[26,4],[32,10]],"W");
 a.poly([[30,10],[34,2],[35,12]],"A");
 a.line(34,12,40,10,"k",1);a.poly([[28,20],[34,22],[34,25],[28,24]],"k");a.put(30,22,"E");a.put(31,22,"E");a.put(29,21,"e");
 a.poly([[30,34],[45,34],[43,40],[32,40]],"k");a.ell(37.5,37,4,2,"Q");a.put(37,37,"q");a.put(38,37,"q");
 for(let i=0;i<5;i++){a.put(31+i*3,34,"W");a.put(32+i*3,39,"W")}
 a.ell(33,30,1,1,"k");
 for(let i=0;i<5;i++)a.poly([[34+i*2,12-(i%2)*2],[36+i*2,6],[37+i*2,12]],"C");
 a.line(46,26,50,32,"D");
});
PXS.boss5={col:"#8a2e1c",acc:"#ffb03a",C2:"#d8503a",pal:{E:"#ffd35a",e:"#ffffff",Q:"#ff8a2a",q:"#ffe28a",Y:"#e8b040",y:"#8a5a18",W:"#efe6c8",A:"#ffb03a"},rows:bDR(0),alt:{at:0,rows:bDR(1)},fps:2};

/* ---- 6. THE CURSED KING: ghostly monarch, skull face under a cracked crown, tattered robes dissolving into mist ---- */
const bCK=ph=>pxPaint(60,64,a=>{
 a.sym(true);
 a.poly([[20,26],[8,52],[12,62-ph],[20,56],[24,63],[30,57],[36,63+ph-1],[40,56],[48,62],[52,52],[40,26]],"B");
 a.poly([[24,28],[18,50],[28,60],[34,48]],"D");
 a.ell(30,34,12,11,"B");a.poly([[22,24],[38,24],[42,36],[18,36]],"C");a.rect(26,34,8,2,"Y");a.ell(30,38,3,3,"E");
 a.ell(11,27,6,5,"C");a.line(10,30,8,44,"B",4);a.ell(8,46,3,3,"W");
 a.ell(30,16,8,9,"W");a.rect(24,14,5,5,"k");a.put(26,16,"E");a.put(27,16,"E");a.put(25,15,"e");
 a.rect(27,20,2,2,"k");a.rect(24,23,12,3,"k");for(let i=0;i<6;i++){a.put(24+i*2,23,"W");a.put(25+i*2,25,"W")}
 a.poly([[21,9],[22,-1],[26,6],[30,-3],[34,6],[38,-1],[39,9]],"Y");a.rect(21,8,18,3,"Y");a.put(30,9,"R");a.put(25,9,"E");a.put(35,9,"E");
 a.sym(false);
 a.line(53,46,53,10,"y",2);a.ell(53,8,4,4,"Y");a.put(53,8,"E");a.put(52,8,"E");
 a.sym(true);
 a.poly([[18,6],[22,3],[38,3],[42,6],[38,5],[22,5]],"E");
});
PXS.boss6={col:"#49597f",acc:"#8aa0d8",C2:"#6a7aa8",pal:{E:"#bfe0ff",e:"#ffffff",W:"#e8ecf8",Y:"#e8c050",y:"#8a6a20",R:"#d01a34"},rows:bCK(0),alt:{at:0,rows:bCK(1)},fps:2};

/* ---- 7. STORM EMPEROR: armoured sovereign on a throne of cloud, wings of forked lightning ---- */
const bSE=ph=>pxPaint(76,64,a=>{
 a.sym(true);
 a.poly([[32,30],[18,22+ph],[10,8],[14,22],[2,16],[10,30],[0,34],[14,42],[8,56],[22,46],[30,44]],"A");
 a.poly([[32,30],[20,26],[14,16],[18,30],[10,36],[18,42],[28,42]],"g");
 a.poly([[22,52],[26,62],[50,62],[54,52],[46,46],[30,46]],"C");a.ell(38,58,16,5,"C");
 a.ell(38,38,11,12,"B");a.poly([[28,26],[48,26],[44,44],[32,44]],"B");a.rect(34,30,8,10,"C");a.put(38,34,"Q");a.put(37,34,"q");a.put(38,35,"q");
 a.ell(28,26,6,5,"C");a.line(27,29,24,40,"B",4);a.ell(24,42,3,3,"B");
 a.ell(38,19,8,9,"B");a.rect(32,18,12,4,"k");a.put(33,19,"E");a.put(34,19,"E");a.put(42,19,"E");a.put(43,19,"E");a.put(33,20,"e");
 a.poly([[30,12],[32,2],[35,10],[38,-2],[41,10],[44,2],[46,12]],"Y");a.poly([[36,6],[38,0],[40,6],[39,6],[41,10]],"q");
 a.sym(false);
 a.poly([[56,40],[58,8],[62,30],[66,22],[60,50]],"Q");a.line(60,50,60,58,"m",3);a.poly([[57,38],[59,14],[61,32]],"q");
 for(let i=0;i<4;i++)a.put(4+i*2,20+ph*3+i*5,"q");
});
PXS.boss7={col:"#4a5a8a",acc:"#ffe85a",C2:"#7a8ab8",pal:{E:"#ffffff",e:"#ffffff",A:"#ffe85a",a:"#b89a1a",g:"#fff6c0",Q:"#ffe85a",q:"#ffffff",Y:"#ffe85a",y:"#b89a1a",m:"#3a3a58"},rows:bSE(0),alt:{at:0,rows:bSE(1)},fps:4};

/* ---- 8. SHADOW HERO: your own silhouette, void-black with violet edges, a mirror-shard blade, white eyes ---- */
const bSH=ph=>pxPaint(52,60,a=>{
 a.sym(true);
 a.poly([[14,30],[4,46],[10,60],[18,52]],"C");a.ell(26,34,9,12,"B");a.poly([[18,24],[34,24],[36,44],[16,44]],"B");
 a.rect(17,44,7,14,"B");a.rect(15,57,10,3,"c");
 a.ell(14,27,5,4,"B");a.line(12,30,9,42,"B",4);a.ell(9,44,3,3,"B");
 a.ell(26,15,8,8,"B");a.poly([[18,14],[20,4],[26,0],[32,4],[34,14],[30,8],[22,8]],"C");
 a.rect(21,14,4,3,"k");a.put(22,15,"E");a.put(23,15,"E");a.put(21,14,"e");a.put(22,14,"e");a.rect(23,21,6,1,"k");
 a.poly([[24,28],[26,24],[28,28],[26,38]],"C");a.put(26,31,"E");
 a.sym(false);
 a.line(42,46,42,10,"N",3);a.poly([[40,12],[42,0],[44,12]],"G");a.rect(37,45,11,3,"A");a.line(42,48,42,56,"m",2);
 a.line(43,12,43,40,"g");for(let i=0;i<5;i++)a.put(38+(i%2)*6,14+i*7+ph,"G");
});
PXS.boss8={col:"#1b1b2e",acc:"#7a4ab8",C2:"#5a3a8a",pal:{E:"#ffffff",e:"#ffffff",A:"#7a4ab8",a:"#3a1a68",g:"#c8a8ff",N:"#c8d0e8",m:"#2a2a40",G:"#ffffff"},rows:bSH(0),alt:{at:0,rows:bSH(1)},fps:3};

/* ---- 9. THE ETERNAL ONE: a vast pale skull-face with a dozen eyes, black thorn crown, tentacle mantle ---- */
const bEO=ph=>pxPaint(80,76,a=>{
 a.sym(true);
 for(let i=0;i<5;i++){const s=i*6,w=(ph?3:-3)*(i%2?1:-1);a.line(30-s,48,18-s+w,58+i*3,"C",5);a.line(18-s+w,58+i*3,10-s,72,"C",3);a.put(10-s,73,"R")}
 a.ell(39.5,56,18,14,"B");a.poly([[24,46],[56,46],[60,70],[20,70]],"B");
 for(let i=0;i<4;i++){a.line(26+i*0,50+i*5,53,50+i*5,"c");}
 a.ell(39.5,22,19,20,"W");a.poly([[20,26],[24,44],[34,48],[39.5,44]],"W");
 a.poly([[10,18],[2,2],[14,8],[8,-4],[20,2],[24,-3],[28,10],[22,22]],"B");a.line(10,16,4,4,"R");a.line(15,6,10,-2,"R");
 a.ell(28,22,6,5,"k");a.ell(28,22,4,3,"E");a.rect(27,20,2,4,"k");a.put(26,21,"e");
 a.ell(15,30,3,2,"k");a.put(15,30,"E");a.ell(22,10,3,2,"k");a.put(22,10,"E");a.ell(14,19,2,2,"k");a.put(14,19,"E");
 a.rect(38,10,3,8,"k");a.poly([[39,10],[39.5,4],[40,10]],"k");
 a.poly([[27,34],[52,34],[48,48],[31,48]],"k");
 for(let i=0;i<8;i++){a.put(28+i*3,34,"W");a.put(28+i*3,35,"W");a.put(29+i*3,47,"W");a.put(29+i*3,46,"W")}
 a.line(30,38,30,46,"R");a.line(36,38,36,45,"R");
 a.ell(39.5,58,4,4,"R");a.put(39,57,"q");a.put(40,57,"q");
 a.line(28,26,26,30,"r");
});
PXS.boss9={col:"#1a1024",acc:"#b0102a",C2:"#2c1840",pal:{E:"#ff2a3a",e:"#ffd0c0",W:"#d8d0e0",w:"#8a80a0",R:"#c01830",r:"#5a0818",A:"#b0102a",Q:"#ff2a3a",q:"#ffd0c0"},rows:bEO(0),alt:{at:0,rows:bEO(1)},fps:2};
