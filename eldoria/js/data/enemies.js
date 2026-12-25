/* Regular enemy types */
/* ---------- enemies ---------- */
const ET={};
const _e=(k,n,sh,hp,atk,spd,col,r,o)=>{ET[k]=Object.assign({n,sh,hp,atk,def:0,spd,det:190,rg:r+14,xp:Math.round(hp*.7),r,col,rs:0,fly:0},o||{})};
_e("slime","Forest Slime","blob",30,9,40,"#6fcf6a",11,{det:150,xp:20,rg:22,ft:"antennae:#3a7a3a",bh:"leaper"});
_e("wolf","Wolf","beast",45,13,95,"#8d8f98",12,{det:210,xp:32,rg:24,ft:"mane:#5a5c66",bh:"charger"});
_e("skel","Corrupted Husk","skel",75,18,55,"#c8b98a",11,{def:3,xp:55,rg:26,det:180,ft:"bones:#e8e0c8"});
_e("iwolf","Ice Wolf","beast",60,16,100,"#bfe4ff",12,{det:220,xp:40,ft:"spikes:#dff4ff",bh:"charger"});
_e("snowm","Snow Monster","blob",110,20,48,"#e8f4ff",15,{def:2,xp:60,ft:"horns:#cfe8ff",bh:"spread"});
_e("fskel","Frozen Skeleton","skel",90,20,58,"#9fd0e8",11,{def:3,xp:55,ft:"crystals:#9fe8ff"});
_e("dknight","Dark Knight","knight",130,24,60,"#4a4a5a",13,{def:6,xp:70,ft:"horns:#2a2a3a"});
_e("demon","Demon","fly",90,22,70,"#c8322a",12,{rs:1,fly:1,xp:65,ft:"flames:#ff8a2a"});
_e("shade","Shadow Creature","ghost",80,20,85,"#4a3a6a",12,{xp:60,fly:1,ft:"hood:#2a1a4a"});
_e("scorp","Scorpion","bug",85,22,90,"#c89a4a",11,{xp:60,ft:"claws:#a87a3a",bh:"charger"});
_e("sandm","Sand Monster","blob",150,26,50,"#d8b878",16,{def:4,xp:80,ft:"shell:#b89a5a",bh:"spread"});
_e("curse","Cursed Warrior","knight",120,26,62,"#8a7a4a",13,{def:5,xp:75,ft:"mask:#8a6a2a"});
_e("seacr","Sea Creature","fish",100,24,75,"#3aa8b8",12,{rs:1,xp:70,ft:"fins:#7ae0e8,lantern:#7af0ff"});
_e("shark","Shark","fish",140,30,110,"#6a8aa8",15,{xp:85,det:230,ft:"spikes:#4a6a88",bh:"charger"});
_e("drown","Drowned Warrior","knight",150,28,55,"#4a8a7a",13,{def:6,xp:85,ft:"hood:#2a5a4a"});
_e("dling","Dragonling","beast",120,30,95,"#d8503a",13,{rs:1,xp:90,ft:"wings:#ffb03a",bh:"leaper"});
_e("firec","Fire Creature","ghost",110,30,70,"#ff8a2a",12,{rs:1,fly:1,xp:90,ft:"flames:#ffd35a"});
_e("lavam","Lava Monster","blob",200,34,45,"#c8431c",17,{def:6,xp:110,ft:"spikes:#3a1a0a",bh:"spread"});
_e("ghost","Ghost","ghost",110,30,80,"#cfe0ff",12,{fly:1,xp:95,ft:"mask:#ffffff"});
_e("skelw","Skeleton Warrior","skel",160,34,66,"#d8d4bc",12,{def:6,xp:100,ft:"bones:#c8c0a0,horns:#8a8a7a"});
_e("hknight","Haunted Knight","knight",220,38,58,"#5a6a8a",14,{def:9,xp:125,ft:"hood:#3a4a6a",bh:"charger"});
_e("flyer","Flying Monster","fly",130,32,100,"#a86ad8",12,{fly:1,xp:100,ft:"antennae:#c86aff",bh:"spread"});
_e("skyg","Sky Guardian","knight",250,40,60,"#e8e0a0",15,{def:10,rs:1,xp:130,ft:"crown:#ffe85a"});
_e("lightc","Lightning Creature","ghost",150,38,95,"#ffe85a",12,{rs:1,fly:1,xp:120,ft:"antennae:#fff6c0"});
_e("shadw","Shadow Warrior","knight",260,44,75,"#2a1a3a",14,{def:8,xp:150,ft:"horns:#6a2a8a",bh:"charger"});
_e("echo","Corrupted Echo","ghost",300,46,70,"#7a3a8a",16,{rs:1,xp:170,ft:"mask:#c86aff"});
_e("sbeast","Void Beast","beast",230,46,110,"#4a2a6a",14,{xp:150,ft:"mane:#2a1a4a,horns:#6a2a8a",bh:"charger"});

/* pre-parsed feature lists for the renderer */
for(const k in ET){const d=ET[k];d._ft=(d.ft||"").split(",").filter(Boolean).map(x=>x.split(":"))}

/* ---------- bestiary lore + elemental weaknesses (advanced bestiary) ---------- */
/* wkn: element the creature is weak to. Checked against weapon fx in hitE:
   fire=fx.burn, ice=fx.slow, storm=fx.chain, shadow=fx.ls. */
const ELN={fire:"fire",ice:"ice",storm:"lightning",shadow:"shadow"};
const ELC={fire:"#ff8a3a",ice:"#9fe0ff",storm:"#ffe85a",shadow:"#b36bff"};
const ETD={
slime:{wkn:"fire",lo:"A drop of the forest's tears given simple hunger. Harmless alone, relentless in a crowd."},
wolf:{wkn:"fire",lo:"Once a forest hunter, now lean and maddened by the creeping dark."},
skel:{wkn:"storm",lo:"A villager's remains, hollowed out and worn by the corruption like a coat."},
iwolf:{wkn:"fire",lo:"Its breath frosts the air. The mountain packs answer to something older than hunger."},
snowm:{wkn:"fire",lo:"A mound of living snow. Travelers swear they hear a heartbeat under the ice."},
fskel:{wkn:"fire",lo:"Frozen mid-march centuries ago. The ice never let it finish dying."},
dknight:{wkn:"storm",lo:"Armor that walks without a wearer, welded shut around a grudge."},
demon:{wkn:"ice",lo:"It crawled up through a crack the crystal used to cover."},
shade:{wkn:"storm",lo:"A shadow that grew tired of belonging to someone else."},
scorp:{wkn:"ice",lo:"Desert vermin grown huge on essence-tainted sand."},
sandm:{wkn:"ice",lo:"The desert's memory of every traveler it swallowed."},
curse:{wkn:"storm",lo:"A warrior sworn to a dead god. The oath outlived them both."},
seacr:{wkn:"storm",lo:"It lures sailors with its lantern light, and keeps what it catches."},
shark:{wkn:"storm",lo:"An old hunger with fins. The drowned court feeds it well."},
drown:{wkn:"fire",lo:"A soldier of the sunken city, still marching to orders nobody hears."},
dling:{wkn:"ice",lo:"A dragon newborn, all appetite and sparks, cast out of the nest."},
firec:{wkn:"ice",lo:"A cinder that dreamed of being a wildfire."},
lavam:{wkn:"ice",lo:"The mountain's molten blood, pumped through a shell of black stone."},
ghost:{wkn:"shadow",lo:"It does not remember whose life it is mourning."},
skelw:{wkn:"storm",lo:"Bones drilled for war, held together by an old battlefield's rage."},
hknight:{wkn:"storm",lo:"A knight who died guarding his king, and never got the order to stop."},
flyer:{wkn:"storm",lo:"It nests in the clouds and fishes for travelers."},
skyg:{wkn:"shadow",lo:"A statue given thunder for a heart, sworn to the sky throne."},
lightc:{wkn:"ice",lo:"A storm that learned to walk. Do not stand still near it."},
shadw:{wkn:"shadow",lo:"The reflection a mirror keeps when you look away too long."},
echo:{wkn:"shadow",lo:"A copy of a copy of a hero, worn thin by repetition."},
sbeast:{wkn:"fire",lo:"It fell out of the void between realms and landed hungry."}};
for(const k in ETD)Object.assign(ET[k],ETD[k]);
