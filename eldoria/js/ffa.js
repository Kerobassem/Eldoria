(()=>{const $=id=>document.getElementById(id),S=ArenaSim,g=$('cv').getContext('2d'),COL={warrior:'#e05a4a',mage:'#b36bff',ranger:'#5ac87a'};
const URL_=window.ELDORIA_SERVER?window.ELDORIA_SERVER.replace(/^http/,'ws').replace(/\/$/,''):(location.protocol==='https:'?'wss://':'ws://')+location.host;
let ws;const send=o=>ws&&ws.readyState===1&&ws.send(JSON.stringify(o)),saved=(v)=>{try{if(v===undefined)return sessionStorage.getItem('ffa');v?sessionStorage.setItem('ffa',v):sessionStorage.removeItem('ffa')}catch(e){}};
let you=0,names=[],prev,cur,at=0,keys={};
const show=id=>{['home','lobby','game'].forEach(x=>$(x).hidden=x!==id);$('menu').classList.toggle('hide',id==='game')},el=(tag,text)=>{const e=document.createElement(tag);e.textContent=text;return e};
const MN={ffa:'Free for all',team:'Team vs Team','8v8':'8 vs 8'},TM=['Blue','Red'];let ping=0,code='';
const enter=t=>{$('msg').textContent=t==='quick'?'Searching…':'';cur=null;send({t,name:$('name').value,cls:$('cls').value,code:$('code').value,mode:$('mode').value,max:+$('max').value,mins:+$('mins').value,private:$('private').checked})};
['create','quick','join'].forEach(t=>$(t).onclick=()=>enter(t));['start','team'].forEach(t=>$(t).onclick=()=>send({t}));
$('leave').onclick=()=>{send({t:'leave'});saved('');$('msg').textContent='';show('home')};
$('invite').onclick=()=>{const u=location.origin+location.pathname+'?room='+code;navigator.clipboard?navigator.clipboard.writeText(u).then(()=>$('msg').textContent='Link copied',()=>$('msg').textContent=u):$('msg').textContent=u};
$('code').value=new URLSearchParams(location.search).get('room')||'';
function connect(){ws=new WebSocket(URL_+'/ffa');
ws.onopen=()=>{$('net').textContent='Connected';if(saved())send({t:'resume',token:saved()})};
ws.onclose=()=>{$('net').textContent=$('msg').textContent='Reconnecting…';setTimeout(connect,2000)};
ws.onmessage=e=>{const m=JSON.parse(e.data);
 if(m.t==='token')saved(m.token);
 if(m.t==='gone'){saved('');$('msg').textContent='';show('home')}
 if(m.t==='q'){ping=Date.now()-m.ts;$('net').textContent=`Connected · ping ${ping} ms`}
 if(m.t==='rooms'){const list=m.rooms.filter(r=>!$('filter').value||r.mode===$('filter').value);
  $('rooms').replaceChildren(...list.length?list.map(r=>{const d=el('div',''),b=el('button',r.n<r.max?'Join':'Full');d.className='row';b.disabled=r.n>=r.max;b.onclick=()=>{$('code').value=r.code;enter('join')};d.append(el('span',`${r.name} · ${MN[r.mode]} · ${r.n}/${r.max} · Grove · ${r.playing?'In match':'Waiting'}`),b);return d}):[el('p','No open rooms yet. Create one.')])}
 if(m.t==='err')$('msg').textContent=m.e;
 if(m.t==='closed'){saved('');$('msg').textContent='Room expired';show('home')}
 if(m.t==='start'){you=m.you;prev=cur=null;$('msg').textContent='';show('game')}
 if(m.t==='names')names=m.names;
 if(m.t==='s'){prev=cur||m.s;cur=m.s;at=performance.now()}
 if(m.t==='lobby'){code=m.code;$('rc').textContent=m.code;$('info').textContent=`${m.name} · ${MN[m.mode]} · ${m.players.length}/${m.max}`;
  $('list').replaceChildren(...m.players.map(p=>el('p',p.name+(p.team===null?'':` · ${TM[p.team]}`))));
  $('start').hidden=!m.host;$('start').disabled=m.players.length<2;$('team').hidden=m.mode==='ffa';
  if(!m.playing){if(cur&&cur.ph==='mend'){const t=cur.p[0].tm!==undefined,me=cur.p[you];
     $('msg').textContent=(cur.win<0?'Draw':`Winner: ${t?TM[cur.win]+' team':names[cur.win]}`)+` · You: ${me.k} eliminations, ${me.d} deaths`;$('start').textContent='Rematch'}show('lobby')}}}}
connect();
setInterval(()=>{send({t:'p',ts:Date.now()});if(!$('home').hidden)send({t:'list'})},1500);
const K={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r',KeyJ:'atk',Space:'atk',KeyK:'skill',KeyL:'ult',ShiftLeft:'dash'};
const set=(k,v)=>{if(k)keys[k]=v};onkeydown=e=>set(K[e.code],1);onkeyup=e=>set(K[e.code],0);onblur=()=>keys={};
for(const[k,t]of[['l','◀'],['u','▲'],['d','▼'],['r','▶'],['atk','Hit'],['skill','Skill'],['ult','Ult'],['dash','Dash']]){const b=el('button',t);b.onpointerdown=()=>set(k,1);b.onpointerup=b.onpointerleave=b.onpointercancel=()=>set(k,0);$('pad').append(b)}
setInterval(()=>{if(!$('game').hidden)send({t:'i',mx:(keys.r|0)-(keys.l|0),my:(keys.d|0)-(keys.u|0),atk:keys.atk,skill:keys.skill,ult:keys.ult,dash:keys.dash})},33);
const box=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x|0,y|0,w,h)},text=(t,x,y,c='#fff')=>{g.fillStyle=c;g.fillText(t,x,y)};
function draw(){requestAnimationFrame(draw);if(!cur)return;
 const a=Math.min(1,(performance.now()-at)/66),mix=(p,q)=>p&&Math.abs(q.x-p.x)<60&&Math.abs(q.y-p.y)<60?[p.x+(q.x-p.x)*a,p.y+(q.y-p.y)*a]:[q.x,q.y];
 box('#1d2b1a',0,0,800,480);for(const o of S.OBS)box('#3f5a30',...o);g.font='12px B';g.textAlign='center';
 cur.p.forEach((p,i)=>{if(p.gone||p.hp<=0)return;const[x,y]=mix(prev.p[i],p);
  if(p.tm!==undefined)box(p.tm?'#ff3030':'#3a8cff',x-17,y-17,34,34);if(i===you)box('#ffe28a',x-15,y-15,30,30);box(COL[p.c],x-12,y-12,24,24);box('#fff',x+Math.cos(p.f)*16-3,y+Math.sin(p.f)*16-3,6,6);
  if(p.sw>0)box('#dfe8f0',x+Math.cos(p.f)*40-10,y+Math.sin(p.f)*40-10,20,20);
  box('#000',x-16,y-25,32,5);box('#6de06d',x-16,y-25,32*p.hp/p.mh|0,5);text(names[i]||'',x,y-29)});
 for(const q of cur.pr){const[x,y]=mix(prev.pr.find(z=>z.i===q.i),q);box(q.k==='fire'?'#ff8a3a':'#fff3c4',x-4,y-4,8,8)}
 const t=Math.ceil(cur.tm);text(`${t/60|0}:${String(t%60).padStart(2,'0')}`,400,16,'#ffe28a');g.textAlign='right';
 cur.p.map((p,i)=>({p,i})).filter(o=>!o.p.gone).sort((a,b)=>b.p.k-a.p.k).forEach((o,n)=>text(`${names[o.i]}  ${o.p.k}/${o.p.d}`,790,18+n*14,o.i===you?'#ffe28a':'#fff'));
 g.textAlign='left';if(cur.p[0].tm!==undefined){const k=[0,1].map(t=>cur.p.reduce((n,p)=>n+(p.tm===t?p.k:0),0));text(`Blue ${k[0]}  Red ${k[1]}`,8,18)}text(`${ping} ms`,8,472);const me=cur.p[you];if(me&&me.hp<=0){g.textAlign='center';g.font='20px H';text('Respawn '+me.r,400,240)}}
draw()})();
