/* Authored map layouts and fixed secret positions */
/* ---------- authored map layouts (from the handheld edition) ---------- */
const LAY=[
{lay:"river_forest",camp:{x:9,y:12},bp:{x:57,y:38},wp:[{x:28,y:15},{x:36,y:34}],sh:"#4c8a64",br:"#785230"},
{lay:"mountain_pass",camp:{x:9,y:39},bp:{x:58,y:9},wp:[{x:24,y:25},{x:46,y:23}],sh:"#9ec3e6",br:"#685848"},
{lay:"citadel_fortress",camp:{x:34,y:41},bp:{x:34,y:8},wp:[{x:18,y:26},{x:50,y:26}],sh:"#ff7b39",br:"#5a5258"},
{lay:"desert_oasis",camp:{x:58,y:10},bp:{x:11,y:38},wp:[{x:40,y:22},{x:22,y:26}],sh:"#7bc9b8",br:"#8f6b3e"},
{lay:"sunken_islands",camp:{x:10,y:24},bp:{x:58,y:24},wp:[{x:26,y:14},{x:42,y:34}],sh:"#3da1ab",br:"#578a8e"},
{lay:"volcanic_caldera",camp:{x:10,y:38},bp:{x:56,y:12},wp:[{x:33,y:34},{x:35,y:15}],sh:"#ff9638",br:"#4a4448"},
{lay:"haunted_manor",camp:{x:10,y:12},bp:{x:57,y:38},wp:[{x:34,y:14},{x:34,y:36}],sh:"#68588f",br:"#5c536b"},
{lay:"sky_archipelago",camp:{x:11,y:36},bp:{x:57,y:11},wp:[{x:30,y:32},{x:38,y:15}],sh:"#d9f2ff",br:"#e0c378"},
{lay:"shadow_spiral",camp:{x:34,y:24},bp:{x:58,y:9},wp:[{x:16,y:24},{x:34,y:9}],sh:"#6c349c",br:"#62467d"},
{lay:"astral_sanctum",camp:{x:10,y:24},bp:{x:56,y:24},wp:[{x:34,y:12},{x:34,y:36}],sh:"#9f7ee8",br:"#d4b263"}];
REG.forEach((r,i)=>{const L=LAY[i],sx=MW/68,sy=MH/48;r.lay=L.lay;r.sh=L.sh;r.br=L.br;
r.camp={x:Math.round(L.camp.x*sx),y:Math.round(L.camp.y*sy)};r.bp={x:Math.round(L.bp.x*sx),y:Math.round(L.bp.y*sy)};
r.wp=L.wp.map(w=>({x:Math.round(w.x*sx),y:Math.round(w.y*sy)}))});
/* fixed secret spots (tile coords) so hints can point in a direction */
const EGGPOS={cat:[22,14],tree:[12,37],portal:[61,5],wfall:[32,9],cave:[54,20],dev:[24,16],legend:[45,16],jester:[12,10],buried:[26,40],sea:[42,8],wisp:[24,38],dragon:[20,10],ghost:[54,9],lib:[34,25],sky:[56,35],mirror:[13,11],final:[56,8],mushr:[31,38],horn:[9,23],lever:[46,23],scarab:[45,14],pearl:[11,23],embers:[45,35],piano:[15,23],cloud:[31,9],shade2:[36,20],crown:[19,30],cache:[50,9],cache2:[34,20]};
/* Phase 2: authored positions were designed for 68x48; scale to the live map size */
for(const k in EGGPOS)EGGPOS[k]=[Math.round(EGGPOS[k][0]*MW/68),Math.round(EGGPOS[k][1]*MH/48)];
