/* ================= SETTINGS & AUDIO ================= */
const SET=Object.assign({mv:.8,mu:.7,sv:.9,mo:true,so:true,hp:true,cm:"auto",shk:true,gp:true,blood:true,zm:1,lang:"en"},(()=>{try{const s=JSON.parse(localStorage.getItem(SET_KEY))||{};if(s.masterVol!==undefined&&s.mv===undefined){s.mv=s.masterVol;s.mu=s.musicVol;s.sv=s.sfxVol;s.mo=s.musicOn!==false;s.so=s.sfxOn!==false;s.hp=s.haptics!==false;s.cm=s.consoleMode||"auto"}return s}catch(e){return{}}})());
function saveSet(){try{localStorage.setItem(SET_KEY,JSON.stringify(SET))}catch(e){}}
let AC,MG,SG,UG,NB,AUDIO_VOICES=0;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();if(AC.createDynamicsCompressor){const limiter=AC.createDynamicsCompressor();limiter.threshold.value=-16;limiter.knee.value=16;limiter.ratio.value=5;limiter.attack.value=.005;limiter.release.value=.16;MG.connect(limiter);limiter.connect(AC.destination)}else MG.connect(AC.destination);UG=AC.createGain();UG.connect(MG);SG=AC.createGain();SG.connect(MG);const n=AC.sampleRate|0;NB=AC.createBuffer(1,n,AC.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;applyVol()}catch(e){AC=null}}if(AC&&AC.state==="suspended")AC.resume();return AC}
function isTouchDevice(){return matchMedia("(pointer:coarse)").matches||"ontouchstart" in window||navigator.maxTouchPoints>0}
function isConsoleActive(){return SET.cm==="on"||(SET.cm==="auto"&&isTouchDevice())}
function haptic(ms){if(SET.hp&&navigator.vibrate)try{navigator.vibrate(ms||14)}catch(e){}}
function applyVol(){if(!AC)return;MG.gain.value=SET.mv;UG.gain.value=SET.mo?SET.mu:0;SG.gain.value=SET.so?SET.sv:0}
function tone(f,d,ty="sine",v=.15,to=0,dl=0,bus){if(!AC||AUDIO_VOICES>=(veryLowQuality()?10:lowQuality()?16:40))return;AUDIO_VOICES++;const t=AC.currentTime+dl,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,d/4));g.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(g);g.connect(bus||SG);o.onended=()=>{AUDIO_VOICES=Math.max(0,AUDIO_VOICES-1);o.disconnect();g.disconnect()};o.start(t);o.stop(t+d+.03)}
function nz(d,v,fq,q=1,bus,fq2){if(!AC||!NB||AUDIO_VOICES>=(veryLowQuality()?10:lowQuality()?16:40))return;AUDIO_VOICES++;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;s.buffer=NB;s.loop=true;f.type="bandpass";f.frequency.setValueAtTime(fq,t);if(fq2)f.frequency.exponentialRampToValueAtTime(fq2,t+d);f.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f);f.connect(g);g.connect(bus||SG);s.onended=()=>{AUDIO_VOICES=Math.max(0,AUDIO_VOICES-1);s.disconnect();f.disconnect();g.disconnect()};s.start(t,Math.random()*.5);s.stop(t+d+.02)}
const arp=(a,ty,d,v,gap,to)=>a.forEach((f,i)=>tone(f,d,ty,v,to?to:0,i*gap));
const SFX={
sword:()=>nz(.14,.35,1800,1,0,600),fire:()=>{nz(.22,.3,900,1,0,2400);tone(300,.2,"sawtooth",.05,700)},ice:()=>{nz(.16,.25,5000,4,0,2000);tone(1400,.18,"sine",.06,700)},
dual:()=>{nz(.07,.3,2400);nz(.07,.3,2800,1,0,1500)},heavy:()=>{nz(.3,.5,500,1,0,150);tone(90,.25,"square",.15,40)},crystal:()=>{nz(.12,.3,3000);arp([880,1320,1760],"triangle",.2,.07,.04)},
bolt:()=>{nz(.15,.4,4000,2,0,800);tone(1500,.12,"sawtooth",.08,200)},shadow:()=>{tone(220,.25,"sawtooth",.1,80);nz(.2,.2,700)},arcane:()=>{tone(500,.3,"sine",.12,1200);tone(750,.3,"triangle",.07,1800)},
heart:()=>arp([523,784,1047],"sine",.28,.09,.05),staff:()=>tone(520,.18,"sine",.1,900),bow:()=>{tone(700,.16,"triangle",.1,200);nz(.06,.15,3000)},xbow:()=>{tone(300,.12,"square",.12,100);nz(.08,.3,1500)},
dbow:()=>{tone(400,.2,"sawtooth",.1,150);nz(.18,.25,1200,1,0,3000)},cbow:()=>{arp([1200,1800],"triangle",.14,.07,.03);nz(.06,.2,4000)},
hit:()=>{nz(.12,.5,500);tone(160,.12,"square",.12,60)},hurt:()=>tone(200,.25,"sawtooth",.16,70),coin:()=>{tone(880,.08,"square",.08);tone(1320,.14,"square",.08,0,.07)},
dash:()=>nz(.22,.3,900,1,0,300),jump:()=>tone(300,.2,"sine",.1,700),potion:()=>tone(400,.3,"sine",.15,900),kill:()=>tone(300,.2,"triangle",.14,90),
quest:()=>arp([523,659,784,1047],"triangle",.28,.14,.1),level:()=>arp([392,494,587,784,988],"square",.35,.09,.09),talk:()=>tone(330+Math.random()*80,.05,"square",.05),
boss:()=>{tone(80,1.4,"sawtooth",.2,40);tone(120,1.4,"square",.1,50);nz(1,.2,200,1,0,80)},bossatk:()=>{tone(110,.35,"sawtooth",.16,50);nz(.25,.3,300,1,0,100)},
warn:()=>tone(660,.12,"square",.05),explode:()=>{nz(.5,.6,300,1,0,60);tone(90,.4,"sawtooth",.18,30)},
win:()=>arp([523,659,784,1047,784,1047,1319],"triangle",.5,.15,.16),upgrade:()=>{arp([440,660,880],"square",.18,.09,.06);tone(1320,.3,"triangle",.1,0,.2)},
chest:()=>{nz(.2,.3,700);arp([660,880,1100,1320],"triangle",.2,.1,.08)},secret:()=>{arp([523,659,784,1047,1319,1568],"sine",.5,.12,.09);arp([262,330,392],"triangle",.9,.08,.09)},
equip:()=>{tone(300,.08,"square",.08);tone(450,.1,"square",.08,0,.06)},error:()=>tone(150,.2,"square",.09,100),lvlend:()=>arp([392,523,659,784,1047,1319],"triangle",.6,.13,.14),
spell:()=>{tone(600,.3,"sine",.1,1400);nz(.2,.2,2500)},zap:()=>{nz(.18,.5,3500,2,0,500);tone(900,.15,"sawtooth",.1,100)}};
function sfx(n){if(!AC||!SET.so||!SFX[n])return;const t=performance.now();if(lastSfx[n]&&t-lastSfx[n]<45)return;lastSfx[n]=t;try{SFX[n]()}catch(e){}}
/* ---- per-region procedural music (single scheduler driven by the game loop, no timers) ---- */
const MU=[
{r:196,sc:[0,2,4,7,9,12,14],ch:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],tp:.44,i1:"sine",i2:"triangle",dn:.4,pc:0,bs:"sine"},
{r:146.8,sc:[0,3,5,7,10,12,15],ch:[[0,7,12],[3,10,15],[5,12,17],[0,7,12]],tp:.52,i1:"triangle",i2:"sine",dn:.34,pc:0,bs:"sine",hi:1},
{r:110,sc:[0,1,4,5,7,8,12],ch:[[0,3,7],[1,5,8],[0,3,7],[-2,1,5]],tp:.3,i1:"sawtooth",i2:"square",dn:.45,pc:2,bs:"sawtooth"},
{r:164.8,sc:[0,1,4,5,7,8,11,12],ch:[[0,4,7],[1,5,8],[0,4,7],[-1,3,7]],tp:.36,i1:"triangle",i2:"square",dn:.5,pc:1,bs:"triangle"},
{r:174.6,sc:[0,2,4,6,8,10,12],ch:[[0,4,8],[2,6,10],[4,8,12],[0,4,8]],tp:.62,i1:"sine",i2:"sine",dn:.3,pc:0,bs:"sine",wob:1},
{r:146.8,sc:[0,2,3,5,7,8,10,12],ch:[[0,3,7],[-2,2,5],[3,7,10],[-4,0,3]],tp:.3,i1:"sawtooth",i2:"square",dn:.5,pc:2,bs:"sawtooth"},
{r:130.8,sc:[0,1,3,6,7,9,12],ch:[[0,3,6],[0,3,6],[1,4,7],[0,3,6]],tp:.58,i1:"sine",i2:"triangle",dn:.28,pc:0,bs:"sine",hi:1},
{r:174.6,sc:[0,2,4,6,7,9,11,12],ch:[[0,4,7],[2,6,9],[7,11,14],[4,7,11]],tp:.33,i1:"triangle",i2:"sine",dn:.55,pc:0,bs:"triangle",hi:1},
{r:123.5,sc:[0,1,3,5,6,8,11],ch:[[0,3,7],[-1,2,6],[0,3,6],[-3,0,3]],tp:.4,i1:"sawtooth",i2:"triangle",dn:.4,pc:1,bs:"sawtooth"},
{r:110,sc:[0,2,3,5,7,8,10,12],ch:[[0,3,7],[-4,0,3],[-2,2,5],[3,7,10]],tp:.26,i1:"sawtooth",i2:"square",dn:.6,pc:2,bs:"sawtooth"}];
function musicTick(dt){if(!AC||!SET.mo||state!=="play"||!P)return;const ri=P.ri,M=MU[ri],b=!!bossNow||ri===9,stp=M.tp*(bossNow?.78:1);musT+=dt;let n=0;while(musT>=stp&&n++<3){musT-=stp;mstep(M,bossNow?1:0,ri,musI++,stp)}if(musT>stp*3)musT=0}
function mstep(M,b,ri,i,s){const f=n=>M.r*Math.pow(2,n/12),ci=(i>>3)%M.ch.length,ch=M.ch[ci];
if(veryLowQuality()){if(i%8===0)tone(f(ch[0]-12),s*6,'sine',.055,0,0,UG);return}if(i%8===0)ch.forEach(n=>tone(f(n),s*8.6,M.hi?"sine":"triangle",.05,0,0,UG));
if(i%4===0)tone(f(ch[0]-24),s*3.4,M.bs,.09,0,0,UG);
const h=hash(i&63,ri*13+7);if(h<M.dn+(b?.2:0)){const n=M.sc[(hash(i&63,ri+3)*M.sc.length)|0]+(((i>>4)&1)?12:0);tone(f(n),s*(1.4+hash(i&63,9)*2),b?"sawtooth":M.i1,b?.04:.055,M.wob?f(n)*1.02:0,0,UG)}
if(!lowQuality()&&M.i2&&(i&1)===0&&hash(i&63,ri*5+1)<.34)tone(f(ch[(i>>1)%3]+12),s*1.2,M.i2,.03,0,0,UG);
/* Repeating eight-bar melodic phrases with answering notes, not random runs. */
if(!lowQuality()&&i%2===0){const motif=[0,2,4,2,1,3,2,0],step=motif[(i>>1)%8],note=M.sc[step%M.sc.length]+12;tone(f(note),s*1.6,'triangle',b?.045:.036,0,0,UG);if(i%16===14)tone(f(M.sc[1]+12),s*1.2,'sine',.025,0,s*.5,UG)}
const pc=b?Math.max(1,M.pc):M.pc;if(pc){if(i%4===0)tone(90,.14,"sine",.14,40,0,UG);if(pc>1&&i%4===2)nz(.09,.05,2800,1,UG);if(i%2===1)nz(.04,.03,7500,1,UG)}}

/* boss stingers: a short original motif per boss (uses the tone delay param) */
function sting(bi){const base=[220,196,174,147,165,139,208,185,233,262][bi%10],w=["sawtooth","square","triangle"][bi%3];
tone(base,.18,w,.16);tone(base*1.5,.18,w,.14,0,.16);tone(base*2,.3,w,.16,0,.32);tone(base/2,.6,"sine",.14,0,.5)}

/* Layered transients distinguish weapon families without downloaded samples. */
SFX.sword=()=>{nz(.1,.2,2100,1,0,700);tone(420,.07,'triangle',.045,150)};
SFX.hit=()=>{nz(.065,.28,800,1,0,190);tone(105,.11,'sine',.16,48);tone(1450,.045,'triangle',.035,500)};
SFX.critical=()=>{nz(.13,.32,1250,1,0,280);tone(85,.18,'sine',.2,35);arp([1100,1650],'triangle',.11,.045,.025)};
SFX.gunshot=()=>{nz(.065,.3,2400,1,0,300);tone(85,.1,'triangle',.12,32)};
SFX.shotgun=()=>{nz(.15,.42,1500,1,0,160);tone(70,.18,'sine',.18,28)};
SFX.reload=()=>{tone(650,.035,'square',.045,260);tone(420,.05,'triangle',.06,180,.1)};

/* Soft local trap click. Separate from boss warnings and routed through SFX. */
function trapSound(x,y){if(!P||!AC||!SET.so)return;const d=Math.hypot(P.x-x,P.y-y);if(d>=110)return;const v=.045*Math.pow(1-d/110,2);if(v<.003)return;const now=performance.now();if(lastSfx.trap&&now-lastSfx.trap<100)return;lastSfx.trap=now;tone(160,.09,'triangle',v,95,0,SG)}
