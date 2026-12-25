/* ================= PLAYER / PROGRESSION ================= */
const need=l=>Math.floor(60*Math.pow(l,1.45));
const curW=()=>GUNS[P.eq]&&P.mode!=="insane"?FIST:WPD[P.eq]||FIST;
const WU=id=>P.wu[id]||(P.wu[id]={d:0,s:0,a:0});
const wAtk=w=>w.id?w.a+WU(w.id).d*(2+w.r):0;
const wSp=w=>w.id?w.sp*(1-.06*WU(w.id).s):1;
const wAb=w=>w.id?1+.4*WU(w.id).a:1;
const armA=()=>ARMD[P.aeq]||null;
const totDef=()=>P.def+(armA()?armA().d+2*(P.au[P.aeq]||0):0);
const PWN=["Strength","Speed","Light radius"];const pwL=i=>(P.pw&&P.pw[i])|0;
const totAtk=()=>P.atk+wAtk(curW())+4*pwL(0);
const critCh=()=>{const w=curW();return Math.min(.75,.12+(w.fx.crit||0)*wAb(w)+(w.id?.02*WU(w.id).a:0)+(P.sk.crit||P.sk.aim||0)*.06)};
const critMul=()=>1.9+.15*(P.sk.crit||P.sk.aim||0);
function newRS(i){return{q:i?1:0,k:0,s:0,cl:0,bd:0,iv:0,sq:[{p:0,d:0},{p:0,d:0}]}}
function newPlayer(n,c,g){const d=CL[c],pr=PRE[c],startingHP=Math.round(d.hp*.6);return{n,c,g:g==="f"?"f":"m",x:VIL.x*T+16,y:(VIL.y+2)*T,hp:startingHP,mh:startingHP,mp:d.mp,mm:d.mp,atk:d.atk,def:d.def,spd:d.spd,cl:1,xp:0,gold:10,pots:2,pt:0,mats:0,ri:0,unl:0,owned:[pr+"0"],eq:pr+"0",aown:["a0"],aeq:"a0",wu:{},au:{},hu:0,du:0,sk:{},ss:0,eggs:{},ach:{},vis:[0],fl:{},st:{k:0,bk:0,ns:0,dmg:0,tank:0,crit:0,dth:0,pots:0,rmc:0,cmb:0,pt:0},comps:{},comp:null,cho:{},exm:{},diff:"medium",pr:[null,null,null,null],rm:{},tut:0,cape:[{x:0,y:0},{x:0,y:0},{x:0,y:0}],rs:REG.map((r,i)=>newRS(i)),
lu:0,fx:1,fy:0,cd:0,inv:0,dash:0,walk:0,mv:false,sw:0,sa:0,dead:false,dt:0,jz:0,jv:0,run:0,shield:0,bers:0,rapid:0,vic:0,hf:0,spin:0,scd:{},sflip:0,trail:[],ng:0,best:{},bwk:{},wp:[],wpt:-1,dye:"",title:"",trailFx:"",lmk:[0,0,0,0,0,0,0,0,0,0],sr:[0,0,0,0,0,0,0,0,0,0],pw:[0,0,0],cc:0,cct:0}}
function giveW(id){if(GUNS[id]&&P.mode!=="insane")return;const w=WPD[id];if(!w)return;if(!P.owned.includes(id)){P.owned.push(id);notify("New Weapon!",w.n+" ("+RAR[w.r].n+")",RAR[w.r].c);sfx("upgrade");const cur=curW();if(w.id&&(!cur.id||wAtk(w)>wAtk(cur))&&(w.cls===P.c||w.cls==="any")){P.eq=id;}}else{P.gold+=150;say("Duplicate "+w.n+" converted to 150 gold.")}save()}
function giveA(id){const a=ARMD[id];if(!a||P.aown.includes(id))return;P.aown.push(id);P.aeq=id;notify("New Armor!",a.n+" ("+RAR[a.r].n+")",RAR[a.r].c);sfx("upgrade");save()}
function setComp(id){P.comp=id;COMP=id?{x:P.x,y:P.y,t:0}:null}
/* XP is banked experience, never automatic stats or healing. Pay the camp trainer. */
function gainXP(n){P.xp+=n;floater(P.x,P.y-30,"+"+n+" XP","#b6d6ff");if(P.xp>=need(P.cl)&&!P.trainHint){P.trainHint=1;say("Training ready. Return to the camp merchant to buy your next level.")}save()}
function nearTrainer(){return !INT&&!P.dead&&Math.hypot(P.x-(VIL.x+3)*T-16,P.y-VIL.y*T)<90}
const trainingCost=()=>25+15*(P.cl-1);
function buyTraining(){if(!nearTrainer())return say("Return to the camp merchant to buy upgrades.");if(P.xp<need(P.cl))return say("Earn more XP before buying your next level.");if(!pay(trainingCost()))return;P.xp-=need(P.cl);P.cl++;P.pt++;P.mh+=15;P.mm+=8;P.atk+=3;P.def++;P.hp=Math.min(P.mh,P.hp+15);P.mp=Math.min(P.mm,P.mp+8);P.trainHint=0;P.lu=1;LUA={t:3,l:P.cl};sfx("level");say("Training bought: +15 HP, +8 MP, +3 attack, +1 defense, +1 skill point.");save()}

/* Class disciplines are paid at the camp merchant and saved per hero. */
const DISC={
warrior:[['edge','Sword edge','+8% sword damage per rank',3,45],['tempo','Sword tempo','6% faster sword swings per rank',3,55],['reach','Long sweep','+7 sword reach per rank',3,60],['ember','Ember blade','Sword hits burn foes',1,100],['frost','Frost edge','Sword hits slow foes',1,110],['guard','Sword guard','8% less damage taken per rank while holding a sword',3,65]],
ranger:[['flight','Swift arrows','+15% arrow speed per rank',3,40],['triple','Triple shot','Basic bow attacks fire three arrows at 55% damage each',1,100],['ember','Fire arrows','Basic arrows burn targets',1,85],['venom','Poison arrows','Basic arrows poison targets',1,90],['power','Broadhead arrows','+10% bow damage per rank',3,45],['pierce','Piercing arrows','Arrows pierce one extra target per rank',2,70]],
mage:[['power','Spell focus','+10% staff damage per rank',3,45],['tempo','Quick incantation','6% faster staff casts per rank',3,55],['ember','Fire incantation','Staff bolts burn targets',1,90],['frost','Frost incantation','Staff bolts slow targets',1,90],['chain','Storm incantation','Staff hits arc to one nearby foe per rank',2,110],['thrift','Mana inscription','Basic staff casts cost one less mana per rank',3,55]]};
const discipline=id=>P&&P.disc?(P.disc[id]|0):0;
function classWeapon(w=curW()){return !!w.id&&!GUNS[w.id]&&(w.cls===P.c||w.cls==='any')}
function disciplineCost(d){return d[4]*(discipline(d[0])+1)}
function buyDiscipline(id){if(!nearTrainer())return say('Return to the camp merchant to buy upgrades.');const d=DISC[P.c].find(d=>d[0]===id);if(!d||discipline(id)>=d[3])return;if(!pay(disciplineCost(d)))return;if(!P.disc)P.disc={};P.disc[id]=discipline(id)+1;sfx('upgrade');save()}
