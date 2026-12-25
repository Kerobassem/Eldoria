/* Ground tiles and minimap pre-rendering */
/* ---- ground (pre-rendered once per region) & minimap ---- */
function groundTile(g,tx,ty,t,R){if(INT){interiorTile(g,tx,ty,t);return}groundTile0(g,tx,ty,t,R);const x=tx*T,y=ty*T,h=hash(tx*3+1,ty*7+2),h2=hash(tx+31,ty+17),h3=hash(tx*5+7,ty*2+9);
if(t===3){/* Baked road borders and inset stones, no extra per-frame work. */
for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0]])if(map[ty+dy]&&map[ty+dy][tx+dx]!==3){g.fillStyle="rgba(20,24,18,.28)";if(dx)g.fillRect(x+(dx>0?T-3:0),y,3,T);else g.fillRect(x,y+(dy>0?T-3:0),T,3)}
g.fillStyle="rgba(255,255,225,.12)";g.fillRect(x+6+h*8,y+9+h2*12,10,1);g.fillStyle="rgba(255,255,255,.07)";g.fillRect(x+2+h*18,y+3+h2*18,3,2);g.fillStyle="rgba(0,0,0,.22)";g.beginPath();g.ellipse(x+8+h2*16,y+10+h3*14,2.5,1.6,0,0,6.28);g.fill();g.fillRect(x,y+T-1,T,1);return}
g.fillStyle="rgba(0,0,0,"+(.05+h2*.07)+")";g.beginPath();g.ellipse(x+h*28,y+h2*28,6+h*7,4+h2*4,0,0,6.28);g.fill();
g.fillStyle="rgba(255,255,255,.035)";g.beginPath();g.ellipse(x+h3*26,y+h*26,5+h2*5,3+h3*3,0,0,6.28);g.fill();
if(h>.84){const px=x+5+h2*20,py=y+8+h*16;g.fillStyle="rgba(0,0,0,.3)";g.beginPath();g.ellipse(px+1,py+2,4,2,0,0,6.28);g.fill();g.fillStyle="#8d8f8a";g.beginPath();g.ellipse(px,py,3.5,2.3,0,0,6.28);g.fill();g.fillStyle="rgba(255,255,255,.35)";g.fillRect(px-2,py-1.5,2,1)}
if(R.gd==="grass"){if(h2>.78){g.strokeStyle="rgba(170,225,110,.55)";g.lineWidth=1.2;g.beginPath();const bx=x+6+h3*20,by=y+26;for(let i=-1;i<=1;i++){g.moveTo(bx+i*3,by);g.quadraticCurveTo(bx+i*5,by-6,bx+i*7,by-11-Math.abs(i)*-2)}g.stroke();g.lineWidth=1}
if(h3>.965){const mx=x+8+h*14,my=y+18+h2*8;g.fillStyle="#e9e2cf";g.fillRect(mx-1,my,2,4);g.fillStyle="#c8483a";g.beginPath();g.arc(mx,my,4,3.14,6.28);g.fill();g.fillStyle="#fff";g.fillRect(mx-2,my-2,1,1);g.fillRect(mx+1,my-1,1,1)}
if(h2<.05){g.fillStyle="#6fa84a";for(let i=0;i<3;i++){g.beginPath();g.arc(x+12+i*5,y+14+(i%2)*4,2.4,0,6.28);g.fill()}}
if(h3<.04){g.fillStyle="#fff";g.fillRect(x+10,y+12,2,2);g.fillRect(x+13,y+10,2,2);g.fillRect(x+16,y+12,2,2);g.fillStyle="#f4c84a";g.fillRect(x+13,y+12,2,2)}}
else if(R.gd==="snow"){if(h3>.9){g.fillStyle="rgba(255,255,255,.8)";g.fillRect(x+h*24,y+h2*24,2,2)}if(h2<.06){g.strokeStyle="rgba(120,150,190,.4)";g.beginPath();g.ellipse(x+16,y+16,6,3,0,0,6.28);g.stroke()}}
else if(R.gd==="sand"){if(h3>.93){g.strokeStyle="rgba(120,90,50,.5)";g.beginPath();g.moveTo(x+6,y+24);g.lineTo(x+14,y+20);g.lineTo(x+22,y+25);g.stroke()}}
else if(R.gd==="ember"){if(h3>.9){g.fillStyle="rgba(255,150,60,.5)";g.fillRect(x+h*26,y+h2*26,2,2)}}}
function groundTile0(g,tx,ty,t,R){const h=hash(tx,ty),x=tx*T,y=ty*T,h2=hash(tx+9,ty+4);
if(t===3){g.fillStyle=h<.5?R.pa[0]:R.pa[1];g.fillRect(x,y,T,T);g.fillStyle="rgba(0,0,0,.18)";g.fillRect(x+4+h*8,y+6,5,4);g.fillRect(x+18,y+20-h*6,6,4);return}
{const n=smoothN(tx,ty);g.fillStyle=`hsl(${R.h+n*14+h*2},${R.s+n*8+h}%,${R.l+n*6+h*1.5}%)`;g.fillRect(x,y,T,T)}
switch(R.gd){
case"grass":g.strokeStyle="rgba(120,170,80,.35)";g.beginPath();for(let i=0;i<3;i++){const gx=x+6+((h*97*(i+1))%22);g.moveTo(gx,y+24);g.lineTo(gx+1,y+17)}g.stroke();if(h>.93){g.fillStyle=h>.965?"#e9d27a":"#d97aa8";g.beginPath();g.arc(x+10+h*30%14,y+14,2.5,0,6.28);g.fill()}break;
case"snow":g.fillStyle="rgba(255,255,255,.35)";g.fillRect(x+h*20,y+h2*20,5,3);g.fillRect(x+h2*22,y+8+h*10,3,2);if(h>.9){g.fillStyle="rgba(150,200,240,.3)";g.fillRect(x+4,y+4,24,24)}break;
case"ember":g.strokeStyle="rgba(255,100,40,.45)";g.beginPath();g.moveTo(x+h*20,y);g.lineTo(x+10+h2*10,y+14);g.lineTo(x+6+h*18,y+T);g.stroke();g.fillStyle="rgba(0,0,0,.25)";g.fillRect(x+h2*24,y+h*24,4,3);break;
case"sand":g.strokeStyle="rgba(0,0,0,.09)";g.beginPath();g.arc(x+16,y+30,14+h*6,3.5,5.9);g.stroke();g.fillStyle="rgba(255,255,230,.25)";g.fillRect(x+h*26,y+h2*26,2,2);break;
case"coral":g.fillStyle="rgba(255,255,255,.12)";g.beginPath();g.arc(x+8+h*16,y+8+h2*16,5+h*4,0,6.28);g.fill();if(h>.9){g.fillStyle="#f6d0e0";g.beginPath();g.arc(x+16,y+16,3,0,6.28);g.fill()}break;
case"grave":g.strokeStyle="rgba(0,0,0,.3)";g.strokeRect(x+.5,y+.5,T-1,T-1);g.fillStyle="rgba(80,130,90,.25)";g.fillRect(x+h*22,y+h2*22,6,3);if(h>.95){g.fillStyle="#cfcfd8";g.fillRect(x+12,y+12,6,3);g.fillRect(x+14,y+8,2,10)}break;
case"cloud":g.fillStyle="rgba(255,255,255,.4)";g.beginPath();g.ellipse(x+16,y+16,8+h*8,5+h2*5,0,0,6.28);g.fill();break;
case"void":g.strokeStyle="rgba(150,80,220,.25)";g.strokeRect(x+.5,y+.5,T-1,T-1);g.fillStyle=h>.85?"#d8a0ff":"rgba(200,160,255,.5)";g.fillRect(x+h*28,y+h2*28,2,2);break;
case"gold":g.strokeStyle="rgba(255,220,120,.5)";g.strokeRect(x+1.5,y+1.5,T-3,T-3);if((tx+ty)%4===0){g.fillStyle="rgba(255,240,170,.5)";g.beginPath();g.moveTo(x+16,y+8);g.lineTo(x+24,y+16);g.lineTo(x+16,y+24);g.lineTo(x+8,y+16);g.fill()}break}}
function buildGround(){const R=TL();GC=document.createElement("canvas");const gs=veryLowQuality()?.25:lowQuality()?.5:1;GC.width=MW*T*gs;GC.height=MH*T*gs;const g=GC.getContext("2d");g.scale(gs,gs);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){groundTile(g,x,y,(map[y][x]===2||map[y][x]===4||map[y][x]===5)?0:map[y][x],R);if(map[y][x]===5){g.strokeStyle=R.tc[1];g.lineWidth=2;g.beginPath();for(const o of[10,16,22]){g.moveTo(x*T+o,y*T+26);g.lineTo(x*T+o+(hash(x,y)-.5)*5,y*T+12)}g.stroke();g.lineWidth=1}}
mini=document.createElement("canvas");mini.width=MW*2;mini.height=MH*2;const m=mini.getContext("2d"),C=[`hsl(${R.h},30%,22%)`,R.tc[0],R.w,R.pa[0],R.br,`hsl(${R.h},34%,26%)`,"#bc9668"];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){m.fillStyle=INT?(map[y][x]===1?"#19202d":map[y][x]===3?"#8a4a4e":"#77727c"):C[map[y][x]];m.fillRect(x*2,y*2,2,2)}}
