/* ===== Eldoria Arena (PvP): UI, input, rendering, networking =====
   Modes: Local (same device, keyboard / 1-2 gamepads), Online (room code or quick match).
   Isolated from the story game: no save data is read or written except a name/server hint. */
(function(){
const S=window.ArenaSim;if(!S)return;
const AW=S.AW,AH=S.AH;
const $=(id)=>document.getElementById(id);
const isAr=()=>document.documentElement.lang==='ar';
const TX={
 en:{title:'ARENA',sub:'Duel your friends. Fixed class power, best of 3 rounds.',name:'Your name',cls:'Choose your fighter',local:'Local 2-Player',localS:'Same device · keyboard or controllers',create:'Create Room',join:'Join',code:'Room code',quick:'Quick Match',back:'Back',
  warrior:'Warrior',mage:'Mage',ranger:'Ranger',warriorS:'Tough · Sword + Shockwave',mageS:'Fireballs + Frost Nova',rangerS:'Fast · Arrows + Volley',
  start:'Start Match',ready:'Ready',notready:'Cancel ready',wait:'Waiting for opponent…',share:'Share this code with your friend',conn:'Connecting…',connfail:'Cannot reach the Arena server. Start it with  node server/arena-server.js  or set the server address below. No PC? Use Direct.',noroom:'Room not found.',full:'Room is full.',left:'Opponent left the match.',
  queued:'Searching for an opponent…',server:'Server address (optional)',p1:'Player 1',p2:'Player 2',fight:'FIGHT!',ko:'K.O.',draw:'DRAW',round:'ROUND',wins:'wins!',victory:'VICTORY!',defeat:'DEFEAT',rematch:'Rematch',exit:'Exit',resume:'Resume',paused:'PAUSED',you:'YOU',nearBtn:'Nearby · same Wi-Fi',p2pBtn:'Direct · no PC needed',nearT:'Nearby games',nearS:'Rooms hosted on this network show up here. Host one so your friend finds you, or tap a room to join.',host:'Host Room',joinp:'Join',joinb:'Join',norooms:'No rooms yet. Tap Host Room so your friend can find you.',searching:'Searching…',p2pT:'Direct Wi-Fi',p2pS:'No PC and no server: works on one Wi-Fi or a phone hotspot. One hosts, one joins, and you swap two short codes (send them in WhatsApp or read them out).',p2h1:'1) Send this code to your friend',p2h2:"2) Paste your friend's reply code here",connect:'Connect',p2j1:"1) Paste the host's code",mkreply:'Create reply code',p2j2:'2) Send this reply code back to the host',copy:'Copy',share:'Share',copied:'Copied!',connected:'Connected!',pfail:'Could not connect. Both phones must be on the same Wi-Fi/hotspot (guest Wi-Fi with device isolation blocks it).',badcode:'That code is not valid.',working:'Working…',hits:'HITS',ultr:'ULTIMATE READY!',awk:'AWAKENED!',cnt:'COUNTER!',gbk:'GUARD BREAK!',
  hLocal:'<table class="ar-keys"><tr><th></th><th>Story</th><th>Arena P1</th><th>Arena P2</th><th>Gamepad</th></tr><tr><td>Move</td><td>WASD / arrows</td><td>WASD</td><td>Arrows</td><td>L-stick</td></tr><tr><td>Attack (3× = chain)</td><td>X / click</td><td>X (or F)</td><td>.</td><td>A / RT</td></tr><tr><td>Dash</td><td>Shift</td><td>Shift (or G)</td><td>,</td><td>B / LB</td></tr><tr><td>Skill</td><td>1</td><td>H (or 1)</td><td>/</td><td>X / RB</td></tr><tr><td>Block (hold)</td><td>right click</td><td>R</td><td>;</td><td>LT</td></tr><tr><td>Ultimate</td><td>–</td><td>T</td><td>\'</td><td>Y</td></tr></table><b>Combat:</b> fill the Spirit bar by hitting and being hit, then use the ultimate. A dash right as you are hit = perfect counter. Below 25% HP you Awaken once per match. Two pads: pad 1 = P1, pad 2 = P2. One pad: it controls P2 and the keyboard is P1.',
    mQuick:'QUICK MATCH',mQuickD:'Find an opponent automatically',mPriv:'PRIVATE MATCH',mPrivD:'Create or join a room using a code',mLocal:'LOCAL MULTIPLAYER',mLocalD:'Two players on the same device',mTrain:'TRAINING',mTrainD:'Practice combat and combos',mChar:'CHARACTER SELECT',mOpt:'OPTIONS',mBack:'BACK TO MAIN GAME',
  profile:'PROFILE',schar:'CHARACTER',online:'ONLINE',stOn:'Server online',stOff:'Server offline - Local and Direct still work',stChk:'Checking server...',optSnd:'Sound',optFx:'Effects',on:'ON',off:'OFF',auto:'AUTO',low:'LOW',dummy:'Dummy',trainTip:'Training: the dummy never dies. Practice chains, block and ultimates. Esc to leave.',mHint:'Up/Down select - Enter confirm - Esc back',
  rot:'Rotate device to landscape for the best experience X',hero:'Hero',heroine:'Heroine',hOnline:'<b>PC:</b> WASD move (or arrows with the local keys) · mouse aim + left click or X/J attack · right click or Q block (hold) · Shift/K dash · L or 1 skill · R ultimate · or a controller (LT block, Y ultimate)<br><b>Phone:</b> joystick + on-screen buttons (aim is automatic)',
  opp:'Opponent',ping:'ping',ms:'ms',enter:'Enter room code'},
 ar:{title:'الحلبة',sub:'تحدَّ أصدقاءك. قوة الفئات ثابتة، أفضل من 3 جولات.',name:'اسمك',cls:'اختر مقاتلك',local:'لاعبان على نفس الجهاز',localS:'كيبورد أو أذرع تحكم',create:'إنشاء غرفة',join:'انضمام',code:'كود الغرفة',quick:'مباراة سريعة',back:'رجوع',
  warrior:'المحارب',mage:'الساحر',ranger:'الرامي',warriorS:'قوي · سيف وموجة صدمة',mageS:'كرات نار وانفجار جليدي',rangerS:'سريع · سهام ووابل',
  start:'ابدأ المباراة',ready:'جاهز',notready:'إلغاء الجاهزية',wait:'في انتظار الخصم…',share:'شارك هذا الكود مع صديقك',conn:'جارٍ الاتصال…',connfail:'تعذّر الوصول لسيرفر الحلبة. شغّله بالأمر  node server/arena-server.js  أو اكتب عنوان السيرفر بالأسفل.',noroom:'الغرفة غير موجودة.',full:'الغرفة ممتلئة.',left:'الخصم غادر المباراة.',
  queued:'جارٍ البحث عن خصم…',server:'عنوان السيرفر (اختياري)',p1:'اللاعب 1',p2:'اللاعب 2',fight:'قاتِل!',ko:'ضربة قاضية',draw:'تعادل',round:'الجولة',wins:'يفوز!',victory:'فوز!',defeat:'هزيمة',rematch:'إعادة',exit:'خروج',resume:'متابعة',paused:'إيقاف مؤقت',you:'أنت',nearBtn:'قريب · نفس الواي فاي',p2pBtn:'مباشر · بدون كمبيوتر',nearT:'ألعاب قريبة',nearS:'الغرف المستضافة على هذه الشبكة تظهر هنا. استضف غرفة ليجدك صديقك أو اضغط على غرفة للانضمام.',host:'استضافة غرفة',joinp:'انضمام',joinb:'انضم',norooms:'لا توجد غرف بعد. اضغط استضافة غرفة ليجدك صديقك.',searching:'جارٍ البحث…',p2pT:'واي فاي مباشر',p2pS:'بدون كمبيوتر وبدون سيرفر: يعمل على نفس الواي فاي أو هوت سبوت الموبايل. واحد يستضيف وواحد ينضم وتتبادلان كودين قصيرين (ابعتهم واتساب أو اقرأهم بصوت عالٍ).',p2h1:'1) ابعت هذا الكود لصديقك',p2h2:'2) الصق كود الرد من صديقك هنا',connect:'اتصال',p2j1:'1) الصق كود المضيف',mkreply:'إنشاء كود الرد',p2j2:'2) ابعت كود الرد هذا للمضيف',copy:'نسخ',share:'مشاركة',copied:'تم النسخ!',connected:'تم الاتصال!',pfail:'تعذّر الاتصال. يجب أن يكون الجهازان على نفس الواي فاي أو الهوت سبوت.',badcode:'هذا الكود غير صالح.',working:'جارٍ العمل…',hits:'ضربات',ultr:'القدرة القصوى جاهزة!',awk:'استيقاظ!',cnt:'ردّ!',gbk:'كسر الدفاع!',
  hLocal:'<table class="ar-keys"><tr><th></th><th>القصة</th><th>الساحة ١</th><th>الساحة ٢</th><th>الذراع</th></tr><tr><td>حركة</td><td>WASD / الأسهم</td><td>WASD</td><td>الأسهم</td><td>عصا يسار</td></tr><tr><td>هجوم (٣ = كومبو)</td><td>X / كليك</td><td>X (أو F)</td><td>.</td><td>A / RT</td></tr><tr><td>قفزة سريعة</td><td>Shift</td><td>Shift (أو G)</td><td>,</td><td>B / LB</td></tr><tr><td>مهارة</td><td>1</td><td>H (أو 1)</td><td>/</td><td>X / RB</td></tr><tr><td>دفاع (استمر)</td><td>كليك يمين</td><td>R</td><td>;</td><td>LT</td></tr><tr><td>القدرة القصوى</td><td>–</td><td>T</td><td>\'</td><td>Y</td></tr></table><b>القتال:</b> املأ شريط الروح بالضرب والتلقي ثم استخدم القدرة القصوى. القفزة لحظة الإصابة = ردّ مثالي. تحت 25% صحة تستيقظ مرة واحدة.',
    mQuick:'مباراة سريعة',mQuickD:'اعثر على خصم تلقائياً',mPriv:'مباراة خاصة',mPrivD:'أنشئ غرفة أو انضم بكود',mLocal:'لعب محلي',mLocalD:'لاعبان على نفس الجهاز',mTrain:'تدريب',mTrainD:'تدرّب على القتال والكومبو',mChar:'اختيار الشخصية',mOpt:'الإعدادات',mBack:'العودة للعبة الرئيسية',
  profile:'الملف',schar:'الشخصية',online:'الاتصال',stOn:'السيرفر متصل',stOff:'السيرفر غير متاح - المحلي والمباشر يعملان',stChk:'جارٍ فحص السيرفر...',optSnd:'الصوت',optFx:'المؤثرات',on:'تشغيل',off:'إيقاف',auto:'تلقائي',low:'منخفض',dummy:'الهدف',trainTip:'التدريب: الهدف لا يموت. تدرّب على الكومبو والدفاع والقدرة القصوى. Esc للخروج.',mHint:'أعلى/أسفل اختيار - Enter تأكيد - Esc رجوع',
  rot:'قم بتدوير الجهاز للوضع الأفقي لتجربة أفضل X',hero:'بطل',heroine:'بطلة',hOnline:'<b>كمبيوتر:</b> WASD حركة · الماوس تصويب وكليك أو X/J للهجوم · كليك يمين أو Q دفاع · Shift/K قفزة · L أو 1 مهارة · R قدرة قصوى<br><b>موبايل:</b> عصا حركة وأزرار (التصويب تلقائي)',
  opp:'الخصم',ping:'اتصال',ms:'م.ث',enter:'اكتب كود الغرفة'}};
const tt=k=>(isAr()&&TX.ar[k])||TX.en[k]||k;
const PF="'PS2P','Courier New',monospace";
/* pixel-art icons (16x16, drawn once, used as <img>) instead of emoji */
const IPAL={k:'#1a1005',w:'#f4f4f4',g:'#9aa6b4',y:'#ffd35a',o:'#e0902a',d:'#7a4a1a',b:'#4a7cff',l:'#a8c8ff',r:'#e0443a',p:'#9a6aff',n:'#4aa03a',h:'#d8b890'};
const IMAP={
 sword:['.............kkk','............kwwk','...........kwwk.','..........kwwk..','.........kwwk...','........kwwk....','...k...kwwk.....','...kk.kwwk......','....kkwwk.......','.....kwk........','....kyyyk.......','...kyykyyk......','..kddk.kyk......','.kddk...kk......','.kdk............','..k.............'],
 orb:['.....kkkkkk.....','...kkbbbbbbkk...','..kbllbbbbbbk...','.kblwlbbbbbbbk..','.kblllbbbbbbbk..','kbbbbbbbbbbbbbk.','kbbbbbbbbbbbbbk.','kbbbbbbbbbbbbbk.','kbbbbbbbbbbbbpk.','.kbbbbbbbbbbpk..','.kbbbbbbbbbppk..','..kbbbbbbbppk...','...kkbbbppkk....','.....kkkkkk.....','....kdddddk.....','....kkkkkkk.....'],
 bow:['...ko...........','..ko.k..........','.ko...k.........','ko.....k........','ko.....k........','ko...gwwwwwwwwk.','ko.....k........','ko.....k........','ko.....k........','ko.....k........','.ko...k.........','..ko.k..........','...ko...........'],
 user:['.....kkkkk......','....khhhhhk.....','...khhhhhhhk....','...khkhhhkhk....','...khhhhhhhk....','....khhhhhk.....','.....kkkkk......','...kkbbbbbkk....','..kbbbbbbbbbk...','.kbbbbbbbbbbbk..','.kbbbbbbbbbbbk..','.kkkkkkkkkkkkk..'],
 pad:['................','..kkkkkkkkkkkk..','.kggggggggggggk.','kgkkgggggggyggk.','kgkkggggggyggykk','kkggkkgggggyggk.','.kgggggggggggk..','..kkkkkkkkkkkk..'],
 radio:['...kkkkkkkk.....','..k........k....','.k..kkkkkk..k...','k..k......k..k..','...k..kk..k.....','......kk........','................'],
 star:['.......kk.......','......kyyk......','......kyyk......','.kkkkkkyyykkkkk.','kyyyyyyyyyyyyyyk','.kyyyyyyyyyyyyk.','..kyyyyyyyyyyk..','...kyyyyyyyyk...','...kyyykkyyyk...','..kyyyk..kyyyk..','..kyyk....kyyk..','..kkk......kkk..']};
const _ic={};function icoURL(key){if(_ic[key])return _ic[key];const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d'),m=IMAP[key]||[],oy=16-m.length>>1;m.forEach((row,y)=>{for(let x=0;x<16;x++){const ch=row[x];if(ch&&ch!=='.'){g.fillStyle=IPAL[ch]||'#fff';g.fillRect(x,y+oy,1,1)}}});return _ic[key]=c.toDataURL()}
const ICO=k=>`<img class="px" alt="" src="${icoURL(k)}">`;
const CLSI={warrior:ICO('sword'),mage:ICO('orb'),ranger:ICO('bow')};
const touchDev=('ontouchstart' in window)||(navigator.maxTouchPoints>0&&matchMedia('(pointer:coarse)').matches);

/* ---------- DOM ---------- */
const root=document.createElement('div');root.id='arena';
root.innerHTML=`
<div id="ar-menu" class="ar-screen"><div class="am-wrap">
 <div class="am-left"><canvas id="am-hero" width="144" height="176"></canvas><div class="am-title" data-t="title"></div><div class="am-cname" id="am-cname"></div></div>
 <div class="am-right"><div class="am-status" id="am-status"></div><div class="am-list" id="am-list"><svg id="am-arrow" viewBox="0 0 8 10" shape-rendering="crispEdges"><path fill="#ffd75e" d="M0 0h2v10H0zM2 1h2v8H2zM4 2h2v6H4zM6 3h2v4H6z"/><path fill="#7a5a14" d="M0 0h1v10H0z"/></svg></div><div class="am-hint" id="am-hint"></div></div>
</div></div>
<div id="ar-opt" class="ar-screen"><div class="ar-card"><h2 data-t="mOpt"></h2><div class="am-list" id="ao-list"></div><div class="ar-help" id="ao-help"></div></div></div>
<div id="ar-home" class="ar-screen"><div class="ar-card">
 <h2 data-t="title"></h2><p class="ar-sub" data-t="sub"></p>
 <label class="g-nm" data-t="name"></label><input class="g-nm" type="text" id="ar-name" maxlength="12" autocomplete="off">
 <label class="g-c" data-t="cls"></label><div class="ar-row ar-cls g-c" id="ar-cls"></div>
 <div class="ar-row ar-gen g-c" id="ar-gen"></div>
 <div class="ar-row g-l"><button class="pri" id="ar-b-local"></button></div>
 <div class="ar-row g-n"><button class="pri" id="ar-b-near"></button><button id="ar-b-p2p"></button></div>
 <div class="ar-row g-cq"><button id="ar-b-create"></button><button id="ar-b-quick"></button></div>
 <div class="ar-row g-j"><input type="text" id="ar-jcode" maxlength="4" style="text-transform:uppercase;flex:2 1 0" inputmode="text" autocapitalize="characters"><button id="ar-b-join" style="flex:1 1 0"></button></div>
 <div class="ar-st" id="ar-hst"></div>
 <details class="g-sv"><summary data-t="server"></summary><input type="text" id="ar-srv" placeholder="ws://192.168.1.5:3000/arena" style="margin-top:6px"></details>
 <div class="ar-row" style="margin-top:10px"><button id="ar-b-back" data-t="back"></button></div>
</div></div>
<div id="ar-local" class="ar-screen"><div class="ar-card">
 <h2 data-t="local"></h2>
 <label data-t="p1"></label><div class="ar-row ar-cls" id="ar-cls1"></div><div class="ar-row ar-gen" id="ar-gen1"></div>
 <label data-t="p2"></label><div class="ar-row ar-cls" id="ar-cls2"></div><div class="ar-row ar-gen" id="ar-gen2"></div>
 <div class="ar-help" id="ar-lhelp"></div><div class="ar-st" id="ar-pads"></div>
 <div class="ar-row"><button id="ar-l-back" data-t="back"></button><button class="pri" id="ar-l-go" data-t="start"></button></div>
</div></div>
<div id="ar-near" class="ar-screen"><div class="ar-card">
 <h2 data-t="nearT"></h2><p class="ar-sub" data-t="nearS"></p><div id="ar-rooms" class="ar-rooms"></div><div class="ar-st" id="ar-nst"></div>
 <div class="ar-row"><button id="ar-n-back" data-t="back"></button><button class="pri" id="ar-n-host" data-t="host"></button></div>
</div></div>
<div id="ar-p2p" class="ar-screen"><div class="ar-card">
 <h2 data-t="p2pT"></h2><p class="ar-sub" data-t="p2pS"></p>
 <div class="ar-row" id="ar-p-pick"><button class="pri" id="ar-p-host" data-t="host"></button><button id="ar-p-join" data-t="joinp"></button></div>
 <div id="ar-p-hbox" hidden><label data-t="p2h1"></label><textarea id="ar-p-hcode" readonly rows="3"></textarea><div class="ar-row"><button id="ar-p-hcopy" data-t="copy"></button><button id="ar-p-hshare" data-t="share"></button></div>
  <label data-t="p2h2"></label><textarea id="ar-p-hin" rows="3"></textarea><button class="pri" id="ar-p-hgo" data-t="connect" style="width:100%"></button></div>
 <div id="ar-p-jbox" hidden><label data-t="p2j1"></label><textarea id="ar-p-jin" rows="3"></textarea><button class="pri" id="ar-p-jgo" data-t="mkreply" style="width:100%"></button>
  <label data-t="p2j2"></label><textarea id="ar-p-jcode" readonly rows="3"></textarea><div class="ar-row"><button id="ar-p-jcopy" data-t="copy"></button><button id="ar-p-jshare" data-t="share"></button></div></div>
 <div class="ar-st" id="ar-pst"></div><div class="ar-row"><button id="ar-p-back" data-t="back"></button></div>
</div></div>
<div id="ar-lobby" class="ar-screen"><div class="ar-card">
 <h2 id="ar-lt"></h2><p class="ar-sub" data-t="share"></p><div class="ar-code" id="ar-lcode">----</div>
 <div class="ar-pl"><div id="ar-pl0"></div><div id="ar-pl1"></div></div>
 <label data-t="cls"></label><div class="ar-row ar-cls" id="ar-cls3"></div><div class="ar-row ar-gen" id="ar-gen3"></div>
 <div class="ar-st" id="ar-lst"></div>
 <div class="ar-help" id="ar-ohelp"></div>
 <div class="ar-row"><button id="ar-o-back" data-t="back"></button><button class="pri" id="ar-o-ready"></button></div>
</div></div>
<div id="ar-game">
 <div id="ar-rot"></div><canvas id="ar-hud"></canvas><canvas id="ar-cv"></canvas><button id="ar-x">X</button>
 <div id="ar-touch"><div id="ar-joy"><div id="ar-knob"></div></div><div id="ar-tb"><button id="ar-tu">ULT</button><button id="ar-tk">BLOCK</button><button id="ar-ts">SKILL</button><button id="ar-td">DASH</button><button id="ar-ta">ATTACK</button></div></div>
 <div id="ar-over"><div class="ar-card"><h2 id="ar-oh"></h2><p class="ar-sub" id="ar-os"></p><div class="ar-row"><button id="ar-o-ex"></button><button class="pri" id="ar-o-re"></button></div></div></div>
</div>
<div id="ar-toast"></div>`;
document.body.appendChild(root);

/* ---------- state ---------- */
let on=false,screen='home',mode=null,myCls='warrior',lc=['warrior','mage'],sim=null,paused=false,net=null,myName='Player';
let gens=['m','f'],theme=0,prevMoving=[false,false],swFlip=[false,false],myGen='m',lg=['m','f'],snaps=[],view=null,lastEv=0,fx=[],shake=0,banner=null,bannerT=0,trail=[[],[]],names=['P1','P2'],mySlot=0,overShown=false,ping=0,raf=0,lastT=0,acc=0,sendT=0,hurt=[0,0],prevPos=[[0,0],[0,0]],walk=[0,0],gtime=0;
const cv=$('ar-cv'),cx=cv.getContext('2d'),hv=$('ar-hud'),hx=hv.getContext('2d');let portrait=false,hk=1,rotOff=false,bannerM=1,kick=[[0,0,0],[0,0,0]],cfl=[0,0],trT=[0,0],pe=.0167,pq=1,shOn=true,okT=0;const WCOL={warrior:'#ffd35a',mage:'#8fd8ff',ranger:'#a6e86a'};let cw=AW,ch=AH,ck=1;
const K={},mouse={x:0,y:0,on:false,down:false};
const edge={};
function toast(m,ms){const t=$('ar-toast');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',ms||2500)}
let homeView='priv',training=false,sOn=true,qLow=false;
try{const o=JSON.parse(localStorage.getItem('eldoria.arenaOpt')||'{}');sOn=o.s!==false;qLow=!!o.q}catch(e){}
function saveOpt(){try{localStorage.setItem('eldoria.arenaOpt',JSON.stringify({s:sOn,q:qLow}))}catch(e){}}
let lastM=0;
function show(name){const prev=screen;if(name==='opt'){lastM=msel;msel=0}else if(name==='menu'&&prev==='opt')msel=lastM;screen=name;if(name==='lobby'||name==='game')homeView='priv';if(name==='home')$('ar-home').dataset.v=homeView;if(name==='menu'||name==='opt')menuStart();else cancelAnimationFrame(mraf);for(const id of['ar-menu','ar-opt','ar-home','ar-local','ar-lobby','ar-near','ar-p2p'])$(id).classList.toggle('on',id==='ar-'+name);$('ar-game').classList.toggle('on',name==='game');if(name!=='game')cancelAnimationFrame(raf);}
function texts(){root.dir=isAr()?'rtl':'ltr';root.querySelectorAll('[data-t]').forEach(e=>e.textContent=tt(e.dataset.t));
 $('ar-b-local').innerHTML=`${ICO('pad')}${tt('local')}<small style="display:block;font-weight:normal;font-size:8px;opacity:.85;margin-top:4px">${tt('localS')}</small>`;
 $('ar-b-near').textContent=tt('nearBtn');$('ar-b-p2p').textContent=tt('p2pBtn');$('ar-b-create').textContent=tt('create');$('ar-b-quick').textContent=tt('quick');$('ar-b-join').textContent=tt('join');$('ar-jcode').placeholder=tt('code');
 $('ar-lhelp').innerHTML=tt('hLocal');$('ar-ohelp').innerHTML=tt('hOnline');$('ar-o-ex').textContent=tt('exit');$('ar-lt').textContent=tt('title');
 buildMenu();for(const id of['ar-cls','ar-cls1','ar-cls2','ar-cls3'])buildCls(id);for(const id of['ar-gen','ar-gen1','ar-gen2','ar-gen3'])buildGen(id)}
function buildCls(id){const el=$(id);el.innerHTML='';for(const c of['warrior','mage','ranger']){const b=document.createElement('button');b.dataset.c=c;b.innerHTML=`<span class="ic">${CLSI[c]}</span>${tt(c)}<small>${tt(c+'S')}</small>`;b.onclick=()=>pickCls(id,c);el.appendChild(b)}markCls()}
function buildGen(id){const el=$(id);el.innerHTML='';for(const g of['m','f']){const b=document.createElement('button');b.dataset.g=g;b.textContent=tt(g==='m'?'hero':'heroine');b.onclick=()=>pickGen(id,g);el.appendChild(b)}markGen()}
function genSel(id){return id==='ar-gen1'?lg[0]:id==='ar-gen2'?lg[1]:myGen}
function markGen(){for(const id of['ar-gen','ar-gen1','ar-gen2','ar-gen3'])for(const b of $(id).children)b.classList.toggle('on',b.dataset.g===genSel(id))}
function pickGen(id,g){if(id==='ar-gen1')lg[0]=g;else if(id==='ar-gen2')lg[1]=g;else{myGen=g;if(id==='ar-gen3'&&net)net.send({t:'gen',g})}markGen()}
function curSel(id){return id==='ar-cls1'?lc[0]:id==='ar-cls2'?lc[1]:myCls}
function markCls(){for(const id of['ar-cls','ar-cls1','ar-cls2','ar-cls3'])for(const b of $(id).children)b.classList.toggle('on',b.dataset.c===curSel(id))}
function pickCls(id,c){if(id==='ar-cls1')lc[0]=c;else if(id==='ar-cls2')lc[1]=c;else{myCls=c;if(id==='ar-cls3'&&net)net.send({t:'cls',c})}markCls()}

/* ---------- open / close ---------- */
function open(){if(on)return;on=true;window.ARENA_ON=true;root.classList.add('on');document.body.classList.add('arena-open');
 try{myName=(localStorage.getItem('eldoria.arenaName')||(($('nm')||{}).value)||'Player').slice(0,12)}catch(e){myName='Player'}
 $('ar-name').value=myName;try{$('ar-srv').value=localStorage.getItem('eldoria.arenaServer')||''}catch(e){}
 texts();$('ar-hst').textContent='';$('ar-hst').className='ar-st';show('menu')}
function close(){if(!on)return;netClose();on=false;window.ARENA_ON=false;root.classList.remove('on');document.body.classList.remove('arena-open');stopGame();cancelAnimationFrame(raf)}
function saveName(){myName=($('ar-name').value||'Player').replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,12)||'Player';try{localStorage.setItem('eldoria.arenaName',myName)}catch(e){}return myName}
window.openArena=open;
const btn=$('arena-btn');if(btn)btn.onclick=open;
if(/[?&]arena\b/.test(location.search))addEventListener('load',()=>setTimeout(open,300));

/* ---------- audio ---------- */
let AC=null;function ac(){if(!AC)try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume()}
function tone(f,d,type,v,sl){if(!AC||!sOn)return;try{const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type||'square';o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*sl),t+d);g.gain.setValueAtTime(v||.06,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
function noise(d,v){if(!AC||!sOn)return;try{const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=v||.08;s.connect(g).connect(AC.destination);s.start()}catch(e){}}
const SND={nav:()=>{tone(520,.05,'square',.05);setTimeout(()=>tone(780,.05,'square',.05),45)},ok:()=>{tone(660,.08,'square',.07);setTimeout(()=>tone(990,.14,'square',.07),70)},swing:()=>noise(.12,.1),hit:()=>{tone(150,.14,'sawtooth',.09,.5);noise(.06,.07)},shoot:()=>tone(520,.1,'triangle',.06,.5),dash:()=>noise(.1,.05),wave:()=>tone(110,.35,'sawtooth',.09,.4),spark:()=>tone(900,.04,'square',.03),
 ko:()=>{tone(220,.5,'sawtooth',.1,.3)},round:()=>tone(440,.18,'square',.07),fight:()=>{tone(660,.15,'square',.08);setTimeout(()=>tone(880,.25,'square',.08),120)},match:()=>{[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.25,'triangle',.09),i*130))}};

/* ---------- input ---------- */
const GAMEKEYS=new Set(['KeyW','KeyA','KeyS','KeyD','KeyF','KeyG','KeyH','KeyJ','KeyK','KeyL','KeyE','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Period','Comma','Slash','Semicolon','Quote','KeyQ','KeyR','KeyT','KeyC','KeyV','Space','ShiftLeft','ShiftRight','KeyX','Digit1']);
addEventListener('keydown',e=>{if(!on)return;ac();
 const typing=e.target&&e.target.tagName==='INPUT';
 if(!typing){if(GAMEKEYS.has(e.code))e.preventDefault();K[e.code]=true}
 if(e.code==='Escape'){e.preventDefault();if(screen==='game')askExit();else if(screen==='menu')close();else backFromSub()}
 else if(screen==='menu'||screen==='opt')menuKey(e)
 else if(typing&&e.code==='Enter'&&e.target.id==='ar-jcode')joinRoom();
 e.stopImmediatePropagation()},true);
addEventListener('keyup',e=>{if(!on)return;K[e.code]=false;e.stopImmediatePropagation()},true);
addEventListener('blur',()=>{for(const k in K)K[k]=false});
cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width*AW;mouse.y=(e.clientY-r.top)/r.height*AH;if(e.pointerType==='mouse')mouse.on=true});
cv.addEventListener('pointerdown',e=>{ac();if(e.pointerType==='mouse'&&e.button===2){mouse.rdown=true;mouse.on=true;return}if(e.pointerType==='mouse'){mouse.down=true;mouse.on=true;cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointerup',e=>{mouse.down=false;mouse.rdown=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
/* touch controls */
const TC={mx:0,my:0,atk:false,blk:false,dash:false,skill:false,ult:false,id:null};
(function(){const joy=$('ar-joy'),knob=$('ar-knob');let ox=0,oy=0;
 const mv=e=>{let dx=(e.clientX-ox)/55,dy=(e.clientY-oy)/55;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}TC.mx=Math.abs(dx)<.12?0:dx;TC.my=Math.abs(dy)<.12?0:dy;knob.style.transform=`translate(${dx*45}px,${dy*45}px)`};
 joy.addEventListener('pointerdown',e=>{ac();TC.id=e.pointerId;joy.setPointerCapture(e.pointerId);const r=joy.getBoundingClientRect();ox=r.left+r.width/2;oy=r.top+r.height/2;mv(e);e.preventDefault()});
 joy.addEventListener('pointermove',e=>{if(e.pointerId===TC.id)mv(e)});
 const up=e=>{if(e.pointerId!==TC.id)return;TC.id=null;TC.mx=TC.my=0;knob.style.transform=''};joy.addEventListener('pointerup',up);joy.addEventListener('pointercancel',up);
 const hold=(id,fn)=>{const b=$(id);b.addEventListener('pointerdown',e=>{ac();b.setPointerCapture(e.pointerId);fn(true);e.preventDefault()});const u=()=>fn(false);b.addEventListener('pointerup',u);b.addEventListener('pointercancel',u)};
 hold('ar-ta',v=>TC.atk=v);hold('ar-td',v=>{if(v)TC.dash=true});hold('ar-ts',v=>{if(v)TC.skill=true});hold('ar-tk',v=>TC.blk=v);hold('ar-tu',v=>{if(v)TC.ult=true})})();
function pads(){const a=[],ps=navigator.getGamepads?navigator.getGamepads():[];for(const g of ps)if(g&&g.connected)a.push(g);return a}
const dz=v=>Math.abs(v)<.2?0:v;
function padInput(g,key){const b=i=>!!(g.buttons[i]&&g.buttons[i].pressed);const o={mx:dz(g.axes[0]||0),my:dz(g.axes[1]||0),ax:dz(g.axes[2]||0),ay:dz(g.axes[3]||0),atk:b(0)||b(7),blk:b(6),dash:false,skill:false,ult:false};
 if(b(14))o.mx=-1;if(b(15))o.mx=1;if(b(12))o.my=-1;if(b(13))o.my=1;
 const d=b(1)||b(4),s=b(2)||b(5),u=b(3);const e=edge[key]||(edge[key]={});if(d&&!e.d)o.dash=true;if(s&&!e.s)o.skill=true;if(u&&!e.u)o.ult=true;e.d=d;e.s=s;e.u=u;return o}
function kbInput(map,key){const k=c=>Array.isArray(c)?c.some(x=>!!K[x]):!!K[c];const o={mx:(k(map.r)?1:0)-(k(map.l)?1:0),my:(k(map.d)?1:0)-(k(map.u)?1:0),ax:0,ay:0,atk:k(map.a),blk:k(map.b),dash:false,skill:false,ult:false};
 const e=edge[key]||(edge[key]={});const d=k(map.dh),s=k(map.sk),u=k(map.ul);if(d&&!e.d)o.dash=true;if(s&&!e.s)o.skill=true;if(u&&!e.u)o.ult=true;e.d=d;e.s=s;e.u=u;return o}
function merge(a,b){if(!b)return a;if(!a)return b;const o={mx:a.mx+b.mx,my:a.my+b.my,ax:a.ax||b.ax,ay:a.ay||b.ay,atk:a.atk||b.atk,dash:a.dash||b.dash,skill:a.skill||b.skill,blk:a.blk||b.blk,ult:a.ult||b.ult};const m=Math.hypot(o.mx,o.my);if(m>1){o.mx/=m;o.my/=m}return o}
const KM1={l:'KeyA',r:'KeyD',u:'KeyW',d:'KeyS',a:['KeyX','KeyF'],dh:['ShiftLeft','KeyG'],sk:['KeyH','Digit1'],b:'KeyR',ul:'KeyT'},KM2={l:'ArrowLeft',r:'ArrowRight',u:'ArrowUp',d:'ArrowDown',a:'Period',dh:'Comma',sk:'Slash',b:'Semicolon',ul:'Quote'};
const KMO={l:'KeyA',r:'KeyD',u:'KeyW',d:'KeyS',a:['KeyX','KeyJ'],dh:['ShiftLeft','KeyK'],sk:['KeyL','Digit1'],b:'KeyQ',ul:'KeyR'};
function localInputs(){const ps=pads();let i1=kbInput(KM1,'k1'),i2=kbInput(KM2,'k2');
 if(ps.length>=2){i1=merge(i1,padInput(ps[0],'g0'));i2=merge(i2,padInput(ps[1],'g1'))}else if(ps.length===1){i2=merge(i2,padInput(ps[0],'g0'))}
 return[i1,i2]}
function onlineInput(){let o=merge(kbInput(KMO,'o1'),kbInput(KM2,'o2'));const ps=pads();if(ps[0])o=merge(o,padInput(ps[0],'og'));
 if(mouse.on&&view){const me=view.p[mySlot];if(me){const dx=mouse.x-me.x,dy=mouse.y-me.y,m=Math.hypot(dx,dy);if(m>8&&!(o.ax||o.ay)){o.ax=dx/m;o.ay=dy/m}}if(mouse.down)o.atk=true;if(mouse.rdown)o.blk=true}
 if(TC.mx||TC.my){o.mx=TC.mx;o.my=TC.my}if(TC.atk)o.atk=true;if(TC.blk)o.blk=true;if(TC.ult){o.ult=true;TC.ult=false}if(TC.dash){o.dash=true;TC.dash=false}if(TC.skill){o.skill=true;TC.skill=false}
 return o}

/* ---------- networking ---------- */
function wsUrl(){let v='';try{v=localStorage.getItem('eldoria.arenaServer')||''}catch(e){}v=v.trim();
 if(v){if(/^https?:\/\//i.test(v))v=v.replace(/^http/i,'ws');else if(!/^wss?:\/\//i.test(v))v='ws://'+v;if(!/\/arena\/?$/.test(v))v=v.replace(/\/+$/,'')+'/arena';return v}
 if(window.ELDORIA_SERVER)return window.ELDORIA_SERVER.replace(/^http/,'ws').replace(/\/$/,'')+'/arena';
 if(/^https?:$/.test(location.protocol))return(location.protocol==='https:'?'wss://':'ws://')+location.host+'/arena';return''}
function netClose(){if(net){net.dead=true;try{net.ws.close()}catch(e){}clearInterval(net.pt);clearInterval(net.it);clearInterval(net.lt);net=null}}
function connect(st){return new Promise((res,rej)=>{
 const url=wsUrl();if(!url){rej(new Error('nourl'));return}
 st.textContent=tt('conn');st.className='ar-st';let ws;try{ws=new WebSocket(url)}catch(e){rej(e);return}
 const n={ws,slot:0,code:'',send:o=>{if(ws.readyState===1)ws.send(JSON.stringify(o))},dead:false};
 const to=setTimeout(()=>{try{ws.close()}catch(e){}rej(new Error('timeout'))},7000);
 ws.onopen=()=>{clearTimeout(to);net=n;n.pt=setInterval(()=>n.send({t:'p',ts:performance.now()}),2000);n.send({t:'p',ts:performance.now()});res(n)};
 ws.onerror=()=>{clearTimeout(to);rej(new Error('err'))};
 ws.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}onNet(m)};
 ws.onclose=()=>{clearTimeout(to);if(net===n){net=null;clearInterval(n.pt);clearInterval(n.it);if(on&&mode==='online'){toast(tt('connfail'),4000);stopGame();show('home')}}}})}
function homeErr(m){const s=$('ar-hst');s.textContent=m;s.className='ar-st err'}
async function goOnline(first){
 saveName();try{localStorage.setItem('eldoria.arenaServer',$('ar-srv').value.trim())}catch(e){}
 const st=$('ar-hst');mode='online';
 if(!wsUrl()){homeErr(tt('connfail'));return}
 try{netClose();await connect(st);first(net)}catch(e){homeErr(tt('connfail'))}}
function createRoom(){goOnline(n=>n.send({t:'create',name:myName,cls:myCls,g:myGen}))}
function joinRoom(){const c=$('ar-jcode').value.trim().toUpperCase();if(c.length!==4){homeErr(tt('enter'));$('ar-jcode').focus();return}goOnline(n=>n.send({t:'join',code:c,name:myName,cls:myCls,g:myGen}))}
function quickMatch(){goOnline(n=>n.send({t:'quick',name:myName,cls:myCls,g:myGen}))}
function onNet(m){switch(m.t){
 case 'rooms':if(screen==='near')renderRooms(m.rooms||[]);break;
 case 'q':ping=Math.round(performance.now()-m.ts);break;
 case 'err':homeErr(tt(m.e==='full'?'full':'noroom'));netClose();show('home');break;
 case 'queued':show('lobby');$('ar-lcode').textContent='VS';$('ar-lst').textContent=tt('queued');$('ar-lst').className='ar-st';$('ar-o-ready').style.display='none';setPl([myName,null],[0,0]);break;
 case 'joined':net.slot=m.slot;mySlot=m.slot;net.code=m.code;show('lobby');$('ar-lcode').textContent=m.code;$('ar-o-ready').style.display='';break;
 case 'lobby':{if(screen==='game'){break}
  $('ar-lcode').textContent=m.code||'';setPl(m.names,m.ready);for(let i=0;i<3;i++);
  const both=m.names[0]&&m.names[1];$('ar-lst').textContent=both?'':tt('wait');$('ar-lst').className='ar-st';
  const me=m.ready[net.slot];$('ar-o-ready').textContent=me?tt('notready'):tt('ready');$('ar-o-ready').dataset.v=me?'1':'';$('ar-o-ready').classList.toggle('dim',!both);
  myCls=m.cls[net.slot];myGen=m.gen[net.slot];markCls();markGen();break}
 case 'start':names=m.names.map(x=>x||'?');gens=m.gen||['m','f'];theme=m.theme|0;beginOnline();break;
 case 's':onSnap(m.s);break;
 case 'left':toast(tt('left'),3500);netClose();stopGame();show('home');break}}
function setPl(n,r){for(let i=0;i<2;i++){const e=$('ar-pl'+i);e.textContent=(n[i]||'—')+(i===(net?net.slot:0)?' *':'');e.className=r&&r[i]?'rd':''}}
function onSnap(s){const now=performance.now();snaps.push({rt:now,s});if(snaps.length>8)snaps.shift();if(s.ev)for(const ev of s.ev)doEvent(ev);if(!view)view=s}

/* ---------- game start / stop ---------- */
function resize(){const G=$('ar-game');portrait=innerWidth<innerHeight&&innerWidth<820;G.classList.toggle('por',portrait);const w=G.clientWidth,h=G.clientHeight,sc=portrait?w/AW:Math.min(w/AW,h/AH),dpr=Math.min(2,window.devicePixelRatio||1);cw=Math.floor(AW*sc);ch=Math.floor(AH*sc);cv.style.width=cw+'px';cv.style.height=ch+'px';cv.width=Math.floor(cw*dpr);cv.height=Math.floor(ch*dpr);ck=cv.width/AW;
 const hh=portrait?Math.round(cw*.36):0;hv.style.width=cw+'px';hv.style.height=hh+'px';hv.width=Math.floor(cw*dpr);hv.height=Math.floor(hh*dpr);hk=hv.width/390;$('ar-rot').textContent=tt('rot');$('ar-rot').classList.toggle('on',portrait&&touchDev&&!rotOff)}
$('ar-rot').onclick=()=>{rotOff=true;$('ar-rot').classList.remove('on')};
addEventListener('resize',()=>{if(on&&screen==='game')resize()});addEventListener('orientationchange',()=>setTimeout(()=>{if(on&&screen==='game')resize()},200));
function resetView(){snaps=[];view=null;fx=[];shake=0;banner=null;trail=[[],[]];overShown=false;paused=false;hurt=[0,0];walk=[0,0];$('ar-over').classList.remove('on');$('ar-o-re').classList.remove('dim')}
function enterGame(){show('game');resize();$('ar-touch').classList.toggle('on',touchDev&&(mode==='online'||mode==='host'));lastT=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
function beginOnline(){mode='online';mySlot=net.slot;resetView();enterGame();clearInterval(net.it);net.it=setInterval(()=>{const i=onlineInput();net.send({t:'i',mx:+i.mx.toFixed(2),my:+i.my.toFixed(2),ax:+i.ax.toFixed(2),ay:+i.ay.toFixed(2),atk:i.atk,blk:i.blk,dash:i.dash,skill:i.skill,ult:i.ult})},33)}
function beginLocal(){mode='local';names=[tt('p1'),tt('p2')];gens=lg.slice();theme=Math.floor(Math.random()*10);sim=S.create(lc[0],lc[1]);S.start(sim);mySlot=-1;resetView();enterGame()}
function stopGame(){if(net)clearInterval(net.it);sim=null;resetView();$('ar-touch').classList.remove('on')}
function leaveGame(){if((mode==='online'||mode==='host')&&net){net.send({t:'leave'});netClose()}stopGame();show('home')}
function askExit(){if(mode==='local'&&!paused&&!overShown){paused=true;showOver(tt('paused'),'',tt('exit'),tt('resume'),()=>{leaveLocal()},()=>{paused=false;$('ar-over').classList.remove('on')});return}
 if(overShown){mode==='local'?leaveLocal():leaveGame();return}leaveGame()}
function leaveLocal(){stopGame();if(training){training=false;show('menu')}else show('local')}
function showOver(h,s,exT,reT,exF,reF){$('ar-oh').textContent=h;$('ar-os').textContent=s;$('ar-o-ex').textContent=exT;$('ar-o-re').textContent=reT;$('ar-o-ex').onclick=exF;$('ar-o-re').onclick=reF;$('ar-over').classList.add('on')}
function backFromSub(){if(screen==='near'){netClose();show('home')}else if(screen==='p2p'){p2pReset();show('home')}else if(screen==='lobby'){if(net){net.send({t:'leave'});netClose()}show('home')}else if(screen==='local'||screen==='home'||screen==='opt')show('menu');else close()}

/* ---------- events -> fx ---------- */
function doEvent(ev){
 const P=(x,y,c,n,sp,l0)=>{n=Math.ceil(n*pq);for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(.3+Math.random())*sp,l=l0||.35+Math.random()*.3;fx.push({k:'p',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l,m:l,c})}},RF=(x,y,sh)=>{fx.push({k:'rf',x,y,l:.24,m:.24});shake=Math.max(shake,sh)};
 switch(ev.k){
 case 'block':P(ev.x,ev.y,'#9ad0ff',6,110);SND.spark();shake=Math.max(shake,2);break;
 case 'gbreak':P(ev.x,ev.y,'#ffd35a',16,190);fx.push({k:'t',x:ev.x,y:ev.y-30,s:tt('gbk'),l:1,m:1});SND.ko();shake=Math.max(shake,8);break;
 case 'counter':cfl[ev.t]=.14;P(ev.x,ev.y,'#fff',14,200);fx.push({k:'w',x:ev.x,y:ev.y,r:70,c:'warrior',l:.4,m:.4});fx.push({k:'t',x:ev.x,y:ev.y-30,s:tt('cnt'),l:1,m:1});SND.wave();shake=Math.max(shake,6);break;
 case 'awake':P(ev.x,ev.y,'#ff5a3a',20,200);fx.push({k:'t',x:ev.x,y:ev.y-34,s:tt('awk'),l:1.3,m:1.3});SND.wave();shake=Math.max(shake,8);break;
 case 'ult':fx.push({k:'w',x:ev.x,y:ev.y,r:110,c:ev.c==='mage'?'mage':'warrior',l:.5,m:.5});SND.wave();break;
 case 'slash':fx.push({k:'sw',x:ev.x,y:ev.y,a:ev.a,l:.3,m:.3});SND.swing();RF(ev.x,ev.y,10);break;
 case 'hit':{const src=view&&view.p[1-ev.t],mg=ev.h?4:2.5;P(ev.x,ev.y,src?WCOL[src.c]:'#ffd35a',ev.h?6:4,190,.15);P(ev.x,ev.y,'#ff5a4a',2,120);fx.push({k:'n',x:ev.x,y:ev.y-24,v:ev.v,l:.8,m:.8});shake=Math.max(shake,ev.v>15?7:4);hurt[ev.t]=.05;kick[ev.t]=[(ev.kx||0)*mg,(ev.ky||0)*mg,.12];SND.hit();break}
 case 'swing':swFlip[ev.t]=!swFlip[ev.t];fx.push({k:'sw',x:ev.x,y:ev.y,a:ev.a,l:.2,m:.2});SND.swing();break;
 case 'shoot':SND.shoot();if(ev.u)RF(ev.x,ev.y,8);break;
 case 'dash':P(ev.x,ev.y+10,'#cfd6ff',6,90);SND.dash();break;
 case 'wave':fx.push({k:'w',x:ev.x,y:ev.y,r:ev.r,c:ev.c,l:.45,m:.45});SND.wave();shake=Math.max(shake,4);if(ev.u)RF(ev.x,ev.y,10);break;
 case 'spark':P(ev.x,ev.y,'#ffd75e',5,110);SND.spark();break;
 case 'round':banner=tt('round')+' '+ev.r;bannerT=bannerM=1.4;SND.round();break;
 case 'fight':banner=tt('fight');bannerT=bannerM=.9;SND.fight();break;
 case 'ko':banner=ev.w<0?tt('draw'):tt('ko');bannerT=bannerM=2.2;SND.ko();shake=10;break;
 case 'match':SND.match();break}}

/* ---------- main frame ---------- */
const FIXED=1/60;
function frame(t){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(t-lastT)/1000);lastT=t;gtime+=dt;pe+=(dt-pe)*.05;if(qLow){pq=.4}else if(pe>.026){pq=.4;shOn=false;okT=0}else if(pe>.02){pq=.5;okT=0}else if(pe<.0175){okT+=dt;if(okT>4){pq=1;shOn=true;okT=0}}else okT=0;
 if(mode==='local'&&sim&&!paused){const ins=localInputs();if(training){const a=sim.p[0],b=sim.p[1];if(a.hp<a.mh*.6)a.hp=a.mh;if(b.hp<b.mh*.6)b.hp=b.mh;sim.tm=S.ROUND_TIME;a.sp=Math.min(100,a.sp+dt*18);S.setInput(sim,0,merge(ins[0],ins[1]));S.setInput(sim,1,S.mkInput())}else{S.setInput(sim,0,ins[0]);S.setInput(sim,1,ins[1])}acc+=dt;let n=0;while(acc>=FIXED&&n++<6){S.step(sim,FIXED);acc-=FIXED}
  for(const ev of sim.ev)doEvent(ev);sim.ev=[];view=S.snapshot(sim,false);
  if(sim.ph==='mend'&&!overShown)endLocal();
  const ps=pads();if(overShown&&ps.length){const g=ps[0];if(g.buttons[0]&&g.buttons[0].pressed&&!edge.ra){edge.ra=1;$('ar-o-re').click()}if(!(g.buttons[0]&&g.buttons[0].pressed))edge.ra=0}}
 else if(mode==='host'&&sim)hostFrame(dt);
 else if(mode==='online'){view=interp();if(view&&view.ph==='mend'&&!overShown)endOnline()}
 else if(mode==='local'&&paused){}
 for(let i=0;i<2;i++){hurt[i]=Math.max(0,hurt[i]-dt);cfl[i]=Math.max(0,cfl[i]-dt);kick[i][2]=Math.max(0,kick[i][2]-dt)}
 bannerT-=dt;shake*=Math.pow(.003,dt);
 for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.l-=dt;if(f.k==='p'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.92;f.vy*=.92}else if(f.k==='n')f.y-=30*dt;if(f.l<=0)fx.splice(i,1)}
 if(view)for(let i=0;i<2;i++){const p=view.p[i],pp=prevPos[i];const mv=Math.hypot(p.x-pp[0],p.y-pp[1]);prevMoving[i]=mv>.4;if(mv>.4)walk[i]+=dt*10;trT[i]-=dt;pp[0]=p.x;pp[1]=p.y;
  const tr=trail[i];if(p.da&&trT[i]<=0){trT[i]=.045;tr.push({x:p.x,y:p.y,c:p.c,f:p.f,l:.16})}for(let j=tr.length-1;j>=0;j--){tr[j].l-=dt;if(tr[j].l<=0)tr.splice(j,1)}}
 draw()}
function interp(){if(!snaps.length)return null;const rt=performance.now()-120;let a=null,b=null;
 for(let i=snaps.length-1;i>=0;i--){if(snaps[i].rt<=rt){a=snaps[i];b=snaps[i+1]||null;break}}
 if(!a)return snaps[0].s;if(!b)return a.s;
 const f=Math.min(1,(rt-a.rt)/Math.max(1,b.rt-a.rt)),A=a.s,B=b.s;
 const o=Object.assign({},B);o.p=B.p.map((p,i)=>Object.assign({},p,{x:A.p[i].x+(p.x-A.p[i].x)*f,y:A.p[i].y+(p.y-A.p[i].y)*f}));
 const am=new Map(A.pr.map(p=>[p.i,p]));o.pr=B.pr.map(p=>{const q=am.get(p.i);return q?Object.assign({},p,{x:q.x+(p.x-q.x)*f,y:q.y+(p.y-q.y)*f}):p});return o}
function endLocal(){overShown=true;const w=view.win;const nm=w>=0?names[w]+' '+tt('wins'):tt('draw');showOver(w>=0?tt('victory'):tt('draw'),nm+'  ('+view.w[0]+' - '+view.w[1]+')',tt('exit'),tt('rematch'),()=>leaveLocal(),()=>{$('ar-over').classList.remove('on');overShown=false;sim=S.create(lc[0],lc[1]);S.start(sim);fx=[];acc=0;theme=Math.floor(Math.random()*10)})}
function endOnline(){overShown=true;const w=view.win,me=mySlot;let h,s=names[0]+' '+view.w[0]+' - '+view.w[1]+' '+names[1];h=w<0?tt('draw'):w===me?tt('victory'):tt('defeat');
 showOver(h,s,tt('exit'),tt('rematch'),()=>leaveGame(),()=>{if(net){net.send({t:'ready',v:true});$('ar-os').textContent=tt('wait');$('ar-o-re').classList.add('dim')}});
}

/* ---------- rendering (uses the story game's own pixel-art sprites, ground, trees and weapons) ---------- */
const HALF=document.createElement('canvas');HALF.width=AW/2;HALF.height=AH/2;const HC=HALF.getContext('2d');
const FL=document.createElement('canvas');FL.width=64;FL.height=80;const FC=FL.getContext('2d');
function sil(sp,fi,bx,by,a,ox,oy){FC.setTransform(1,0,0,1,0,0);FC.globalCompositeOperation='source-over';FC.clearRect(0,0,64,80);FC.imageSmoothingEnabled=false;FC.setTransform(.5,0,0,.5,32-bx*.5,64-by*.5);pxDrawTo(FC,sp,fi,'n',bx,by,false,PXSC,0);FC.setTransform(1,0,0,1,0,0);FC.globalCompositeOperation='source-atop';FC.fillStyle='#fff';FC.fillRect(0,0,64,80);HC.imageSmoothingEnabled=false;HC.globalAlpha=a;HC.drawImage(FL,bx-64+ox,by-128+oy,128,160);HC.globalAlpha=1}
let bgHalf=null,bgTheme=-1,PW={warrior:'w1',mage:'m0',ranger:'r1'};
const TIND=[]; 
function themeR(){return REG[theme%REG.length]}
function mkBg(){const R=themeR(),c=document.createElement('canvas');c.width=AW;c.height=AH;const g=c.getContext('2d');
 const real=ctx;
 for(let ty=0;ty<Math.ceil(AH/T);ty++)for(let tx=0;tx<Math.ceil(AW/T);tx++){
  const ring=Math.hypot(tx*T+16-AW/2,ty*T+16-AH/2),lane=Math.abs(ty*T+16-AH/2)<20&&(tx*T<150||tx*T>AW-150);
  groundTile0(g,tx,ty,lane?3:0,R)}
 /* spawn stones */
 for(const sp of S.SPAWN){g.fillStyle='rgba(255,230,160,.10)';g.beginPath();g.arc(sp[0],sp[1],30,0,6.283);g.fill();g.strokeStyle='rgba(235,208,137,.45)';g.lineWidth=2;g.beginPath();g.arc(sp[0],sp[1],30,0,6.283);g.stroke()}
 const h=document.createElement('canvas');h.width=AW/2;h.height=AH/2;const hg=h.getContext('2d');hg.imageSmoothingEnabled=true;hg.drawImage(c,0,0,AW/2,AH/2);bgHalf=h;bgTheme=theme}
/* what to draw, depth-sorted: trees (border + groves) and fighters */
function sceneTrees(){if(TIND.length&&TIND.th===theme)return TIND;TIND.length=0;TIND.th=theme;const cols=Math.ceil(AW/T),rows=Math.ceil(AH/T),B=new Set();
 for(let tx=0;tx<cols;tx++){B.add(tx+',0');B.add(tx+','+(rows-1))}for(let ty=0;ty<rows;ty++){B.add('0,'+ty);B.add((cols-1)+','+ty)}
 for(const o of S.OBS)for(let x=o[0];x<o[0]+o[2];x+=T)for(let y=o[1];y<o[1]+o[3];y+=T)B.add((x/T)+','+(y/T));
 for(const k of B){const[a,b]=k.split(',').map(Number);TIND.push({tx:a,ty:b,y:b*T+31})}TIND.sort((a,b)=>a.y-b.y);return TIND}
function withCtx(g,fn){const old=ctx;ctx=g;try{fn()}finally{ctx=old}}
function drawHero(p,i,t){const g=HC,kk=kick[i],kd=kk[2]>0?kk[2]/.12:0,x=Math.round(p.x+kk[0]*kd),y=Math.round(p.y+kk[1]*kd),rk=prevMoving[i]?Math.floor(walk[i])&3:0,bob=prevMoving[i]?((rk&1)?0:-2):(Math.floor(t*2.2+i)&1?-1:0);
 const sp=heroSprite(p.c,gens[i]==='f',undefined),fi=prevMoving[i]?[1,0,2,0][rk]:0;
 if(p.inv&&!p.da)g.globalAlpha=.7;
 softShadow(x,y+10,11,4.5);
 /* team ring so the two fighters are easy to tell apart */
 g.strokeStyle=i?'rgba(255,120,100,.7)':'rgba(120,190,255,.7)';g.lineWidth=2;g.beginPath();g.ellipse(x,y+10,15,6,0,0,6.283);g.stroke();
 const by=Math.round((y+bob*.5)/2)*2,bx=Math.round(x/2)*2;
 if(cfl[i]>0)for(const o of[[-2,0],[2,0],[0,-2],[0,2]])sil(sp,fi,bx,by+13,1,o[0],o[1]);
 pxDrawTo(g,sp,fi,'n',bx,by+13,false,PXSC,0);
 if(hurt[i]>0)sil(sp,fi,bx,by+13,.9,0,0);else if(p.ut>0&&(Math.floor(t*22)&1))sil(sp,fi,bx,by+13,.65,0,0);
 {const W2=sp.w*PXSC,ox=bx-W2/2,oy=by+13-sp.h*PXSC,ey=oy+(HERO_EYES.y+1)*PXSC,dir=Math.cos(p.f)>.25?1:Math.cos(p.f)<-.25?0:-1;
  for(const ex0 of[HERO_EYES.x1,HERO_EYES.x2]){const ex=ox+(ex0+1)*PXSC;g.fillStyle='#fff';g.fillRect(ex,ey,4,2);g.fillStyle='#1d1a20';g.fillRect(ex+(dir===1?2:0),ey,2,2)}}
 if(p.c==='mage'){g.save();g.fillStyle='rgba(126,240,255,'+(.5+.3*Math.sin(t*4))+')';g.fillRect(bx-2,by+13-sp.h*PXSC+18*PXSC,4,4);g.restore()}
 const W=WPD[PW[p.c]],fp={c:p.c,sw:p.sw,sflip:swFlip[i],fx:Math.cos(p.f),fy:Math.sin(p.f)};
 {const oldP=P;P=Object.assign({x:p.x,y:p.y,vx:0,vy:0,mode:'normal',guns:{},swm:0,gl:0,mv:0,run:0,walk:0,spin:0,inv:0},fp);try{drawWeapon(x,y-4+bob,p.f,fp,W)}catch(e){if(!window.__awe){window.__awe=1;console.error('arena weapon:',e.message)}}finally{P=oldP}}
 g.globalAlpha=1;
 if(p.bk){g.strokeStyle='rgba(150,210,255,.9)';g.lineWidth=3;g.beginPath();g.arc(x,y-6,22,p.f-1.2,p.f+1.2);g.stroke();g.fillStyle='rgba(150,210,255,.18)';g.beginPath();g.arc(x,y-6,22,0,6.283);g.fill()}
 if(p.aw){g.strokeStyle='rgba(255,90,50,'+(.5+.3*Math.sin(t*14))+')';g.lineWidth=3;g.beginPath();g.ellipse(x,y-6,17+Math.sin(t*9)*2,26,0,0,6.283);g.stroke()}

 if(p.ut>0){const W0=S.ULT_WIND[p.c]||.4,q=Math.min(1,1-p.ut/W0);g.strokeStyle='rgba(255,230,140,.3)';g.lineWidth=2;g.beginPath();g.ellipse(x,y+10,36,14,0,0,6.283);g.stroke();g.fillStyle='rgba(255,220,120,'+(.1+.22*q)+')';g.beginPath();g.ellipse(x,y+10,36*q,14*q,0,0,6.283);g.fill();g.strokeStyle='#fff3c0';g.lineWidth=4;g.beginPath();g.ellipse(x,y+10,36,14,0,-1.5708,-1.5708+6.283*q);g.stroke()}
 if(p.ut>0){g.fillStyle='rgba(255,230,140,'+(.25+.25*Math.sin(t*30))+')';g.fillRect(x-9,y-70,18,80);g.strokeStyle='#fff3c0';g.lineWidth=2;g.beginPath();g.arc(x,y-6,26-p.ut*20,0,6.283);g.stroke()}
 if(p.gd<100&&!p.bk){g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x-12,y+17,24,3);g.fillStyle=p.gb?'#d02a2a':'#9ad0ff';g.fillRect(x-12,y+17,24*p.gd/100,3)}
 if(p.sl){g.strokeStyle='rgba(140,210,255,.85)';g.lineWidth=3;g.beginPath();g.arc(x,y-6,20,0,6.283);g.stroke()}
 if(p.st){for(let k=0;k<3;k++){const a=t*5+k*2.1;g.fillStyle='#ffe066';g.fillRect(Math.round(x+Math.cos(a)*14)-2,Math.round(y-34+Math.sin(a)*4),4,4)}}
}
function drawProj(g,p){if(p.k==='fire'){const gl=g.createRadialGradient(p.x,p.y,1,p.x,p.y,15);gl.addColorStop(0,'rgba(255,240,160,1)');gl.addColorStop(.4,'rgba(255,140,40,.9)');gl.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=gl;g.beginPath();g.arc(p.x,p.y,15,0,6.283);g.fill();g.fillStyle='#fff3c0';g.beginPath();g.arc(p.x,p.y,4,0,6.283);g.fill()}
 else{g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-26,-1,22,2);g.fillStyle='#e9e1c8';g.fillRect(-10,-1,18,2);g.fillStyle='#f4f4f4';g.fillRect(8,-3,5,6);g.fillStyle='#d62828';g.fillRect(-12,-3,5,2);g.fillRect(-12,1,5,2);g.restore()}}
function draw(){const g=cx;g.setTransform(ck,0,0,ck,0,0);g.imageSmoothingEnabled=false;
 if(!view){g.fillStyle='#0b100b';g.fillRect(0,0,AW,AH);return}
 if(bgTheme!==theme||!bgHalf)mkBg();const R=themeR(),t=gtime;
 tm=t;                                     /* the game's drawing code animates from this clock */
 HC.setTransform(1,0,0,1,0,0);HC.globalAlpha=1;HC.globalCompositeOperation='source-over';HC.drawImage(bgHalf,0,0);HC.setTransform(.5,0,0,.5,0,0);
 withCtx(HC,()=>{
  for(let i=0;i<2;i++)for(const tr of trail[i]){const sp=heroSprite(tr.c,gens[i]==='f',undefined),bx=Math.round(tr.x/2)*2,by=Math.round(tr.y/2)*2;HC.globalAlpha=tr.l/.16*.42;pxDrawTo(HC,sp,0,'n',bx,by+13,false,PXSC,0)}HC.globalAlpha=1;
  for(const f of fx){if(f.k==='w'){const q=1-f.l/f.m;HC.strokeStyle=f.c==='mage'?'rgba(140,210,255,'+(1-q)+')':'rgba(255,215,130,'+(1-q)+')';HC.lineWidth=6*(1-q)+1;HC.beginPath();HC.arc(f.x,f.y,f.r*q,0,6.283);HC.stroke();if(f.c==='mage'){HC.fillStyle='rgba(140,210,255,'+(.22*(1-q))+')';HC.fill()}}
   else if(f.k==='sw'){const q=1-f.l/f.m;HC.strokeStyle='rgba(255,255,255,'+(1-q)+')';HC.lineWidth=6;HC.beginPath();HC.arc(f.x,f.y,46,f.a-1.1,f.a+1.1);HC.stroke()}}
  /* depth-sorted trees and fighters */
  const items=sceneTrees().slice();const ord=[0,1];for(const i of ord)items.push({y:view.p[i].y+12,i});items.sort((a,b)=>a.y-b.y);
  for(const it of items){if(it.i!==undefined)drawHero(view.p[it.i],it.i,t);else drawDeco(R,it.tx*T,it.ty*T,it.tx,it.ty,hash(it.tx,it.ty))}
  for(const p of view.pr)drawProj(HC,p);
  for(const f of fx)if(f.k==='p'){HC.globalAlpha=Math.max(0,f.l/f.m);HC.fillStyle=f.c;HC.fillRect(f.x-2,f.y-2,4,4);HC.globalAlpha=1}
  /* warm light around the fighters, like the story game */
  HC.globalCompositeOperation='lighter';for(let i=0;i<2;i++){const p=view.p[i],gr=HC.createRadialGradient(p.x,p.y-6,2,p.x,p.y-6,70);gr.addColorStop(0,'rgba(255,214,140,.16)');gr.addColorStop(1,'rgba(255,214,140,0)');HC.fillStyle=gr;HC.fillRect(p.x-70,p.y-76,140,140)}HC.globalCompositeOperation='source-over'});
 /* blit the half-res buffer = the same chunky pixel look as the story */
 g.save();if(shake>.3&&shOn)g.translate(Math.round((Math.random()-.5)*shake),Math.round((Math.random()-.5)*shake));g.drawImage(HALF,0,0,AW,AH);
 /* region tint + vignette */
 const amb=Math.min(.35,(R.amb||.15)*.9);g.fillStyle='rgba('+(R.tint||'10,20,40')+','+amb+')';g.fillRect(0,0,AW,AH);
 const vg=g.createRadialGradient(AW/2,AH/2,AH*.35,AW/2,AH/2,AW*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=vg;g.fillRect(0,0,AW,AH);
 for(const f of fx)if(f.k==='n'){g.globalAlpha=Math.min(1,f.l*2);g.font='16px '+PF;g.textAlign='center';g.lineWidth=4;g.strokeStyle='#000';g.strokeText('-'+f.v,f.x,f.y);g.fillStyle='#ffd35a';g.fillText('-'+f.v,f.x,f.y);g.globalAlpha=1}
 for(const f of fx)if(f.k==='t'){g.globalAlpha=Math.min(1,f.l*2);g.font='24px '+PF;g.textAlign='center';g.lineWidth=5;g.strokeStyle='#120a00';g.strokeText(f.s,f.x,f.y-(1-f.l/f.m)*18);g.fillStyle='#ffe28a';g.fillText(f.s,f.x,f.y-(1-f.l/f.m)*18);g.globalAlpha=1}
 for(const f of fx)if(f.k==='rf'){const q=1-f.l/f.m,r=90+q*230,gr=g.createRadialGradient(f.x,f.y,2,f.x,f.y,r);gr.addColorStop(0,'rgba(255,255,255,'+(.8*(1-q))+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,AW,AH)}
 g.restore();hud(g,t);
 {let fa=0;if(view.ph==='rend')fa=Math.max(0,1-view.t/.3);else if(view.ph==='count'&&view.r>=1&&view.t<S.COUNT_TIME)fa=Math.max(0,1-(S.COUNT_TIME-view.t)/.3);if(fa>0){g.fillStyle='rgba(0,0,0,'+Math.min(1,fa)+')';g.fillRect(0,0,AW,AH)}}
 if(portrait)hudP()}
function panel(g,x,y,w,h){g.fillStyle='rgba(15,21,15,.88)';g.fillRect(x,y,w,h);g.strokeStyle='rgba(198,164,91,.6)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,w-1,h-1)}
function hud(g,t){const v=view,bw=290,F="'PS2P','Courier New',monospace";
 if(!portrait){for(let i=0;i<2;i++){const p=v.p[i],x=i?AW-14-bw:14,pc=p.hp/p.mh;
  panel(g,x-4,8,bw+8,80);
  g.fillStyle='#2a0f0f';g.fillRect(x,14,bw,16);const w=bw*pc;g.fillStyle=pc>.5?'#b8322a':pc>.25?'#c9772a':'#d02a2a';g.fillRect(i?x+bw-w:x,14,w,16);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(i?x+bw-w:x,14,w,5);
  g.font='8px '+F;g.fillStyle='#e0c57e';g.textAlign=i?'right':'left';g.fillText((names[i]||'')+(mySlot===i?'  ('+tt('you')+')':'')+'  · '+tt(p.c),i?x+bw:x,44);
  g.font='8px '+F;g.fillStyle='#fff';g.fillText(p.hp+' / '+p.mh,i?x+bw-4:x+4,26);
  for(let k=0;k<2;k++){g.fillStyle=k<v.w[i]?'#ffd35a':'rgba(255,255,255,.18)';g.beginPath();g.moveTo(i?x+bw-8-k*20:x+8+k*20,50);g.lineTo(i?x+bw-14-k*20:x+14+k*20,57);g.lineTo(i?x+bw-8-k*20:x+8+k*20,64);g.lineTo(i?x+bw-2-k*20:x+2+k*20,57);g.fill()}
  const bar=(lbl,val,max,yy,col)=>{const bwid=80,xx=i?x:x+bw-bwid;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(xx,yy,bwid,6);g.fillStyle=val<=0?col:'#667';g.fillRect(xx,yy,bwid*(1-Math.min(1,val/max)),6);g.font='8px '+F;g.fillStyle='#d8caa0';g.textAlign=i?'left':'right';g.fillText(lbl,i?xx+bwid+4:xx-4,yy+6)};
  {const sy=70,full=p.sp>=100;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(x,sy,bw,9);g.fillStyle=full?'rgba(255,'+(200+Math.sin(t*12)*40|0)+',80,1)':'#c08a2a';g.fillRect(i?x+bw-bw*p.sp/100:x,sy,bw*p.sp/100,9);g.font='8px '+F;g.fillStyle=full?'#fff':'#e8d9a8';g.textAlign=i?'right':'left';g.fillText(full?tt('ultr'):'SPIRIT',i?x+bw-4:x+4,sy+8)}
  bar('SKILL',p.scd,S.SKCD[p.c],50,'#7cc4ff');bar('DASH',p.dcd,S.CLS[p.c].dash,60,'#e0c57e')}
 g.textAlign='center';panel(g,AW/2-40,8,80,58);g.font='24px '+F;g.fillStyle=v.tm<10?'#ff7070':'#e0c57e';g.fillText(Math.max(0,Math.ceil(v.tm)),AW/2,38);
 g.font='8px '+F;g.fillStyle='#c6a45b';g.fillText(tt('round')+' '+v.r,AW/2,64)}
 for(let i=0;i<2;i++){const p=v.p[i];if(p.cn>=2){g.textAlign=i?'right':'left';g.font='32px '+F;g.lineWidth=5;g.strokeStyle='#120a00';const xx=i?AW-24:24,yy=150;g.strokeText(p.cn,xx,yy);g.fillStyle='#ffe28a';g.fillText(p.cn,xx,yy);g.font='8px '+F;g.fillText(tt('hits'),xx,yy+16)}}
 if(mode==='online'){g.font='8px '+F;g.fillStyle='rgba(255,255,255,.55)';g.fillText(tt('ping')+' '+ping+tt('ms'),AW/2,78)}
 if(mySlot>=0&&v.ph!=='mend'){const p=v.p[mySlot],yy=p.y-62+Math.sin(t*6)*3;g.fillStyle='#e0c57e';g.beginPath();g.moveTo(p.x,yy+9);g.lineTo(p.x-6,yy);g.lineTo(p.x+6,yy);g.fill()}
 const rb=bannerT>0&&banner&&banner.startsWith(tt('round')),age=bannerM-bannerT,pop=1+.5*Math.max(0,1-age/.2),ba=Math.min(1,age/.12)*Math.min(1,bannerT/.3);
 const big=(txt,sz,yy,sc,al)=>{g.save();g.globalAlpha=al;g.translate(AW/2,yy);g.scale(sc,sc);g.font=sz+'px '+F;g.lineWidth=7;g.strokeStyle='#120a00';g.strokeText(txt,0,0);g.fillStyle='#e0c57e';g.fillText(txt,0,0);g.restore()};
 if(v.ph==='rend'&&v.rw>=0){g.font='24px '+F;g.fillStyle='#fff';g.fillText((names[v.rw]||'')+' '+tt('wins'),AW/2,AH/2+50)}
 if(v.ph==='count'){if(rb)big(banner,32,AH/2-78,pop,ba);big(String(Math.max(1,Math.ceil(v.t))),96,AH/2+52,1,1)}else if(bannerT>0&&banner)big(banner,48,AH/2-10,pop,ba)}

function hudP(){const g=hx,v=view,F="'PS2P','Courier New',monospace";g.setTransform(hk,0,0,hk,0,0);g.fillStyle='#0c110c';g.fillRect(0,0,390,140);g.strokeStyle='rgba(198,164,91,.5)';g.strokeRect(.5,.5,389,139);
 for(let i=0;i<2;i++){const p=v.p[i],y0=5+i*46,pc=p.hp/p.mh;g.textAlign='left';g.font='8px '+F;g.fillStyle=i?'#ff9a8a':'#9ac8ff';g.fillText((names[i]||'')+(mySlot===i?' ('+tt('you')+')':'')+' · '+tt(p.c),8,y0+12);
  for(let k=0;k<2;k++){g.fillStyle=k<v.w[i]?'#ffd35a':'rgba(255,255,255,.2)';g.beginPath();g.moveTo(374-k*18,y0+3);g.lineTo(380-k*18,y0+9);g.lineTo(374-k*18,y0+15);g.lineTo(368-k*18,y0+9);g.fill()}
  g.fillStyle='#2a0f0f';g.fillRect(8,y0+17,374,14);g.fillStyle=pc>.5?'#b8322a':pc>.25?'#c9772a':'#d02a2a';g.fillRect(8,y0+17,374*pc,14);g.font='8px '+F;g.textAlign='center';g.fillStyle='#fff';g.fillText(p.hp+' / '+p.mh,195,y0+28);
  const full=p.sp>=100;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(8,y0+34,236,9);g.fillStyle=full?'rgb(255,'+(200+Math.sin(gtime*12)*40|0)+',80)':'#c08a2a';g.fillRect(8,y0+34,236*p.sp/100,9);g.font='8px '+F;g.fillStyle=full?'#fff':'#e8d9a8';g.textAlign='left';g.fillText(full?tt('ultr'):'SPIRIT',12,y0+42);
  const cd=(lb,val,max,xx,col)=>{g.fillStyle='rgba(0,0,0,.55)';g.fillRect(xx,y0+34,60,9);g.fillStyle=val<=0?col:'#667';g.fillRect(xx,y0+34,60*(1-Math.min(1,val/max)),9);g.font='8px '+F;g.fillStyle='#fff';g.fillText(lb,xx+3,y0+42)};cd('SKILL',p.scd,S.SKCD[p.c],250,'#7cc4ff');cd('DASH',p.dcd,S.CLS[p.c].dash,318,'#e0c57e')}
 g.textAlign='center';g.fillStyle='#c6a45b';g.font='8px '+F;g.fillText(tt('round')+' '+v.r,120,128);g.font='16px '+F;g.fillStyle=v.tm<10?'#ff7070':'#e0c57e';g.fillText(Math.max(0,Math.ceil(v.tm)),250,134)}
/* ---------- Main menu (arcade style) ---------- */
let mraf=0,msel=0,mItems=[],srvState='chk',srvAt=0,mt=0,mEmb=[];const me={};
const PAL={k:'#2a1a05',y:'#ffd35a',o:'#e0902a',g:'#aab4c0',b:'#5aa0ff',r:'#ff5a4a',w:'#ffffff',d:'#6b4a1a'};
const ICONS={
 q:['........kkkk....','.......kyyyk....','......kyyyk.....','.....kyyyk......','....kyyyk.......','...kyyyyyyyk....','...kkkkyyyk.....','.......kyyk.....','......kyyk......','......kyk.......','.....kyk........','.....kk.........'],
 p:['.....kkkkkk.....','....kggkkggk....','....kgk..kgk....','....kgk..kgk....','..kkkkkkkkkkkk..','..kyyyyyyyyyyk..','..kyyyykkyyyyk..','..kyyyykkyyyyk..','..kyyyyykyyyyk..','..kyyyyyyyyyyk..','..kkkkkkkkkkkk..'],
 l:['..kkk.....kkk...','.kbbbk...krrrk..','.kbwbk...krwrk..','.kbbbk...krrrk..','..kkk.....kkk...','.kbbbk...krrrk..','kbbbbbk.krrrrrk.','kbbbbbk.krrrrrk.','kbkkkbk.krkkkrk.','..kk.kk...kk.kk.'],
 t:['.......kk.......','.....kkwwkk.....','...kkwwrrwwkk...','..kwwrrwwrrwwk..','..kwrrwwwwrrwk..','.kwrwwrrrrwwrwk.','.kwrwrrkkrrwrwk.','.kwrwrrkkrrwrwk.','.kwrwwrrrrwwrwk.','..kwrrwwwwrrwk..','..kwwrrwwrrwwk..','...kkwwrrwwkk...','.....kkwwkk.....','.......kk.......']};
function pixIcon(cv,key){const g=cv.getContext('2d');g.clearRect(0,0,16,16);const m=ICONS[key]||[];m.forEach((row,y)=>{for(let x=0;x<16;x++){const c=row[x];if(c&&c!=='.'){g.fillStyle=PAL[c]||'#fff';g.fillRect(x,y+(16-m.length>>1),1,1)}}})}
function menuDefs(){return[
 {id:'quick',ic:'q',t:'mQuick',d:'mQuickD',f:()=>{homeView='q';$('ar-hst').textContent='';$('ar-hst').className='ar-st';saveName();show('home');ac();quickMatch()}},
 {id:'priv',ic:'p',t:'mPriv',d:'mPrivD',f:()=>{homeView='priv';$('ar-hst').textContent='';$('ar-hst').className='ar-st';show('home')}},
 {id:'local',ic:'l',t:'mLocal',d:'mLocalD',f:()=>{saveName();show('local');updPads()}},
 {id:'train',ic:'t',t:'mTrain',d:'mTrainD',f:beginTraining},
 {id:'char',t:'mChar',f:()=>{homeView='char';show('home')}},
 {id:'opt',t:'mOpt',f:()=>show('opt')},
 {id:'back',t:'mBack',f:close}]}
function mkItem(d,box,card){const b=document.createElement('button');b.className='am-it '+(card?'card':'slim');b.type='button';
 if(card){const c=document.createElement('canvas');c.width=c.height=16;c.className='am-ic';pixIcon(c,d.ic);b.appendChild(c)}
 const tx=document.createElement('span');tx.className='am-tx';tx.innerHTML='<b class="am-t"></b>'+(card?'<small class="am-d"></small>':'');b.appendChild(tx);
 const t=tx.querySelector('.am-t');d.lt=()=>{t.textContent=d.dyn?d.dyn():tt(d.t);if(card)tx.querySelector('.am-d').textContent=tt(d.d)};d.lt();
 b.onpointerenter=()=>{const i=curItems().indexOf(d);if(i>=0&&i!==msel)msetSel(i,true)};b.onclick=()=>{ac();SND.ok();d.f()};d.el=b;box.appendChild(b)}
function buildMenu(){const box=$('am-list');box.querySelectorAll('.am-it').forEach(e=>e.remove());const defs=menuDefs();for(const d of defs)mkItem(d,box,!!d.ic);
 mItems=defs;msel=Math.min(msel,defs.length-1);msetSel(msel,false);
 $('am-hint').textContent=tt('mHint');updStatus();buildOpt()}
function buildOpt(){const box=$('ao-list');box.querySelectorAll('.am-it').forEach(e=>e.remove());
 const defs=[{id:'snd',dyn:()=>tt('optSnd')+': '+tt(sOn?'on':'off'),t:'optSnd',f:()=>{sOn=!sOn;saveOpt();refreshOpt();if(sOn){ac();SND.ok()}}},
  {id:'fx',dyn:()=>tt('optFx')+': '+tt(qLow?'low':'auto'),t:'optFx',f:()=>{qLow=!qLow;saveOpt();refreshOpt()}},
  {id:'ob',t:'back',f:()=>show('menu')}];for(const d of defs)mkItem(d,box,false);oItems=defs;$('ao-help').innerHTML=tt('hLocal')}
let oItems=[];
function refreshOpt(){for(const d of oItems)d.lt()}
function curItems(){return screen==='opt'?oItems:mItems}
function msetSel(i,snd){const it=curItems();if(!it.length)return;msel=(i+it.length)%it.length;it.forEach((d,k)=>d.el.classList.toggle('sel',k===msel));if(snd){ac();SND.nav()}placeArrow()}
function placeArrow(){const it=curItems(),d=it[msel];if(!d||!d.el)return;const ar=$('am-arrow'),box=d.el.parentNode;if(box!==ar.parentNode){box.insertBefore(ar,box.firstChild)}ar.style.top=(d.el.offsetTop+d.el.offsetHeight/2-10)+'px';d.el.scrollIntoView&&d.el.scrollIntoView({block:'nearest'})}
function menuKey(e){const it=curItems();const k=e.code;
 if(k==='ArrowDown'||k==='KeyS'){e.preventDefault();msetSel(msel+1,true)}else if(k==='ArrowUp'||k==='KeyW'){e.preventDefault();msetSel(msel-1,true)}
 else if(k==='Enter'||k==='Space'||k==='KeyX'||k==='NumpadEnter'){e.preventDefault();if(it[msel]){SND.ok();it[msel].f()}}}
function updStatus(){const cl=myCls;$('am-status').innerHTML=`<div><small>${tt('profile')}</small><b></b></div><div><small>${tt('schar')}</small><b>${CLSI[cl]} ${tt(cl)}</b></div><div><small>${tt('online')}</small><b><i class="am-dot ${srvState}"></i>${srvState==='on'?tt('stOn'):srvState==='off'?tt('stOff'):tt('stChk')}</b></div>`;
 {const nb=$('am-status').querySelector('b');nb.innerHTML=ICO('user');nb.append(myName)}$('am-cname').textContent=tt(cl)+' · '+tt(myGen==='f'?'heroine':'hero')}
function probe(){const u=wsUrl();srvAt=performance.now();if(!u){srvState='off';updStatus();return}srvState='chk';updStatus();let done=false,ws;const fin=v=>{if(done)return;done=true;srvState=v;try{ws.close()}catch(e){}if(on&&(screen==='menu'))updStatus()};
 try{ws=new WebSocket(u);ws.onopen=()=>fin('on');ws.onerror=()=>fin('off');ws.onclose=()=>fin('off');setTimeout(()=>fin('off'),2500)}catch(e){fin('off')}}
function menuStart(){cancelAnimationFrame(mraf);msetSel(msel,false);if(screen==='menu'){updStatus();if(performance.now()-srvAt>20000)probe()}requestAnimationFrame(()=>placeArrow());let last=performance.now();const loop=t=>{mraf=requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000);last=t;mt+=dt;menuPad();if(screen==='menu')drawMenuHero(dt)};mraf=requestAnimationFrame(loop)}
function menuPad(){const ps=pads();if(!ps.length)return;const g=ps[0],b=i=>g.buttons[i]&&g.buttons[i].pressed,ay=g.axes[1]||0;
 const up=b(12)||ay<-.6,dn=b(13)||ay>.6,ok=b(0)||b(9),bk=b(1);
 if(up&&!me.u)msetSel(msel-1,true);if(dn&&!me.d)msetSel(msel+1,true);if(ok&&!me.o){const d=curItems()[msel];if(d){ac();SND.ok();d.f()}}if(bk&&!me.b){if(screen==='opt')show('menu')}
 me.u=up;me.d=dn;me.o=ok;me.b=bk}
function drawMenuHero(dt){const cvm=$('am-hero'),g=cvm.getContext('2d'),W=144,H=176,c=myCls;g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;
 const bgs={warrior:['#3a0f0a','#150604','255,120,40'],mage:['#1a1040','#07041a','150,120,255'],ranger:['#123a1a','#04140a','150,230,110']}[c]||['#222','#000','255,255,255'];
 const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,bgs[0]);gr.addColorStop(1,bgs[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
 /* ground disc */
 g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(72,150,46,10,0,0,6.283);g.fill();
 /* class background effects */
 while(mEmb.length<26)mEmb.push({x:Math.random()*W,y:Math.random()*H,v:6+Math.random()*16,p:Math.random()*6.28,s:Math.random()<.3?3:2});
 for(const e of mEmb){e.p+=dt*2;
  if(c==='warrior'){e.y-=e.v*dt*1.6;e.x+=Math.sin(e.p)*8*dt;if(e.y<-4){e.y=H+2;e.x=Math.random()*W}g.fillStyle=e.s>2?'#ffd35a':'#ff7a2a';g.globalAlpha=.4+.5*Math.abs(Math.sin(e.p));g.fillRect(e.x|0,e.y|0,e.s,e.s)}
  else if(c==='mage'){e.y-=e.v*dt*.6;e.x+=Math.sin(e.p)*10*dt;if(e.y<-4){e.y=H+2;e.x=Math.random()*W}g.globalAlpha=.35+.5*Math.abs(Math.sin(e.p));g.fillStyle=e.s>2?'#d6c8ff':'#7ea0ff';if(e.s>2){g.fillRect(e.x|0,(e.y|0)-2,1,5);g.fillRect((e.x|0)-2,e.y|0,5,1)}else g.fillRect(e.x|0,e.y|0,2,2)}
  else{e.y+=e.v*dt*.9;e.x+=Math.sin(e.p)*14*dt+6*dt;if(e.y>H+3){e.y=-3;e.x=Math.random()*W}if(e.x>W+3)e.x=-3;g.fillStyle=e.s>2?'#b6e86a':'#4aa03a';g.globalAlpha=.8;g.fillRect(e.x|0,e.y|0,e.s+1,2)}}
 g.globalAlpha=1;
 if(c==='mage'){g.strokeStyle='rgba(150,130,255,.7)';g.lineWidth=1;g.beginPath();g.ellipse(72,150,40,8,0,mt,mt+5.2);g.stroke();g.beginPath();g.ellipse(72,150,30,6,0,-mt*1.4,-mt*1.4+4.5);g.stroke()}
 if(c==='warrior'){const q=Math.abs(Math.sin(mt*2.2));g.fillStyle='rgba(255,110,40,'+(.12+.1*q)+')';g.beginPath();g.ellipse(72,150,48,11,0,0,6.283);g.fill()}
 if(c==='ranger'){g.fillStyle='rgba(220,255,160,.07)';for(let k=0;k<3;k++){g.beginPath();g.moveTo(20+k*40,0);g.lineTo(34+k*40,0);g.lineTo(60+k*40,H);g.lineTo(30+k*40,H);g.fill()}}
 /* hero: 2-frame idle bob, shown with the real sprite + weapon */
 try{const sp=heroSprite(c,myGen==='f',undefined),bob=(Math.floor(mt*2)&1)?-1:0;tm=mt;
  g.setTransform(1,0,0,1,0,0);g.save();g.translate(72,148+bob*2);g.scale(1.5,1.5);
  pxDrawTo(g,sp,0,'n',0,0,false,PXSC,0);
  const W0=WPD[PW[c]],fp={c,sw:0,sflip:false,fx:1,fy:0},oldP=P;P=Object.assign({x:0,y:0,vx:0,vy:0,mode:'normal',guns:{},swm:0,gl:0,mv:0,run:0,walk:0,spin:0,inv:0},fp);
  try{withCtx(g,()=>drawWeapon(0,-26,0,fp,W0))}catch(e){}finally{P=oldP}g.restore()}catch(e){if(!window.__ame){window.__ame=1;console.error('menu hero:',e.message)}}
 g.setTransform(1,0,0,1,0,0);g.fillStyle='rgba(0,0,0,.18)';for(let y=0;y<H;y+=2)g.fillRect(0,y,W,1)}
function beginTraining(){saveName();const o=myCls==='warrior'?'mage':'warrior';training=true;lc=[myCls,o];lg=[myGen,o==='mage'?'f':'m'];beginLocal();names=[myName,tt('dummy')];toast(tt('trainTip'),5000)}

/* ---------- Nearby (same Wi-Fi): rooms hosted on the Arena server show up as a list ---------- */
function nearOpen(){show('near');const st=$('ar-nst');st.className='ar-st';$('ar-rooms').innerHTML='';saveName();
 try{localStorage.setItem('eldoria.arenaServer',$('ar-srv').value.trim())}catch(e){}
 if(!wsUrl()){st.textContent=tt('connfail');st.className='ar-st err';return}
 netClose();mode='online';connect(st).then(n=>{st.textContent=tt('searching');const poll=()=>n.send({t:'list'});poll();n.lt=setInterval(poll,1500)}).catch(()=>{st.textContent=tt('connfail');st.className='ar-st err'})}
function renderRooms(rooms){const box=$('ar-rooms');box.innerHTML='';$('ar-nst').textContent=rooms.length?'':tt('norooms');
 for(const r of rooms){const b=document.createElement('button');b.className='ar-room';b.innerHTML=`<span class="ic">${CLSI[r.cls]||CLSI.warrior}</span><b></b><small>${tt(r.cls)}</small><em>${tt('joinb')} ▶</em>`;b.querySelector('b').textContent=r.name;
  b.onclick=()=>{ac();if(net)net.send({t:'join',code:r.code,name:myName,cls:myCls,g:myGen})};box.appendChild(b)}}
/* ---------- Direct (no server): WebRTC between two devices, codes swapped by hand ---------- */
let pcx=null,hostTick=0,hostEv=[],hostReady=false,guestReady=false,p2cls=['warrior','warrior'];
const b64=u8=>btoa(String.fromCharCode.apply(null,u8)),unb64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function pack(d){const j=JSON.stringify({t:d.type,s:d.sdp});if(window.CompressionStream){try{const cs=new CompressionStream('deflate-raw'),w=cs.writable.getWriter();w.write(new TextEncoder().encode(j));w.close();return'E1.'+b64(new Uint8Array(await new Response(cs.readable).arrayBuffer()))}catch(e){}}return'E0.'+btoa(unescape(encodeURIComponent(j)))}
async function unpack(str){str=String(str).replace(/\s+/g,'');const k=str.slice(0,3),b=str.slice(3);let j;
 if(k==='E1.'){const ds=new DecompressionStream('deflate-raw'),w=ds.writable.getWriter();w.write(unb64(b));w.close();j=new TextDecoder().decode(await new Response(ds.readable).arrayBuffer())}
 else if(k==='E0.')j=decodeURIComponent(escape(atob(b)));else throw new Error('bad');const o=JSON.parse(j);if(!o.s||!o.t)throw new Error('bad');return{type:o.t,sdp:o.s}}
const gather=pc=>new Promise(r=>{if(pc.iceGatheringState==='complete')return r();const f=()=>{if(pc.iceGatheringState==='complete'){pc.removeEventListener('icegatheringstatechange',f);r()}};pc.addEventListener('icegatheringstatechange',f);setTimeout(r,3500)});
function p2pReset(){if(pcx){try{pcx.dc&&pcx.dc.close()}catch(e){}try{pcx.pc.close()}catch(e){}pcx=null}}
function pst(m,err){const s=$('ar-pst');s.textContent=m||'';s.className='ar-st'+(err?' err':'')}
function p2pOpen(){netClose();p2pReset();show('p2p');pst('');$('ar-p-pick').hidden=false;$('ar-p-hbox').hidden=true;$('ar-p-jbox').hidden=true;for(const id of['ar-p-hcode','ar-p-hin','ar-p-jin','ar-p-jcode'])$(id).value='';saveName()}
function p2pSetup(role,dc){pcx.dc=dc;dc.onopen=()=>{
  const n={slot:role==='host'?0:1,p2p:true,dead:false,ws:{close(){try{dc.close()}catch(e){}try{pcx&&pcx.pc.close()}catch(e){}}},send:o=>{if(dc.readyState==='open')dc.send(JSON.stringify(o))}};net=n;mode=role==='host'?'host':'online';pst(tt('connected')||'');
  if(role==='guest')n.send({t:'hello',name:myName,cls:myCls,gen:myGen})};
 dc.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(role==='host')hostMsg(m);else onNet(m)};
 dc.onclose=()=>{if(net&&net.p2p&&!net.dead&&on){netClose();toast(tt('left'),3500);stopGame();show('home')}else if(!net&&on&&screen==='p2p')pst(tt('pfail'),true)}}
function mkPc(){pcx={pc:new RTCPeerConnection({iceServers:[]}),dc:null};pcx.pc.onconnectionstatechange=()=>{if(pcx&&pcx.pc.connectionState==='failed')pst(tt('pfail'),true)};return pcx.pc}
async function p2pHost(){$('ar-p-pick').hidden=true;$('ar-p-hbox').hidden=false;pst(tt('working'));
 try{const pc=mkPc();p2pSetup('host',pc.createDataChannel('arena'));await pc.setLocalDescription(await pc.createOffer());await gather(pc);$('ar-p-hcode').value=await pack(pc.localDescription);pst('')}catch(e){pst(tt('pfail'),true)}}
async function p2pHostGo(){let d;try{d=await unpack($('ar-p-hin').value)}catch(e){pst(tt('badcode'),true);return}pst(tt('working'));try{await pcx.pc.setRemoteDescription(d)}catch(e){pst(tt('badcode'),true);return}pst(tt('conn'))}
async function p2pJoinGo(){let d;try{d=await unpack($('ar-p-jin').value)}catch(e){pst(tt('badcode'),true);return}pst(tt('working'));
 try{const pc=mkPc();pc.ondatachannel=e=>p2pSetup('guest',e.channel);await pc.setRemoteDescription(d);await pc.setLocalDescription(await pc.createAnswer());await gather(pc);$('ar-p-jcode').value=await pack(pc.localDescription);pst(tt('p2j2'))}catch(e){pst(tt('badcode'),true)}}
function copyTxt(id){const el=$(id);el.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}if(navigator.clipboard)navigator.clipboard.writeText(el.value).then(()=>toast(tt('copied'),1500)).catch(()=>{});else if(ok)toast(tt('copied'),1500)}
function shareTxt(id){const v=$(id).value;if(navigator.share)navigator.share({text:v}).catch(()=>{});else copyTxt(id)}
/* host side of a Direct match: this device runs the simulation, the guest only sends inputs */
function hostStart(m){names=[myName,String(m.name||'Friend').slice(0,12)];gens=[myGen,m.gen==='f'?'f':'m'];p2cls=[myCls,S.CLS[m.cls]?m.cls:'warrior'];hostBegin()}
function hostBegin(){theme=Math.floor(Math.random()*10);sim=S.create(p2cls[0],p2cls[1]);S.start(sim);mode='host';mySlot=0;hostTick=0;hostEv=[];hostReady=guestReady=false;acc=0;resetView();net.send({t:'start',names,gen:gens,theme});enterGame()}
function hostMsg(m){if(m.t==='hello')hostStart(m);else if(m.t==='i'&&sim)S.setInput(sim,1,m);else if(m.t==='ready'&&m.v){guestReady=true;if(hostReady)hostBegin()}else if(m.t==='leave'){netClose();toast(tt('left'),3500);stopGame();show('home')}}
function hostFrame(dt){S.setInput(sim,0,onlineInput());acc+=dt;let n=0;
 while(acc>=1/30&&n++<4){S.step(sim,1/30);hostTick++;for(const ev of sim.ev){doEvent(ev);hostEv.push(ev)}sim.ev=[];
  if(hostTick%2===0&&net){const sn=S.snapshot(sim,false);sn.ev=hostEv.splice(0);net.send({t:'s',s:sn})}acc-=1/30}
 if(hostEv.length>200)hostEv.length=0;view=S.snapshot(sim,false);if(sim.ph==='mend'&&!overShown)endHost()}
function endHost(){overShown=true;const w=view.win,me=0,h=w<0?tt('draw'):w===me?tt('victory'):tt('defeat');
 showOver(h,names[0]+' '+view.w[0]+' - '+view.w[1]+' '+names[1],tt('exit'),tt('rematch'),()=>leaveGame(),()=>{hostReady=true;if(guestReady)hostBegin();else{$('ar-os').textContent=tt('wait');$('ar-o-re').classList.add('dim')}})}

/* ---------- wiring ---------- */
$('ar-b-back').onclick=()=>show('menu');
$('ar-b-local').onclick=()=>{ac();saveName();show('local');updPads()};
$('ar-b-near').onclick=()=>{ac();nearOpen()};$('ar-b-p2p').onclick=()=>{ac();p2pOpen()};
$('ar-n-back').onclick=()=>{netClose();show('home')};$('ar-n-host').onclick=()=>{if(net)net.send({t:'create',name:myName,cls:myCls,g:myGen,pub:true})};
$('ar-p-back').onclick=()=>{p2pReset();show('home')};$('ar-p-host').onclick=p2pHost;$('ar-p-join').onclick=()=>{$('ar-p-pick').hidden=true;$('ar-p-jbox').hidden=false};$('ar-p-hgo').onclick=p2pHostGo;$('ar-p-jgo').onclick=p2pJoinGo;
$('ar-p-hcopy').onclick=()=>copyTxt('ar-p-hcode');$('ar-p-hshare').onclick=()=>shareTxt('ar-p-hcode');$('ar-p-jcopy').onclick=()=>copyTxt('ar-p-jcode');$('ar-p-jshare').onclick=()=>shareTxt('ar-p-jcode');
$('ar-b-create').onclick=()=>{ac();createRoom()};$('ar-b-quick').onclick=()=>{ac();quickMatch()};$('ar-b-join').onclick=()=>{ac();joinRoom()};
$('ar-jcode').addEventListener('input',e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z]/g,'')});
$('ar-l-back').onclick=()=>show('menu');$('ar-l-go').onclick=()=>{ac();beginLocal()};
$('ar-o-back').onclick=()=>{if(net){net.send({t:'leave'});netClose()}show('home')};
$('ar-o-ready').onclick=()=>{if(net)net.send({t:'ready',v:!$('ar-o-ready').dataset.v})};
$('ar-x').onclick=askExit;
function updPads(){const n=pads().length;$('ar-pads').textContent=n?(n+' PAD '+(n>1?'P1 = pad 1 · P2 = pad 2':'P2 = controller · P1 = keyboard')):'PAD — (press a button on your controller to detect it)'}
setInterval(()=>{if(on&&screen==='local')updPads()},1000);
addEventListener('gamepadconnected',()=>{if(on&&screen==='local')updPads()});
})();
