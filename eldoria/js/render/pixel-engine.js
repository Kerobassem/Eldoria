/* ================= PIXEL ART ENGINE =================
   Sprites are authored as ASCII grids (one character = one art pixel), compiled once into
   small canvases with: edge shading on the main colour, a dark baked outline, a glow layer for
   eyes / energy, a white hit-flash silhouette and a red "enraged" eye variant.
   Pure helpers only - no game globals are touched at load time. */
const PXS={};            /* sprite sources  name -> {rows,alt,pal,fps} */
const PXC={};            /* compiled cache */
const PXSC=2;            /* screen pixels per art pixel */
function pxHex(h){h=String(h).replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");return[parseInt(h.slice(0,2),16)||0,parseInt(h.slice(2,4),16)||0,parseInt(h.slice(4,6),16)||0]}
function pxRgb(r,g,b){return"#"+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("")}
function pxMix(a,b,t){const A=pxHex(a),B=pxHex(b);return pxRgb(A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t,A[2]+(B[2]-A[2])*t)}
const pxLit=(c,t)=>pxMix(c,"#ffffff",t),pxDrk=(c,t)=>pxMix(c,"#000000",t);
/* mirror helpers: pxS = even width (each row is the left half), pxM = odd width (row includes the centre column) */
const pxRev=s=>s.split("").reverse().join("");
function pxS(rows){return rows.map(r=>r+pxRev(r))}
function pxM(rows){return rows.map(r=>r+pxRev(r).slice(1))}
/* palette keys
   B L H D S  = main colour: base / light / highlight / dark / deep
   A a g      = accent colour: base / dark / light         (feature colour)
   E e        = glowing eye: base / hot core
   Q q        = glowing energy (flames, lightning, runes)
   W w        = bone / tooth: light / shaded
   R r        = blood red: bright / dark
   M m N      = metal: mid / dark / bright
   Y y        = gold: bright / dark
   k K        = black / soft black
   G          = pure white                                   */
function pxPalette(col,acc,o){const p={B:col,L:pxLit(col,.26),H:pxLit(col,.55),D:pxDrk(col,.3),S:pxDrk(col,.58),
A:acc,a:pxDrk(acc,.42),g:pxLit(acc,.45),E:"#ffb030",e:"#fff1a0",Q:"#ff8a2a",q:"#ffe28a",
W:"#ece4cc",w:"#a79a7c",P:"#3a4aa0",p:"#222c70",T:"#9aa0aa",t:"#6a707c",u:"#cfd4dc",X:"#7a4a2a",x:"#4a2c18",R:"#d01a34",r:"#6a0c1c",M:"#8c93a0",m:"#4a505c",N:"#cdd3dc",Y:"#f0be3c",y:"#8a6418",k:"#0b070e",K:"#261c28",G:"#ffffff"};
if(o)for(const k in o)p[k]=o[k];return p}
const PXGLOW={E:1,e:1,Q:1,q:1};
function pxBuildRows(rows,w){return rows.map(r=>(r.length>=w?r.slice(0,w):r+".".repeat(w-r.length)))}
/* compile one frame of rows -> {n,f,r,eye} canvases */
function pxFrame(rows,pal,colMain,variant){
const h=rows.length,w=Math.max(...rows.map(r=>r.length)),R=pxBuildRows(rows,w),W=w+2,H=h+2,cv=document.createElement("canvas");cv.width=W;cv.height=H;
const g=cv.getContext("2d"),img=g.createImageData(W,H),d=img.data,ev=document.createElement("canvas");ev.width=W;ev.height=H;const eg=ev.getContext("2d"),eimg=eg.createImageData(W,H),ed=eimg.data;
const at=(x,y)=>x<0||y<0||x>=w||y>=h?".":R[y][x];
const solid=ch=>ch!=="."&&ch!==" ";
const rageE=variant==="r";
const outline=pxMix(colMain,"#04020a",.9);
const put=(arr,x,y,hex,a)=>{const i=((y+1)*W+(x+1))*4,c=pxHex(hex);arr[i]=c[0];arr[i+1]=c[1];arr[i+2]=c[2];arr[i+3]=a===undefined?255:a};
for(let y=0;y<h;y++)for(let x=0;x<w;x++){let ch=R[y][x];if(!solid(ch))continue;
 /* auto edge-shading: only the two body colours B (main) and C (second main) */
 if(ch==="B"||ch==="C"){const base=ch==="B"?pal.B:pal.C||pal.B,lit=ch==="B"?pal.L:pal.CL||pal.L,drk=ch==="B"?pal.D:pal.CD||pal.D;
  const tl=!solid(at(x-1,y))||!solid(at(x,y-1)),br=!solid(at(x+1,y))||!solid(at(x,y+1));
  const tl2=!solid(at(x-1,y-1));
  ch=null;let hex=base;if(tl)hex=lit;else if(br)hex=drk;else if(tl2)hex=lit;
  if(variant==="f")hex="#ffffff";put(d,x,y,hex);continue}
 let hex=pal[ch]||"#ff00ff";
 if(rageE&&(ch==="E"))hex="#ff2a2a";if(rageE&&ch==="e")hex="#ffc8b0";
 if(variant==="f")hex=PXGLOW[ch]?"#ffffff":"#f4f4f4";
 put(d,x,y,hex);
 if(PXGLOW[ch])put(ed,x,y,hex)}
/* baked outline (4-neighbour) */
for(let y=-1;y<=h;y++)for(let x=-1;x<=w;x++){if(solid(at(x,y)))continue;
 if(solid(at(x-1,y))||solid(at(x+1,y))||solid(at(x,y-1))||solid(at(x,y+1)))put(d,x,y,variant==="f"?"#d8d8d8":outline)}
g.putImageData(img,0,0);eg.putImageData(eimg,0,0);return{img:cv,eye:ev,w:W,h:H}}
/* compile a sprite: frames = base rows, plus an alternate frame where rows from alt.at downward are replaced */
function pxCompile(name,col,acc,over){
const key=name+"|"+col+"|"+acc+"|"+(over?JSON.stringify(over):"");if(PXC[key])return PXC[key];
const src=PXS[name];if(!src)return null;const pal=pxPalette(col,acc||pxLit(col,.3),Object.assign({},src.pal,over));
if(src.C2&&!pal.C)pal.C=src.C2;if(pal.C&&!pal.CL){pal.CL=pxLit(pal.C,.26);pal.CD=pxDrk(pal.C,.3)}if(pal.C){pal.c=pal.CD||pxDrk(pal.C,.3);pal.h=pal.CL||pxLit(pal.C,.26)}
const frames=[src.rows];if(src.alt){const a=src.rows.slice(0,src.alt.at).concat(src.alt.rows);frames.push(a)}
if(src.alt2){const a=src.rows.slice(0,src.alt2.at).concat(src.alt2.rows);frames.push(a)}
const out={name,fps:src.fps||5,fr:[],ax:src.ax,ay:src.ay,glow:src.glow||pal.E};
for(const rows of frames){const o={};for(const v of["n","f","r"]){const fr=pxFrame(rows,pal,col,v);o[v]=fr.img;if(v==="n"){o.eye=fr.eye;o.w=fr.w;o.h=fr.h}}out.fr.push(o)}
out.w=out.fr[0].w;out.h=out.fr[0].h;PXC[key]=out;return out}
/* draw a compiled sprite with its bottom-centre at (x,y). v = "n" | "f" | "r" */
function pxDrawTo(g,spr,fi,v,x,y,flip,sc,glowAmt){
const f=spr.fr[fi%spr.fr.length],img=f[v]||f.n,S2=sc||PXSC,W=img.width*S2,H=img.height*S2,ox=Math.round((x-W/2)/2)*2,oy=Math.round((y-H)/2)*2;
const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;
if(glowAmt>0&&v!=="f"){g.save();g.shadowColor=spr.glow;g.shadowBlur=glowAmt;
 if(flip){g.translate(ox+W,oy);g.scale(-1,1);g.drawImage(f.eye,0,0,W,H)}else g.drawImage(f.eye,ox,oy,W,H);g.restore()}
if(flip){g.save();g.translate(ox+W,oy);g.scale(-1,1);g.drawImage(img,0,0,W,H);g.restore()}else g.drawImage(img,ox,oy,W,H);
g.imageSmoothingEnabled=sm}
/* composition helpers */
function pxPad(rows,n){return rows.map(r=>".".repeat(n)+r)}
function pxPadR(rows,n){return rows.map(r=>r+".".repeat(n))}
/* overlay a block onto rows at (ox,oy); a space in the block keeps what is underneath, "." carves a transparent pixel */
function pxOv(rows,ox,oy,blk){const o=rows.map(r=>r.split(""));blk.forEach((br,j)=>{const y=oy+j;if(y<0||y>=o.length)return;for(let i=0;i<br.length;i++){const c=br[i];if(c===" ")continue;const x=ox+i;if(x<0||x>=o[y].length)continue;o[y][x]=c}});return o.map(r=>r.join(""))}
const pxFlip=rows=>rows.map(pxRev);
/* stack row blocks vertically (all same width) */
const pxCat=(...a)=>[].concat(...a);
/* pixel painter: build a sprite grid from shapes (ellipses, polygons, lines) at art-pixel resolution.
   a.sym(true) mirrors every following draw across the vertical centre line. */
function pxPaint(w,h,fn){const g=Array.from({length:h},()=>Array(w).fill("."));let sy=false;
const raw=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<w&&y<h)g[y][x]=c};
const put=(x,y,c)=>{raw(x,y,c);if(sy)raw(w-1-Math.round(x),y,c)};
const a={w,h,put,sym(v){sy=v!==false},get(x,y){return x<0||y<0||x>=w||y>=h?".":g[y][x]},
rect(x,y,ww,hh,c){for(let j=0;j<hh;j++)for(let i=0;i<ww;i++)put(x+i,y+j,c)},
ell(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=Math.ceil(cy+ry);y++)for(let x=Math.floor(cx-rx);x<=Math.ceil(cx+rx);x++){const dx=(x-cx)/(rx+.35),dy=(y-cy)/(ry+.35);if(dx*dx+dy*dy<=1)put(x,y,c)}},
line(x0,y0,x1,y1,c,th){th=th||1;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,y=y0+(y1-y0)*i/n;if(th<=1)put(x,y,c);else for(let j=0;j<th;j++)for(let k=0;k<th;k++)put(x+j-(th>>1),y+k-(th>>1),c)}},
poly(pts,c){let mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;for(const p of pts){mnx=Math.min(mnx,p[0]);mxx=Math.max(mxx,p[0]);mny=Math.min(mny,p[1]);mxy=Math.max(mxy,p[1])}
 for(let y=Math.floor(mny);y<=Math.ceil(mxy);y++)for(let x=Math.floor(mnx);x<=Math.ceil(mxx);x++){let ins=false;const px=x+.5,py=y+.5;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const xi=pts[i][0],yi=pts[i][1],xj=pts[j][0],yj=pts[j][1];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))ins=!ins}if(ins)put(x,y,c)}},
txt(x,y,rows){rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){if(r[i]!==" ")put(x+i,y+j,r[i])}})}};
fn(a);return g.map(r=>r.join(""))}
