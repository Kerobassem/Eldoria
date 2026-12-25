/* Boss definitions (stats, attack pools, death effects) */
/* ---------- bosses ---------- */
const BOS=[
{n:"Forest Guardian",ti:"Warden of the Rotting Wood",q:"The forest is mine. You are only moss.",hp:700,atk:30,r:30,def:3,sp:70,cd:1.9,c1:"#2a4a26",c2:"#3f6b34",eye:"#ff7a3a",ft:["horns","vines"],pa:["slam","roots","volley"],pb:["roots","leap","ring","charge","slam","summon"],die:"dissolve"},
{n:"Frost Warden",ti:"Keeper of the Frost Shard",q:"Winter does not forgive.",hp:880,atk:35,r:30,def:5,sp:66,cd:2.2,c1:"#5a7a9a",c2:"#bfe4ff",eye:"#6fe8ff",ft:["crown","frost"],pa:["volley","slam","ring","cross"],pb:["rain","ring","charge","volley","cross"],die:"shatter"},
{n:"Dark Lord Vael",ti:"Master of the Corruption",q:"Fear is a throne, and I sit upon it.",hp:1250,atk:44,r:32,def:7,sp:72,cd:2,c1:"#2a1a2a",c2:"#6a2a4a",eye:"#ff3a5a",ft:["horns","cape"],pa:["charge","volley","summon"],pb:["spiral","slam","rain","summon","cross"],die:"explode"},
{n:"Sand Titan",ti:"Colossus of the Buried City",q:"The desert swallowed kings. It will swallow you.",hp:1700,atk:50,r:38,def:9,sp:58,cd:2.2,c1:"#a8843a",c2:"#d8b868",eye:"#ffd35a",ft:["spikes","sand"],pa:["slam","charge","rain","leap"],pb:["slam","summon","spiral","rain","leap"],die:"sink"},
{n:"Abyssal Leviathan",ti:"Terror of the Drowned Court",q:"The deep remembers every ship.",hp:2200,atk:56,r:40,def:10,sp:64,cd:2,c1:"#1a3a5a",c2:"#3a7aa8",eye:"#8affd8",ft:["tentacles","fin"],pa:["ring","volley","rain"],pb:["spiral","charge","summon","ring","cross"],die:"drown"},
{n:"Ancient Dragon",ti:"Last of the Dragons",q:"Prove that you are worth my fire.",hp:2800,atk:65,r:42,def:12,sp:66,cd:1.9,c1:"#7a2a1a",c2:"#d8503a",eye:"#ffd35a",ft:["wings","horns"],pa:["volley","rain","charge"],pb:["spiral","rain","slam","summon","leap"],die:"ember"},
{n:"The Cursed King",ti:"Ghost of the Endless Night",q:"Leave my halls... or join my court.",hp:3350,atk:71,r:36,def:12,sp:60,cd:1.9,c1:"#3a4a6a",c2:"#8aa0d8",eye:"#bfe0ff",ft:["crown","halo"],pa:["summon","ring","slam"],pb:["spiral","rain","charge","summon","cross"],die:"soul"},
{n:"Storm Emperor",ti:"Sovereign of the Sky Throne",q:"I command the thunder!",hp:4000,atk:79,r:40,def:14,sp:78,cd:1.7,c1:"#4a5a8a",c2:"#ffe85a",eye:"#ffffff",ft:["wings","bolt"],pa:["rain","volley","charge"],pb:["spiral","rain","ring","slam","cross","leap"],die:"lightning"},
{n:"Shadow Hero",ti:"Your Darkest Reflection",q:"I am everything you tried to forget.",hp:4750,atk:88,r:30,def:16,sp:92,cd:1.6,c1:"#1a1a2a",c2:"#5a3a8a",eye:"#ffffff",ft:["mirror"],pa:["charge","volley","summon"],pb:["spiral","rain","charge","ring","leap"],die:"mirror"},
{n:"The Eternal One",ti:"The Entity Within the Heart",q:"I have waited in the dark since before your world had a name.",hp:7500,atk:102,r:46,def:18,sp:74,cd:1.5,c1:"#12081c",c2:"#b0102a",eye:"#ff2a3a",ft:["halo","tentacles","crown"],pa:["ring","rain","volley","summon"],pb:["spiral","rain","charge","slam","summon","ring","cross","leap"],die:"nova"}];
const BOSN={n:"Night Stalker",ti:"The Moonlit Hunter",q:"The night is mine.",hp:1500,atk:42,r:28,def:6,sp:88,cd:1.8,c1:"#1a1a3a",c2:"#8a9aff",eye:"#bfe0ff",ft:["horns","frost"],pa:["charge","volley"],pb:["charge","rain","ring","leap"],die:"soul"};

/* ---------- bestiary lore (advanced bestiary) ---------- */
const BOSL=[
"An ancient treant twisted by the stolen crystal. It remembers being kind.",
"A sentinel of living ice who sealed his heart away with the shard he guards.",
"The corruption's first willing vessel. He believes despair is a gift.",
"A buried war-machine of a forgotten empire, still guarding a city that no longer exists.",
"It has drowned a hundred ships and sings their crews' songs in the dark.",
"The last dragon keeps a hoard not of gold but of promises. Yours will be tested.",
"A king who traded his people's souls for eternity. Eternity answered.",
"A conqueror who chained the thunder itself and now rules a court of clouds.",
"Every fear and regret you buried, given your face and your sword arm.",
"The dark that whispered the crystals into the world so it could feed on what grew around them."];
BOS.forEach((b,i)=>{b.lo=BOSL[i]});
BOSN.lo="A hunter that only walks when the moon is up. It collects the screams of the mountains.";
/* readable names for boss attack patterns */
const ATKN={slam:"ground slam",charge:"charging dash",volley:"projectile volley",roots:"erupting roots",leap:"arena-crossing leap",ring:"expanding bolt ring",summon:"minion summons",rain:"strike rain",cross:"crossing beams",spiral:"spiral barrage"};
