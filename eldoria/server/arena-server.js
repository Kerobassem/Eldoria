/* Eldoria Arena server: serves the game files AND hosts online 1v1 matches.
   Run:  node server/arena-server.js   (PORT env var optional, default 3000)
   The server is authoritative: clients only send inputs, the server runs the simulation. */
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const {WebSocketServer}=require('ws');
const Sim=require('../js/arena/sim.js');
const ROOT=path.resolve(__dirname,'..'),PORT=+process.env.PORT||3000;
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.json':'application/json','.md':'text/plain; charset=utf-8','.ico':'image/x-icon'};
const BLOCK=/^\/(server|node_modules|package(-lock)?\.json)(\/|$)/;
const srv=http.createServer((req,res)=>{
 if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);return res.end()}
 let u;try{u=decodeURIComponent(req.url.split('?')[0])}catch(e){res.writeHead(400);return res.end()}
 if(u==='/healthz'){res.writeHead(200);return res.end('ok')}
 if(u.endsWith('/'))u+='index.html';
 const f=path.join(ROOT,path.normalize(u));
 if(!f.startsWith(ROOT+path.sep)||BLOCK.test(u)){res.writeHead(403);return res.end('Forbidden')}
 fs.readFile(f,(err,data)=>{if(err){res.writeHead(404);return res.end('Not found')}
  res.writeHead(200,{'Content-Type':MIME[path.extname(f).toLowerCase()]||'application/octet-stream','Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:data)})});
const wss=new WebSocketServer({noServer:true,maxPayload:2048});
require('./ffa')(srv,wss);
const rooms=new Map();let queue=null;
const TICK=1/30;
function code(){const a='ABCDEFGHJKLMNPQRSTUVWXYZ';for(;;){let c='';for(let i=0;i<4;i++)c+=a[Math.random()*a.length|0];if(!rooms.has(c))return c}}
const send=(ws,o)=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(o))};
const cleanGen=g=>g==='f'?'f':'m';
const cleanName=n=>String(n||'Player').replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,12)||'Player';
function lobbyMsg(r){return{t:'lobby',code:r.code,names:r.pl.map(p=>p?p.name:null),cls:r.cls,gen:r.gen,ready:r.ready}}
function bcast(r,o){for(const p of r.pl)if(p)send(p.ws,o)}
function newRoom(pub){const r={pub:!!pub,code:code(),pl:[null,null],cls:['warrior','warrior'],gen:['m','f'],ready:[false,false],sim:null,timer:null,tick:0};rooms.set(r.code,r);return r}
function seat(r,ws,name){const i=r.pl[0]?1:0;r.pl[i]={ws,name};ws.room=r;ws.slot=i;send(ws,{t:'joined',code:r.code,slot:i});bcast(r,lobbyMsg(r));return i}
function stopRoom(r){if(r.timer){clearInterval(r.timer);r.timer=null}r.sim=null}
function startMatch(r){stopRoom(r);r.sim=Sim.create(r.cls[0],r.cls[1]);Sim.start(r.sim);r.tick=0;
 bcast(r,{t:'start',names:r.pl.map(p=>p.name),gen:r.gen,theme:Math.floor(Math.random()*10)});
 r.timer=setInterval(()=>{const s=r.sim;if(!s)return;Sim.step(s,TICK);r.tick++;
  if(r.tick%2===0)bcast(r,{t:'s',s:Sim.snapshot(s,true)});
  if(s.ph==='mend'){bcast(r,{t:'s',s:Sim.snapshot(s,true)});stopRoom(r);r.ready=[false,false];bcast(r,lobbyMsg(r))}},TICK*1000)}
function leave(ws){if(queue===ws)queue=null;const r=ws.room;if(!r)return;ws.room=null;
 const o=r.pl[1-ws.slot];stopRoom(r);rooms.delete(r.code);if(o){o.ws.room=null;send(o.ws,{t:'left'})}}
wss.on('connection',ws=>{ws.alive=true;ws.room=null;ws.n=0;ws.ts=Date.now();
 ws.on('pong',()=>ws.alive=true);
 ws.on('message',buf=>{
  const now=Date.now();if(now-ws.ts>1000){ws.ts=now;ws.n=0}if(++ws.n>90)return;   /* flood guard */
  let m;try{m=JSON.parse(buf)}catch(e){return}if(!m||typeof m.t!=='string')return;
  const r=ws.room;
  switch(m.t){
  case 'p':send(ws,{t:'q',ts:m.ts});break;
  case 'list':send(ws,{t:'rooms',rooms:[...rooms.values()].filter(x=>x.pub&&!x.sim&&x.pl[0]&&!x.pl[1]).slice(0,20).map(x=>({code:x.code,name:x.pl[0].name,cls:x.cls[0],gen:x.gen[0]}))});break;
  case 'create':if(r)leave(ws);{const rm=newRoom(m.pub);ws.name=cleanName(m.name);seat(rm,ws,ws.name);rm.cls[0]=Sim.CLS[m.cls]?m.cls:'warrior';rm.gen[0]=cleanGen(m.g);bcast(rm,lobbyMsg(rm))}break;
  case 'join':{if(r)leave(ws);const rm=rooms.get(String(m.code||'').toUpperCase().slice(0,4));
   if(!rm){send(ws,{t:'err',e:'noroom'});break}if(rm.pl[0]&&rm.pl[1]){send(ws,{t:'err',e:'full'});break}
   ws.name=cleanName(m.name);const i=seat(rm,ws,ws.name);rm.cls[i]=Sim.CLS[m.cls]?m.cls:'warrior';rm.gen[i]=cleanGen(m.g);bcast(rm,lobbyMsg(rm))}break;
  case 'quick':{if(r)leave(ws);ws.name=cleanName(m.name);const cls=Sim.CLS[m.cls]?m.cls:'warrior';
   if(queue&&queue!==ws&&queue.readyState===1){const q=queue;queue=null;const rm=newRoom();seat(rm,q,q.name);rm.cls[0]=q.qcls;rm.gen[0]=q.qgen;seat(rm,ws,ws.name);rm.cls[1]=cls;rm.gen[1]=cleanGen(m.g);rm.ready=[true,true];bcast(rm,lobbyMsg(rm));startMatch(rm)}
   else{queue=ws;ws.qcls=cls;ws.qgen=cleanGen(m.g);send(ws,{t:'queued'})}}break;
  case 'cancel':if(queue===ws){queue=null;send(ws,{t:'cancelled'})}else if(r)leave(ws);break;
  case 'cls':if(r&&!r.sim&&Sim.CLS[m.c]){r.cls[ws.slot]=m.c;r.ready[ws.slot]=false;bcast(r,lobbyMsg(r))}break;
  case 'gen':if(r&&!r.sim){r.gen[ws.slot]=cleanGen(m.g);bcast(r,lobbyMsg(r))}break;
  case 'ready':if(r&&!r.sim){r.ready[ws.slot]=!!m.v;bcast(r,lobbyMsg(r));if(r.pl[0]&&r.pl[1]&&r.ready[0]&&r.ready[1])startMatch(r)}break;
  case 'i':if(r&&r.sim)Sim.setInput(r.sim,ws.slot,m);break;
  case 'leave':leave(ws);break;
  }});
 ws.on('close',()=>leave(ws));ws.on('error',()=>{})});
setInterval(()=>{for(const ws of wss.clients){if(!ws.alive){ws.terminate();continue}ws.alive=false;try{ws.ping()}catch(e){}}},15000);
srv.listen(PORT,'0.0.0.0',()=>{
 console.log('\n  ELDORIA ARENA server running\n');
 console.log('  This computer:  http://localhost:'+PORT);
 for(const l of Object.values(os.networkInterfaces()))for(const a of l||[])if(a.family==='IPv4'&&!a.internal)console.log('  Same Wi-Fi (phones): http://'+a.address+':'+PORT);
 console.log('\n  Different networks: deploy this folder to a Node host (Render, Railway, Fly...) or run a tunnel, then share the https link.\n')});
