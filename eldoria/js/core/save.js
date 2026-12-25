/* ================= SAVE SYSTEM (v2 with migration) ================= */
function pack(){const p=P;saveExp();return{disc:p.disc||{},mode:p.mode||"normal",guns:p.mode==="insane"?p.guns||{}:{},exm:p.exm,diff:p.diff,v:SAVE_V,n:p.n,c:p.c,g:p.g,x:INT?INT.rx:p.x,y:INT?INT.ry:p.y,hp:p.hp,mp:p.mp,mh:p.mh,mm:p.mm,atk:p.atk,def:p.def,spd:p.spd,characterLevel:p.cl,xp:p.xp,gold:p.gold,pots:p.pots,pt:p.pt,mats:p.mats,regionIndex:p.ri,unl:p.unl,owned:p.owned,eq:p.eq,aown:p.aown,aeq:p.aeq,wu:p.wu,au:p.au,hu:p.hu,du:p.du,sk:p.sk,ss:p.ss,eggs:p.eggs,ach:p.ach,vis:p.vis,fl:p.fl,st:p.st,comps:p.comps,comp:p.comp,cho:p.cho,rs:p.rs,pr:p.pr,rm:p.rm,tut:p.tut,ng:p.ng,best:p.best,bwk:p.bwk,wp:p.wp,wpt:p.wpt,dye:p.dye,title:p.title,trailFx:p.trailFx,lmk:p.lmk,sr:p.sr,pw:p.pw,dayT:dayT,ts:Date.now()}}
const SLOT_N=3,slotKey=i=>"eldoria_save_"+i;
function getSlot(){try{const s=+localStorage.getItem("eldoria_slot")|0;return s>=1&&s<=SLOT_N?s:1}catch(e){return 1}}
function setSlot(i){try{localStorage.setItem("eldoria_slot",""+i)}catch(e){}}
function slotPeek(i){try{const raw=localStorage.getItem(slotKey(i));if(!raw)return null;const d=JSON.parse(raw);if(!d||!CL[d.c])return null;return{mode:d.mode||"normal",n:String(d.n||"Traveler"),c:d.c,cl:d.characterLevel|0||1,ri:d.regionIndex|0,ts:Number.isFinite(d.ts)?d.ts:0,gold:d.gold|0,ng:d.ng|0}}catch(e){return null}}
function firstEmptySlot(){for(let i=1;i<=SLOT_N;i++)if(!slotPeek(i))return i;return 0}
function migrateLegacySlot(){try{const raw=localStorage.getItem(SAVE_KEY);if(raw){if(!localStorage.getItem(slotKey(1)))localStorage.setItem(slotKey(1),raw);localStorage.removeItem(SAVE_KEY);localStorage.setItem("eldoria_slot","1")}}catch(e){}}
let storageWarned=false;
function save(manual){if(!P||P.dead&&!manual)return false;try{localStorage.setItem(slotKey(getSlot()),JSON.stringify(pack()));if(manual)say("Game saved.");return true}catch(e){if(manual)say("Could not save (storage unavailable).");if(!storageWarned){storageWarned=true;notify("Saving unavailable","Browser storage is blocked or full. Progress will not persist.","#ffb49b")}return false}}
/* v1 -> v2: P.lv => regionIndex, P.lvl => characterLevel; weapon index => weapon id; wl => damage upgrade level */
function migrate(d){const c=d.c,pr=PRE[c],lv=clamp(d.lv|0,0,2),wi=d.w|0,idMap=[pr+"0",pr+"1",pr+"2","x1",pr+"4"],eq=idMap[clamp(wi,0,4)];
const owned=[pr+"0"];if(wi>=1)owned.push(pr+"1");if(wi>=2)owned.push(pr+"2");if(wi===3)owned.push("x1");if(wi>=4)owned.push(pr+"4");
const rs=REG.map((r,i)=>newRS(i));for(let i=0;i<lv;i++){Object.assign(rs[i],{q:6,cl:1,bd:1,iv:1})}
Object.assign(rs[lv],{q:clamp(d.q|0,0,6),k:d.k|0,s:d.s|0,iv:1});if(rs[lv].q>=6){rs[lv].cl=1;rs[lv].bd=1}
const o={v:5,n:d.n,c,x:d.x,y:d.y,hp:d.hp,mp:d.mp,mh:d.mh,mm:d.mm,atk:d.atk,def:d.def,characterLevel:d.lvl|0||1,xp:d.xp|0,gold:d.gold|0,pots:d.pots|0,pt:d.pt|0,regionIndex:lv,unl:rs[lv].cl?Math.min(9,lv+1):lv,owned,eq,rs,vis:[...Array(lv+1).keys()],wu:{},dayT:60};
if(d.wl)o.wu[eq]={d:clamp(d.wl|0,0,10),s:0,a:0};return o}
function normalize(d){const n=newPlayer(String(d.n||"Traveler").slice(0,14),d.c),num=(v,df)=>typeof v==="number"&&isFinite(v)?v:df;if(DFS[d.diff])n.diff=d.diff;n.g=d.g==="f"?"f":"m";if(d.exm&&typeof d.exm==="object")for(const k in d.exm)if(typeof d.exm[k]==="string"&&d.exm[k].length<2000)n.exm[k]=d.exm[k];
Object.assign(n,{x:num(d.x,n.x),y:num(d.y,n.y),mh:Math.max(1,num(d.mh,n.mh)),mm:Math.max(0,num(d.mm,n.mm)),atk:num(d.atk,n.atk),def:num(d.def,n.def),spd:num(d.spd,n.spd),cl:Math.max(1,num(d.characterLevel,1)|0),xp:Math.max(0,num(d.xp,0)),gold:Math.max(0,num(d.gold,0)|0),pots:Math.max(0,num(d.pots,0)|0),pt:Math.max(0,num(d.pt,0)|0),mats:Math.max(0,num(d.mats,0)|0),ri:clamp(num(d.regionIndex,0)|0,0,9),unl:clamp(num(d.unl,0)|0,0,9),hu:clamp(num(d.hu,0)|0,0,10),du:clamp(num(d.du,0)|0,0,10),ss:clamp(num(d.ss,0)|0,0,4)});
if((d.v|0)<6){const cp=REG[n.ri].camp;n.x=cp.x*T+16;n.y=(cp.y+2)*T}
n.hp=clamp(num(d.hp,n.mh),1,n.mh);n.mp=clamp(num(d.mp,n.mm),0,n.mm);
if(Array.isArray(d.owned)){n.owned=d.owned.filter(id=>WPD[id]&&(WPD[id].cls===n.c||WPD[id].cls==="any"));if(!n.owned.length)n.owned=[PRE[n.c]+"0"]}
n.eq=n.owned.includes(d.eq)?d.eq:(d.eq===null?null:n.owned[0]);
n.mode=d.mode==="insane"?"insane":"normal";if(n.mode!=="insane"){n.owned=n.owned.filter(id=>!GUNS[id]);if(!n.owned.length)n.owned=[PRE[n.c]+"0"];if(GUNS[n.eq])n.eq=n.owned[0]}n.guns={};if(n.mode==="insane"&&d.guns&&typeof d.guns==='object')for(const id in GUNS){const q=d.guns[id];if(q)n.guns[id]={ammo:clamp(Number.isFinite(q.ammo)?q.ammo|0:GUNS[id].mag,0,GUNS[id].mag),reload:clamp(Number.isFinite(q.reload)?q.reload:0,0,GUNS[id].reload)}};
if(Array.isArray(d.aown)){n.aown=d.aown.filter(id=>ARMD[id]);if(!n.aown.includes("a0"))n.aown.unshift("a0")}n.aeq=(d.aeq===null)?null:n.aown.includes(d.aeq)?d.aeq:"a0";
for(const k of["wu","au","sk","eggs","ach","fl","comps","cho"])if(d[k]&&typeof d[k]==="object")n[k]=d[k];
n.ng=clamp(num(d.ng,0)|0,0,99);
if(d.best&&typeof d.best==="object")for(const k in d.best)if((ET[k]||/^boss_/.test(k))&&isFinite(d.best[k]))n.best[k]=Math.max(0,d.best[k]|0);
n.bwk={};if(d.bwk&&typeof d.bwk==="object")for(const k in d.bwk)if((ET[k]||/^boss_/.test(k))&&d.bwk[k])n.bwk[k]=1;
n.wp=[];if(Array.isArray(d.wp))for(const w of d.wp)if(w&&isFinite(w.x)&&isFinite(w.y)&&typeof WPK==="object"&&WPK[w.k]&&w.ri>=0&&w.ri<REG.length)n.wp.push({x:clamp(w.x|0,0,MW*T),y:clamp(w.y|0,0,MH*T),ri:w.ri|0,k:w.k,n:String(w.n||"").slice(0,24)});
n.wpt=typeof d.wpt==="number"&&d.wpt>=0&&d.wpt<n.wp.length?d.wpt|0:-1;
if(d.st&&typeof d.st==="object")n.st=Object.assign({k:0,bk:0,ns:0,dmg:0,tank:0,crit:0,dth:0,pots:0,rmc:0,cmb:0,pt:0},d.st);
if(Array.isArray(d.vis))n.vis=d.vis.filter(v=>v>=0&&v<10);if(!n.vis.includes(n.ri))n.vis.push(n.ri);
n.comp=d.comp&&n.comps[d.comp]?d.comp:null;
n.pr=[0,1,2,3].map(i=>{const s=Array.isArray(d.pr)?d.pr[i]:null;if(!s||typeof s!=="object")return null;const sks=Array.isArray(s.sk)?s.sk.filter(v2=>Number.isInteger(v2)&&v2>=0&&v2<SK[n.c].length):null;const o={};if(s.w===null)o.w=null;else if(typeof s.w==="string"&&WPD[s.w]&&(!GUNS[s.w]||n.mode==="insane")&&(WPD[s.w].cls===n.c||WPD[s.w].cls==="any"))o.w=s.w;if(s.a===null||typeof s.a==="string"&&ARMD[s.a])o.a=s.a;o.sk=sks&&sks.length===4?sks:null;return o});
n.tut=isFinite(+d.tut)?(+d.tut|0):-1;
n.dye=typeof d.dye==="string"&&/^#[0-9a-f]{6}$/i.test(d.dye)?d.dye:"";n.title=typeof d.title==="string"?d.title.slice(0,24):"";n.trailFx=typeof d.trailFx==="string"&&/^#[0-9a-f]{6}$/i.test(d.trailFx)?d.trailFx:"";
n.pw=[0,0,0];if(Array.isArray(d.pw))d.pw.slice(0,3).forEach((v,i)=>{if(isFinite(v))n.pw[i]=clamp(v|0,0,10)});n.lmk=[0,0,0,0,0,0,0,0,0,0];if(Array.isArray(d.lmk))d.lmk.slice(0,10).forEach((v,i)=>{if(isFinite(v))n.lmk[i]=clamp(v|0,0,15)});
n.sr=[0,0,0,0,0,0,0,0,0,0];if(Array.isArray(d.sr))d.sr.slice(0,10).forEach((v,i)=>{if(isFinite(v))n.sr[i]=clamp(v|0,0,15)});
n.rm={};if(d.rm&&typeof d.rm==="object")for(const k in d.rm)if(/^\d+_(normal|hard|challenge)$/.test(k)&&isFinite(d.rm[k])&&d.rm[k]>0)n.rm[k]=+d.rm[k];
if(Array.isArray(d.rs))d.rs.slice(0,10).forEach((r,i)=>{if(r&&typeof r==="object")Object.assign(n.rs[i],{q:clamp(r.q|0,0,6),k:r.k|0,s:r.s|0,cl:r.cl?1:0,bd:r.bd?1:0,iv:r.iv?1:0});if(r&&Array.isArray(r.sq))r.sq.slice(0,2).forEach((s,j)=>{if(s)n.rs[i].sq[j]={p:s.p|0,d:s.d?1:0}})});
for(let i=0;i<n.ri;i++)n.unl=Math.max(n.unl,i);n.unl=Math.max(n.unl,n.ri);
n.disc={};if(d.disc&&typeof d.disc==='object')for(const spec of DISC[n.c])n.disc[spec[0]]=clamp(Number.isFinite(d.disc[spec[0]])?d.disc[spec[0]]|0:0,0,spec[3]);dayT=num(d.dayT,60);return n}
const W3={w_rusty:"w0",w_moon:"w1",w_fire:"w2",w_ice:"w3",w_dual:"w4",w_dragon:"w5",w_crystal:"w6",m_appr:"m0",m_fire:"m1",m_ice:"m2",m_light:"m3",m_shadow:"m4",m_arcane:"m5",m_heart:"m6",r_wood:"r0",r_hunt:"r1",r_fire:"r2",r_ice:"r3",r_cross:"r4",r_dragon:"r5",r_crystal:"r6",s_whisker:"x1",s_vael:"x3",s_aegis:"x2"};
const A3={a_tunic:"a0",a_chain:"a2",a_frost:"a3",a_dragon:"a4",a_shadow:"a4",a_heart:"a5"};
const S3={w_heavy:"heavy",w_whirl:"whirl",w_berserk:"berserk",w_shield:"shield",w_crit:"crit",m_fireball:"fireball",m_icestorm:"icestorm",m_lightning:"bolt",m_manareg:"mregen",m_arcexp:"arcane",r_multi:"multi",r_poison:"poison",r_explosive:"explo",r_critaim:"aim",r_rapid:"rapid"};
const E3={eg_01:"cat",eg_02:"dev",eg_03:"jester",eg_04:"wfall",eg_05:"cave",eg_06:"dragon",eg_07:"konami",eg_08:"tree",eg_09:"lib",eg_10:"night",eg_11:"legend",eg_12:"buried",eg_13:"ghost",eg_14:"sky",eg_15:"merch",eg_16:"final",eg_17:"nohit",eg_18:"wisp",eg_19:"mirror"};
/* import a save written by the handheld edition (v3) */
function migrateV3(d){const num=(v,df)=>typeof v==="number"&&isFinite(v)?v:df,c=d.c,reg=clamp(num(d.regionIndex,0)|0,0,9),rs=REG.map((r,i)=>newRS(i));
const claimed=Array.isArray(d.claimed)?d.claimed:[],cho={};claimed.forEach(id=>{const m=/^boss_(\d)$/.exec(id);if(m){const i=+m[1];Object.assign(rs[i],{bd:1,cl:1,q:6,iv:1})}else if(/^chest_/.test(id))cho[id]=1});
const cur=rs[reg];if(!cur.cl){cur.q=clamp(num(d.questStage,cur.q)|0,0,6);cur.k=num(d.kills,0)|0;cur.s=num(d.crates,0)|0}cur.iv=1;
const owned=(d.weapons||[]).map(w=>W3[w]).filter(Boolean),wu={};if(d.weaponUpgrades)for(const k in d.weaponUpgrades){const id=W3[k],u=d.weaponUpgrades[k];if(id&&u)wu[id]={d:clamp(u.dmg|0,0,10),s:clamp(u.spd|0,0,5),a:clamp(u.spec|0,0,3)}}
const aown=(d.armors||[]).map(a=>A3[a]).filter(Boolean),au={};if(d.armorUpgrades)for(const k in d.armorUpgrades){const id=A3[k];if(id)au[id]=clamp(d.armorUpgrades[k]|0,0,5)}
const sk={};if(d.skills)for(const k in d.skills){const id=S3[k];if(id)sk[id]=clamp(d.skills[k]|0,0,3)}
const eggs={};(d.secrets||[]).forEach(s=>{if(E3[s])eggs[E3[s]]=1});
const comps={};(d.companions||[]).forEach(s=>{if(s==="dragon")comps.drake=1;if(s==="wisp")comps.wisp=1});
const ul=Array.isArray(d.unlockedRegions)?d.unlockedRegions:[0];
return{v:5,n:d.n,c,x:d.x,y:d.y,hp:d.hp,mp:d.mp,mh:d.mh,mm:d.mm,atk:d.baseAtk,def:d.baseDef,spd:d.baseSpd,characterLevel:d.characterLevel,xp:Math.min(num(d.xp,0),need(Math.max(1,d.characterLevel|0))-1),gold:d.gold,pots:d.pots,pt:d.skillPoints,mats:d.shards,regionIndex:reg,unl:clamp(Math.max(reg,...ul),0,9),owned,eq:W3[d.equippedWeapon],aown,aeq:A3[d.equippedArmor],wu,au,sk,eggs,comps,comp:comps.drake?"drake":comps.wisp?"wisp":null,rs,cho,vis:[...new Set([...ul,reg])],st:{k:num(d.stats&&d.stats.kills,0)|0,bk:num(d.stats&&d.stats.bosses,0)|0,ns:0},dayT:60}}
function load(sl){try{const raw=localStorage.getItem(slotKey(sl||getSlot()));if(!raw)return null;let d=JSON.parse(raw);if(!d||!CL[d.c]||typeof d.x!=="number")return null;
const backup=t=>{try{const bk=slotKey(sl||getSlot())+"_"+t+"_backup";if(!localStorage.getItem(bk))localStorage.setItem(bk,raw)}catch(e){}};
if(d.v===1){backup("v1");d=migrate(d)}else if(d.v===3&&d.equippedWeapon!==undefined){backup("v3");d=migrateV3(d)}else if(d.v===2){backup("v2")}else if(d.v===4){backup("v4")}else if(d.v===5){backup("v5")}else if(d.v!==SAVE_V)return null;
return d}catch(e){return null}}
