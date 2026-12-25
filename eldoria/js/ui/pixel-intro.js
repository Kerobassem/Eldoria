(function(){
 const make=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e};
 const intro=make('div');intro.id='px-intro';
 const start=make('button','START');
 intro.append(make('b','ELDORIA'),make('i','THE HEART CRYSTAL'),start,make('small','PRESS ANY KEY'));
 document.body.append(intro);document.body.classList.add('px-intro-on');start.focus();
 function done(){
  intro.remove();document.body.classList.remove('px-intro-on');removeEventListener('keydown',done);dispatchEvent(new Event('px-intro-done'));
  const f=make('div');f.id='px-fade';document.body.append(f);setTimeout(()=>f.remove(),240);
 }
 addEventListener('keydown',done);intro.addEventListener('pointerup',done);
})();
