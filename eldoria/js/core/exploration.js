/* Fog of war: remembered explored area */
/* ---- exploration memory (fog of war) ---- */
let EXA=null,EXC=null,EXX=null,FGC=null,FGX=null;
function expInit(){EXA=new Uint8Array(MW*MH);EXC=document.createElement("canvas");EXC.width=MW;EXC.height=MH;EXX=EXC.getContext("2d");FGC=document.createElement("canvas");FGC.width=MW;FGC.height=MH;FGX=FGC.getContext("2d");FGX.fillStyle=INT?"#000":"rgba(0,0,0,.9)";FGX.fillRect(0,0,MW,MH);
const s=P.exm&&P.exm[INT?"keep_"+P.ri:P.ri];if(s){try{const b=atob(s);for(let i=0;i<EXA.length;i++)if((b.charCodeAt(i>>3)>>(i&7))&1)expMark(i%MW,i/MW|0,1)}catch(e){}}}
function expMark(x,y,quiet){const i=y*MW+x;if(EXA[i])return;EXA[i]=1;EXX.fillStyle="#fff";EXX.fillRect(x,y,1,1);FGX.clearRect(x,y,1,1)}
function expUpdate(){if(!EXA||!P)return;const cx=P.x/T|0,cy=P.y/T|0,R=6;for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=MW||y>=MH||dx*dx+dy*dy>R*R+2)continue;expMark(x,y)}if(!INT)lmkDisco(cx,cy)}
/* Phase 8: landmark discovery, persisted as a per-region bitfield (1 castle, 2 obelisk, 4 dock, 8 merchant) */
function lmkDisco(cx,cy){if(!P.lmk)P.lmk=[0,0,0,0,0,0,0,0,0,0];let b=P.lmk[P.ri]|0;const near=(x,y)=>Math.hypot(x-cx,y-cy)<=6;
if(!(b&1)){const c=STRUCTS.find(s=>s.kind==="castle");if(c&&near(c.x+(c.w>>1),c.y+(c.h>>1)))b|=1}
if(!(b&2)&&ARE&&near(ARE.x,ARE.y))b|=2;
if(!(b&4)&&STRUCTS.some(s=>s.kind==="dock"&&near(s.x,s.y)))b|=4;
if(!(b&8)&&MER&&near(MER.x/T|0,MER.y/T|0))b|=8;
if(b!==(P.lmk[P.ri]|0)){P.lmk[P.ri]=b;save()}}
function saveExp(){if(!EXA||!P)return;const n=Math.ceil(EXA.length/8),a=new Array(n).fill(0);for(let i=0;i<EXA.length;i++)if(EXA[i])a[i>>3]|=1<<(i&7);let s="";for(let i=0;i<n;i++)s+=String.fromCharCode(a[i]);P.exm=P.exm||{};P.exm[INT?"keep_"+P.ri:P.ri]=btoa(s)}
