/* ================= WORLD ================= */
const isSolid=(x,y,fly)=>{const tx=x/T|0,ty=y/T|0;if(tx<0||ty<0||tx>=MW||ty>=MH)return true;const t=map[ty][tx];return t===1||t===6||(t===2&&!fly)};
/* flood fill from a tile: can it reach the village spawn? (stuck-pocket detection) */
function reachCampTile(px,py){const R=TL(),walk=(x,y)=>{if(x<0||y<0||x>=MW||y>=MH)return false;const t=map[y][x];return t===0||t===3||t===4||t===5||(t===2&&(R.wk==="water"||R.wk==="ice"))};
const sx=clamp(px,0,MW-1),sy=clamp(py,0,MH-1);if(!walk(sx,sy))return false;
const tx2=VIL.x,ty2=VIL.y+2,seen=new Set([sx+","+sy]),q=[[sx,sy]];let n=0;
while(q.length&&n++<6000){const[cx,cy]=q.pop();if(cx===tx2&&cy===ty2)return true;
 for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=cx+dx,ny=cy+dy,k=nx+","+ny;if(seen.has(k)||!walk(nx,ny))continue;seen.add(k);q.push([nx,ny])}}
return false}
const DFS={easy:{n:"Easy",dark:0,fog:0,hurt:.6,ehp:.75,espd:.9,bcd:1.3,scare:0,p2:.4,p3:0,den:.7,gold:1.4},medium:{n:"Medium",dark:.42,fog:1,hurt:1,ehp:1,espd:1,bcd:1,scare:1,p2:.5,p3:.25,den:1,gold:1},hard:{n:"Hard",dark:.9,fog:1,hurt:1.45,ehp:1.5,espd:1.12,bcd:.8,scare:2,p2:.6,p3:.35,den:1.4,gold:.9}};
const DF=()=>DFS[P&&DFS[P.diff]?P.diff:"medium"];
const solidP=(x,y)=>{const tx=x/T|0,ty=y/T|0;if(tx<0||ty<0||tx>=MW||ty>=MH)return true;const t=map[ty][tx];if(t===1||t===6)return true;if(t===2){const k=TL().wk;return k==="lava"||k==="void"}return false};
const freeP=(x,y,r)=>!(solidP(x-r,y-r)||solidP(x+r,y-r)||solidP(x-r,y+r)||solidP(x+r,y+r));
const tileAt=(x,y)=>{const tx=x/T|0,ty=y/T|0;return tx<0||ty<0||tx>=MW||ty>=MH?1:map[ty][tx]};
const swimAt=(x,y)=>tileAt(x,y)===2&&TL().wk==="water";
const slipAt=(x,y)=>{const t=tileAt(x,y),R=TL();if(t===2)return R.wk==="ice"?.7:0;if(t===4)return 0;if(R.gd==="snow")return t===3?3:1.5;return 0};
const free=(x,y,r,fly)=>!(isSolid(x-r,y-r,fly)||isSolid(x+r,y-r,fly)||isSolid(x-r,y+r,fly)||isSolid(x+r,y+r,fly));
function clearAt(cx,cy,r){for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(x>1&&y>1&&x<MW-2&&y<MH-2&&Math.hypot(x-cx,y-cy)<=r+.4&&map[y][x]!==3)map[y][x]=0}
function carvePath(x0,y0,x1,y1,width){let cx=x0,cy=y0,steps=0;
while((Math.abs(cx-x1)>0||Math.abs(cy-y1)>0)&&steps<400){steps++;
for(let dy=-width;dy<=width;dy++)for(let dx=-width;dx<=width;dx++){const X=cx+dx,Y=cy+dy;if(X>1&&Y>1&&X<MW-2&&Y<MH-2){if(map[Y][X]===2)map[Y][X]=4;else if(dx===0&&dy===0)map[Y][X]=3;else if(map[Y][X]===1)map[Y][X]=0}}
const dx=x1-cx,dy=y1-cy,wob=Math.sin(steps*.35+seed*.01)*.45;
if(Math.abs(dx)>Math.abs(dy)){cx+=Math.sign(dx);if(Math.abs(wob)>.32&&cy>3&&cy<MH-4&&Math.abs(dy)>1)cy+=Math.sign(dy)}else{cy+=Math.sign(dy);if(Math.abs(wob)>.32&&cx>3&&cx<MW-4&&Math.abs(dx)>1)cx+=Math.sign(dx)}}}
function clearCircle(cx,cy,r){for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(x>1&&y>1&&x<MW-2&&y<MH-2&&Math.hypot(x-cx,y-cy)<=r&&(map[y][x]===1||map[y][x]===2))map[y][x]=0}
function genMap(){if(INT){genInterior();return}const ri=(P&&P.ri)||0,R=REG[ri],lv=ri;seed=1337+lv*193;const sx=MW/68,sy=MH/48;STRUCTS=[];Object.assign(VIL,R.camp);Object.assign(ARE,R.bp);map=[];
for(let y=0;y<MH;y++){map[y]=[];for(let x=0;x<MW;x++){if(x<2||y<2||x>=MW-2||y>=MH-2){map[y][x]=1;continue}
const n1=Math.sin(x*0.24+lv)+Math.cos(y*0.22-lv*0.5);
      const n2=Math.sin((x+y)*0.16)+Math.cos((x-y)*0.19);
      const hVal=hash(x+lv*31,y+lv*17);
      let t=0;

      if(R.lay==="river_forest"){
        const riverX=33*sx+Math.sin(y*0.22)*5*sx;
        if(Math.abs(x-riverX)<2.3*sx)t=2;
        else if(n1>0.95 || hVal<0.11)t=1;
        else if(hVal>0.72)t=5;
      }else if(R.lay==="mountain_pass"){
        if(Math.hypot((x-22*sx)/(6*sx),(y-13*sy)/(4.5*sy))<1 || Math.hypot((x-46*sx)/(6.5*sx),(y-35*sy)/(5*sy))<1)t=2;
        else if(n2>0.85 || hVal<0.14)t=1;
        else if(hVal>0.82)t=5;
      }else if(R.lay==="citadel_fortress"){
        const moatX=34*sx,moatY=24*sy,mw2=Math.round(16*sx),mh2=Math.round(15*sy);
        const inMoat=(Math.abs(Math.abs(x-moatX)-mw2)<1 && Math.abs(y-moatY)<=mh2) || (Math.abs(Math.abs(y-moatY)-mh2)<1 && Math.abs(x-moatX)<=mw2);
        if(inMoat)t=2;
        else if((x%6===0 && y%6===0 && Math.abs(x-34*sx)<14*sx) || hVal<0.09)t=1;
        else if(hVal>0.85)t=5;
      }else if(R.lay==="desert_oasis"){
        if(Math.hypot(x-52*sx,y-14*sy)<4.2*sx || Math.hypot(x-20*sx,y-33*sy)<4.5*sx)t=2;
        else if(n1>1.05 || hVal<0.08)t=1;
        else if(hVal>0.8)t=5;
      }else if(R.lay==="sunken_islands"){
        const islandNoise=Math.sin(x*0.18)*Math.cos(y*0.18)+Math.sin((x-y)*0.12)*0.5;
        if(islandNoise<-0.22)t=2;
        else if(hVal<0.12)t=1;
        else if(hVal>0.74)t=5;
      }else if(R.lay==="volcanic_caldera"){
        const lava1=Math.abs(y-(18*sy+Math.sin(x*0.18)*6*sy))<1.8*sy;
        const lava2=Math.abs(x-(42*sx+Math.cos(y*0.2)*5*sx))<1.8*sx;
        if(lava1 || lava2)t=2;
        else if(n2>0.9 || hVal<0.12)t=1;
      }else if(R.lay==="haunted_manor"){
        if(Math.abs(x-23*sx)<1.7*sx && y>7*sy && y<40*sy)t=2;
        else if(Math.abs(x-45*sx)<1.7*sx && y>7*sy && y<40*sy)t=2;
        else if(n1>0.92 || hVal<0.13)t=1;
        else if(hVal>0.76)t=5;
      }else if(R.lay==="sky_archipelago"){
        const d1=Math.hypot((x-13*sx)/(9*sx),(y-35*sy)/(8*sy));
        const d2=Math.hypot((x-32*sx)/(10*sx),(y-31*sy)/(8*sy));
        const d3=Math.hypot((x-39*sx)/(10*sx),(y-15*sy)/(8*sy));
        const d4=Math.hypot((x-56*sx)/(9*sx),(y-12*sy)/(8*sy));
        if(Math.min(d1,d2,d3,d4)>1.05)t=2;
        else if(hVal<0.1)t=1;
        else if(hVal>0.78)t=5;
      }else if(R.lay==="shadow_spiral"){
        const dist=Math.hypot(x-34*sx,y-24*sy);
        if((dist>9*sx && dist<11.5*sx) || (dist>18*sx && dist<20.5*sx))t=2;
        else if(hVal<0.11)t=1;
        else if(hVal>0.8)t=5;
      }else{
        if(Math.hypot(x-22*sx,y-14*sy)<4.5*sx || Math.hypot(x-46*sx,y-14*sy)<4.5*sx || Math.hypot(x-22*sx,y-34*sy)<4.5*sx || Math.hypot(x-46*sx,y-34*sy)<4.5*sx)t=2;
        else if(hVal<0.1)t=1;
        else if(hVal>0.76)t=5;
      }
      map[y][x]=t}}
const cp=R.camp,bp=R.bp;clearCircle(cp.x,cp.y,6);clearCircle(bp.x,bp.y,6);
const pts=[cp,...R.wp,bp];for(let i=0;i<pts.length-1;i++)carvePath(pts[i].x,pts[i].y,pts[i+1].x,pts[i+1].y,1);
if(R.lay==="river_forest")carvePath(Math.round(24*sx),Math.round(36*sy),Math.round(42*sx),Math.round(36*sy),1);
/* Castles: perimeter walls, south gate, interior rooms and a secret room behind a cracked north wall */
function mkCastle(cx,cy,hw,hh,ri){for(let x=cx-hw;x<=cx+hw;x++)for(let y=cy-hh;y<=cy+hh;y++)if(x>1&&y>1&&x<MW-2&&y<MH-2)map[y][x]=0;
for(let x=cx-hw;x<=cx+hw;x++){map[cy-hh][x]=1;map[cy+hh][x]=1}
for(let y=cy-hh;y<=cy+hh;y++){map[y][cx-hw]=1;map[y][cx+hw]=1}
for(let gx=cx-1;gx<=cx+1;gx++)map[cy+hh][gx]=3; /* south gate */
const crack={x:cx,y:cy-hh+3};
STRUCTS.push({kind:"castle",x:cx-hw,y:cy-hh,w:hw*2+1,h:hh*2+1,gate:{x:cx,y:cy+hh},crack});
/* west + east rooms with doorways, north secret room behind the cracked wall */
const open=P&&P.sr&&(P.sr[ri]&1);
for(let y=cy-hh+1;y<=cy+hh-1;y++){const dw=y===cy+1;
 if(!dw){map[y][cx-hw+4]=1;map[y][cx+hw-4]=1}}
for(let x=cx-hw+1;x<=cx+hw-1;x++)map[cy-hh+3][x]=1;
if(open){map[crack.y][crack.x]=0}
else map[crack.y][crack.x]=1}
/* Phase 3: ruined woodland castle + landmarks (Whispering Forest) */
if(R.lay==="river_forest"){const cx=Math.round(50*sx),cy=Math.round(13*sy),hw=Math.round(6*sx),hh=Math.round(5*sy);
mkCastle(cx,cy,hw,hh,0);
const sx1=Math.round(16*sx),sy1=Math.round(36*sy);
clearCircle(sx1,sy1,4);
for(let a=0;a<5;a++){const px=sx1+Math.round(Math.cos(a/5*6.283)*3),py=sy1+Math.round(Math.sin(a/5*6.283)*3);if(map[py]&&map[py][px]===0)map[py][px]=1}
STRUCTS.push({kind:"stones",x:sx1,y:sy1});
carvePath(R.camp.x,R.camp.y,sx1,sy1,0);
const rx1=Math.round(60*sx),ry1=Math.round(30*sy),RBLK=[[0,0],[1,0],[4,0],[5,0],[0,1],[5,1],[2,2],[3,2]];
for(let by=0;by<3;by++)for(let bx=0;bx<6;bx++)if(map[ry1+by]&&rx1+bx>1&&ry1+by>1&&rx1+bx<MW-2&&ry1+by<MH-2)map[ry1+by][rx1+bx]=RBLK.some(q=>q[0]===bx&&q[1]===by)?1:0;
STRUCTS.push({kind:"ruin",x:rx1,y:ry1});
carvePath(R.wp[0].x,R.wp[0].y,cx,cy+hh+1,1);carvePath(R.wp[1].x,R.wp[1].y,rx1+2,ry1+1,0)}
/* the Dark Citadel's keep: castle inside the moat ring, south bridge from the camp */
if(R.lay==="citadel_fortress"){const cx=Math.round(34*sx),cy=Math.round(24*sy),hw=Math.round(5*sx),hh=Math.round(4*sy);
mkCastle(cx,cy,hw,hh,2);
for(let y=cy+hh+1;y<Math.round(41*sy);y++)for(let bx=cx-1;bx<=cx+1;bx++)if(map[y]&&map[y][bx]===1)map[y][bx]=0;
carvePath(R.camp.x,R.camp.y,cx,cy+hh+2,0);
const moatX=34*sx,moatY=24*sy,mw2=Math.round(16*sx),mh2=Math.round(15*sy);
for(let y=cy+hh;y<Math.round(41*sy);y++)for(let bx=cx-1;bx<=cx+1;bx++){const inMoat=(Math.abs(Math.abs(bx-moatX)-mw2)<1&&Math.abs(y-moatY)<=mh2)||(Math.abs(Math.abs(y-moatY)-mh2)<1&&Math.abs(bx-moatX)<=mw2);
 if(map[y]&&inMoat&&(map[y][bx]===2||map[y][bx]===3||map[y][bx]===0))map[y][bx]=4}}
if(R.lay==="sky_archipelago")carvePath(Math.round(32*sx),Math.round(31*sy),Math.round(39*sx),Math.round(15*sy),1);

/* Phase 4: canals, dock stamps, torch-lit bridge crossings */
function canalCarve(ax,ay,bx,by){let cx=Math.round(ax),cy=Math.round(ay),st2=0;bx=Math.round(bx);by=Math.round(by);
while((cx!==bx||cy!==by)&&st2++<500){
 for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=cx+dx,Y=cy+dy;if(X<2||Y<2||X>=MW-2||Y>=MH-2)continue;
  if(map[Y][X]===3){if(dx===0||dy===0)map[Y][X]=4}else if(map[Y][X]!==4)map[Y][X]=2}
 const dx=bx-cx,dy=by-cy,wob=Math.sin(st2*.3+seed*.02)*.4;
 if(Math.abs(dx)>Math.abs(dy)){cx+=Math.sign(dx);if(wob>.3&&cy>3&&cy<MH-4&&Math.abs(dy)>0)cy+=Math.sign(dy)}else if(dy!==0){cy+=Math.sign(dy);if(wob>.3&&cx>3&&cx<MW-4&&Math.abs(dx)>0)cx+=Math.sign(dx)}}}
function reedBanks(){for(let y=2;y<MH-2;y++)for(let x=2;x<MW-2;x++){if(map[y][x]!==0)continue;
 if((map[y-1][x]===2||map[y+1][x]===2||map[y][x-1]===2||map[y][x+1]===2)&&hash(x*7+seed,y*13)<.18)map[y][x]=5}}
function mkDock(){const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
 for(const an of[cp,...R.wp]){const cx=an.x,cy=an.y;
 for(let r=4;r<30;r++)for(let a=0;a<8;a++){const x=cx+Math.round(Math.cos(a*.785)*r),y=cy+Math.round(Math.sin(a*.785)*r);
  if(x<3||y<3||x>=MW-3||y>=MH-3||!map[y]||map[y][x]!==2)continue;
  for(const d of dirs){const lx=x-d[0],ly=y-d[1];if(ly<0||lx<0||!map[ly]||(map[ly][lx]!==0&&map[ly][lx]!==3&&map[ly][lx]!==5))continue;
   let len=0;while(len<3&&map[y+d[1]*len]&&map[y+d[1]*len][x+d[0]*len]===2){map[y+d[1]*len][x+d[0]*len]=4;len++}
   if(len>=2){STRUCTS.push({kind:"dock",x:x+d[0]*(len-1),y:y+d[1]*(len-1),dx:d[0],dy:d[1],len});return}}}}}
function torchBridges(){let nt=0;for(let y=2;y<MH-2&&nt<6;y++)for(let x=2;x<MW-2&&nt<6;x++){if(map[y][x]!==4)continue;
 const e=(map[y][x-1]!==4&&map[y][x-1]!==2)||(map[y][x+1]!==4&&map[y][x+1]!==2)||(map[y-1][x]!==4&&map[y-1][x]!==2)||(map[y+1][x]!==4&&map[y+1][x]!==2);
 if(e){STRUCTS.push({kind:"btorch",x,y});nt++;x+=2}}}
if(R.lay==="desert_oasis"){canalCarve(52*sx,14*sy,20*sx,33*sy);reedBanks()}
if(R.lay==="sunken_islands"){canalCarve(10*sx,20*sy,56*sx,20*sy);canalCarve(33*sx,8*sy,33*sx,42*sy)}
if(R.lay==="river_forest")reedBanks();
if(R.wk==="water")mkDock();
torchBridges();
for(let x=cp.x-3;x<=cp.x+3;x++)for(let y=cp.y-2;y<=cp.y+2;y++)if((x===cp.x-3||x===cp.x+3||y===cp.y-2||y===cp.y+2)&&map[y]&&map[y][x]===0)map[y][x]=3}
function spot(min){for(let i=0;i<999;i++){const x=2+Math.random()*(MW-4)|0,y=2+Math.random()*(MH-4)|0;if((map[y][x]===0||map[y][x]===5)&&Math.hypot(x-VIL.x,y-VIL.y)>min&&Math.hypot(x-ARE.x,y-ARE.y)>7&&reachCampTile(x,y))return{x:x*T+16,y:y*T+16}}return{x:30*T,y:20*T}}
function placeEggs(){EO=[];const R=TL();for(const g of EGGS){if(g.ri!==P.ri)continue;const pos=EGGPOS[g.id];if(!pos)continue;const[tx,ty]=pos;if(!g.secret){clearCircle(tx,ty,g.k==="combo"?3:2);carvePath(R.wp[0].x,R.wp[0].y,tx,ty,0)}
const x=tx*T+16,y=ty*T+16;if(g.k==="obj"||g.k==="dig")EO.push({g,x,y,i:0});else if(g.k==="combo"){g.pr=0;for(let i=0;i<3;i++)EO.push({g,x:x+[-60,0,60][i],y:y+[0,-44,0][i],i,on:0})}}}
/* compass hint from camp to a secret */
function compass(g){const pos=EGGPOS[g.id];if(!pos||g.ri<0)return"";const R=REG[g.ri],dx=pos[0]-R.camp.x,dy=pos[1]-R.camp.y,d=Math.hypot(dx,dy),ns=Math.abs(dy)>3?(dy<0?"north":"south"):"",ew=Math.abs(dx)>3?(dx<0?"west":"east"):"";const dir=(ns+(ns&&ew?"-":"")+ew)||"right beside";return" ("+(d<14?"Not far":d<30?"A fair walk":"Far")+" from camp, toward the "+dir+".)"}
