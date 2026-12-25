/* ================= TRANSITIONS / CINEMATICS ================= */
function trans(fn){if(TR)return;TR={ph:0,t:0,fn}}
function updTR(dt){if(TR.ph===0){TR.t+=dt/.55;if(TR.t>=1){TR.t=1;if(TR.fn)TR.fn();TR.ph=1}}else{TR.t-=dt/.55;if(TR.t<=0)TR=null}}
function chapter(){const R=TL();talk(R.t+": "+R.n,R.story)}
function startIntro(){const rs=P.rs[P.ri];if(!rs.iv){rs.iv=1;CIN={k:"in",t:0,dur:5.4};state="cin";sfx("quest")}else{state="play";say(TL().n+" — "+TL().tag)}}
function goRegion(i){if(i<0||i>9||i>P.unl)return;trans(()=>{saveExp();INT=null;P.ri=i;if(!P.vis.includes(i))P.vis.push(i);populate();placePlayerHome();musI=0;musT=0;state="play";save();startIntro();notify("Region",REG[i].n,"#9fe0ff")})}
function updCin(dt){CIN.t+=dt;updFX(dt);if(CIN.k==="out"){if(CIN.t<3&&Math.random()<.5)burst(P.x+(Math.random()-.5)*60,P.y-20,TL().cc,2,80,-40);if(CIN.t>CIN.dur)endCin()}else if(CIN.t>CIN.dur)endCin()}
function endCin(){const k=CIN.k;CIN=null;if(k==="in"){state="play";chapter()}else{P.vic=0;if(P.ri<9){state="play";goRegion(P.ri+1)}else startEnding()}}
function startOutro(){CIN={k:"out",t:0,dur:4.8,cx:P.x,cy:P.y};P.vic=4.8;state="cin";sfx("win");flash=1}
function startEnding(){P.fl.done=1;const sec=eggN()>=20;if(sec)P.fl.sec=1;ENDS={t:0,pg:0,v:sec?"sec":P.fl.alt?"alt":"std"};state="end";save();chkAch()}

/* ---- New Game+: restart the saga, keep the hero ---- */
function ngPlus(){if(!P||!P.fl.done)return;trans(()=>{TANK=false;garageCache=null;BLOOD=[];saveExp();const k=P,np=newPlayer(k.n,k.c);np.mode=k.mode||"normal";np.guns=k.guns||{};
["disc","cl","xp","gold","pots","pt","mats","owned","eq","aown","aeq","wu","au","hu","du","pw","sk","ss","eggs","ach","st","comps","comp","diff","atk","def","spd","mh","mm","best","fl","g"].forEach(key=>np[key]=k[key]);
np.ng=(k.ng|0)+1;np.hp=np.mh;np.mp=np.mm;np.ri=0;np.unl=0;np.vis=[0];np.rs=REG.map((r,i)=>newRS(i));np.exm={};np.cho={};np.jt=0;
INT=null;P=np;if(np.comp)COMP={x:np.x,y:np.y,t:0};placePlayerHome();populate();musI=0;musT=0;state="cin";CIN={k:"in",t:0,dur:5.4};sfx("quest");save();
notify("New Game+ "+np.ng,"The cycle turns. Foes grow stronger.","#ffd35a");chkAch()})}
