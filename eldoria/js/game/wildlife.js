/* ================= Phase 5: ambient wildlife + wandering NPCs ================= */
/* Critters are pooled per region, culled by viewport, QLT-aware, purely
   cosmetic (no save data). Walkers pace short cleared loops and bark one line
   through say() when the player comes close. */
let CR=[],WN=[];
const WALKN=[
[["Hunter Bora","The river sings louder since the crystal dimmed."],["Old Pell","I fish. I do not ask questions of the fish."]],
[["Scout Ylva","The ice remembers every footprint."],["Miner Dain","Watch the bridges. Frost makes liars of planks."]],
[["Ash Warden Ky","The moat has not cooled in a hundred years."],["Pilgrim Sef","Even here, we pray. Quietly."]],
[["Wellkeeper Amunet","The canal is new. The water is older than kings."],["Dune Reader Sab","Sand shifts. The canal does not. Remember that."]],
[["Pearl Diver Nami","The canals were streets once."],["Tide Watcher Coro","Mind the planks. The sea takes the careless."]],
[["Ember Tender Vulk","Lava warms the forge better than any bellows."],["Scale Picker Ildra","Dragon ash is good for the soil. Terrible for lungs."]],
[["Grave Warden Osric","The dead here are mostly polite."],["Moth Catcher Lill","The lanterns keep the worst things at the gate."]],
[["Cloud Shepherd Aria","Do not look down. The sky does not like being watched."],["Wind Carver Pell","Every bridge here is a promise."]],
[["Mirror Warden Vex","If you meet yourself, be polite."],["Echo Keeper Nox","Everything repeats here. Everything repeats here."]],
[["Gilded Scribe Sol","Write it down. The end deserves a record."],["Lantern Bearer Ila","Gold melts. Stories do not."]]];
/* Villagers: camp residents with looks, names, lines and a simple daily routine.
   They reuse the walker render/update path (vg flag), adding routine anchors
   around the village that change with the time of day. No save data. */
const VILN=[
[["Maren's niece Lila","I saw fireflies by the well last night. Ten of them!"],["Bryn's boy Tam","When I grow up I will guard the crystal. A real one."],["Granny Olde","Sit, dear. The forest listens to kind voices."]],
[["Frostwife Hael","Hot broth cures what the wind starts."],["Goatherd Pytt","The goats find paths no map knows."],["Candlemaker Wisp","Snow eats light. I make more."]],
[["Ashesweeper Renn","The moat glows. Nobody asks why anymore."],["Squire Pell","One day the wardens let me past the gate. One day."],["Cook Mirra","Stew tastes better when the walls are warm."]],
[["Watercaller Bennu","The canal sings at dawn. Stand quiet and hear it."],["Date Seller Kha","Sweetest dates this side of the dunes, traveler."],["Old Boatman Seti","I rowed these waters before the sand learned my name."]],
[["Netmender Oola","The tide brings back what you mend."],["Shell Painter Irie","Every shell is a house that outlived its builder."],["Brinekeeper Sol","Salt keeps. Memories don't. Write yours down."]],
[["Coal Boy Fenn","I carry embers like other kids carry toys."],["Smith's Girl Arda","The forge never sleeps, so neither do we."],["Ashseer Vess","The mountain dreams in red."]],
[["Grave Tender Moth","The manor guests arrived long before you did."],["Bell Ringer Hush","I ring for the living. The dead know the hour."],["Widow Lark","My lantern stays lit. It is impolite to ask why."]],
[["Cloudfarmer Wispa","Wool from cloud sheep floats if you drop it."],["Kite Maker Breeze","Every kite here is a prayer with a string."],["Star Counter Ilo","I count stars. The sky counts sheep. We are even."]],
[["Mirror Polisher Nix","I keep the mirrors honest."],["Candle Ghostie Fern","Not a ghost. Just pale. Mostly."],["Echo Twin Bram","Everything repeats here. Everything repeats here."]],
[["Gold Scribe Am","Every ending gets a chronicler. I volunteered."],["Lantern Warden Sef","Keep the light fed and the end behaves."],["Doom Cook Pell","Even the last battle needs lunch."]]];
const VSHIRTS=["#8a5a4a","#4a6a8a","#6a8a4a","#8a7a3a","#7a4a8a","#4a8a7a"];
const VPANTS=["#4a3a2c","#3a3a4a","#4a4a3a","#2c3a34"];
const VHAIR=["#2a1a10","#5a3a1a","#8a8a8a","#3a2a4a","#6a4a2a"];
function spawnWild(){CR=[];WN=[];if(INT)return;const R=TL(),cap=QLT<1?4:8;
for(let i=0;i<cap;i++){const p=spot(6);CR.push({k:i%2?"bird":"rabbit",x:p.x,y:p.y,vx:0,vy:0,t:Math.random()*2,ph:Math.random()*6.28})}
for(let i=0;i<Math.min(6,cap);i++){const p=spot(4);CR.push({k:"firefly",x:p.x,y:p.y,vx:0,vy:0,t:Math.random()*3,ph:Math.random()*6.28})}
const wn=WALKN[P.ri]||[];[VIL,R.wp[0]].forEach((an,ai)=>{const w=wn[ai];if(!w)return;
clearCircle(an.x+(ai?2:-2),an.y+3,2);
WN.push({x:(an.x+(ai?2:-2))*T+16,y:(an.y+3)*T+16,ax:(an.x+(ai?2:-2)-1)*T+16,bx:(an.x+(ai?2:-2)+1)*T+16,dir:1,n:w[0],line:w[1],cd:0,ph:Math.random()*6.28})})
/* Always keep visible village residents, including Very Low. */
for(const h of HAMLETS){const vn=VILN[P.ri]||[],count=lowQuality()?2:3;for(let i=0;i<count;i++){const n=vn[i%vn.length];const spots=[{x:(h.x-4+i)*T+16,y:(h.y+3)*T+16},{x:(h.x+2+i%2)*T+16,y:(h.y+3)*T+16},{x:(h.x+4)*T+16,y:(h.y+1)*T+16}];WN.push({vg:1,hm:1,x:spots[0].x,y:spots[0].y,spots,cur:0,n:n[0],line:n[1],cd:0,ph:i,dir:1,cd2:0,pal:{sh:VSHIRTS[(i+h.site*2)%6],pt:VPANTS[i%4],hr:VHAIR[i%5],old:i===2}})}}
/* villagers with daily routines around the camp */
const vn=VILN[P.ri]||[],vcap=QLT<1?2:3;
for(let i=0;i<Math.min(vcap,vn.length);i++){const h=hash(P.ri*7+i,i*3+1);
 const spots=[[-3+(i%3)*3,2],[2-(i%2)*4,-2],[1+(i%3)*2,4]].map(([ox,oy])=>({x:(VIL.x+ox)*T+16,y:(VIL.y+oy)*T+16}));
 for(const sp of spots){clearCircle((sp.x/T)|0,(sp.y/T)|0,1)}
 WN.push({vg:1,x:spots[i%3].x,y:spots[i%3].y,spots,cur:i%3,n:vn[i][0],line:vn[i][1],cd:0,ph:Math.random()*6.28,
  pal:{sh:VSHIRTS[(h*6|0)%6],pt:VPANTS[(h*11|0)%4],hr:VHAIR[(h*17|0)%5],old:h>.72},dir:1,cd2:0})}}
function wildUpdate(dt){if(!P)return;
for(const c of CR){c.t-=dt;
 if(c.k==="rabbit"){const d=Math.hypot(P.x-c.x,P.y-c.y);
  if(d<90){const a=Math.atan2(c.y-P.y,c.x-P.x);c.vx=Math.cos(a)*150;c.vy=Math.sin(a)*150;c.t=.5}
  else if(c.t<=0){c.t=1+Math.random()*2;const a=Math.random()*6.28;c.vx=Math.cos(a)*40;c.vy=Math.sin(a)*40}
  const nx=c.x+c.vx*dt,ny=c.y+c.vy*dt;if(freeP(nx,ny,7)){c.x=nx;c.y=ny}else{c.vx*=-1;c.vy*=-1}
  c.vx*=Math.max(0,1-2*dt);c.vy*=Math.max(0,1-2*dt);c.ph+=dt*(Math.abs(c.vx)+Math.abs(c.vy)>30?10:2)}
 else if(c.k==="bird"){if(c.t<=0){c.t=6+Math.random()*6;c.vx=(Math.random()<.5?-1:1)*(60+Math.random()*40)}
  c.x+=c.vx*dt;c.ph+=dt*3;if(c.x<-40)c.x=MW*T+40;if(c.x>MW*T+40)c.x=-40}
 else{c.ph+=dt*1.4;c.x+=Math.sin(c.ph)*14*dt;c.y+=Math.cos(c.ph*.7)*10*dt}}
npcUpdate(dt)}
function drawCritter(c){const x=c.x-cam.x,y=c.y-cam.y,R=TL();
 if(c.k==="rabbit"){const hp=Math.abs(Math.sin(c.ph))*(Math.abs(c.vx)+Math.abs(c.vy)>20?4:1);ctx.fillStyle="rgba(0,0,0,.25)";ctx.beginPath();ctx.ellipse(x,y+6,7,2.5,0,0,6.28);ctx.fill();
  ctx.fillStyle=R.gd==="snow"?"#e8ecf2":"#a8937a";ctx.beginPath();ctx.ellipse(x,y-hp,7,5.5,0,0,6.28);ctx.fill();ctx.beginPath();ctx.arc(x+5,y-hp-5,3.5,0,6.28);ctx.fill();ctx.fillRect(x+3,y-hp-13,2.5,7);ctx.fillRect(x+6,y-hp-13,2.5,7);ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(x-6,y-hp-1,2,0,6.28);ctx.fill()}
 else if(c.k==="bird"){const fy=y-40-Math.sin(c.ph)*6;ctx.fillStyle="rgba(0,0,0,.12)";ctx.beginPath();ctx.ellipse(x,y+4,6,2,0,0,6.28);ctx.fill();
  ctx.fillStyle=R.cc;const f=Math.sin(c.ph*4)*5;ctx.beginPath();ctx.moveTo(x-8,fy-f);ctx.quadraticCurveTo(x,fy+3,x+8,fy-f);ctx.quadraticCurveTo(x,fy-2,x-8,fy-f);ctx.fill()}
 else{const a=clamp(nightF,0,1)*(.5+.5*Math.sin(c.ph*2));if(a<.05)return;ctx.globalAlpha=a;ctx.fillStyle="#ffe28a";ctx.shadowColor="#ffd35a";ctx.shadowBlur=10;ctx.beginPath();ctx.arc(x,y,2.2,0,6.28);ctx.fill();ctx.shadowBlur=0;ctx.globalAlpha=1}}
function drawWalker(w){const x=w.x-cam.x,y=w.y-cam.y,R=TL(),bob=Math.sin(w.ph)*(w.vg&&!w.mving?.6:1.5);
 ctx.fillStyle="rgba(0,0,0,.3)";ctx.beginPath();ctx.ellipse(x,y+12,9,3.5,0,0,6.28);ctx.fill();
 const sh=w.vg?w.pal.sh:R.hc[0],pt=w.vg?w.pal.pt:R.tc[0],hr=w.vg?(w.pal.old?"#c8c8c8":w.pal.hr):"#3a2a20";
 ctx.fillStyle=sh;rr(x-7,y-8+bob,14,20,5);ctx.fill();
 ctx.fillStyle=pt;ctx.fillRect(x-7,y-8+bob,14,4);
 ctx.fillStyle="#f1c9a0";ctx.beginPath();ctx.arc(x,y-14+bob,6,0,6.28);ctx.fill();
 ctx.fillStyle=hr;ctx.fillRect(x-4,y-22+bob,8,5);
 if(w.vg&&w.pal.old){ctx.fillStyle="#e8e8e8";ctx.fillRect(x-2,y-9+bob,4,6)}
 if(Math.hypot(P.x-w.x,P.y-w.y)<80&&!WN.some(q=>q!==w&&Math.hypot(q.x-w.x,q.y-w.y)<120&&Math.hypot(P.x-q.x,P.y-q.y)<Math.hypot(P.x-w.x,P.y-w.y)))tx(w.n,x,y-30,"#e0c57e",11,"center",1)}

/* Two small roadside hamlets, each three houses around a walkable square.
   Created after secrets, before ground baking and enemy placement. */
let HAMLETS=[];
function buildHamlets(){HAMLETS=[];if(INT)return;const R=TL();for(let site=0;site<2;site++){const wp=R.wp[site]||R.wp[0];let chosen=null;
 const offsets=[];for(const rad of [10,15,20,25])for(let j=0;j<16;j++)offsets.push([Math.round(Math.cos(j*Math.PI/8)*rad),Math.round(Math.sin(j*Math.PI/8)*rad)]);for(const [ox,oy] of offsets){const x=clamp(wp.x+ox,7,MW-8),y=clamp(wp.y+oy,7,MH-8);
 if(Math.hypot(x-ARE.x,y-ARE.y)<13||Math.hypot(x-VIL.x,y-VIL.y)<11)continue;
 if(HAMLETS.some(h=>Math.hypot(x-h.x,y-h.y)<16)||STRUCTS.some(s=>x+6>s.x-2&&x-6<s.x+(s.w||5)+2&&y+5>s.y-2&&y-6<s.y+(s.h||5)+2)||EO.some(o=>Math.hypot(o.x/T-x,o.y/T-y)<8))continue;
 let blocked=false;for(let yy=y-5;yy<=y+3;yy++)for(let xx=x-5;xx<=x+5;xx++)if(map[yy][xx]===3||map[yy][xx]===4)blocked=true;
 if(!blocked){chosen={x,y};break}}
 if(!chosen)continue;const {x,y}=chosen;clearCircle(x,y,6);carvePath(wp.x,wp.y,x,y+2,1);
 HAMLETS.push({x,y,site});for(const [ox,oy] of [[-4,-3],[1,-3],[-1,1]]){const hx=x+ox,hy=y+oy;STRUCTS.push({kind:'home',x:hx,y:hy,w:2,h:2,site});for(let yy=hy;yy<hy+2;yy++)for(let xx=hx;xx<hx+2;xx++)map[yy][xx]=6;map[hy+2][hx+1]=3}
 /* Leave the square, outer lane and each doorstep linked. */
 carvePath(x-5,y+3,x+4,y+3,0);carvePath(x+4,y-1,x+4,y+3,0);carvePath(x-5,y-1,x-5,y+3,0);carvePath(x-5,y-1,x+4,y-1,0);
 }}
function drawHamletHome(st){const R=TL(),x=st.x*T-cam.x,y=st.y*T-cam.y;ctx.fillStyle='#0006';ctx.fillRect(x+3,y+6,64,62);ctx.fillStyle=R.wc;ctx.fillRect(x,y,64,64);ctx.fillStyle='#433528';ctx.fillRect(x,y+56,64,8);ctx.fillStyle=R.hc[st.site%R.hc.length];ctx.beginPath();ctx.moveTo(x-7,y+10);ctx.lineTo(x+32,y-19);ctx.lineTo(x+71,y+10);ctx.closePath();ctx.fill();ctx.strokeStyle='#261c1b';ctx.lineWidth=2;ctx.stroke();ctx.lineWidth=1;ctx.fillStyle='#271c19';ctx.fillRect(x+24,y+33,18,31);ctx.fillStyle='#e8c67e';ctx.fillRect(x+7,y+24,12,13);ctx.fillRect(x+46,y+24,12,13);ctx.fillStyle='#644a31';ctx.fillRect(x+12,y+24,2,13);ctx.fillRect(x+51,y+24,2,13);ctx.fillRect(x+7,y+29,12,2);ctx.fillRect(x+46,y+29,12,2);ctx.fillStyle='#a28b61';ctx.fillRect(x+21,y+64,24,5)}
