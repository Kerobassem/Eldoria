/* ================= BOSS AI ================= */
const bd=(e,m)=>Math.round(e.atk*m);
function HZc(x,y,r,w,d,c){HZ.push({k:"c",x,y,r,w,w0:w,d,c:c||"#ff4a3a",f:0,fl:0})}
function HZl(x,y,a,len,wd,w,d,c){HZ.push({k:"l",x,y,a,len,wd,w,w0:w,d,c:c||"#ff4a3a",f:0,fl:0})}
function EPs(x,y,a,v,d,c,r=6,l=4){if(EP.length<120)EP.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,d,c,r,l})}
const ATK={
slam(e){const n=e.ph,B=e.B;e.q=[];for(let i=0;i<n;i++)e.q.push({t:i*.75,f:()=>HZc(P.x,P.y,86+B.r*.6,1,bd(e,1.15))});e.end=n*.75+1.3},
charge(e){const a=Math.atan2(P.y-e.y,P.x-e.x);e.q=[{t:0,f:()=>HZl(e.x,e.y,a,440,56,.9,0)},{t:.9,f:()=>{e.dsh={vx:Math.cos(a)*540,vy:Math.sin(a)*540,t:.5,h:0};sfx("bossatk")}}];e.end=1.7},
volley(e){const n=e.ph>=2?7:5,a=Math.atan2(P.y-e.y,P.x-e.x);e.q=[{t:0,f:()=>{for(let i=0;i<n;i++)HZl(e.x,e.y,a+(i-(n-1)/2)*.2,360,8,.7,0,"#ff7a5a")}},{t:.7,f:()=>{sfx("bossatk");for(let i=0;i<n;i++)EPs(e.x,e.y,a+(i-(n-1)/2)*.2,240,bd(e,.55),e.B.eye,7,3)}}];e.end=1.3},
ring(e){const n=e.ph>=2?20:14;e.q=[{t:0,f:()=>HZc(e.x,e.y,150,.8,0,"#ffaa3a")},{t:.8,f:()=>{sfx("bossatk");for(let i=0;i<n;i++)EPs(e.x,e.y,i/n*6.283,200,bd(e,.5),e.B.eye,6,4)}}];if(e.ph>=2)e.q.push({t:1.4,f:()=>{sfx("bossatk");for(let i=0;i<n;i++)EPs(e.x,e.y,(i+.5)/n*6.283,170,bd(e,.5),e.B.eye,6,4)}});e.end=e.ph===2?2:1.4},
rain(e){const n=4+e.ph*3;e.q=[];for(let i=0;i<n;i++)e.q.push({t:i*.18,f:()=>HZc(P.x+(Math.random()-.5)*240,P.y+(Math.random()-.5)*240,46,.9,bd(e,.9),"#ffb03a")});e.end=n*.18+1.2},
summon(e){const R=TL(),n=e.ph+1,alive=E.filter(q=>q.t!=="boss"&&q.mn).length;if(alive>=5){e.q=[];e.end=.3;return}
e.q=[{t:0,f:()=>{e._sp=[];for(let i=0;i<n;i++){const a=Math.random()*6.283,p={x:e.x+Math.cos(a)*110,y:e.y+Math.sin(a)*110};if(free(p.x,p.y,10)){e._sp.push(p);HZc(p.x,p.y,30,.8,0,"#b36bff")}}}},{t:.85,f:()=>{sfx("spell");(e._sp||[]).forEach(p=>{const m=mk(R.en[Math.random()<.6?0:1],p,P.ri===9);m.mn=1;E.push(m);burst(p.x,p.y,"#b36bff",14)})}}];e.end=1.4},
spiral(e){const arms=e.ph>=2?3:2;e.q=[];for(let k=0;k<26;k++)e.q.push({t:k*.09,f:()=>{if(k%4===0)sfx("warn");for(let j=0;j<arms;j++)EPs(e.x,e.y,k*.42+j*6.283/arms,190,bd(e,.45),e.B.c2,6,4.5)}});e.end=26*.09+.6},
roots(e){const n=e.ph>=3?4:3;e.q=[];for(let k=0;k<n;k++)e.q.push({t:k*.85,f:(()=>{const kk=k;return()=>{const a=Math.atan2(P.y-e.y,P.x-e.x);sfx("warn");for(let j=0;j<4;j++)HZc(e.x+Math.cos(a)*(70+j*62),e.y+Math.sin(a)*(70+j*62),36,.6,kk===n-1?bd(e,.95):bd(e,.75),"#c08a3a")}})()});e.end=n*.85+1.1},
cross(e){const m=e.ph>=3?6:4,off=Math.random()*6.283;e.q=[{t:0,f:()=>{sfx("warn");for(let j=0;j<m;j++)HZl(e.x,e.y,off+j*6.283/m,420,30,1.05,bd(e,1),"#ff6a3a")}}];if(e.ph>=2)e.q.push({t:1.7,f:()=>{sfx("warn");for(let j=0;j<m;j++)HZl(e.x,e.y,off+(j+.5)*6.283/m,420,30,1.0,bd(e,.9),"#ff6a3a")}});e.end=e.ph>=2?3.1:1.5},
leap(e){const tx=P.x,ty=P.y;e.q=[{t:0,f:()=>{HZc(tx,ty,100+e.B.r*.5,1.05,bd(e,1.25),"#ff5a3a");sfx("warn")}},{t:1.0,f:()=>{if(free(tx,ty,e.r*.5,1)){e.x=tx;e.y=ty}sfx("bossatk");shake=Math.max(shake,.5);burst(e.x,e.y,e.B.c2,20,160);ring(e.x,e.y,e.B.c2,90,.5)}}];e.end=1.5}};
function bossUpdate(e,dt){const B=e.B,dx=P.x-e.x,dy=P.y-e.y,dist=Math.hypot(dx,dy)||1;
if(e.dy>0){e.dy-=dt;bossDeathFx(e,dt);if(e.dy<=0)finishBoss(e);return}
if(e.cb&&INT&&(P.x<INT.ax0*T||P.x>(INT.ax1+1)*T||P.y<INT.ay0*T||P.y>(INT.ay1+1)*T)){e.eng=false;e.at=null;e.q=[];e.dsh=null;e.x=e.hx;e.y=e.hy;return}
if(e.pn>0){e.pn-=dt;e.ptick=(e.ptick||0)+dt;if(e.ptick>=.5){e.ptick=0;dotHit(e,(e.pd||0)*.5,"#83e867")}}if(e.fl>0)e.fl-=dt;if(e.bn>0){e.bn-=dt;e.bt+=dt;if(e.bt>.5){e.bt=0;dotHit(e,e.bd*.5,"#ff8a3a")}}
if(!e.eng){if(dist<280&&!P.dead){e.eng=true;e.intro=2.6;BI={t:2.6,n:B.n,ti:B.ti,q:B.q,e};sting(e.bi);shake=.8;flash=.5;ring(e.x,e.y,B.c2,140,.7);burst(e.x,e.y,B.c2,26,150)}else{if(e.hp<e.mx)e.hp=Math.min(e.mx,e.hp+dt*25);return}}
if(P.dead||dist>800){e.eng=false;e.at=null;e.q=[];e.dsh=null;return}
if(e.intro>0){e.intro-=dt;return}
if(e.rm&&e.eng)e.rmT=(e.rmT||0)+dt;
if(e.tr>0){e.tr-=dt;if(Math.random()<.4)burst(e.x+(Math.random()-.5)*e.r*2,e.y+(Math.random()-.5)*e.r,B.c2,3,100);if(e.tr<=0)e.sc=1.15;return}
if(e.ph===2&&B.pb&&DF().p3>0&&e.hp<=e.mx*DF().p3){e.ph=3;e.tr=2.4;e.at=null;e.q=[];e.dsh=null;HZ=HZ.filter(h=>h.d===0);EP.length=0;say("FINAL PHASE — "+B.n+" fights without mercy!");sfx("boss");shake=1.1;flash=.8;hitStop=Math.max(hitStop,.14);ring(e.x,e.y,"#ff2030",260,1.2);haptic(80);return}
if(e.ph===1&&B.pb&&e.hp<=e.mx*DF().p2){e.ph=2;e.tr=2.2;e.at=null;e.q=[];e.dsh=null;HZ=HZ.filter(h=>h.d===0);EP.length=0;say("PHASE 2 — "+B.n+" transforms!");sfx("boss");shake=.9;flash=.6;hitStop=Math.max(hitStop,.12);ring(e.x,e.y,B.c2,200,1);return}
e.cdA-=dt;const ps=B.sp*DF().espd*(e.spm||1)*(e.ph===3?1.5:e.ph===2?1.25:1)*(e.sl>0?.6:1);if(e.sl>0)e.sl-=dt;if(e.wk>0)e.wk-=dt;
if(e.dsh){const s=e.dsh;s.t-=dt;const nx=e.x+s.vx*dt,ny=e.y+s.vy*dt;if(free(nx,e.y,e.r*.5,1))e.x=nx;if(free(e.x,ny,e.r*.5,1))e.y=ny;if(!s.h&&dist<e.r+16&&clearShot(e.x,e.y,P.x,P.y)){s.h=1;hurt(bd(e,1.3))}if(Math.random()<.5)burst(e.x,e.y,B.c2,2,50);if(s.t<=0)e.dsh=null}
if(e.at){e.qt+=dt;while(e.q.length&&e.q[0].t<=e.qt)e.q.shift().f();if(e.qt>=e.end&&!e.q.length&&!e.dsh){const longAtk=["cleave","swordrush","crownbreak","portcullis","keywheel","relicfall"].includes(e.at)||e.at==="slam"||e.at==="charge"||e.at==="rain"||e.at==="summon"||e.at==="leap"||e.at==="roots";e.at=null;
e.wk=e.cb?(e.ph>=2?1.15:1.45):(longAtk?2.4:1.5);if(!e.wkh){e.wkh=1;say("The "+B.n+" is exposed, its core glows gold. Strike now!")}floater(e.x,e.y-e.r-24,"EXPOSED!","#ffd35a");tone(880,.25,"triangle",.12,1400);burst(e.x,e.y-8,"#ffd35a",14,90,-50);ring(e.x,e.y,"#ffd35a",90,.5);
e.cdA=.92*B.cd*DF().bcd*(e.cdm||1)*(e.ph===3?.58:e.ph===2?.8:1)+Math.random()*.5}return}
if(e.wk>0)return;
const orbit=e.cb&&dist<245?Math.sin(tm*.8+e.bi)*.75:0;const sx=e.x+(dx/dist-dy/dist*orbit)*ps*dt,sy=e.y+(dy/dist+dx/dist*orbit)*ps*dt;if(dist>e.r+34){if(free(sx,e.y,e.r*.5,1))e.x=sx;if(free(e.x,sy,e.r*.5,1))e.y=sy}
else{e.cm=(e.cm||0)-dt;if(e.cm<=0&&e.wu<=0){e.wu=.4}}
if(e.wu>0){e.wu-=dt;if(e.wu<=0){e.cm=1.3;if(Math.hypot(P.x-e.x,P.y-e.y)<e.r+50&&clearShot(e.x,e.y,P.x,P.y))hurt(bd(e,.8));e.ax=.25;shake=.15;sfx("bossatk")}}
if(e.ax>0)e.ax-=dt;
if(e.cdA<=0&&dist<520){const pool=e.ph>=2?B.pb:B.pa;let n=e.cb?wardenChoice(e,dist,pool):pool[Math.random()*pool.length|0];if(n===e.last&&pool.length>1)n=pool[(pool.indexOf(n)+1)%pool.length];e.last=n;e.at=n;e.qt=0;e.bladeAim=Math.atan2(P.y-e.y,P.x-e.x);ATK[n](e);sfx("warn");floater(e.x,e.y-e.r-18,n.toUpperCase()+"!","#ff8a5a")}}
function bossDie(e){if(e.dy>0)return;bloodHit(e,true);haptic(90);e.dy=2.4;e.hp=0;HZ=HZ.filter(h=>h.d===0&&false);HZ.length=0;EP.length=0;e.at=null;e.q=[];e.dsh=null;E.forEach(q=>{if(q.mn&&q.t!=="boss"&&!q.dy){q.dy=.4;burst(q.x,q.y,"#b36bff",8)}});sfx("boss");shake=1.2;flash=1;say(e.B.n+" is defeated!");P.st.bk++}
function bossDeathFx(e,dt){const B=e.B,t=2.4-e.dy;if(Math.random()<.9)burst(e.x+(Math.random()-.5)*e.r*2,e.y+(Math.random()-.5)*e.r*2,Math.random()<.5?B.c2:B.eye,3,90,B.die==="ember"||B.die==="soul"?-60:120);
if(Math.random()<.08)sfx("hit");if(B.die==="lightning"&&Math.random()<.2)BL.push({x1:e.x+(Math.random()-.5)*200,y1:e.y-200,x2:e.x,y2:e.y,t:.2});if(B.die==="nova"&&t>1.8&&!e.nv){e.nv=1;ring(e.x,e.y,"#fff",400,1);flash=1}if(e.dy<.15&&!e.fin){e.fin=1;burst(e.x,e.y,B.c2,60,220);ring(e.x,e.y,B.c2,150,.6);shake=.6}}

ATK.portcullis=function(e){const left=(INT?INT.ax0:60)+2,right=(INT?INT.ax1:84)-2,top=(INT?INT.ay0:3)+1,bottom=(INT?INT.ay1:17)-1,gap=e.ph>=2?left+4:right-4;e.q=[{t:0,f:()=>{say("IRON BARS: find the gap between the marked lanes!");for(let x=left;x<=right;x+=4)if(Math.abs(x-gap)>2)HZl(x*T+16,top*T,Math.PI/2,(bottom-top)*T,34,1.25,bd(e,.95),e.B.c2)}}];if(e.ph>=2)e.q.push({t:1.7,f:()=>{for(let x=left;x<=right;x+=4)if(Math.abs(x-(gap===left+4?right-4:left+4))>2)HZl(x*T+16,top*T,Math.PI/2,(bottom-top)*T,30,1.15,bd(e,.85),e.B.c2)}});e.end=e.ph>=2?3.2:1.9};
ATK.keywheel=function(e){const safe=Math.atan2(P.y-e.y,P.x-e.x),n=e.ph>=2?20:16;e.q=[{t:0,f:()=>{say("KEY WHEEL: stay inside the gap, then strike!");for(let i=0;i<n;i++){const a=safe+(i+2)*6.283/n;if(i<n-3)HZl(e.x,e.y,a,330,8,1.05,0,e.B.c2)}}},{t:1.1,f:()=>{for(let i=0;i<n-3;i++){const a=safe+(i+2)*6.283/n;EPs(e.x,e.y,a,170,bd(e,.65),e.B.eye,8,3.2)}sfx("bossatk")}}];e.end=2.2};
ATK.relicfall=function(e){const tx=P.x,ty=P.y,n=e.ph>=2?4:3;e.q=[];for(let i=0;i<n;i++)e.q.push({t:i*.65,f:()=>{const x=clamp(tx+(i%2?85:-85)*(i?1:0),((INT?INT.ax0:60)+2)*T,((INT?INT.ax1:84)-1)*T),y=clamp(ty+(i>1?65:-25),((INT?INT.ay0:3)+2)*T,((INT?INT.ay1:17)-1)*T);HZc(x,y,58,1.0,bd(e,1.05),e.B.c2);burst(x,y-45,"#9b9ca4",5,20,130)}});e.end=n*.65+1.4};

/* Greatsword attacks lock their aim before the warning. Recovery is an opening. */
function HZa(e,a,delay,dmg){HZ.push({k:"a",x:e.x,y:e.y,a,arc:1.18,r:132,w:delay,w0:delay,d:bd(e,dmg),c:e.B.c2,f:0,fl:0})}
ATK.cleave=function(e){const a=e.bladeAim==null?Math.atan2(P.y-e.y,P.x-e.x):e.bladeAim;e.q=[{t:0,f:()=>HZa(e,a,.95,1.05)}];if(e.ph>=2)e.q.push({t:1.42,f:()=>HZa(e,a,.85,1.15)});e.end=e.ph>=2?2.65:1.5};
ATK.swordrush=function(e){const a=e.bladeAim==null?Math.atan2(P.y-e.y,P.x-e.x):e.bladeAim;e.q=[{t:0,f:()=>HZl(e.x,e.y,a,300,58,.9,0,e.B.c2)},{t:.9,f:()=>{e.dsh={vx:Math.cos(a)*460,vy:Math.sin(a)*460,t:.52,h:0};sfx("bossatk")}},{t:1.5,f:()=>HZa(e,a,.65,.95)}];e.end=2.5};
ATK.crownbreak=function(e){const a=e.bladeAim==null?Math.atan2(P.y-e.y,P.x-e.x):e.bladeAim;e.q=[{t:0,f:()=>HZl(e.x,e.y,a,210,66,1.12,bd(e,1.3),e.B.c2)},{t:1.18,f:()=>{shake=Math.max(shake,.4);ring(e.x+Math.cos(a)*105,e.y+Math.sin(a)*105,e.B.c2,60,.35)}}];if(e.ph>=2)e.q.push({t:1.6,f:()=>{for(const sign of [-1,1])HZl(e.x,e.y,a+sign*.55,220,34,.85,bd(e,.85),e.B.c2)}});e.end=e.ph>=2?2.85:1.65};

/* Context-sensitive greatsword pressure. All follow-up aim locks at its warning. */
function wardenChoice(e,dist,pool){let choices=dist>200?['swordrush','pursuit','relicfall']:dist<140?['cleave','bladefeint','crownbreak']:['portcullis','keywheel','crownbreak'];choices=choices.filter(n=>pool.includes(n)&&n!==e.last);return choices.length?choices[Math.random()*choices.length|0]:pool[Math.random()*pool.length|0]}
ATK.bladefeint=function(e){const a=e.bladeAim;e.q=[{t:0,f:()=>HZa(e,a,.75,.9)},{t:1.05,f:()=>{const b=Math.atan2(P.y-e.y,P.x-e.x);e.bladeAim=b;HZa(e,b,.75,1.1)}}];e.end=2.2};
ATK.pursuit=function(e){let a=e.bladeAim;e.q=[{t:0,f:()=>HZl(e.x,e.y,a,270,54,.75,0,e.B.c2)},{t:.75,f:()=>{e.dsh={vx:Math.cos(a)*500,vy:Math.sin(a)*500,t:.42,h:0};sfx('bossatk')}},{t:1.3,f:()=>{a=Math.atan2(P.y-e.y,P.x-e.x);e.bladeAim=a;HZa(e,a,.8,1.2)}}];e.end=2.55};
