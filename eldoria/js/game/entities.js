/* ================= ENTITIES ================= */
function mk(t,p,el){const d=ET[t],g=t==="slime"&&Math.random()<.06,k=el?1.6:1,ngm=1+.5*(P.ng|0),H=Math.round(d.hp*k*(1+.04*P.ri)*DF().ehp*ngm);return{lv:1+3*P.ri+2*(P.ng|0)+(el?2:0),g,t,el:!!el,x:p.x,y:p.y,hx:p.x,hy:p.y,hp:g?H*2:H,mx:g?H*2:H,df:d.def,r:d.r,cd:Math.random()*1.5,fl:0,ph:Math.random()*6,st:"idle",ax:0,wu:0,dy:0,sl:0,bn:0,bd:0,pn:0,pd:0,bt:0,bh:d.bh||"",dd:0,ddx:0,ddy:0,lz:0,atk:d.atk*(el?1.25:1)*ngm*(1+.05*P.ri)}}
function mkBoss(B,i,p,sec){const ngm=1+.5*(P.ng|0);return{lv:3+3*P.ri+2*(P.ng|0),t:"boss",B,bi:i,sec:!!sec,x:p.x,y:p.y,hx:p.x,hy:p.y,hp:Math.round(B.hp*DF().ehp*ngm*1.24),mx:Math.round(B.hp*DF().ehp*ngm*1.24),df:B.def,r:B.r,atk:B.atk*1.05*(1+.4*(P.ng|0)),ph:1,wk:0,wkh:0,eng:false,intro:0,tr:0,sc:1,cdA:1.5,at:null,q:[],qt:0,end:0,fl:0,ph0:Math.random()*6,dy:0,dsh:null,last:"",st:"idle",ax:0,wu:0,sl:0,bn:0,pn:0,bt:0,ms:0}}
function populate(){if(INT&&INT.ri!==P.ri)INT=null;if(INT)return popInterior();const R=TL(),rs=P.rs[P.ri];genMap();placeEggs();buildHamlets();buildGround();expInit();E=[];S=[];PR=[];EP=[];HZ=[];ZN=[];BL=[];FX=[];FL=[];LQ=[];crystal=null;MER=null;RM=null;merT=30+Math.random()*30;bossNow=null;nsp=0;BI=null;DR=[];SH=[];CH=[];
const el=P.ri===9;[[R.en[0],10,11],[R.en[1],6,18],[R.en[2],5,26]].forEach(([t,n,m])=>{n=Math.round(n*DF().den);for(let i=0;i<n;i++)E.push(mk(t,spot(m),el))});
const bp={x:ARE.x*T+16,y:ARE.y*T+16};if(!rs.cl&&rs.q<5)E.push(mkBoss(BOS[P.ri],P.ri,bp));else if(rs.q===5&&!rs.cl)crystal={x:bp.x,y:bp.y,t:0};
if(rs.bd)RM={x:bp.x,y:bp.y+40};
for(let i=rs.s;i<5;i++)S.push(spot(9));
Ls=[{x:VIL.x*T+16,y:VIL.y*T,r:150,c:"#ffd98a"},{x:ARE.x*T+16,y:ARE.y*T,r:170,c:R.cc}];
{const mid=R.wp[0];clearCircle(mid.x,mid.y,2);SH.push({x:(VIL.x-3)*T+16,y:(VIL.y+1)*T+16,cd:0,camp:true},{x:mid.x*T+16,y:(mid.y-2)*T+16,cd:0,camp:false});
for(let i=0;i<4;i++){const pt=spot(11),id="chest_"+P.ri+"_"+i;CH.push({id,x:pt.x,y:pt.y,op:!!P.cho[id]})}
P.cape.forEach(c=>{c.x=P.x;c.y=P.y})}
TRAPS=[];{const nt=3+Math.min(5,P.ri);for(let i=0;i<nt;i++){const pt=spot(9);TRAPS.push({x:pt.x,y:pt.y,ph:"idle",t:1+Math.random()*2.5,k:TL().wk==="lava"?"geyser":"spike"})}}
if(rs.q===2&&rs.s>=5)rs.q=P.ri?4:3;if(COMP)COMP={x:P.x,y:P.y,t:0};spawnWild()}
function placePlayerHome(){P.x=VIL.x*T+16;P.y=(VIL.y+2)*T}
