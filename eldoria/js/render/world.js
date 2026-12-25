/* ================= RENDER: WORLD ================= */
let VG=null,LC=null,LX=null;
function mkOverlays(){VG=document.createElement("canvas");VG.width=VW;VG.height=VH;const g=VG.getContext("2d"),gr=g.createRadialGradient(VW/2,VH/2,200,VW/2,VH/2,620);gr.addColorStop(0,"rgba(10,20,40,0)");gr.addColorStop(1,"rgba(5,8,15,.6)");g.fillStyle=gr;g.fillRect(0,0,VW,VH);LC=document.createElement("canvas");LC.width=VW;LC.height=VH;LX=LC.getContext("2d")}
function drawWater0(R,sx,sy,tx,ty){const o=Math.sin(tm*2+tx+ty)*4,k=R.wk;
if(k==="lava"){ctx.fillStyle=R.w;ctx.fillRect(sx,sy,T,T);ctx.fillStyle=`rgba(255,${190+Math.sin(tm*3+tx*2+ty)*50|0},60,.65)`;ctx.beginPath();ctx.arc(sx+16+o,sy+16+Math.cos(tm*2+tx)*4,8+Math.sin(tm*4+ty)*3,0,6.28);ctx.fill();ctx.strokeStyle="rgba(255,240,150,.6)";ctx.beginPath();ctx.moveTo(sx+4,sy+10+o/2);ctx.quadraticCurveTo(sx+16,sy+4+o,sx+28,sy+10+o/2);ctx.stroke();return}
if(k==="ice"){ctx.fillStyle=R.w;ctx.fillRect(sx,sy,T,T);ctx.strokeStyle="rgba(220,245,255,.7)";ctx.beginPath();ctx.moveTo(sx+4,sy+6);ctx.lineTo(sx+14,sy+16);ctx.lineTo(sx+28,sy+10);ctx.moveTo(sx+14,sy+16);ctx.lineTo(sx+10,sy+28);ctx.stroke();if(((tm*2+tx*3+ty)%5)<.2){ctx.fillStyle="#fff";ctx.fillRect(sx+8+(tx*7%16),sy+8,3,3)}return}
if(k==="void"){ctx.fillStyle=R.w;ctx.fillRect(sx,sy,T,T);ctx.strokeStyle=`rgba(190,110,255,${.35+.25*Math.sin(tm*2+tx+ty)})`;ctx.beginPath();ctx.arc(sx+16,sy+16,6+Math.sin(tm*2+tx)*4+4,0,6.28);ctx.stroke();return}
ctx.fillStyle=R.w;ctx.fillRect(sx,sy,T,T);ctx.strokeStyle="rgba(170,215,255,.35)";ctx.beginPath();ctx.moveTo(sx+4,sy+10+o/2);ctx.quadraticCurveTo(sx+16,sy+4+o,sx+28,sy+10+o/2);ctx.moveTo(sx+4,sy+22-o/2);ctx.quadraticCurveTo(sx+16,sy+16-o,sx+28,sy+22-o/2);ctx.stroke()}
function drawDeco0(R,sx,sy,tx,ty,h){const sw=Math.sin(tm*1.2+tx)*1.5,g=h<.5?R.tc:[R.tc[1],R.tc[0]];ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(sx+16,sy+28,13,5,0,0,6.28);ctx.fill();
switch(R.dec){
case"pine":ctx.fillStyle="#4a3524";ctx.fillRect(sx+14,sy+20,5,9);ctx.fillStyle=g[0];for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(sx+16+sw*(i/3),sy-4+i*8);ctx.lineTo(sx+30-i,sy+14+i*6);ctx.lineTo(sx+2+i,sy+14+i*6);ctx.fill()}ctx.fillStyle="rgba(255,255,255,.85)";ctx.beginPath();ctx.moveTo(sx+16+sw,sy-4);ctx.lineTo(sx+22,sy+6);ctx.lineTo(sx+10,sy+6);ctx.fill();break;
case"spire":ctx.fillStyle=g[0];ctx.beginPath();ctx.moveTo(sx+16,sy-14);ctx.lineTo(sx+28,sy+28);ctx.lineTo(sx+4,sy+28);ctx.fill();ctx.fillStyle=`rgba(255,90,40,${.3+.2*Math.sin(tm*3+tx)})`;ctx.fillRect(sx+14,sy+6,3,16);break;
case"cactus":ctx.fillStyle=g[0];rr(sx+12,sy+2,8,27,4);ctx.fill();rr(sx+4,sy+10,6,12,3);ctx.fill();rr(sx+22,sy+6,6,14,3);ctx.fill();ctx.fillStyle="#e8d28a";ctx.fillRect(sx+15,sy,2,3);break;
case"coral":ctx.fillStyle=g[0];ctx.beginPath();ctx.arc(sx+10,sy+14,9,0,6.28);ctx.arc(sx+22,sy+10,8,0,6.28);ctx.arc(sx+16,sy+20,8,0,6.28);ctx.fill();ctx.fillStyle=g[1];ctx.beginPath();ctx.arc(sx+13+sw,sy+8,5,0,6.28);ctx.fill();break;
case"volcano":ctx.fillStyle="#3a2a24";ctx.beginPath();ctx.moveTo(sx+2,sy+29);ctx.lineTo(sx+12,sy+4);ctx.lineTo(sx+20,sy+4);ctx.lineTo(sx+30,sy+29);ctx.fill();ctx.fillStyle=`rgba(255,${90+60*Math.sin(tm*4+tx)|0},30,.9)`;ctx.beginPath();ctx.ellipse(sx+16,sy+5,5,2.5,0,0,6.28);ctx.fill();break;
case"dead":ctx.strokeStyle="#4a4a55";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(sx+16,sy+29);ctx.lineTo(sx+16+sw,sy+8);ctx.moveTo(sx+16,sy+18);ctx.lineTo(sx+6,sy+8);ctx.moveTo(sx+16,sy+14);ctx.lineTo(sx+27,sy+4);ctx.stroke();ctx.lineWidth=1;break;
case"cloud":ctx.fillStyle="#f4f8ff";ctx.beginPath();ctx.arc(sx+10,sy+18,9,0,6.28);ctx.arc(sx+22,sy+16,10,0,6.28);ctx.arc(sx+16+sw,sy+9,9,0,6.28);ctx.fill();ctx.fillStyle="#cfe2f8";ctx.fillRect(sx+4,sy+22,24,5);break;
case"voidc":ctx.fillStyle=g[0];ctx.beginPath();ctx.moveTo(sx+16,sy-8);ctx.lineTo(sx+28,sy+14);ctx.lineTo(sx+16,sy+28);ctx.lineTo(sx+4,sy+14);ctx.fill();ctx.fillStyle=`rgba(220,160,255,${.4+.3*Math.sin(tm*2+tx)})`;ctx.fillRect(sx+14,sy+6,4,16);break;
case"gold":ctx.fillStyle="#b89838";ctx.fillRect(sx+10,sy+10,12,19);ctx.fillStyle=g[1];ctx.beginPath();ctx.moveTo(sx+16,sy-4);ctx.lineTo(sx+26,sy+10);ctx.lineTo(sx+6,sy+10);ctx.fill();ctx.fillStyle=`rgba(255,255,220,${.4+.3*Math.sin(tm*3+tx)})`;ctx.fillRect(sx+15,sy+2,2,6);break;
default:ctx.fillStyle="#4a3524";ctx.fillRect(sx+13,sy+14,6,15);ctx.fillStyle=g[0];ctx.beginPath();ctx.arc(sx+16+sw,sy+8,15,0,6.28);ctx.fill();ctx.fillStyle=g[1];ctx.beginPath();ctx.arc(sx+12+sw,sy+4,9,0,6.28);ctx.fill()}}
function drawDeco(R,sx,sy,tx,ty,h){drawDeco0(R,sx,sy,tx,ty,h);const sw=Math.sin(tm*1.2+tx)*1.5,h2=hash(tx+5,ty+11),d=R.dec;
if(["pine","spire","cactus","coral","volcano","dead","cloud","voidc","gold"].indexOf(d)<0){ctx.fillStyle="rgba(0,0,0,.28)";ctx.fillRect(sx+13,sy+14,2,15);ctx.fillStyle="rgba(255,255,255,.12)";ctx.fillRect(sx+17,sy+16,1,11);ctx.fillStyle="rgba(0,0,0,.2)";ctx.beginPath();ctx.arc(sx+18+sw,sy+14,10,.2,2.9);ctx.fill();
ctx.fillStyle="rgba(255,255,200,.2)";for(let i=0;i<5;i++)ctx.fillRect(sx+8+((h2*97*(i+1))%16)+sw,sy+(i*3+((h*53*i)%5)),2,2);ctx.fillStyle="rgba(0,0,0,.18)";for(let i=0;i<3;i++)ctx.fillRect(sx+10+i*5+sw,sy+13+(i%2)*2,3,2)}
else if(d==="pine"){ctx.fillStyle="rgba(0,0,0,.18)";for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(sx+16,sy-4+i*8);ctx.lineTo(sx+16,sy+14+i*6);ctx.lineTo(sx+30-i,sy+14+i*6);ctx.fill()}}
else if(d==="cactus"){ctx.strokeStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.moveTo(sx+16,sy+4);ctx.lineTo(sx+16,sy+27);ctx.stroke();ctx.fillStyle="#f2e6a8";for(let i=0;i<4;i++)ctx.fillRect(sx+12+(i%2)*7,sy+7+i*5,1,2);ctx.fillStyle="#ff7aa8";ctx.beginPath();ctx.arc(sx+16,sy+1,2.5,0,6.28);ctx.fill()}
else if(d==="dead"){ctx.strokeStyle="rgba(255,255,255,.12)";ctx.beginPath();ctx.moveTo(sx+17,sy+28);ctx.lineTo(sx+17+sw,sy+9);ctx.stroke()}
ctx.strokeStyle="rgba(150,210,100,.55)";ctx.lineWidth=1.2;ctx.beginPath();for(let i=0;i<4;i++){const bx=sx+4+i*8+(h2*5|0);ctx.moveTo(bx,sy+29);ctx.quadraticCurveTo(bx+1+sw*.3,sy+25,bx+2+sw*.5,sy+22)}ctx.stroke();ctx.lineWidth=1;
if(h2>.82&&d!=="cloud"){ctx.fillStyle="#e9e2cf";ctx.fillRect(sx+23,sy+25,2,4);ctx.fillStyle="#c8483a";ctx.beginPath();ctx.arc(sx+24,sy+25,3.5,3.14,6.28);ctx.fill();ctx.fillStyle="#fff";ctx.fillRect(sx+23,sy+23,1,1)}}
function flame(x,y,s,c1,c2){const f=Math.sin(tm*14+x*.3)*2;ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(x-5*s,y);ctx.quadraticCurveTo(x-6*s,y-9*s,x+f,y-18*s-f);ctx.quadraticCurveTo(x+6*s,y-9*s,x+5*s,y);ctx.fill();ctx.fillStyle=c2;ctx.beginPath();ctx.moveTo(x-2.5*s,y);ctx.quadraticCurveTo(x-3*s,y-6*s,x+f*.5,y-11*s);ctx.quadraticCurveTo(x+3*s,y-6*s,x+2.5*s,y);ctx.fill()}
function drawWater(R,sx,sy,tx,ty){drawWater0(R,sx,sy,tx,ty);{const hh=hash(tx*3,ty*5);if(map[ty][tx]===2){if(hh>.8){ctx.fillStyle="rgba(255,255,255,"+(.2+.3*Math.sin(tm*3+tx*2+ty))+")";ctx.fillRect(sx+8+(tx*5%14),sy+10+(ty*3%10),3,1.5)}if(hh>.93&&R.wk==="water"){ctx.fillStyle="#3f8a4a";ctx.beginPath();ctx.ellipse(sx+16,sy+17+Math.sin(tm*1.5+tx)*1,7,4,0,.4,6.1);ctx.fill();ctx.fillStyle="#f6b8d0";ctx.beginPath();ctx.arc(sx+17,sy+16,2,0,6.28);ctx.fill()}}}
if(map[ty][tx]===4){ctx.fillStyle=R.br;ctx.fillRect(sx+1,sy+2,T-2,T-4);ctx.fillStyle="rgba(0,0,0,.28)";for(let q=4;q<T;q+=8)ctx.fillRect(sx+1,sy+q,T-2,2);ctx.fillStyle="rgba(255,235,180,.25)";ctx.fillRect(sx+1,sy+2,3,T-4);ctx.fillRect(sx+T-4,sy+2,3,T-4);return}
const up=ty>0&&map[ty-1][tx]!==2&&map[ty-1][tx]!==4,dn=ty<MH-1&&map[ty+1][tx]!==2&&map[ty+1][tx]!==4;ctx.fillStyle=R.sh;if(up){ctx.globalAlpha=.45;ctx.fillRect(sx,sy,T,4)}if(dn){ctx.globalAlpha=.3;ctx.fillRect(sx,sy+T-3,T,3)}ctx.globalAlpha=1}
function drawBuildings(R){const cx=VIL.x*T+16-cam.x,cy=VIL.y*T-cam.y;
[[-2.2,-3.1,0],[2.4,-3.2,1]].forEach(t=>{const X=cx+t[0]*T,Y=cy+t[1]*T,c=R.hc[t[2]];ctx.fillStyle="#000a";ctx.beginPath();ctx.ellipse(X,Y+22,36,8,0,0,6.28);ctx.fill();ctx.fillStyle=R.wc;ctx.beginPath();ctx.moveTo(X-34,Y+20);ctx.lineTo(X,Y-30);ctx.lineTo(X+34,Y+20);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(X-34,Y+20);ctx.lineTo(X,Y-30);ctx.lineTo(X-6,Y+20);ctx.fill();ctx.fillStyle="#2a1a10";ctx.beginPath();ctx.moveTo(X-7,Y+20);ctx.lineTo(X+1,Y-4);ctx.lineTo(X+9,Y+20);ctx.fill();ctx.strokeStyle="#5a3a1a";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X,Y-30);ctx.lineTo(X,Y-42);ctx.stroke();ctx.lineWidth=1;ctx.fillStyle=R.cc;ctx.beginPath();ctx.moveTo(X,Y-42);ctx.lineTo(X+12+Math.sin(tm*4+X)*2,Y-38);ctx.lineTo(X,Y-34);ctx.fill()});
const fx=cx,fy=(VIL.y+1)*T-cam.y;ctx.fillStyle="rgba(0,0,0,.35)";ctx.beginPath();ctx.ellipse(fx,fy+4,12,4,0,0,6.28);ctx.fill();ctx.fillStyle="#5a381e";ctx.fillRect(fx-8,fy+1,16,4);ctx.fillRect(fx-5,fy-1,10,3);flame(fx,fy+1,1.2,"#ff8a2a","#ffe28a");
ctx.fillStyle=R.pc;for(let i=0;i<8;i++){const a=i*.8,X=ARE.x*T+16+Math.cos(a)*150-cam.x,Y=ARE.y*T+16+Math.sin(a)*120-cam.y;ctx.fillRect(X-6,Y-24,12,34);ctx.fillStyle="#8a8e98";ctx.fillRect(X-8,Y-28,16,6);if(R.bz&&i%2===0)flame(X,Y-28,1,"#ff7a2a","#ffe28a");ctx.fillStyle=R.pc}}
function drawShrine(s){const x=s.x-cam.x,y=s.y-cam.y;ctx.fillStyle="rgba(0,0,0,.35)";ctx.beginPath();ctx.ellipse(x,y+8,13,4,0,0,6.28);ctx.fill();ctx.fillStyle="#5a626e";rr(x-11,y-14,22,22,5);ctx.fill();ctx.fillStyle="#7a828e";ctx.fillRect(x-11,y-14,22,4);if(s.cd<=0){const p=.6+.4*Math.sin(tm*3.5);ctx.fillStyle="#7ef0ff";ctx.shadowColor="#7ef0ff";ctx.shadowBlur=16*p;ctx.beginPath();ctx.arc(x,y-20-Math.sin(tm*3)*2,5,0,6.28);ctx.fill();ctx.shadowBlur=0}}
function drawChest(c){const x=c.x-cam.x,y=c.y-cam.y;ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(x,y+8,12,4,0,0,6.28);ctx.fill();ctx.fillStyle=c.op?"#4a3a28":"#7d5127";rr(x-10,y-8,20,15,3);ctx.fill();ctx.strokeStyle=c.op?"#666":c.lk?"#ba6cff":"#ffd35a";ctx.strokeRect(x-10,y-8,20,15);if(!c.op){ctx.fillStyle="#ffd35a";ctx.fillRect(x-2,y-3,4,4)}else{ctx.fillStyle="#2a1a0a";ctx.fillRect(x-9,y-8,18,4)}}
function drawDrop(d){const x=d.x-cam.x,y=d.y-cam.y-Math.abs(Math.sin(tm*6+d.x))*3;if(d.t<3&&((tm*8)|0)%2)return;ctx.shadowBlur=8;if(d.k==="gold"){ctx.shadowColor="#ffd35a";ctx.fillStyle="#ffd35a";ctx.beginPath();ctx.arc(x,y,4,0,6.28);ctx.fill();ctx.fillStyle="#fff3b0";ctx.fillRect(x-1,y-2,2,2)}else{const c=d.k==="hp"?"#ff6b7a":"#6fb0ff";ctx.shadowColor=c;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,4.5,0,6.28);ctx.fill()}ctx.shadowBlur=0}
function drawEggObj(o){const g=o.g,x=o.x-cam.x,y=o.y-cam.y;if(g.k==="merchant")return;if(g.secret&&!(P.sr&&P.sr[P.ri]&1))return;if(P.eggs[g.id]&&g.k!=="combo")return;const near=Math.hypot(P.x-o.x,P.y-o.y)<200,sp=near?.5+.5*Math.sin(tm*4+o.x):0;
ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(x,y+8,12,4,0,0,6.28);ctx.fill();
switch(g.deco){
case"cat":ctx.fillStyle="#7a7e88";rr(x-9,y-8,18,14,6);ctx.fill();ctx.beginPath();ctx.arc(x+6,y-10,6,0,6.28);ctx.fill();ctx.beginPath();ctx.moveTo(x+2,y-14);ctx.lineTo(x+4,y-20);ctx.lineTo(x+7,y-14);ctx.moveTo(x+7,y-14);ctx.lineTo(x+10,y-20);ctx.lineTo(x+12,y-13);ctx.fill();ctx.strokeStyle="#7a7e88";ctx.lineWidth=3;ctx.beginPath();ctx.arc(x-9,y,5,-1.5,1.5);ctx.stroke();ctx.lineWidth=1;break;
case"talktree":ctx.fillStyle="#4a3524";rr(x-6,y-14,12,24,3);ctx.fill();ctx.fillStyle="#2a6a30";ctx.beginPath();ctx.arc(x,y-20,16,0,6.28);ctx.fill();ctx.fillStyle="#1a1008";ctx.fillRect(x-4,y-10,3,3);ctx.fillRect(x+2,y-10,3,3);ctx.fillRect(x-3,y-4,6,2);break;
case"portal":ctx.fillStyle="#bfe8ff";ctx.fillRect(x-10,y-30,20,34);ctx.fillStyle="rgba(255,255,255,.6)";for(let i=0;i<5;i++)ctx.fillRect(x-9+i*4,y-30+((tm*60+i*13)%34),2,8);break;
case"wfchest":ctx.fillStyle="#dff4ff";ctx.fillRect(x-10,y-26,20,30);ctx.fillStyle="rgba(150,200,255,.6)";for(let i=0;i<4;i++)ctx.fillRect(x-8+i*5,y-26+((tm*50+i*9)%30),2,6);ctx.fillStyle="#8a6a3a";ctx.fillRect(x-5,y-2,10,7);break;
case"cave":ctx.fillStyle="#3a4a5a";ctx.beginPath();ctx.arc(x,y+4,16,3.14,0);ctx.fill();ctx.fillStyle="#0a0e14";ctx.beginPath();ctx.arc(x,y+4,9,3.14,0);ctx.fill();break;
case"rune":{const syms=[0,1,2];const s=o.i;ctx.fillStyle="#5a5e68";rr(x-9,y-14,18,22,4);ctx.fill();ctx.strokeStyle=o.on?"#8affd8":"#a8a8b8";ctx.lineWidth=2;ctx.beginPath();if(s===0){ctx.moveTo(x,y-10);ctx.lineTo(x+6,y);ctx.lineTo(x-6,y);ctx.closePath()}else if(s===1)ctx.arc(x,y-5,5,0,6.28);else{ctx.moveTo(x,y-11);ctx.lineTo(x+5,y-5);ctx.lineTo(x,y+1);ctx.lineTo(x-5,y-5);ctx.closePath()}ctx.stroke();ctx.lineWidth=1;if(o.on){ctx.fillStyle="rgba(138,255,216,.3)";ctx.fillRect(x-9,y-14,18,22)}break}
case"vault":ctx.fillStyle="#4a4458";rr(x-14,y-18,28,26,4);ctx.fill();ctx.strokeStyle="#c6a45b";rr(x-14,y-18,28,26,4);ctx.stroke();ctx.fillStyle="#c6a45b";ctx.beginPath();ctx.arc(x,y-5,5,0,6.28);ctx.fill();break;
case"jester":ctx.fillStyle="#c84a8a";rr(x-7,y-12,14,18,4);ctx.fill();ctx.fillStyle="#f1c9a0";ctx.beginPath();ctx.arc(x,y-17,6,0,6.28);ctx.fill();ctx.fillStyle="#4a8ac8";ctx.beginPath();ctx.moveTo(x-8,y-20);ctx.lineTo(x-12,y-30);ctx.lineTo(x,y-22);ctx.lineTo(x+12,y-30);ctx.lineTo(x+8,y-20);ctx.fill();break;
case"dig":ctx.fillStyle="rgba(120,90,40,.5)";ctx.beginPath();ctx.ellipse(x,y+2,9,4,0,0,6.28);ctx.fill();ctx.fillStyle="rgba(255,255,255,.5)";ctx.fillRect(x-2,y,4,1);break;
case"wisp":{const yy=y-14+Math.sin(tm*3)*4;ctx.fillStyle="rgba(140,230,255,.35)";ctx.beginPath();ctx.arc(x,yy,12,0,6.28);ctx.fill();ctx.fillStyle="#d8f8ff";ctx.beginPath();ctx.arc(x,yy,5,0,6.28);ctx.fill();break}
case"egg":ctx.fillStyle="#d8503a";ctx.beginPath();ctx.ellipse(x,y-4,8,11,0,0,6.28);ctx.fill();ctx.fillStyle="#ffd35a";ctx.fillRect(x-4,y-8,3,3);ctx.fillRect(x+1,y-1,3,3);break;
case"ghost":{const yy=y-16+Math.sin(tm*2)*3;ctx.globalAlpha=.65;ctx.fillStyle="#dfe8ff";ctx.beginPath();ctx.arc(x,yy,9,3.14,0);ctx.lineTo(x+9,yy+14);for(let i=0;i<4;i++)ctx.lineTo(x+9-i*4.5-2,yy+14+(i%2?-3:3));ctx.fill();ctx.fillStyle="#223";ctx.fillRect(x-4,yy-2,2,3);ctx.fillRect(x+2,yy-2,2,3);ctx.globalAlpha=1;break}
case"lib":ctx.fillStyle="#6a4a2a";ctx.fillRect(x-14,y-22,28,28);ctx.fillStyle="#2a1a0a";for(let i=0;i<3;i++){ctx.fillRect(x-12,y-19+i*9,24,2)}ctx.fillStyle="#c86a4a";ctx.fillRect(x-10,y-26+0,4,6);ctx.fillStyle="#4a7ac8";ctx.fillRect(x-4,y-17,4,7);ctx.fillStyle="#6ac86a";ctx.fillRect(x+3,y-8,4,7);break;
case"skychest":ctx.fillStyle="#f4f8ff";ctx.beginPath();ctx.ellipse(x,y+6,18,6,0,0,6.28);ctx.fill();ctx.fillStyle="#c6a45b";ctx.fillRect(x-9,y-8,18,13);ctx.fillStyle="#ffe28a";ctx.fillRect(x-9,y-8,18,4);break;
case"mirror":ctx.fillStyle="#2a2438";rr(x-11,y-34,22,40,6);ctx.fill();ctx.fillStyle=`rgba(190,170,255,${.35+.15*Math.sin(tm*2)})`;rr(x-8,y-31,16,34,4);ctx.fill();break;
case"msg":ctx.fillStyle="#4a3a50";ctx.fillRect(x-12,y-18,24,24);ctx.strokeStyle="rgba(255,255,255,.4)";ctx.beginPath();ctx.moveTo(x-8,y-12);ctx.lineTo(x+8,y-12);ctx.moveTo(x-8,y-6);ctx.lineTo(x+4,y-6);ctx.moveTo(x-8,y);ctx.lineTo(x+6,y);ctx.stroke();break;
case"mushring":{for(let i=0;i<6;i++){const a=i/6*6.28,mx=x+Math.cos(a)*16,my=y+Math.sin(a)*9;ctx.fillStyle="#e8e0c8";ctx.fillRect(mx-1,my-6,2,5);ctx.fillStyle="#c86a5a";ctx.beginPath();ctx.arc(mx,my-7,4,3.14,0);ctx.fill()}ctx.fillStyle=`rgba(160,255,190,${.12+.08*Math.sin(tm*2)})`;ctx.beginPath();ctx.ellipse(x,y,14,7,0,0,6.28);ctx.fill();break}
case"horn":ctx.fillStyle="#8a7a5a";ctx.beginPath();ctx.moveTo(x-12,y+2);ctx.lineTo(x+10,y-8);ctx.lineTo(x+10,y+6);ctx.closePath();ctx.fill();ctx.fillStyle="#c6a45b";ctx.beginPath();ctx.ellipse(x+10,y-1,4,8,0,0,6.28);ctx.fill();ctx.fillStyle="#5a4a3a";ctx.fillRect(x-14,y,5,4);break;
case"lever":{ctx.fillStyle="#4a4a55";rr(x-8,y+2,16,6,2);ctx.fill();ctx.strokeStyle=o.on?"#8affd8":"#b8a88a";ctx.lineWidth=4;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(x,y+3);ctx.lineTo(x+(o.on?8:-8),y-14);ctx.stroke();ctx.lineWidth=1;ctx.lineCap="butt";ctx.fillStyle=o.on?"#8affd8":"#c8503a";ctx.beginPath();ctx.arc(x+(o.on?8:-8),y-15,4,0,6.28);ctx.fill();break}
case"scarab":{ctx.fillStyle="#c6a45b";ctx.beginPath();ctx.ellipse(x,y-3,9,7,0,0,6.28);ctx.fill();ctx.strokeStyle="#8a6a2a";ctx.beginPath();ctx.moveTo(x,y-10);ctx.lineTo(x,y+4);ctx.stroke();ctx.fillStyle="#ffe28a";ctx.beginPath();ctx.arc(x-3,y-5,2,0,6.28);ctx.arc(x+3,y-5,2,0,6.28);ctx.fill();ctx.strokeStyle="#c6a45b";for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(x-8,y-3+i*3);ctx.lineTo(x-13,y-1+i*4);ctx.moveTo(x+8,y-3+i*3);ctx.lineTo(x+13,y-1+i*4);ctx.stroke()}ctx.lineWidth=1;break}
case"pearl":{ctx.fillStyle="#5a7a8a";ctx.beginPath();ctx.ellipse(x,y+3,14,7,0,3.14,0);ctx.fill();ctx.beginPath();ctx.ellipse(x,y+4,14,4,0,0,6.28);ctx.fill();const gl=.7+.3*Math.sin(tm*3);ctx.fillStyle=`rgba(240,248,255,${gl})`;ctx.beginPath();ctx.arc(x,y-3,6,0,6.28);ctx.fill();ctx.fillStyle="rgba(255,255,255,.9)";ctx.fillRect(x-2,y-6,2,2);break}
case"torch2":{ctx.fillStyle="#5a3a22";ctx.fillRect(x-2,y-16,4,18);ctx.fillStyle="#3a2a18";rr(x-5,y-20,10,6,2);ctx.fill();if(o.on){const fl=1+.25*Math.sin(tm*9+o.x);ctx.fillStyle="#ff9a3a";ctx.beginPath();ctx.ellipse(x,y-26,5*fl,8*fl,0,0,6.28);ctx.fill();ctx.fillStyle="#ffe28a";ctx.beginPath();ctx.ellipse(x,y-24,2.5*fl,4*fl,0,0,6.28);ctx.fill()}else{ctx.fillStyle="#2a2a30";ctx.fillRect(x-2,y-22,4,3)}break}
case"piano":{ctx.fillStyle="#1a1418";rr(x-16,y-14,32,14,3);ctx.fill();ctx.fillRect(x-14,y,3,8);ctx.fillRect(x+11,y,3,8);ctx.fillStyle="#e8e0d0";ctx.fillRect(x-13,y-12,26,5);ctx.fillStyle="#1a1418";for(let i=0;i<6;i++)ctx.fillRect(x-11+i*4.4,y-12,2,3);break}
case"shade":{const sa=.45+.15*Math.sin(tm*2);ctx.fillStyle=`rgba(20,14,36,${sa})`;ctx.beginPath();ctx.arc(x,y-20,6,0,6.28);ctx.fill();ctx.beginPath();ctx.moveTo(x-8,y+4);ctx.lineTo(x-6,y-14);ctx.lineTo(x+6,y-14);ctx.lineTo(x+8,y+4);ctx.closePath();ctx.fill();ctx.fillStyle=`rgba(154,106,232,${.5+.3*Math.sin(tm*3)})`;ctx.fillRect(x-3,y-21,2,2);ctx.fillRect(x+1,y-21,2,2);break}
case"crown":{ctx.fillStyle="#c6a45b";ctx.beginPath();ctx.moveTo(x-10,y);ctx.lineTo(x-10,y-8);ctx.lineTo(x-5,y-3);ctx.lineTo(x,y-12);ctx.lineTo(x+5,y-3);ctx.lineTo(x+10,y-8);ctx.lineTo(x+10,y);ctx.closePath();ctx.fill();ctx.fillStyle="#e83a5a";ctx.beginPath();ctx.arc(x,y-4,2,0,6.28);ctx.fill();ctx.fillStyle="#3a9ae8";ctx.beginPath();ctx.arc(x-6,y-3,1.5,0,6.28);ctx.arc(x+6,y-3,1.5,0,6.28);ctx.fill();break}}
if(near&&g.deco!=="dig"||near&&g.deco==="dig"){ctx.fillStyle=`rgba(255,240,170,${sp})`;ctx.fillRect(x+10,y-22+Math.sin(tm*5)*3,2,2);ctx.fillRect(x-12,y-14+Math.cos(tm*4)*3,2,2)}}

function drawObelisk(o){const x=o.x-cam.x,y=o.y-cam.y,p=.6+.4*Math.sin(tm*3);ctx.fillStyle="rgba(0,0,0,.4)";ctx.beginPath();ctx.ellipse(x,y+10,16,5,0,0,6.28);ctx.fill();
ctx.fillStyle="#2a2e3a";ctx.beginPath();ctx.moveTo(x-9,y+10);ctx.lineTo(x-6,y-26);ctx.lineTo(x+6,y-26);ctx.lineTo(x+9,y+10);ctx.closePath();ctx.fill();
ctx.strokeStyle="rgba(198,164,91,.55)";ctx.lineWidth=1.5;ctx.stroke();ctx.lineWidth=1;
ctx.strokeStyle="rgba(255,211,90,"+(.5+.4*p)+")";ctx.beginPath();ctx.moveTo(x,y-20);ctx.lineTo(x,y-6);ctx.moveTo(x-3,y-14);ctx.lineTo(x+3,y-14);ctx.stroke();
ctx.fillStyle="#ffd35a";ctx.shadowColor="#ffd35a";ctx.shadowBlur=14*p;ctx.beginPath();ctx.moveTo(x,y-38-Math.sin(tm*2.4)*3);ctx.lineTo(x+5,y-30-Math.sin(tm*2.4)*3);ctx.lineTo(x,y-22-Math.sin(tm*2.4)*3);ctx.lineTo(x-5,y-30-Math.sin(tm*2.4)*3);ctx.closePath();ctx.fill();ctx.shadowBlur=0}

/* Phase 3 structures: ruined castle, standing stones, ruin */
function drawStruct(st){if(st.kind==="home"){drawHamletHome(st);return}if(st.kind==="castle"){const x0=st.x*T-cam.x,y0=st.y*T-cam.y,W2=st.w*T,H2=st.h*T,cxT=st.w>>1,opened=P.sr&&(P.sr[P.ri]&1);
ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(x0+W2/2,y0+H2+5,W2/2,6,0,0,6.28);ctx.fill();
/* courtyard flagstones */
for(let ty=1;ty<st.h-1;ty++)for(let tx=1;tx<st.w-1;tx++){const px=x0+tx*T,py=y0+ty*T,h0=hash(st.x+tx,st.y+ty);
 ctx.fillStyle=h0<.5?"rgba(110,106,95,.95)":"rgba(124,120,108,.95)";ctx.fillRect(px,py,T,T);
 ctx.strokeStyle="rgba(40,38,32,.35)";ctx.strokeRect(px+.5,py+.5,T-1,T-1);
 if(h0<.25){ctx.fillStyle="rgba(60,58,50,.3)";ctx.fillRect(px+6+h0*40,py+8,3,2)}}
/* red carpet from the gate into the hall */
for(let ty=3;ty<st.h-1;ty++){ctx.fillStyle="rgba(140,42,42,.5)";ctx.fillRect(x0+cxT*T+6,y0+ty*T,T-12,T);
 ctx.fillStyle="rgba(198,164,91,.4)";ctx.fillRect(x0+cxT*T+6,y0+ty*T,2,T);ctx.fillRect(x0+cxT*T+T-8,y0+ty*T,2,T)}
/* west room: study - bookshelf + round table */
ctx.fillStyle="#5a4028";ctx.fillRect(x0+T+2,y0+4*T,3*T-4,8);
for(let b=0;b<8;b++){ctx.fillStyle=["#a84a4a","#4a6aa8","#4aa86a","#a8904a"][b%4];ctx.fillRect(x0+T+4+b*10,y0+4*T-8,7,8)}
ctx.fillStyle="#6a4a2c";ctx.beginPath();ctx.ellipse(x0+2.5*T,y0+6.5*T,14,8,0,0,6.28);ctx.fill();
ctx.fillStyle="#5a3a22";ctx.fillRect(x0+2.5*T-2,y0+6.5*T+6,4,8);
/* east room: barracks - weapon rack + crate */
ctx.fillStyle="#5a4a3a";ctx.fillRect(x0+(st.w-4)*T,y0+4*T,2.5*T,6);
ctx.strokeStyle="#c8c8d0";for(let b=0;b<3;b++){ctx.beginPath();ctx.moveTo(x0+(st.w-4)*T+8+b*12,y0+4*T);ctx.lineTo(x0+(st.w-4)*T+8+b*12,y0+4*T-14);ctx.stroke()}
ctx.fillStyle="#7a5a30";ctx.fillRect(x0+(st.w-2)*T-18,y0+6.5*T,14,14);ctx.strokeStyle="rgba(20,20,26,.5)";ctx.strokeRect(x0+(st.w-2)*T-18,y0+6.5*T,14,14);
/* secret room: hidden darkness or glittering cache */
if(opened){for(const[gx2,gy2]of[[1.5,1.3],[2.6,1.7],[st.w-2.5,1.4]]){ctx.fillStyle="#c6a45b";ctx.beginPath();ctx.ellipse(x0+gx2*T,y0+gy2*T+8,10,5,0,0,6.28);ctx.fill();ctx.fillStyle="#ffe28a";ctx.fillRect(x0+gx2*T-3,y0+gy2*T+4,3,3);ctx.fillRect(x0+gx2*T+2,y0+gy2*T+6,3,3)}}
else{ctx.fillStyle="rgba(10,10,14,.45)";ctx.fillRect(x0+T,y0+T,(st.w-2)*T,2*T)}
/* stone walls: brick courses, shading, battlements, the cracked wall */
for(let ty=0;ty<st.h;ty++)for(let tx=0;tx<st.w;tx++){const wall=ty===0||ty===st.h-1||tx===0||tx===st.w-1||((tx===4||tx===st.w-5)&&ty>3&&!(ty===(st.h+1)/2))||(ty===3&&tx>0&&tx<st.w-1);if(!wall)continue;
 const gx=st.x+tx,gy=st.y+ty;if(st.gate&&gy===st.gate.y&&Math.abs(gx-st.gate.x)<=1)continue;
 const px=x0+tx*T,py=y0+ty*T,isCrack=st.crack&&gx===st.crack.x&&gy===st.crack.y;
 ctx.fillStyle="#71747e";ctx.fillRect(px,py,T,T);
 ctx.strokeStyle="rgba(30,32,40,.5)";ctx.beginPath();
 for(let c=8;c<T;c+=8){ctx.moveTo(px,py+c);ctx.lineTo(px+T,py+c)}
 const off=hash(gx,gy)*8;for(let c=0;c<4;c++){const jx=px+((c*13+off*3)%T),jy=py+(c%2)*8;ctx.moveTo(jx,jy);ctx.lineTo(jx,jy+8)}
 ctx.stroke();
 ctx.fillStyle="rgba(255,255,255,.10)";ctx.fillRect(px,py,T,4);
 ctx.fillStyle="rgba(0,0,0,.18)";ctx.fillRect(px,py+T-5,T,5);
 if(hash(gx*3,gy*7)<.2){ctx.fillStyle="rgba(50,52,60,.5)";ctx.fillRect(px+6+hash(gy,gx)*14,py+10+hash(gx,gy*2)*10,6,4)}
 if(ty===0){for(let m=0;m<4;m++){ctx.fillStyle="#7d808a";ctx.fillRect(px+2+m*8,py-6,5,7);ctx.fillStyle="#8d9099";ctx.fillRect(px+2+m*8,py-6,5,2)}}
 if(isCrack&&!opened){ctx.strokeStyle="rgba(15,15,20,.9)";ctx.lineWidth=2;ctx.beginPath();
  ctx.moveTo(px+8,py+2);ctx.lineTo(px+13,py+10);ctx.lineTo(px+9,py+18);ctx.lineTo(px+16,py+26);ctx.lineTo(px+12,py+30);
  ctx.moveTo(px+20,py+6);ctx.lineTo(px+16,py+14);ctx.lineTo(px+22,py+20);ctx.stroke();ctx.lineWidth=1;
  ctx.fillStyle=`rgba(255,220,140,${.2+.15*Math.sin(tm*3)})`;ctx.fillRect(px+13,py+14,3,3)}}
/* corner towers: round stone, merlon ring, slate roof, window, flag */
for(const[cnrX,cnrY]of[[x0,y0],[x0+W2-T,y0],[x0,y0+H2-T],[x0+W2-T,y0+H2-T]]){
 const tcx=cnrX+T/2,tcy=cnrY+T/2;
 ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(tcx,tcy+10,20,6,0,0,6.28);ctx.fill();
 ctx.fillStyle="#666a74";ctx.beginPath();ctx.arc(tcx,tcy-6,17,0,6.28);ctx.fill();
 ctx.fillStyle="rgba(255,255,255,.09)";ctx.beginPath();ctx.arc(tcx-4,tcy-10,12,2.4,4.2);ctx.fill();
 ctx.strokeStyle="rgba(20,22,30,.5)";ctx.beginPath();ctx.arc(tcx,tcy-6,17,0,6.28);ctx.stroke();
 ctx.fillStyle="#7d808a";for(let m=0;m<8;m++){const a=m/8*6.283;ctx.fillRect(tcx+Math.cos(a)*15-2.5,tcy-6+Math.sin(a)*15-2.5,5,5)}
 ctx.fillStyle="#46536a";ctx.beginPath();ctx.moveTo(tcx-15,tcy-14);ctx.lineTo(tcx,tcy-40);ctx.lineTo(tcx+15,tcy-14);ctx.closePath();ctx.fill();
 ctx.fillStyle="rgba(255,255,255,.12)";ctx.beginPath();ctx.moveTo(tcx-8,tcy-14);ctx.lineTo(tcx,tcy-40);ctx.lineTo(tcx+2,tcy-14);ctx.closePath();ctx.fill();
 ctx.fillStyle="#ffd35a";ctx.fillRect(tcx-2,tcy-8,4,7);
 const fw=Math.sin(tm*2.5+tcx)*3;ctx.strokeStyle="#3a3a42";ctx.beginPath();ctx.moveTo(tcx,tcy-40);ctx.lineTo(tcx,tcy-52);ctx.stroke();
 ctx.fillStyle="#9a2f2f";ctx.beginPath();ctx.moveTo(tcx,tcy-52);ctx.lineTo(tcx+12+fw,tcy-48);ctx.lineTo(tcx,tcy-44);ctx.closePath();ctx.fill()}
/* gatehouse: flanking towers, arch, raised portcullis, waving banners */
if(st.gate){const gx=st.gate.x*T-cam.x,gy=st.gate.y*T-cam.y;
 for(const sx2 of[-1,1]){const txx=gx+T/2+sx2*(T+6),tyy=gy+T/2-4;
  ctx.fillStyle="#666a74";ctx.beginPath();ctx.arc(txx,tyy,13,0,6.28);ctx.fill();
  ctx.strokeStyle="rgba(20,22,30,.5)";ctx.beginPath();ctx.arc(txx,tyy,13,0,6.28);ctx.stroke();
  ctx.fillStyle="#7d808a";for(let m=0;m<6;m++){const a=m/6*6.283;ctx.fillRect(txx+Math.cos(a)*11-2,tyy+Math.sin(a)*11-2,4,4)}
  ctx.fillStyle="#46536a";ctx.beginPath();ctx.moveTo(txx-11,tyy-8);ctx.lineTo(txx,tyy-26);ctx.lineTo(txx+11,tyy-8);ctx.closePath();ctx.fill()}
 ctx.fillStyle="#5d6068";ctx.beginPath();ctx.moveTo(gx-T+2,gy+6);ctx.quadraticCurveTo(gx+T+8,gy-30,gx+2*T+6,gy+6);ctx.lineTo(gx+2*T+6,gy-2);ctx.quadraticCurveTo(gx+T+8,gy-22,gx-T+2,gy-2);ctx.closePath();ctx.fill();
 ctx.strokeStyle="rgba(40,30,20,.85)";ctx.lineWidth=2;ctx.beginPath();
 for(let b=0;b<5;b++){ctx.moveTo(gx+4+b*7,gy-14);ctx.lineTo(gx+4+b*7,gy+2)}
 ctx.moveTo(gx+2,gy-8);ctx.lineTo(gx+T+6,gy-8);ctx.stroke();ctx.lineWidth=1;
 for(const bx2 of[gx-T*3,gx+T*4]){const wv=Math.sin(tm*2+bx2)*2;
  ctx.fillStyle="#8a2a2a";ctx.beginPath();ctx.moveTo(bx2,gy-34);ctx.lineTo(bx2+12,gy-34);ctx.lineTo(bx2+12,gy-14+wv);ctx.lineTo(bx2+6,gy-18+wv);ctx.lineTo(bx2,gy-14+wv);ctx.closePath();ctx.fill();
  ctx.fillStyle="#c6a45b";ctx.fillRect(bx2,gy-34,12,2);ctx.beginPath();ctx.arc(bx2+6,gy-26,2.5,0,6.28);ctx.fill()}}}
else if(st.kind==="stones"){for(let a=0;a<5;a++){const px=st.x*T+16+Math.round(Math.cos(a/5*6.283)*3)*T-cam.x,py=st.y*T+16+Math.round(Math.sin(a/5*6.283)*3)*T-cam.y;
 ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(px,py+8,10,3.5,0,0,6.28);ctx.fill();
 ctx.fillStyle="#7a7d88";ctx.beginPath();ctx.moveTo(px-7,py+8);ctx.lineTo(px-5,py-16-(a%2)*5);ctx.lineTo(px+4,py-18-(a%2)*5);ctx.lineTo(px+7,py+8);ctx.closePath();ctx.fill();
 ctx.strokeStyle="rgba(158,224,255,.35)";ctx.beginPath();ctx.moveTo(px-2,py-8);ctx.lineTo(px+2,py-4);ctx.stroke()}
 const p=.5+.5*Math.sin(tm*2.2);ctx.fillStyle="rgba(158,224,255,"+(.12+.1*p)+")";ctx.beginPath();ctx.ellipse(st.x*T+16-cam.x,st.y*T+16-cam.y,30,12,0,0,6.28);ctx.fill()}
else if(st.kind==="ruin"){for(const[bx,by]of[[0,0],[1,0],[4,0],[5,0],[0,1],[5,1],[2,2],[3,2]]){const px=(st.x+bx)*T-cam.x,py=(st.y+by)*T-cam.y;
 ctx.fillStyle="#63666e";ctx.fillRect(px,py+((bx+by)%3)*6,T,T-((bx+by)%3)*6);ctx.fillStyle="#76797f";ctx.fillRect(px,py+((bx+by)%3)*6,T,4);
 ctx.strokeStyle="rgba(20,22,30,.5)";ctx.strokeRect(px+.5,py+((bx+by)%3)*6+.5,T-1,T-((bx+by)%3)*6-1)}
 ctx.fillStyle="rgba(90,94,104,.8)";ctx.beginPath();ctx.ellipse((st.x+2.5)*T-cam.x,(st.y+2.5)*T-cam.y,20,8,0,0,6.28);ctx.fill()}
else if(st.kind==="dock"){const px=st.x*T-cam.x,py=st.y*T-cam.y;
 ctx.fillStyle="rgba(0,0,0,.3)";for(const[ox,oy]of[[4,4],[T-4,4],[4,T-4],[T-4,T-4]]){ctx.beginPath();ctx.ellipse(px+ox,py+oy+8,5,2,0,0,6.28);ctx.fill()}
 ctx.fillStyle="#4a3524";for(const[ox,oy]of[[4,4],[T-4,4],[4,T-4],[T-4,T-4]])ctx.fillRect(px+ox-2,py+oy-3,4,12);
 const lx=st.dx===1?2:st.dx===-1?T-2:st.dy===1?2:T-2,ly=st.dy!==0?T-2:4;
 ctx.fillStyle="#5a4028";ctx.fillRect(px+lx-2,py+ly-16,4,20);
 ctx.fillStyle="#ffe28a";ctx.fillRect(px+lx-4,py+ly-22,8,7);ctx.fillStyle="rgba(255,226,138,"+(.14+.08*Math.sin(tm*3+st.x))+")";ctx.beginPath();ctx.arc(px+lx,py+ly-18,22,0,6.28);ctx.fill()}
else if(st.kind==="btorch"){const px=st.x*T+16-cam.x,py=st.y*T+16-cam.y;
 ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(px,py+10,8,3,0,0,6.28);ctx.fill();
 ctx.fillStyle="#4a3524";ctx.fillRect(px-2,py-12,4,22);
 ctx.fillStyle="#2a2a30";ctx.fillRect(px-4,py-15,8,5);
 flame(px,py-13,1,"#ff8a2a","#ffe28a");
 ctx.fillStyle="rgba(255,200,90,"+(.09+.05*Math.sin(tm*3+st.x*3))+")";ctx.beginPath();ctx.arc(px,py-12,26,0,6.28);ctx.fill()}}
