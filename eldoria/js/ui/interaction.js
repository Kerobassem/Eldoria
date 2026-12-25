/* ================= INTERACTION ================= */
function interact(){if(state==="dlg"){const L=dlg.l[dlg.i];if(dlg.c<L.length){dlg.c=L.length;return}dlg.i++;dlg.c=0;if(dlg.i>=dlg.l.length){const f=dlg.f;dlg=null;state="play";f&&f()}return}
if(state!=="play")return;
if(insaneInteract())return;
if(keepInteract())return;
if(INT&&Math.hypot(P.x-INT.sx,P.y-INT.sy)<58){buyKeepMap();return}
{const c=castleNear();if(c){if(c==="leave")leaveCastle();else enterCastle(c);return}}
{const ch=CH.find(c=>!c.op&&Math.hypot(P.x-c.x,P.y-c.y)<44&&clearShot(P.x,P.y,c.x,c.y));if(ch){if(ch.tier!==undefined){castleChest(ch);return}ch.op=true;P.cho[ch.id]=1;const g=Math.round((30+P.ri*20+(Math.random()*30|0))*.75);P.gold+=g;sfx("coin");haptic(25);burst(ch.x,ch.y,"#ffd35a",18,90,-30);let m="Chest: +"+g+" gold";if(Math.random()<.5){P.pots++;m+=", +1 potion"}if(Math.random()<.25){P.mats++;m+=", +1 Soul Essence"}say(m);save();return}
const sh=SH.find(s=>Math.hypot(P.x-s.x,P.y-s.y)<50&&clearShot(P.x,P.y,s.x,s.y));if(sh){if(sh.cd>0){say("The shrine is still glowing. Give it a moment.");return}sh.cd=45;P.hp=P.mh;P.mp=P.mm;sfx("potion");haptic(30);burst(sh.x,sh.y-10,"#7ef0ff",26,100,-40);ring(sh.x,sh.y,"#7ef0ff",90,.8);say("The shrine restores your health and mana.");return}}
if(RM&&Math.hypot(P.x-RM.x,P.y-RM.y)<64&&clearShot(P.x,P.y,RM.x,RM.y)){openRm();return}
{const cst=STRUCTS.find(s2=>s2.kind==="castle"&&s2.crack&&!(P.sr[P.ri]&1));
if(cst){const cx2=cst.crack.x*T+16,cy2=cst.crack.y*T+16;
 if(Math.hypot(P.x-cx2,P.y-cy2)<54){P.sr[P.ri]|=1;map[cst.crack.y][cst.crack.x]=0;buildGround();
  sfx("secret");haptic(40);burst(cx2,cy2,"#c8b89a",30,120,-20);ring(cx2,cy2,"#c8b89a",80,.7);
  say("The cracked wall crumbles, revealing a hidden room!");save();return}}}
for(const o of EO){if(P.eggs[o.g.id]||(o.g.secret&&!(P.sr&&P.sr[P.ri]&1)))continue;if(Math.hypot(P.x-o.x,P.y-o.y)<(o.g.k==="dig"?46:54)&&clearShot(P.x,P.y,o.x,o.y)){useEgg(o);return}}
if(MER&&Math.hypot(P.x-MER.x,P.y-MER.y)<60&&clearShot(P.x,P.y,MER.x,MER.y)){if(!P.eggs.merch){if(P.gold>=200){P.gold-=200;found(EGGBY.merch);MER=null}else say("Stranger: 'Two hundred gold buys my trust. Come back.'")}else if(P.gold>=40){P.gold-=40;P.mats++;sfx("coin");say("Stranger: 'A fine bargain.' +1 Soul Essence (-40g)")}else say("Stranger: 'Forty gold per essence.'");return}
if(INT)return;const R=TL(),rs=P.rs[P.ri],nE=Math.hypot(P.x-VIL.x*T-16,P.y-(VIL.y-1)*T)<70,nM=Math.hypot(P.x-(VIL.x+3)*T-16,P.y-VIL.y*T)<70;
if(nE&&P.ri){const l=R.lines.slice(),h=hintLine();if(h)l.push(h);talk(R.npc,l)}
else if(nE){const q=rs.q,h=hintLine();
if(q===0)talk("Elder Maren",["Welcome, traveler. You woke by the old well with no past, yes?","Eldoria was kept alive by crystals. They are gone, and shadows creep from the forest.","The Heart Crystal is guarded by a corrupted Forest Guardian to the south east.","You are not ready. Cull 5 slimes at the forest edge first."],()=>adv(1,"Quest: slay 5 Forest Slimes."));
else if(q===1)talk("Elder Maren",["Slay 5 slimes ("+rs.k+"/5). The green blobs roam near the village."]);
else if(q===2)talk("Elder Maren",["Our supply crates were scattered by the dark. Find 5 glowing crates ("+rs.s+"/5)."]);
else if(q===3)talk("Elder Maren",["You brought our supplies back! Take this reward, and my blessing.","Follow the stone path east, then south. The Guardian waits among the ruins."],()=>{gainXP(120);P.gold+=45;P.pots+=3;adv(4,"Quest: defeat the Forest Guardian!")});
else if(q===4)talk("Elder Maren",["The Guardian is strong. Buy training at the camp merchant, stock potions, and strike when ready.","Return to the camp merchant and open the forge (U) to sharpen your arms."]);
else{const l=["The forest breathes again. The way to the Shadow Mountains is open (map: N)."];if(h)l.push(h);talk("Elder Maren",l)}}
else if(nM){openUI(2)}}
