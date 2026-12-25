/* ================= HELPERS ================= */
function say(s){banner={t:4,s:uiText(s)}}
function notify(a,s,c){NT.push({t:4.2,a:uiText(a),s:uiText(s||""),c:c||"#ffe28a"});if(NT.length>5)NT.shift()}
function floater(x,y,s,c){if(FL.length<40)FL.push({x,y,s,c,t:1})}
function burst(x,y,c,n,sp=90,g=120){for(let i=0;i<n&&FX.length<520*QLT;i++){const a=Math.random()*6.283,v=Math.random()*sp;FX.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-20,l:.5+Math.random()*.5,c,s:2+Math.random()*2,g})}}
function ring(x,y,c,r,t=.5){FX.length<520*QLT&&FX.push({k:"ring",x,y,c,r,l:t,t0:t})}
function later(t,f){LQ.push({t,f})}

/* camera zoom cycle (1x / 1.3x / 1.6x) */
function cycZoom(){const zs=[1,1.3,1.6];let i=zs.indexOf(SET.zm||1);SET.zm=zs[(i+1)%zs.length];saveSet();say("Zoom: "+Math.round(SET.zm*100)+"%");sfx("equip")}

/* cartoon smoke puffs */
function smokeP(x,y,n,c){for(let i=0;i<n&&FX.length<520*QLT;i++)FX.push({k:"smoke",x:x+(Math.random()-.5)*12,y:y+(Math.random()-.5)*8,vx:(Math.random()-.5)*14,vy:-18-Math.random()*16,g:-8,l:.5+Math.random()*.3,t0:.8,c:c||"#cfd4dc",s:4+Math.random()*4})}

function impactFx(x,y,c,critical){if(FX.length>=520*QLT)return;FX.push({k:'impact',x,y,vx:0,vy:0,g:0,c:critical?'#ffd478':c||'#fff',l:critical?.2:.13,t0:critical?.2:.13,s:critical?24:15,a:Math.random()*6.283})}
