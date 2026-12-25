/* ================= UPDATE ================= */
function updFX(dt){for(let i=FX.length-1;i>=0;i--){const f=FX[i];if(f.k==="ring"||f.k==="secondary"){f.l-=dt;if(f.l<=0)FX.splice(i,1);continue}f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=f.g*dt;f.l-=dt;if(f.l<=0)FX.splice(i,1)}
for(let i=FL.length-1;i>=0;i--){const f=FL[i];f.y-=26*dt;f.t-=dt;if(f.t<=0)FL.splice(i,1)}
for(let i=BL.length-1;i>=0;i--){BL[i].t-=dt;if(BL[i].t<=0)BL.splice(i,1)}}
function talk(n,l,f){dlg={n:uiText(n),l:l.map(s=>uiText(s)),i:0,c:0,f};state="dlg"}
function update(dt){tm+=dt;musicTick(dt);if(fade>0)fade-=dt*.7;if(flash>0)flash-=dt*1.5;if(banner.t>0)banner.t-=dt;if(CMB.t>0){CMB.t-=dt;if(CMB.t<=0)CMB.n=0}if(shake>0)shake-=dt;
for(let i=NT.length-1;i>=0;i--){NT[i].t-=dt;if(NT[i].t<=0)NT.splice(i,1)}if(SECA){SECA.t-=dt;if(SECA.t<=0)SECA=null}if(LUA){LUA.t-=dt;if(LUA.t<=0)LUA=null}if(BI){BI.t-=dt;if(BI.t<=0)BI=null}
if(TR){updTR(dt);if(TR&&TR.ph===0)return}
if(state==="menu"||!P)return;
if(state==="dlg"){const L=dlg.l[dlg.i];if(dlg.c<L.length){dlg.c=Math.min(L.length,dlg.c+dt*45);if((dlg.c|0)%3===0)sfx("talk")}updFX(dt);return}
if(state==="cin"){updCin(dt);return}
if(state==="end"){ENDS.t+=dt;return}
if(state==="play")P.st.pt=(P.st.pt||0)+dt;
if(state==="play"&&P.tut===0&&P.mv)tutAdv("move");
if(state==="over"){P.dt+=dt;updFX(dt);return}
if(state!=="play")return;
world(dt)}
let stuckT=0;
function world(dt){if(hitStop>0){hitStop-=dt;return}const p=P,R=TL(),rs=p.rs[p.ri];
stuckT+=dt;if(!INT&&stuckT>.75){stuckT=0;if(!reachCampTile(p.x/T|0,p.y/T|0)){placePlayerHome();say("You find your way back to the village.");sfx("dash");burst(p.x,p.y+4,"rgba(190,220,255,.9)",16,80,-30);save()}}
gunTick(dt);P.gunFlash=Math.max(0,(P.gunFlash||0)-dt);expUpdate();dayT+=dt;nightF=clamp(-Math.sin((dayT%300)/300*6.283)*1.6,0,1);if(!INT){wildUpdate(dt);evUpdate(dt);}
let dx=(keys[kbBind("right")]||keys.ArrowRight?1:0)-(keys[kbBind("left")]||keys.ArrowLeft?1:0),dy=(keys[kbBind("down")]||keys.ArrowDown?1:0)-(keys[kbBind("up")]||keys.ArrowUp?1:0);let ana=1;if(joy.active&&joy.mag>.16){dx=joy.x;dy=joy.y;ana=clamp(joy.mag*1.15,.3,1)}p.mv=!!(dx||dy);
if(p.mv){const l=Math.hypot(dx,dy);dx/=l;dy/=l;p.fx=dx;p.fy=dy;p.walk+=dt*(p.run>.8?1.5:1);p.run+=dt;if((p.walk*7|0)!==p.ws){p.ws=p.walk*7|0;if(p.jt<=0)nz(.05,.1,250+Math.random()*150)}if(p.run>.8&&Math.random()<.15&&p.jt<=0)burst(p.x,p.y+10,"rgba(200,200,180,.5)",1,20,-10)}else p.run=0;
const was=!!p.swm;p.swm=swimAt(p.x,p.y+6)&&p.jt<=0;if(p.swm&&!was){sfx("dash");burst(p.x,p.y+4,"rgba(170,215,255,.9)",14,70,-50);ring(p.x,p.y+6,"#bfe6ff",34,.6)}else if(!p.swm&&was){burst(p.x,p.y+4,"rgba(170,215,255,.9)",8,50,-30)}
let sp=(TANK?105:p.spd)*(1+.04*pwL(1))*(p.bers>0?1.2:1)*ana*(p.swm?.55:1);if(p.dash>0){sp=420;p.dash-=dt;if(FX.length<500*QLT)p.trail.push({x:p.x,y:p.y,t:.25});}
if(p.jt>0){p.jt-=dt;p.jz=Math.sin((1-p.jt/.55)*3.1416)*28;if(p.jt<=0){p.jz=0;p.jt=0;burst(p.x,p.y+8,"rgba(220,220,200,.6)",6,40,-10)}}
for(let i=p.trail.length-1;i>=0;i--){p.trail[i].t-=dt;if(p.trail[i].t<=0)p.trail.splice(i,1)}
{const sl=p.swm?0:slipAt(p.x,p.y+4);let tvx=dx*sp,tvy=dy*sp;p.vx=p.vx||0;p.vy=p.vy||0;if(p.dash>0||!sl){p.vx=tvx;p.vy=tvy}else{const k=1-Math.exp(-sl*dt);p.vx+=(tvx-p.vx)*k;p.vy+=(tvy-p.vy)*k}
const nx=p.x+p.vx*dt,ny=p.y+p.vy*dt;if(freeP(nx,p.y,9))p.x=nx;else p.vx*=-.15;if(freeP(p.x,ny,9))p.y=ny;else p.vy*=-.15;
const spd=Math.hypot(p.vx,p.vy);p.gl=sl>0&&spd>70&&!p.mv?1:0;p.slp=sl;
if(sl&&spd>90&&Math.random()<.5&&FX.length<500*QLT)FX.push({x:p.x+(Math.random()-.5)*10,y:p.y+9,vx:-p.vx*.15+(Math.random()-.5)*20,vy:-12-Math.random()*14,l:.5,c:sl<1.5?"#dff4ff":"#ffffff",s:2,g:0});
if(p.swm&&spd>25){p._sr=(p._sr||0)-dt;if(p._sr<=0){p._sr=.28;ring(p.x,p.y+6,"#bfe6ff",24,.55)}if(Math.random()<.4&&FX.length<500*QLT)FX.push({x:p.x+(Math.random()-.5)*14,y:p.y+4,vx:(Math.random()-.5)*30,vy:-30-Math.random()*30,l:.4,c:"rgba(200,230,255,.9)",s:2,g:80})}}
if(p.cd>0)p.cd-=dt;if(p.cct>0){p.cct-=dt;if(p.cct<=0)p.cc=0}if(p.inv>0)p.inv-=dt;if(p.sw>0)p.sw-=dt;if(p.hf>0)p.hf-=dt;if(p.spin>0)p.spin-=dt;if(p.vic>0)p.vic-=dt;if(p.shield>0)p.shield-=dt;if(p.bers>0)p.bers-=dt;if(p.rapid>0)p.rapid-=dt;
for(const k in p.scd)if(p.scd[k]>0)p.scd[k]-=dt;
p.mp=Math.min(p.mm,p.mp+dt*(p.c==="mage"?6:3)+dt*2*(p.sk.mregen|0));p.hp=Math.min(p.mh,p.hp+dt*.35);
if(keys[kbBind("attack")]||atkHold||mouseAtkHold)attack();
for(let i=LQ.length-1;i>=0;i--){LQ[i].t-=dt;if(LQ[i].t<=0){const f=LQ[i].f;LQ.splice(i,1);f()}}
/* secret boss (night) & merchant */
if(!INT&&p.ri===1&&!p.eggs.night&&!nsp&&nightF>.75){nsp=1;const e=mkBoss(BOSN,"n",spot(20),true);E.push(e);say("A chill falls over the mountains... something stalks the night.")}
if(!INT&&p.ri===2){if(MER){MER.t-=dt;if(MER.t<=0){MER=null;merT=40+Math.random()*50}}else{merT-=dt;if(merT<=0){const s=spot(14);MER={x:s.x,y:s.y,t:50};say("A shadowy figure has appeared somewhere in the citadel...")}}}
/* enemies */
bossNow=null;
for(let i=E.length-1;i>=0;i--){const e=E[i];if(e.t==="boss"){bossUpdate(e,dt);if(e.eng&&!e.dy)bossNow=e;continue}
if(e.dy>0){e.dy-=dt;if(e.dy<=0)E.splice(i,1);continue}
const d=ET[e.t],ex=P.x-e.x,ey=P.y-e.y,dist=Math.hypot(ex,ey)||1;if(e.fl>0)e.fl-=dt;e.cd-=dt;
/* line of sight: enemies only notice, shoot and charge you when they can actually see you (remember you briefly) */
e.lt=(e.lt||0)-dt;if(e.lt<=0){e.lt=.2+Math.random()*.1;e.sn=dist<60||(dist<420&&clearShot(e.x,e.y,P.x,P.y))}aiSense(e,dt,d,dist);const aw=e.al>0;
if(e.bn>0){e.bn-=dt;e.bt+=dt;if(e.bt>.5){e.bt=0;dotHit(e,e.bd*.5,"#ff8a3a");if(e.dy)continue}}if(e.pn>0){e.pn-=dt;e.pt=(e.pt||0)+dt;if(e.pt>.5){e.pt=0;dotHit(e,e.pd*.5,"#7dff5a");if(e.dy)continue}}
const spd=d.spd*DF().espd*(e.spm||1)*(e.hp<e.mx*.3?1.3:1)*(e.sl>0?.55:1)*(e.t==="slime"?.6+.4*Math.sin(tm*5+e.ph):1);if(e.sl>0)e.sl-=dt;
const mv=(vx,vy)=>{const ox=e.x,oy=e.y,sx=ox+vx*dt,sy=oy+vy*dt;if(free(sx,e.y,e.r*.9,d.fly))e.x=sx;if(free(e.x,sy,e.r*.9,d.fly))e.y=sy;
/* wall steering: if mostly blocked, slide around the obstacle instead of pushing into it */
const want=Math.hypot(vx,vy)*dt;if(want>.05&&Math.hypot(e.x-ox,e.y-oy)<want*.35){if(!e.sd)e.sd=Math.random()<.5?1:-1;for(const k of[.8,1.5,-.8,-1.5]){const a=Math.atan2(vy,vx)+k*e.sd,nx=ox+Math.cos(a)*want,ny=oy+Math.sin(a)*want;if(free(nx,ny,e.r*.9,d.fly)){e.x=nx;e.y=ny;break}}}};
/* soft separation so enemies do not stack on one pixel */
if(dist<520&&!e.dsh)for(const q of E){if(q===e||q.dy>0||q.t==="boss")continue;const qx=e.x-q.x,qy=e.y-q.y,qd=Math.hypot(qx,qy),mn=(e.r+q.r)*.75;if(qd<mn&&qd>.01){const f=(mn-qd)*Math.min(1,dt*6)*.5,nx=e.x+qx/qd*f,ny=e.y+qy/qd*f;if(free(nx,e.y,e.r*.9,d.fly))e.x=nx;if(free(e.x,ny,e.r*.9,d.fly))e.y=ny}}
const _ns=e.st!=="wind"&&e.st!=="dash"&&e.st!=="leap";
if(_ns&&aiFleeCheck(e)){e.fT-=dt;e.st="flee";mv(-ex/dist*spd*1.15,-ey/dist*spd*1.15)}
else if(_ns&&aiDodge(e,dt)){mv(e.dvx*spd*3.2,e.dvy*spd*3.2)}
else if(e.st==="wind"){e.wu-=dt;mv(0,0);if(e.wu<=0){const a=Math.atan2(ey,ex);e.ddx=Math.cos(a);e.ddy=Math.sin(a);if(e.bh==="leaper"){e.lz=1;e.st="leap"}else{e.dd=.5;e.st="dash"}}}
else if(e.st==="dash"){e.dd-=dt;mv(e.ddx*spd*3,e.ddy*spd*3);if(dist<d.rg+10&&clearShot(e.x,e.y,P.x,P.y)){hurt(Math.round(e.atk*1.2)+(Math.random()*3|0));e.dd=0}if(e.dd<=0){e.st="idle";e.cd=Math.max(e.cd,.9)}}
else if(e.st==="leap"){e.lz-=dt*2;mv(e.ddx*spd*2.5,e.ddy*spd*2.5);if(e.lz<=0){e.lz=0;e.st="idle";e.cd=Math.max(e.cd,1.1);burst(e.x,e.y,"#cfd8dc",6,40,-20);if(dist<36&&clearShot(e.x,e.y,P.x,P.y))hurt(Math.round(e.atk*1.15)+(Math.random()*3|0))}}
else if((e.bh==="charger"||e.bh==="leaper")&&e.sn&&dist<230&&dist>64&&e.cd<=0){e.st="wind";e.wu=.45;e.cd=2.4;sfx("warn")}
else if(e.bh==="spread"&&e.sn&&dist<d.det+40&&e.cd<=0){e.cd=2.7;const a0=Math.atan2(ey,ex);for(let k=-1;k<=1;k++)EPs(e.x,e.y,a0+k*.35,150,e.atk*.7,d.col,5,3.5);sfx("warn")}
else if(d.rs&&aw&&dist<d.det+60){e.st="chase";if(dist>200)aiSteer(e,d,P.x,P.y,spd,mv,dt);else if(dist<120)mv(-ex/dist*spd,-ey/dist*spd);else mv(-ey/dist*spd*.5,ex/dist*spd*.5);if(e.cd<=0&&e.sn&&dist<280){e.cd=2.2;EPs(e.x,e.y,Math.atan2(ey,ex),170,e.atk*.8,d.col,5,3.5);sfx("warn")}}
else if(dist<d.rg+8&&clearShot(e.x,e.y,P.x,P.y)){e.st="atk";if(e.wu>0){e.wu-=dt;if(e.wu<=0){e.cd=1.1;if(Math.hypot(P.x-e.x,P.y-e.y)<d.rg+16&&clearShot(e.x,e.y,P.x,P.y))hurt(Math.round(e.atk)+(Math.random()*3|0));e.ax=.2}}else if(e.cd<=0)e.wu=.22}
else if(aw&&(dist<d.det||(e.eg&&e.lk))){e.st="chase";e.wu=0;
if(e.rd>0)mv(0,0);
else if(!e.sn&&e.lk){if(Math.hypot(e.lk.x-e.x,e.lk.y-e.y)>28)aiSteer(e,d,e.lk.x,e.lk.y,spd*.85,mv,dt);else mv(Math.cos(tm*2+e.ph)*spd*.3,Math.sin(tm*2.3+e.ph)*spd*.3)}
else if(dist<d.rg+70&&e.cd>.5)mv((-ey/dist*e.fs)*spd*.7+ex/dist*spd*.15,(ex/dist*e.fs)*spd*.7+ey/dist*spd*.15);
else if(e.flk&&dist>130&&e.sn)aiSteer(e,d,P.x-ey/dist*80*e.fs,P.y+ex/dist*80*e.fs,spd,mv,dt);
else aiSteer(e,d,P.x,P.y,spd,mv,dt)}
else{e.st="idle";const hx=e.hx-e.x,hy=e.hy-e.y,hd=Math.hypot(hx,hy);if(hd>40)aiSteer(e,d,e.hx,e.hy,spd*.5,mv,dt)}
if(!free(e.x,e.y,e.r*.9,d.fly))pushOut(e,e.r*.9,0,d.fly);
if(e.ax>0)e.ax-=dt}
/* player projectiles */
for(let i=PR.length-1;i>=0;i--){const b=PR[i];const ox=b.x,oy=b.y,n=Math.max(1,Math.ceil(Math.hypot(b.vx,b.vy)*dt/6));let wall=false;for(let j=1;j<=n;j++){const nx=ox+b.vx*dt*j/n,ny=oy+b.vy*dt*j/n,xx=nx/T|0,yy=ny/T|0;if(!map[yy]||xx<0||xx>=MW||[1,6].includes(map[yy][xx])){wall=true;break}b.x=nx;b.y=ny}b.l-=dt;let hit=b.l<=0||wall;let rem=hit;
if(FX.length<500*QLT&&Math.random()<.5)FX.push({x:b.x,y:b.y,vx:0,vy:0,l:.25,c:b.c,s:2,g:0});
if(!hit)for(const e of E){if(e.dy>0||b.hit.includes(e))continue;if(Math.hypot(e.x-b.x,e.y-b.y)<e.r+5){const sp=Math.hypot(b.vx,b.vy)||1;if(b.ex){explode(b.x,b.y,b.ex,b.em,b.c,{burn:b.k==="fball",weapon:b.weapon,power:b.power});rem=true;break}
hitE(e,b.m,{weapon:b.weapon,power:b.power,crit:b.cr,nx:b.vx/sp,ny:b.vy/sp,kb:6});if(b.burn){e.bn=3;e.bd=3+totAtk()*.1}if(b.pz){e.pn=b.pz;e.pd=totAtk()*.12}b.hit.push(e);b.pi--;if(b.pi<=0){rem=true;break}}}
if(rem){if(b.ex&&hit&&b.l>0||b.ex&&b.l<=0){explode(b.x,b.y,b.ex,b.em,b.c,{burn:b.k==="fball",weapon:b.weapon,power:b.power})}burst(b.x,b.y,b.c,5,60);PR.splice(i,1)}}
/* enemy projectiles + hazards */
for(let i=EP.length-1;i>=0;i--){const b=EP[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;if(b.l<=0||(map[b.y/T|0]&&[1,6].includes(map[b.y/T|0][b.x/T|0]))||b.x<0||b.y<0){EP.splice(i,1);continue}if(Math.hypot(P.x-b.x,P.y-b.y)<b.r+8){hurt(b.d);EP.splice(i,1)}}
for(let i=HZ.length-1;i>=0;i--){const h=HZ[i];if(!h.f){h.w-=dt;if(h.w<=0){h.f=1;h.fl=.28;if(h.d>0&&p.jt<.12||h.d>0&&p.jz<8){let ht=false;if(h.k==="c")ht=Math.hypot(P.x-h.x,P.y-h.y)<h.r+8;else if(h.k==="a"){const dx=P.x-h.x,dy=P.y-h.y,da=Math.atan2(Math.sin(Math.atan2(dy,dx)-h.a),Math.cos(Math.atan2(dy,dx)-h.a));ht=Math.hypot(dx,dy)<h.r+8&&Math.abs(da)<h.arc+.06}else{const ax=Math.cos(h.a),ay=Math.sin(h.a),t=clamp((P.x-h.x)*ax+(P.y-h.y)*ay,0,h.len),qx=h.x+ax*t,qy=h.y+ay*t;ht=Math.hypot(P.x-qx,P.y-qy)<h.wd/2+8}if(ht&&clearShot(h.x,h.y,P.x,P.y))hurt(h.d)}if(h.d>0){sfx("bossatk");shake=Math.max(shake,.18);if(h.k==="c")burst(h.x,h.y,h.c,14,120)}}}else{h.fl-=dt;if(h.fl<=0)HZ.splice(i,1)}}
/* zones (ice storm) */
for(let i=ZN.length-1;i>=0;i--){const z=ZN[i];z.t-=dt;z.tk-=dt;if(z.tk<=0){z.tk=.5;for(const e of E)if(!e.dy&&Math.hypot(e.x-z.x,e.y-z.y)<z.r+e.r&&clearShot(z.x,z.y,e.x,e.y)){hitE(e,z.m,{fx:false,crit:false,kb:0});e.sl=2}}if(Math.random()<.5)burst(z.x+(Math.random()-.5)*z.r*2,z.y+(Math.random()-.5)*z.r,"#dff4ff",1,30,40);if(z.t<=0)ZN.splice(i,1)}
/* items, crystal */
for(let i=S.length-1;i>=0;i--)if(Math.hypot(S[i].x-P.x,S[i].y-P.y)<26){S.splice(i,1);rs.s++;sfx("coin");burst(P.x,P.y,"#ffd35a",16);if(rs.q===2){say(R.item+"s "+rs.s+"/5");if(rs.s>=5)P.ri?adv(4,"All found! Defeat the "+R.boss+"!"):adv(3,"All supplies found! Return to Elder Maren.")}else say("Collected a "+R.item+".");save()}
if(crystal){crystal.t+=dt;if(Math.hypot(crystal.x-P.x,crystal.y-P.y)<30)claimCrystal()}
/* companion */
if(COMP){COMP.t+=dt;const tx=P.x-P.fx*30,ty=P.y-P.fy*30+Math.sin(COMP.t*3)*6;COMP.x+=(tx-COMP.x)*Math.min(1,dt*4);COMP.y+=(ty-COMP.y)*Math.min(1,dt*4);
if(P.comp==="wisp"){P.hp=Math.min(P.mh,P.hp+dt*1.4)}else if(P.comp==="drake"&&(COMP.a=(COMP.a||0)-dt)<=0){let b=null,bd2=170;for(const e of E)if(!e.dy&&e.intro<=0||0){const d2=Math.hypot(e.x-COMP.x,e.y-COMP.y);if(d2<bd2){bd2=d2;b=e}}if(b){COMP.a=1.1;hitE(b,.4,{fx:false,crit:false,kb:0});BL.push({x1:COMP.x,y1:COMP.y,x2:b.x,y2:b.y,t:.15,fire:1});burst(b.x,b.y,"#ff8a3a",6,60)}else COMP.a=.2}}
{const c=p.cape,k=Math.min(1,dt*9);c[0].x+=(p.x-c[0].x)*k;c[0].y+=(p.y+4-c[0].y)*k;c[1].x+=(c[0].x-c[1].x)*k*.9;c[1].y+=(c[0].y-c[1].y)*k*.9;c[2].x+=(c[1].x-c[2].x)*k*.8;c[2].y+=(c[1].y-c[2].y)*k*.8}
for(const s of SH)if(s.cd>0)s.cd-=dt;
for(const tr of TRAPS){tr.t-=dt;
if(tr.ph==="idle"&&tr.t<=0){tr.ph="warn";tr.t=.7}
else if(tr.ph==="warn"&&tr.t<=0){tr.ph="on";tr.t=.5;trapSound(tr.x,tr.y);if(tr.k==="geyser")burst(tr.x,tr.y-8,"#ff8a3a",16,80,-60);else burst(tr.x,tr.y,"#cfd4dc",8,50,-20);
if(p.jz<8&&Math.hypot(p.x-tr.x,p.y-tr.y)<16)hurt(tr.k==="geyser"?14+P.ri*3:10+P.ri*3)}
else if(tr.ph==="on"&&tr.t<=0){tr.ph="idle";tr.t=2+Math.random()*2.5}}
for(let i=DR.length-1;i>=0;i--){const d=DR[i];d.t-=dt;d.age+=dt;d.x+=d.vx*dt;d.y+=d.vy*dt;const fr=Math.pow(.03,dt);d.vx*=fr;d.vy*=fr;const dist=Math.hypot(P.x-d.x,P.y-d.y);
 if(d.age>.4&&dist<170){const sp=Math.min(dist,(260+(170-dist)*2)*dt),ux=(P.x-d.x)/(dist||1),uy=(P.y-d.y)/(dist||1);d.x+=ux*sp;d.y+=uy*sp}
 if(dist<18&&d.age>.15){if(d.k==="gold"){P.gold+=d.v;sfx("coin");if(d.v>=5&&Math.random()<.4)floater(P.x,P.y-24,"+"+d.v,"#ffd35a")}else if(d.k==="hp"){P.hp=Math.min(P.mh,P.hp+d.v);floater(P.x,P.y-24,"+"+d.v,"#7dff9a");sfx("potion")}else{P.mp=Math.min(P.mm,P.mp+d.v);floater(P.x,P.y-24,"+"+d.v,"#6fb0ff");sfx("potion")}DR.splice(i,1);haptic(6)}else if(d.t<=0)DR.splice(i,1)}
updFX(dt);
if((achT+=dt)>1.5){achT=0;chkAch()}
if((saveT+=dt)>20){saveT=0;save()}}
