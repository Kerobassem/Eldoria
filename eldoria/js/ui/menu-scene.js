/* Layered pixel fantasy backdrop (480x270), drawn in code. Static layers are painted once. */
(function(){
 const menu=document.getElementById('menu'),W=480,H=270,calm=matchMedia('(prefers-reduced-motion: reduce)');
 const mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},c=mk();c.id='px-scene';c.setAttribute('aria-hidden','true');menu.prepend(c);
 let g=c.getContext('2d');
 const box=(col,x,y,w,h)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)},rnd=i=>{const v=Math.sin(i*91.7)*43758.5;return v-Math.floor(v)};
 const layer=fn=>{const l=mk(),old=g;g=l.getContext('2d');fn();g=old;return l};
 const sky=layer(()=>{const C=['#070a1f','#0e1233','#1a1a48','#2c2260','#4a2c6e','#73397a','#a2507a','#d07a70'];
  C.forEach((col,i)=>{const y=i*26;box(col,0,y,W,H-y);if(i)for(let x=0;x<W;x+=2){box(col,x+(i%2),y-2,1,1);if(x%4===0)box(col,x,y-5,1,1)}});
  for(let i=0;i<170;i++)box(rnd(i)>.85?'#fff':'#8f9ad0',rnd(i+1)*W,rnd(i+2)*130,1,1)});
 function ridge(base,amp,seed,col,lit,snow){let y=base;for(let x=0;x<W;x++){const p=Math.abs((x*.011+seed)%2-1),q=Math.abs((x*.047+seed*3)%2-1);const n=base-p*amp-q*amp*.28;box(col,x,n,1,H);
   if(n<y)box(lit,x,n,1,5);if(snow&&n<base-amp*.72)box('#cfd6ff',x,n,1,2+(x*7)%4);y=n}}
 const windows=[];
 function castle(x,base,keep){
  const tower=(dx,w,h,roof)=>{const l=x+dx,t=base-h;box('#1b1735',l,t,w,h);box('#322b58',l,t,3,h);box('#100d24',l+w-3,t,3,h);
   for(let i=0;i<h*w/34;i++)box(rnd(dx+i)>.5?'#2a2450':'#141028',l+3+rnd(i+dx+7)*(w-9),t+4+rnd(i*3+dx)*(h-8),4,1);
   box('#2f2852',l-2,t,w+4,3);for(let m=-2;m<w+2;m+=5)box('#2f2852',l+m,t-3,3,3);
   if(roof){for(let r=0;r<roof;r++){const half=(w/2+3)*(r+1)/roof;box('#6e2438',l+w/2-half,t-3-roof+r,Math.ceil(half),1);box('#45162c',l+w/2,t-3-roof+r,Math.ceil(half),1)}
    box('#c9a45b',l+w/2,t-roof-13,1,10);windows.push({flag:1,x:l+w/2+1,y:t-roof-13})}
   for(let wy=t+9;wy<base-14;wy+=15)windows.push({x:l+w/2-2,y:wy})};
  tower(0,18,58,20);tower(18,26,34,0);tower(44,28,keep,30);tower(72,26,34,0);tower(98,18,70,22);tower(30,10,keep+14,14);
  box('#0a0818',x+49,base-22,18,22);box('#0a0818',x+52,base-25,12,3);for(let i=0;i<5;i++)box('#4a3a20',x+50+i*4,base-21,1,21)}
 function cliff(x,y,w){for(let r=0;r<H-y;r++){const j=(rnd(r+x)*8)|0;box(r<3?'#2e5540':'#18142c',x-r*.35-j,y+r,w+r*.7+j*2,1);if(r%7===5)box('#262046',x+rnd(r)*w,y+r,14,2)}}
 const far=layer(()=>{ridge(168,82,.3,'#3b2d66','#5a4488',true);ridge(190,56,1.4,'#2a2352','#43366e',false);
  for(let i=0;i<6;i++){const x=196+i*17,h=14+rnd(i)*24;box('#171434',x,190-h,6,h);box('#171434',x-2,190-h,10,3)}box('#171434',196,160,42,4)});
 const set=side=>{windows.length=0;const l=layer(()=>{if(side){cliff(6,196,126);castle(10,197,84);cliff(380,188,92);castle(366,189,70)}else{cliff(160,206,160);castle(182,207,104)}});return{l,w:windows.slice()}};
 const wide=set(true),mid=set(false);
 const front=layer(()=>{for(let i=0;i<70;i++){const x=i<35?rnd(i)*120:360+rnd(i)*120,h=22+rnd(i+9)*30,y=272;box('#050c10',x,y-h,2,h);for(let k=0;k<h-5;k+=4){const s=2+k*.3;box(k%8?'#07141a':'#0b1d22',x+1-s/2,y-h+k,Math.ceil(s),3)}}});
 const DR=[['.....##.........','....####........','...######.......','..##.#####......','........####..##','#..##############','.###########..#.','....##..##......'],
           ['................','................','..............##','..##......######','#..##############','.###########..#.','...########.....','....#####.......']];
 function dragon(x,y,s,t){const f=DR[Math.sin(t*5)>0?0:1];f.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='#')box(j<4?'#5b1f55':'#2a0c2e',x+i*s,y+j*s,s,s)}));box('#ffb040',x+14*s,y+(f===DR[0]?4:3)*s,s,s)}
 function draw(ms){
  const t=ms/1000,intro=!!document.getElementById('px-intro'),S=intro?mid:wide;
  g.drawImage(sky,0,0);
  for(let x=0;x<W;x+=3){g.globalAlpha=.1;box('#5affc8',x,30+Math.sin(x*.03+t*.5)*14,3,22+Math.sin(x*.07-t)*10)}
  for(const[r,a]of[[34,.05],[26,.09],[21,.16]]){g.globalAlpha=a;g.fillStyle='#fff3c4';g.beginPath();g.arc(390,48,r,0,7);g.fill()}
  g.globalAlpha=1;for(let y=-16;y<=16;y++){const w=Math.round(Math.sqrt(272-y*y));box('#f8efc4',390-w,48+y,w*2,1)}
  for(const[a,b,r]of[[384,42,5],[395,53,4],[397,40,2]])box('#d9cc98',a,b,r,r);
  g.globalAlpha=.55;for(let i=0;i<6;i++){const x=(i*107+t*(3+i%3))%(W+90)-70,y=34+rnd(i)*70;box('#3a2f68',x,y,62,4);box('#3a2f68',x+10,y-4,34,4);box('#54447f',x+18,y-6,16,2)}g.globalAlpha=1;
  g.drawImage(far,0,0);dragon((t*14)%620-90,44+Math.sin(t)*7,3,t);dragon(540-(t*9)%640,92,1,t+1);dragon(580-(t*9)%640,80,1,t+2);
  g.drawImage(S.l,0,0);
  for(const w of S.w){if(w.flag){for(let i=0;i<10;i++)box('#d0423c',w.x+i,w.y+Math.sin(t*6+i*.8),1,5-(i>>2));continue}
   const on=Math.sin(t*1.7+w.x*3+w.y)>-.85;g.globalAlpha=.18;box('#ffb040',w.x-2,w.y-2,8,10);g.globalAlpha=1;box(on?'#ffd46a':'#8a6030',w.x,w.y,4,6);box('#3a2410',w.x+2,w.y,1,6)}
  const fx=intro?308:128;box('#3a63a8',fx,212,9,30);for(let i=0;i<16;i++)box('#bfe4ff',fx+(i*3)%8,212+(t*40+i*9)%30,1,4);
  for(let y=240;y<H;y++){const d=y-240;g.drawImage(c,0,238-d*2,W,1,Math.round(Math.sin(t*2+y*.9)*(1+d/10)),y,W,1)}
  g.globalAlpha=.62;box('#0b1438',0,240,W,30);g.globalAlpha=1;for(let i=0;i<34;i++)box('#6f9ae0',(rnd(i)*W+t*7)%W,242+rnd(i+4)*28,4+rnd(i)*7,1);
  g.globalAlpha=.07;for(let i=0;i<9;i++)box('#c8d0ff',(i*83+t*5)%(W+100)-90,214+(i%4)*8,90,6);g.globalAlpha=1;
  g.drawImage(front,0,0);
  for(const[x,y]of[[38,250],[446,244],[92,262]])if(Math.sin(t*.8+x)>-.4){box('#ff4a4a',x,y,2,1);box('#ff4a4a',x+5,y,2,1)}
  for(let i=0;i<26;i++){g.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+i));box('#ffe27a',(rnd(i)*W+Math.sin(t*.5+i)*14+W)%W,170+rnd(i+3)*90+Math.cos(t*.7+i)*8,1,1)}g.globalAlpha=1;
 }
 let last=0;
 function loop(ms){requestAnimationFrame(loop);if(ms-last<50||menu.classList.contains('hide')||calm.matches)return;last=ms;draw(ms)}
 draw(4000);requestAnimationFrame(loop);
 addEventListener('load',()=>draw(4000));addEventListener('px-intro-done',()=>draw(performance.now()));
})();
