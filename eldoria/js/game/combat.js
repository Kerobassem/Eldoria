/* ================= COMBAT ================= */
function dotHit(e,d,c){if(e.dy)return;e.hp-=d;floater(e.x,e.y-12,""+(d|0),c);if(e.hp<=0)e.t==="boss"?bossDie(e):killE(e)}
function hurt(dmg){if(P.inv>0||P.dead||(BI&&BI.t>0)||state==="cin")return;let d=dmg*DF().hurt*(60/(60+totDef()));if(classWeapon()&&P.c==='warrior')d*=1-.08*discipline('guard');if(P.shield>0)d*=.3;if(P.bers>0)d*=1.25;d=Math.max(1,d|0);if(TANK){P.cho.tankHull=Math.max(0,(P.cho.tankHull||0)-d);P.inv=.35;shake=.2;if(P.cho.tankHull<=0){TANK=false;say("The tank is wrecked! You escape on foot.");save()}return}P.hp-=d;P.inv=.7;P.hf=.25;P.st.ns=0;P.st.tank=(P.st.tank|0)+d;shake=.25;sfx("hurt");haptic(P.hp<=0?90:24);gpRumble(P.hp<=0?340:70,P.hp<=0?1:.5);floater(P.x,P.y-24,"-"+d,"#ff6b5a");burst(P.x,P.y,"#c33",10);if(P.hp<=0){P.hp=0;P.dead=true;P.dt=0;P.st.dth=(P.st.dth|0)+1;state="over"}}
function hitE(e,m,o={}){if(e.dy>0||e.intro>0||e.tr>0)return 0;const W=o.weapon||curW(),ab=wAb(W),fx=W.fx,weak=e.t==="boss"&&e.wk>0,crit=o.crit!==undefined?o.crit:Math.random()<(critCh()+(weak?.25:0));
let base=(o.power===undefined?totAtk():o.power)*(P.bers>0?1.4:1)*m*(weak?2:1);if(classWeapon(W))base*=1+(P.c==='warrior'?.08*discipline('edge'):.10*discipline('power'));if(e.t==="boss"&&fx.boss)base*=1+fx.boss*ab;
const elW=e.t!=="boss"&&o.fx!==false&&ET[e.t]&&ET[e.t].wkn&&(ET[e.t].wkn==="fire"&&fx.burn||ET[e.t].wkn==="ice"&&fx.slow||ET[e.t].wkn==="storm"&&fx.chain||ET[e.t].wkn==="shadow"&&fx.ls);if(elW)base*=1.5;
const dmg=Math.max(1,Math.round((base-e.df)*(crit?critMul():1)));e.hp-=dmg;e.al=4;bloodHit(e,false);e.fl=.12;P.st.dmg=(P.st.dmg|0)+dmg;if(crit)P.st.crit=(P.st.crit|0)+1;if(crit){hitStop=Math.max(hitStop,.03);haptic(8)}
if(e.t!=="boss"&&o.kb!==0){const k=(o.kb||10),fl=ET[e.t]&&ET[e.t].fly,kx=e.x+(o.nx||0)*k,ky=e.y+(o.ny||0)*k;knock(e,o.nx||0,o.ny||0,k,fl)}
floater(e.x,e.y-e.r-8,(crit?"CRIT ":"")+dmg,crit?"#ffb84a":"#fff");sfx(crit?"critical":"hit");impactFx(e.x,e.y-5,W.c,crit);burst(e.x,e.y,crit?"#ffb84a":"#fff",crit?10:6,80);
if(crit)ring(e.x,e.y,"#ffb84a",42,.3);
if(weak){hitStop=Math.max(hitStop,.04);floater(e.x,e.y-e.r-22,"WEAK POINT!","#ffd35a");burst(e.x,e.y-8,"#ffd35a",8,70,-40)}
if(elW){floater(e.x,e.y-e.r-22,"WEAK!",ELC[ET[e.t].wkn]);burst(e.x,e.y-8,ELC[ET[e.t].wkn],8,70,-40);if(!P.bwk[e.t]){P.bwk[e.t]=1;say("Weakness discovered: "+ET[e.t].n+" hates "+ELN[ET[e.t].wkn]+"!");save()}}
if(weak){const bk=e.sec?"boss_night":"boss_"+e.bi;if(!P.bwk[bk])P.bwk[bk]=1}
if(FX.length<500*QLT)FX.push({k:"slash",x:e.x,y:e.y-4,vx:0,vy:0,g:0,a:Math.random()*6.283,c:W.c||"#ffffff",l:.14,t0:.14,s:1});
if(o.fx!==false){if(classWeapon(W)){if(discipline('ember')){e.bn=3;e.bd=3+totAtk()*.1}if(P.c==='mage'&&discipline('frost')||P.c==='warrior'&&discipline('frost'))e.sl=2.2;if(P.c==='mage'&&discipline('chain')&&!o.nochain){let left=discipline('chain');for(const q of E)if(q!==e&&!q.dy&&left>0&&Math.hypot(q.x-e.x,q.y-e.y)<130&&clearShot(e.x,e.y,q.x,q.y)){left--;hitE(q,.35,{fx:false,nochain:1,crit:false,kb:0});BL.push({x1:e.x,y1:e.y,x2:q.x,y2:q.y,t:.2})}}}if(fx.burn){e.bn=3;e.bd=(3+totAtk()*.1)*ab}if(fx.slow){e.sl=2.2*Math.min(2,ab)}
if(W.fx.ls||fx.ls){const h=Math.max(1,dmg*(fx.ls||0)*ab|0);P.hp=Math.min(P.mh,P.hp+h)}
if(fx.aoe&&!o.noaoe){for(const q of E)if(q!==e&&!q.dy&&Math.hypot(q.x-e.x,q.y-e.y)<62&&clearShot(e.x,e.y,q.x,q.y))hitE(q,.35*ab,{fx:false,crit:false,kb:6,noaoe:1,nx:0,ny:0});ring(e.x,e.y,W.c,60,.35);smokeP(e.x,e.y,3,"#e8e0d0")}
if(fx.chain&&!o.nochain){let n=fx.chain;for(const q of E){if(n<=0)break;if(q!==e&&!q.dy&&Math.hypot(q.x-e.x,q.y-e.y)<130&&clearShot(e.x,e.y,q.x,q.y)){hitE(q,.5*ab,{fx:false,crit:false,kb:0,nochain:1});BL.push({x1:e.x,y1:e.y,x2:q.x,y2:q.y,t:.2});n--}}}}
if(e.hp<=0){if(e.t==="boss")bossDie(e);else killE(e)}return dmg}
function atkCd(){const W=curW();return CL[P.c].cd*wSp(W)*(classWeapon(W)&&P.c!=='ranger'?1-.06*discipline('tempo'):1)*(P.rapid>0?.5:1)*(P.bers>0?.85:1)}
const PK={staff:"orb",staffF:"fire",staffI:"ice",staffL:"bolt",wand:"dark",staffA:"arc",staffH:"heart",bow:"arrow",bowF:"farrow",bowI:"iarrow",xbow:"xbolt",bowD:"darrow",bowC:"carrow"};
function projKind(W){const k=PK[W.anim];if(k)return k;return P.c==="mage"?"orb":"arrow"}
function gunState(id){if(!P.guns)P.guns={};const d=GUNS[id];return P.guns[id]||(P.guns[id]={ammo:d.mag,reload:0})}
function gunTick(dt){if(!P.guns)return;for(const id in GUNS){const s=P.guns[id];if(s&&s.reload>0){s.reload=Math.max(0,s.reload-dt);if(!s.reload)s.ammo=GUNS[id].mag}}}
function fireGun(W){if(P.mode!=="insane")return;const d=GUNS[W.id],s=gunState(W.id);if(s.reload>0)return;if(s.ammo<=0){s.reload=d.reload;return}const a=Math.atan2(P.fy,P.fx)+(W.id==='gun_ak'?(Math.random()-.5)*.055:0);s.ammo--;P.cd=d.cd*Math.max(.7,1-.06*WU(W.id).s);P.sw=.16;P.gunFlash=.075;sfx(W.id==='gun_bz'?'heavy':W.id==='gun_sg'?'shotgun':'gunshot');haptic(W.id==='gun_bz'?28:8);
const b={x:P.x+Math.cos(a)*20,y:P.y-8+Math.sin(a)*20,vx:Math.cos(a)*d.sp,vy:Math.sin(a)*d.sp,l:W.id==='gun_bz'?1.5:.7,k:W.id==='gun_bz'?'rocket':'bullet',c:W.c,cr:Math.random()<critCh(),pi:1,hit:[],m:d.m,weapon:W,power:totAtk()};if(b.k==='rocket'){b.ex=82;b.em=d.m}if(W.id==='gun_sg'){for(let i=-2;i<=2;i++){const ang=a+i*.12;PR.push({...b,vx:Math.cos(ang)*d.sp,vy:Math.sin(ang)*d.sp,l:.4,hit:[]})}}else PR.push(b);burst(b.x,b.y,'#ffe9a0',W.id==='gun_bz'?8:3,65,-20);if(!s.ammo){s.reload=d.reload;sfx("reload")}}
function attack(){if(TANK&&state==="play"&&!P.dead){tankFire();return}if(P.cd>0||state!=="play"||P.dead)return;tutAdv("attack");aimNow();const W=curW(),cls=CL[P.c],ab=wAb(W),fx=W.fx,an=W.anim||"fist";const melee=W.cls==="warrior"||(W.cls==="any"&&!cls.rng)||!W.id&&!cls.rng;
if(GUNS[W.id]){fireGun(W);return}
if(!melee&&P.c==="mage"&&P.mp<5-discipline('thrift'))return;
const lunge=d=>{if(freeP(P.x+P.fx*d,P.y,9))P.x+=P.fx*d;if(freeP(P.x,P.y+P.fy*d,9))P.y+=P.fy*d};
P.sflip=!P.sflip;P.sw=.2;ac();
if(melee){/* chained slashes: quick 1-2, heavy finisher on 3 */
const chain=P.cct>0?(P.cc+1)%3:0;P.cc=chain;P.cct=1;
const cm=[1,1.15,1.8][chain],fin=chain===2,great=an==="great";
P.cd=atkCd()*(great?1.25:1)*(fin?1.35:1);
sfx(fin?"heavy":W.snd||"sword");
const rg=58+(classWeapon(W)&&P.c==='warrior'?7*discipline('reach'):0)+W.r*4+(fx.cleave?14:0)+(great?10:0)+(fin?18:chain?6:0)-(fx.dbl?6:0);
let th=fx.cleave?-.7:-.1;if(great)th=-.5;if(fin)th=-.95;
const kb=great?20:fin?30:10;
const doHit=m=>{for(const e of E){if(e.dy>0)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<e.r+rg&&(dx*P.fx+dy*P.fy)/(d||1)>th&&clearShot(P.x,P.y,e.x,e.y))hitE(e,m,{nx:dx/(d||1),ny:dy/(d||1),kb})}};
lunge(fin?18:great?12:8);
doHit((fx.dbl?.65:1)*cm*(great?1.15:1));
if(fx.dbl)later(.09,()=>{if(state==="play"){sfx("dual");doHit(.65*cm)}});
if(fin){hitStop=Math.max(hitStop,.08);smokeP(P.x+P.fx*26,P.y+P.fy*26,2);shake=Math.max(shake,.22);ring(P.x+P.fx*34,P.y+P.fy*34,W.c||"#ffd35a",85,.4);burst(P.x+P.fx*30,P.y+P.fy*30,W.c||"#ffd35a",14,120);haptic(20)}
if(fx.aoe)ring(P.x+P.fx*30,P.y+P.fy*30,W.c,70,.3)}
else{/* ranged movesets: each weapon family shoots differently */
const rangedChain=P.cct>0?(P.cc+1)%3:0;P.cc=rangedChain;P.cct=1.3;P.cd=atkCd()*(rangedChain===2?1.22:1)*(an==="xbow"?1.3:an==="bowC"?1.2:an==="staffA"?1.25:1);
if(P.c==="mage")P.mp-=5-discipline('thrift');sfx(W.snd||"shoot");const k=projKind(W),base=Math.atan2(P.fy,P.fx);
const shot=(ang,m,pi,sp)=>{m*=rangedChain===1?1.12:rangedChain===2?1.45:1;if(rangedChain===2)pi++;sp*=rangedChain===1?1.12:1;const ranger=P.c==='ranger'&&classWeapon(W),triple=ranger&&discipline('triple')||rangedChain===2;for(const off of triple?[-.15,0,.15]:[0]){const speed=sp*(ranger?1+.15*discipline('flight'):1),fire=ranger&&discipline('ember');PR.push({x:P.x,y:P.y-8,vx:Math.cos(ang+off)*speed,vy:Math.sin(ang+off)*speed,l:.9,k:fire?'farrow':k,c:fire?'#ff974b':W.c,cr:Math.random()<critCh(),pi:pi+(ranger?discipline('pierce'):0),hit:[],m:m*(triple?.55:1),pz:ranger&&discipline('venom')?5:0,burn:fire})}};
if(an==="bowD"){shot(base-.13,.85,1,380);shot(base+.13,.85,1,380)}
else if(an==="bowC"){shot(base,1.35,3,420);lunge(-8)}
else if(an==="xbow"){shot(base,1.1,2,500);lunge(-6)}
else if(an==="staffA"){shot(base,1.5,1,270)}
else if(an==="wand"){shot(base,.85,1,420)}
else{const sp=k==="bolt"?520:k==="arrow"||k.endsWith("arrow")?380:320;shot(base,1,fx.pierce?3:1,sp)}}}
function usePot(){if(E.some(e=>e.t==="boss"&&e.rm==="challenge"&&!e.dy)){sfx("error");return say("The obelisk seals your potions for this challenge!")}if(P.pots>0&&P.hp<P.mh&&state==="play"){P.pots--;P.st.pots=(P.st.pots|0)+1;tutAdv("potion");P.hp=Math.min(P.mh,P.hp+60+P.cl*2);P.mp=Math.min(P.mm,P.mp+30);sfx("potion");floater(P.x,P.y-24,"+"+(60+P.cl*2),"#7dff9a");burst(P.x,P.y,"#7dff9a",14)}}
function clearShot(x,y,tx,ty){const n=Math.max(2,Math.ceil(Math.hypot(tx-x,ty-y)/4));for(let i=0;i<=n;i++){const xx=(x+(tx-x)*i/n)/T|0,yy=(y+(ty-y)*i/n)/T|0;if(xx<0||yy<0||xx>=MW||yy>=MH)return false;const t=map[yy][xx];if(t===1||t===6)return false}return true}
function explode(x,y,r,m,col,o={}){sfx("explode");shake=Math.max(shake,.25);ring(x,y,col,r,.45);burst(x,y,col,26,160);for(const e of E)if(!e.dy&&Math.hypot(e.x-x,e.y-y)<r+e.r&&clearShot(x,y,e.x,e.y)){const d=Math.hypot(e.x-x,e.y-y)||1;hitE(e,m,{weapon:o.weapon,power:o.power,fx:false,crit:false,kb:e.t==="boss"?0:26,nx:(e.x-x)/d,ny:(e.y-y)/d});if(o.burn){e.bn=3;e.bd=3+totAtk()*.1}}}
/* ---- class skills ---- */
const sm=rk=>1+.3*(rk-1);
const SKF={
heavy(rk){P.sw=.35;sfx("heavy");shake=.3;for(const e of E){if(e.dy>0)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<e.r+76&&(dx*P.fx+dy*P.fy)/(d||1)>.1&&clearShot(P.x,P.y,e.x,e.y))hitE(e,2.4*sm(rk),{kb:40,nx:dx/(d||1),ny:dy/(d||1),crit:false})}ring(P.x+P.fx*40,P.y+P.fy*40,"#ffd35a",70,.35)},
whirl(rk){P.spin=.55;sfx("sword");for(const e of E){if(e.dy>0)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<e.r+88&&clearShot(P.x,P.y,e.x,e.y))hitE(e,1.3*sm(rk),{kb:30,nx:dx/(d||1),ny:dy/(d||1)})}ring(P.x,P.y,"#cfe8ff",88,.5);burst(P.x,P.y,"#cfe8ff",24,150)},
shield(rk){P.shield=3+rk;sfx("equip");ring(P.x,P.y,"#6fb0ff",40,.4)},
berserk(rk){P.bers=8;sfx("boss");burst(P.x,P.y,"#ff4a3a",30,140);ring(P.x,P.y,"#ff4a3a",80,.5);say("Berserker Mode!")},
fireball(rk){sfx("fire");PR.push({x:P.x,y:P.y-8,vx:P.fx*270,vy:P.fy*270,l:1.2,k:"fball",c:"#ff8a3a",cr:false,pi:1,hit:[],m:1,ex:64+rk*6,em:2*sm(rk)})},
icestorm(rk){sfx("ice");ZN.push({x:P.x+P.fx*140,y:P.y+P.fy*140,r:90+rk*8,t:4,tk:0,m:.45*sm(rk),k:"ice"});ring(P.x+P.fx*140,P.y+P.fy*140,"#bfe8ff",90,.5)},
bolt(rk){let n=2+rk;const t=E.filter(e=>!e.dy&&Math.hypot(e.x-P.x,e.y-P.y)<260&&clearShot(P.x,P.y,e.x,e.y)).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));if(!t.length){P.scd.bolt=0;P.mp+=SK.mage[2].mp;say("No targets in range.");return}sfx("zap");for(const e of t){if(n--<=0)break;BL.push({x1:e.x,y1:e.y-120,x2:e.x,y2:e.y,t:.3});hitE(e,1.8*sm(rk),{kb:8,fx:false});ring(e.x,e.y,"#ffe85a",40,.3)}},
arcane(rk){sfx("explode");shake=.5;explode(P.x,P.y,140,3*sm(rk),"#b36bff")},
multi(rk){sfx("bow");const n=3+rk,W=curW();for(let i=0;i<n;i++){const a=Math.atan2(P.fy,P.fx)+(i-(n-1)/2)*.22;PR.push({x:P.x,y:P.y-8,vx:Math.cos(a)*380,vy:Math.sin(a)*380,l:.8,k:"arrow",c:W.c||"#8fd08a",cr:false,pi:1,hit:[],m:.8*sm(rk)})}},
poison(rk){sfx("bow");PR.push({x:P.x,y:P.y-8,vx:P.fx*400,vy:P.fy*400,l:.9,k:"parrow",c:"#7dff5a",cr:false,pi:1,hit:[],m:1.1,pz:5+rk})},
explo(rk){sfx("dbow");PR.push({x:P.x,y:P.y-8,vx:P.fx*380,vy:P.fy*380,l:.9,k:"earrow",c:"#ff9a3a",cr:false,pi:1,hit:[],m:1,ex:70,em:2.2*sm(rk)})},
rapid(rk){P.rapid=5+2*rk;sfx("level");say("Rapid Fire!");ring(P.x,P.y,"#ffd35a",50,.4)}};
function castSkill(i){if(TANK)return;if(state!=="play"||P.dead)return;const sk=SK[P.c][i];if(!sk||!sk.act)return;const rk=P.sk[sk.id]|0;if(rk<1)return say(sk.n+" is not learned yet (open Skills: K)");
if((P.scd[sk.id]||0)>0)return say(sk.n+" is recharging...");if(P.mp<sk.mp){sfx("error");return say("Not enough mana for "+sk.n)}
aimNow();P.mp-=sk.mp;P.scd[sk.id]=sk.cd;P.sw=.25;P.ss=i;SKF[sk.id](rk)}
function skillTree(id){return SK[P.c].find(s=>s.id===id)}

/* Secondary class attack: independent three-second cooldown, shared basic recovery. */
function secondaryInfo(){return P.c==='warrior'?{n:'Crescent cleave',cost:10,c:'#ffd486'}:P.c==='ranger'?{n:'Piercing star',cost:12,c:'#8cffe0'}:{n:'Arcane nova',cost:16,c:'#c6a1ff'}}
function secondaryAttack(){if(!P||state!=='play'||P.dead||TANK)return false;const W=curW();if(GUNS[W.id]){say('Secondary attacks need a class weapon. Firearms keep their normal fire.');return false}if(!classWeapon(W))return false;const d=secondaryInfo();if((P.scd.secondary||0)>0||P.cd>0)return false;if(P.mp<d.cost){say('Not enough mana for the secondary attack.');sfx('error');return false}aimNow();P.mp-=d.cost;P.scd.secondary=2;P.cd=.35;P.sw=.35;P.cc=0;P.cct=0;const a=Math.atan2(P.fy,P.fx);tutAdv('attack');
if(P.c==='warrior'){const range=100+7*discipline('reach');for(const e of E){const dx=e.x-P.x,dy=e.y-P.y,len=Math.hypot(dx,dy)||1;if(!e.dy&&len<range+e.r&&(dx*P.fx+dy*P.fy)/len>-.25&&clearShot(P.x,P.y,e.x,e.y))hitE(e,1.8,{crit:false,kb:24,nx:dx/len,ny:dy/len})}if(FX.length<500*QLT)FX.push({k:'secondary',x:P.x,y:P.y-5,a,c:d.c,r:range,l:.38,t0:.38});sfx('heavy');shake=Math.max(shake,.16)}
else if(P.c==='ranger'){PR.push({x:P.x+P.fx*18,y:P.y-8+P.fy*18,vx:P.fx*540,vy:P.fy*540,l:.85,alt:true,k:'carrow',c:d.c,cr:false,pi:3,hit:[],m:1.7,weapon:W,power:totAtk()});ring(P.x,P.y-8,d.c,32,.3);sfx('cbow')}
else{for(const e of E){const len=Math.hypot(e.x-P.x,e.y-P.y);if(!e.dy&&len<125+e.r&&clearShot(P.x,P.y,e.x,e.y)){hitE(e,1.55,{crit:false,kb:12});e.sl=Math.max(e.sl||0,1)}}ring(P.x,P.y-8,d.c,125,.45);if(FX.length<500*QLT)FX.push({k:'secondary',x:P.x,y:P.y-8,a:0,c:d.c,r:115,l:.45,t0:.45,nova:1});sfx('arcane')}
impactFx(P.x+P.fx*25,P.y-8,d.c,false);haptic(18);return true}
