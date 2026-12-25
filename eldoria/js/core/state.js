/* ================= GLOBAL STATE ================= */
const keys={},VIL={x:10,y:23},ARE={x:54,y:36};
let hitStop=0,DR=[],SH=[],CH=[],TRAPS=[];const mouse={x:480,y:270,active:false},joy={active:false,id:null,x:0,y:0,mag:0};
let INT=null,QLT=1,CMB={n:0,t:0,best:0};
let map=[],STRUCTS=[],seed=1337,state="menu",chosen="warrior",P=null,E=[],S=[],PR=[],EP=[],HZ=[],ZN=[],BL=[],FX=[],FL=[],LQ=[],crystal=null,cam={x:0,y:0},shake=0,banner={t:0,s:""},dlg=null,T0=0,tm=0,saveT=0,mini=null,GC=null,EO=[],MER=null,merT=40,dayT=60,nightF=0,bossNow=null,NT=[],LUA=null,TR=null,CIN=null,BI=null,ENDS=null,achT=0,Ls=[],kc=[],fade=0,flash=0,SECA=null,COMP=null,nsp=0,musT=0,musI=0,lastSfx={};
const TL=()=>REG[(P&&P.ri)||0];
const hash=(x,y)=>{let h=(x*374761393+y*668265263)^(x<<13);h=(h^(h>>>7))*1274126177;return((h^(h>>>15))>>>0)/4294967295};
function rnd(){seed=seed*16807%2147483647;return(seed-1)/2147483646}
function rr(x,y,w,h,r){ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h)}

/* Auto starts light on touch devices; manual quality overrides are persistent. */
function qualityMode(){const q=SET.quality||'auto';return q==='auto'?((navigator.maxTouchPoints||0)>0?'low':'high'):q}
function veryLowQuality(){return qualityMode()==='verylow'}
function lowQuality(){return qualityMode()==='low'||veryLowQuality()}
function applyQuality(){QLT=veryLowQuality()?.1:lowQuality()?.25:qualityMode()==='medium'?.6:1;if(FX.length>Math.ceil(520*QLT))FX.length=Math.ceil(520*QLT)}
