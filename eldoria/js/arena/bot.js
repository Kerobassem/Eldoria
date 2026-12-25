/* ===== Eldoria Arena: bot brain (no DOM). Used by tools/balance.js now, vs-CPU / training later. =====
   Bot.make(seed,diff) -> {think(sim,slot)} returning an input object. diff: 0 easy, 1 normal, 2 hard. */
(function(root){
const RNG=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const RNG_RANGE={warrior:52,mage:200,ranger:240},ATK_RANGE={warrior:60,mage:380,ranger:420};
const DIFF=[{rx:.55,dodge:.08,block:.06,skill:.5},{rx:.85,dodge:.4,block:.3,skill:.85},{rx:1,dodge:.8,block:.6,skill:1}];
function make(seed,diff,Sim){const S=Sim||root.ArenaSim,rnd=RNG(seed|0),D=DIFF[Math.max(0,Math.min(2,diff|0))],m={last:null,sd:1,sdt:0,dodgeT:0,blkT:0};
 const hitsObs=(x,y,r)=>S.hitsObs(x,y,r);
 const clear=(x0,y0,x1,y1)=>{const d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/8));for(let k=1;k<n;k++){const x=x0+(x1-x0)*k/n,y=y0+(y1-y0)*k/n;for(const o of S.OBS)if(x>o[0]&&x<o[0]+o[2]&&y>o[1]&&y<o[1]+o[3])return false}return true};
 function steer(o,gx,gy){const goal=Math.atan2(gy,gx);let best=null,bs=-9;for(let k=0;k<16;k++){const a=k*Math.PI/8,s=Math.cos(a-goal)-(hitsObs(o.x+Math.cos(a)*30,o.y+Math.sin(a)*30,S.PR+2)?3:0)-(hitsObs(o.x+Math.cos(a)*60,o.y+Math.sin(a)*60,S.PR+2)?.6:0);if(s>bs){bs=s;best=a}}return[Math.cos(best),Math.sin(best)]}
 function think(s,i){
  if(m.last&&rnd()>D.rx)return Object.assign({},m.last,{dash:false,skill:false,ult:false});
  const o=s.p[i],e=s.p[1-i],dx=e.x-o.x,dy=e.y-o.y,d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,ok=clear(o.x,o.y,e.x,e.y),R=RNG_RANGE[o.c]||100,AR=ATK_RANGE[o.c]||100;
  const inp={mx:0,my:0,ax:0,ay:0,atk:false,blk:false,dash:false,skill:false,ult:false};
  m.sdt-=1/30;if(m.sdt<=0){m.sd=rnd()<.5?-1:1;m.sdt=.8+rnd()*1.4}
  let gx=0,gy=0;
  if(!ok){gx=ux;gy=uy}
  else if(d>R+30){gx=ux;gy=uy}
  else if(R>100&&d<R-60){gx=-ux;gy=-uy}
  else{gx=-uy*m.sd;gy=ux*m.sd;if(o.c==='warrior'){gx+=ux*.8;gy+=uy*.8}}
  const st=steer(o,gx,gy);inp.mx=st[0];inp.my=st[1];
  if(ok&&d<=AR)inp.atk=true;
  /* threats: incoming projectiles / melee */
  let threat=false;for(const p of s.pr){if(p.o===i)continue;const px=o.x-p.x,py=o.y-p.y,pd=Math.hypot(px,py),sp=Math.hypot(p.vx||Math.cos(p.a)*400,p.vy||Math.sin(p.a)*400)||400,vx=Math.cos(p.a),vy=Math.sin(p.a);if(pd<150&&(px*vx+py*vy)/pd>.85)threat=true}
  const meleeThreat=e.c==='warrior'&&d<80&&e.cd<.2;
  m.dodgeT-=1/30;m.blkT-=1/30;
  if(threat&&m.dodgeT<=0&&rnd()<D.dodge&&o.dcd<=0){inp.dash=true;inp.mx=-uy*m.sd;inp.my=ux*m.sd;m.dodgeT=.5}
  else if((threat||meleeThreat)&&rnd()<D.block){m.blkT=.35}
  if(m.blkT>0&&o.gd>10){inp.blk=true;inp.atk=false}
  /* skills */
  if(o.scd<=0&&rnd()<D.skill){if(o.c==='warrior'&&d<85&&ok)inp.skill=true;else if(o.c==='mage'&&d<100&&ok)inp.skill=true;else if(o.c==='ranger'&&ok&&d<330)inp.skill=true}
  if(o.sp>=100&&ok){if(o.c==='warrior'&&d<170)inp.ult=true;else if(o.c==='mage'&&d<165)inp.ult=true;else if(o.c==='ranger'&&d<360)inp.ult=true}
  /* gap closer / escape dash */
  if(!inp.dash&&o.dcd<=0){if(o.c==='warrior'&&d>170&&ok)inp.dash=true;else if(R>100&&d<70){inp.dash=true;inp.mx=-ux;inp.my=-uy}}
  m.last=inp;return inp}
 return{think}}
const API={make};if(typeof module!=='undefined'&&module.exports)module.exports=API;else root.ArenaBot=API;
})(typeof window!=='undefined'?window:globalThis);
