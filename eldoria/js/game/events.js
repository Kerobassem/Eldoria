/* ================= Phase 6: deterministic region events ================= */
/* Seed-derived scheduled events driven off the existing dayT clock: no save
   data, same schedule for everyone. Banner + notify on start, a temporary
   gameplay modifier while active, and a screen-space visual. */
const REVT={
1:{id:"aurora",n:"Aurora Veil",d:25,banner:"The aurora dances overhead. Mana flows freely!"},
4:{id:"tide",n:"Tide Surge",d:25,banner:"The tide surges! The water mends and carries you."},
5:{id:"meteor",n:"Meteor Shower",d:25,banner:"A meteor shower lights the valley sky!"}};
function evState(){if(!P||INT)return null;const ev=REVT[P.ri];if(!ev)return null;
const cyc=600,off=hash(P.ri*13+7,91)*cyc,d=(dayT+off)%cyc;return d<ev.d?{ev,p:d/ev.d}:null}
let evWas=false;
function evUpdate(dt){if(!P||state!=="play"){evWas=false;return}
const s=evState();
if(s&&!evWas){notify("Region Event",s.ev.n,"#ffd35a");say(s.ev.banner);sfx("quest")}
evWas=!!s;
if(!s)return;
if(s.ev.id==="aurora")P.mp=Math.min(P.mm,P.mp+3*dt);
else if(s.ev.id==="tide"&&swimAt(P.x,P.y))P.hp=Math.min(P.mh,P.hp+1.5*dt);
else if(s.ev.id==="meteor"&&Math.random()<dt*2){shake=Math.max(shake,.15);const mx=P.x+(Math.random()-.5)*600,my=P.y+(Math.random()-.5)*400;if(free(mx,my,8,1))burst(mx,my,"#ff8a3a",16,140,-60)}}
function evRender(){const s=evState();if(!s)return;
if(s.ev.id==="aurora"){ctx.save();ctx.globalAlpha=.35*(1-Math.abs(s.p*2-1));for(let i=0;i<3;i++){ctx.fillStyle=["#4affc8","#6a9aff","#c86aff"][i];ctx.beginPath();for(let x=0;x<=VW;x+=40)ctx.lineTo(x,40+i*36+Math.sin(x*.008+tm*(0.6+i*.2)+i*2)*22);for(let x=VW;x>=0;x-=40)ctx.lineTo(x,78+i*36+Math.sin(x*.008+tm*(0.6+i*.2)+i*2)*22);ctx.closePath();ctx.fill()}ctx.restore()}
else if(s.ev.id==="meteor"){ctx.save();for(let i=0;i<5;i++){const sp=hash(i,7)*.5+.5,t=(tm*sp+hash(i,13)*7)%4;if(t>1.2)continue;const mx2=(hash(i,29)*VW+t*500)%(VW+300)-150,my2=20+t*260+hash(i,31)*80;ctx.strokeStyle="rgba(255,"+(180+(hash(i,5)*60|0))+",80,"+(0.8-t*.5)+")";ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(mx2,my2);ctx.lineTo(mx2-34,my2-52);ctx.stroke()}ctx.restore();ctx.lineWidth=1}
else if(s.ev.id==="tide"){ctx.save();ctx.globalAlpha=.12+.08*Math.sin(tm*2);ctx.fillStyle="#4ac8ff";for(let i=0;i<6;i++){const bx=(hash(i,11)*VW+tm*30)%VW,by=VH-60-hash(i,17)*120;ctx.beginPath();ctx.arc(bx,by-Math.sin(tm*2+i)*8,4+hash(i,3)*5,0,6.28);ctx.fill()}ctx.restore()}}
