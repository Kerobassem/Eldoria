/* ================= AI: pathfinding, enemy tactics, NPC behaviour =================
   Loaded after update.js. Everything here is runtime-only (no save data).
   - findPath/pullPath: tile BFS with corner-safe diagonals and line-of-sight smoothing.
   - Enemies: remember where they last saw you, path around walls, call nearby allies,
     flank, circle-strafe while their attack recharges, dodge incoming shots, and the
     cowardly ones run when nearly dead.
   - NPCs: collide with walls/water using their real foot position (sprites are drawn
     ~10px below their anchor, which is why they used to sink into walls), follow
     routines by path, greet you, face you, flee from monsters and react to the world. */
const NF=8,NR=7;                        /* NPC foot offset and half-width */
const PFN=MW*MH,PFSEEN=new Uint32Array(PFN),PFPAR=new Int32Array(PFN);let PFID=0;
const PFDIR=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
function walkTile(tx,ty,fly){if(tx<0||ty<0||tx>=MW||ty>=MH)return false;const t=map[ty][tx];return !(t===1||t===6||(t===2&&!fly))}
/* A* from (x0,y0) to (x1,y1) in pixels; returns tile-centre waypoints or null */
const PFG=new Float32Array(PFN);let PFH=[],PFF=new Float32Array(PFN);
function pfPush(k,f){PFF[k]=f;let i=PFH.length;PFH.push(k);while(i>0){const p=(i-1)>>1;if(PFF[PFH[p]]<=f)break;PFH[i]=PFH[p];i=p}PFH[i]=k}
function pfPop(){const top=PFH[0],last=PFH.pop();if(PFH.length){let i=0;const n=PFH.length,f=PFF[last];for(;;){let c=i*2+1;if(c>=n)break;if(c+1<n&&PFF[PFH[c+1]]<PFF[PFH[c]])c++;if(PFF[PFH[c]]>=f)break;PFH[i]=PFH[c];i=c}PFH[i]=last}return top}
function findPath(x0,y0,x1,y1,fly,maxN){const sx=clamp(x0/T|0,0,MW-1),sy=clamp(y0/T|0,0,MH-1);let gx=clamp(x1/T|0,0,MW-1),gy=clamp(y1/T|0,0,MH-1);
 if(!walkTile(gx,gy,fly)){let f=false;for(let r=1;r<=3&&!f;r++)for(let dy=-r;dy<=r&&!f;dy++)for(let dx=-r;dx<=r;dx++)if(walkTile(gx+dx,gy+dy,fly)){gx+=dx;gy+=dy;f=true;break}if(!f)return null}
 if(sx===gx&&sy===gy)return[{x:gx*T+16,y:gy*T+16}];
 PFID++;PFH.length=0;const s=sy*MW+sx,goal=gy*MW+gx;PFSEEN[s]=PFID;PFPAR[s]=-1;PFG[s]=0;pfPush(s,0);let n=0,found=false;
 const hf=(x,y)=>{const dx=Math.abs(x-gx),dy=Math.abs(y-gy);return Math.max(dx,dy)+.414*Math.min(dx,dy)};
 while(PFH.length&&n++<(maxN||2500)){const c=pfPop(),cx=c%MW,cy=c/MW|0;if(c===goal){found=true;break}
  for(const[dx,dy]of PFDIR){const nx=cx+dx,ny=cy+dy;if(!walkTile(nx,ny,fly))continue;if(dx&&dy&&(!walkTile(cx+dx,cy,fly)||!walkTile(cx,cy+dy,fly)))continue;const k=ny*MW+nx,g=PFG[c]+(dx&&dy?1.414:1);if(PFSEEN[k]===PFID&&g>=PFG[k])continue;PFSEEN[k]=PFID;PFG[k]=g;PFPAR[k]=c;pfPush(k,g+hf(nx,ny))}}
 if(!found)return null;const path=[];for(let c=goal;c!==-1;c=PFPAR[c])path.push({x:(c%MW)*T+16,y:(c/MW|0)*T+16});path.reverse();return path}
function lineFree(x0,y0,x1,y1,r,fly,dyo){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/8));for(let i=1;i<=n;i++)if(!free(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n+(dyo||0),r,fly))return false;return true}
/* string-pulling: furthest waypoint we can walk to in a straight line */
function pullPath(path,x,y,r,fly,dyo){let best=path[Math.min(1,path.length-1)];for(let i=1;i<path.length&&i<14;i++){if(lineFree(x,y,path[i].x,path[i].y,r,fly,dyo))best=path[i];else if(i>3)break}return best}
/* push something out of a wall it ended up in (spawn, knockback, crowding) */
function pushOut(o,r,dyo,fly){for(let rad=4;rad<=48;rad+=4)for(let a=0;a<8;a++){const nx=o.x+Math.cos(a*.785)*rad,ny=o.y+Math.sin(a*.785)*rad;if(free(nx,ny+dyo,r,fly)){o.x=nx;o.y=ny;return true}}return false}
/* knockback in small steps so a hit can never launch something through a thin wall */
function knock(e,nx,ny,k,fly){const r=e.r*.9,n=Math.max(1,Math.ceil(k/6)),sx=nx*k/n,sy=ny*k/n;for(let i=0;i<n;i++){const a=e.x+sx,b=e.y+sy;let m=false;if(free(a,e.y,r,fly)){e.x=a;m=true}if(free(e.x,b,r,fly)){e.y=b;m=true}if(!m)break}}

/* ---------------- ENEMIES ---------------- */
function alertPack(e){for(const q of E){if(q===e||q.dy>0||q.t==="boss")continue;if(Math.hypot(q.x-e.x,q.y-e.y)<240&&!(q.al>0)){q.al=4;q.eg=1;q.lk={x:P.x,y:P.y};q.rd=.2+Math.random()*.5}}}
function aiSense(e,dt,d,dist){
 if(e.sn&&dist>240&&typeof ENH!=="undefined"&&ENH.storm)e.sn=false; /* storms cut sight range */
 if(e.sn){if(!e.sn0)alertPack(e);e.al=5;e.lk={x:P.x,y:P.y};if(dist<d.det)e.eg=1}else if(e.al>0)e.al-=dt;
 e.sn0=e.sn;if(!(e.al>0)){e.lk=null;e.eg=0}
 if(e.cw===undefined){e.cw=Math.random()<.35&&!e.el;e.flk=Math.random()<.45;e.fs=Math.random()<.5?1:-1;e.dgp=.35+Math.random()*.3+(e.el?.2:0)}
 if(e.rd>0)e.rd-=dt}
/* steer toward a point, walking around walls instead of pushing into them */
function aiSteer(e,d,tx,ty,spd,mv,dt){const dx=tx-e.x,dy=ty-e.y,dist=Math.hypot(dx,dy)||1,r=e.r*.9;
 if(clearShot(e.x,e.y,tx,ty)&&lineFree(e.x,e.y,tx,ty,r,d.fly)){e.pp=null;mv(dx/dist*spd,dy/dist*spd);return}
 e.pt2=(e.pt2||0)-dt;
 if(!e.pp||e.pt2<=0||Math.hypot(e.pp.x-e.x,e.pp.y-e.y)<10){e.pt2=.45+Math.random()*.25;const p=findPath(e.x,e.y,tx,ty,d.fly,2500);e.pp=p?pullPath(p,e.x,e.y,r,d.fly):null}
 if(e.pp){const px=e.pp.x-e.x,py=e.pp.y-e.y,pd=Math.hypot(px,py)||1;mv(px/pd*spd,py/pd*spd)}else mv(dx/dist*spd,dy/dist*spd)}
/* sidestep an incoming player projectile */
function aiDodge(e,dt){e.dgc=(e.dgc||0)-dt;if(e.dgt>0){e.dgt-=dt;return true}if(e.dgc>0||(e.st!=="idle"&&e.st!=="chase"&&e.st!=="atk"))return false;
 for(const b of PR){const bx=e.x-b.x,by=e.y-b.y,bd=Math.hypot(bx,by);if(bd>150||bd<10)continue;const sp=Math.hypot(b.vx,b.vy)||1;if((b.vx*bx+b.vy*by)/(sp*bd)<.92)continue;
  e.dgc=1.3+Math.random();if(Math.random()>e.dgp)return false;const s=(b.vx*by-b.vy*bx)>0?-1:1;e.dvx=-b.vy/sp*s;e.dvy=b.vx/sp*s;e.dgt=.2;return true}return false}
/* cowardly enemies run when nearly dead */
function aiFleeCheck(e){if(e.cw&&!e.fd&&e.hp<e.mx*.25){e.fd=1;e.fT=3;burst(e.x,e.y-e.r,"#ffffff",4,30,-20)}return e.fT>0}

/* ---------------- NPCs ---------------- */
const NPC_LINES={
 night:["It is dark already. Keep your torch close, hero.","Nights are long here. Stay near the light."],
 hurt:["You look hurt. Rest by the fire or drink a potion.","That is a lot of blood. Sit down for a moment."],
 clear:["The crystal is restored. Thank you, hero.","Things feel lighter since you came through."],
 boss:["They say the guardian waits near the old stones. Be careful.","The beast in the lair grows restless. Be ready."],
 afraid:["Monsters! Stay back!","Look out! Something is coming!","Run, hero! Or fight, you are better at it!"],
 relief:["Thank the stars. It is gone.","You scared it off. I knew you would."],
 greet:["Hello again, hero.","Good to see you.","Stay safe out there."]};
const NPC_AR={"It is dark already. Keep your torch close, hero.":"حل الظلام بالفعل. أبقِ مشعلك قريبًا يا بطل.","Nights are long here. Stay near the light.":"الليالي طويلة هنا. ابقَ قرب الضوء.",
 "You look hurt. Rest by the fire or drink a potion.":"تبدو مصابًا. استرح قرب النار أو اشرب جرعة.","That is a lot of blood. Sit down for a moment.":"هذا كثير من الدماء. اجلس لحظة.",
 "The crystal is restored. Thank you, hero.":"عادت الكريستالة. شكرًا لك يا بطل.","Things feel lighter since you came through.":"صار كل شيء أخف منذ مررت من هنا.",
 "They say the guardian waits near the old stones. Be careful.":"يقولون إن الحارس ينتظر قرب الأحجار القديمة. احذر.","The beast in the lair grows restless. Be ready.":"الوحش في وكره يزداد قلقًا. كن مستعدًا.",
 "Monsters! Stay back!":"وحوش! ابتعد!","Look out! Something is coming!":"انتبه! شيء قادم!","Run, hero! Or fight, you are better at it!":"اهرب يا بطل! أو قاتل، فأنت أفضل في ذلك!",
 "Thank the stars. It is gone.":"الحمد للنجوم. لقد ذهب.","You scared it off. I knew you would.":"لقد أخفته. كنت أعلم أنك ستفعل.",
 "Hello again, hero.":"أهلًا بك مجددًا يا بطل.","Good to see you.":"سعدت برؤيتك.","Stay safe out there.":"ابقَ بأمان هناك."};
if(typeof AR_UI!=="undefined")Object.assign(AR_UI,NPC_AR);
const pick=a=>a[Math.random()*a.length|0];
function npcLine(w){const rs=P.rs[P.ri],pool=[w.line,w.line];
 if(nightF>.6)pool.push(pick(NPC_LINES.night));
 if(P.hp<P.mh*.4)pool.push(pick(NPC_LINES.hurt));
 if(rs&&rs.cl)pool.push(pick(NPC_LINES.clear));else if(rs&&rs.q>=4)pool.push(pick(NPC_LINES.boss));
 if(w.seen)pool.push(pick(NPC_LINES.greet));
 let l=pick(pool),t=0;while(l===w.last&&pool.length>1&&t++<4)l=pick(pool);w.last=l;return l}
function npcStep(w,vx,vy,dt){const nx=w.x+vx*dt,ny=w.y+vy*dt;let m=false;
 if(free(nx,w.y+NF,NR)){w.x=nx;m=true}if(free(w.x,ny+NF,NR)){w.y=ny;m=true}
 if(!m&&(vx||vy)){w.stk=(w.stk||0)+dt;if(w.stk>.5){w.stk=0;w.pp=null;w.pt=0;w.pe=1}}else w.stk=0;
 if(Math.abs(vx)>2)w.fx=vx>0?1:-1;w.mving=m?1:0}
/* walk to a point; returns true on arrival */
function npcGo(w,tx,ty,spd,dt){const fx=w.x,fy=w.y+NF,gx=tx,gy=ty+NF,d=Math.hypot(gx-fx,gy-fy);if(d<6){w.mving=0;return true}
 let ax=gx,ay=gy;
 if(!lineFree(fx,fy,gx,gy,NR,false)){w.pt=(w.pt||0)-dt;
  if(!w.pp||w.pt<=0||Math.hypot(w.pp.x-fx,w.pp.y-fy)<8){w.pt=.7;const p=findPath(fx,fy,gx,gy,false,2500);w.pp=p?pullPath(p,fx,fy,NR,false):null}
  if(w.pp){ax=w.pp.x;ay=w.pp.y}}else w.pp=null;
 const dx=ax-fx,dy=ay-fy,dd=Math.hypot(dx,dy)||1;npcStep(w,dx/dd*spd,dy/dd*spd,dt);return false}
/* pick a short wander target near home that is actually reachable */
function npcWander(w,rad){for(let i=0;i<8;i++){const a=Math.random()*6.283,r=24+Math.random()*rad,x=w.hx+Math.cos(a)*r,y=w.hy+Math.sin(a)*r;if(free(x,y+NF,NR)&&lineFree(w.x,w.y+NF,x,y+NF,NR,false))return{x,y}}return null}
function npcFlee(w,th,dt){let best=null,bs=-1e9;for(let a=0;a<8;a++){const an=a*.785,x=w.x+Math.cos(an)*90,y=w.y+Math.sin(an)*90;if(!lineFree(w.x,w.y+NF,x,y+NF,NR,false))continue;
  const sc=Math.hypot(x-th.x,y-th.y)-.35*Math.hypot(x-w.hx,y-w.hy);if(sc>bs){bs=sc;best={x,y}}}
 if(best){const dx=best.x-w.x,dy=best.y-w.y,dd=Math.hypot(dx,dy)||1;npcStep(w,dx/dd*78,dy/dd*78,dt)}else w.mving=0}

function npcUpdate(dt){
 const dp=dayT%300,want=dp<120?0:dp<210?1:2;
 for(const w of WN){
  w.cd-=dt;w.ph+=dt*(w.mving?6:2);w.cd2=(w.cd2||0)-dt;
  if(w.hx===undefined){w.hx=w.x;w.hy=w.y;w.st="idle";w.wt=Math.random()*2;w.fx=1;w.sc=0}
  if(!free(w.x,w.y+NF,NR))pushOut(w,NR,NF,false);
  const dpl=Math.hypot(P.x-w.x,P.y-w.y);
  /* threat scan (throttled): a monster close to me, or an awake boss in the area */
  w.tc=(w.tc||0)-dt;
  if(w.tc<=0){w.tc=.25+Math.random()*.1;w.th=null;let bd=150;for(const e of E){if(e.dy>0)continue;const d=Math.hypot(e.x-w.x,e.y-w.y);if(d<bd&&(e.t==="boss"?e.eng:true)){bd=d;w.th=e}}
   if(!w.th&&bossNow&&Math.hypot(bossNow.x-w.x,bossNow.y-w.y)<360)w.th=bossNow}
  /* panic */
  if(w.th){if(w.st!=="flee"){w.st="flee";w.afr=1;if(w.cd<=0&&dpl<260){w.cd=12;say(w.n+": "+pick(NPC_LINES.afraid));sfx("warn")}}
   w.calm=2.5;npcFlee(w,w.th,dt);continue}
  if(w.st==="flee"){w.calm-=dt;w.mving=0;if(w.calm<=0){w.st="idle";w.wt=1;if(w.afr&&dpl<200&&w.cd<=0){w.cd=10;say(w.n+": "+pick(NPC_LINES.relief))}w.afr=0}continue}
  /* soft separation from the player and other walkers so nobody overlaps */
  if(dpl<18&&dpl>.1)npcStep(w,(w.x-P.x)/dpl*60,(w.y-P.y)/dpl*60,dt);
  for(const q of WN)if(q!==w){const d=Math.hypot(q.x-w.x,q.y-w.y);if(d<16&&d>.1)npcStep(w,(w.x-q.x)/d*30,(w.y-q.y)/d*30,dt)}
  /* player nearby: notice, stop and face them, talk */
  if(dpl<64){if(!w.seen){w.seen=1;w.wv=1}
   if(w.st!=="talk"){w.st="talk";w.tt=0}w.tt+=dt;w.mving=0;w.fx=P.x>w.x?1:-1;
   if(w.tt>7){w.st="idle";w.wt=2;w.tt=-9}}
  else if(w.st==="talk"){w.st="idle";w.wt=.4}
  if(dpl>260)w.seen=0;
  if(dpl<48&&w.cd<=0){w.cd=w.vg?14:9;say(w.n+": "+npcLine(w));sfx("talk")}
  if(w.st==="talk")continue;
  /* routine */
  if(w.vg){const sp=w.spots[w.cur];
   if(want!==w.cur&&w.cd2<=0){w.cur=want;w.cd2=4;w.st="go";w.pp=null}
   if(w.st==="idle"){w.mving=0;w.wt-=dt;if(w.wt<=0){const away=Math.hypot(sp.x-w.x,sp.y-w.y);if(away>20){w.st="go";w.tg=null}else{const t=npcWander({hx:sp.x,hy:sp.y,x:w.x,y:w.y},nightF>.6?16:44);if(t){w.tg=t;w.st="wander"}else w.wt=2}}}
   else if(w.st==="go"){if(npcGo(w,sp.x,sp.y,34,dt)){w.st="idle";w.wt=1+Math.random()*3}}
   else if(w.st==="wander"){if(!w.tg||npcGo(w,w.tg.x,w.tg.y,24,dt)){w.st="idle";w.wt=2+Math.random()*4;w.tg=null}}
   else{w.st="idle";w.wt=1}}
  else{
   if(w.st==="idle"){w.mving=0;w.wt-=dt;if(w.wt<=0){const t=nightF>.7?{x:w.hx,y:w.hy}:npcWander(w,90);if(t){w.tg=t;w.st="wander"}else w.wt=2}}
   else if(w.st==="wander"){if(!w.tg||npcGo(w,w.tg.x,w.tg.y,30,dt)){w.st="idle";w.wt=nightF>.7?6:1.5+Math.random()*3.5;w.tg=null}}
   else{w.st="idle";w.wt=1}}
 }}
