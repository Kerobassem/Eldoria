/* ================= ENHANCE: combat feel, living world, visuals, enemy variety =================
   Loaded last (after all render scripts) so it wraps the final versions of
   hurt/hitE/killE/mk/update/weather/drawEnemy/drawWalker/npcUpdate. Runtime only: nothing here is saved. */
const ENH={slow:0,dgW:0,dgDone:0,pdb:0,flow:0,flowT:0,ks:0,kst:0,storm:null,stormWas:false,lowHp:0,flash:0,chat:0,lastFlow:0,perf:0,ft:.016,fps:60,slowT:0,fastT:0};
/* options (persisted in SET): master switch + per-feature toggles */
for(const k of["fx","fxg","fxw","fxc"])if(SET[k]===undefined)SET[k]=true;if(SET.fps===undefined)SET.fps=false;
const fxOn=k=>SET.fx!==false&&SET[k]!==false;
const ENH_AR={"PERFECT DODGE!":"مراوغة مثالية!","FLOW x":"التدفق x","RAMPAGE!":"هياج!","UNSTOPPABLE!":"لا يُوقَف!","A storm rolls in. Foes see less far, and so do you.":"عاصفة تقترب. الأعداء يرون أقل، وأنت أيضًا.","The storm passes.":"مرت العاصفة.",
 "Swift":"سريع","Armored":"مدرّع","Volatile":"متفجّر","Regenerating":"متجدّد","Champion":"بطل","Did you hear that?":"هل سمعت ذلك؟","Lovely day.":"يوم جميل.","Careful out there.":"احذر هناك.","Hungry...":"جائع...","Shh!":"ششش!","Look, the hero!":"انظر، البطل!","So dark...":"ما أشد الظلام..."};
if(typeof AR_UI!=="undefined")Object.assign(AR_UI,ENH_AR);

/* ---------- COMBAT FEEL ---------- */
/* Perfect dodge: get hit during the first moments of a dash and you slip it, slow time and gain a damage window. */
{const _dd=doDash;doDash=function(){const was=P&&P.dash>0;_dd();if(P&&P.dash>0&&!was){ENH.dgW=.32;ENH.dgDone=0}}}
{const _hurt=hurt;hurt=function(dmg){
 if(ENH.dgW>0&&!ENH.dgDone&&P&&!P.dead&&!TANK&&state==="play"&&dmg>0){ENH.dgDone=1;ENH.slow=fxOn("fxc")?.55:0;ENH.pdb=3;P.mp=Math.min(P.mm,P.mp+10);P.inv=Math.max(P.inv,.5);
  floater(P.x,P.y-34,"PERFECT DODGE!","#8affd8");ring(P.x,P.y,"#8affd8",60,.45);burst(P.x,P.y,"#8affd8",14,120,-20);sfx("critical");ENH.flash=.25;return}
 const hp0=P?P.hp:0;_hurt(dmg);if(P&&P.hp<hp0){ENH.flow=0;ENH.lastFlow=0}}}
/* Flow: chain hits without being hit for up to +20% damage. Perfect dodge adds +40% for 3s. */
{const _hit=hitE;hitE=function(e,m,o){if(!e||e.dy>0)return _hit(e,m,o);let mm=m;if(ENH.pdb>0)mm*=1.4;mm*=1+Math.min(.2,ENH.flow*.02);e.lh=tm;
 const r=_hit(e,mm,o);if(r>0&&(!o||o.fx!==false)){ENH.flow=Math.min(10,ENH.flow+1);ENH.flowT=2.5;if(ENH.flow>=5&&ENH.flow%5===0&&ENH.flow!==ENH.lastFlow){ENH.lastFlow=ENH.flow;floater(P.x,P.y-40,"FLOW x"+ENH.flow,"#ffd35a")}}return r}}
/* Kill streaks, champion rewards and volatile blasts */
{const _kill=killE;killE=function(e){_kill(e);if(!e||e.t==="boss")return;ENH.ks++;ENH.kst=5;if(fxOn("fxc"))hitStop=Math.max(hitStop,.035);
 if(ENH.ks===5||ENH.ks===10||ENH.ks===20){const big=ENH.ks>=10;say(big?"UNSTOPPABLE!":"RAMPAGE!");floater(P.x,P.y-52,big?"UNSTOPPABLE!":"RAMPAGE!","#ff9a4a");P.hp=Math.min(P.mh,P.hp+P.mh*.08);P.mp=Math.min(P.mm,P.mp+12);ring(P.x,P.y,"#ff9a4a",80,.5);sfx("potion")}
 if(e.af==="champion"){for(let i=0;i<6;i++){const a=Math.random()*6.283,sp=50+Math.random()*70;DR.push({k:"gold",v:Math.round(8+P.ri*5),x:e.x,y:e.y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,t:20,age:0})}
  DR.push({k:"hp",v:30,x:e.x+8,y:e.y,vx:30,vy:-40,t:20,age:0});DR.push({k:"mp",v:25,x:e.x-8,y:e.y,vx:-30,vy:-40,t:20,age:0});ring(e.x,e.y,"#ffd35a",70,.5)}
 if(e.af==="volatile"){const x=e.x,y=e.y,atk=e.atk;ring(x,y,"#ff6a3a",78,.7);later(.7,()=>{if(state!=="play")return;ring(x,y,"#ff8a3a",86,.35);burst(x,y,"#ff8a3a",18,160,-40);shake=Math.max(shake,.25);sfx("explode");if(P&&Math.hypot(P.x-x,P.y-y)<82&&clearShot(x,y,P.x,P.y))hurt(Math.round(atk*1.1))})}}}

/* ---------- ENEMY VARIETY: affixes + champions ---------- */
const AFX={swift:{n:"Swift",c:"#7dd3ff"},armored:{n:"Armored",c:"#c0c4d0"},volatile:{n:"Volatile",c:"#ff7a3a"},regen:{n:"Regenerating",c:"#7dff9a"},champion:{n:"Champion",c:"#ffd35a"}};
function rollAffix(e){if(e.t==="boss"||e.mn||e.af)return;const ri=P?P.ri|0:0;let r=Math.random();
 if(ri>=1&&r<.03+.004*ri){e.af="champion";e.mx=e.hp=Math.round(e.mx*2.6);e.atk*=1.3;e.spm=1.1;e.df+=2;return}
 if(r<.1+.02*ri){const k=["swift","armored","volatile","regen"];e.af=k[Math.random()*k.length|0];
  if(e.af==="swift")e.spm=1.35;else if(e.af==="armored"){e.df+=4+ri;e.mx=e.hp=Math.round(e.mx*1.35)}}}
{const _mk=mk;mk=function(t,p,el){const e=_mk(t,p,el);rollAffix(e);return e}}
{const _de=drawEnemy;drawEnemy=function(e){_de(e);if(!e.af||e.dy>0)return;const a=AFX[e.af],x=e.x-cam.x,y=e.y-cam.y;
 ctx.save();ctx.globalAlpha=.55+.25*Math.sin(tm*5+e.ph);ctx.strokeStyle=a.c;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+e.r*.7,e.r+6,e.r*.55+3,0,0,6.28);ctx.stroke();ctx.restore();ctx.lineWidth=1;
 if(Math.hypot(P.x-e.x,P.y-e.y)<260||e.af==="champion")tx(a.n,x,y-e.r-22,a.c,10,"center",1)}}

/* ---------- LIVING WORLD: storms + village chatter ---------- */
const STORMK={0:"rain",1:"snow",3:"sand",4:"rain",5:"ash",6:"rain"};
function stormState(){if(!P||INT)return null;const k=STORMK[P.ri];if(!k)return null;const cyc=420,dur=50,off=hash(P.ri*29+3,57)*cyc,d=(dayT+off)%cyc;if(d>=dur)return null;return{k,i:Math.min(1,d/6,(dur-d)/6)}}
function stormDraw(s){const i=s.i;ctx.save();
 if(s.k==="rain"){ctx.fillStyle="rgba(8,16,34,"+.2*i+")";ctx.fillRect(0,0,VW,VH);ctx.strokeStyle="rgba(180,210,255,.5)";ctx.lineWidth=1;ctx.beginPath();const n=Math.ceil(120*Math.max(.2,QLT)*i);
  for(let j=0;j<n;j++){const x=mod(hash(j,41)*VW-tm*90,VW),y=mod(hash(j,43)*VH+tm*(700+hash(j,44)*300),VH);ctx.moveTo(x,y);ctx.lineTo(x-4,y+14)}ctx.stroke();
  const t=(tm*.31)%6;if(t<.14){ctx.fillStyle="rgba(235,240,255,"+.35*(1-t/.14)*i+")";ctx.fillRect(0,0,VW,VH);if(t<.02&&!ENH.bolt){ENH.bolt=1;shake=Math.max(shake,.12)}}else ENH.bolt=0}
 else if(s.k==="snow"){ctx.fillStyle="rgba(225,235,250,"+.22*i+")";ctx.fillRect(0,0,VW,VH);ctx.fillStyle="rgba(255,255,255,.85)";const n=Math.ceil(110*Math.max(.2,QLT)*i);
  for(let j=0;j<n;j++){const x=mod(hash(j,51)*VW-tm*(220+hash(j,52)*120),VW),y=mod(hash(j,53)*VH+tm*(120+hash(j,54)*80),VH);ctx.fillRect(x,y,2+(j%3===0),2)}}
 else if(s.k==="sand"){ctx.fillStyle="rgba(205,160,90,"+.28*i+")";ctx.fillRect(0,0,VW,VH);ctx.strokeStyle="rgba(235,200,130,.55)";ctx.beginPath();const n=Math.ceil(70*Math.max(.2,QLT)*i);
  for(let j=0;j<n;j++){const x=mod(hash(j,61)*VW-tm*(500+hash(j,62)*200),VW),y=hash(j,63)*VH+Math.sin(tm*3+j)*6;ctx.moveTo(x,y);ctx.lineTo(x+26,y-2)}ctx.stroke()}
 else{ctx.fillStyle="rgba(60,20,10,"+.22*i+")";ctx.fillRect(0,0,VW,VH);const n=Math.ceil(80*Math.max(.2,QLT)*i);
  for(let j=0;j<n;j++){const x=mod(hash(j,71)*VW+Math.sin(tm+j)*30,VW),y=mod(hash(j,73)*VH-tm*(40+hash(j,74)*60),VH);ctx.fillStyle=j%4===0?"rgba(255,140,60,.8)":"rgba(40,30,30,.7)";ctx.fillRect(x,y,2,2)}}
 ctx.restore();ctx.lineWidth=1}
/* low-health pulse vignette + perfect-dodge flash, then storm layer */
{const _w=weather;weather=function(){_w();
 if(P&&state==="play"&&SET.fx!==false){const low=P.hp/P.mh;if(low<.3&&!P.dead){const a=(.3-low)/.3*(.25+.12*Math.sin(tm*6)),g=ctx.createRadialGradient(VW/2,VH/2,VH*.35,VW/2,VH/2,VW*.62);g.addColorStop(0,"rgba(120,0,0,0)");g.addColorStop(1,"rgba(150,10,10,"+a+")");ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH)}
  if(ENH.flash>0){ctx.fillStyle="rgba(138,255,216,"+ENH.flash*.5+")";ctx.fillRect(0,0,VW,VH)}}
 if(!lowQuality()&&ENH.storm&&fxOn("fxw")&&ENH.perf<2)stormDraw(ENH.storm)}}
/* villager chatter bubbles */
const CHAT=["Did you hear that?","Lovely day.","Careful out there.","Hungry...","Shh!"];
{const _dw=drawWalker;drawWalker=function(w){_dw(w);if(!(w.bub>0))return;const x=w.x-cam.x,y=w.y-cam.y+10-62,s=uiText(w.bt),wd=Math.max(34,s.length*5.6+14);
 ctx.fillStyle="rgba(250,244,225,.92)";rr(x-wd/2,y-12,wd,17,6);ctx.fill();ctx.beginPath();ctx.moveTo(x-3,y+5);ctx.lineTo(x+3,y+5);ctx.lineTo(x,y+10);ctx.fill();tx(w.bt,x,y+1,"#2a2218",10,"center")}}
{const _nu=npcUpdate;npcUpdate=function(dt){_nu(dt);ENH.chat-=dt;
 for(const w of WN)if(w.bub>0)w.bub-=dt;
 if(ENH.chat>0)return;ENH.chat=.6;
 for(const w of WN){if(w.bub>0||w.st!=="idle"&&w.st!=="wander"||Math.hypot(P.x-w.x,P.y-w.y)>320)continue;
  const near=Math.hypot(P.x-w.x,P.y-w.y)<120;
  if(near&&!w.hail&&Math.random()<.5){w.hail=1;w.bub=3;w.bt="Look, the hero!";continue}if(!near)w.hail=0;
  if(Math.random()>.1)continue;
  for(const q of WN){if(q===w||q.bub>0||q.st==="flee"||Math.hypot(q.x-w.x,q.y-w.y)>60)continue;
   w.bub=3.2;q.bub=3.2;w.bt=nightF>.6?"So dark...":CHAT[Math.random()*CHAT.length|0];q.bt=CHAT[Math.random()*CHAT.length|0];w.fx=q.x>w.x?1:-1;q.fx=w.x>q.x?1:-1;break}}}}

/* ---------- per-frame timers, slow-mo, storm start/stop, regeneration ---------- */
{const _u=update;update=function(dt){
 const rdt=dt;ENH.ft+=(rdt-ENH.ft)*.05;ENH.fps=1/Math.max(.001,ENH.ft);
 if(!lowQuality()&&state==="play"){if(ENH.ft>.030){ENH.slowT+=rdt;ENH.fastT=0;if(ENH.slowT>3&&ENH.perf<2){ENH.perf++;ENH.slowT=0}}else if(ENH.ft<.020){ENH.fastT+=rdt;ENH.slowT=0;if(ENH.fastT>8&&ENH.perf>0){ENH.perf--;ENH.fastT=0}}else{ENH.slowT=0;ENH.fastT=0}}
 if(ENH.slow>0){ENH.slow-=dt;dt*=.4}
 if(ENH.flash>0)ENH.flash-=dt;
 if(P&&state==="play"){if(ENH.dgW>0)ENH.dgW-=dt;if(ENH.pdb>0)ENH.pdb-=dt;if(ENH.flowT>0){ENH.flowT-=dt;if(ENH.flowT<=0){ENH.flow=0;ENH.lastFlow=0}}
  if(ENH.kst>0){ENH.kst-=dt;if(ENH.kst<=0)ENH.ks=0}
  const s=stormState();ENH.storm=s;if(s&&!ENH.stormWas)say("A storm rolls in. Foes see less far, and so do you.");else if(!s&&ENH.stormWas)say("The storm passes.");ENH.stormWas=!!s;
  for(const e of E)if(e.af==="regen"&&e.hp>0&&!(e.dy>0)&&e.hp<e.mx&&tm-(e.lh||-9)>3)e.hp=Math.min(e.mx,e.hp+e.mx*.03*dt)}
 else if(!P||state==="menu"){ENH.storm=null;ENH.stormWas=false}
 return _u(dt)}}

/* ---------- CLASS SKILL MASTERY (ranks 2 and 3 gain extra effects) ----------
   Wraps the existing skill handlers; skill ids, slots, saves and the skill menu stay as they were. */
const MAST={
 /* Warrior */
 heavy(rk){if(rk<3)return;const x=P.x+P.fx*40,y=P.y+P.fy*40;later(.25,()=>{if(state!=="play")return;ring(x,y,"#ffb347",110,.4);shake=Math.max(shake,.2);for(const e of E){if(e.dy>0)continue;const dx=e.x-x,dy=e.y-y,d=Math.hypot(dx,dy);if(d<110+e.r)hitE(e,.9*sm(rk),{fx:false,crit:false,kb:e.t==="boss"?0:30,nx:dx/(d||1),ny:dy/(d||1)})}})},
 whirl(rk){if(rk<2)return;let n=0;for(const e of E)if(!(e.dy>0)&&Math.hypot(e.x-P.x,e.y-P.y)<e.r+88)n++;if(n){const h=Math.min(5,n)*P.mh*.015*(rk-1);P.hp=Math.min(P.mh,P.hp+h);floater(P.x,P.y-30,"+"+(h|0),"#7dff9a")}},
 shield(rk){if(rk<2)return;const h=P.mh*.06*(rk-1);P.hp=Math.min(P.mh,P.hp+h);floater(P.x,P.y-30,"+"+(h|0),"#7dff9a");if(rk>=3)P.inv=Math.max(P.inv,.5)},
 berserk(rk){if(rk<2)return;P.bers=8+(rk-1)*1.5;if(rk>=3){ring(P.x,P.y,"#ff4a3a",110,.4);for(const e of E){if(e.dy>0||e.t==="boss")continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<110+e.r)knock(e,dx/(d||1),dy/(d||1),36,ET[e.t]&&ET[e.t].fly)}}},
 /* Mage */
 fireball(rk){const b=PR[PR.length-1];if(!b||b.k!=="fball")return;if(rk>=2)b.ex+=14*(rk-1);if(rk>=3)b.pi=2},
 icestorm(rk){const z=ZN[ZN.length-1];if(!z||z.k!=="ice")return;if(rk>=2)z.t+=1.5*(rk-1);if(rk>=3)z.r+=18},
 bolt(rk){if(rk<2||!(P.scd.bolt>0))return;P.mp=Math.min(P.mm,P.mp+3*(rk-1));if(rk>=3)P.scd.bolt*=.8},
 arcane(rk){if(rk<2)return;P.mp=Math.min(P.mm,P.mp+7*(rk-1));if(rk>=3){const x=P.x,y=P.y;later(.5,()=>{if(state!=="play")return;sfx("explode");explode(x,y,170,1.5*sm(rk),"#d8b0ff")})}},
 /* Ranger */
 multi(rk){if(rk<2)return;const W=curW(),n=(rk-1)*2,a0=Math.atan2(P.fy,P.fx);for(let i=0;i<n;i++){const a=a0+(i%2?1:-1)*(.3+Math.floor(i/2)*.16);PR.push({x:P.x,y:P.y-8,vx:Math.cos(a)*380,vy:Math.sin(a)*380,l:.8,k:"arrow",c:W.c||"#8fd08a",cr:false,pi:rk>=3?2:1,hit:[],m:.6*sm(rk)})}},
 poison(rk){const b=PR[PR.length-1];if(!b||b.k!=="parrow")return;if(rk>=2)b.pz+=2*(rk-1);if(rk>=3)b.pi=2},
 explo(rk){const b=PR[PR.length-1];if(!b||b.k!=="earrow")return;if(rk>=2)b.ex+=12*(rk-1)},
 rapid(rk){if(rk<2)return;P.mp=Math.min(P.mm,P.mp+8*(rk-1));if(rk>=3)P.hp=Math.min(P.mh,P.hp+P.mh*.1)}};
for(const k in MAST){const o=SKF[k];if(typeof o==="function")SKF[k]=function(rk){o(rk);MAST[k](rk)}}
const MAST_TXT={heavy:" Rank 3: a second shockwave follows.",whirl:" Rank 2+: heals you for each foe hit.",shield:" Rank 2+: heals on cast. Rank 3: brief invulnerability.",berserk:" Rank 2+: lasts longer. Rank 3: knocks nearby foes back.",
 fireball:" Rank 2+: bigger blast. Rank 3: pierces one foe.",icestorm:" Rank 2+: lasts longer. Rank 3: wider storm.",bolt:" Rank 2+: refunds mana. Rank 3: shorter recharge.",arcane:" Rank 2+: refunds mana. Rank 3: a second blast follows.",
 multi:" Rank 2+: extra side arrows. Rank 3: arrows pierce.",poison:" Rank 2+: stronger venom. Rank 3: pierces one foe.",explo:" Rank 2+: bigger explosion.",rapid:" Rank 2+: refunds mana. Rank 3: heals you."};
for(const c in SK)for(const s of SK[c])if(MAST_TXT[s.id]&&!s.d.includes("Rank "))s.d+=MAST_TXT[s.id];

/* ---------- GRAPHICS PASS: colour grading, light shafts, ambient particles, spell glow ----------
   Pure overlays, drawn in the same space as weather()/drawLight(); skipped on low quality; guarded so a draw error can never break rendering. */
function gfxGrade(R){const dp=dayT%300;
 const bump=(c,w)=>{const d=Math.min(Math.abs(dp-c),300-Math.abs(dp-c));return d>=w?0:.5+.5*Math.cos(d/w*Math.PI)};
 const warm=Math.max(bump(150,28),bump(0,16));
 if(warm>.01){ctx.fillStyle="rgba(255,128,52,"+(.16*warm).toFixed(3)+")";ctx.fillRect(0,0,VW,VH);
  const g=ctx.createLinearGradient(0,0,0,VH);g.addColorStop(0,"rgba(255,90,120,"+(.1*warm).toFixed(3)+")");g.addColorStop(.6,"rgba(255,90,120,0)");ctx.fillStyle=g;ctx.fillRect(0,0,VW,VH)}
 if(nightF>.3){ctx.fillStyle="rgba(40,70,140,"+(.09*nightF).toFixed(3)+")";ctx.fillRect(0,0,VW,VH)}}
function gfxRays(){if(nightF>.25)return;const a=.07*(1-nightF*3);ctx.save();ctx.globalCompositeOperation="lighter";
 for(let i=0;i<4;i++){const x=mod(hash(i,81)*VW*1.4+tm*6*(i%2?1:-1),VW*1.4)-VW*.2,w=50+hash(i,82)*60,al=a*(.55+.45*Math.sin(tm*.35+i*1.7));
  const g=ctx.createLinearGradient(x,0,x+VH*.5,VH);g.addColorStop(0,"rgba(255,236,170,"+al.toFixed(3)+")");g.addColorStop(1,"rgba(255,236,170,0)");
  ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+w,0);ctx.lineTo(x+w+VH*.5,VH);ctx.lineTo(x+VH*.5,VH);ctx.closePath();ctx.fill()}ctx.restore()}
function gfxAmbient(){const ri=P.ri|0,n=Math.ceil(26*Math.max(.25,QLT));ctx.save();
 if((ri===0||ri===2)&&nightF<.5){for(let i=0;i<n*.6;i++){const x=mod(hash(i,91)*VW+tm*(26+hash(i,92)*20)+Math.sin(tm*1.3+i)*24,VW),y=mod(hash(i,93)*VH+tm*(22+hash(i,94)*18),VH),a=tm*1.6+i;
   ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.fillStyle=i%3?"rgba(110,170,70,.8)":"rgba(210,140,50,.8)";ctx.fillRect(-3,-1.5,6,3);ctx.restore()}}
 else if(ri===5){ctx.globalCompositeOperation="lighter";for(let i=0;i<n*1.4;i++){const x=mod(hash(i,95)*VW+Math.sin(tm*.9+i)*20,VW),y=VH-mod(hash(i,96)*VH+tm*(30+hash(i,97)*50),VH),a=.35+.35*Math.sin(tm*4+i);ctx.fillStyle="rgba(255,"+(110+(i%4)*30)+",50,"+a.toFixed(2)+")";ctx.fillRect(x,y,2,2)}}
 else if(nightF>.35&&ri!==1){ctx.globalCompositeOperation="lighter";for(let i=0;i<n*.7;i++){const x=mod(hash(i,98)*VW+Math.sin(tm*.5+i*2)*40,VW),y=mod(hash(i,99)*VH+Math.cos(tm*.4+i)*30,VH),a=(.25+.35*Math.sin(tm*1.8+i))*Math.min(1,nightF);
   const g=ctx.createRadialGradient(x,y,0,x,y,9);g.addColorStop(0,"rgba(150,255,230,"+a.toFixed(2)+")");g.addColorStop(1,"rgba(150,255,230,0)");ctx.fillStyle=g;ctx.fillRect(x-9,y-9,18,18)}}
 ctx.restore()}
{const _w2=weather;weather=function(){_w2();if(!P||state!=="play"||lowQuality()||!fxOn("fxg")||ENH.perf>=2)return;try{const R=TL();if(!INT){if(R.dyn)gfxGrade(R);if(R.dyn&&ENH.perf<1)gfxRays();if(ENH.perf<1)gfxAmbient()}}catch(e){}}}
/* additive glow around spells, bolts and elite auras, drawn after darkness so it pops at night */
{const _dl=drawLight;drawLight=function(){_dl();if(!P||state!=="play")return;if(SET.fps){try{tx(Math.round(ENH.fps)+" FPS"+(ENH.perf?"  eco "+ENH.perf:""),10,18,"#9fe0ff",11,"left")}catch(e){}}if(lowQuality()||!fxOn("fxg")||ENH.perf>=2)return;try{ctx.save();ctx.globalCompositeOperation="lighter";let n=0;
 const glow=(x,y,r,c,a)=>{if(n++>(ENH.perf?16:48))return;const sx=x-cam.x,sy=y-cam.y;if(sx<-r||sy<-r||sx>VW+r||sy>VH+r)return;const g=ctx.createRadialGradient(sx,sy,0,sx,sy,r);g.addColorStop(0,c.replace("A",a));g.addColorStop(1,c.replace("A",0));ctx.fillStyle=g;ctx.fillRect(sx-r,sy-r,r*2,r*2)};
 for(const b of PR){const col=b.c||"#fff";const rgb=col[0]==="#"&&col.length===7?[parseInt(col.slice(1,3),16),parseInt(col.slice(3,5),16),parseInt(col.slice(5,7),16)]:[255,220,150];glow(b.x,b.y,b.k==="fball"||b.k==="earrow"?46:30,"rgba("+rgb.join(",")+",A)",.55)}
 for(const z of ZN)if(z.k==="ice")glow(z.x,z.y,z.r*.9,"rgba(150,215,255,A)",.16);
 if(ENH.pdb>0)glow(P.x,P.y,52,"rgba(138,255,216,A)",.35);
 if(P.bers>0)glow(P.x,P.y,56,"rgba(255,70,50,A)",.3+.1*Math.sin(tm*10));
 if(P.shield>0)glow(P.x,P.y,50,"rgba(110,170,255,A)",.3);
 for(const e of E)if(e.af&&!(e.dy>0)&&AFX[e.af])glow(e.x,e.y,e.r+22,"rgba("+({swift:"125,211,255",armored:"192,196,208",volatile:"255,122,58",regen:"125,255,154",champion:"255,211,90"})[e.af]+",A)",.22+.08*Math.sin(tm*5+e.ph));
 ctx.restore()}catch(e){try{ctx.restore()}catch(_){}}}}

/* ---------- OPTIONS UI: extra rows in Settings, F3 FPS toggle ---------- */
Object.assign(AR_UI,{"Enhanced effects":"المؤثرات المحسّنة","Lighting, glow and ambience":"الإضاءة والتوهج والأجواء","Storms and weather":"العواصف والطقس","Combat feedback (slow-mo, hit-stop)":"ردود فعل القتال (إبطاء، توقف)","Show FPS (F3)":"عرض الإطارات (F3)","Visual and feel options":"خيارات المظهر والإحساس"});
{const _ts=tSet;tSet=function(){let h=_ts();try{const row=(l,k)=>'<div class="stat-row" style="align-items:center"><span>'+l+'</span>'+bt("tog",k,SET[k]?"ON":"OFF")+'</div>';
 const block='<div class="stat-row" style="align-items:center"><b style="color:#e0c57e">Visual and feel options</b></div>'+row("Enhanced effects","fx")+row("Lighting, glow and ambience","fxg")+row("Storms and weather","fxw")+row("Combat feedback (slow-mo, hit-stop)","fxc")+row("Show FPS (F3)","fps");
 const mark='<div class="stat-row" style="align-items:center"><span>Fullscreen</span>';if(h.includes(mark))h=h.replace(mark,block+mark)}catch(e){}return h}}
addEventListener("keydown",e=>{if(e.key==="F3"&&P&&state==="play"){e.preventDefault();SET.fps=!SET.fps;saveSet()}});
