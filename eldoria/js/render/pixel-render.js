/* ================= PIXEL RENDER: plugs the pixel sprites into the existing draw pipeline =================
   Loaded after polish.js. Replaces drawEnemy / drawPlayer0 / drawPlayer and adds pxBossDraw (hooked in drawBoss).
   Gameplay, hitboxes, saves and controls are untouched. Unknown enemy types fall back to the old vector art. */
const _pxOldEnemy=drawEnemy,_pxOldPlayer0=drawPlayer0;
const PXFLY={fly:1};
function pxEnemySpr(e,d){const src=PXS[e.t];if(!src)return null;const gold=e.g;return pxCompile(e.t,gold?"#ffd35a":d.col,d._ft&&d._ft[0]?d._ft[0][1]:undefined,gold?{A:"#fff2a0"}:undefined)}
drawEnemy=function(e){const d=ET[e.t],spr=pxEnemySpr(e,d);if(!spr)return _pxOldEnemy(e);
const f=P.x>e.x?1:-1,r=d.r,b=Math.sin(tm*6+e.ph),x=e.x-cam.x,y=e.y-cam.y,dk=e.dy>0?e.dy/.4:1,fl=e.fl>0,lo=e.hp<e.mx*.35,fly=!!d.fly;
ctx.save();ctx.translate(Math.round(x),Math.round(y));
if(e.el){ctx.strokeStyle=`rgba(255,80,120,${.5+.3*Math.sin(tm*6)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r+9,0,6.28);ctx.stroke();ctx.lineWidth=1}
const sw=spr.w*PXSC*.42;softShadow(0,r*.7+(fly?12:2),Math.max(sw,8)*dk,r*.42*dk);
if(e.dy>0){ctx.globalAlpha=Math.max(0,dk);ctx.scale(1+(1-dk)*.5,dk);ctx.translate(0,(1-dk)*10)}
if(e.wu>0&&((tm*14)|0)%2){ctx.fillStyle="#ff4a3a";ctx.font="bold 16px Georgia";ctx.textAlign="center";ctx.fillText("!",0,-spr.h*PXSC-4)}
let ox=e.ax>0?f*5:0,oy=fly?-10+b*3:0;if(e.lz>0)oy-=Math.sin((1-e.lz)*3.1416)*20;if(fl){ox+=(Math.random()-.5)*3;oy+=(Math.random()-.5)*3}
if(DF().scare>=1&&!e.g&&e.dy<=0){ctx.fillStyle="rgba(12,5,16,.5)";const nS=5+(DF().scare>=2?2:0),rr2=spr.w*PXSC*.38;for(let i=0;i<nS;i++){const a=i/nS*6.283+tm*.6+e.ph;ctx.beginPath();ctx.moveTo(Math.cos(a)*rr2*.8,Math.sin(a)*rr2*.8);ctx.lineTo(Math.cos(a+.22)*rr2*(1.25+.1*Math.sin(tm*3+i)),Math.sin(a+.22)*rr2*1.2);ctx.lineTo(Math.cos(a-.22)*rr2,Math.sin(a-.22)*rr2);ctx.fill()}}
if(d.sh==="ghost"||e.t==="shade"||e.t==="echo")ctx.globalAlpha=Math.min(ctx.globalAlpha,e.t==="firec"||e.t==="lightc"?1:.88);
const fi=(((tm*spr.fps+e.ph*3)|0)%spr.fr.length+spr.fr.length)%spr.fr.length,feet=r*.8+(fly?-4:0)+oy;
const glow=QLT>=.5?5+3*Math.sin(tm*4+e.ph):0;
pxDrawTo(ctx,spr,fi,fl?"f":lo?"r":"n",ox,feet,f<0,PXSC,glow);
if(e.st==="wind"){ctx.strokeStyle="rgba(255,80,60,"+(.5+.4*Math.sin(tm*20))+")";ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,feet-spr.h,spr.w*PXSC*.5,0,6.28);ctx.stroke();ctx.lineWidth=1}
const cy=feet-spr.h*PXSC*.5;
if(lo){ctx.fillStyle="rgba(255,30,30,"+(.1+.07*Math.sin(tm*14))+")";ctx.beginPath();ctx.arc(0,cy,spr.w*PXSC*.45,0,6.28);ctx.fill();if(DF().scare>=1&&Math.random()<.1&&FX.length<500*QLT)FX.push({x:e.x+(Math.random()-.5)*r,y:e.y,vx:0,vy:20,l:.5,c:"#a01018",s:2,g:120})}
if(e.bn>0&&Math.random()<.4&&FX.length<500*QLT)FX.push({x:e.x+(Math.random()-.5)*10,y:e.y-4,vx:0,vy:-30,l:.4,c:"#ff8a2a",s:2,g:-10});
if(e.sl>0){ctx.strokeStyle="#aee8ff";ctx.beginPath();ctx.arc(0,cy,spr.w*PXSC*.45,0,6.28);ctx.stroke()}
if(e.pn>0){ctx.fillStyle="rgba(120,255,90,.3)";ctx.beginPath();ctx.arc(0,cy,spr.w*PXSC*.4,0,6.28);ctx.fill()}
ctx.restore();ctx.globalAlpha=1;
const top=feet-spr.h*PXSC;
if(!e.dy&&Math.hypot(P.x-e.x,P.y-e.y)<200)tx("Lv "+e.lv,x,y+top-8,"#e0cda8",9,"center");
if(!e.dy&&e.hp<e.mx){ctx.fillStyle="#000a";ctx.fillRect(x-16,y+top-4,32,4);ctx.fillStyle=e.el?"#e04a8a":"#c44";ctx.fillRect(x-16,y+top-4,32*e.hp/e.mx,4)}};

/* ---------------- bosses ---------------- */
function pxBossDraw(e,r,f){const B=e.B;let bi=BOS.indexOf(B),name,over;
if(bi<0){name="boss8";over={E:"#bfe0ff",A:"#8a9aff",g:"#dfe8ff"}}else name="boss"+bi;
const src=PXS[name];if(!src)return false;
const spr=pxCompile(name,src.col,src.acc,over);const hpf=e.hp/e.mx,v=e.fl>0?"f":(hpf<.4||e.ph>=3)?"r":"n";
const sc=PXSC*Math.max(.6,e.sc||1),fi=((tm*spr.fps)|0)%spr.fr.length;
if(typeof drawHorror==="function")drawHorror(e,r,false);
const pulse=QLT>=.5?10+5*Math.sin(tm*4)+(e.ph-1)*4:0;
pxDrawTo(ctx,spr,fi,v,0,r*.95,f<0&&false,sc,pulse);
if(e.ph>=2&&QLT>=.5){ctx.save();ctx.globalCompositeOperation="lighter";ctx.fillStyle="rgba(255,60,40,"+(.05+.04*Math.sin(tm*5))*e.ph+")";ctx.beginPath();ctx.arc(0,r*.95-spr.h*sc*.5,spr.w*sc*.42,0,6.28);ctx.fill();ctx.restore()}
if(typeof drawHorror==="function")drawHorror(e,r,true);
if(e.ph===3&&DF().scare>=1&&Math.random()<.5&&FX.length<500*QLT)FX.push({x:e.x+(Math.random()-.5)*r,y:e.y+r*.2,vx:0,vy:30,l:.6,c:"#a01018",s:3,g:140});
return true}

/* ---------------- weapon pixelizer: renders vector weapon art into a 2px grid with 3 alpha levels ---------------- */
const PW=document.createElement("canvas");PW.width=PW.height=80;const pwx=PW.getContext("2d",{willReadFrequently:true});
function pxFilter(x,y,fn){const real=ctx,ox=Math.round(x/2)*2-80,oy=Math.round(y/2)*2-80;pwx.setTransform(1,0,0,1,0,0);pwx.clearRect(0,0,80,80);pwx.setTransform(.5,0,0,.5,-ox*.5,-oy*.5);ctx=pwx;try{fn()}finally{ctx=real}
pwx.setTransform(1,0,0,1,0,0);const id=pwx.getImageData(0,0,80,80),d=id.data;for(let i=3;i<d.length;i+=4){const a=d[i];d[i]=a<70?0:a<175?140:255}pwx.putImageData(id,0,0);
const sm=ctx.imageSmoothingEnabled;ctx.imageSmoothingEnabled=false;ctx.drawImage(PW,ox,oy,160,160);ctx.imageSmoothingEnabled=sm}
const _pxDW=drawWeapon;drawWeapon=function(x,y,a,p,W){pxFilter(x,y,()=>_pxDW(x,y,a,p,W))};

/* ---------------- hero ---------------- */
function pxLine(pts,w,col,edge){ctx.fillStyle=edge;for(const pass of[1,0]){ctx.fillStyle=pass?edge:col;const ww=pass?w+2:w;for(let s=0;s<pts.length-1;s++){const a=pts[s],b=pts[s+1],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2));for(let i=0;i<=n;i++){const px=a[0]+(b[0]-a[0])*i/n,py=a[1]+(b[1]-a[1])*i/n;ctx.fillRect(Math.round((px-ww/2)/2)*2,Math.round((py-ww/2)/2)*2,ww,ww)}}}}
drawPlayer0=function(){if(TANK)return _pxOldPlayer0();
const p=P,x=p.x-cam.x,y0=p.y-cam.y,y=y0-p.jz,vic=p.vic>0,bob=vic?-Math.abs(Math.sin(tm*8))*5:p.mv?Math.sin(p.walk*14)*(p.run>.8?3:2):Math.sin(tm*2)*.8,A=armA(),cls=p.c,ag=Math.atan2(p.fy,p.fx),W=curW();
const flick=p.inv>0&&(tm*20|0)%2;if(flick)ctx.globalAlpha=.45;
for(const t of p.trail){ctx.globalAlpha=t.t*1.4;ctx.fillStyle=p.trailFx||CL[cls].col;ctx.fillRect(Math.round(t.x-cam.x-6),Math.round(t.y-cam.y-14),12,20)}ctx.globalAlpha=flick?.45:1;
if(p.lu>0){p.lu-=.02;ctx.strokeStyle=`rgba(255,226,138,${p.lu})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,(1-p.lu)*70,0,6.28);ctx.stroke();ctx.lineWidth=1}
if(p.bers>0){ctx.fillStyle=`rgba(255,60,40,${.18+.1*Math.sin(tm*12)})`;ctx.beginPath();ctx.arc(x,y-6,22,0,6.28);ctx.fill()}
if(p.shield>0){ctx.strokeStyle=`rgba(110,180,255,${.6+.2*Math.sin(tm*8)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y-6,20,0,6.28);ctx.stroke();ctx.lineWidth=1}
if(p.rapid>0&&Math.random()<.3&&FX.length<500*QLT)FX.push({x:p.x+(Math.random()-.5)*16,y:p.y-8,vx:0,vy:-30,l:.4,c:"#ffd35a",s:2,g:0});
if(A&&A.r>=4){ctx.fillStyle=`rgba(${A.r===5?"255,106,168":"216,80,58"},.18)`;ctx.beginPath();ctx.arc(x,y-6,17,0,6.28);ctx.fill()}
/* cape, pixel-snapped */
{const c=p.cape;if(c.some(q=>!Number.isFinite(q.x+q.y)||Math.hypot(q.x-p.x,q.y-p.y)>100))for(const q of c){q.x=p.x;q.y=p.y}
const cc=p.dye||(cls==="warrior"?"#7a231c":cls==="mage"?"#28367a":"#234d20");pxLine([[x,y-8+bob],[c[1].x-cam.x,c[1].y-cam.y-8],[c[2].x-cam.x,c[2].y-cam.y-4]],8,cc,"#140a0a")}
/* body */
const lean=p.run>.8?Math.round(p.fx)*2:0,fem=p.g==="f",sp=heroSprite(cls,fem,p.aeq);
let fi=0;if(p.mv&&!vic){const s=Math.sin(p.walk*14);fi=s>.35?1:s<-.35?2:0}
const by=Math.round((y+bob*.5)/2)*2,bx=Math.round((x+lean)/2)*2;
pxDrawTo(ctx,sp,fi,"n",bx,by+13,false,PXSC,0);
/* eyes follow the aim */
{const W2=sp.w*PXSC,ox=bx-W2/2,oy=by+13-sp.h*PXSC,ey=oy+(HERO_EYES.y+1)*PXSC,dir=p.fx>.25?1:p.fx<-.25?0:-1;
for(const ex0 of[HERO_EYES.x1,HERO_EYES.x2]){const ex=ox+(ex0+1)*PXSC;ctx.fillStyle="#ffffff";ctx.fillRect(ex,ey,4,2);ctx.fillStyle="#1d1a20";ctx.fillRect(ex+(dir===1?2:0),ey,2,2)}}
if(cls==="mage"){ctx.save();ctx.shadowColor="#7ef0ff";ctx.shadowBlur=8;ctx.fillStyle="rgba(126,240,255,"+(.5+.3*Math.sin(tm*4))+")";ctx.fillRect(bx-2,by+13-sp.h*PXSC+(17+1)*PXSC,4,4);ctx.restore()}
if(vic){pxFilter(x,y,()=>{ctx.strokeStyle="#f1c9a0";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x-7,y-8+bob);ctx.lineTo(x-12,y-24+bob);ctx.moveTo(x+7,y-8+bob);ctx.lineTo(x+12,y-24+bob);ctx.stroke();ctx.lineWidth=1;ctx.fillStyle=W.c||"#fff";ctx.fillRect(x+10,y-40+bob,3,18)})}
else if(p.spin>0)drawWeapon(x+lean,y-4+bob,tm*28,p,W);
else drawWeapon(x+lean,y-4+bob,ag,p,W);
ctx.strokeStyle="rgba(235,208,137,.22)";ctx.beginPath();ctx.arc(x,y-4,26,ag-.25,ag+.25);ctx.stroke();
if(p.hf>0){ctx.globalAlpha=p.hf*2;ctx.fillStyle="#ff3a3a";ctx.beginPath();ctx.arc(x,y-8,13,0,6.28);ctx.fill();ctx.globalAlpha=1}
if(p.dash>0){ctx.fillStyle="#cfe8ff55";ctx.beginPath();ctx.ellipse(x-p.fx*14,y-p.fy*14,10,12,0,0,6.28);ctx.fill()}
ctx.globalAlpha=1};
/* the polish layer's outline buffer is skipped for the hero: sprites carry their own baked outline */
(function(){const sh=[10,11,4.5];const inner=function(){const sw=P.swm,x=P.x-cam.x,y=P.y-cam.y;if(sw){ctx.save();ctx.beginPath();ctx.rect(x-60,y-90,120,90+3+Math.sin(tm*5)*1.5);ctx.clip()}drawPlayer0();if(sw){ctx.restore();ctx.strokeStyle="rgba(200,235,255,.7)";ctx.lineWidth=2;for(let i=0;i<2;i++){const k=((tm*1.3+i*.5)%1);ctx.globalAlpha=1-k;ctx.beginPath();ctx.ellipse(x,y+5,10+k*14,3.5+k*5,0,0,6.28);ctx.stroke()}ctx.globalAlpha=1;ctx.fillStyle="rgba(120,190,255,.28)";ctx.beginPath();ctx.ellipse(x,y+5,12,4,0,0,6.28);ctx.fill();ctx.lineWidth=1}
else if(P.gl){ctx.strokeStyle="rgba(230,245,255,.5)";ctx.beginPath();ctx.moveTo(x-P.vx*.06,y+9-P.vy*.06);ctx.lineTo(x,y+9);ctx.stroke()}};
drawPlayer=function(){if(TANK){const x=P.x-cam.x,y=P.y-cam.y;softShadow(x,y+sh[0],sh[1],sh[2]);return inner()}const x=P.x-cam.x,y=P.y-cam.y;softShadow(x,y+sh[0],sh[1]-(P.jz||0)*.1,sh[2]);inner()}})();

/* ---------------- whole-world pixelation: the world layer is drawn at half resolution and upscaled
   with nearest-neighbour, so terrain, trees, buildings, NPCs, critters and effects all share the 2px art grid.
   Lighting, weather and the HUD stay full-resolution. Text drawn in the world is replayed crisp on top. ---------------- */
const PXHB=document.createElement("canvas");PXHB.width=VW/2;PXHB.height=VH/2;const PXHC=PXHB.getContext("2d");
let PXB=false,PXREAL=null;const PXTXT=[];
PXHC.fillText=function(t,x,y){PXTXT.push({t:String(t),x,y,f:this.font,c:this.fillStyle,a:this.textAlign,g:this.globalAlpha,m:this.getTransform(),d:this.direction,s:0})};
PXHC.strokeText=function(){};
function pxBegin(){if(PXB)return;PXREAL=ctx;PXB=true;cam.x=Math.round(cam.x/2)*2;cam.y=Math.round(cam.y/2)*2;PXHC.setTransform(1,0,0,1,0,0);PXHC.globalAlpha=1;PXHC.globalCompositeOperation="source-over";PXHC.clearRect(0,0,VW/2,VH/2);PXHC.fillStyle="#0b100b";PXHC.fillRect(0,0,VW/2,VH/2);PXHC.setTransform(.5,0,0,.5,0,0);PXHC.save();PXTXT.length=0;ctx=PXHC}
function pxEnd(zm){if(!PXB)return;PXB=false;PXHC.restore();ctx=PXREAL;ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.imageSmoothingEnabled=false;ctx.drawImage(PXHB,0,0,VW,VH);
for(const q of PXTXT){const m=q.m;ctx.setTransform(m.a*2,m.b*2,m.c*2,m.d*2,m.e*2,m.f*2);ctx.font=q.f;ctx.fillStyle=q.c;ctx.textAlign=q.a;ctx.globalAlpha=q.g;ctx.direction=q.d;ctx.fillText(q.t,q.x,q.y)}
ctx.restore();ctx.imageSmoothingEnabled=true;ctx.save();ctx.scale(zm,zm)}
