/* ===== Eldoria Arena: shared match simulation =====
   Pure logic, no DOM, no randomness (deterministic). Runs in the browser (local) and in Node
   (online server, authoritative). Never touches story saves.
   Phase 1 combat: hit-stun, 3-hit chains, combo scaling, block + guard break, perfect-dash
   counter, Spirit meter + ultimates, Awakening, and hit-stop (the freeze lives in the sim). */
(function(root){
const AW=800,AH=480,PR=14,BM=20;      /* BM: border of trees around the arena */
const OBS=[[160,128,64,64],[576,128,64,64],[160,288,64,64],[576,288,64,64],[352,208,96,64]];   /* tile aligned (32px) groves */
const SPAWN=[[90,AH/2],[AW-90,AH/2]];
const FFA_SPAWN=[[90,240],[710,240],[400,70],[400,410],[90,80],[710,80],[90,400],[710,400],[250,90],[550,390],[250,390],[550,90],[250,240],[550,240],[90,160],[710,320]],MATCH_TIME=300,RESPAWN=3,MAX_PL=16;
/* opponents of player i: the other player in a duel, every living player in free-for-all */
const foes=(s,i)=>s.ffa?s.p.map((o,j)=>j).filter(j=>j!==i&&s.p[j].hp>0&&!(s.teams&&s.p[j].team===s.p[i].team)):[1-i];
function nearest(s,i){if(!s.ffa)return 1-i;const o=s.p[i];let b=i,d=1e9;for(const j of foes(s,i)){const q=Math.hypot(s.p[j].x-o.x,s.p[j].y-o.y);if(q<d){d=q;b=j}}return b}
const CLS={
 warrior:{hp:170,spd:150,dash:1.0,dv:560,n:'Warrior'},
 mage:{hp:94,spd:140,dash:1.5,n:'Mage'},
 ranger:{hp:124,spd:165,dash:1.2,n:'Ranger'}};
const SKCD={warrior:7,mage:7,ranger:6};
/* 3-step chain per class: light, light, finisher.  d dmg, cd recovery, st hit-stun, kb knockback, lg lunge, hs hit-stop, sp projectile speed */
const ATK={
 warrior:[{d:9,cd:.34,st:.22,kb:70,lg:150,hs:.04},{d:10,cd:.34,st:.22,kb:70,lg:150,hs:.04},{d:18,cd:.7,st:.42,kb:230,lg:200,hs:.09,rg:70}],
 mage:[{d:9,cd:.42,st:.16,kb:40,sp:300,hs:.04},{d:9,cd:.42,st:.16,kb:40,sp:300,hs:.04},{d:20,cd:.8,st:.4,kb:160,sp:250,hs:.09,big:1}],
 ranger:[{d:7,cd:.28,st:.12,kb:30,sp:480,hs:.04},{d:7,cd:.28,st:.12,kb:30,sp:480,hs:.04},{d:15,cd:.6,st:.35,kb:120,sp:560,hs:.09,big:1}]};
const ROUND_TIME=90,COUNT_TIME=3,REND_TIME=3,WIN_ROUNDS=2,MAX_ROUNDS=5;
const DASH_T=.16,PERFECT_T=.1,ULT_WIND={warrior:.4,mage:.5,ranger:.35},AWAKE_T=12;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
function hitsObs(x,y,r){if(x<r+BM||y<r+BM||x>AW-r-BM||y>AH-r-BM)return true;for(const o of OBS){const cx=clamp(x,o[0],o[0]+o[2]),cy=clamp(y,o[1],o[1]+o[3]);const dx=x-cx,dy=y-cy;if(dx*dx+dy*dy<r*r)return true}return false}
function lineClear(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/8));for(let k=1;k<n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;for(const o of OBS)if(x>o[0]&&x<o[0]+o[2]&&y>o[1]&&y<o[1]+o[3])return false}return true}
function mkPlayer(i,cls,awu){const c=CLS[cls]||CLS.warrior;return{x:SPAWN[i][0],y:SPAWN[i][1],hp:c.hp,mh:c.hp,c:cls in CLS?cls:'warrior',f:i?Math.PI:0,cd:0,dcd:0,scd:2,dash:0,dx:0,dy:0,sl:0,st:0,inv:0,sw:0,kx:0,ky:0,
 ch:0,cw:0,cn:0,ct:0,sp:0,gd:100,gb:0,blk:false,aw:0,awu:awu|0,ut:0,cb:0}}
function createFFA(classes,teams){const s=create(classes[0],classes[1]);s.ffa=true;s.teams=!!teams;s.p=classes.slice(0,MAX_PL).map((c,i)=>{const o=mkPlayer(i%2,c);[o.x,o.y]=FFA_SPAWN[i];return Object.assign(o,{team:teams?teams[i]:undefined,kills:0,deaths:0,resp:0,gone:false})});s.inp=s.p.map(mkInput);s.tm=MATCH_TIME;return s}
function add(s,cls,team){let i=s.p.findIndex(o=>o.gone);if(i<0){if(s.p.length>=MAX_PL)return -1;i=s.p.length}s.pr=s.pr.filter(q=>q.o!==i);s.p[i]=Object.assign(mkPlayer(i%2,cls),{team,hp:0,kills:0,deaths:0,resp:.1,gone:false});s.inp[i]=mkInput();return i}
function remove(s,i){const o=s.p[i];if(o){o.gone=true;o.hp=0}}
function mkInput(){return{mx:0,my:0,ax:0,ay:0,atk:false,blk:false,dash:false,skill:false,ult:false}}
function create(c0,c1){return{ph:'wait',t:0,r:1,tm:ROUND_TIME,w:[0,0],p:[mkPlayer(0,c0),mkPlayer(1,c1)],pr:[],ev:[],win:-1,id:1,rw:-1,fz:0,inp:[mkInput(),mkInput()]}}
function setInput(s,i,m){const n=s.inp[i];if(!m)return;
 n.mx=clamp(+m.mx||0,-1,1);n.my=clamp(+m.my||0,-1,1);n.ax=clamp(+m.ax||0,-1,1);n.ay=clamp(+m.ay||0,-1,1);n.atk=!!m.atk;n.blk=!!m.blk;
 if(m.dash)n.dash=true;if(m.skill)n.skill=true;if(m.ult)n.ult=true}   /* edge presses latch until consumed */
function resetRound(s){for(let i=0;i<2;i++){const o=s.p[i];Object.assign(o,mkPlayer(i,o.c,o.awu))}s.pr=[];s.tm=ROUND_TIME;s.rw=-1;s.fz=0}
function start(s){s.w=[0,0];s.r=1;s.win=-1;for(const o of s.p)o.awu=0;resetRound(s);s.ph='count';s.t=COUNT_TIME;s.ev.push({k:'round',r:1})}
function setClass(s,i,cls){if(CLS[cls]){s.p[i].c=cls;s.p[i].mh=s.p[i].hp=CLS[cls].hp}}
const gain=(o,v)=>{o.sp=Math.min(100,o.sp+v)};
/* One hit. op: st stun, kb knockback, kx/ky direction, hs hit-stop, ub unblockable, gm guard-damage mult, sl slow, ult.
   Returns true when the attack was consumed (hit or blocked or countered), false when it passed through (dash i-frames). */
function hit(s,src,tgt,v,op){const a=s.p[src],o=s.p[tgt];if(o.hp<=0)return false;
 if(o.inv>0){                                    /* dash i-frames; the first moments of a dash are a perfect counter */
  if(o.dash>0&&DASH_T-o.dash<PERFECT_T){a.st=Math.max(a.st,.5);a.ut=0;o.sp=Math.min(100,o.sp+25);o.cb=2;o.dcd=0;s.fz=Math.max(s.fz,.1);s.ev.push({k:'counter',x:o.x|0,y:o.y|0,t:tgt});return true}
  return false}
 const ct=a.ct>0?a.cn:0,scale=Math.max(.5,1-.1*ct);
 let dm=v*scale*(a.aw>0?1.25:1)*(a.cb>0?1.3:1);
 if(o.blk&&o.gb<=0&&!op.ub&&o.st<=0&&o.ut<=0){      /* blocked: chip damage + guard drain */
  o.gd-=dm*1.6*(op.gm||1);o.hp=Math.max(1,o.hp-dm*.2);gain(o,3);o.kx+=(op.kx||0)*60;o.ky+=(op.ky||0)*60;
  if(o.gd<=0){o.gd=0;o.gb=1;o.st=Math.max(o.st,1);o.blk=false;s.fz=Math.max(s.fz,.1);s.ev.push({k:'gbreak',x:o.x|0,y:o.y|0,t:tgt})}
  else s.ev.push({k:'block',x:o.x|0,y:o.y|0,t:tgt});
  return true}
 o.hp=Math.max(0,o.hp-dm);o.kx+=(op.kx||0)*(op.kb||0);o.ky+=(op.ky||0)*(op.kb||0);
 if(op.st)o.st=Math.max(o.st,op.st*Math.max(.4,1-.12*ct));      /* stun shrinks as the combo grows */
 if(op.sl&&o.hp>0)o.sl=op.sl;
 a.cn=ct+1;a.ct=.9;if(!op.ult){gain(a,dm*.6)}gain(o,dm*.8);
 if(op.hs)s.fz=Math.max(s.fz,op.hs);if(o.hp<=0)s.fz=Math.max(s.fz,.15);
 if(s.ffa&&o.hp<=0){a.kills++;o.deaths++;o.resp=RESPAWN;s.ev.push({k:'kill',by:src,t:tgt})}
 s.ev.push({k:'hit',x:o.x|0,y:o.y|0,v:Math.round(dm),t:tgt,n:a.cn,h:op.hs>.05?1:0,u:op.ult?1:0,kx:Math.round((op.kx||0)*100)/100,ky:Math.round((op.ky||0)*100)/100});
 if(o.hp>0&&!o.awu&&o.hp<o.mh*.25){o.awu=1;o.aw=AWAKE_T;gain(o,20);s.ev.push({k:'awake',x:o.x|0,y:o.y|0,t:tgt})}
 return true}
function shoot(s,o,i,ang,k,kind,life,r){s.pr.push({i:s.id++,x:o.x+Math.cos(ang)*18,y:o.y+Math.sin(ang)*18,vx:Math.cos(ang)*k.sp,vy:Math.sin(ang)*k.sp,a:ang,d:k.d,l:life,k:kind,o:i,r:r,st:k.st,kb:k.kb,hs:k.hs||0,ub:k.ub||0,ult:k.ult||0})}
function aimOf(s,i){const o=s.p[i],e=s.p[nearest(s,i)],n=s.inp[i];return Math.hypot(n.ax,n.ay)>.3?Math.atan2(n.ay,n.ax):Math.atan2(e.y-o.y,e.x-o.x)}
function attack(s,i,a){const o=s.p[i],e=s.p[1-i],stp=o.cw>0?o.ch:0,k=ATK[o.c][stp];o.ch=(stp+1)%3;o.cw=k.cd+.5;o.cd=k.cd;o.f=a;
 if(o.c==='warrior'){o.sw=.2;s.ev.push({k:'swing',x:o.x|0,y:o.y|0,a,t:i,s:stp});
  for(const j of foes(s,i)){const e=s.p[j],dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy)||1,da=Math.abs(((Math.atan2(dy,dx)-a+Math.PI*3)%(Math.PI*2))-Math.PI);
  if(d<(k.rg||62)&&da<1.25&&lineClear(o.x,o.y,e.x,e.y))hit(s,i,j,k.d,{st:k.st,kb:k.kb,hs:k.hs,kx:dx/d,ky:dy/d})}
  o.kx+=Math.cos(a)*k.lg;o.ky+=Math.sin(a)*k.lg}
 else if(o.c==='mage'){shoot(s,o,i,a,k,'fire',1.7,k.big?12:9);s.ev.push({k:'shoot',x:o.x|0,y:o.y|0,t:i,c:'mage',s:stp})}
 else{shoot(s,o,i,a,k,'arrow',1.1,k.big?7:5);s.ev.push({k:'shoot',x:o.x|0,y:o.y|0,t:i,c:'ranger',s:stp})}}
function skill(s,i,a){const o=s.p[i];o.scd=SKCD[o.c];
 const area=(r,v,op)=>{for(const j of foes(s,i)){const e=s.p[j],d=Math.hypot(e.x-o.x,e.y-o.y)||1;if(d<r+PR&&lineClear(o.x,o.y,e.x,e.y))hit(s,i,j,v,Object.assign({kx:(e.x-o.x)/d,ky:(e.y-o.y)/d},op))}};
 if(o.c==='warrior'){s.ev.push({k:'wave',x:o.x|0,y:o.y|0,r:85,c:'warrior'});area(85,22,{st:.4,kb:320,hs:.08,gm:1.5})}
 else if(o.c==='mage'){s.ev.push({k:'wave',x:o.x|0,y:o.y|0,r:100,c:'mage'});area(100,10,{st:.2,kb:60,sl:1.2})}
 else{const k={d:10,st:.2,kb:70,sp:470};for(const off of[-.24,0,.24])shoot(s,o,i,a+off,k,'arrow',1.1,5);s.ev.push({k:'shoot',x:o.x|0,y:o.y|0,t:i,c:'ranger'})}}
function ultStart(s,i){const o=s.p[i];o.sp=0;o.ut=ULT_WIND[o.c];o.inv=Math.max(o.inv,o.ut+.1);o.blk=false;s.ev.push({k:'ult',x:o.x|0,y:o.y|0,t:i,c:o.c})}
function ultResolve(s,i,a){const o=s.p[i],t=nearest(s,i),e=s.p[t],dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,ok=t!==i&&lineClear(o.x,o.y,e.x,e.y);o.cd=.5;o.ch=0;
 if(o.c==='warrior'){s.ev.push({k:'slash',x:o.x|0,y:o.y|0,a:Math.atan2(uy,ux),t:i});
  if(d<200&&ok){const nx=e.x-ux*38,ny=e.y-uy*38;if(!hitsObs(nx,ny,PR)){o.x=nx;o.y=ny}hit(s,i,t,42,{st:.8,kb:300,hs:.14,ub:1,ult:1,kx:ux,ky:uy})}
  else{o.kx+=ux*400;o.ky+=uy*400;o.st=.4}}                       /* whiffed: you lunge and are punishable */
 else if(o.c==='mage'){s.ev.push({k:'wave',x:o.x|0,y:o.y|0,r:130,c:'mage',u:1});for(const j of foes(s,i)){const q=s.p[j],l=Math.hypot(q.x-o.x,q.y-o.y)||1;if(l<130+PR&&lineClear(o.x,o.y,q.x,q.y))hit(s,i,j,38,{st:.7,kb:280,hs:.14,ub:1,ult:1,sl:2.5,kx:(q.x-o.x)/l,ky:(q.y-o.y)/l})}}
 else{const k={d:9.5,st:.3,kb:60,sp:520,ub:1,ult:1,hs:.14};for(let q=0;q<11;q++)shoot(s,o,i,a+(q-5)*.05,k,'arrow',1.2,5);s.ev.push({k:'shoot',x:o.x|0,y:o.y|0,t:i,c:'ranger',u:1})}}
function playerStep(s,i,dt){const o=s.p[i],n=s.inp[i],c=CLS[o.c];
 o.cd=Math.max(0,o.cd-dt);o.dcd=Math.max(0,o.dcd-dt);o.scd=Math.max(0,o.scd-dt);o.sl=Math.max(0,o.sl-dt);o.inv=Math.max(0,o.inv-dt);o.sw=Math.max(0,o.sw-dt);
 o.cw=Math.max(0,o.cw-dt);o.ct=Math.max(0,o.ct-dt);o.cb=Math.max(0,o.cb-dt);if(o.ct<=0)o.cn=0;if(o.aw>0)o.aw=Math.max(0,o.aw-dt);
 const wasSt=o.st>0;o.st=Math.max(0,o.st-dt);if(wasSt&&o.st<=0)o.inv=Math.max(o.inv,.15);     /* wake-up i-frames: no infinite combos */
 if(o.gb>0){o.gb-=dt;if(o.gb<=0){o.gb=0;o.gd=60}}
 const aim=aimOf(s,i);o.f=aim;o.blk=false;
 let vx=0,vy=0;
 if(o.ut>0){o.ut-=dt;o.inv=Math.max(o.inv,.05);if(o.ut<=0){o.ut=0;ultResolve(s,i,aim)}}
 else if(o.dash>0){o.dash-=dt;vx=o.dx*(c.dv||300);vy=o.dy*(c.dv||300)}
 else if(o.st>0||o.gb>0){}
 else{let mx=n.mx,my=n.my;const m=Math.hypot(mx,my);if(m>1){mx/=m;my/=m}
  const bl=n.blk,sp=c.spd*(o.sl>0?.55:1)*(o.aw>0?1.12:1)*(bl?.35:1);vx=mx*sp;vy=my*sp;
  if(n.dash&&o.dcd<=0){let dx=mx,dy=my;if(Math.hypot(dx,dy)<.2){dx=Math.cos(aim);dy=Math.sin(aim)}const l=Math.hypot(dx,dy)||1;o.dx=dx/l;o.dy=dy/l;o.dash=DASH_T;o.inv=.2;o.dcd=c.dash;s.ev.push({k:'dash',x:o.x|0,y:o.y|0,a:Math.atan2(o.dy,o.dx),t:i})}
  else if(n.ult&&o.sp>=100)ultStart(s,i);
  else if(bl)o.blk=true;
  else if(n.skill&&o.scd<=0)skill(s,i,aim);
  else if(n.atk&&o.cd<=0)attack(s,i,aim)}
 n.dash=false;n.skill=false;n.ult=false;
 if(!o.blk&&o.gb<=0&&o.gd<100)o.gd=Math.min(100,o.gd+22*dt);
 vx+=o.kx;vy+=o.ky;o.kx*=Math.pow(.02,dt);o.ky*=Math.pow(.02,dt);if(Math.abs(o.kx)<4)o.kx=0;if(Math.abs(o.ky)<4)o.ky=0;
 const steps=Math.max(1,Math.ceil(Math.hypot(vx,vy)*dt/6)),sx=vx*dt/steps,sy=vy*dt/steps;
 for(let k=0;k<steps;k++){if(!hitsObs(o.x+sx,o.y,PR))o.x+=sx;if(!hitsObs(o.x,o.y+sy,PR))o.y+=sy}
 for(const j of foes(s,i)){const e=s.p[j],dx=o.x-e.x,dy=o.y-e.y,d=Math.hypot(dx,dy);if(d<PR*2&&d>.01){const p=(PR*2-d)/2,px=dx/d*p,py=dy/d*p;if(!hitsObs(o.x+px,o.y+py,PR)){o.x+=px;o.y+=py}}}}
function projStep(s,dt){for(let k=s.pr.length-1;k>=0;k--){const p=s.pr[k];p.l-=dt;let dead=p.l<=0;
  const steps=Math.max(1,Math.ceil(Math.hypot(p.vx,p.vy)*dt/6));
  for(let j=0;j<steps&&!dead;j++){p.x+=p.vx*dt/steps;p.y+=p.vy*dt/steps;
   if(p.x<BM||p.y<BM||p.x>AW-BM||p.y>AH-BM){dead=true;break}
   for(const o of OBS)if(p.x>o[0]&&p.x<o[0]+o[2]&&p.y>o[1]&&p.y<o[1]+o[3]){dead=true;s.ev.push({k:'spark',x:p.x|0,y:p.y|0});break}
   if(dead)break;const l=Math.hypot(p.vx,p.vy);for(const t of foes(s,p.o)){const e=s.p[t];
   if(e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<PR+p.r){if(hit(s,p.o,t,p.d,{st:p.st,kb:p.kb,hs:p.hs,ub:p.ub,ult:p.ult,kx:p.vx/l,ky:p.vy/l}))dead=true}if(dead)break}}
  if(dead)s.pr.splice(k,1)}}
function endRound(s,winner){s.rw=winner;if(winner>=0)s.w[winner]++;s.ph='rend';s.t=REND_TIME;s.ev.push({k:'ko',w:winner});
 if(s.w[0]>=WIN_ROUNDS||s.w[1]>=WIN_ROUNDS||s.r>=MAX_ROUNDS){s.ph='mend';s.win=s.w[0]>s.w[1]?0:s.w[1]>s.w[0]?1:-2;s.ev.push({k:'match',w:s.win})}}
function ffaStep(s,dt){if(s.ph!=='fight')return;s.tm-=dt;s.fz=0;
 s.p.forEach((o,i)=>{if(o.gone)return;if(o.hp>0)playerStep(s,i,dt);else if((o.resp-=dt)<=0){let best=FFA_SPAWN[0],far=-1;for(const q of FFA_SPAWN){const d=Math.min(1e9,...foes(s,i).map(j=>Math.hypot(s.p[j].x-q[0],s.p[j].y-q[1])));if(d>far){far=d;best=q}}Object.assign(o,mkPlayer(i%2,o.c),{x:best[0],y:best[1],inv:2})}});
 projStep(s,dt);
 if(s.tm<=0){s.tm=0;s.ph='mend';const top=Math.max(...s.p.map(o=>o.kills)),w=s.p.map((o,i)=>i).filter(i=>s.p[i].kills===top&&!s.p[i].gone);s.win=w.length===1?w[0]:-2;if(s.teams){const k=[0,1].map(t=>s.p.reduce((n,o)=>n+(o.team===t?o.kills:0),0));s.win=k[0]===k[1]?-2:k[0]>k[1]?0:1}s.ev.push({k:'match',w:s.win})}}
function step(s,dt){
 if(s.ffa&&s.ph!=='count')return ffaStep(s,dt);
 if(s.ph==='count'){s.t-=dt;if(s.t<=0){s.ph='fight';s.ev.push({k:'fight'})}}
 else if(s.ph==='fight'){
  if(s.fz>0){s.fz=Math.max(0,s.fz-dt);return}        /* hit-stop: everything (timer too) freezes, in the sim so clients stay in sync */
  s.tm-=dt;playerStep(s,0,dt);playerStep(s,1,dt);projStep(s,dt);
  const a=s.p[0].hp>0,b=s.p[1].hp>0;
  if(!a||!b)endRound(s,a?0:b?1:-1);
  else if(s.tm<=0){const r0=s.p[0].hp/s.p[0].mh,r1=s.p[1].hp/s.p[1].mh;endRound(s,Math.abs(r0-r1)<.001?-1:r0>r1?0:1)}}
 else if(s.ph==='rend'){s.t-=dt;if(s.t<=0){s.r++;resetRound(s);s.ph='count';s.t=COUNT_TIME;s.ev.push({k:'round',r:s.r})}}
 if(s.ph==='rend'||s.ph==='mend'){for(const o of s.p){o.kx*=.9;o.ky*=.9}}}
const rd=v=>Math.round(v*10)/10;
function snapshot(s,withEv){const o={ph:s.ph,t:rd(s.t),r:s.r,tm:rd(s.tm),w:s.w,win:s.win,rw:s.rw,fz:rd(s.fz),
 p:s.p.map(p=>({x:rd(p.x),y:rd(p.y),hp:Math.ceil(p.hp),mh:p.mh,c:p.c,f:Math.round(p.f*100)/100,cd:rd(p.cd),dcd:rd(p.dcd),scd:rd(p.scd),da:p.dash>0?1:0,sl:p.sl>0?1:0,st:p.st>0?1:0,inv:p.inv>0?1:0,sw:rd(p.sw),
  sp:Math.round(p.sp),gd:Math.round(p.gd),gb:p.gb>0?1:0,bk:p.blk?1:0,ch:p.ch,cn:p.ct>0?p.cn:0,aw:p.aw>0?1:0,ut:p.ut>0?rd(p.ut):0,cb:p.cb>0?1:0,...(s.ffa?{k:p.kills,d:p.deaths,gone:p.gone?1:0,tm:p.team,r:p.hp>0?0:Math.ceil(p.resp)}:{})})),
 pr:s.pr.map(p=>({i:p.i,x:rd(p.x),y:rd(p.y),a:Math.round(p.a*100)/100,k:p.k,o:p.o}))};
 if(withEv){o.ev=s.ev;s.ev=[]}return o}
const API={createFFA,add,remove,MAX_PL,AW,AH,PR,BM,OBS,SPAWN,CLS,SKCD,ATK,ROUND_TIME,ULT_WIND,COUNT_TIME,REND_TIME,create,setInput,setClass,start,step,snapshot,mkInput,hitsObs,lineClear};
if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.ArenaSim=API;
})(typeof window!=='undefined'?window:globalThis);
