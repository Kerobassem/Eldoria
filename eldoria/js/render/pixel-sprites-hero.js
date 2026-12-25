/* ================= PIXEL SPRITES: PLAYER HEROES (3 classes x 2 genders x armour tiers) =================
   Painted procedurally (16x28 art px). Frame 0 = standing, 1/2 = walk steps. Eyes are drawn at runtime so they
   follow the aim direction (anchor: HERO_EYES). Arms/weapons come from the existing weapon rig. */
const HERO_W=16,HERO_H=28,HERO_EYES={x1:5,x2:9,y:11};
const HERO_CLS={warrior:"#a84d42",mage:"#5a6fd0",ranger:"#4f8a4a"};
function heroRows(cls,fem,aeq,ph){
return pxPaint(HERO_W,HERO_H,g=>{
 const R=(x,y,w,h,c)=>g.rect(x,y+3,w,h,c),E=(cx,cy,rx,ry,c)=>g.ell(cx,cy+3,rx,ry,c),Pt=(x,y,c)=>g.put(x,y+3,c),PL=(pts,c)=>g.poly(pts.map(p=>[p[0],p[1]+3]),c),L=(a,b,c2,d,col,t)=>g.line(a,b+3,c2,d+3,col,t);
 const lL=ph===1?1:0,lR=ph===2?1:0,aw=aeq&&aeq!=="a0";
 /* legs + boots (asymmetric while walking) */
 g.sym(false);
 R(4,19,3,4-lL,cls==="mage"?"m":"K");R(3,23-lL,4,2,"k");Pt(3,23-lL,"x");
 R(9,19,3,4-lR,cls==="mage"?"m":"K");R(9,23-lR,4,2,"k");Pt(12,23-lR,"x");
 g.sym(true);
 /* body */
 if(cls==="mage"){const sw=ph===1?1:ph===2?-1:0;PL([[4,12],[11,12],[13+sw,25],[2+sw,25]],"B");R(2+sw,23,12,2,"D");R(4,12,8,1,"P");R(4,17,8,1,"y");R(7,17,2,1,"Y");E(7.5,15,1,1,"Q");Pt(7,14,"q")}
 else if(fem){R(4,12,8,6,"B");PL([[4,17],[11,17],[13,24],[2,24]],"B");R(2,22,12,2,"D");R(4,17,8,1,"y");R(7,17,2,1,"Y")}
 else{R(4,12,8,7,"B");R(4,17,8,1,"y");R(7,17,2,2,"Y")}
 /* armour tiers over the tunic (colours supplied through T/t/u) */
 if(aw){
  if(aeq==="a1"){R(4,12,8,6,"T");R(4,12,8,1,"t");R(7,12,2,6,"t");R(2,12,3,2,"T");R(11,12,3,2,"T");Pt(6,15,"Y");Pt(9,15,"Y")}
  else if(aeq==="a2"){R(4,12,8,6,"T");for(let i=0;i<8;i++)for(let j=0;j<6;j++)if((i+j)%2)Pt(4+i,12+j,"t");R(2,12,3,2,"u");R(11,12,3,2,"u");Pt(2,12,"T");Pt(13,12,"T")}
  else if(aeq==="a3"){R(4,12,8,6,"T");R(4,15,8,1,"t");R(7,12,2,6,"u");R(5,13,1,2,"u");E(3,13,2.3,1.8,"u");E(12,13,2.3,1.8,"u");Pt(2,12,"N");Pt(12,12,"N");R(5,11,6,1,"t")}
  else if(aeq==="a4"){R(4,12,8,6,"T");for(let j=0;j<3;j++)for(let i=0;i<4;i++)Pt(4+i*2+(j%2),13+j*2,"t");R(4,12,8,1,"u");PL([[0,13],[2,8],[4,13]],"R");PL([[11,13],[13,8],[15,13]],"R");E(3,13,2,2,"T");E(12,13,2,2,"T")}
  else{R(4,12,8,6,"T");R(4,12,8,1,"u");Pt(7,14,"q");Pt(8,14,"q");Pt(6,13,"Q");Pt(9,13,"Q");Pt(7,15,"Q");Pt(8,15,"Q");E(3,13,2,2,"u");E(12,13,2,2,"u");Pt(3,12,"q");Pt(12,12,"q")}}
 /* class details on bare tunic */
 if(cls==="warrior"&&!aw){R(4,12,8,1,"N");E(3,13,2.3,1.8,"M");E(12,13,2.3,1.8,"M");Pt(2,12,"N");Pt(13,12,"N");R(7,14,2,2,"Y")}
 if(cls==="ranger"&&!aw){g.sym(false);L(4,12,11,19,"X",1);L(4,13,11,20,"t",1);Pt(3,9,"W");Pt(2,10,"W");Pt(4,9,"W");g.sym(true);R(4,12,8,1,"P")}
 /* head */
 E(7.5,8,3.5,3.5,"C");R(4,9,8,2,"C");Pt(4,10,"c");Pt(11,10,"c");R(6,11,4,1,"c");
 const hair="A",lockF=()=>{E(7.5,9,5,6,hair);R(2,10,3,7,hair);R(11,10,3,7,hair);E(7.5,8,3.5,3.5,"C");R(4,9,8,2,"C");Pt(4,10,"c");Pt(11,10,"c")};
 if(cls==="warrior"){
  if(fem)lockF();
  E(7.5,5,4.6,3.2,"M");R(3,5,10,3,"M");R(3,7,10,1,"m");R(7,7,2,3,"M");R(3,8,2,2,"M");R(11,8,2,2,"M");
  Pt(4,3,"N");Pt(5,2,"N");Pt(6,2,"N");Pt(3,4,"N");Pt(11,4,"m");Pt(12,5,"m");
  g.sym(false);PL([[8,2],[9,-2],[12,-1],[14,2],[15,7],[12,4],[10,3]],"R");L(9,-1,14,4,"r",1);g.sym(true)}
 else if(cls==="mage"){
  if(fem)lockF();else{R(3,8,2,4,"W");R(11,8,2,4,"W");Pt(4,7,hair);Pt(11,7,hair)}
  PL([[2,6],[7,-1],[8,-1],[13,6]],"P");PL([[7,-1],[11,-3],[10,1],[8,-1]],"P");E(7.5,6,6.5,1.4,"P");R(3,7,10,1,"p");R(7,5,2,2,"Y");Pt(7,2,"q");Pt(4,5,"A")}
 else{
  if(fem)lockF();else{R(4,5,8,2,hair);Pt(4,7,hair);Pt(11,7,hair)}
  PL([[2,11],[3,3],[7,0],[8,0],[12,3],[13,11],[11,9],[11,7],[5,7],[5,9]],"P");R(4,3,8,2,"P");R(3,6,2,6,"P");R(11,6,2,6,"P");PL([[7,0],[10,-2],[11,1]],"P");R(4,6,8,1,"p")}
});}
function heroSprite(cls,fem,aeq){
 const key="hero_"+cls+(fem?"f":"m")+"_"+(aeq||"a0");
 if(!PXS[key])PXS[key]={rows:heroRows(cls,fem,aeq,0),alt:{at:0,rows:heroRows(cls,fem,aeq,1)},alt2:{at:0,rows:heroRows(cls,fem,aeq,2)},fps:8,col:HERO_CLS[cls]};
 const over={A:fem?"#d9a441":"#4a3016",C:"#f1c9a0",P:cls==="mage"?"#3a4aa0":cls==="ranger"?"#3a6a35":"#3a4aa0",p:cls==="mage"?"#222c70":"#1f3d1c"};
 const AR={a1:["#8a5a32","#4a2c18","#a87a4a"],a2:["#9aa0aa","#6a707c","#cfd4dc"],a3:["#aab0ba","#7a808c","#e6e9ee"],a4:["#d8503a","#a83a2a","#ffd35a"],a5:["#ff6aa8","#c8407a","#ffd9e8"]}[aeq];
 if(AR){over.T=AR[0];over.t=AR[1];over.u=AR[2]}
 return pxCompile(key,HERO_CLS[cls],"#d9a441",over)}
