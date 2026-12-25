/* ================= CASTLE INTERIORS: a separate dark dungeon map entered through the castle gate ================= */
/* INT = {ri, rx, ry} while inside. Nothing about it is saved: saves store the gate position outside, chest/boss flags live in P.cho. */
const CIN_BOSS=ri=>"cbk"+ri;
function cRect(x0,y0,x1,y1,t){for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(x>1&&y>1&&x<MW-2&&y<MH-2)map[y][x]=t}
function genInterior(){const R=REG[INT.ri];STRUCTS=[];map=[];for(let y=0;y<MH;y++){map[y]=[];for(let x=0;x<MW;x++)map[y][x]=1}
cRect(38,52,50,60,0);cRect(43,46,45,51,3);cRect(30,38,58,46,0);cRect(18,40,26,44,0);cRect(27,42,29,42,0);cRect(62,40,70,44,0);cRect(59,42,61,42,0);
/* Both crypt/gallery and eastern prison wings lead to the offset Warden arena. */
cRect(20,30,22,39,0);cRect(12,25,25,30,0);cRect(13,17,15,24,0);cRect(10,13,18,17,0);
cRect(65,30,67,39,0);cRect(61,26,75,30,0);cRect(73,16,75,25,0);cRect(64,12,78,16,0);
cRect(55,29,60,29,0);cRect(65,19,67,25,0);cRect(60,18,67,20,0);
cRect(34,34,36,37,3);cRect(34,26,54,33,0);cRect(50,19,52,25,3);
/* Winding gallery: west, north, east, south, east, north, then east into the arena. */
cRect(31,18,52,20,0);cRect(31,6,33,20,0);cRect(31,6,47,8,0);
cRect(45,6,47,14,0);cRect(45,12,58,14,0);cRect(56,4,58,14,0);
cRect(56,4,62,6,0);cRect(60,3,84,17,0);
/* An independent eastern approach enters from the prison through its south door. */
cRect(73,16,75,25,0);
/* library loop, west crypt maze, east prison wings and a hidden connecting passage */
cRect(26,47,36,49,0);cRect(26,44,28,46,0);cRect(35,47,37,54,0);cRect(36,53,38,55,0);
cRect(6,32,19,36,0);cRect(9,29,11,33,0);cRect(8,36,10,46,0);cRect(9,45,17,47,0);cRect(16,44,18,46,0);
cRect(6,20,10,23,0);cRect(10,21,14,21,0);cRect(7,8,9,19,0);cRect(8,7,24,9,0);cRect(23,9,25,16,0);cRect(24,15,28,17,0);
cRect(69,35,81,37,0);cRect(79,26,81,35,0);cRect(77,25,81,27,0);cRect(74,26,79,28,0);cRect(79,18,81,27,0);cRect(77,19,79,21,0);
cRect(56,47,69,49,0);cRect(56,44,58,47,0);cRect(68,45,70,47,0);cRect(71,46,78,51,0);cRect(69,47,71,49,0);
/* Keep the side arena separated from prison dead ends, with one broad south entrance. */
cRect(60,18,72,18,1);cRect(76,18,84,18,1);
/* optional hidden shortcut door, persisted through the usual interaction flags */
cRect(25,11,27,13,0);cRect(26,12,33,12,0);if(!P.cho["passage_"+P.ri])map[12][27]=1;
VIL.x=44;VIL.y=56;ARE.x=72;ARE.y=10;Object.assign(INT,{ex:44*T+16,ey:59*T,cx:79*T+16,cy:6*T+16,ax0:60,ay0:3,ax1:84,ay1:17,sx:49*T+16,sy:55*T+16})}
/* chest tier 0 common, 1 vault, 2 warden's hoard */
function popInterior(){const R=TL(),ri=INT.ri,cl=!!P.cho[CIN_BOSS(ri)];
genInterior();buildGround();expInit();if(P.cho["atlas_"+ri])revealKeepMap();
E=[];S=[];PR=[];EP=[];HZ=[];ZN=[];BL=[];FX=[];FL=[];LQ=[];crystal=null;MER=null;RM=null;merT=1e9;bossNow=null;nsp=0;BI=null;SECA=null;DR=[];SH=[];CH=[];TRAPS=[];EO=[];CR=[];WN=[];if(COMP)COMP={x:P.x,y:P.y,t:0};
const at=(x,y)=>({x:x*T+16,y:y*T+16}),put=(t,x,y,el)=>E.push(mk(t,at(x,y),el));
for(let i=0;i<4;i++)put(R.en[0],32+i*7,40+(i%2)*4,false);for(let i=0;i<4;i++)put(R.en[1],34+i*6,43-(i%2)*3,false);
put(R.en[2],40,39,true);put(R.en[2],48,39,true);put(R.en[1],21,42,true);put(R.en[1],66,42,true);
for(let i=0;i<3;i++)put(R.en[2],38+i*8,29+(i%2)*2,true);
if(!cl){for(let i=0;i<4;i++)put(R.en[(i%2)+1],63+i*6,14-(i%2)*4,true);
const b=mkBoss(keepWardenDef(ri),ri,at(72,10));b.cb=1;E.push(b)}
const wk=R.wk==="lava"?"geyser":"spike";for(let i=0;i<9;i++){const x=36+(i%5)*4+(i>4?2:0),y=28+(i>4?4:0)+(i%2);TRAPS.push({x:x*T+16,y:y*T+16,ph:"idle",t:1+i*.35,k:wk})}
TRAPS.push({x:44*T+16,y:49*T+16,ph:"idle",t:2,k:wk},{x:51*T+16,y:24*T+16,ph:"idle",t:1,k:wk});
for(const [x,y] of [[14,26],[20,28],[14,18],[65,33],[73,23],[76,14],[62,19]]){put(R.en[(x+y)%3],x,y,true);TRAPS.push({x:x*T+16,y:y*T+16,ph:"idle",t:1+(x%3)*.4,k:wk})}
for(const [x,y] of [[9,34],[15,46],[8,22],[23,8],[24,14],[79,32],[78,26],[74,49],[29,48]]){put(R.en[(x+y)%3],x,y,true);if((x+y)%2)TRAPS.push({x:x*T+16,y:y*T+16,ph:"idle",t:1.6,k:wk})}
const ch=(id,x,y,tier)=>{const cid="cin_"+ri+"_"+id;CH.push({id:cid,x:x*T+16,y:y*T+16,op:!!P.cho[cid],tier,lk:tier===2&&!cl})};
ch("a1",31,40,0);ch("a2",57,45,0);ch("v1",20,41,1);ch("v2",68,41,1);ch("b1",44,27,1);ch("h1",79,6,2);ch("deadwest",11,14,0);ch("deadeast",77,13,0);ch("crypt",7,34,1);ch("prison",80,20,1);
Ls=[{x:44*T+16,y:56*T,r:150,c:"#ffd98a"},{x:72*T+16,y:9*T,r:200,c:R.cc}];STRUCTS=[]}
function enterCastle(st){if(INT||!st||!st.gate)return;trans(()=>{saveExp();INT={ri:P.ri,rx:st.gate.x*T+16,ry:(st.gate.y+2)*T};populate();placePlayerHome();P.inv=1;musI=0;musT=0;state="play";save();notify("Castle",REG[INT.ri].n+" Keep","#c6a45b");say("You step into the keep. It is dark, and something stirs deeper inside.")})}
function leaveCastle(){if(!INT)return;trans(()=>{saveExp();const r=INT;INT=null;populate();P.x=r.rx;P.y=r.ry;P.inv=1;state="play";save();say("You return to the courtyard gate.")})}
function castBossDone(e){const ri=INT?INT.ri:P.ri;if(P.cho[CIN_BOSS(ri)])return;P.cho[CIN_BOSS(ri)]=1;CH.forEach(c=>c.lk=false);gainXP(Math.round((BR[ri].x||100)*.5));sfx("quest");burst(e.x,e.y,"#ffd35a",50,200);ring(e.x,e.y,"#ffd35a",140,.7);notify("Warden defeated","The Warden's hoard is open","#ffd35a");say("The Warden falls. The sealed chest in the Warden arena is open.");save()}
function castleNear(){if(state!=="play")return null;if(INT)return Math.hypot(P.x-INT.ex,P.y-INT.ey)<64?"leave":null;const st=STRUCTS.find(s=>s.kind==="castle"&&s.gate);if(st&&Math.hypot(P.x-(st.gate.x*T+16),P.y-(st.gate.y*T+16))<56)return st;return null}
function castleChest(ch){if(ch.lk){say("Sealed by the Warden. Defeat the boss first.");sfx("error");return}if(ch.op)return;
const tier=ch.tier,g=Math.round((60+P.ri*45)*(tier===2?7:tier===1?2.5:1)*(1+.25*(P.ng|0))*DF().gold*.75),m=tier===2?3+P.ri:tier;
ch.op=true;P.cho[ch.id]=1;P.gold+=g;P.mats+=m;P.pots+=tier===2?3:1;sfx("coin");burst(ch.x,ch.y,"#ffd35a",30,120);say((tier===2?"Warden's hoard":tier===1?"Vault chest":"Supply chest")+": +"+g+" gold, +"+m+" Soul Essence, +"+(tier===2?3:1)+" potion(s)");save()}
function interiorTile(g,x,y,t){const px=x*T,py=y*T,h=hash(x,y);g.fillStyle=t===1?"#222833":h<.5?"#57565a":"#605d60";g.fillRect(px,py,T,T);g.strokeStyle=t===1?"#10151f":"#36363e";g.strokeRect(px+.5,py+.5,T-1,T-1);
if(t===1){g.strokeStyle="#404653";g.beginPath();g.moveTo(px,py+16);g.lineTo(px+T,py+16);g.moveTo(px+16,py);g.lineTo(px+16,py+16);g.stroke();g.fillStyle="#4c515d";g.fillRect(px,py,T,3)}else{if(t===3){g.fillStyle="#6f2936";g.fillRect(px+5,py,T-10,T);g.fillStyle="#b89d61";g.fillRect(px+5,py,2,T);g.fillRect(px+T-7,py,2,T)}if(h<.12){g.fillStyle="#49464d";g.fillRect(px+6,py+12,8,2)}}}
function drawInterior(){drawKeepAtmosphere();drawKeepClutter();drawNPC(49,55,"Map seller","#5d4565","#c5bdae",false);const x=INT.ex-cam.x,y=INT.ey-cam.y;ctx.fillStyle="#171a25";ctx.fillRect(x-25,y-30,50,46);ctx.strokeStyle="#cfb77e";ctx.strokeRect(x-25,y-30,50,46);tx("EXIT",x,y-8,"#ffe3a5",12,"center");for(const [xx,yy] of [[39,54],[49,54],[35,30],[53,30],[61,5],[83,5],[61,16],[83,16]]){const fx=xx*T+16-cam.x,fy=yy*T-cam.y;ctx.fillStyle="#7b643e";ctx.fillRect(fx-3,fy,6,18);flame(fx,fy,0.7,"#ff934a","#ffe6a4")} }
const keepMapCost=()=>Math.round((90+P.ri*70)*(P.diff==="easy"?.85:P.diff==="hard"?1.15:1));
function revealKeepMap(){if(!EXA)return;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)expMark(x,y,1)}
function buyKeepMap(){const key="atlas_"+P.ri;if(P.cho[key])return say("The route to the Warden is marked on your map.");if(!pay(keepMapCost()))return;P.cho[key]=1;revealKeepMap();sfx("coin");say("Keep map purchased. Follow the winding gold route to the Warden.");save()}
/* Shared path points are also checked tile-by-tile by the regression harness. */
const KEEP_ROUTE=[[44,58],[44,42],[35,42],[35,30],[51,30],[51,19],[32,19],[32,7],[46,7],[46,13],[57,13],[57,5],[62,5],[62,10],[72,10]];
function drawKeepRoute(mx,my){ctx.strokeStyle="#ffe28a";ctx.lineWidth=2;ctx.beginPath();KEEP_ROUTE.forEach(([x,y],i)=>i?ctx.lineTo(mx+x*2,my+y*2):ctx.moveTo(mx+x*2,my+y*2));ctx.stroke();ctx.lineWidth=1;ctx.fillStyle="#ffe28a";ctx.fillRect(mx+ARE.x*2-2,my+ARE.y*2-2,4,4)}
function drawKeepClutter(){for(const [x,y,k] of [[39,54,0],[48,58,1],[32,39,1],[56,44,2],[23,43,0],[64,41,1],[38,31,2],[52,27,0],[30,19,1],[58,8,2],[13,27,1],[17,15,0],[63,28,2],[76,15,1],[66,20,0],[46,20,2]]){const px=x*T+16-cam.x,py=y*T+16-cam.y;ctx.save();ctx.translate(px,py);ctx.rotate(hash(x,y)*2.2-1);if(k===0){ctx.fillStyle="#717582";ctx.beginPath();ctx.moveTo(-9,-7);ctx.lineTo(9,-7);ctx.lineTo(12,8);ctx.lineTo(-12,8);ctx.closePath();ctx.fill();ctx.strokeStyle="#bbb6a2";ctx.stroke();ctx.fillStyle="#494e5b";ctx.fillRect(-4,-4,8,13);ctx.fillStyle="#9296a0";ctx.beginPath();ctx.arc(15,-2,7,Math.PI,0);ctx.fill();ctx.fillStyle="#222632";ctx.fillRect(10,-2,10,3)}else if(k===1){ctx.fillStyle="#a9a395";ctx.strokeStyle="#e1d6bd";ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,-11,7,8,0,0,6.28);ctx.fill();ctx.stroke();ctx.fillStyle="#171b24";ctx.beginPath();ctx.ellipse(-3,-12,2,2.5,0,0,6.28);ctx.ellipse(3,-12,2,2.5,0,0,6.28);ctx.fill();ctx.fillRect(-1,-8,2,3);ctx.fillStyle="#d4cbb5";ctx.fillRect(-4,-5,8,3);ctx.strokeStyle="#aaa28f";ctx.beginPath();for(let t=-3;t<=3;t+=2){ctx.moveTo(t,-5);ctx.lineTo(t,-2)}ctx.stroke();ctx.strokeStyle="#cfc5ad";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-1);ctx.lineTo(0,15);for(let r=0;r<4;r++){const yy=1+r*3;ctx.moveTo(-1,yy);ctx.quadraticCurveTo(-11,yy-4,-7,yy+3);ctx.moveTo(1,yy);ctx.quadraticCurveTo(11,yy-4,7,yy+3)}ctx.moveTo(-6,15);ctx.lineTo(6,15);ctx.moveTo(-4,16);ctx.lineTo(-9,24);ctx.lineTo(-14,26);ctx.moveTo(4,16);ctx.lineTo(9,24);ctx.lineTo(15,23);ctx.moveTo(-8,1);ctx.lineTo(-15,6);ctx.lineTo(-17,13);ctx.moveTo(8,1);ctx.lineTo(15,6);ctx.lineTo(20,3);ctx.stroke();ctx.fillStyle="#d8cfb9";for(const [xx,yy]of [[-9,24],[9,24],[-15,6],[15,6],[0,15]]){ctx.beginPath();ctx.arc(xx,yy,2,0,6.28);ctx.fill()}}else{ctx.fillStyle="#533f36";ctx.fillRect(-13,1,27,5);ctx.fillRect(-7,-8,5,21);ctx.strokeStyle="#afa89a";ctx.beginPath();ctx.moveTo(-14,-10);ctx.lineTo(14,10);ctx.stroke();ctx.fillStyle="#8a7651";ctx.fillRect(-9,-8,4,5)}ctx.restore()}}
/* Dedicated keep bosses: two named armored constructs with their own three patterns. */
function keepWardenDef(ri){const ash=ri===2,base=BOS[ri];return{n:ash?"Varkos, the Cinder Gaoler":"Aldren, the Iron Castellan",ti:ash?"Jailer of the Ash Vault":"The Empty Armor of Briar Keep",q:ash?"Every key was forged in fire.":"No living hand shall touch the hoard.",hp:Math.round(base.hp*1.18),atk:Math.round(base.atk*1.12),r:35,def:base.def+1,sp:88,cd:1.6,c1:ash?"#55464a":"#58697b",c2:ash?"#ff924e":"#91c8e5",eye:ash?"#ffe28a":"#d1f4ff",ft:[],pa:["cleave","swordrush","crownbreak","portcullis","bladefeint"],pb:["cleave","swordrush","crownbreak","keywheel","relicfall","bladefeint","pursuit"],die:ash?"ember":"shatter"}}
function drawKeepWarden(e){const B=e.B,x=e.x-cam.x,y=e.y-cam.y,r=B.r*e.sc,k=e.dy>0?Math.max(0,e.dy/2.4):1;ctx.save();ctx.translate(x,y);ctx.globalAlpha=k;ctx.scale(e.sc,e.sc);ctx.fillStyle="rgba(0,0,0,.4)";ctx.beginPath();ctx.ellipse(0,26,40,11,0,0,6.28);ctx.fill();
const col=e.fl>0?"#fff":B.c1,glow=e.wk>0?"#ffe28a":B.c2;ctx.fillStyle="#261e2c";ctx.beginPath();ctx.moveTo(-22,-30);ctx.lineTo(-35,27);ctx.lineTo(33,27);ctx.lineTo(20,-30);ctx.closePath();ctx.fill();
ctx.fillStyle=col;ctx.strokeStyle="#b8bec5";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-20,-24);ctx.lineTo(20,-24);ctx.lineTo(25,13);ctx.lineTo(12,24);ctx.lineTo(-12,24);ctx.lineTo(-25,13);ctx.closePath();ctx.fill();ctx.stroke();
for(const sx of [-1,1]){ctx.fillStyle=col;ctx.fillRect(sx<0?-38:24,-25,14,16);ctx.fillRect(sx<0?-32:23,-7,9,27);ctx.fillRect(sx<0?-19:7,23,12,15);ctx.fillStyle="#303947";ctx.fillRect(sx<0?-19:7,32,17,7)}
ctx.shadowColor=glow;ctx.shadowBlur=e.wk>0?18:9;ctx.fillStyle=glow;ctx.beginPath();ctx.moveTo(0,-10);ctx.lineTo(8,0);ctx.lineTo(0,11);ctx.lineTo(-8,0);ctx.closePath();ctx.fill();ctx.shadowBlur=0;
ctx.fillStyle=col;ctx.fillRect(-14,-47,28,23);ctx.fillStyle="#101723";ctx.fillRect(-11,-38,22,6);ctx.fillStyle=glow;ctx.fillRect(-9,-36,18,2);ctx.strokeStyle="#b4b8bd";ctx.beginPath();ctx.moveTo(0,-46);ctx.lineTo(0,-24);ctx.stroke();
/* Greatsword is held at the gauntlet. Wind-up, sweep and recovery match AI time. */
const aim=e.bladeAim==null?Math.atan2(P.y-e.y,P.x-e.x):e.bladeAim,qt=e.qt||0;
let ang=aim+.65;
if(e.at==="cleave"){const second=e.ph>=2&&qt>=1.42,t=second?qt-1.42:qt;ang=aim+(second?1:-1)*(t<.85?1.2:1.2-clamp((t-.85)/.33,0,1)*2.4)}
if(e.at==="crownbreak")ang=aim+(qt<1.05?-1.5:-1.5+clamp((qt-1.05)/.22,0,1)*1.5);
if(e.at==="swordrush")ang=aim+(qt<.85?1.5:0);
const step=e.at?Math.sin(qt*7)*2:Math.sin(tm*5)*1.5;
/* raised pauldrons, crown horns and layered leg armor */
ctx.fillStyle=col;ctx.strokeStyle="#d5c8aa";for(const sign of [-1,1]){ctx.beginPath();ctx.moveTo(sign*21,-29);ctx.lineTo(sign*45,-34);ctx.lineTo(sign*39,-12);ctx.lineTo(sign*24,-16);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(sign*9,-45);ctx.lineTo(sign*21,-63);ctx.lineTo(sign*16,-40);ctx.fill();ctx.fillRect(sign<0?-20:8,24+sign*step,12,12)}
ctx.save();ctx.translate(0,-4);ctx.rotate(ang);ctx.strokeStyle=col;ctx.lineWidth=13;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(14,4);ctx.lineTo(33,0);ctx.stroke();ctx.lineCap="butt";ctx.fillStyle="#24232e";ctx.fillRect(24,-5,23,10);ctx.fillStyle="#bca36b";ctx.fillRect(41,-19,7,38);ctx.fillRect(24,-7,5,14);
ctx.shadowColor=glow;ctx.shadowBlur=e.at?13:5;ctx.fillStyle=e.fl>0?"#fff":"#b8c6d3";ctx.beginPath();ctx.moveTo(48,-11);ctx.lineTo(104,-8);ctx.lineTo(120,0);ctx.lineTo(104,8);ctx.lineTo(48,11);ctx.closePath();ctx.fill();ctx.strokeStyle="#eef8ff";ctx.lineWidth=2;ctx.stroke();ctx.fillStyle=glow;ctx.fillRect(51,-2,53,4);ctx.shadowBlur=0;ctx.fillStyle=col;ctx.fillRect(29,-8,11,16);ctx.strokeStyle="#d6c39d";ctx.strokeRect(29,-8,11,16);ctx.restore();
if(e.at){ctx.strokeStyle=B.c2;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,1,43+Math.sin(tm*8)*3,0,6.28);ctx.stroke()}if(e.wk>0)tx("EXPOSED!",0,-59,"#ffe28a",12,"center",1);ctx.restore()}
function keepInteract(){if(!INT)return false;const near=(x,y)=>Math.hypot(P.x-(x*T+16),P.y-(y*T+16))<50;
if(near(27,12)){if(!P.cho['passage_'+P.ri]){P.cho['passage_'+P.ri]=1;map[12][27]=0;buildGround();sfx('secret');say('A loose stone slides aside. A hidden passage opens.');save()}else say('The hidden passage is open.');return true}
if(near(31,48)){const k='altar_'+P.ri;if(P.cho[k])say('The quiet altar has spent its blessing.');else{P.cho[k]=1;P.hp=P.mh;P.mp=P.mm;sfx('potion');ring(P.x,P.y,'#9fe0ff',90,.8);say('The old altar restores your health and mana. Its light fades.');save()}return true}return false}
function drawKeepAtmosphere(){const wall=(x,y)=>{const px=x*T-cam.x,py=y*T-cam.y;return[px,py]};
/* banners */for(const [x,y] of [[39,53],[49,53],[29,8],[59,8],[7,33],[75,47]]){const [px,py]=wall(x,y);ctx.fillStyle='#75664c';ctx.fillRect(px+3,py,26,3);ctx.fillStyle=P.ri===2?'#6f2a25':'#303f6b';ctx.beginPath();ctx.moveTo(px+5,py+3);ctx.lineTo(px+27,py+3);ctx.lineTo(px+26,py+33);ctx.lineTo(px+16,py+27);ctx.lineTo(px+6,py+33);ctx.fill();ctx.strokeStyle='#baa56c';ctx.stroke();ctx.fillStyle='#bca36e';ctx.fillRect(px+14,py+10,4,12)}
/* pillars with plinth and capital, decorative wall-side placement */for(const [x,y]of [[30,38],[58,38],[34,26],[54,26],[28,6],[60,6],[6,32],[81,35]]){const [px,py]=wall(x,y);ctx.fillStyle='#313641';ctx.fillRect(px+5,py+6,25,29);ctx.fillStyle='#777984';ctx.fillRect(px+7,py-8,18,37);ctx.fillStyle='#4a4c58';ctx.fillRect(px+19,py-7,6,35);ctx.fillStyle='#92939a';ctx.fillRect(px+3,py-10,26,7);ctx.fillRect(px+3,py+26,26,7)}
/* cobweb fans */for(const [x,y]of [[10,13],[18,40],[62,40],[28,6],[60,6],[6,20],[71,46]]){const [px,py]=wall(x,y);ctx.strokeStyle='rgba(203,204,204,.45)';ctx.lineWidth=.7;ctx.beginPath();for(let i=0;i<=4;i++){const a=i*Math.PI/8;ctx.moveTo(px,py);ctx.lineTo(px+Math.cos(a)*30,py+Math.sin(a)*30)}for(const r of [10,20,30])ctx.arc(px,py,r,0,Math.PI/2);ctx.stroke();ctx.lineWidth=1}
/* hanging chains and empty prison cages */for(const [x,y] of [[72,27],[79,29],[75,48],[78,19]]){const [px,py]=wall(x,y);ctx.strokeStyle='#8a8275';ctx.lineWidth=2;for(let j=0;j<4;j++){ctx.beginPath();ctx.ellipse(px+16,py-16+j*6,2,4,0,0,6.28);ctx.stroke()}ctx.fillStyle='rgba(10,13,22,.65)';ctx.fillRect(px+3,py+8,27,27);ctx.strokeStyle='#6b6d74';ctx.strokeRect(px+3,py+8,27,27);for(let j=7;j<30;j+=6){ctx.beginPath();ctx.moveTo(px+j,py+8);ctx.lineTo(px+j,py+35);ctx.stroke()}ctx.lineWidth=1}
/* stone coffins in crypt */for(const [x,y]of [[7,33],[13,33],[10,45],[7,21]]){const [px,py]=wall(x,y);ctx.fillStyle='#4f4c51';ctx.beginPath();ctx.moveTo(px+4,py-8);ctx.lineTo(px+21,py-8);ctx.lineTo(px+27,py+2);ctx.lineTo(px+23,py+31);ctx.lineTo(px+3,py+31);ctx.lineTo(px,py+2);ctx.closePath();ctx.fill();ctx.strokeStyle='#91878a';ctx.stroke();ctx.fillStyle='#867a7b';ctx.fillRect(px+11,py,3,20);ctx.fillRect(px+6,py+6,13,3)}
/* once-per-castle restorative altar, and secret-passage crack */{const [px,py]=wall(31,48);ctx.fillStyle='#68667b';ctx.fillRect(px,py+3,31,18);ctx.fillStyle='#9991aa';ctx.fillRect(px-2,py,35,5);ctx.fillStyle=P.cho['altar_'+P.ri]?'#403e48':'#9fe0ff';ctx.beginPath();ctx.arc(px+16,py-4,6,0,6.28);ctx.fill()}
if(!P.cho['passage_'+P.ri]){const [px,py]=wall(27,12);ctx.strokeStyle='#d1b572';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px+8,py+1);ctx.lineTo(px+18,py+10);ctx.lineTo(px+11,py+20);ctx.lineTo(px+21,py+30);ctx.stroke();ctx.lineWidth=1}}
