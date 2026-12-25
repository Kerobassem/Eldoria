/* ================= QUESTS / REWARDS ================= */
function adv(q,m){P.rs[P.ri].q=q;sfx("quest");say(m);save()}
function sideDone(i){const R=TL(),rs=P.rs[P.ri],q=R.sq[i],s=rs.sq[i];if(s.d||s.p<q.c)return;s.d=1;const reward=Math.round(q.g*.75);P.gold+=reward;gainXP(q.x);if(q.m){P.mats++}notify("Side Quest Complete",q.n+" (+"+reward+"g"+(q.m?", +1 essence":"")+")","#9be3a0");sfx("quest");save()}
function onKill(e){const R=TL(),rs=P.rs[P.ri];P.st.k++;P.st.ns++;tutAdv("kill");if(INT)return;
if(rs.q===1&&(P.ri>0||e.t==="slime")){rs.k++;if(rs.k>=R.k){if(rs.s>=5)adv(P.ri?4:3,P.ri?"All found! Defeat the "+R.boss+"!":"All supplies found! Return to Elder Maren.");else adv(2,"Foes cleared! Now find 5 lost "+R.item+"s.")}}
if(e.t===R.en[1]&&!rs.sq[0].d){rs.sq[0].p++;sideDone(0)}
if(!rs.sq[1].d){rs.sq[1].p=Math.max(rs.sq[1].p,P.st.ns);sideDone(1)}
if(P.st.ns>=25&&!P.eggs.nohit)found(EGGBY.nohit)}
function killE(e){bloodHit(e,true);const d=ET[e.t];P.best[e.t]=(P.best[e.t]|0)+1;CMB.n++;CMB.t=4;if(CMB.n>CMB.best)CMB.best=CMB.n;if(CMB.best>(P.st.cmb|0))P.st.cmb=CMB.best;if(CMB.n>=3&&(CMB.n<6||CMB.n%5===0))floater(e.x,e.y-30,"COMBO x"+CMB.n,"#ffd35a");e.dy=.4;e.hp=0;gainXP(Math.round(d.xp*(1+.12*P.ri)*(e.el?1.5:1)*(1+.25*(P.ng|0))*(1+Math.min(CMB.n-1,10)*.05)));const g=Math.round((5+Math.random()*9)*(1+P.ri*.8)*(1+.3*(P.ng|0)))*(e.g?15:1)*(e.el?2:1);spawnDrops(e.x,e.y,g,false);haptic(10);if(e.g)say("A golden slime! Jackpot!");floater(e.x,e.y-14,"+"+Math.max(1,Math.round(g*DF().gold*.75))+"g","#ffd35a");sfx("kill");burst(e.x,e.y,d.col,22,130);smokeP(e.x,e.y,4);if(Math.random()<(e.t==="wolf"?.25:.12)){P.pots++;floater(e.x,e.y-26,"+Potion","#ff8a9a")}onKill(e)}
const BR=[{g:188,m:1,x:400},{g:300,m:1,x:750},{g:450,m:2,x:1100},{g:600,m:2,x:1500},{g:750,m:2,x:2000},{g:975,m:3,x:2600},{g:1200,m:3,x:3300},{g:1500,m:3,x:4200},{g:1950,m:4,x:5400},{g:3000,m:5,x:8000}];
function finishBoss(e){const i=E.indexOf(e);if(i>=0)E.splice(i,1);bossNow=null;if(e.cb)return castBossDone(e);P.best[e.sec?"boss_night":"boss_"+e.bi]=(P.best[e.sec?"boss_night":"boss_"+e.bi]|0)+1;
if(e.sec){found(EGGBY.night);return}
if(e.rm){const i2=P.ri,k2=i2+"_"+e.rm,t2=+(e.rmT||0).toFixed(1),first=!(P.rm[k2]>0),rec=first||t2<P.rm[k2];if(rec)P.rm[k2]=t2;
const md=RMM.find(z=>z.id===e.rm),g2=Math.round((md.g+i2*40)*(first?1:.25)*.75),m2=first?md.m:Math.max(1,md.m>>1),x2=Math.round(BR[i2].x*(first?.5:.12));
P.st.rmc=(P.st.rmc|0)+1;P.gold+=g2;P.mats+=m2;gainXP(x2);notify("Rematch Cleared",e.B.n+" - "+md.n+" - "+t2+"s"+(rec?" - NEW RECORD":""),"#ffd35a");floater(e.x,e.y-30,"+"+g2+"g","#ffd35a");say("Rematch ("+md.n+") cleared in "+t2+"s"+(rec?" - new record!":"")+". +"+g2+"g, +"+m2+" Soul Essence.");save();return}
const rs=P.rs[P.ri],b=BR[P.ri];crystal={x:e.x,y:e.y,t:0};if(!rs.bd){rs.bd=1;rs.q=5;P.gold+=b.g;P.mats+=b.m;P.pt++;gainXP(b.x);floater(e.x,e.y-30,"+"+b.g+"g","#ffd35a");
if(P.ri===5)giveW(PRE[P.c]+"5");if(P.ri===9){giveW(PRE[P.c]+"6");giveA("a5")}
say(e.B.n+" falls! Rewards: +"+b.g+" gold, +"+b.m+" Soul Essence, +1 skill point.")}save()}
function claimCrystal(){const rs=P.rs[P.ri],R=TL();crystal=null;if(rs.cl)return;rs.cl=1;rs.q=6;P.unl=Math.max(P.unl,Math.min(9,P.ri+1));notify("Crystal Restored",R.cr,R.cc);save();chkAch();startOutro()}
