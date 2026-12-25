/* Online Arena rooms (free-for-all, teams, 8v8) on the /ffa WebSocket path */
const {WebSocketServer}=require('ws'),S=require('../js/arena/sim.js');
const MODES={ffa:8,team:8,'8v8':16};
module.exports=(srv,duel)=>{
 const wss=new WebSocketServer({noServer:true,maxPayload:2048}),rooms=new Map();
 srv.on('upgrade',(q,sock,head)=>{const path=q.url.split('?')[0],w=path==='/ffa'?wss:path==='/arena'?duel:null;
  if(!w)return sock.destroy();w.handleUpgrade(q,sock,head,ws=>w.emit('connection',ws,q))});
 const send=(ws,o)=>ws.readyState===1&&ws.send(JSON.stringify(o)),cast=(r,o)=>r.pl.forEach(p=>send(p,o));
 const teams=r=>r.mode!=='ffa',count=(r,t)=>r.pl.filter(p=>p.team===t).length;
 const lobby=r=>r.pl.forEach(p=>send(p,{t:'lobby',code:r.code,name:r.name,mode:r.mode,max:r.max,playing:!!r.sim,host:r.pl[0]===p,players:r.pl.map(x=>({name:x.name,team:teams(r)?x.team:null}))}));
 const names=r=>{const n=[];r.pl.forEach(p=>n[p.slot]=p.name);cast(r,{t:'names',names:n})};
 const stop=r=>{clearInterval(r.timer);r.sim=null;r.used=Date.now()};
 const close=r=>{stop(r);clearTimeout(r.auto);rooms.delete(r.code)};
 function leave(ws){const r=ws.room;if(!r)return;ws.room=null;r.pl=r.pl.filter(p=>p!==ws);if(r.sim)S.remove(r.sim,ws.slot);if(r.pl.length)lobby(r);else close(r)}
 function join(ws,r){if(!r)return send(ws,{t:'err',e:'Room not found'});if(r.pl.length>=r.max)return send(ws,{t:'err',e:'Room is full'});
  ws.token=require('crypto').randomUUID();send(ws,{t:'token',token:ws.token});ws.team=count(r,0)<=count(r,1)?0:1;ws.room=r;r.pl.push(ws);
  if(r.sim){ws.slot=S.add(r.sim,ws.cls,ws.team);send(ws,{t:'start',you:ws.slot});names(r)}lobby(r);
  if(r.quick&&!r.sim&&r.pl.length>1&&!r.auto){cast(r,{t:'err',e:'Match starts in 10 seconds'});r.auto=setTimeout(()=>{r.auto=null;r.quick=false;start(r)},10000)}}
 function create(ws,m,quick){let c;do c=Math.random().toString(36).slice(2,6).toUpperCase();while(rooms.has(c));
  const mode=Object.hasOwn(MODES,m.mode)?m.mode:'ffa',cap=MODES[mode];
  const r={code:c,name:ws.name+"'s room",mode,max:Math.min(cap,Math.max(2,m.max|0||cap)),mins:m.mins==3?3:5,pub:quick||!m.private,quick,pl:[],sim:null,used:Date.now()};rooms.set(c,r);join(ws,r)}
 function start(r){if(r.sim||r.pl.length<2||(teams(r)&&!(count(r,0)&&count(r,1))))return;clearTimeout(r.auto);r.auto=null;
  r.sim=S.createFFA(r.pl.map(p=>p.cls),teams(r)?r.pl.map(p=>p.team):null);r.sim.ph='fight';r.sim.tm=r.mins*60;
  r.pl.forEach((p,i)=>{p.slot=i;send(p,{t:'start',you:i})});names(r);let n=0;
  r.timer=setInterval(()=>{S.step(r.sim,1/30);if(++n%2&&r.sim.ph!=='mend')return;cast(r,{t:'s',s:S.snapshot(r.sim,true)});if(r.sim.ph==='mend'){stop(r);lobby(r)}},1000/30)}
 /* rooms left waiting for 10 minutes expire */
 setInterval(()=>{for(const r of rooms.values())if(!r.sim&&Date.now()-r.used>6e5){cast(r,{t:'closed'});r.pl.forEach(p=>p.room=null);close(r)}},30000).unref();
 wss.on('connection',ws=>{let n=0,ts=0;ws.alive=true;ws.on('pong',()=>ws.alive=true);ws.on('error',()=>{});ws.on('close',()=>{const r=ws.room;if(!r)return;if(r.sim&&ws.slot!==undefined)S.setInput(r.sim,ws.slot,{});ws.hold=setTimeout(()=>leave(ws),20000)});
  ws.on('message',buf=>{if(Date.now()-ts>1000){ts=Date.now();n=0}if(++n>90)return;let m;try{m=JSON.parse(buf)}catch(e){return}if(!m)return;const r=ws.room;
   if(m.t==='i'){if(r&&r.sim)S.setInput(r.sim,ws.slot,m)}
   else if(m.t==='p')send(ws,{t:'q',ts:m.ts});
   else if(m.t==='start'){if(r&&r.pl[0]===ws)start(r)}
   else if(m.t==='team'){if(r&&!r.sim&&teams(r)&&count(r,1-ws.team)<Math.ceil(r.max/2)){ws.team=1-ws.team;lobby(r)}}
   else if(m.t==='leave')leave(ws);
   else if(m.t==='resume'){for(const x of rooms.values()){const i=x.pl.findIndex(p=>p.token===m.token);if(i<0)continue;const old=x.pl[i];clearTimeout(old.hold);old.room=null;if(old.readyState===1)old.terminate();
     for(const k of['token','name','cls','team','slot'])ws[k]=old[k];ws.room=x;x.pl[i]=ws;if(x.sim){send(ws,{t:'start',you:ws.slot});names(x)}return lobby(x)}send(ws,{t:'gone'})}
   else if(m.t==='list')send(ws,{t:'rooms',rooms:[...rooms.values()].filter(x=>x.pub).slice(0,30).map(x=>({code:x.code,name:x.name,mode:x.mode,n:x.pl.length,max:x.max,playing:!!x.sim}))});
   else if(['create','join','quick'].includes(m.t)){leave(ws);ws.name=String(m.name||'Player').slice(0,12);ws.cls=Object.hasOwn(S.CLS,m.cls)?m.cls:'warrior';
    if(m.t==='join')return join(ws,rooms.get(String(m.code||'').toUpperCase()));
    const open=m.t==='quick'&&[...rooms.values()].find(x=>x.pub&&x.mode===m.mode&&x.pl.length<x.max);
    if(open)join(ws,open);else create(ws,m,m.t==='quick')}})});
 setInterval(()=>{for(const ws of wss.clients){if(!ws.alive)ws.terminate();else{ws.alive=false;ws.ping()}}},15000).unref()};
