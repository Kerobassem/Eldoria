/* Original synthesized themes for the menu and Arena. One scheduler, so only one track can play.
   Story mode keeps its own music: this stays silent there. */
(function(){
 /* bpm, wave, melody and bass in semitones from A3 (null = rest), drum every n steps */
 const T={
  menu:{bpm:76,w:'triangle',m:[0,null,3,7,10,null,7,null,5,null,8,12,7,null,null,null],b:[-12,-16,-19,-14],d:0},
  lobby:{bpm:96,w:'triangle',m:[7,null,5,3,5,null,7,null,3,null,2,0,2,null,null,null],b:[-12,-14,-16,-14],d:8},
  fight:{bpm:132,w:'square',m:[0,0,7,null,8,7,3,null,0,0,10,null,8,7,5,3],b:[-12,-12,-16,-14],d:4},
  result:{bpm:88,w:'triangle',m:[0,4,7,12,null,7,12,null,5,9,12,17,16,null,null,null],b:[-12,-7,-12,-5],d:0}};
 const $=id=>document.getElementById(id),LV=[1,.6,.3,0];
 let lv=0;try{lv=(+localStorage.getItem('px-music')||0)%4}catch(e){}
 let ac,out,next=0,step=0,cur=null;
 function track(){
  if($('rooms')){if(!$('game').hidden)return'fight';if($('lobby').hidden)return'menu';return/^(Winner|Draw)/.test($('msg').textContent)?'result':'lobby'}
  if($('arena')&&$('arena').classList.contains('on')){if($('ar-over')&&$('ar-over').classList.contains('on'))return'result';return $('ar-game')&&$('ar-game').classList.contains('on')?'fight':'lobby'}
  return $('menu').classList.contains('hide')?null:'menu'}
 function note(semi,at,len,wave,vol){const o=ac.createOscillator(),g=ac.createGain();o.type=wave;o.frequency.value=220*Math.pow(2,semi/12);
  g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.001,at+len);o.connect(g).connect(out);o.start(at);o.stop(at+len)}
 setInterval(()=>{
  if(!ac||ac.state!=='running')return;const n=document.hidden?null:track();
  if(n!==cur){cur=n;step=0;if(out){out.disconnect()}out=ac.createGain();out.connect(ac.destination);next=ac.currentTime+.05}
  out.gain.value=LV[lv];if(!cur)return;const t=T[cur],len=30/t.bpm;
  while(next<ac.currentTime+.2){const m=t.m[step%16];if(m!==null)note(m,next,len*1.8,t.w,t.w==='square'?.025:.07);
   if(step%4===0)note(t.b[(step>>2)%4],next,len*3.6,'sine',.09);if(t.d&&step%t.d===0)note(-24,next,.1,'triangle',.18);step++;next+=len}},60);
 const b=document.createElement('button');b.type='button';b.id='px-music';
 const label=()=>b.textContent='Music '+(LV[lv]?LV[lv]*100+'%':'off');label();
 b.style.cssText='position:fixed;left:8px;bottom:8px;z-index:9500;font:14px Pix,monospace;background:#1c2a1c;color:#fff3c4;border:3px solid #c6a45b;padding:6px 8px';
 b.onclick=()=>{lv=(lv+1)%4;label();try{localStorage.setItem('px-music',lv)}catch(e){}b.blur()};
 document.body.append(b);
 setInterval(()=>b.hidden=!track()||track()==='fight',300);
 const wake=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()};
 addEventListener('pointerdown',wake);addEventListener('keydown',wake);
 window.pxMusic={track:()=>cur};
})();
