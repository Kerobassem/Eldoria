/* ================= PIXEL WORLD: painted environment, buildings, villagers, props =================
   Loaded after pixel-render.js. Replaces the vector drawing of decorations (per-region trees/crystals/cacti...),
   village tents, hamlet houses, NPCs, villagers, chests, shrines, critters and camp pillars with painted pixel sprites. */
function pxReg(key,fn,col,fps){if(!PXS[key])PXS[key]={rows:fn(0),alt:{at:0,rows:fn(1)},fps:fps||2,col:col||"#888888"};return PXS[key]}
/* ---- decorations: one painter per region style, 2 frames (sway), 2 variants ---- */
const DECP={
tree:(ph,v)=>pxPaint(24,28,a=>{const s=ph;a.rect(10,17,4,10,"X");a.put(9,26,"x");a.put(14,26,"x");a.line(10,17,10,26,"x");a.line(13,19,13,26,"x");a.put(8,26,"X");a.put(15,26,"X");
 a.ell(12+s,10,10,8,"B");a.ell(7+s,12,6,5,"B");a.ell(17+s,12,6,5,"B");a.ell(10+s,6,6,4,"C");a.ell(15+s,8,3,2,"C");a.put(6+s,10,"C");a.put(18+s,13,"D");
 for(let i=0;i<7;i++)a.put(4+((i*5+v*3)%16)+s,6+((i*7)%9),i%2?"C":"D");if(v)a.put(16,11,"R"),a.put(17,12,"R")}),
pine:(ph,v)=>pxPaint(24,30,a=>{const s=ph;a.rect(11,23,3,6,"X");for(let i=0;i<3;i++){const y=3+i*7,w=5+i*3;a.poly([[12+s*(i==0),y-3],[12-w,y+9],[12+w,y+9]],"B");a.poly([[12+s*(i==0),y-3],[12-w*.55,y+3],[12+w*.55,y+3]],"C");a.line(12-w+1,y+8,12+w-1,y+8,"D")}}),
spire:(ph,v)=>pxPaint(22,34,a=>{a.poly([[11,0],[18,31],[4,31]],"B");a.poly([[11,0],[14,31],[8,31]],"C");a.poly([[11,0],[18,31],[14,31]],"D");a.line(11,8,11,24,"Q");a.put(11,ph?12:20,"q");a.put(8,25,"Q");a.put(14,18,"Q")}),
cactus:(ph,v)=>pxPaint(22,30,a=>{a.rect(9,3,5,25,"B");a.ell(11.5,3,2.5,2,"B");a.rect(3,12,3,9,"B");a.rect(3,12,6,3,"B");a.ell(4.5,12,1.5,1.5,"B");a.rect(16,8,3,11,"B");a.rect(14,16,5,3,"B");a.ell(17.5,8,1.5,1.5,"B");
 for(let y=5;y<27;y+=3){a.put(11,y,"W");a.put(10,y+1,"D")}a.put(11,1,"R");a.put(12,1,"R");a.put(11,0,"q")}),
coral:(ph,v)=>pxPaint(24,24,a=>{a.ell(7,14,6,7,"B");a.ell(16,10,6,8,"B");a.ell(12,18,7,5,"B");a.ell(14+ph,5,3,3,"C");a.ell(6,9,3,3,"C");for(let i=0;i<8;i++)a.put(4+((i*7)%16),6+((i*5)%14),"q");a.put(18,4+ph,"C")}),
volcano:(ph,v)=>pxPaint(26,26,a=>{a.poly([[1,25],[9,3],[17,3],[25,25]],"B");a.poly([[9,3],[13,3],[11,25],[3,25]],"C");a.ell(13,3,4,2,"Q");a.put(12,3,"q");a.put(14,2+ph,"q");a.line(13,5,12,13,"Q");a.line(16,8,18,18,"Q");a.put(7,2-ph,"R")}),
dead:(ph,v)=>pxPaint(24,28,a=>{const s=ph;a.line(12,27,12+s,8,"X",3);a.line(12,18,5,7,"X",2);a.line(12,14,21,4,"X",2);a.line(5,7,3,3,"X");a.line(21,4,22,1,"X");a.line(8,12,4,13,"X");a.line(12+s,10,15,6,"X");a.put(11,20,"x");a.put(13,24,"x")}),
cloud:(ph,v)=>pxPaint(26,20,a=>{a.ell(8,12,7,6,"B");a.ell(18,11,8,7,"B");a.ell(13+ph,6,7,6,"B");a.rect(3,14,20,4,"C");a.ell(10,7,3,2,"W");a.ell(17,8,2,1,"W")}),
voidc:(ph,v)=>pxPaint(22,34,a=>{a.poly([[11,0],[19,17],[11,33],[3,17]],"B");a.poly([[11,0],[11,33],[3,17]],"C");a.poly([[11,0],[19,17],[11,33]],"D");a.line(11,6,11,27,"Q");a.put(11,ph?10:20,"q");a.put(5,19,"q");a.put(16,15,"q")}),
gold:(ph,v)=>pxPaint(24,30,a=>{a.rect(7,10,10,19,"B");a.rect(7,10,3,19,"C");a.rect(15,10,2,19,"D");a.poly([[12,0],[20,10],[4,10]],"Y");a.poly([[12,0],[12,10],[4,10]],"y");a.rect(10,14,4,6,"k");a.put(12,3+ph,"q");a.put(11,2,"q");a.rect(5,28,14,2,"D")})};
function pxDeco(R,sx,sy,tx,ty,h){const d=R.dec,fn=DECP[d]||DECP.tree,v=h<.5?0:1,ph=Math.sin(tm*1.2+tx)>0?1:0,k="deco_"+d+"_"+v;
 if(!PXS[k])PXS[k]={rows:fn(0,v),alt:{at:0,rows:fn(1,v)},fps:0,col:R.tc[v?1:0]};const g=R.tc;
 const spr=pxCompile(k,g[v?1:0],g[1],{C:g[v?0:1],X:"#5a3c28",x:"#33231a",Q:"#ff8a2a",q:"#ffe28a",R:"#d8483a",W:"#f2e6a8",Y:"#e8c050",y:"#8a6418",k:"#241a10"});
 if(d==="cloud")spr.fr.forEach(()=>0);
 softShadow(sx+16,sy+29,12,4);pxDrawTo(ctx,spr,ph,"n",sx+16,sy+31,false,PXSC,0)}
drawDeco=function(R,sx,sy,tx,ty,h){pxDeco(R,sx,sy,tx,ty,h)};
/* ---- humanoids: villagers, Elder Maren, Bryn ---- */
function humanoid(o,ph){return pxPaint(14,22,a=>{const b=ph?1:0;
 a.rect(4,19-b,2,2,"K");a.rect(8,19-(ph?0:1),2,2,"K");a.rect(3,21-b,3,1,"k");a.rect(8,21-(ph?0:1),3,1,"k");
 a.rect(3,10+0,8,9,"B");a.rect(3,10,8,2,"P");a.rect(3,16,8,1,"y");
 if(o.apron){a.rect(4,12,6,8,"W");a.rect(4,12,6,1,"w")}
 if(o.robe){a.poly([[3,10],[10,10],[12,21],[1,21]],"B");a.rect(1,19,12,2,"D")}
 a.rect(1,11,2,6,"B");a.rect(11,11,2,6,"B");a.put(1,17,"C");a.put(2,17,"C");a.put(11,17,"C");a.put(12,17,"C");
 a.ell(7,6,3.2,3.4,"C");a.rect(4,6,6,2,"C");a.put(5,6,"k");a.put(9,6,"k");
 if(o.old||o.beard){a.poly([[4,8],[10,8],[7,16]],"W");a.rect(4,3,6,2,"W");a.put(3,5,"W");a.put(10,5,"W")}
 else{a.rect(4,2,6,3,"A");a.put(3,4,"A");a.put(10,4,"A")}
 if(o.hat){a.rect(2,3,10,2,"P");a.rect(4,0,6,3,"P")}
 if(o.staff){a.line(13,5,13,20,"X");a.ell(13,3,1.5,1.5,"Q");a.put(13,2,"q")}
 if(o.hammer){a.line(13,10,13,17,"X");a.rect(11,8,4,3,"M")}
 })}
function pxHuman(x,y,key,o,col,pt,hair){const k="hum_"+key;if(!PXS[k])PXS[k]={rows:humanoid(o,0),alt:{at:0,rows:humanoid(o,1)},fps:0,col};
 const spr=pxCompile(k,col,"#ffe28a",{P:pt,A:hair,C:"#f1c9a0",W:o.apron?"#d8c8a0":"#f0f0f0",Q:"#9fe0ff",q:"#ffffff",X:"#7a5a30",M:"#8a8e98"});
 const fi=(o.walk&&((tm*4)|0)%2)?1:0;softShadow(x,y+1,9,3.5);pxDrawTo(ctx,spr,fi,"n",x,y+2,!!o.flip,PXSC,0)}
const _pxNPC=drawNPC;
drawNPC=function(tx2,ty2,name,col,hat,quest){const x=tx2*T+16-cam.x,y=ty2*T-cam.y+10,b=Math.sin(tm*2)>0;
 if(name==="Elder")pxHuman(x,y,"elder",{robe:1,old:1,staff:1},col,"#e8e8e8","#e8e8e8");
 else if(name==="Bryn")pxHuman(x,y,"bryn",{apron:1,beard:1,hammer:1},col,hat,"#3a2a1a");
 else pxHuman(x,y,"npc"+col+hat,{robe:1,hat:1},col,hat,"#4a3016");
 ctx.fillStyle="#e0c57e";ctx.font="11px Georgia";ctx.textAlign="center";ctx.fillText(name,x,y-42);
 if(quest){ctx.fillStyle="#ffe28a";ctx.font="bold 18px Georgia";ctx.fillText("!",x,y-54+Math.sin(tm*4)*3)}};
drawWalker=function(w){const x=w.x-cam.x,y=w.y-cam.y+10,R=TL();
 const sh=w.vg?w.pal.sh:R.hc[0],pt=w.vg?w.pal.pt:R.tc[0],hr=w.vg?(w.pal.old?"#c8c8c8":w.pal.hr):"#3a2a20";
 pxHuman(x,y,"w"+sh+(w.vg&&w.pal.old?"o":""),{old:w.vg&&w.pal.old,walk:!!w.mving,flip:w.fx<0},sh,pt,hr);
 if(Math.hypot(P.x-w.x,P.y-w.y)<80&&!WN.some(q=>q!==w&&Math.hypot(q.x-w.x,q.y-w.y)<120&&Math.hypot(P.x-q.x,P.y-q.y)<Math.hypot(P.x-w.x,P.y-w.y)))tx(w.n,x,y-48,"#e0c57e",11,"center",1)};
/* ---- tents, hamlet houses, camp pillars ---- */
const tentF=ph=>pxPaint(40,36,a=>{a.poly([[20,3],[39,32],[1,32]],"B");a.poly([[20,3],[20,32],[1,32]],"C");a.poly([[20,3],[23,3],[39,32],[34,32]],"D");
 a.poly([[20,14],[26,32],[14,32]],"k");a.poly([[20,14],[20,32],[14,32]],"K");for(let i=0;i<5;i++){a.put(6+i*2,26-i*4+0,"D");a.put(33-i*2,26-i*4,"C")}
 a.rect(20,-0,1,4,"X");a.poly([[21,0],[27+ph,1],[21,3]],"A");a.line(0,33,39,33,"D")});
function pxTent(x,y,i){const R=TL(),c=R.hc[i%R.hc.length],k="tent"+i;if(!PXS[k])PXS[k]={rows:tentF(0),alt:{at:0,rows:tentF(1)},fps:0,col:c};
 const spr=pxCompile(k,R.wc,R.cc,{C:c,X:"#5a3a1a",A:R.cc});pxDrawTo(ctx,spr,((tm*3)|0)%2,"n",x,y+24,false,PXSC,0)}
const houseF=ph=>pxPaint(40,38,a=>{a.rect(2,16,36,20,"B");for(let y=18;y<36;y+=4)a.line(2,y,37,y,"D");for(let y=18;y<36;y+=8)for(let x=6+(y%16?4:0);x<36;x+=8)a.put(x,y+1,"C");
 a.rect(2,34,36,3,"X");a.rect(16,22,8,15,"k");a.rect(17,23,6,13,"K");a.put(22,30,"Y");
 for(const wx of[5,29]){a.rect(wx,21,7,7,"X");a.rect(wx+1,22,5,5,"Y");a.rect(wx+3,22,1,5,"X");a.rect(wx+1,24,5,1,"X")}
 a.poly([[-1,17],[20,1],[41,17]],"A");a.poly([[-1,17],[20,1],[20,17]],"a");a.line(0,17,39,17,"k");for(let i=0;i<4;i++)a.line(4+i*4,15-i*3,36-i*4,15-i*3,"a");
 a.rect(30,3,4,8,"M");a.rect(29,2,6,2,"m");if(ph)a.put(31,0,"W");else a.put(32,-0,"w")});
function pxHouse(st){const R=TL(),x=st.x*T-cam.x+32,y=st.y*T-cam.y+64,hc=R.hc[st.site%R.hc.length],k="house"+st.site%3;if(!PXS[k])PXS[k]={rows:houseF(0),alt:{at:0,rows:houseF(1)},fps:0,col:R.wc};
 const spr=pxCompile(k,R.wc,hc,{A:hc,a:pxDrk(hc,.35),X:"#433528",Y:"#e8c67e",M:"#6a6a72",m:"#3a3a44",C:pxLit(R.wc,.12)});pxDrawTo(ctx,spr,((tm*2)|0)%2,"n",x,y,false,PXSC,QLT>=.5?6:0)}
drawHamletHome=function(st){pxHouse(st)};
const pillarF=a=>pxPaint(16,22,g=>{g.rect(4,5,8,17,"B");g.rect(4,5,2,17,"C");g.rect(10,5,2,17,"D");g.rect(2,2,12,4,"M");g.rect(2,2,12,1,"N");g.rect(3,20,10,2,"D");g.put(7,10,"k");g.put(8,13,"k")});
drawBuildings=function(R){const cx=VIL.x*T+16-cam.x,cy=VIL.y*T-cam.y;
 [[-2.2,-3.1,0],[2.4,-3.2,1]].forEach(t=>pxTent(cx+t[0]*T,cy+t[1]*T,t[2]));
 const fx=cx,fy=(VIL.y+1)*T-cam.y;ctx.fillStyle="rgba(0,0,0,.35)";ctx.beginPath();ctx.ellipse(fx,fy+4,12,4,0,0,6.28);ctx.fill();ctx.fillStyle="#5a381e";ctx.fillRect(fx-8,fy+1,16,4);ctx.fillRect(fx-5,fy-1,10,3);flame(fx,fy+1,1.2,"#ff8a2a","#ffe28a");
 if(!PXS.pillar)PXS.pillar={rows:pillarF(),fps:0,col:"#6b6f78"};const ps=pxCompile("pillar",R.pc,R.pc,{M:"#8a8e98",m:"#4a4e58",N:"#b8bcc8",k:"#222"});
 for(let i=0;i<8;i++){const a=i*.8,X=ARE.x*T+16+Math.cos(a)*150-cam.x,Y=ARE.y*T+16+Math.sin(a)*120-cam.y;pxDrawTo(ctx,ps,0,"n",X,Y+10,false,PXSC,0);if(R.bz&&i%2===0)flame(X,Y-26,1,"#ff7a2a","#ffe28a")}};
/* ---- props ---- */
const chestF=open=>pxPaint(14,12,a=>{a.rect(1,4,12,8,"B");a.rect(1,4,12,3,"C");a.rect(1,7,12,1,"y");a.rect(1,4,1,8,"Y");a.rect(12,4,1,8,"Y");a.rect(6,6,2,3,"Y");a.put(6,7,"k");
 if(open){a.rect(1,2,12,3,"k");a.rect(2,0,10,2,"B");a.rect(3,3,8,1,"Q")}});
drawChest=function(c){const x=c.x-cam.x,y=c.y-cam.y,k="chest"+(c.op?1:0)+(c.lk?"L":"");if(!PXS[k])PXS[k]={rows:chestF(c.op),fps:0,col:c.op?"#4a3a28":"#7d5127"};
 const spr=pxCompile(k,c.op?"#4a3a28":"#7d5127","#ffd35a",{Y:c.lk&&!c.op?"#ba6cff":"#ffd35a",y:"#4a2c10",Q:"#ffd35a",C:c.op?"#5a4a38":"#9a6a37"});softShadow(x,y+8,12,4);pxDrawTo(ctx,spr,0,"n",x,y+9,false,PXSC,c.op?0:(QLT>=.5?5:0))};
const shrineF=()=>pxPaint(16,18,a=>{a.rect(2,5,12,12,"B");a.rect(2,5,12,3,"C");a.rect(1,15,14,3,"D");a.line(8,9,8,14,"Q");a.line(6,11,10,11,"Q");a.put(5,13,"Q");a.put(11,13,"Q")});
drawShrine=function(s){const x=s.x-cam.x,y=s.y-cam.y;if(!PXS.shrine)PXS.shrine={rows:shrineF(),fps:0,col:"#5a626e"};const on=s.cd<=0;
 const spr=pxCompile("shrine"+(on?1:0),"#5a626e","#7ef0ff",{Q:on?"#7ef0ff":"#2a3038"});if(!PXS["shrine"+(on?1:0)])PXS["shrine"+(on?1:0)]=PXS.shrine;
 softShadow(x,y+8,13,4);pxDrawTo(ctx,pxCompile("shrine"+(on?1:0),"#5a626e","#7ef0ff",{Q:on?"#7ef0ff":"#2a3038"}),0,"n",x,y+10,false,PXSC,on?8:0);
 if(on){const p=.6+.4*Math.sin(tm*3.5);ctx.fillStyle="#7ef0ff";ctx.shadowColor="#7ef0ff";ctx.shadowBlur=16*p;ctx.beginPath();ctx.arc(x,y-24-Math.sin(tm*3)*2,5,0,6.28);ctx.fill();ctx.shadowBlur=0}};
const rabF=ph=>pxPaint(14,12,a=>{a.ell(6,8,4.5,3,"B");a.ell(10,5,2.5,2.5,"B");a.rect(9,0,1,5,"B");a.rect(11,0,1,5,"B");a.put(10,0,"W");a.put(11,5,"k");a.ell(2,8,1.5,1.5,"W");a.rect(4+ph,11,2,1,"D");a.rect(8-ph,11,2,1,"D")});
const birdF=ph=>pxPaint(18,10,a=>{const f=ph?-3:3;a.line(1,4+f,8,6,"B");a.line(8,6,16,4+f,"B");a.line(2,5+f,8,7,"D");a.line(8,7,15,5+f,"D");a.ell(9,6,2,2,"B");a.put(10,5,"W");a.put(11,6,"A")});
const _pxCrit=drawCritter;drawCritter=function(c){const R=TL(),x=c.x-cam.x,y=c.y-cam.y;
 if(c.k==="rabbit"){const hp=Math.abs(Math.sin(c.ph))*(Math.abs(c.vx)+Math.abs(c.vy)>20?4:1),moving=hp>2,k="rab"+(R.gd==="snow"?"s":"");if(!PXS[k])PXS[k]={rows:rabF(0),alt:{at:0,rows:rabF(1)},fps:0,col:R.gd==="snow"?"#e8ecf2":"#a8937a"};
  const spr=pxCompile(k,R.gd==="snow"?"#e8ecf2":"#a8937a","#fff");softShadow(x,y+6,7,2.5);pxDrawTo(ctx,spr,moving?1:0,"n",x+(c.vx<0?0:0),y+7-hp,c.vx<0,PXSC,0)}
 else if(c.k==="bird"){const fy=y-40-Math.sin(c.ph)*6;if(!PXS.bird)PXS.bird={rows:birdF(0),alt:{at:0,rows:birdF(1)},fps:0,col:R.cc};const spr=pxCompile("bird"+R.cc,R.cc,"#ffb03a");if(!PXS["bird"+R.cc])PXS["bird"+R.cc]=PXS.bird;
  pxDrawTo(ctx,pxCompile("bird"+R.cc,R.cc,"#ffb03a"),((c.ph*4)|0)%2,"n",x,fy+8,false,PXSC,0)}
 else _pxCrit(c)};
