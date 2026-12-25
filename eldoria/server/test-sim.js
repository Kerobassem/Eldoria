// node server/test-sim.js : 8-player free-for-all smoke test
const S=require('../js/arena/sim.js'),assert=require('assert');
const C=['warrior','mage','ranger'],s=S.createFFA(Array.from({length:8},(_,i)=>C[i%3]));
s.p.forEach(o=>assert(!S.hitsObs(o.x,o.y,S.PR),'bad spawn'));
S.start(s);s.tm=300;
for(let t=0;t<30*310;t++){s.p.forEach((o,i)=>S.setInput(s,i,{atk:1,skill:t%90===0,ult:1,mx:Math.sin(t/40+i),my:Math.cos(t/55+i)}));S.step(s,1/30);S.snapshot(s,true)}
assert.strictEqual(s.ph,'mend');assert(s.p.some(o=>o.deaths>0));
console.log('OK',s.p.map(o=>o.kills+'/'+o.deaths).join(' '));
const t=S.createFFA(Array.from({length:16},(_,i)=>C[i%3]),Array.from({length:16},(_,i)=>i%2));t.p.forEach(o=>assert(!S.hitsObs(o.x,o.y,S.PR),'bad spawn'));t.ph='fight';
for(let n=0;n<9100&&t.ph==='fight';n++){t.p.forEach((o,i)=>S.setInput(t,i,{atk:1,mx:Math.sin(n/40+i),my:Math.cos(n/55+i)}));S.step(t,1/30)}
assert.strictEqual(t.ph,'mend');console.log('16-player teams OK, winner',t.win);
