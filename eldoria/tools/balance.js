/* Bot-vs-bot balance matrix.  node tools/balance.js [--n 200] [--diff 2] [--sim path/to/sim.js] [--classes warrior,mage,ranger]
   Prints win% of the ROW class against the COLUMN class (draws count half). Sides alternate each match. */
const path=require('path'),a=process.argv.slice(2),opt=(k,d)=>{const i=a.indexOf('--'+k);return i>=0?a[i+1]:d};
const Sim=require(path.resolve(opt('sim',path.join(__dirname,'../js/arena/sim.js'))));
const Bot=require('../js/arena/bot.js');
const N=+opt('n',200),DIFF=+opt('diff',2),CL=opt('classes',Object.keys(Sim.CLS).join(',')).split(',');
const DT=1/30,MAXSTEPS=30*60*10;
function play(c0,c1,seed){const s=Sim.create(c0,c1);Sim.start(s);const b=[Bot.make(seed*2+1,DIFF,Sim),Bot.make(seed*2+2,DIFF,Sim)];let n=0;
 while(s.ph!=='mend'&&n++<MAXSTEPS){if(s.ph==='fight'){Sim.setInput(s,0,b[0].think(s,0));Sim.setInput(s,1,b[1].think(s,1))}Sim.step(s,DT);s.ev.length=0}
 return{win:s.ph==='mend'?s.win:-2,t:n*DT,w:s.w.slice()}}
const res={};let seed=1,tot=0,cnt=0;
for(const x of CL){res[x]={};for(const y of CL){let w=0,dr=0,tmax=0;
 for(let k=0;k<N;k++){const flip=k&1,r=flip?play(y,x,seed++):play(x,y,seed++);tot+=r.t;cnt++;
  if(r.win<0)dr++;else if((r.win===0)!==!!flip)w++}
 res[x][y]={pct:(w+dr/2)/N*100,dr}}}
const pad=(s,n)=>String(s).padEnd(n);
console.log('sim:',opt('sim','js/arena/sim.js'),' matches/pairing:',N,' bot diff:',DIFF,' avg match length: '+(tot/cnt).toFixed(0)+'s');
console.log(pad('row beats col',16)+CL.map(c=>pad(c,10)).join(''));
let bad=0;for(const x of CL){console.log(pad(x,16)+CL.map(y=>{const p=res[x][y].pct;if(x!==y&&(p<40||p>60))bad++;return pad(p.toFixed(0)+'%'+(res[x][y].dr?'*':''),10)}).join(''))}
console.log('(* = some draws)   pairings outside 40-60%:',bad/2);
