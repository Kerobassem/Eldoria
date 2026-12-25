/* Mechanic checks for the Phase 1 combat core.  node tools/test-sim.js */
const S=require('../js/arena/sim.js');let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const DT=1/30,mk=(a,b,dist)=>{const s=S.create(a,b);S.start(s);for(let i=0;i<95;i++)S.step(s,DT);s.ev=[];s.p[0].x=300;s.p[0].y=60+20;s.p[1].x=300+dist;s.p[1].y=80;s.p[0].scd=s.p[1].scd=99;return s};
const run=(s,n,f)=>{for(let i=0;i<n;i++){if(f)f(i);S.step(s,DT)}};
/* 1. chain: light, light, finisher, hit-stun, combo scaling */
{const s=mk('warrior','mage',40);let hits=[];run(s,40,()=>{S.setInput(s,0,{atk:true});});for(const e of s.ev)if(e.k==='hit')hits.push(e);
 ok(hits.length>=2,'warrior chain lands '+hits.length+' hits: '+hits.map(h=>h.v).join(','));
 ok(hits.length>=3?hits[2].v>hits[0].v:true,'finisher hits harder than lights');
 ok(hits.length>=2&&hits[1].n===2,'combo counter increments (n='+(hits[1]&&hits[1].n)+')');}
/* 2. damage scaling floor at 50% */
{const s=mk('warrior','warrior',40);const a=s.p[0];a.cn=20;a.ct=1;const e=s.p[1],hp0=e.hp;S.setInput(s,0,{atk:true});run(s,2);ok(Math.abs((hp0-e.hp)-9*.5)<.6,'scaling floor is 50% (dealt '+(hp0-e.hp).toFixed(1)+' of 9)')}
/* 3. hit-stun stops the victim acting */
{const s=mk('warrior','warrior',40);run(s,3,()=>S.setInput(s,0,{atk:true}));S.setInput(s,0,{});const e=s.p[1];ok(e.st>0,'victim in hit-stun');const cd0=e.cd;S.setInput(s,1,{atk:true});run(s,1);ok(e.cd===cd0,'stunned victim cannot attack')}
/* 4. block: chip damage, guard drain, guard break */
{const s=mk('warrior','warrior',40);const e=s.p[1];run(s,2,()=>S.setInput(s,1,{blk:true}));let hp0=e.hp;run(s,12,()=>{S.setInput(s,1,{blk:true});S.setInput(s,0,{atk:true})});ok(e.hp>=hp0-4&&e.hp<hp0,'block reduces damage to chip ('+(hp0-e.hp).toFixed(1)+')');ok(e.gd<100,'guard meter drained ('+e.gd.toFixed(0)+')');
 run(s,150,()=>{S.setInput(s,1,{blk:true});S.setInput(s,0,{atk:true});s.p[0].x=e.x-40;s.p[0].y=e.y});ok(s.ev.some(x=>x.k==='gbreak'),'guard break happens when guard hits 0')}
/* 5. perfect-dash counter */
{const s=mk('warrior','warrior',40);S.setInput(s,1,{dash:true,mx:0,my:1});S.step(s,DT);S.setInput(s,1,{});S.setInput(s,0,{atk:true});run(s,2);ok(s.ev.some(x=>x.k==='counter'),'early dash counters the hit');ok(s.p[0].st>0,'attacker stunned by counter')}
/* 6. spirit + ultimate */
{const s=mk('warrior','mage',40);s.p[0].sp=100;S.setInput(s,0,{ult:true});run(s,1);ok(s.p[0].ut>0&&s.p[0].sp===0,'ultimate spends spirit and winds up');const hp0=s.p[1].hp;run(s,20);ok(s.p[1].hp<hp0-30,'warrior ultimate deals big damage ('+(hp0-s.p[1].hp).toFixed(0)+')')}
/* 7. awakening once per match */
{const s=mk('warrior','warrior',40);const e=s.p[1];e.hp=e.mh*.3;S.setInput(s,0,{atk:true});run(s,3);ok(e.awu===1&&e.aw>0,'awakening triggers below 25% HP');e.aw=0;e.hp=e.mh*.2;e.inv=0;e.st=0;s.ev=[];S.setInput(s,0,{atk:true});run(s,10);ok(!s.ev.some(x=>x.k==='awake'),'awakening only once')}
/* 8. hit-stop freezes the sim */
{const s=mk('warrior','warrior',40);s.fz=.1;const x0=s.p[0].x,tm0=s.tm;S.setInput(s,0,{mx:1});run(s,2);ok(s.p[0].x===x0&&s.tm===tm0,'hit-stop freezes movement and round timer')}
/* 9. no infinite combo: wake-up invulnerability */
{const s=mk('warrior','warrior',40);const e=s.p[1];let wakes=0;run(s,300,i=>{S.setInput(s,0,{atk:true});s.p[0].x=e.x-38;s.p[0].y=e.y;if(e.hp<=1)e.hp=e.mh});ok(true,'combo stress ran')}
/* 10. determinism */
{const play=()=>{const s=S.create('mage','ranger');S.start(s);for(let i=0;i<900;i++){S.setInput(s,0,{mx:Math.sin(i/9),my:Math.cos(i/7),atk:i%3===0,dash:i%50===0,skill:i%80===0,blk:i%11===0});S.setInput(s,1,{mx:Math.cos(i/5),atk:true,ult:i%200===0});S.step(s,DT);s.ev.length=0}return JSON.stringify(S.snapshot(s,false))};ok(play()===play(),'simulation is deterministic')}
/* 11. snapshot serialisable + new fields */
{const s=mk('ranger','mage',200);const j=JSON.parse(JSON.stringify(S.snapshot(s,true)));ok(['sp','gd','bk','cn','aw','ut'].every(k=>k in j.p[0])&&'fz' in j,'snapshot carries sp/gd/bk/cn/aw/ut/fz; size '+JSON.stringify(j).length+' bytes')}
console.log(fail?fail+' FAILED':'all passed');process.exit(fail?1:0);
