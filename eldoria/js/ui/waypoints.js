/* ================= PERSONAL WAYPOINTS ================= */
/* Player-placed map markers: flag, treasure, NPC, danger. Stored per save slot
   in P.wp, drawn on the minimap, managed in the Map tab. The tracked waypoint
   (P.wpt) gets a navigation arrow on the HUD. Keys are remappable in Settings. */
const WPK={flag:{n:"Flag",c:"#9fe0ff",g:"⚑"},treasure:{n:"Treasure",c:"#ffd35a",g:"✦"},npc:{n:"NPC",c:"#7dff9a",g:"☺"},danger:{n:"Danger",c:"#ff6a5a",g:"!"}};
function wpList(){if(INT)return [];const o=[];for(let i=0;i<(P.wp||[]).length;i++)if(P.wp[i].ri===P.ri)o.push({w:P.wp[i],i});return o}
function wpAdd(k){if(INT)return say("Waypoints can only be placed outdoors.");if(!P)return;if(!WPK[k])k="flag";if(wpList().length>=20){say("Waypoint limit for this region reached (20).");sfx("error");return}
P.wp.push({x:P.x|0,y:P.y|0,ri:P.ri,k,n:""});P.wpt=P.wp.length-1;say(WPK[k].n+" waypoint marked. Manage it in the Map tab.");sfx("equip");save()}
function wpDel(i){if(!P||!P.wp[i])return;P.wp.splice(i,1);if(P.wpt===i)P.wpt=-1;else if(P.wpt>i)P.wpt--;sfx("equip");save()}
function wpTrack(i){if(!P||!P.wp[i])return;P.wpt=(P.wpt===i?-1:i);sfx("equip");save()}
function wpCycle(){if(!P||state!=="play")return;const l=wpList();if(!l.length){say("No waypoints in this region. Drop one with "+kbLabel(kbBind("mark"))+".");return}
const cur=l.findIndex(o=>o.i===P.wpt),nxt=l[(cur+1)%l.length];P.wpt=nxt.i;const d=WPK[nxt.w.k]||WPK.flag;say("Tracking "+d.g+" "+(nxt.w.n||d.n)+" - "+Math.round(Math.hypot(nxt.w.x-P.x,nxt.w.y-P.y)/T)+"m");sfx("equip")}
function wpTracked(){if(INT)return null;const w=P&&P.wpt>=0?P.wp[P.wpt]:null;return w&&w.ri===P.ri?w:null}
/* Map tab section */
function wpBox(){const l=wpList();
return '<div class="box" style="margin-top:12px"><h3>Waypoints - this region ('+l.length+' / 20)</h3><small>Mark a spot worth returning to. The tracked waypoint shows a guide arrow while you play. Quick keys: '+kbLabel(kbBind("mark"))+' drops a flag, '+kbLabel(kbBind("track"))+' cycles tracking.</small><div style="margin-top:8px">'
+Object.keys(WPK).map(k=>bt("wpMark",k,WPK[k].g+" Mark "+WPK[k].n.toLowerCase()+" here")).join(" ")
+'</div>'+(l.length?l.map(o=>{const d=WPK[o.w.k]||WPK.flag,on=P.wpt===o.i;return '<div class="stat-row" style="align-items:center"><span style="color:'+d.c+'">'+d.g+' '+d.n+' <small style="color:#8a8f9d">('+Math.round(o.w.x/T)+", "+Math.round(o.w.y/T)+")</small></span><span>"+bt("wpTrk",o.i,on?"Tracking":"Track",on)+" "+bt("wpDel",o.i,"Delete")+"</span></div>"}).join(""):'<div class="stat-row"><small style="color:#8a8f9d">No waypoints here yet.</small></div>')+'</div>'}
